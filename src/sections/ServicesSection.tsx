import FadeIn from '../components/FadeIn';
import { SERVICES } from '../data/portfolio';

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-0 w-full rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        <FadeIn y={40}>
          <h2
            className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Services
          </h2>
        </FadeIn>

        <div className="mx-auto max-w-5xl">
          {SERVICES.map((service, index) => {
            const isLast = index === SERVICES.length - 1;

            return (
              <FadeIn
                key={service.number}
                delay={index * 0.1}
                y={30}
                className={`flex items-start gap-4 border-t border-[rgba(12,12,12,0.15)] py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12 ${
                  isLast ? 'border-b' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 font-black leading-[0.82] tracking-tight text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.number}
                </span>

                <div className="flex min-w-0 flex-col gap-2 pt-1 sm:gap-3 md:gap-4 md:pt-2">
                  <h3
                    className="font-medium uppercase leading-tight text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
