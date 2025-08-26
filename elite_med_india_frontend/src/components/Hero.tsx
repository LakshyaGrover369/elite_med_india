import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { fadeUp, stagger } from '@/utils/motion'

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none"
           aria-hidden>
        <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full blur-3xl bg-brand-teal/40 animate-floaty" />
        <div className="absolute -bottom-24 -left-24 w-[520px] h-[520px] rounded-full blur-3xl bg-brand-gold/40 animate-floaty" />
      </div>
      <div className="container-responsive grid md:grid-cols-2 gap-10 items-center pt-10 md:pt-16">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-semibold leading-tight text-brand-dark">
            Manufacturing the <span className="text-brand-teal">Needs</span> for Better Care
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 text-slate-600 max-w-prose">
            We design and manufacture reliable medical components with precision, safety and quality you can trust.
            From prototyping to scale, we’re your partner in healthcare manufacturing.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 flex items-center gap-4">
            <Link href="#products" className="rounded-xl px-5 py-3 bg-brand-teal text-white shadow-soft hover:scale-[1.02] active:scale-[0.98] transition">Explore Products</Link>
            <Link href="#contact" className="rounded-xl px-5 py-3 border border-brand-teal/30 text-brand-dark hover:border-brand-teal transition">Get a Quote</Link>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-6 flex items-center gap-6 text-slate-600 text-sm">
            <div className="flex items-center gap-2"><span>⚙️</span> ISO-grade processes</div>
            <div className="flex items-center gap-2"><span>🧪</span> Material traceability</div>
            <div className="flex items-center gap-2"><span>🚚</span> On-time delivery</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }} viewport={{ once: true, amount: 0.3 }}
          className="relative group"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-teal/10 via-transparent to-brand-gold/10 blur-xl group-hover:opacity-100 opacity-0 transition" />
          <div className="relative bg-white rounded-3xl p-4 md:p-6 shadow-soft border border-slate-100">
            <Image src="/logo.jpg" alt="Elite Med India emblem" width={800} height={600}
                   className="w-full h-auto rounded-2xl object-contain" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
