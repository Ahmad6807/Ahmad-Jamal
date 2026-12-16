import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import { HERO, NAV_LINKS } from '../data/portfolio';

export default function HeroSection() {
  const { portrait } = HERO;

  return (
    <section
      id="home"
      className="relative flex h-screen w-full flex-col overflow-x-clip bg-[#0C0C0C]"
    >
      <FadeIn
        as="nav"
        aria-label="Primary"
        delay={0}
        y={-20}
        className="relative z-30 flex w-full items-center justify-between px-6 pt-6 md:px-10 md:pt-8"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
          >
            {link.label}
          </a>
        ))}
      </FadeIn>

      <div className="pointer-events-none relative z-20 mt-6 flex w-full justify-center overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40} className="flex w-full justify-center">
          <h1 className="hero-heading w-full min-w-max origin-center whitespace-nowrap text-center text-[14vw] font-black uppercase leading-none tracking-tight sm:text-[15vw] md:text-[16vw] lg:scale-x-[0.87] lg:text-[17.5vw]">
            {HERO.heading}
          </h1>
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30} className="w-full">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <img
              src={portrait.src}
              data-source-url={portrait.sourceUrl}
              alt={portrait.alt}
              width={1450}
              height={1570}
              draggable={false}
              className="block h-auto w-full select-none"
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex w-full items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          delay={0.35}
          y={20}
          className="max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
        >
          <p className="text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA]">
            {HERO.tagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
