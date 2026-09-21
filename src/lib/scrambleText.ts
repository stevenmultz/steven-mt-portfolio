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
  const scrambleCache = new Map<Node, string>();

  gsap.to(obj, {
    progress: 1,
    duration: durationSeconds * 0.85, // Diperlambat sedikit agar lebih nyaman dibaca
    ease: 'power2.out', // Curve yang sangat halus di akhir
    onUpdate: () => {
      textNodes.forEach((t) => {
        let result = '';
        const original = t.original;

        // Bikin cache huruf acak agar rapi (case-matching)
        let newRandom = '';
        for (let i = 0; i < original.length; i++) {
          const char = original[i];
          if (/[A-Z]/.test(char)) {
            newRandom += upperChars[Math.floor(Math.random() * upperChars.length)];
          } else if (/[a-z]/.test(char)) {
            newRandom += lowerChars[Math.floor(Math.random() * lowerChars.length)];
          } else {
            // Jika spasi atau tanda baca, biarkan asli agar tidak bergeser aneh
            newRandom += char;
          }
        }
        scrambleCache.set(t.node, newRandom);
        const currentRandom = newRandom;

        const revealCount = Math.floor(obj.progress * original.length);

        for (let i = 0; i < original.length; i++) {
          // Jika bukan huruf, langsung tampilkan aslinya agar spasi/tanda baca tetap rapi
          if (!/[A-Za-z]/.test(original[i])) {
            result += original[i];
            continue;
          }

          if (i < revealCount) {
            // Sudah terungkap (huruf asli)
            result += original[i];
          } else {
            // Belum terungkap (huruf acak dengan case yang sama)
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
