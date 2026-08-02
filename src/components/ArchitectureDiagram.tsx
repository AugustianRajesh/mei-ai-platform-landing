import { motion } from 'framer-motion'

export default function ArchitectureDiagram() {
  const CoreLayers = () => (
    <svg viewBox="0 0 300 400" className="w-full h-auto max-w-sm">
      {/* Background glow */}
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {/* Animated background circles */}
      <motion.circle
        cx="150"
        cy="150"
        r="120"
        fill="none"
        stroke="url(#purpleGrad)"
        strokeWidth="0.5"
        opacity="0.2"
        animate={{ r: [120, 130, 120] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.circle
        cx="150"
        cy="150"
        r="100"
        fill="none"
        stroke="url(#purpleGrad)"
        strokeWidth="0.5"
        opacity="0.3"
        animate={{ r: [100, 110, 100] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Core element */}
      <g filter="url(#glow)">
        <rect x="110" y="120" width="80" height="60" rx="8" fill="url(#purpleGrad)" />
        <text
          x="150"
          y="155"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
          fontFamily="Inter, sans-serif"
        >
          Mei AI
        </text>
        <text
          x="150"
          y="170"
          textAnchor="middle"
          fill="white"
          fontSize="9"
          fontFamily="Inter, sans-serif"
          opacity="0.7"
        >
          Core
        </text>
      </g>

      {/* Orbiting elements */}
      {[
        { angle: 0, label: 'GitHub' },
        { angle: 45, label: 'AWS' },
        { angle: 90, label: 'Azure' },
        { angle: 135, label: 'Slack' },
        { angle: 180, label: 'Jira' },
        { angle: 225, label: 'Notion' },
        { angle: 270, label: 'Cloud' },
        { angle: 315, label: 'Data' },
      ].map((item, idx) => {
        const rad = (item.angle * Math.PI) / 180
        const x = 150 + 85 * Math.cos(rad)
        const y = 150 + 85 * Math.sin(rad)

        return (
          <motion.g key={item.label}>
            {/* Connecting line */}
            <motion.line
              x1="150"
              y1="150"
              x2={x}
              y2={y}
              stroke="url(#purpleGrad)"
              strokeWidth="0.5"
              opacity="0.3"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                delay: idx * 0.1,
                repeat: Infinity,
              }}
            />

            {/* Orbiting element */}
            <motion.g
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                originX: 150,
                originY: 150,
              }}
            >
              <circle
                cx={x}
                cy={y}
                r="12"
                fill="rgba(124, 58, 237, 0.2)"
                stroke="url(#purpleGrad)"
                strokeWidth="1"
              />
              <text
                x={x}
                y={y + 3}
                textAnchor="middle"
                fill="white"
                fontSize="7"
                fontWeight="bold"
                fontFamily="Inter, sans-serif"
              >
                {item.label.slice(0, 2)}
              </text>
            </motion.g>
          </motion.g>
        )
      })}

      {/* Floating particles */}
      {[0, 1, 2, 3].map((i) => (
        <motion.circle
          key={`particle-${i}`}
          cx={150 + Math.random() * 100 - 50}
          cy={150 + Math.random() * 100 - 50}
          r="2"
          fill="rgba(124, 58, 237, 0.5)"
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            delay: i * 0.5,
            repeat: Infinity,
          }}
        />
      ))}
    </svg>
  )

  return (
    <motion.div
      className="relative"
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <CoreLayers />
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-mei-primary/10 to-transparent rounded-2xl"
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
    </motion.div>
  )
}
