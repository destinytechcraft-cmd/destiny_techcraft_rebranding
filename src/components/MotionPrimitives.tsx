import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const ARCHITECTURAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MaskedHeadlineProps {
  as?: 'h1' | 'h2';
  className?: string;
  children: ReactNode;
  staggerIndex?: number;
  immediate?: boolean;
}

export function MaskedHeadline({
  as = 'h2',
  className = '',
  children,
  staggerIndex = 0,
  immediate,
}: MaskedHeadlineProps) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;
  const shouldAnimateImmediately = immediate ?? as === 'h1';

  if (shouldReduceMotion) {
    return (
      <div>
        <Tag className={className}>{children}</Tag>
      </div>
    );
  }

  if (shouldAnimateImmediately) {
    return (
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.6,
          delay: staggerIndex * 0.08,
          ease: ARCHITECTURAL_EASE,
        }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.6,
        delay: staggerIndex * 0.08,
        ease: ARCHITECTURAL_EASE,
      }}
    >
      <Tag className={className}>{children}</Tag>
    </motion.div>
  );
}

interface HairlineDividerProps {
  dark?: boolean;
  className?: string;
}

export function HairlineDivider({ dark = false, className = '' }: HairlineDividerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        ease: ARCHITECTURAL_EASE,
      }}
      className={`h-[1px] w-full origin-left ${
        dark ? 'bg-outline-dark' : 'bg-outline'
      } ${className}`}
    />
  );
}
