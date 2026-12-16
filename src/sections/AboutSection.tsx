import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import { ABOUT } from '../data/portfolio';

const { moon, p59, lego, group } = ABOUT.decorations;

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        aria-hidden="true"
        className="pointer-events-none absolute left-[1%] top-[4%] z-0 w-[120px] select-none sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
      >
        <img
          src={moon.src}
          data-source-url={moon.sourceUrl}
          alt={moon.alt}
          draggable={false}
          className="block h-auto w-full"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] left-[3%] z-0 w-[100px] select-none sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
      >
        <img
          src={p59.src}
          data-source-url={p59.sourceUrl}
          alt={p59.alt}
          draggable={false}
          className="block h-auto w-full"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        aria-hidden="true"
        className="pointer-events-none absolute right-[1%] top-[4%] z-0 w-[120px] select-none sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
      >
        <img
          src={lego.src}
          data-source-url={lego.sourceUrl}
          alt={lego.alt}
          draggable={false}
          className="block h-auto w-full"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[3%] z-0 w-[130px] select-none sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
      >
        <img
          src={group.src}
          data-source-url={group.sourceUrl}
          alt={group.alt}
          draggable={false}
          className="block h-auto w-full"
        />
      </FadeIn>

      <div className="relative z-10 flex w-full flex-col items-center">
        <div className="flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              {ABOUT.heading}
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT.text}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.1} y={20} className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
