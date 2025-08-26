import { motion } from 'framer-motion'

const stats = [
  { label: 'Years Experience', value: '12+' },
  { label: 'Clients Served', value: '150+' },
  { label: 'On-time Delivery', value: '99.3%' },
  { label: 'Product SKUs', value: '300+' },
]

export const StatsBar = () => {
  return (
    <section aria-label="Key statistics" className="mt-12">
      <div className="container-responsive grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: idx * 0.05 }}
            className="rounded-2xl border border-slate-200 bg-white py-4 px-5 text-center shadow-soft"
          >
            <div className="text-2xl font-semibold text-brand-dark">{s.value}</div>
            <div className="text-xs text-slate-500">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
