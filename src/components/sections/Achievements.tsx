'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';

// Where the first card pins (px from the top), how much of each earlier card stays
// visible, and how much narrower each card behind the front one becomes.
const STACK_TOP = 88;
const STACK_PEEK = 30;
const STACK_SHRINK = 0.04;

// Colour of the right-hand half of each card; cycles if you add more cards.
const CARD_TINTS = ['bg-accent', 'bg-gold', 'bg-accent-light'];

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = servicesRef.current.filter(Boolean) as HTMLDivElement[];
      const last = cards[cards.length - 1];

      // Every card pins a little lower than the one before it, so a thin strip of
      // each earlier card stays visible above the newest one, like a stack of tiles.
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: `top ${STACK_TOP + index * STACK_PEEK}px`,
          endTrigger: last,
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
        });

        // Cards further back also get slightly narrower as newer ones slide over them.
        const stepsBack = cards.length - 1 - index;
        if (stepsBack > 0) {
          gsap.to(card, {
            scale: 1 - STACK_SHRINK * stepsBack,
            transformOrigin: 'center top',
            ease: 'none',
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top bottom',
              endTrigger: last,
              end: `top ${STACK_TOP + (cards.length - 1) * STACK_PEEK}px`,
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);
    return () => mm.revert();
  }, []);

  const headingWords = [
    { t: 'How' },
    { t: 'I' },
    { t: 'work', serif: true },
  ];
  const descriptionText =
    "A short sentence describing the kinds of work you take on.";

  const services = [
    {
      id: '01',
      title: 'Service One',
      aside: 'A short tagline for this service.',
      description:
        'Describe the first service you offer in two or three sentences. Say what you do and what the client gets.',
      items: [
        'Key point or deliverable one',
        'Key point or deliverable two',
        'Key point or deliverable three',
      ],
    },
    {
      id: '02',
      title: 'Service Two',
      aside: 'A short tagline for this service.',
      description:
        'Describe the second service you offer in two or three sentences. Say what you do and what the client gets.',
      items: [
        'Key point or deliverable one',
        'Key point or deliverable two',
        'Key point or deliverable three',
      ],
    },
    {
      id: '03',
      title: 'Service Three',
      aside: 'A short tagline for this service.',
      description:
        'Describe the third service you offer in two or three sentences. Say what you do and what the client gets.',
      items: [
        'Key point or deliverable one',
        'Key point or deliverable two',
        'Key point or deliverable three',
      ],
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="min-h-screen bg-ink text-light overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-20 pb-10 md:pt-32 md:pb-20 border-y border-white/10">
        <div className="mb-10 md:mb-20">
          <AnimatedHeading
            words={headingWords}
            className="text-[clamp(2.5rem,7vw,6.5rem)] mb-4"
          />

          <div className="grid md:grid-cols-12 gap-4 md:gap-8">
            <div className="md:col-start-6 md:col-span-7 flex flex-col md:flex-row gap-3 md:gap-10">

              <ScrollWordReveal
                text={descriptionText}
                offset={['start 0.95', 'end 0.65']}
                className="max-w-2xl text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
              />
            </div>
          </div>
        </div>

        <div className="relative pb-0 md:pb-24">
          {services.map((service, index) => {
            // Colour block alternates: left on the 1st card, right on the 2nd, and so on.
            const colourLeft = index % 2 === 0;
            return (
            <div
              key={service.id}
              ref={(el) => {
                servicesRef.current[index] = el;
              }}
              className="relative mb-6 md:mb-24 grid md:grid-cols-2 overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-surface-card border border-surface-border shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]"
              style={{ zIndex: index + 1 }}
            >
              <div className={`order-2 ${colourLeft ? 'md:order-2' : 'md:order-1'} flex flex-col p-6 sm:p-8 md:p-12 md:min-h-[26rem]`}>
                <p className="font-mono text-xs tracking-widest text-gray-soft">
                  {service.id} / {String(services.length).padStart(2, '0')}
                </p>
                <h3 className="mt-4 md:mt-6 font-display text-light font-semibold tracking-[-0.035em] text-3xl md:text-4xl lg:text-5xl leading-[1.05]">
                  {service.title}
                </h3>
                <div className="mt-4 md:mt-6">
                  <ScrollWordReveal
                    text={service.description}
                    offset={['start 0.95', 'end 0.7']}
                    className="text-gray-soft text-base md:text-lg leading-relaxed font-sans"
                  />
                </div>

                <div className="mt-6 md:mt-auto md:pt-8 divide-y divide-border-subtle">
                  {service.items.map((item, i) => (
                    <div key={i} className="py-3 flex items-center gap-3 md:gap-4">
                      <span aria-hidden="true" className="text-accent text-[9px] shrink-0">
                        ◆
                      </span>
                      <span className="text-base md:text-lg font-medium font-sans text-light">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`order-1 ${colourLeft ? 'md:order-1' : 'md:order-2'} flex items-center justify-between gap-4 p-5 sm:p-6 md:flex-col md:items-start md:justify-between md:p-12 text-ink ${CARD_TINTS[index % CARD_TINTS.length]}`}
              >
                <span
                  aria-hidden="true"
                  className="font-display font-semibold leading-none tracking-[-0.05em] text-5xl md:text-[clamp(6rem,11vw,10rem)]"
                >
                  {service.id}
                </span>
                <p className="serif-accent text-lg md:text-3xl lg:text-4xl leading-[1.1] text-right md:text-left max-w-[16ch] md:max-w-[14ch]">
                  {service.aside}
                </p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
