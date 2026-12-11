"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import fr, { type Dictionnaire } from "./fr";
import ar from "./ar";

export type Langue = "fr" | "ar";

const dictionnaires: Record<Langue, Dictionnaire> = { fr, ar };

// ---- la langue est gardée dans localStorage (le navigateur s'en souvient) ----
const ecouteurs = new Set<() => void>();

function lireLangue(): Langue {
  return localStorage.getItem("langue") === "ar" ? "ar" : "fr";
}

function changerLangue(l: Langue) {
  localStorage.setItem("langue", l);
  ecouteurs.forEach((f) => f());
}

function abonner(f: () => void) {
  ecouteurs.add(f);
  return () => ecouteurs.delete(f);
}

type Contexte = { langue: Langue; setLangue: (l: Langue) => void; t: Dictionnaire };

const LangContext = createContext<Contexte>({ langue: "fr", setLangue: changerLangue, t: fr });

export function LangProvider({ children }: { children: React.ReactNode }) {
  // côté serveur : "fr" ; côté navigateur : la langue sauvegardée
  const langue = useSyncExternalStore(abonner, lireLangue, () => "fr" as Langue);

  // met à jour <html lang="..." dir="..."> : le RTL s'applique à tout le site
  useEffect(() => {
    document.documentElement.lang = langue;
    document.documentElement.dir = langue === "ar" ? "rtl" : "ltr";
  }, [langue]);

  return (
    <LangContext.Provider value={{ langue, setLangue: changerLangue, t: dictionnaires[langue] }}>
      {children}
    </LangContext.Provider>
  );
}

// Dans un composant : const { t, langue, setLangue } = useLang();
export function useLang() {
  return useContext(LangContext);
}
