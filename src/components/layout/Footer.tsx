import { FOOTER } from '@/constants'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">{FOOTER.builtWith}</p>
          <p className="text-zinc-500 text-sm">{FOOTER.copyright(new Date().getFullYear())}</p>
        </div>
      </div>
    </footer>
  )
}
