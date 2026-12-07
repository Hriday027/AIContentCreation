import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FlowText({
  text,
  as: Tag = 'h1',
  variant = 'aurora',
  className = '',
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();
  const gradientClass =
    variant === 'sunset' ? 'flow-text-sunset' : variant === 'cyan' ? 'flow-text-cyan' : 'flow-text';

  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <Tag className={`${gradientClass} ${className}`}>{text}</Tag>;
  }

  return (
    <Tag className={`${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.55,
            delay: delay + idx * 0.045,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`inline-block ${gradientClass}`}
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
