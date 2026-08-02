import { motion } from 'framer-motion'
import { Zap, Shield, Network, Brain, Search, Lock, Workflow, BarChart3, Gauge, Settings } from 'lucide-react'

export default function PlatformModules() {
  const modules = [
    { icon: Network, label: 'AI Gateway', desc: 'API routing & orchestration', color: 'text-blue-400' },
    { icon: Search, label: 'RAG Engine', desc: 'Hybrid search & retrieval', color: 'text-purple-400' },
    { icon: Brain, label: 'AI Agents', desc: 'Autonomous reasoning loop', color: 'text-pink-400' },
    { icon: Zap, label: 'Knowledge Graph', desc: 'Semantic relationships', color: 'text-yellow-400' },
    { icon: Gauge, label: 'Memory', desc: 'Context persistence', color: 'text-green-400' },
    { icon: Network, label: 'MCP Connectors', desc: '100+ integrations', color: 'text-cyan-400' },
    { icon: Workflow, label: 'Workflows', desc: 'Automation engine', color: 'text-orange-400' },
    { icon: Lock, label: 'Security', desc: 'Enterprise compliance', color: 'text-red-400' },
    { icon: BarChart3, label: 'Analytics', desc: 'Usage insights', color: 'text-indigo-400' },
    { icon: Settings, label: 'Admin Console', desc: 'Full control panel', color: 'text-slate-400' },
    { icon: Gauge, label: 'Observability', desc: 'Monitoring & alerts', color: 'text-emerald-400' },
    { icon: Brain, label: 'Prompt Studio', desc: 'Template management', color: 'text-violet-400' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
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
          <p className="section-subtitle mb-4">PLATFORM CAPABILITIES</p>
          <h2 className="section-title mb-6">
            Comprehensive <span className="gradient-text">Feature Set</span>
          </h2>
          <p className="text-mei-muted max-w-2xl mx-auto">
            Everything you need to build intelligent, enterprise-grade AI applications
          </p>
        </motion.div>

        {/* Modules Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {modules.map((module) => {
            const Icon = module.icon
            return (
              <motion.div
                key={module.label}
                variants={itemVariants}
                className="glass-card p-8 glow-element group cursor-pointer"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className={`w-12 h-12 ${module.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={48} />
                </div>
                <h3 className="text-lg font-bold mb-2">{module.label}</h3>
                <p className="text-mei-muted text-sm">{module.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Feature highlight */}
        <motion.div
          className="glass-card p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4">All Features Enterprise-Ready</h3>
          <p className="text-mei-muted mb-8 max-w-2xl mx-auto">
            Every module is built with enterprise security, scalability, and compliance in mind. Deploy with confidence.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {[
              { label: 'SOC 2 Type II', icon: '✓' },
              { label: 'RBAC', icon: '✓' },
              { label: 'Audit Logs', icon: '✓' },
              { label: 'Encryption', icon: '✓' },
            ].map((feature) => (
              <div key={feature.label} className="flex items-center gap-2 text-mei-muted">
                <span className="text-mei-primary">{feature.icon}</span>
                <span>{feature.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
