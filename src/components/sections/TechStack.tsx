'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { socials } from '@/lib/site';
import AnimatedHeading from '@/components/ui/AnimateHeading';

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'tools';
  icon: string;
  level?: string;
  description?: string;
}

export interface StackCategory {
  id: string;
  title: string;
  label?: string;
  description?: string;
  technologies: TechItem[];
}

export const STACK_SECTIONS: StackCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    technologies: [
      { name: 'JavaScript', category: 'frontend', icon: '/Services/js.png' },
      { name: 'TypeScript', category: 'frontend', icon: '/Services/typescript.svg' },
      { name: 'React', category: 'frontend', icon: '/Services/react.png' },
      { name: 'Next.js', category: 'frontend', icon: '/Services/next.webp' },
      { name: 'Redux Toolkit', category: 'frontend', icon: '/Services/reduxtoolkit.svg' },
      { name: 'Tailwind CSS', category: 'frontend', icon: '/Services/tailwind.png' },
      { name: 'Bootstrap', category: 'frontend', icon: '/Services/bootstrap.svg' },
      { name: 'GSAP', category: 'frontend', icon: '/Services/gsap.png' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & real-time',
    technologies: [
      { name: 'Node.js', category: 'backend', icon: '/Services/node.png' },
      { name: 'Express.js', category: 'backend', icon: '/Services/express.png' },
      { name: 'Socket.io', category: 'backend', icon: '/Services/socketio.svg' },
      { name: 'Firebase', category: 'backend', icon: '/Services/firebase.svg' },
    ],
  },
  {
    id: 'database',
    title: 'Database & ORM',
    technologies: [
      { name: 'MongoDB', category: 'database', icon: '/Services/mongodb.svg' },
      { name: 'Mongoose', category: 'database', icon: '/Services/mongoose.svg' },
      { name: 'MySQL', category: 'database', icon: '/Services/mysql.svg' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & cloud',
    technologies: [
      { name: 'Docker', category: 'devops', icon: '/Services/docker.svg' },
      { name: 'GitHub Actions', category: 'devops', icon: '/Services/githubactions.svg' },
      { name: 'AWS', category: 'devops', icon: '/Services/aws.webp' },
      { name: 'Nginx', category: 'devops', icon: '/Services/nginx.svg' },
      { name: 'Linux', category: 'devops', icon: '/Services/linux.svg' },
    ],
  },
  {
    id: 'tools',
    title: 'AI, testing & tools',
    technologies: [
      { name: 'Gemini AI', category: 'tools', icon: '/Services/geminiai.svg' },
      { name: 'Jest', category: 'tools', icon: '/Services/jest.svg' },
      { name: 'Zod', category: 'tools', icon: '/Services/zod.svg' },
      { name: 'Stripe', category: 'tools', icon: '/Services/stripe.svg' },
      { name: 'Cloudinary', category: 'tools', icon: '/Services/cloudinary.svg' },
      { name: 'Git', category: 'tools', icon: '/Services/git.png' },
      { name: 'Postman', category: 'tools', icon: '/Services/postman-icon.svg' },
      { name: 'Figma', category: 'tools', icon: '/Services/figma.png' },
    ],
  },
];

const ALL_TECH = STACK_SECTIONS.flatMap((sec) =>
  sec.technologies.map((tech) => ({ ...tech, group: sec.title })),
);

// Soft fade at the top and bottom edge of the scrolling list.
const LIST_MASK =
  'linear-gradient(to bottom, transparent 0%, #000 16%, #000 70%, transparent 100%)';

const TechStack = () => {
  const containerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();

  const headingWords = [
    { t: 'What' },
    { t: 'I' },
    { t: 'reach', serif: true },
    { t: 'for' },
  ];
  const descriptionText = 'The tools and technologies you use most often.';

  useGSAP(
    () => {
      const panel = panelRef.current;
      const viewport = viewportRef.current;
      const list = listRef.current;
      if (reduced || !panel || !viewport || !list) return;

      const items = Array.from(list.children) as HTMLElement[];
      let centers: number[] = [];
      let focusY = 0;
      let travel = 1;
      let height = 1;
      let active = -1;

      // Where each item sits inside the list, and where the "focus line" is.
      const measure = () => {
        height = viewport.clientHeight;
        focusY = height * 0.42;
        centers = items.map((el) => el.offsetTop + el.offsetHeight / 2);
        travel = Math.max(1, centers[centers.length - 1] - centers[0]);
      };

      // progress 0 = first item on the focus line, 1 = last item on it.
      const render = (progress: number) => {
        const y = focusY - centers[0] - progress * travel;
        list.style.transform = `translate3d(0, ${y}px, 0)`;

        const reach = height * 0.5;
        let nearest = 0;
        let nearestDist = Infinity;
        items.forEach((el, i) => {
          const dist = Math.abs(centers[i] + y - focusY);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearest = i;
          }
          el.style.opacity = Math.max(0.06, 1 - dist / reach).toFixed(3);
        });

        if (nearest !== active) {
          if (active >= 0) items[active].removeAttribute('data-active');
          items[nearest].setAttribute('data-active', 'true');
          active = nearest;
        }
      };

      measure();
      // A short pause on the last item before the page scrolls on.
      const holdAfter = () => height * 0.3;

      ScrollTrigger.create({
        trigger: panel,
        start: 'top top',
        end: () => {
          measure();
          return `+=${travel + holdAfter()}`;
        },
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) =>
          render(Math.min(1, (self.progress * (travel + holdAfter())) / travel)),
        onRefresh: (self) =>
          render(Math.min(1, (self.progress * (travel + holdAfter())) / travel)),
      });

      // Web fonts change the text size, so measure again once they load.
      let cancelled = false;
      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
      return () => {
        cancelled = true;
      };
    },
    { scope: containerRef, dependencies: [reduced] },
  );

  return (
    <section
      ref={containerRef}
      id="tech-stack"
      className="relative z-10 bg-ink text-light rounded-b-4xl overflow-hidden"
    >
      <div
        ref={panelRef}
        className={`relative flex flex-col md:flex-row ${
          reduced ? 'py-20 md:py-28' : 'h-svh'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-12%] top-1/2 h-[60vh] w-[55vw] -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative z-10 flex shrink-0 flex-col justify-center gap-5 px-6 pt-24 pb-4 sm:px-8 md:w-[46%] md:gap-8 md:px-12 md:py-0 lg:w-[42%] lg:px-16">
          <AnimatedHeading
            words={headingWords}
            className="text-[clamp(2.25rem,5.2vw,5rem)]"
          />
          <p className="max-w-[34ch] font-sans text-base leading-relaxed text-gray-soft md:text-lg">
            {descriptionText}
          </p>
          <a
            href={socials.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn mt-2 inline-flex w-fit items-center justify-between gap-10 border border-cream/60 px-5 py-4 font-mono text-xs uppercase tracking-widest text-cream transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:gap-14"
          >
            View GitHub
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            >
              <path d="M2 12 12 2M4.5 2H12v7.5" />
            </svg>
          </a>
        </div>

        <div
          ref={viewportRef}
          className={`relative min-h-0 flex-1 px-6 sm:px-8 md:h-full md:pl-0 md:pr-12 lg:pr-16 ${
            reduced ? '' : 'overflow-hidden'
          }`}
          style={
            reduced
              ? undefined
              : { maskImage: LIST_MASK, WebkitMaskImage: LIST_MASK }
          }
        >
          <ul ref={listRef} className="will-change-transform">
            {ALL_TECH.map((tech) => (
              <li
                key={tech.name}
                className="group py-0.5 text-cream transition-colors duration-300 data-[active=true]:text-accent md:py-1"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display text-[clamp(2.25rem,9vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.045em] md:text-[clamp(2.75rem,5.4vw,5.5rem)]">
                    {tech.name}
                  </span>
                  <span
                    className={`mt-[1.1em] hidden items-center gap-2 whitespace-nowrap font-mono text-xs text-warm-light transition-opacity duration-300 lg:inline-flex lg:mt-[1.4em] ${
                      reduced ? 'opacity-100' : 'opacity-0 group-data-[active=true]:opacity-100'
                    }`}
                  >
                    <Image
                      src={tech.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 object-contain"
                    />
                    {tech.group}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
