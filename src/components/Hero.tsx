import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import ArchitectureDiagram from './ArchitectureDiagram'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const trustLogos = [
    { name: 'dbt Labs', initials: 'dbt' },
    { name: 'Instacart', initials: 'IC' },
    { name: 'AngelList', initials: 'AL' },
    { name: 'Gusto', initials: 'G' },
    { name: 'Opendoor', initials: 'O' },
    { name: 'Jane', initials: 'J' },
    { name: 'Brex', initials: 'B' },
  ]

  return (
    <section className="min-h-screen pt-24 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-mei-primary/20 rounded-full blur-3xl"
          animate={{
            y: [0, 100, 0],
            x: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-mei-accent/20 rounded-full blur-3xl"
          animate={{
            y: [0, -100, 0],
            x: [0, -50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side content */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 bg-mei-card rounded-full border border-mei-border w-fit"
            >
              <Zap size={16} className="text-mei-primary" />
              <span className="text-sm text-mei-muted">ENTERPRISE AI PLATFORM</span>
            </motion.div>

            {/* Main title */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-hero font-bold leading-tight">
                The Truth Behind
                <br />
                <span className="gradient-text">Enterprise Intelligence</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-mei-muted leading-relaxed max-w-md"
            >
              Mei AI connects your knowledge, code, cloud and business systems to deliver accurate answers, powerful automations and intelligent agents.
            </motion.p>

            {/* Feature callouts */}
            <motion.div
              variants={itemVariants}
              className="flex gap-6 text-sm"
            >
              {[
                { icon: '🔗', label: 'Connect' },
                { icon: '🔍', label: 'Retrieve' },
                { icon: '✨', label: 'Generate' },
              ].map((feature) => (
                <div key={feature.label} className="flex flex-col items-center gap-2">
                  <span className="text-2xl">{feature.icon}</span>
                  <span className="text-mei-muted">{feature.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 pt-4"
            >
              <button className="glass-button inline-flex items-center gap-2 group">
                Book a Demo
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="glass-button-outline inline-flex items-center gap-2">
                Explore Platform
              </button>
            </motion.div>

            {/* Trust metric */}
            <motion.div
              variants={itemVariants}
              className="pt-8 border-t border-mei-border space-y-4"
            >
              <p className="text-xs uppercase text-mei-muted tracking-wider">Trusted by innovative teams</p>
              <div className="flex flex-wrap gap-4">
                {trustLogos.slice(0, 4).map((logo) => (
                  <div
                    key={logo.name}
                    className="w-10 h-10 bg-mei-card rounded-lg border border-mei-border flex items-center justify-center text-xs font-bold text-mei-primary"
                  >
                    {logo.initials}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Architecture diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden md:block"
          >
            <ArchitectureDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
