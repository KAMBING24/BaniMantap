---
name: web-animation-framer-motion
description: "Guidelines and best practices for creating smooth, premium web micro-animations, page transitions, layout animations, gesture responses, and reduced-motion fallbacks using Framer Motion and modern CSS in React/Next.js. Use this skill when designing or implementing interactive motion."
---

# Web Animation & Micro-Interactions Skill (Framer Motion)

Design guidelines and implementation patterns for crafting fluid, high-frame-rate, and accessible animations that elevate user experience to a premium tier.

## 1. Principles of Purposeful Motion
- **Function Before Flash**: Animations should provide spatial continuity, confirm actions, guide user focus, and communicate state changes.
- **Duration & Timing**:
  - Micro-interactions (hover, active, toggle): **150ms – 250ms**.
  - Dropdowns, modals, dialogs: **200ms – 350ms**.
  - Full-page or major section transitions: **350ms – 500ms**.
  - Exit transitions should generally be faster (10-20% shorter) than enter transitions.
- **Natural Easing**:
  - Enter: `easeOut` (`[0.16, 1, 0.3, 1]`) — starts fast, lands smoothly.
  - Exit: `easeIn` (`[0.7, 0, 0.84, 0]`) — starts smoothly, clears fast.
  - Springs: prefer spring physics for natural tactile feels:
    ```typescript
    transition: { type: "spring", stiffness: 400, damping: 30 }
    ```

## 2. Respect Accessibility (`prefers-reduced-motion`)
Always respect users who prefer reduced motion. Framer Motion makes this seamless:
```tsx
'use client';
import { motion, useReducedMotion } from 'framer-motion';

export function Card({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants}
      className="p-6 bg-card rounded-xl shadow-sm border border-border"
    >
      {children}
    </motion.div>
  );
}
```

## 3. High-Impact Motion Patterns

### A. Staggered Container & Children
Animate lists, card grids, and navigation items smoothly:
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
};
```

### B. Shared Layout Animation (`layoutId`)
For tab indicators, active pills, or expanding cards:
```tsx
{isActive && (
  <motion.div
    layoutId="active-pill"
    className="absolute inset-0 bg-primary rounded-full -z-10"
    transition={{ type: "spring", stiffness: 500, damping: 35 }}
  />
)}
```

### C. Exit Animations (`AnimatePresence`)
Ensure removed elements animate out before unmounting:
```tsx
import { AnimatePresence, motion } from 'framer-motion';

<AnimatePresence mode="wait">
  {isOpen && (
    <motion.div
      key="modal"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      {modalContent}
    </motion.div>
  )}
</AnimatePresence>
```

## 4. Performance Checklist
- Animate only GPU-composited properties: **`transform` (`scale`, `x`, `y`, `rotate`)** and **`opacity`**.
- NEVER animate `width`, `height`, `top`, `left`, `margin`, or `padding` directly (which causes layout thrashing and high CPU usage). Use `scale` or Framer Motion's `layout` prop instead.
- For infinite decorative background elements, verify CPU usage stays below 3%.
