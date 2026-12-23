'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { useGSAP } from '@gsap/react';
import { SERVICES_AUDIENCES } from '@/constants/data';
import { SECTION_IDS } from '@/constants/site';
import { scrollToTarget } from '@/lib/scroll';
import DiagonalArrow from '@/components/ui/DiagonalArrow';

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const talkBtnRef = useRef<HTMLAnchorElement>(null);

  const handleTalkMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = talkBtnRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleTalkMouseLeave = () => {
    if (talkBtnRef.current) {
      talkBtnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  useGSAP(
    () => {
      gsap.set('.service-item', { opacity: 0 });

      const serviceAppearTrigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to('.service-item', {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.04,
            overwrite: 'auto',
          });
        },
      });

      const listItems = gsap.utils.toArray('.service-list-item') as HTMLElement[];
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let listTl: gsap.core.Timeline | null = null;
      if (listItems.length > 0 && containerRef.current) {
        if (prefersReducedMotion) {
          gsap.set(listItems, { opacity: 1 });
        } else {
          gsap.set(listItems, { opacity: 0.25, backgroundColor: 'rgba(255, 255, 255, 0)' });
          listTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          listItems.forEach((item, idx) => {
            const content = item.querySelector('.service-list-content');
            const titleEl = item.querySelector('.service-list-title');
            const arrow = item.querySelector('.service-list-arrow');
            const numberEl = item.querySelector('.service-list-number');

            listTl!.to(
              item,
              { opacity: 1, backgroundColor: '#FFFFFF', duration: 0.45, ease: EASE.NONE },
              idx
            );
            if (content) {
              listTl!.to(
                content,
                { scale: 1.06, duration: 0.45, ease: EASE.NONE },
                idx
              );
            }
            if (titleEl) {
              listTl!.to(
                titleEl,
                { color: '#000000', duration: 0.45, ease: EASE.NONE },
                idx
              );
            }
            if (arrow) {
              listTl!.to(
                arrow,
                { scale: 1.2, color: '#000000', duration: 0.45, ease: EASE.NONE },
                idx
              );
            }
            if (numberEl) {
              listTl!.to(
                numberEl,
                { scale: 1.2, color: '#000000', duration: 0.45, ease: EASE.NONE },
                idx
              );
            }

            if (idx < listItems.length - 1) {
              listTl!.to(
                item,
                { opacity: 0.25, backgroundColor: 'rgba(255, 255, 255, 0)', duration: 0.45, ease: EASE.NONE },
                idx + 0.55
              );
              if (content) {
                listTl!.to(
                  content,
                  { scale: 1, duration: 0.45, ease: EASE.NONE },
                  idx + 0.55
                );
              }
              if (titleEl) {
                listTl!.to(
                  titleEl,
                  { color: '#FFFFFF', duration: 0.45, ease: EASE.NONE },
                  idx + 0.55
                );
              }
              if (arrow) {
                listTl!.to(
                  arrow,
                  { scale: 1, color: '#FFFFFF', duration: 0.45, ease: EASE.NONE },
                  idx + 0.55
                );
              }
              if (numberEl) {
                listTl!.to(
                  numberEl,
                  { scale: 1, color: '#FFFFFF', duration: 0.45, ease: EASE.NONE },
                  idx + 0.55
                );
              }
            }
          });
        }
      }

      const mm = gsap.matchMedia();
      mm.add(`(min-width: ${BREAKPOINTS.MOBILE_CSS}px)`, () => {
        if (!headingRef.current || !ctaRef.current || !containerRef.current) return;

        const getTravelY = () => {
          if (!headingRef.current || !ctaRef.current) return 0;
          const gap = 24;
          const dist =
            ctaRef.current.offsetTop -
            headingRef.current.offsetTop -
            headingRef.current.offsetHeight -
            gap;
          return Math.max(0, dist);
        };

        gsap.to(headingRef.current, {
          y: getTravelY,
          ease: EASE.NONE,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => {
        mm.revert();
        listTl?.scrollTrigger?.kill();
        listTl?.kill();
        serviceAppearTrigger.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.SERVICES}
      className="pb-[var(--section-spacing-y)] pt-0 overflow-x-clip bg-transparent w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container text-[var(--color-white)]">
        <div className="grid grid-cols-1 md:grid-cols-12 w-full gap-y-12 md:gap-y-10">
          {/* 1. "WHAT WE BUILD" (Mobile: top | Desktop: scrolls down to stop above CTA) */}
          <div className="md:col-span-5 md:row-start-1 md:self-start">
            <h2
              ref={headingRef}
              className="service-item font-heading font-medium text-heading-2 uppercase tracking-tight text-[var(--color-white)] leading-[1.12] m-0"
            >
              What We Build
            </h2>
          </div>

          {/* 2. Service List (Mobile: middle | Desktop: right spanning 2 rows) */}
          <div className="md:col-span-6 md:col-start-7 md:row-start-1 md:row-span-2 relative">
            <span
              aria-hidden="true"
              className="service-item pointer-events-none absolute -top-2.5 left-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="service-item pointer-events-none absolute -top-2.5 right-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="service-item pointer-events-none absolute -bottom-2.5 left-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="service-item pointer-events-none absolute -bottom-2.5 right-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <ul className="flex flex-col list-none p-0 m-0 md:border-t md:border-white/15">
              {SERVICES_AUDIENCES.map((item, idx) => (
                <li
                  key={item.title}
                  onClick={() => scrollToTarget(`#${SECTION_IDS.CONTACT}`)}
                  className="service-list-item group relative flex items-center justify-start md:justify-end gap-4 py-4 sm:py-5 px-3 border-b border-white/15 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-white/60 origin-left md:origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />

                  <span className="service-list-number order-last md:order-first ml-auto md:ml-0 md:mr-auto font-tech font-medium text-label sm:text-body tracking-[0.18em] text-[var(--color-white)] shrink-0 tabular-nums origin-right md:origin-left">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="service-list-content flex flex-row-reverse md:flex-row items-center justify-end gap-4 sm:gap-5 min-w-0 text-left md:text-right origin-left md:origin-right">
                    <span className="service-list-title font-heading font-normal text-heading-3 uppercase tracking-tight leading-[1.08] text-[var(--color-white)] group-hover:translate-x-2 md:group-hover:-translate-x-2 transition-transform duration-300 ease-out truncate">
                      {item.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="service-list-arrow inline-flex items-center shrink-0 text-[var(--color-white)]"
                    >
                      <DiagonalArrow className="!w-[12px] !h-[12px] md:!w-[14px] md:!h-[14px]" />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. CTA (Mobile: below service list | Desktop: bottom-left flush with list end) */}
          <div ref={ctaRef} className="service-item md:col-span-5 md:row-start-2 md:self-end flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-4">
            <p className="font-body font-normal text-label uppercase tracking-[0.12em] text-[var(--color-white)]/90 leading-relaxed m-0 max-w-none">
              Have something else
              <br className="md:hidden" />{' '}
              in mind?
            </p>
            <a
              ref={talkBtnRef}
              href={`#${SECTION_IDS.CONTACT}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(`#${SECTION_IDS.CONTACT}`);
              }}
              onMouseMove={handleTalkMouseMove}
              onMouseLeave={handleTalkMouseLeave}
              className="group relative overflow-hidden inline-flex items-center shrink-0 bg-[var(--color-black)] text-[var(--color-white)] border border-[var(--color-white)]/45 hover:border-[var(--color-white)] px-3.5 py-2.5 font-heading font-normal text-label uppercase tracking-tight leading-none transition-[border-color,transform] duration-200 ease-out"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[var(--color-white)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[var(--color-black)] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                <span>Let&apos;s talk</span>
                <DiagonalArrow />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
