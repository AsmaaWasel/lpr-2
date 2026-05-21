"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LPR_LINKS = [
  {
    label: "Overview",
    href: "/dashboard/lpr",
  },

  {
    label: "Plate Numbers",
    href: "/dashboard/lpr/plates",
  },
  {
    label: "QR Access",
    href: "/dashboard/lpr/qr",
  },

  {
    label: "Gates",
    href: "/dashboard/lpr/gates",
  },

  {
    label: "Cameras",
    href: "/dashboard/lpr/cameras",
  },

  {
    label: "Plate Demo",
    href: "/dashboard/lpr/live-plate",
  },
  {
    label: "QR Demo",
    href: "/dashboard/lpr/live-qr",
  },
];

export default function Topbar() {
  const pathname = usePathname();

  return (
    <header className="h-16 border-b border-white/10 bg-[#050a18] px-6 flex items-center justify-between">
      {/* LEFT */}
      <div className="flex items-center gap-2">
        {pathname.startsWith("/dashboard/lpr") &&
          LPR_LINKS.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm transition ${
                  active
                    ? "bg-sky-500/10 text-sky-400"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
      </div>

      {/* RIGHT */}
      <div className="text-sm text-slate-400">Admin</div>
    </header>
  );
}
