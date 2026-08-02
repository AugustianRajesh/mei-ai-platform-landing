import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function PricingPreview() {
  const plans = [
    {
      name: 'Starter',
      price: 'Custom',
      description: 'For teams getting started',
      features: ['Up to 5 users', 'Basic connectors', 'Community support', 'Monthly billing'],
    },
    {
      name: 'Growth',
      price: 'Custom',
      description: 'For scaling teams',
      features: ['Up to 50 users', '100+ connectors', 'Priority support', 'Advanced analytics', 'Custom workflows'],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: ['Unlimited users', 'Custom integrations', '24/7 support', 'SLA guarantee', 'Dedicated account manager'],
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
          <p className="section-subtitle mb-4">PRICING</p>
          <h2 className="section-title mb-6">
            Simple, Transparent <span className="gradient-text">Plans</span>
          </h2>
          <p className="text-mei-muted max-w-2xl mx-auto">
            Choose the plan that fits your organization. All plans include a free trial.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              className={`glass-card p-8 flex flex-col ${plan.highlighted ? 'ring-2 ring-mei-primary scale-105' : ''}`}
              whileHover={{ y: -8 }}
            >
              {plan.highlighted && (
                <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-mei-primary/20 border border-mei-primary/50 rounded-full w-fit">
                  <span className="text-xs text-mei-primary font-semibold">MOST POPULAR</span>
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-mei-muted text-sm mb-4">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price === 'Custom' && <p className="text-sm text-mei-muted">Contact sales</p>}
              </div>

              <button className={plan.highlighted ? 'glass-button w-full mb-6' : 'glass-button-outline w-full mb-6'}>
                Get Started
              </button>

              <div className="space-y-3 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check size={18} className="text-mei-primary flex-shrink-0" />
                    <span className="text-sm text-mei-muted">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Custom plan note */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="text-mei-muted">
            Need something custom? <a href="#" className="text-mei-primary hover:text-mei-accent transition-colors">Talk to our sales team</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
