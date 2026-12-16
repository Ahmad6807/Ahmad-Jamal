import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { PROJECTS, type Project, type ProjectImage } from '../data/portfolio';

const IMAGE_RADIUS = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

function DetailImage({
  image,
  alt,
  className,
}: {
  image: ProjectImage;
  alt: string;
  className: string;
}) {
  return (
    <img
      src={image.src}
      data-source-url={image.sourceUrl}
      alt={alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      draggable={false}
      className={`w-full select-none object-cover ${IMAGE_RADIUS} ${className}`}
    />
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div
      className="sticky top-24 h-[85vh] w-full md:top-32"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={{
          scale,
          top: index * 28,
          transformOrigin: 'top center',
          willChange: 'transform',
        }}
        className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-4 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:gap-5 sm:rounded-[50px] sm:p-6 md:gap-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="flex min-w-0 items-end gap-4 sm:gap-6 md:gap-8">
            <span
              aria-hidden="true"
              className="shrink-0 font-black leading-[0.8] tracking-tight text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>

            <div className="flex min-w-0 flex-col gap-1 pb-0.5 sm:gap-1.5 sm:pb-1.5 md:gap-2 md:pb-3">
              <span className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-[#D7E2EA]/55 sm:text-xs md:text-sm">
                {project.category}
              </span>
              <h3 className="text-[clamp(1.35rem,4.2vw,3.4rem)] font-medium uppercase leading-[0.95] tracking-tight text-[#D7E2EA]">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton projectName={project.name} className="self-start sm:self-auto" />
        </div>

        <div className="grid grid-cols-[2fr_3fr] gap-2.5 sm:gap-3 md:gap-4">
          <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3 md:gap-4">
            <DetailImage
              image={project.col1[0]}
              alt={`${project.name} detail 1`}
              className="h-[clamp(130px,16vw,230px)]"
            />
            <DetailImage
              image={project.col1[1]}
              alt={`${project.name} detail 2`}
              className="h-[clamp(160px,22vw,340px)]"
            />
          </div>

          <div className={`relative h-full min-h-0 overflow-hidden ${IMAGE_RADIUS}`}>
            <DetailImage
              image={project.col2}
              alt={`${project.name} main visual`}
              className="absolute inset-0 h-full"
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 w-full rounded-t-[40px] bg-[#0C0C0C] px-4 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-6 sm:pb-28 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-36 md:pt-28"
    >
      <FadeIn y={40} className="mb-14 sm:mb-16 md:mb-20">
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={stackRef} className="relative mx-auto w-full max-w-[1440px]">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
