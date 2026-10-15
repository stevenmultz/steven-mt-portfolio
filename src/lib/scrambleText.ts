import { gsap } from '@/lib/gsap';

export function scrambleTextNodes(element: HTMLElement, durationSeconds: number) {
  const textNodes: { node: Node; original: string }[] = [];
  const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode: () => NodeFilter.FILTER_ACCEPT,
  });
  let n: Node | null;
  while ((n = walk.nextNode())) {
    if (n.nodeValue && n.nodeValue.trim() !== '') {
      textNodes.push({ node: n, original: n.nodeValue });
    }
  }

  if (textNodes.length === 0) return;

  const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
  const obj = { progress: 0 };

  const nodeData = textNodes.map((t) => ({
    node: t.node,
    original: t.original,
    cachedRandom: '',
  }));

  let lastUpdate = 0;
  const SHUFFLE_INTERVAL_MS = 60; // Throttle to ~15fps so eyes can see scramble clearly

  gsap.to(obj, {
    progress: 1,
    duration: Math.max(0.6, durationSeconds * 1.5),
    ease: 'power1.out',
    onUpdate: () => {
      const now = Date.now();
      const shouldShuffle = now - lastUpdate > SHUFFLE_INTERVAL_MS || lastUpdate === 0;

      if (shouldShuffle) {
        nodeData.forEach((item) => {
          let newRandom = '';
          for (let i = 0; i < item.original.length; i++) {
            const char = item.original[i];
            if (/[A-Z]/.test(char)) {
              newRandom += upperChars[Math.floor(Math.random() * upperChars.length)];
            } else if (/[a-z]/.test(char)) {
              newRandom += lowerChars[Math.floor(Math.random() * lowerChars.length)];
            } else {
              newRandom += char;
            }
          }
          item.cachedRandom = newRandom;
        });
        lastUpdate = now;
      }

      nodeData.forEach((item) => {
        let result = '';
        const original = item.original;
        const revealCount = Math.floor(obj.progress * original.length);

        for (let i = 0; i < original.length; i++) {
          if (!/[A-Za-z]/.test(original[i])) {
            result += original[i];
            continue;
          }

          if (i < revealCount) {
            result += original[i];
          } else {
            result += item.cachedRandom[i] || (/[A-Z]/.test(original[i]) ? upperChars[0] : lowerChars[0]);
          }
        }
        item.node.nodeValue = result;
      });
    },
    onComplete: () => {
      nodeData.forEach((item) => {
        item.node.nodeValue = item.original;
      });
    },
  });
}
