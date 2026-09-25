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

  const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
  const obj = { progress: 0 };
  
  let cachedRandom = '';
  let lastUpdate = 0;
  const SHUFFLE_INTERVAL_MS = 60; // Throttle ke ~15fps agar mata bisa melihat huruf acaknya (tidak blur)

  gsap.to(obj, {
    progress: 1,
    duration: durationSeconds * 2.0, // Kurangi durasi total agar tidak kelamaan (sekitar 1.5s)
    ease: 'power1.out',
    onUpdate: () => {
      const now = Date.now();
      
      textNodes.forEach((t) => {
        let result = '';
        const original = t.original;

        // Hanya acak huruf baru setiap 60ms (bukan setiap frame 144Hz)
        if (now - lastUpdate > SHUFFLE_INTERVAL_MS) {
          let newRandom = '';
          for (let i = 0; i < original.length; i++) {
            const char = original[i];
            if (/[A-Z]/.test(char)) {
              newRandom += upperChars[Math.floor(Math.random() * upperChars.length)];
            } else if (/[a-z]/.test(char)) {
              newRandom += lowerChars[Math.floor(Math.random() * lowerChars.length)];
            } else {
              newRandom += char;
            }
          }
          cachedRandom = newRandom;
          lastUpdate = now;
        }

        const revealCount = Math.floor(obj.progress * original.length);

        for (let i = 0; i < original.length; i++) {
          if (!/[A-Za-z]/.test(original[i])) {
            result += original[i];
            continue;
          }

          if (i < revealCount) {
            result += original[i];
          } else {
            // Gunakan huruf acak yang di-throttle kecepatannya
            result += cachedRandom[i] || 'X';
          }
        }
        t.node.nodeValue = result;
      });
    },
    onComplete: () => {
      textNodes.forEach((t) => {
        t.node.nodeValue = t.original;
      });
    },
  });
}
