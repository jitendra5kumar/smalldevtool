import Link from "next/link";
import Logo from "./Logo";
import { getCategories, getPopularTools } from "@/lib/tools";
import { SITE_TAGLINE } from "@/lib/seo";

type FooterLink = { label: string; href: string };

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link prefetch={false} href={link.href} className="inline-block py-1.5 text-sm text-slate-300 hover:text-white hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-slate-300">
      <div className="site-width grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
        <div className="max-w-xs sm:col-span-2 lg:col-span-1">
          <Logo inverted />
          <p className="mt-4 text-lg font-semibold leading-snug text-white">{SITE_TAGLINE}</p>
          <p className="mt-4 text-sm">
            <a href="mailto:hello@smalldevtool.com" className="hover:text-white hover:underline">
              hello@smalldevtool.com
            </a>
          </p>
        </div>
        <Column
          title="Categories"
          links={getCategories().map((category) => ({ label: category.title, href: `/category/${category.slug}` }))}
        />
        <Column title="Popular tools" links={getPopularTools(8).map((tool) => ({ label: tool.name, href: `/tools/${tool.slug}` }))} />
        <Column
          title="Explore"
          links={[
            { label: "All tools", href: "/categories" },
            { label: "Find a tool", href: "/categories/find" },
            { label: "Guides", href: "/blog" },
            { label: "Is it free?", href: "/pricing" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" }
          ]}
        />
        <Column
          title="Legal"
          links={[
            { label: "Privacy policy", href: "/privacy" },
            { label: "How files are handled", href: "/privacy#files" },
            { label: "Terms of use", href: "/terms" },
            { label: "Disclaimer", href: "/disclaimer" }
          ]}
        />
      </div>
      <div className="border-t border-white/15">
        <p className="site-width py-5 text-sm">&copy; {new Date().getFullYear()} SmallDevTool</p>
      </div>
    </footer>
  );
}
