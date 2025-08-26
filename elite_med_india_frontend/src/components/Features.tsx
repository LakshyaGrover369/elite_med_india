import { motion } from 'framer-motion'
import { fadeUp, stagger } from '@/utils/motion'

const items = [
  { title: 'Precision Manufacturing', desc: 'Tight tolerances and consistent quality across batches.', icon: '🎯' },
  { title: 'Medical-Grade Materials', desc: 'Certified, traceable plastics & metals for patient safety.', icon: '🧬' },
  { title: 'Quality Assurance', desc: 'Multi-stage QA, documentation & lot control.', icon: '🧪' },
  { title: 'Custom Solutions', desc: 'Rapid prototyping and engineering support.', icon: '🛠️' },
  { title: 'Scalable Production', desc: 'From pilot runs to mass manufacturing.', icon: '📈' },
  { title: 'Global Logistics', desc: 'Reliable, on-time shipping and support.', icon: '🌍' },
]

export const Features = () => {
  return (
    <section id="quality" className="py-20">
      <div className="container-responsive">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-semibold text-brand-dark">Why Choose Us</h2>
          <p className="text-slate-600 mt-2">Built on trust, engineered for care.</p>
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((f) => (
            <motion.div key={f.title} variants={fadeUp} className="rounded-2xl p-6 bg-white border border-slate-200 shadow-soft hover:shadow-lg transition-shadow">
              <div className="size-10 grid place-content-center rounded-xl bg-brand-teal/10 text-2xl">{f.icon}</div>
              <h3 className="mt-4 font-semibold text-brand-dark">{f.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
