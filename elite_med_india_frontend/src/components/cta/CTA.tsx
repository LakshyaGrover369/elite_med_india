export const CTA = () => {
  return (
    <section id="about" className="py-20">
      <div className="container-responsive">
        <div className="rounded-3xl p-8 md:p-12 border border-slate-200 bg-gradient-to-br from-white to-brand-light shadow-soft">
          <h2 className="text-3xl font-semibold text-brand-dark">Trusted by healthcare manufacturers</h2>
          <p className="text-slate-600 mt-2 max-w-3xl">
            Elite Med India blends domain expertise with modern engineering practices. Our SOLID-coded systems, modular tooling, and documented processes ensure reliability and scalability across product lines.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-slate-300 px-4 py-2 text-sm">ISO-like QA steps</span>
            <span className="rounded-full border border-slate-300 px-4 py-2 text-sm">Design for Manufacturability</span>
            <span className="rounded-full border border-slate-300 px-4 py-2 text-sm">End-to-end traceability</span>
            <span className="rounded-full border border-slate-300 px-4 py-2 text-sm">Sustainable processes</span>
          </div>
        </div>
      </div>
    </section>
  )
}
