import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 rounded-3xl border border-slate-200/80 bg-white/75 p-8 shadow-soft backdrop-blur sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
        <div className="max-w-sm">
          <p className="kicker">SmallDevTool AI TOOLS</p>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Built for teams that need reliable, polished utility workflows without friction.
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-900">hello@smalldevtool.com</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Company</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>About</li>
            <li>Contact</li>
            <li><Link href="/pricing">Pricing</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Top Categories</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <Link href="/category/pdf-tools">PDF Tools</Link>
            </li>
            <li>
              <Link href="/category/image-tools">Image Tools</Link>
            </li>
            <li>
              <Link href="/category/ai-tools">AI Tools</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Legal</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Privacy</li>
            <li>Terms</li>
            <li>Status</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t border-slate-200/80 pt-5 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} SmallDevTool. All rights reserved.</p>
      </div>
    </footer>
  );
}
