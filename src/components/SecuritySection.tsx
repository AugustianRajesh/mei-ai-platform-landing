import { motion } from 'framer-motion'
import { Shield, Lock, CheckCircle2, Key } from 'lucide-react'

export default function SecuritySection() {
  const securityFeatures = [
    { icon: Shield, title: 'SOC 2 Type II', desc: 'Security compliance audit' },
    { icon: Lock, title: 'End-to-End Encryption', desc: 'AES-256 data encryption' },
    { icon: Key, title: 'RBAC', desc: 'Fine-grained access control' },
    { icon: CheckCircle2, title: 'Audit Logs', desc: 'Complete activity tracking' },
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
          <p className="section-subtitle mb-4">SECURITY & COMPLIANCE</p>
          <h2 className="section-title mb-6">
            Enterprise-Grade <span className="gradient-text">Security</span>
          </h2>
          <p className="text-mei-muted max-w-2xl mx-auto">
            Your data is protected with industry-leading security practices and compliance standards
          </p>
        </motion.div>

        {/* Security features grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {securityFeatures.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="glass-card p-8 text-center glow-element"
                whileHover={{ y: -8 }}
              >
                <Icon size={32} className="text-mei-primary mx-auto mb-4" />
                <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-mei-muted">{feature.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Compliance badges */}
        <motion.div
          className="glass-card p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Compliance & Standards</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { badge: '🔒', label: 'SOC 2 Type II' },
              { badge: '📋', label: 'ISO 27001' },
              { badge: '⚕️', label: 'HIPAA Ready' },
              { badge: '🌍', label: 'GDPR Compliant' },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl mb-2">{item.badge}</div>
                <p className="text-sm text-mei-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
