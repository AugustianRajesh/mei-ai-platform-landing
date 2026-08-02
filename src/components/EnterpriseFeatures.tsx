import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function EnterpriseFeatures() {
  const features = [
    {
      title: 'Advanced RAG',
      items: ['Hybrid search', 'Re-ranking', 'Context windows'],
    },
    {
      title: 'Intelligent Routing',
      items: ['Smart agent dispatch', 'Load balancing', 'Fallback handling'],
    },
    {
      title: 'Knowledge Management',
      items: ['Graph database', 'Semantic search', 'Relationship mapping'],
    },
    {
      title: 'Compliance & Audit',
      items: ['SOC 2 Type II', 'HIPAA ready', 'Audit logs'],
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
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
          <p className="section-subtitle mb-4">ENTERPRISE FEATURES</p>
          <h2 className="section-title">
            Built for the <span className="gradient-text">Enterprise</span>
          </h2>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold">{feature.title}</h3>
              <ul className="space-y-3">
                {feature.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-mei-primary flex-shrink-0" />
                    <span className="text-mei-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlight card */}
        <motion.div
          className="glass-card p-12 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { num: '99.99%', label: 'Uptime SLA' },
              { num: '<500ms', label: 'P99 Latency' },
              { num: '∞', label: 'Scalability' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.num}</div>
                <p className="text-mei-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
