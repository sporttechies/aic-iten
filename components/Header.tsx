"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const item =
  "block w-full border-b border-white/10 px-3 py-3 text-left text-base font-semibold uppercase tracking-[.14em] text-black hover:text-[#ff9aa0] aria-[current=page]:text-[#ff9aa0] nav:w-auto nav:border-b-0";

const navItem =
  "block w-full border-b border-white/10 px-3 py-3 text-left text-base font-semibold uppercase tracking-[.14em] text-white hover:text-[#ff9aa0] aria-[current=page]:text-[#ff9aa0] nav:w-auto nav:border-b-0";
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
  children: React.ReactNode;
}) {
  return (
    <li className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => onToggle(id)}
        className={`${item} cursor-pointer`}
      >
        {label} &#9662;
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
    <header className="sticky top-0 z-10 bg-[linear-gradient(180deg,#F6FBFE_0%,#DAF1FD_55%,#B9E7FD_100%)] pt-[env(safe-area-inset-top)]">
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-20 bg-black/55 transition-opacity motion-reduce:transition-none nav:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="flex items-center gap-3.5">
          <img alt="" src="/logo.png" className="h-12" />
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((o) => !o)}
          className="cursor-pointer border-2 border-black px-3 py-2 font-semibold text-black nav:hidden"
        >
          Menu
        </button>

        <nav
          id="nav"
          aria-label="Main"
          className={`fixed inset-y-0 right-0 z-30 w-[min(320px,84vw)] overflow-y-auto bg-nav px-5 pb-7 pt-[72px] shadow-[-10px_0_30px_rgba(0,0,0,.35)] transition-[transform,visibility] duration-300 motion-reduce:transition-none nav:static nav:w-auto nav:translate-x-0 nav:overflow-visible nav:bg-transparent nav:p-0 nav:shadow-none nav:visible ${
            menuOpen ? "visible translate-x-0" : "invisible translate-x-full"
          }`}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute right-4 top-3.5 h-[42px] w-[42px] cursor-pointer border-2 border-white text-[1.4rem] leading-none text-white nav:hidden"
          >
            &times;
          </button>
          <ul className="flex flex-col nav:flex-row nav:items-center nav:gap-1.5">
            <li>
              <Link
                href="/"
                aria-current={cur("/")}
                className={menuOpen ? navItem : item}
              >
                Home
              </Link>
            </li>
            <Dropdown
              id="about"
              label="About us"
              open={openDd === "about"}
              onToggle={toggleDd}
            >
              <Link
                href="/about"
                className={`${menuOpen ? navItem : item} text-[.92rem]`}
              >
                Our story
              </Link>
              <Link
                href="/visit"
                className={`${menuOpen ? navItem : item} text-[.92rem]`}
              >
                Visit us
              </Link>
            </Dropdown>
            <li>
              <Link
                href="/events"
                aria-current={cur("/events")}
                className={menuOpen ? navItem : item}
              >
                Events
              </Link>
            </li>
            <li>
              <Link
                href="/sermons"
                aria-current={cur("/sermons")}
                className={`${menuOpen ? navItem : item} text-white`}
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
              <Link
                href="/prayer"
                className={`${menuOpen ? navItem : item} text-[.92rem]`}
              >
                Prayer requests
              </Link>
              <Link
                href="/visit"
                className={`${menuOpen ? navItem : item} text-[.92rem]`}
              >
                Contact
              </Link>
            </Dropdown>
            <li>
              <Link
                href="/give"
                aria-current={cur("/give")}
                className={menuOpen ? navItem : item}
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
