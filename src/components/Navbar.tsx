"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

const liens = [
  { href: "/demander", label: "Demander" },
  { href: "/verifier", label: "Verifier" },
  { href: "/rediger", label: "Rediger" },
];

const modeles = [
  { id: "gemini", label: "Cloud rapide", detail: "Gemini" },
  { id: "gemma", label: "Cloud rapide", detail: "Gemma" },
  { id: "ollama", label: "Exécution locale", detail: "Ollama" },
];

const vert = "bg-[#2c5f14]";
const bleu = "text-[#0c2443]";

export default function Navbar() {
  const pathname = usePathname();
  const [langue, setLangue] = useState<"AR" | "FR">("FR");
  const [modele, setModele] = useState(modeles[0]);
  const [ouvert, setOuvert] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // ferme le menu quand on clique ailleurs
  useEffect(() => {
    const fermer = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOuvert(false);
    };
    document.addEventListener("mousedown", fermer);
    return () => document.removeEventListener("mousedown", fermer);
  }, []);

  return (
    <header className="relative z-20 h-[72px] w-full shrink-0 bg-white">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-16">
        {/* Logo */}
        <NextLink href="/" aria-label="Accueil Sanad">
          <span className="block h-10 w-10 bg-[url('/logo.jpg')] bg-contain bg-center bg-no-repeat" />
        </NextLink>

        {/* Menu central */}
        <nav className="flex h-[38px] items-center gap-2 rounded-full bg-white px-4 shadow-[0_2px_7px_#70788126]">
          {liens.map((lien) => (
            <NextLink
              key={lien.href}
              href={lien.href}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold ${
                pathname === lien.href ? `${vert} text-white` : `${bleu} hover:bg-[#2c5f14]/10`
              }`}
            >
              {lien.label}
            </NextLink>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          {/* Choix du modèle */}
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setOuvert(!ouvert)}
              className={`flex h-[36px] items-center gap-2 rounded-full bg-white px-5 text-[13px] font-semibold shadow-[0_2px_7px_#70788126] ${bleu}`}
            >
              {modele.label} · {modele.detail}
              <ChevronDown size={16} className={`transition-transform ${ouvert ? "rotate-180" : ""}`} />
            </button>

            {ouvert && (
              <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl bg-white py-1 shadow-[0_8px_24px_#0b2d5b1f]">
                {modeles.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => { setModele(m); setOuvert(false); }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-[13px] hover:bg-[#2c5f14]/10 ${bleu}`}
                  >
                    <span>
                      <span className="font-semibold">{m.label}</span>
                      <span className="opacity-60"> · {m.detail}</span>
                    </span>
                    {modele.id === m.id && <Check size={16} className="text-[#2c5f14]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AR / FR */}
          <div className="flex h-[36px] items-center gap-1 rounded-full bg-white px-1 shadow-[0_2px_7px_#70788126]">
            {(["AR", "FR"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLangue(l)}
                className={`h-[30px] w-[46px] rounded-full text-[13px] font-semibold ${
                  langue === l ? `${vert} text-white` : bleu
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}