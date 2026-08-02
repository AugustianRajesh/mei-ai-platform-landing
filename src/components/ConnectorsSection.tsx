import { motion } from 'framer-motion'

export default function ConnectorsSection() {
  const connectors = [
    { name: 'GitHub', category: 'Code' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Azure', category: 'Cloud' },
    { name: 'GCP', category: 'Cloud' },
    { name: 'Slack', category: 'Communication' },
    { name: 'Jira', category: 'Project' },
    { name: 'Confluence', category: 'Docs' },
    { name: 'Notion', category: 'Docs' },
    { name: 'Google Drive', category: 'Storage' },
    { name: 'SharePoint', category: 'Storage' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Redis', category: 'Cache' },
    { name: 'Snowflake', category: 'Data' },
    { name: 'OpenSearch', category: 'Search' },
    { name: 'S3', category: 'Storage' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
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
          <p className="section-subtitle mb-4">INTEGRATIONS</p>
          <h2 className="section-title mb-6">
            100+ <span className="gradient-text">Pre-built Connectors</span>
          </h2>
          <p className="text-mei-muted max-w-2xl mx-auto">
            Instantly connect to your favorite tools and services. Build custom MCP connectors in minutes.
          </p>
        </motion.div>

        {/* Connectors Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {connectors.map((connector) => (
            <motion.div
              key={connector.name}
              variants={itemVariants}
              className="glass-card p-6 flex flex-col items-center justify-center h-32 glow-element group cursor-pointer"
              whileHover={{ y: -6, scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-mei-primary to-mei-accent rounded-lg flex items-center justify-center text-white font-bold text-sm mb-3">
                {connector.name.slice(0, 2).toUpperCase()}
              </div>
              <p className="font-semibold text-sm text-center">{connector.name}</p>
              <p className="text-xs text-mei-muted mt-1">{connector.category}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* More connectors hint */}
        <motion.div
          className="glass-card p-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="text-2xl font-bold mb-2">...and 80+ more</p>
          <p className="text-mei-muted mb-6">
            Every integration is powered by MCP (Model Context Protocol) for standardized, secure connections.
          </p>
          <button className="glass-button-outline">
            Explore All Connectors
          </button>
        </motion.div>
      </div>
    </section>
  )
}
