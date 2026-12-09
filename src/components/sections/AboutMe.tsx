'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ReactiveSerif from '@/components/ui/ReactiveSerif';
import Portrait from '@/components/canvas/Portrait';

const CREDENTIALS = [
  {
    year: '2026-27',
    title: 'Research Intern',
    organization: 'IMPACT Lab, IIT Patna',
    type: 'Internship',
  },
  {
    year: '2026-30',
    title: 'B.Tech in Electrical Engineering',
    organization: 'Indian Institute of Technology, Bhilai',
    stat: 'First year (ongoing)',
    type: 'Education',
  },
  {
    year: '2026-now',
    title: 'Design and PR Member',
    organization: 'OpenLake, IIT Bhilai',
    stat: 'Core organizing committee for Major League Hacking events, with 150+ hackathon participants',
    type: 'Community',
  },
  {
    year: '2026',
    title: 'NIUS (Physics)',
    organization: 'HBCSE-TIFR, Mumbai',
    stat: 'Selected among the top 70 undergraduate students in India for Physics research',
    type: 'Recognition',
  },
  {
    year: '2025-26',
    title: 'Junior Coordinator',
    organization: 'IEEE Student Branch, NIT Durgapur',
    stat: 'Workshops, guest lectures and competitions for 200+ student attendees',
    type: 'Community',
  },
  {
    year: '2025-26',
    title: 'B.Tech in Electrical Engineering',
    organization: 'National Institute of Technology, Durgapur',
    stat: '8.97 CGPA, Dropped out',
    type: 'Education',
  },
];

const About = () => {
  const headingWords = [
    { t: "Who's" },
    { t: 'behind', serif: true },
    { t: 'the' },
    { t: 'screen' },
  ];
  const descriptionText ="Electrical Engineering undergraduate experimenting with stuff.";
  const aboutMeText = `Hello, I am Archit. I am a first-year Electrical Engineering undergraduate at IIT Bhilai, originally from Kataka (Cuttack), Odisha.\n\nGrowing up on the coast of Odisha sparked my interest in meteorological modeling, and that is how I got into forecasting with machine learning. My Cyclone Forecast Lab began as a Smart India Hackathon idea and grew into a benchmark of 15+ models across every ocean basin. I also do some competitive programming in my free time.\n\nIn 2026 I was selected for NIUS Physics at HBCSE-TIFR, and at IIT Bhilai I help run Major League Hacking events with OpenLake. Right now, I am exploring my life and finding new stuff to learn.`;
  const sectionRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const motionOk = '(prefers-reduced-motion: no-preference)';

      mm.add(motionOk, () => {
        gsap.fromTo(
          '.about-image-wrapper',
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: '.about-image-wrapper',
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );

        const experienceWords = gsap.utils.toArray<HTMLElement>('.experience-word > span');
        if (experienceWords.length) {
          gsap.fromTo(
            experienceWords,
            { yPercent: 120, rotate: 3 },
            {
              yPercent: 0,
              rotate: 0,
              duration: 1,
              stagger: 0.12,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: tableRef.current,
                start: 'top 82%',
                once: true,
              },
            },
          );
        }
      });

      // Desktop: headings rise in, pills pop in slowly with scroll.
      mm.add(`(min-width: 1024px) and ${motionOk}`, () => {
        gsap.utils.toArray<HTMLElement>('.path-card').forEach((card) => {
          const copy = card.querySelector('.path-copy');
          const pill = card.querySelector('.path-pill');
          if (copy) {
            gsap.fromTo(
              copy,
              { y: 46, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: { trigger: card, start: 'top 84%', once: true },
              },
            );
          }
          if (pill) {
            // Tied to scroll (not time) so the pop is slow and follows the reader.
            gsap.fromTo(
              pill,
              { scale: 0.5, opacity: 0, y: 28, transformOrigin: card.dataset.side === 'left' ? '12% 0%' : '88% 0%' },
              {
                scale: 1,
                opacity: 1,
                y: 0,
                ease: 'back.out(1.6)',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 76%',
                  end: 'top 38%',
                  scrub: 1.2,
                },
              },
            );
          }
        });
      });

      // Phone / tablet: simple vertical timeline.
      mm.add(`(max-width: 1023px) and ${motionOk}`, () => {
        gsap.utils.toArray<HTMLElement>('.cred-row').forEach((row, i) => {
          const dot = row.querySelector('.timeline-dot');
          const content = row.querySelector('.timeline-content');
          gsap.fromTo(
            row,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
              delay: i * 0.07,
              scrollTrigger: { trigger: row, start: 'top 90%', once: true },
            },
          );
          if (content) {
            gsap.fromTo(
              content,
              { x: 36, y: 18 },
              {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'power4.out',
                scrollTrigger: { trigger: row, start: 'top 87%', once: true },
              },
            );
          }
          if (dot) {
            gsap.fromTo(
              dot,
              { scale: 0 },
              {
                scale: 1,
                duration: 0.45,
                ease: 'back.out(2.5)',
                delay: 0.18,
                scrollTrigger: { trigger: row, start: 'top 87%', once: true },
              },
            );
          }
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <div className="bg-cream">
      <section
        ref={sectionRef}
        id="about"
        className="min-h-screen bg-ink text-light pt-24 pb-20 md:pt-32 md:pb-28 rounded-t-4xl overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="mb-10 md:mb-20">
            <AnimatedHeading
              words={headingWords}
              className="text-[clamp(2.5rem,7vw,6.5rem)] mb-4"
            />
            <ScrollWordReveal
              text={descriptionText}
              offset={['start 0.95', 'end 0.7']}
              className="text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-8 pb-16 md:pb-24 items-center">
            <div className="col-span-12 md:col-span-5 lg:col-span-5 flex items-center justify-center">
              <div className="about-image-wrapper relative group w-full max-w-[350px] md:max-w-[380px] aspect-[4/5] md:aspect-auto md:h-[480px] bg-elevated-dark rounded-2xl overflow-hidden border border-border-subtler shadow-2xl">
                <Portrait />
              </div>
            </div>

            <div className="col-span-12 md:col-span-7 lg:col-span-6 md:col-start-6 lg:col-start-7 flex flex-col justify-center space-y-8">
              <div className="space-y-6">
                {aboutMeText.split('\n\n').map((p, i) => (
                  <ScrollWordReveal
                    key={i}
                    text={p}
                    offset={['start 0.92', 'end 0.65']}
                    className="text-base sm:text-lg md:text-lg leading-relaxed font-sans"
                  />
                ))}
              </div>
            </div>
          </div>

          <div ref={tableRef} className="pt-12 md:pt-20 border-t border-white/10">
            <div className="mb-12 text-center md:mb-20">
              <h3 className="font-display text-[clamp(2.5rem,7vw,6.5rem)] font-semibold tracking-[-0.045em] leading-[0.95] text-light">
                <span className="experience-word inline-block overflow-hidden align-top"><span className="block">The</span></span>{' '}
                <span className="experience-word inline-block overflow-hidden align-top"><span className="serif-accent block normal-case tracking-[-0.05em] text-gold"><ReactiveSerif text="path" waveOnView /></span></span>{' '}
                <span className="experience-word inline-block overflow-hidden align-top"><span className="block">so far.</span></span>
              </h3>
            </div>

            {/* Desktop: alternating left / right cards */}
            <div className="mx-auto hidden max-w-6xl flex-col gap-16 lg:flex xl:gap-20">
              {CREDENTIALS.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={`${item.title}-${item.organization}`}
                    data-side={isLeft ? 'left' : 'right'}
                    className={`path-card w-[58%] ${isLeft ? 'text-left' : 'ml-auto text-right'}`}
                  >
                    <div className="path-copy">
                      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-warm-light">
                        {item.type} · {item.year}
                      </span>
                      <h4 className="mt-3 font-display text-[clamp(1.6rem,3.5vw,3.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-accent">
                        {item.title}
                      </h4>
                    </div>
                    <div
                      className={`path-pill relative z-10 -mt-2 w-fit max-w-[28rem] rounded-[2rem] border border-accent/40 bg-surface-card/95 px-6 py-4 text-left shadow-[0_18px_50px_-28px_rgba(0,0,0,0.9)] backdrop-blur ${
                        isLeft ? 'ml-[14%]' : 'ml-auto mr-[14%]'
                      }`}
                    >
                      <p className="font-mono text-xs leading-relaxed text-cream">{item.organization}</p>
                      {item.stat && <p className="mt-2 font-sans text-sm leading-relaxed text-warm-light">{item.stat}</p>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Phone / tablet: vertical timeline */}
            <div className="relative mx-auto max-w-2xl lg:hidden">
              <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-white/15" />
              <div className="flex flex-col gap-12">
                {CREDENTIALS.map((item) => (
                  <article key={`${item.title}-${item.organization}`} className="cred-row reveal-hide relative grid grid-cols-[32px_1fr] gap-x-5">
                    <div className="relative">
                      <span className="timeline-dot relative z-10 block h-[15px] w-[15px] rounded-full border-[3px] border-ink bg-accent" />
                    </div>
                    <div className="timeline-content pt-0">
                      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                        {item.type}<span className="text-warm-light"> · {item.year}</span>
                      </span>
                      <h4 className="mt-3 font-display text-[clamp(1.6rem,6vw,2.4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em] text-cream">
                        {item.title}
                      </h4>
                      <div className="mt-5 w-fit max-w-full rounded-[1.6rem] border border-accent/40 bg-surface-card/95 px-5 py-4">
                        <p className="font-mono text-xs leading-relaxed text-cream">{item.organization}</p>
                        {item.stat && <p className="mt-2 font-sans text-sm leading-relaxed text-warm-light">{item.stat}</p>}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;
