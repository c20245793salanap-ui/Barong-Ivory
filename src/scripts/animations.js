import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const media = gsap.matchMedia();

media.add(
  {
    motion: '(prefers-reduced-motion: no-preference)',
    compact: '(max-width: 650px)',
  },
  (matchContext) => {
    const { motion, compact } = matchContext.conditions;
    if (!motion) {
      gsap.set('.reveal, [data-hero-item], [data-page-title]', { clearProps: 'all' });
      return;
    }

    const context = gsap.context(() => {
      const hero = document.querySelector('[data-home-hero]');
      const heroItems = hero?.querySelectorAll('[data-hero-item]');

      if (heroItems?.length) {
        const intro = gsap.timeline({ delay: 0.12 });
        heroItems.forEach((element, index) => {
          intro.from(
            element,
            {
              y: compact ? 14 : 24,
              autoAlpha: 0,
              duration: 0.75,
              ease: 'power2.out',
            },
            index === 0 ? 0 : '-=0.48',
          );
        });
        gsap.fromTo(
          hero.querySelector('.hero__image'),
          { scale: 1.045 },
          { scale: 1, duration: 1.8, ease: 'power2.out', delay: 0.05 },
        );
        gsap.fromTo(
          hero.querySelector('.hero__shade'),
          { opacity: 0.65 },
          { opacity: 1, duration: 1.4, ease: 'power1.out' },
        );
      }

      const pageIntro = document.querySelector('[data-page-intro]');
      if (pageIntro) {
        const headerItems = pageIntro.querySelectorAll(
          '[data-page-eyebrow], [data-page-title], [data-page-description], [data-page-decoration]',
        );
        gsap.from(headerItems, {
          y: compact ? 12 : 18,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
        });
      }

      gsap.utils.toArray('.reveal:not(.story-card):not(.festival-card)').forEach((element) => {
        gsap.fromTo(
          element,
          { y: compact ? 12 : 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      ScrollTrigger.batch('.story-card, .festival-card', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: compact ? 12 : 20, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.62,
              stagger: compact ? 0.04 : 0.1,
              ease: 'power2.out',
              overwrite: true,
            },
          );
        },
      });

      const progress = document.querySelector('[data-scroll-progress]');
      if (progress) {
        gsap.to(progress, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'max',
            scrub: 0.2,
          },
        });
      }
    }, document.body);

    return () => context.revert();
  },
);
