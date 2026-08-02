import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function ArchitectureOverview() {
  const architectureSteps = [
    {
      title: 'Clients',
      description: 'Web, Mobile, API',
      icon: '📱',
      items: ['Web App', 'Mobile App', 'API/SDK'],
    },
    {
      title: 'Gateway',
      description: 'Auth, Rate Limit, Routing',
      icon: '🔐',
      items: ['Auth', 'Rate Limiting', 'Routing'],
    },
    {
      title: 'Orchestrator',
      description: 'Orchestration Engine',
      icon: '⚡',
      items: ['Prompt Engine', 'Agent Manager', 'Tool Registry'],
    },
    {
      title: 'RAG Engine',
      description: 'Search & Retrieval',
      icon: '🔍',
      items: ['Hybrid Search', 'Reranking', 'Context Builder'],
    },
    {
      title: 'MCP Connectors',
      description: '100+ Integrations',
      icon: '🔗',
      items: ['100+ Connectors', 'Custom Plugins'],
    },
    {
      title: 'Data Layer',
      description: 'Storage & Retrieval',
      icon: '💾',
      items: ['OpenSearch', 'Vector DB', 'Graph DB'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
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
          <p className="section-subtitle mb-4">ARCHITECTURE</p>
          <h2 className="section-title mb-6">
            Built for Scale,<br />Designed for Enterprise
          </h2>
          <p className="text-mei-muted max-w-2xl mx-auto">
            A modern, cloud-native architecture that scales intelligently and securely across your organization
          </p>
        </motion.div>

        {/* Architecture Flow */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {architectureSteps.map((step, idx) => (
            <motion.div
              key={step.title}
              variants={itemVariants}
              className="glass-card p-6 glow-element"
              whileHover={{ y: -8 }}
            >
              <div className="text-3xl mb-3">{step.icon}</div>
              <h3 className="font-bold text-white mb-1">{step.title}</h3>
              <p className="text-xs text-mei-muted mb-4">{step.description}</p>
              <ul className="space-y-2">
                {step.items.map((item) => (
                  <li key={item} className="text-xs text-mei-muted">
                    • {item}
                  </li>
                ))}
              </ul>

              {/* Arrow indicator */}
              {idx < architectureSteps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute -right-8 top-1/2 -translate-y-1/2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight size={20} className="text-mei-primary" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Full Architecture Diagram - Interactive */}
        <motion.div
          className="glass-card p-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Complete Platform Architecture</h3>
              <p className="text-mei-muted">End-to-end data flow with real-time processing pipeline</p>
            </div>

            {/* Interactive Architecture Diagram */}
            <div className="bg-mei-bg rounded-lg p-8 overflow-auto border border-mei-border">
              <svg viewBox="0 0 1200 800" className="w-full min-w-max" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="architectureGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="archGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#7C3AED" />
                  </marker>
                  <marker id="arrowhead-glow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#A855F7" />
                  </marker>
                </defs>

                {/* Layer 1: Clients */}
                <g>
                  <rect x="50" y="20" width="1100" height="100" rx="8" fill="rgba(124, 58, 237, 0.05)" stroke="#7C3AED" strokeWidth="1" opacity="0.3"/>
                  <text x="600" y="45" textAnchor="middle" fill="#A1A1AA" fontSize="12" fontWeight="bold">CLIENT LAYER</text>

                  {/* Client boxes */}
                  {[
                    { x: 100, label: 'Web App' },
                    { x: 280, label: 'Mobile' },
                    { x: 460, label: 'API/SDK' },
                    { x: 640, label: 'Webhooks' },
                    { x: 820, label: 'CLI' },
                    { x: 1000, label: 'Agents' },
                  ].map((item) => (
                    <g key={item.label}>
                      <motion.rect
                        x={item.x}
                        y="65"
                        width="140"
                        height="50"
                        rx="6"
                        fill="url(#archGradient)"
                        filter="url(#architectureGlow)"
                        initial={{ y: 65, opacity: 0.6 }}
                        whileInView={{ y: 60, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                      />
                      <text x={item.x + 70} y="95" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">{item.label}</text>
                    </g>
                  ))}
                </g>

                {/* Animated data flow lines - Layer 1 to 2 */}
                {[100, 280, 460, 640, 820, 1000].map((x, idx) => (
                  <motion.line
                    key={`flow-1-${idx}`}
                    x1={x + 70}
                    y1="115"
                    x2={x + 70}
                    y2="160"
                    stroke="url(#archGradient)"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      strokeWidth: [1, 3, 1],
                    }}
                    transition={{
                      duration: 2,
                      delay: idx * 0.15,
                      repeat: Infinity,
                    }}
                  />
                ))}

                {/* Layer 2: Gateway & Orchestrator */}
                <g>
                  <rect x="100" y="160" width="450" height="80" rx="8" fill="rgba(139, 92, 246, 0.1)" stroke="#8B5CF6" strokeWidth="1"/>
                  <text x="325" y="175" textAnchor="middle" fill="#8B5CF6" fontSize="11" fontWeight="bold">AI GATEWAY</text>
                  <text x="325" y="190" textAnchor="middle" fill="#A1A1AA" fontSize="10">Auth • Rate Limit • Routing</text>

                  <rect x="650" y="160" width="500" height="80" rx="8" fill="rgba(139, 92, 246, 0.1)" stroke="#8B5CF6" strokeWidth="1"/>
                  <text x="900" y="175" textAnchor="middle" fill="#8B5CF6" fontSize="11" fontWeight="bold">AI ORCHESTRATOR</text>
                  <text x="900" y="190" textAnchor="middle" fill="#A1A1AA" fontSize="10">Prompt • Agents • Tools</text>

                  {/* Connection between gateway and orchestrator */}
                  <motion.line
                    x1="550"
                    y1="200"
                    x2="650"
                    y2="200"
                    stroke="url(#archGradient)"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </g>

                {/* Data flow lines to Layer 3 */}
                {[325, 900].map((x, idx) => (
                  <motion.line
                    key={`flow-2-${idx}`}
                    x1={x}
                    y1="240"
                    x2={x}
                    y2="280"
                    stroke="url(#archGradient)"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      strokeWidth: [1, 3, 1],
                    }}
                    transition={{
                      duration: 2,
                      delay: idx * 0.2,
                      repeat: Infinity,
                    }}
                  />
                ))}

                {/* Layer 3: Processing */}
                <g>
                  <rect x="150" y="280" width="350" height="80" rx="8" fill="rgba(168, 85, 247, 0.1)" stroke="#A855F7" strokeWidth="1"/>
                  <text x="325" y="295" textAnchor="middle" fill="#A855F7" fontSize="11" fontWeight="bold">RAG ENGINE</text>
                  <text x="325" y="310" textAnchor="middle" fill="#A1A1AA" fontSize="10">Retrieval • Ranking • Context</text>

                  <rect x="700" y="280" width="350" height="80" rx="8" fill="rgba(168, 85, 247, 0.1)" stroke="#A855F7" strokeWidth="1"/>
                  <text x="875" y="295" textAnchor="middle" fill="#A855F7" fontSize="11" fontWeight="bold">LAMBDA WORKERS</text>
                  <text x="875" y="310" textAnchor="middle" fill="#A1A1AA" fontSize="10">Parallel Tasks • Processing</text>

                  {/* Connection between RAG and Lambda */}
                  <motion.line
                    x1="500"
                    y1="320"
                    x2="700"
                    y2="320"
                    stroke="url(#archGradient)"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  />
                </g>

                {/* Data flow lines to Layer 4 */}
                {[325, 875].map((x, idx) => (
                  <motion.line
                    key={`flow-3-${idx}`}
                    x1={x}
                    y1="360"
                    x2={x}
                    y2="400"
                    stroke="url(#archGradient)"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      strokeWidth: [1, 3, 1],
                    }}
                    transition={{
                      duration: 2,
                      delay: idx * 0.2,
                      repeat: Infinity,
                    }}
                  />
                ))}

                {/* Layer 4: Data Integration & Queuing */}
                <g>
                  <rect x="50" y="400" width="1100" height="100" rx="8" fill="rgba(124, 58, 237, 0.05)" stroke="#7C3AED" strokeWidth="1" opacity="0.3"/>
                  <text x="600" y="420" textAnchor="middle" fill="#A1A1AA" fontSize="12" fontWeight="bold">INTEGRATION & QUEUING LAYER</text>

                  {/* Integration boxes */}
                  {[
                    { x: 80, label: 'SQS' },
                    { x: 180, label: 'Kafka' },
                    { x: 280, label: 'MCP Connectors' },
                    { x: 480, label: 'DQL Engine' },
                    { x: 660, label: 'GitHub API' },
                    { x: 800, label: 'AWS SDK' },
                    { x: 920, label: 'Slack API' },
                    { x: 1050, label: 'Custom APIs' },
                  ].map((item) => (
                    <motion.rect
                      key={item.label}
                      x={item.x}
                      y="435"
                      width="90"
                      height="40"
                      rx="6"
                      fill="rgba(124, 58, 237, 0.3)"
                      stroke="#7C3AED"
                      strokeWidth="1"
                      initial={{ opacity: 0.5 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1, duration: 0.5 }}
                      animate={{
                        boxShadow: [
                          '0 0 10px rgba(124, 58, 237, 0.3)',
                          '0 0 20px rgba(124, 58, 237, 0.6)',
                          '0 0 10px rgba(124, 58, 237, 0.3)',
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  ))}

                  {/* Labels for integration boxes */}
                  {[
                    { x: 125, label: 'SQS' },
                    { x: 225, label: 'Kafka' },
                    { x: 325, label: 'MCP' },
                    { x: 525, label: 'DQL' },
                    { x: 705, label: 'GitHub' },
                    { x: 845, label: 'AWS' },
                    { x: 965, label: 'Slack' },
                    { x: 1095, label: 'API' },
                  ].map((item) => (
                    <text key={`label-${item.label}`} x={item.x} y="460" textAnchor="middle" fill="#A1A1AA" fontSize="9">{item.label}</text>
                  ))}
                </g>

                {/* Data flow lines to Layer 5 */}
                <motion.path
                  d="M 600 500 L 600 540"
                  stroke="url(#archGradient)"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead)"
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    strokeWidth: [1, 3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />

                {/* Layer 5: Data Storage */}
                <g>
                  <rect x="50" y="540" width="1100" height="100" rx="8" fill="rgba(124, 58, 237, 0.05)" stroke="#7C3AED" strokeWidth="1" opacity="0.3"/>
                  <text x="600" y="560" textAnchor="middle" fill="#A1A1AA" fontSize="12" fontWeight="bold">DATA PERSISTENCE LAYER</text>

                  {/* Storage boxes */}
                  {[
                    { x: 120, label: 'OpenSearch', desc: 'Full-text' },
                    { x: 320, label: 'Vector DB', desc: 'Embeddings' },
                    { x: 520, label: 'PostgreSQL', desc: 'Relational' },
                    { x: 720, label: 'S3 Bucket', desc: 'Files' },
                    { x: 920, label: 'Graph DB', desc: 'Knowledge' },
                  ].map((item) => (
                    <g key={item.label}>
                      <motion.rect
                        x={item.x}
                        y="575"
                        width="140"
                        height="50"
                        rx="6"
                        fill="url(#archGradient)"
                        filter="url(#architectureGlow)"
                        initial={{ y: 575, opacity: 0.6 }}
                        whileInView={{ y: 570, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                      />
                      <text x={item.x + 70} y="595" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">{item.label}</text>
                      <text x={item.x + 70} y="610" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">{item.desc}</text>
                    </g>
                  ))}
                </g>

                {/* Layer 6: Output */}
                <g>
                  <motion.line
                    x1="600"
                    y1="640"
                    x2="600"
                    y2="680"
                    stroke="url(#archGradient)"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      strokeWidth: [1, 3, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />

                  <rect x="450" y="680" width="300" height="60" rx="8" fill="url(#archGradient)" filter="url(#architectureGlow)"/>
                  <text x="600" y="705" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">RESPONSE DELIVERY</text>
                  <text x="600" y="725" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10">Streaming • Batch • Real-time</text>
                </g>

                {/* Data metrics annotations */}
                <g>
                  <text x="1150" y="210" textAnchor="end" fill="#A1A1AA" fontSize="9" fontStyle="italic">&lt;50ms</text>
                  <text x="1150" y="320" textAnchor="end" fill="#A1A1AA" fontSize="9" fontStyle="italic">&lt;200ms</text>
                  <text x="1150" y="460" textAnchor="end" fill="#A1A1AA" fontSize="9" fontStyle="italic">&lt;300ms</text>
                  <text x="1150" y="590" textAnchor="end" fill="#A1A1AA" fontSize="9" fontStyle="italic">&lt;500ms</text>
                </g>
              </svg>
            </div>

            {/* Data flow metrics */}
            <motion.div
              className="grid grid-cols-4 gap-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {[
                { label: 'Throughput', value: '100K+ req/s' },
                { label: 'Latency', value: '<500ms P99' },
                { label: 'Storage', value: 'Unlimited' },
                { label: 'Availability', value: '99.99% SLA' },
              ].map((metric) => (
                <div key={metric.label} className="bg-mei-primary/10 border border-mei-primary/30 rounded-lg p-4 text-center">
                  <p className="text-mei-primary font-bold text-lg">{metric.value}</p>
                  <p className="text-xs text-mei-muted mt-1">{metric.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a href="#" className="inline-flex items-center gap-2 text-mei-primary hover:text-mei-accent transition-colors">
            View full architecture
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
