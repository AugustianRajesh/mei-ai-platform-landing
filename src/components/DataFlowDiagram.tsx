import { motion } from 'framer-motion'

export default function DataFlowDiagram() {
  const steps = [
    { num: '1', label: 'Question', desc: 'User asks' },
    { num: '2', label: 'Planner', desc: 'Intent analysis' },
    { num: '3', label: 'Retriever', desc: 'Find context' },
    { num: '4', label: 'Augment', desc: 'Enhance context' },
    { num: '5', label: 'Generate', desc: 'AI response' },
    { num: '6', label: 'Response', desc: 'Deliver answer' },
    { num: '7', label: 'Action', desc: 'Execute automation' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-24 px-6 border-t border-mei-border">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle mb-4">DATA FLOW</p>
          <h2 className="section-title mb-6">
            From Question to<br /><span className="gradient-text">Accurate Answer</span>
          </h2>
        </motion.div>

        {/* Flow diagram */}
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-8 flex-wrap">
            {steps.map((step, idx) => (
              <motion.div
                key={step.label}
                variants={itemVariants}
                className="flex flex-col items-center"
              >
                {/* Step circle */}
                <motion.div
                  className="w-20 h-20 bg-gradient-to-br from-mei-primary to-mei-accent rounded-2xl flex flex-col items-center justify-center mb-4 glow-element cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="text-2xl font-bold text-white">{step.num}</div>
                  <div className="text-xs text-white/80 mt-1">{step.label.split(' ')[0]}</div>
                </motion.div>

                {/* Label */}
                <div className="text-center">
                  <p className="font-semibold text-white mb-1">{step.label}</p>
                  <p className="text-xs text-mei-muted">{step.desc}</p>
                </div>

                {/* Arrow */}
                {idx < steps.length - 1 && (
                  <motion.svg
                    className="w-8 h-20 text-mei-primary mt-4 lg:mt-0 lg:absolute lg:left-1/2 lg:top-1/2"
                    viewBox="0 0 24 80"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <path
                      d="M12 0 L12 70 M12 70 L6 64 M12 70 L18 64"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                  </motion.svg>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline visualization */}
        <motion.div
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-xl font-bold mb-8">Complete Pipeline Timeline</h3>

          {/* Animated timeline */}
          <div className="space-y-6">
            {[
              { phase: 'Input', time: '0ms', desc: 'User submits query' },
              { phase: 'Planning', time: '50ms', desc: 'Analyze intent and select tools' },
              { phase: 'Retrieval', time: '150ms', desc: 'Fetch relevant context from all sources' },
              { phase: 'Processing', time: '300ms', desc: 'Enrich context with metadata and rerank' },
              { phase: 'Generation', time: '400ms', desc: 'Generate response using LLM' },
              { phase: 'Output', time: '450ms', desc: 'Stream or batch response to user' },
              { phase: 'Execution', time: '500ms+', desc: 'Execute any required automations' },
            ].map((item, idx) => (
              <motion.div
                key={item.phase}
                className="flex items-center gap-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <div className="flex-shrink-0 w-24">
                  <div className="h-1.5 bg-mei-primary rounded-full" style={{ width: `${(idx + 1) * 13}%` }} />
                </div>
                <div className="flex-grow">
                  <p className="font-semibold text-white">{item.phase}</p>
                  <p className="text-sm text-mei-muted">{item.desc}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="font-mono text-mei-primary text-sm">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Performance note */}
          <motion.div
            className="mt-8 p-4 bg-mei-primary/10 border border-mei-primary/30 rounded-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <p className="text-sm text-mei-muted">
              <span className="text-mei-primary font-semibold">End-to-end latency:</span> Sub-500ms for most queries with advanced caching and optimization
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
