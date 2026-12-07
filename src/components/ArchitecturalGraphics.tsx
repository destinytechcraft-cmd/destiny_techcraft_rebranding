import { motion, useReducedMotion } from 'motion/react';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';

const LINE_TRANSITION = {
  duration: 1.1,
  ease: ARCHITECTURAL_EASE,
};

/**
 * 1. HeroGridGraphic
 * Right-aligned architectural wireframe for the dark #111111 Homepage Hero.
 * Features 1px #2A2A28 intersecting coordinate lines, nested rectangular frame,
 * JetBrains Mono coordinate labels (01 / BRAND, 02 / TECH, 03 / GROWTH, 04 / MEDIA),
 * and a 6x6px #D9531E burnt-orange square at the central intersection.
 */
export function HeroGridGraphic() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block w-full max-w-[340px] select-none"
    >
      <svg
        viewBox="0 0 340 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Outer architectural frame (1px #2A2A28) */}
        <motion.path
          d="M 1 1 H 339 V 239 H 1 Z"
          stroke="#2A2A28"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={LINE_TRANSITION}
        />

        {/* Nested inner rectangular frame (1px #2A2A28) */}
        <motion.path
          d="M 28 28 H 312 V 212 H 28 Z"
          stroke="#2A2A28"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...LINE_TRANSITION, delay: 0.1 }}
        />

        {/* Horizontal center axis line */}
        <motion.path
          d="M 1 120 H 339"
          stroke="#2A2A28"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...LINE_TRANSITION, delay: 0.15 }}
        />

        {/* Vertical center axis line */}
        <motion.path
          d="M 170 1 V 239"
          stroke="#2A2A28"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...LINE_TRANSITION, delay: 0.2 }}
        />

        {/* Corner precision tick marks */}
        <motion.path
          d="M 1 14 H 14 M 14 1 V 14 M 326 1 V 14 M 326 14 H 339 M 1 226 H 14 M 14 226 V 239 M 326 226 H 339 M 326 226 V 239"
          stroke="#2A2A28"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ ...LINE_TRANSITION, delay: 0.25 }}
        />

        {/* Quadrant Coordinate Labels (JetBrains Mono) */}
        <text
          x="40"
          y="50"
          fill="#ADABAA"
          className="font-mono text-[10px] tracking-[1.4px] uppercase"
        >
          01 / BRAND
        </text>
        <text
          x="182"
          y="50"
          fill="#ADABAA"
          className="font-mono text-[10px] tracking-[1.4px] uppercase"
        >
          02 / TECH
        </text>
        <text
          x="40"
          y="196"
          fill="#ADABAA"
          className="font-mono text-[10px] tracking-[1.4px] uppercase"
        >
          03 / GROWTH
        </text>
        <text
          x="182"
          y="196"
          fill="#ADABAA"
          className="font-mono text-[10px] tracking-[1.4px] uppercase"
        >
          04 / MEDIA
        </text>

        {/* Central 6x6px #D9531E burnt-orange intersection square */}
        <rect x="167" y="117" width="6" height="6" fill="#D9531E" />
      </svg>
    </div>
  );
}

/**
 * 2. ProcessSchematicGraphic
 * Clean horizontal 4-node architectural flow schematic (01 — 02 — 03 — 04)
 * using 1px #DCDCD6 connecting lines, sharp 0px square nodes, and a #D9531E
 * accent square on the active/first node.
 */
export function ProcessSchematicGraphic() {
  const shouldReduceMotion = useReducedMotion();

  const nodes = [
    { x: 24, index: '01', active: true },
    { x: 184, index: '02', active: false },
    { x: 344, index: '03', active: false },
    { x: 504, index: '04', active: false },
  ];

  return (
    <div aria-hidden="true" className="w-full max-w-[540px] select-none pt-gutter-sm">
      <svg
        viewBox="0 0 540 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Top & bottom subtle architectural baseline datum ticks */}
        <motion.path
          d="M 1 12 H 539 M 1 52 H 539"
          stroke="#DCDCD6"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={LINE_TRANSITION}
        />

        {/* Primary connecting horizontal flow line drawing left-to-right */}
        <motion.path
          d="M 36 32 H 172 M 196 32 H 332 M 356 32 H 492"
          stroke="#DCDCD6"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={LINE_TRANSITION}
        />

        {/* 4 Sharp 0px Square Nodes */}
        {nodes.map((node, idx) => (
          <g key={node.index}>
            {/* Vertical datum tick connecting node to top/bottom rails */}
            <motion.path
              d={`M ${node.x} 12 V 20 M ${node.x} 44 V 52`}
              stroke="#DCDCD6"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...LINE_TRANSITION, delay: idx * 0.08 }}
            />

            {/* Outer 24x24 sharp square node */}
            <motion.path
              d={`M ${node.x - 12} 20 H ${node.x + 12} V 44 H ${node.x - 12} Z`}
              stroke={node.active ? '#111111' : '#DCDCD6'}
              strokeWidth="1"
              fill="#F6F5F1"
              vectorEffect="non-scaling-stroke"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...LINE_TRANSITION, delay: idx * 0.08 }}
            />

            {/* Active node 6x6px #D9531E square indicator */}
            {node.active && (
              <rect x={node.x - 3} y={29} width="6" height="6" fill="#D9531E" />
            )}

            {/* Node monospace index label */}
            <text
              x={node.x + 18}
              y={26}
              fill={node.active ? '#111111' : '#5E5F5C'}
              className="font-mono text-[11px] tracking-[1.2px] uppercase"
            >
              {node.index}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * 3. StudioMatrixGraphic
 * Compact, minimal 1px #DCDCD6 2x2 architectural grid diagram representing
 * "4 Disciplines, 1 Studio" with a solid #111111 outer hairline border and
 * a 6x6px #D9531E square locking the center intersection.
 */
export function StudioMatrixGraphic() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="w-full max-w-[280px] select-none pt-gutter-sm">
      <svg
        viewBox="0 0 280 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Internal 1px #DCDCD6 2x2 divider hairlines */}
        <motion.path
          d="M 1 80 H 279 M 140 1 V 159"
          stroke="#DCDCD6"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={LINE_TRANSITION}
        />

        {/* Subtle inner architectural datum frame (1px #DCDCD6) */}
        <motion.path
          d="M 14 14 H 266 V 146 H 14 Z"
          stroke="#DCDCD6"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ ...LINE_TRANSITION, delay: 0.1 }}
        />

        {/* Solid #111111 outer 1px hairline border */}
        <motion.path
          d="M 1 1 H 279 V 159 H 1 Z"
          stroke="#111111"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ ...LINE_TRANSITION, delay: 0.15 }}
        />

        {/* 2x2 Discipline Monospace Coordinates */}
        <text
          x="24"
          y="36"
          fill="#5E5F5C"
          className="font-mono text-[10px] tracking-[1.2px] uppercase"
        >
          01 / DESIGN
        </text>
        <text
          x="152"
          y="36"
          fill="#5E5F5C"
          className="font-mono text-[10px] tracking-[1.2px] uppercase"
        >
          02 / TECH
        </text>
        <text
          x="24"
          y="134"
          fill="#5E5F5C"
          className="font-mono text-[10px] tracking-[1.2px] uppercase"
        >
          03 / GROWTH
        </text>
        <text
          x="152"
          y="134"
          fill="#5E5F5C"
          className="font-mono text-[10px] tracking-[1.2px] uppercase"
        >
          04 / MEDIA
        </text>

        {/* Central 6x6px #D9531E square locking the intersection */}
        <rect x="137" y="77" width="6" height="6" fill="#D9531E" />
      </svg>
    </div>
  );
}
