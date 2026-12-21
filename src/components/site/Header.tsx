import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Instagram } from "lucide-react";
import { FadeImage } from "@/components/site/FadeImage";
import { PinterestIcon } from "@/components/site/PinterestIcon";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (to: string) => {
    setOpen(false);
    navigate(to);
  };

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="relative mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/70 bg-white/75 py-2 pl-4 pr-2 shadow-[0_10px_30px_-14px_rgba(150,80,110,0.35)] backdrop-blur-md sm:pl-6 sm:pr-3">
          {/* Menu */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 flex-col items-start justify-center gap-[5px] rounded-full px-2 transition-colors hover:bg-secondary sm:w-12"
          >
            <span className="h-[2px] w-5 rounded-full bg-primary/80" />
            <span className="h-[2px] w-3.5 rounded-full bg-primary/80" />
            <span className="h-[2px] w-4.5 rounded-full bg-primary/80" />
          </button>

          {/* Logo */}
          <Link
            to="/"
            aria-label="Glam by Dia home"
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          >
            <FadeImage
              src="/images/brand-logo.webp"
              alt="Glam by Dia logo"
              width={523}
              height={477}
              className="block h-[4.9rem] w-[5.4rem] object-contain saturate-[0.7] drop-shadow-[0_3px_8px_rgba(95,64,75,0.16)] sm:h-[5.8rem] sm:w-[6.3rem]"
              loading="eager"
              fetchPriority="low"
              decoding="async"
            />
          </Link>
        </div>
      </header>

      {/* Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0 h-full w-full bg-plum/25 backdrop-blur-sm"
        />
        <aside
          className={`absolute left-0 top-0 flex h-full w-[300px] max-w-[85vw] flex-col gap-1 overflow-y-auto rounded-r-3xl bg-white/95 p-6 pt-8 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="mb-4 flex items-center justify-between">
            <FadeImage
              src="/images/brand-logo.webp"
              alt="Glam by Dia"
              width={523}
              height={477}
              className="h-16 w-[70px] object-contain saturate-[0.7]"
              loading="lazy"
              decoding="async"
            />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-plum transition-colors hover:bg-secondary"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          {NAV_LINKS.map((link) => {
            const className =
              "rounded-xl px-3 py-2.5 text-left font-display text-[1.05rem] text-plum transition-colors hover:bg-secondary";

            if ("href" in link) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className={className}
                >
                  {link.label}
                </a>
              );
            }

            return (
              <button key={link.to} onClick={() => go(link.to)} className={className}>
                {link.label}
              </button>
            );
          })}
          <div className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
            <a href={SITE.phoneHref} className="block py-1">
              {SITE.phoneDisplay}
            </a>
            <a href={SITE.emailHref} className="block break-all py-1">
              {SITE.email}
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram profile"
              className="flex min-h-10 items-center gap-2 rounded-lg px-1 py-1"
            >
              <Instagram aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
              <span>{SITE.instagramHandle}</span>
            </a>
            <a
              href={SITE.pinterest}
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest profile"
              className="flex min-h-10 items-center gap-2 rounded-lg px-1 py-1"
            >
              <PinterestIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
              <span>Pinterest</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
