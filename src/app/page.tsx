import NextLink from "next/link";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";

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
    <div className="flex min-h-dvh flex-col xl:h-dvh xl:overflow-hidden">
      <Navbar />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center gap-6 px-5 py-8 md:gap-8 md:px-10 xl:grid xl:min-h-0 xl:grid-cols-[auto_minmax(0,799px)] xl:grid-rows-[1fr_auto_auto_1fr] xl:justify-center xl:gap-x-8 xl:gap-y-[clamp(20px,5.5vh,60px)] xl:px-12 xl:py-0">
        {/* 1. Titre + sous-titre */}
        <div className="flex w-full max-w-[799px] flex-col gap-3 text-center md:text-left xl:col-start-2 xl:row-start-2 xl:gap-[clamp(8px,2.5vh,27px)]">
          <h1 className="text-[26px] leading-[1.3] font-semibold tracking-[-0.24px] md:text-[34px] xl:text-[clamp(28px,4vh,40px)]">
            Bienvenue chez <span className="font-bold text-primary">Sanad</span>
          </h1>
          <p className="text-[15px] leading-[1.5] font-medium tracking-[-0.16px] md:text-[20px] xl:text-[clamp(17px,2.6vh,26.7px)] xl:leading-[1.43]">
            Votre assistant juridique pour le droit algérien.
            <br className="hidden md:block" />{" "}
            Sanad lit le Journal officiel pour vous et cite toujours l&apos;article, avec un lien vers la page du PDF officiel.
          </p>
        </div>

        {/* 2. L'avocat */}
        <div className="relative aspect-[574/597] w-[min(72vw,260px)] shrink-0 md:w-[340px] xl:col-start-1 xl:row-span-4 xl:row-start-1 xl:h-[min(597px,calc(100dvh-150px))] xl:w-auto xl:self-center">
          <div className="absolute top-[14.5%] left-[6.7%] h-[85.5%] w-[78.6%] rounded-[45%_55%_40%_60%/55%_45%_55%_45%] bg-primary/15" />
          <div
            role="img"
            aria-label="Avocat Sanad"
            className="absolute inset-0 bg-contain bg-bottom bg-no-repeat"
            style={{ backgroundImage: "url('/lawyer.png')" }}
          />
          <div className="absolute top-[94%] left-[9%] h-[13%] w-[89%] rounded-full bg-white blur-[12px]" />
        </div>

        {/* 3. Les 3 cadres */}
        <div className="flex w-full max-w-[799px] flex-col gap-4 xl:col-start-2 xl:row-start-3 xl:gap-[clamp(10px,3.2vh,33px)]">
          {cadres.map((c) => (
            <NextLink
              key={c.href}
              href={c.href}
              className="group flex items-center gap-3 rounded-[27px] border-[1.5px] border-primary bg-white py-4 pr-3 pl-5 transition-colors hover:bg-primary md:gap-[13px] xl:min-h-[clamp(60px,8.4vh,86px)] xl:py-2 xl:pl-[clamp(16px,3vw,48px)]"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:flex-row md:items-center md:gap-[13px]">
                <div className="flex shrink-0 items-center gap-1.5 md:w-[189px]">
                  <div
                    aria-hidden
                    className="size-7 shrink-0 bg-contain bg-center bg-no-repeat group-hover:brightness-0 group-hover:invert md:size-8"
                    style={{ backgroundImage: `url('${c.icone}')` }}
                  />
                  <span className="text-[19px] font-bold tracking-[-0.13px] text-ink group-hover:text-[#f2f2f7] md:text-[22px]">
                    {c.titre}
                  </span>
                </div>
                <p className="min-w-0 flex-1 text-[13px] leading-[19px] font-medium tracking-[-0.08px] text-ink opacity-60 group-hover:text-[#f2f2f7] group-hover:opacity-80">
                  {c.texte}
                </p>
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all group-hover:bg-white/20 group-hover:text-white">
                <ChevronRight size={22} strokeWidth={2.25} />
              </span>
            </NextLink>
          ))}
        </div>
      </main>
    </div>
  );
}