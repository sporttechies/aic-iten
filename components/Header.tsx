"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

const item =
  "block w-full border-b border-white/10 px-3 py-3 text-left text-base font-semibold uppercase tracking-[.14em] text-white hover:text-[#ff9aa0] aria-[current=page]:text-[#ff9aa0] nav:w-auto nav:border-b-0";
const sub = `${item} text-[.92rem]`;

function Dropdown({
  id,
  label,
  open,
  onToggle,
  children,
}: {
  id: string;
  label: string;
  open: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <li className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => onToggle(id)}
        className={`${item} flex cursor-pointer items-center justify-between gap-1.5`}
      >
        {label}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`pl-3.5 nav:absolute nav:left-0 nav:top-full nav:min-w-[210px] nav:border-t-[3px] nav:border-brand nav:bg-nav nav:pl-0 nav:shadow-xl ${
          open ? "block" : "hidden nav:group-hover:block"
        }`}
      >
        {children}
      </div>
    </li>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState<string | null>(null);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDd(null);
  }, [pathname]);

  const cur = (href: string) => (pathname === href ? "page" : undefined);
  const toggleDd = (id: string) => setOpenDd((c) => (c === id ? null : id));

  return (
    <header className="sticky top-0 z-10 bg-nav pt-[env(safe-area-inset-top)]">
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-20 bg-black/55 transition-opacity motion-reduce:transition-none nav:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-3">
        <Link
          href="/"
          aria-label="Africa Inland Church Fellowship Iten, home"
          className="flex items-center gap-3.5 text-white"
        >
          <img
            alt=""
            src="/logo.jpg"
            className="h-[50px] w-[50px] rounded-full sm:h-[62px] sm:w-[62px]"
          />
          <div>
            <b className="block text-[1.5rem] font-bold leading-[1.1] tracking-[.1em] sm:text-[1.3rem] sm:tracking-[.04em]">
              <span className="sm:hidden">AIC</span>
              <span className="hidden sm:inline">AFRICA INLAND CHURCH</span>
            </b>
            <span className="block text-[.82rem] tracking-[.38em]">
              FELLOWSHIP ITEN
            </span>
          </div>
        </Link>

        <button
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((o) => !o)}
          className="cursor-pointer rounded-md border-2 border-white p-2 text-white nav:hidden"
        >
          <Menu size={24} aria-hidden="true" />
        </button>

        <nav
          id="nav"
          aria-label="Main"
          className={`fixed inset-y-0 right-0 z-30 w-[min(320px,84vw)] overflow-y-auto bg-nav px-5 pb-7 pt-[72px] shadow-[-10px_0_30px_rgba(0,0,0,.35)] transition-[transform,visibility] duration-300 motion-reduce:transition-none nav:visible nav:static nav:w-auto nav:translate-x-0 nav:overflow-visible nav:bg-transparent nav:p-0 nav:shadow-none ${
            menuOpen ? "visible translate-x-0" : "invisible translate-x-full"
          }`}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute right-4 top-3.5 flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-md border-2 border-white text-white nav:hidden"
          >
            <X size={22} aria-hidden="true" />
          </button>
          <ul className="flex flex-col nav:flex-row nav:items-center nav:gap-1.5">
            <li>
              <Link href="/" aria-current={cur("/")} className={item}>
                Home
              </Link>
            </li>
            <Dropdown
              id="about"
              label="About us"
              open={openDd === "about"}
              onToggle={toggleDd}
            >
              <Link href="/about" className={sub}>
                Our story
              </Link>
              <Link href="/visit" className={sub}>
                Visit us
              </Link>
            </Dropdown>
            <li>
              <Link
                href="/events"
                aria-current={cur("/events")}
                className={item}
              >
                Events
              </Link>
            </li>
            <li>
              <Link
                href="/sermons"
                aria-current={cur("/sermons")}
                className={item}
              >
                Sermons
              </Link>
            </li>
            <Dropdown
              id="connect"
              label="Connect"
              open={openDd === "connect"}
              onToggle={toggleDd}
            >
              <Link href="/prayer" className={sub}>
                Prayer requests
              </Link>
              <Link href="/visit" className={sub}>
                Contact
              </Link>
            </Dropdown>
            <li>
              <Link
                href="/give"
                aria-current={cur("/give")}
                className={`${item} nav:ml-2 nav:rounded-md nav:bg-brand nav:px-5 nav:text-white nav:hover:text-white nav:hover:brightness-110`}
              >
                Give
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
