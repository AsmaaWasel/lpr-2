"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const normalize = (p: string) => p.split("?")[0].replace(/\/$/, "");

const MODULES = [
  {
    id: "lpr",
    label: "LPR Model",
    href: "/dashboard/lpr",
  },

  {
    id: "face",
    label: "Face Recognition",
    href: "/dashboard/face",
  },

  {
    id: "ocr",
    label: "OCR Model",
    href: "/dashboard/ocr",
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const current = normalize(pathname);

  return (
    <aside className="w-64 bg-[#050a18] border-r border-white/10 h-full flex flex-col">
      {/* HEADER */}
      <div className="p-5 text-white text-xl font-bold border-b border-white/10">
        SMARTGATE
      </div>

      {/* MODULES */}
      <div className="flex-1 p-3 space-y-2">
        {MODULES.map((module) => {
          const active = current.startsWith(module.href);

          return (
            <Link
              key={module.id}
              href={module.href}
              className={`block px-4 py-3 rounded-xl transition text-sm ${
                active
                  ? "bg-sky-500/10 text-sky-400"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {module.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
