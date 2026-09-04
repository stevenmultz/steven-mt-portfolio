import { gsap } from '@/lib/gsap';

export function scrambleTextNodes(element: HTMLElement, durationSeconds: number) {
  const textNodes: { node: Node; original: string }[] = [];
  const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, { acceptNode: () => NodeFilter.FILTER_ACCEPT });
  let n;
  while ((n = walk.nextNode())) {
    if (n.nodeValue && n.nodeValue.trim() !== '') {
      textNodes.push({ node: n, original: n.nodeValue });
    }
  }

  if (textNodes.length === 0) return;

  // Use only alphabets to prevent extreme width jumping (which causes layout jitter)
  // Removed symbols (!@#$%) as requested.
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const obj = { progress: 0 };
  
  // Throttle random character generation to make it look smoother, not like a 60fps strobe light
  let frameCount = 0;
  const scrambleCache = new Map<Node, string>();

  gsap.to(obj, {
    progress: 1,
    duration: durationSeconds * 0.6, // Dipercepat 40% dari durasi asli
    ease: 'power1.out', // Curve lebih natural (cepat di awal, sedikit pelan di akhir)
    onUpdate: () => {
      frameCount++;
      const shouldUpdateRandom = true; // Update setiap frame agar perubahannya lebih rapat dan smooth

      textNodes.forEach((t) => {
        let result = '';
        const original = t.original;
        let currentRandom = scrambleCache.get(t.node) || '';

        // Generate new random string cache every few frames
        if (shouldUpdateRandom || currentRandom.length === 0) {
          let newRandom = '';
          for (let i = 0; i < original.length; i++) {
            newRandom += chars[Math.floor(Math.random() * chars.length)];
          }
          currentRandom = newRandom;
          scrambleCache.set(t.node, currentRandom);
        }

        const revealCount = Math.floor(obj.progress * original.length);

        for (let i = 0; i < original.length; i++) {
          if (original[i] === ' ' || original[i] === '\n') {
            result += original[i];
            continue;
          }

          if (i < revealCount) {
            // Already revealed
            result += original[i];
          } else if (i < revealCount + 4) {
            // Scrambling window (only scramble the next few characters for neatness)
            result += currentRandom[i];
          } else {
            // Far ahead characters stay as original but hidden? 
            // Or just keep them as original. If we want it neat, 
            // showing original looks like a smooth reveal + tip scramble.
            // But usually scramble text scrambles the whole word.
            // Let's scramble the whole remaining word, but since we removed symbols 
            // and throttled the updates, it will look much neater.
            result += currentRandom[i];
          }
        }
        t.node.nodeValue = result;
      });
    },
    onComplete: () => {
      textNodes.forEach((t) => {
        t.node.nodeValue = t.original;
      });
      scrambleCache.clear();
    },
  });
}
