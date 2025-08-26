export const Footer = () => {
  return (
    <footer className="border-t border-slate-200 mt-24">
      <div className="container-responsive py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-600">© {new Date().getFullYear()} Elite Med India. All rights reserved.</p>
        <p className="text-sm">
          <a className="text-brand-dark hover:underline" href="mailto:info@elitemedindia.com">info@elitemedindia.com</a>
          <span className="mx-2">•</span>
          <a className="text-brand-dark hover:underline" href="tel:+919999999999">+91 99999 99999</a>
        </p>
      </div>
    </footer>
  )
}
