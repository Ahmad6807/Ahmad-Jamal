import { Fragment, useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
};

type AnimatedCharProps = {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

function AnimatedChar({ char, index, total, progress }: AnimatedCharProps) {
  const start = index / total;
  const end = Math.min(1, (index + 1) / total);
  const opacity = useTransform(progress, [start, end], [0.2, 1], { clamp: true });

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {char}
      </span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }} aria-hidden="true">
        {char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const total = text.length;
  let cursor = 0;

  return (
    <p
      ref={paragraphRef}
      aria-label={text}
      className={className}
      style={style}
    >
      {words.map((word, wordIndex) => {
        const wordStart = cursor;
        cursor += word.length;
        const isLastWord = wordIndex === words.length - 1;
        if (!isLastWord) cursor += 1;

        return (
          <Fragment key={`${word}-${wordStart}`}>
            <span className="inline-block whitespace-nowrap" aria-hidden="true">
              {Array.from(word).map((char, charIndex) => (
                <AnimatedChar
                  key={`${char}-${wordStart + charIndex}`}
                  char={char}
                  index={wordStart + charIndex}
                  total={total}
                  progress={scrollYProgress}
                />
              ))}
            </span>
            {!isLastWord ? ' ' : null}
          </Fragment>
        );
      })}
    </p>
  );
}
