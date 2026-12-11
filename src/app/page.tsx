import NextLink from "next/link";
import Navbar from "@/components/Navbar";
import { ChevronRight } from "lucide-react";

const cadres = [
  { href: "/demander", titre: "Demandez", icone: "/demander.png",
    texte: "Posez une question en français ou en arabe. Sanad répond en quelques phrases et montre l'article qui le prouve." },
  { href: "/verifier", titre: "Verifiez", icone: "/verifier.png",
    texte: "Déposez un contrat. Sanad le compare clause par clause au droit en vigueur et propose une correction." },
  { href: "/rediger", titre: "Redigez", icone: "/rediger.png",
    texte: "Remplissez quelques champs. Sanad rédige un brouillon dont chaque clause est appuyée par un texte." },
];

export default function Home() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Navbar />

      <main className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 items-center justify-center gap-[clamp(16px,2vw,32px)] px-[clamp(16px,3vw,48px)]">
        {/* L'avocat avec la forme verte derrière */}
        <div className="relative aspect-[574/597] h-[min(597px,calc(100dvh-150px))] shrink-0">
          <div className="absolute top-[14.5%] left-[6.7%] h-[85.5%] w-[78.6%] rounded-[45%_55%_40%_60%/55%_45%_55%_45%] bg-primary/15" />
          <div
            role="img"
            aria-label="Avocat Sanad"
            className="absolute inset-0 bg-contain bg-bottom bg-no-repeat"
            style={{ backgroundImage: "url('/lawyer.png')" }}
          />
          {/* fondu blanc sous l'avocat */}
          <div className="absolute top-[94%] left-[9%] h-[13%] w-[89%] rounded-full bg-white blur-[12px]" />
        </div>

        {/* Texte + 3 cadres */}
        <div className="flex max-w-[799px] min-w-0 flex-1 flex-col gap-[clamp(20px,5.5vh,60px)]">
          <div className="flex flex-col gap-[clamp(8px,2.5vh,27px)]">
            <h1 className="text-[clamp(28px,4vh,40px)] leading-[1.3] font-semibold tracking-[-0.24px]">
              Bienvenue chez <span className="font-bold text-primary">Sanad</span>
            </h1>
            <p className="text-[clamp(17px,2.6vh,26.7px)] leading-[1.43] font-medium tracking-[-0.16px]">
              Votre assistant juridique pour le droit algérien.
              <br />
              Sanad lit le Journal officiel pour vous et cite toujours l&apos;article, avec un lien vers la page du PDF officiel.
            </p>
          </div>

          <div className="flex flex-col gap-[clamp(10px,3.2vh,33px)]">
                        {cadres.map((c) => (
              <NextLink
                key={c.href}
                href={c.href}
                className="group flex h-[clamp(60px,8.4vh,86px)] items-center gap-[13px] rounded-[27px] border-[1.5px] border-primary bg-white pl-[clamp(16px,3vw,48px)] pr-3 transition-colors hover:bg-primary"
              >
                <div className="flex w-[189px] shrink-0 items-center gap-1.5">
                  <div
                    aria-hidden
                    className="size-8 shrink-0 bg-contain bg-center bg-no-repeat group-hover:brightness-0 group-hover:invert"
                    style={{ backgroundImage: `url('${c.icone}')` }}
                  />
                  <span className="text-[22px] font-bold tracking-[-0.13px] text-ink group-hover:text-[#f2f2f7]">{c.titre}</span>
                </div>
                <p className="min-w-0 flex-1 text-[13px] leading-[19px] font-medium tracking-[-0.08px] text-ink opacity-60 group-hover:text-[#f2f2f7] group-hover:opacity-80">
                  {c.texte}
                </p>
                {/* flèche collée au bord droit, dans l'arrondi */}
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-200 group-hover:bg-white/20 group-hover:text-white">
                  <ChevronRight size={22} strokeWidth={2.25} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </NextLink>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}