// Tous les textes en français
const fr = {
  nav: {
    demander: "Demander",
    verifier: "Verifier",
    rediger: "Rediger",
    accueil: "Accueil Sanad",
    modele: "Modèle",
    ouvrirMenu: "Ouvrir le menu",
    fermerMenu: "Fermer le menu",
  },
  modeles: {
    gemini: { label: "Cloud rapide", detail: "Gemini" },
    gemma: { label: "Cloud rapide", detail: "Gemma" },
    ollama: { label: "Exécution locale", detail: "Ollama" },
  },
  accueil: {
    bienvenue: "Bienvenue chez",
    nom: "Sanad",
    ligne1: "Votre assistant juridique pour le droit algérien.",
    ligne2:
      "Sanad lit le Journal officiel pour vous et cite toujours l'article, avec un lien vers la page du PDF officiel.",
    avocat: "Avocat Sanad",
    cadres: {
      demander: {
        titre: "Demandez",
        texte:
          "Posez une question en français ou en arabe. Sanad répond en quelques phrases et montre l'article qui le prouve.",
      },
      verifier: {
        titre: "Verifiez",
        texte:
          "Déposez un contrat. Sanad le compare clause par clause au droit en vigueur et propose une correction.",
      },
      rediger: {
        titre: "Redigez",
        texte:
          "Remplissez quelques champs. Sanad rédige un brouillon dont chaque clause est appuyée par un texte.",
      },
    },
  },
};

export default fr;
export type Dictionnaire = typeof fr;
