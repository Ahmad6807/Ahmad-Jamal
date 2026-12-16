import { useEffect, useRef, useState } from 'react';
import { MARQUEE_ROWS } from '../data/portfolio';

const TILE_WIDTH = 420;
const TILE_HEIGHT = 270;
const TILE_GAP = 12;
const BASE_OFFSET = 200;
const SCROLL_FACTOR = 0.3;

type MarqueeImage = (typeof MARQUEE_ROWS)[number][number];

function MarqueeRow({
  images,
  direction,
  scrollOffset,
}: {
  images: readonly MarqueeImage[];
  direction: 'right' | 'left';
  scrollOffset: number;
}) {
  const tiles = [...images, ...images, ...images];
  // One full set plus its trailing gap. Starting one set to the left keeps
  // both rows filled while they travel in either direction.
  const setShift = images.length * (TILE_WIDTH + TILE_GAP);
  const travel = scrollOffset - BASE_OFFSET;
  const translateX = direction === 'right' ? -setShift + travel : -setShift - travel;

  return (
    <div className="w-full overflow-hidden">
      <div
        className="flex w-max gap-3"
        style={{
          transform: `translate3d(${translateX}px, 0, 0)`,
          willChange: 'transform',
        }}
      >
        {tiles.map((image, index) => (
          <img
            key={`${image.id}-${index}`}
            src={image.src}
            data-source-url={image.sourceUrl}
            alt={image.alt}
            width={TILE_WIDTH}
            height={TILE_HEIGHT}
            loading="lazy"
            draggable={false}
            className="h-[270px] w-[420px] shrink-0 select-none rounded-2xl object-cover"
          />
        ))}
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateOffset = () => {
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * SCROLL_FACTOR;
      setScrollOffset(offset);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Selected motion work"
      className="relative w-full overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow images={MARQUEE_ROWS[0]} direction="right" scrollOffset={scrollOffset} />
        <MarqueeRow images={MARQUEE_ROWS[1]} direction="left" scrollOffset={scrollOffset} />
      </div>
    </section>
  );
}
