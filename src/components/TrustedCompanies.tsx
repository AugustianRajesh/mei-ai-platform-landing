import { motion } from 'framer-motion'

export default function TrustedCompanies() {
  const companies = [
    { name: 'dbt Labs', initials: 'dbt', color: 'from-blue-600 to-blue-400' },
    { name: 'Instacart', initials: 'IC', color: 'from-green-600 to-green-400' },
    { name: 'AngelList', initials: 'AL', color: 'from-rose-600 to-rose-400' },
    { name: 'Gusto', initials: 'G', color: 'from-purple-600 to-purple-400' },
    { name: 'Opendoor', initials: 'O', color: 'from-orange-600 to-orange-400' },
    { name: 'Jane', initials: 'J', color: 'from-pink-600 to-pink-400' },
    { name: 'Brex', initials: 'B', color: 'from-indigo-600 to-indigo-400' },
    { name: 'Stripe', initials: 'ST', color: 'from-slate-600 to-slate-400' },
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
    <section className="py-20 px-6 border-t border-mei-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-subtitle mb-4">Trusted by innovative teams</p>
          <h2 className="section-title">
            Leading companies rely on <span className="gradient-text">Mei AI</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {companies.map((company) => (
            <motion.div
              key={company.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-6 flex items-center justify-center h-24 cursor-pointer group"
            >
              <div className="flex flex-col items-center gap-2 text-center">
                <div className={`w-12 h-12 bg-gradient-to-br ${company.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                  {company.initials}
                </div>
                <p className="text-xs text-mei-muted group-hover:text-mei-primary transition-colors">
                  {company.name.split(' ')[0]}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
