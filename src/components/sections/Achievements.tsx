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

const Achievements = () => {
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
    { t: 'Awards' },
    { t: 'and' },
    { t: 'honors', serif: true },
  ];
  const descriptionText =
    'Exam results, hackathon placements, competitive programming and the events I help organise.';

  const services = [
    {
      id: '01',
      title: 'JEE Advanced 2026',
      aside: 'Top 1% in India.',
      description:
        'I ranked around AIR 10,000 in JEE Advanced 2026, after placing in the 98.6th percentile in JEE Main 2025 among more than 1.4 million candidates. That result took me to IIT Bhilai.',
      items: [
        'JEE Advanced 2026: Top 1% (AIR ~10,000)',
        'JEE Main 2025: 98.6 percentile',
        'Joined IIT Bhilai in July 2026',
      ],
    },
    {
      id: '02',
      title: 'Hackathons',
      aside: 'Runner-up and nominated.',
      description:
        'I took second place at Epoch, the machine learning hackathon run by the IEEE Student Branch at NIT Durgapur, with a network intrusion detector. In 2026 my cyclone forecasting entry cleared the campus round of Smart India Hackathon.',
      items: [
        'Epoch ML hackathon: 2nd place (runner-up)',
        'Smart India Hackathon 2026: Cleared internal hackathon',,
      ],
    },
    {
      id: '03',
      title: 'Organising events',
      aside: 'Events for hundreds of students.',
      description:
        'I helped in running Major League Hacking events with OpenLake at IIT Bhilai, handling logistics, track planning and execution. Before that I helped plan workshops, guest lectures and competitions for the IEEE Student Branch at NIT Durgapur.',
      items: [
        'OpenLake, IIT Bhilai: 150+ hackathon participants',
        'IEEE Student Branch, NIT Durgapur: 200+ attendees',
        'Workshops, guest lectures and competitions',
      ],
    },
    {
      id: '04',
      title: 'Competitive programming',
      aside: 'Rated 1200 on Codeforces and 1600 on LeetCode.',
      description:
        'I solve algorithmic problems on Codeforces and LeetCode, which is where my data structures and algorithms practice comes from. My profiles on both platforms are linked in the footer.',
      // TODO: replace the handle lines with your current ratings, e.g. 'Codeforces: Specialist (1450)'.
      items: [
        'Codeforces: Blaze_Dragon123',
        'LeetCode: BlazingGun111',,
      ],
    },
  ];

  return (
    <section
      id="achievements"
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

export default Achievements;
