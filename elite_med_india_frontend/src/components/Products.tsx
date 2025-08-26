import { motion } from 'framer-motion'
import { fadeUp, stagger } from '@/utils/motion'

const catalog = [
  { name: 'Surgical Components', desc: 'High-precision parts for surgical devices and instruments.' },
  { name: 'Diagnostic Accessories', desc: 'Durable, compliant accessories for diagnostic equipment.' },
  { name: 'Tubing & Connectors', desc: 'Medical-grade tubing, fittings, and assemblies.' },
  { name: 'Custom Assemblies', desc: 'End-to-end design and manufacturing of custom parts.' },
]

export const Products = () => {
  return (
    <section id="products" className="py-20">
      <div className="container-responsive">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-semibold text-brand-dark">Core Offerings</h2>
          <p className="text-slate-600 mt-2">Focused product lines tailored to your needs.</p>
        </div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {catalog.map((p, i) => (
            <motion.article key={p.name} variants={fadeUp}
              className="group rounded-2xl bg-white border border-slate-200 p-6 shadow-soft hover:-translate-y-1 hover:shadow-lg transition">
              <div className="h-28 rounded-xl bg-gradient-to-br from-brand-teal/10 to-brand-gold/10 mb-4 group-hover:from-brand-teal/20 group-hover:to-brand-gold/20 transition" />
              <h3 className="font-semibold text-brand-dark">{p.name}</h3>
              <p className="text-sm text-slate-600 mt-1">{p.desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
