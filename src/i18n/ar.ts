import type { Dictionnaire } from "./fr";

// Tous les textes en arabe (mêmes clés que fr.ts)
const ar: Dictionnaire = {
  nav: {
    demander: "اسأل",
    verifier: "تحقّق",
    rediger: "حرّر",
    accueil: "الصفحة الرئيسية لسند",
    modele: "النموذج",
    ouvrirMenu: "فتح القائمة",
    fermerMenu: "إغلاق القائمة",
  },
  modeles: {
    gemini: { label: "سحابي سريع", detail: "Gemini" },
    gemma: { label: "سحابي سريع", detail: "Gemma" },
    ollama: { label: "تشغيل محلي", detail: "Ollama" },
  },
  accueil: {
    bienvenue: "مرحبًا بك في",
    nom: "سند",
    ligne1: "مساعدك القانوني في القانون الجزائري.",
    ligne2:
      "يقرأ سند الجريدة الرسمية نيابةً عنك، ويستشهد دائمًا بالمادة مع رابط إلى صفحتها في النسخة الرسمية بصيغة PDF.",
    avocat: "محامي سند",
    cadres: {
      demander: {
        titre: "اسأل",
        texte:
          "اطرح سؤالك بالعربية أو بالفرنسية. يجيبك سند في بضع جمل ويعرض المادة التي تُثبت ذلك.",
      },
      verifier: {
        titre: "تحقّق",
        texte:
          "ارفع عقدًا، فيقارنه سند بندًا بندًا بالتشريع الساري ويقترح التصحيح.",
      },
      rediger: {
        titre: "حرّر",
        texte:
          "املأ بعض الحقول، فيحرّر سند مسودّة يستند كل بند فيها إلى نص قانوني.",
      },
    },
  },
};

export default ar;
