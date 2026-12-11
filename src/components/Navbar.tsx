"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check, Menu, X } from "lucide-react";
import { useLang, type Langue } from "@/i18n/LangProvider";

const liens = [
  { href: "/demander", cle: "demander" },
  { href: "/verifier", cle: "verifier" },
  { href: "/rediger", cle: "rediger" },
] as const;

const modeleIds = ["gemini", "gemma", "ollama"] as const;
type ModeleId = (typeof modeleIds)[number];

const vert = "bg-[#2c5f14]";
const bleu = "text-[#0c2443]";

export default function Navbar() {
  const pathname = usePathname();
  const { t, langue, setLangue } = useLang();
  const [modele, setModele] = useState<ModeleId>("gemini");
  const [ouvert, setOuvert] = useState(false); // menu des modèles (ordinateur)
  const [burger, setBurger] = useState(false); // menu mobile / tablette
  const menuRef = useRef<HTMLDivElement>(null);

  // ferme le menu des modèles quand on clique ailleurs
  useEffect(() => {
    const fermer = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOuvert(false);
    };
    document.addEventListener("mousedown", fermer);
    return () => document.removeEventListener("mousedown", fermer);
  }, []);

  const nomModele = (id: ModeleId) => (
    <>
      <span className="font-semibold">{t.modeles[id].label}</span>
      <span className="opacity-60"> · {t.modeles[id].detail}</span>
    </>
  );

  // AR / FR : change vraiment la langue de tout le site
  const boutonsLangue = (
    <div dir="ltr" className="flex h-[36px] w-fit items-center gap-1 rounded-full bg-white px-1 shadow-[0_2px_7px_#70788126]">
      {(["ar", "fr"] as Langue[]).map((l) => (
        <button
          key={l}
          onClick={() => setLangue(l)}
          aria-pressed={langue === l}
          className={`h-[30px] w-[46px] rounded-full text-[13px] font-semibold ${
            langue === l ? `${vert} text-white` : bleu
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <header className="relative z-20 h-[72px] w-full shrink-0 bg-white">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
        {/* Logo */}
        <NextLink href="/" aria-label={t.nav.accueil} onClick={() => setBurger(false)}>
          <span className="block h-10 w-10 bg-[url('/logo.jpg')] bg-contain bg-center bg-no-repeat" />
        </NextLink>

        {/* ===== Ordinateur (lg et plus) ===== */}
        <nav className="hidden h-[38px] items-center gap-2 rounded-full bg-white px-4 shadow-[0_2px_7px_#70788126] lg:flex">
          {liens.map((lien) => (
            <NextLink
              key={lien.href}
              href={lien.href}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold ${
                pathname === lien.href ? `${vert} text-white` : `${bleu} hover:bg-[#2c5f14]/10`
              }`}
            >
              {t.nav[lien.cle]}
            </NextLink>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          {/* Choix du modèle */}
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setOuvert(!ouvert)}
              className={`flex h-[36px] items-center gap-2 rounded-full bg-white px-5 text-[13px] shadow-[0_2px_7px_#70788126] ${bleu}`}
            >
              <span className="font-semibold">
                {t.modeles[modele].label} · {t.modeles[modele].detail}
              </span>
              <ChevronDown size={16} className={`transition-transform ${ouvert ? "rotate-180" : ""}`} />
            </button>

            {ouvert && (
              <div className="absolute end-0 mt-2 w-60 overflow-hidden rounded-2xl bg-white py-1 shadow-[0_8px_24px_#0b2d5b1f]">
                {modeleIds.map((id) => (
                  <button
                    key={id}
                    onClick={() => { setModele(id); setOuvert(false); }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-start text-[13px] hover:bg-[#2c5f14]/10 ${bleu}`}
                  >
                    <span>{nomModele(id)}</span>
                    {modele === id && <Check size={16} className="text-[#2c5f14]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {boutonsLangue}
        </div>

        {/* ===== Mobile / tablette : bouton burger ===== */}
        <button
          onClick={() => setBurger(!burger)}
          aria-label={burger ? t.nav.fermerMenu : t.nav.ouvrirMenu}
          aria-expanded={burger}
          className={`flex size-10 items-center justify-center rounded-full shadow-[0_2px_7px_#70788126] lg:hidden ${bleu}`}
        >
          {burger ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Panneau du burger : liens, modèle, AR/FR */}
      {burger && (
        <div className="absolute inset-x-0 top-[72px] border-t border-[#e2e8f0] bg-white px-5 pt-3 pb-5 shadow-[0_12px_24px_#0b2d5b1f] md:px-10 lg:hidden">
          <nav className="flex flex-col gap-1">
            {liens.map((lien) => (
              <NextLink
                key={lien.href}
                href={lien.href}
                onClick={() => setBurger(false)}
                className={`rounded-full px-4 py-2.5 text-[15px] font-semibold ${
                  pathname === lien.href ? `${vert} text-white` : `${bleu} hover:bg-[#2c5f14]/10`
                }`}
              >
                {t.nav[lien.cle]}
              </NextLink>
            ))}
          </nav>

          <p className="mt-4 mb-1 px-4 text-[11px] font-semibold tracking-wide text-[#7a8174] uppercase">
            {t.nav.modele}
          </p>
          <div className="flex flex-col">
            {modeleIds.map((id) => (
              <button
                key={id}
                onClick={() => setModele(id)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-start text-[14px] hover:bg-[#2c5f14]/10 ${bleu}`}
              >
                <span>{nomModele(id)}</span>
                {modele === id && <Check size={16} className="text-[#2c5f14]" />}
              </button>
            ))}
          </div>

          <div className="mt-4 px-4">{boutonsLangue}</div>
        </div>
      )}
    </header>
  );
}
