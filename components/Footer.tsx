import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const links: [string, string][] = [
  ["Home", "/"],
  ["Our story", "/about"],
  ["Events", "/events"],
  ["Sermons", "/sermons"],
  ["Prayer requests", "/prayer"],
  ["Give", "/give"],
  ["Visit us", "/visit"],
];

export default function Footer() {
  return (
    <footer className="bg-nav text-[#cfe0e6]">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-lg font-bold tracking-[.1em] text-white">
            AIC FELLOWSHIP ITEN
          </h3>
          <p className="text-base">
            A family of believers in Iten, worshipping Christ together and
            serving our community.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-lg font-bold tracking-[.1em] text-white">
            QUICK LINKS
          </h3>
          <ul className="grid grid-cols-2 gap-1 text-base">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-lg font-bold tracking-[.1em] text-white">
            FIND US
          </h3>
          <ul className="space-y-2 text-base">
            <li className="flex gap-2.5">
              <MapPin size={18} className="mt-1 shrink-0" aria-hidden="true" />
              Iten, Elgeyo Marakwet County
            </li>
            <li className="flex gap-2.5">
              <Clock size={18} className="mt-1 shrink-0" aria-hidden="true" />
              Sundays, 9:00 AM
            </li>
            <li className="flex gap-2.5">
              <Phone size={18} className="mt-1 shrink-0" aria-hidden="true" />
              +254 700 000 000
            </li>
            <li className="flex gap-2.5">
              <Mail size={18} className="mt-1 shrink-0" aria-hidden="true" />
              aiciten@gmail.com
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/15 p-5 text-center text-[.95rem]">
        © Africa Inland Church Fellowship Iten
      </p>
    </footer>
  );
}
