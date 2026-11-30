import React from 'react';
import { motion, type Variants } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 'some',
} as const;

export const editorialContainerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const editorialItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: EDITORIAL_EASE,
    },
  },
};

export const editorialSubtleItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EDITORIAL_EASE,
    },
  },
};

export const EDITORIAL_CARD_HOVER = {
  y: -3,
  transition: { duration: 0.22, ease: EDITORIAL_EASE },
} as const;

export function StaggerGrid({
  children,
  className,
  mode = 'view',
  stagger = 0.06,
  delayChildren = 0.04,
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  mode?: 'view' | 'mount';
  stagger?: number;
  delayChildren?: number;
  as?: 'div' | 'ol' | 'ul';
}) {
  const variants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  const Component = as === 'ol' ? motion.ol : as === 'ul' ? motion.ul : motion.div;

  if (mode === 'mount') {
    return (
      <Component
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={EDITORIAL_VIEWPORT}
      className={className}
    >
      {children}
    </Component>
  );
}

export function RevealSection({
  children,
  className,
  delay = 0,
  y = 18,
  id,
  ariaLabelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  id?: string;
  ariaLabelledBy?: string;
}) {
  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledBy}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{ duration: 0.5, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export function RevealBlock({
  children,
  className,
  delay = 0,
  y = 16,
  mode = 'view',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  mode?: 'view' | 'mount';
}) {
  if (mode === 'mount') {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{ duration: 0.46, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
