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

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';
  const obj = { progress: 0 };

  gsap.to(obj, {
    progress: 1,
    duration: durationSeconds,
    ease: 'power2.out',
    onUpdate: () => {
      textNodes.forEach((t) => {
        let result = '';
        for (let i = 0; i < t.original.length; i++) {
          if (t.original[i] === ' ' || t.original[i] === '\n') {
            result += t.original[i];
            continue;
          }
          if (obj.progress > (i / t.original.length)) {
            result += t.original[i];
          } else {
            result += chars[Math.floor(Math.random() * chars.length)];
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
