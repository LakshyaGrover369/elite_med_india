import { useState } from 'react'

export const ContactForm = () => {
  const [state, setState] = useState({ name: '', email: '', message: '' })

  const mailto = `mailto:info@elitemedindia.com?subject=Inquiry from ${encodeURIComponent(state.name)}&body=${encodeURIComponent(state.message + '\n\n' + state.email)}`

  return (
    <section id="contact" className="py-20">
      <div className="container-responsive grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-semibold text-brand-dark">Let’s Build Together</h2>
          <p className="text-slate-600 mt-2">Tell us about your requirements. We’ll get back within 1 business day.</p>
          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            <li>📍 Bhiwadi, Rajasthan, India</li>
            <li>📞 +91 99999 99999</li>
            <li>✉️ info@elitemedindia.com</li>
          </ul>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-soft">
          <div className="grid sm:grid-cols-2 gap-4">
            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-teal" placeholder="Your name" value={state.name} onChange={e => setState(s => ({...s, name: e.target.value}))} />
            <input type="email" className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-teal" placeholder="Email" value={state.email} onChange={e => setState(s => ({...s, email: e.target.value}))} />
          </div>
          <textarea className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-brand-teal w-full mt-4" rows={5} placeholder="Project details / requirements" value={state.message} onChange={e => setState(s => ({...s, message: e.target.value}))} />
          <div className="mt-4 flex gap-3">
            <a href={mailto} className="rounded-xl px-5 py-3 bg-brand-teal text-white shadow-soft">Send Email</a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="rounded-xl px-5 py-3 border border-brand-teal/30 text-brand-dark hover:border-brand-teal">WhatsApp</a>
          </div>
        </form>
      </div>
    </section>
  )
}
