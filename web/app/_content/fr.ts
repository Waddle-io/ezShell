/* Textes du site (français). Un seul fichier à dupliquer pour une traduction EN. */
export const SITE = {
  name: "ezShell",
  url: "https://ezshell.vercel.app",
  github: "https://github.com/Waddle-io/ezShell",
  email: "waddle.support@gmail.com",
  editor: "Waddle_devTeam",
  host: "Vercel Inc.",
  installCommand: "pipx install ezshell",
} as const;

export const NAV = {
  docs: "Docs",
  changelog: "Changelog",
  github: "GitHub",
  login: "Connexion",
  install: "Installer",
  menu: "Menu",
  homeLabel: "ezShell, accueil",
  mainNav: "Navigation principale",
} as const;

export const HERO = {
  definition: { name: "ezsh", pronunciation: "« easy shell »", sense: "your terminal, smarter" },
  titleLead: "Ton terminal t'explique",
  titleEmphasis: "ses erreurs",
  subtitle: "Une commande échoue ? Appuie sur Alt+E : ezShell trouve la cause et glisse la correction dans ton prompt.",
  tags: ["bash · zsh · fish · PowerShell"],
  primary: "Installer ezShell",
  secondary: "Lire la doc",
} as const;

export interface Feature {
  id: string;
  title: string;
  bullets: string[];
  tags: string[];
}

export const FEATURES: Feature[] = [
  {
    id: "diagnostic",
    title: "Le diagnostic de la dernière erreur",
    bullets: [
      "Lance une commande qui échoue, puis Alt+E.",
      "La cause probable s'affiche dans un panneau, en français ou en anglais selon ta locale.",
      "Avec `ezsh run -- <commande>`, la fin de la sortie d'erreur est gardée pour une analyse plus précise.",
      "Tu peux aussi poser une question en langage naturel : « trouver les fichiers de plus de 1 Go ».",
    ],
    tags: ["Alt+E", "ezsh run", "FR / EN"],
  },
  {
    id: "prompt",
    title: "La correction arrive dans ton prompt",
    bullets: [
      "La commande proposée est insérée dans ta ligne de saisie. Rien n'est exécuté.",
      "Entrée insère, e modifie, c copie, q ferme sans rien faire.",
      "Un niveau de risque est affiché : faible, moyen ou élevé.",
      "Les règles locales relèvent le niveau si le modèle le sous-estime. Risque élevé : confirmation explicite avec y.",
    ],
    tags: ["zéro exécution aveugle", "risque faible / moyen / élevé"],
  },
  {
    id: "secrets",
    title: "Tes secrets restent chez toi",
    bullets: [
      "Mots de passe, clés API, jetons, identifiants dans les URL et clés privées sont masqués avant l'envoi.",
      "Un second masquage est appliqué côté serveur.",
      "Seule la fin de la sortie d'erreur est envoyée, 4 Ko maximum.",
      "Rien n'est envoyé tant que tu n'as pas appuyé sur le raccourci.",
    ],
    tags: ["masquage local", "4 Ko max", "envoi sur demande"],
  },
  {
    id: "raccourcis",
    title: "Des raccourcis à ta main",
    bullets: [
      "Un gestionnaire de raccourcis liste les touches, leur statut et les conflits avec le terminal.",
      "Change le déclencheur (Alt+E par défaut, par exemple Alt+S ou Ctrl+Space).",
      "Une fenêtre de bureau et une interface plein terminal sont aussi disponibles.",
      "Fonctionne sous bash, zsh et fish (Linux, macOS) et PowerShell (Windows, bêta).",
    ],
    tags: ["personnalisable", "fenêtre de bureau", "Windows bêta"],
  },
  {
    id: "compte",
    title: "Un compte optionnel, des appareils sous contrôle",
    bullets: [
      "Sans compte, ton appareil a un jeton anonyme et un quota gratuit.",
      "Connecté, tu suis ta consommation du jour et tu partages ton quota entre tes appareils.",
      "Tu connectes un terminal avec `ezsh login` et tu approuves son code sur le site.",
      "Tu peux révoquer un appareil à tout moment. Thème clair ou sombre, au choix.",
    ],
    tags: ["ezsh login", "révocation", "clair / sombre"],
  },
];

export const INSTALL = {
  eyebrow: "Installation",
  title: "Deux commandes, un nouveau terminal",
  intro: "Python 3.10 ou plus récent. ezShell s'installe avec pipx pour rester isolé du reste de ton système.",
  steps: [
    { n: "1", title: "Installer", text: "Installe le paquet avec pipx." },
    { n: "2", title: "Brancher ton shell", text: "Ajoute la ligne de ton shell à la fin de ton fichier de configuration." },
    { n: "3", title: "Tester", text: "Tape une commande fausse, par exemple git psuh, puis Alt+E." },
  ],
  shells: [
    { id: "zsh", label: "zsh", file: "~/.zshrc", line: 'eval "$(ezsh init zsh)"' },
    { id: "bash", label: "bash", file: "~/.bashrc", line: 'eval "$(ezsh init bash)"' },
    { id: "fish", label: "fish", file: "~/.config/fish/config.fish", line: "ezsh init fish | source" },
    { id: "powershell", label: "PowerShell", file: "$PROFILE", line: "Invoke-Expression (& ezsh init powershell | Out-String)" },
  ],
  autoInstall: "Pour bash, zsh et PowerShell, `ezsh init --install` ajoute la ligne à ta place.",
  testCommand: "git psuh",
  update: "Mettre à jour : ezsh --update",
  uninstall: "Désinstaller : retire la ligne ezsh init, puis pipx uninstall ezshell.",
} as const;

export const QUOTAS = {
  eyebrow: "Quotas",
  title: "Gratuit, avec des quotas clairs",
  intro: "Le service hébergé propose les mêmes fonctions à tous. Le quota se renouvelle chaque jour à minuit UTC.",
  perDay: "requêtes par jour",
  anonymousNote: "Un jeton anonyme généré à l'installation.",
  accountNote: "Partagé entre tes appareils connectés.",
  ownKey: "Tu as ta propre clé ? `ezsh --set-key <clé>` : ezShell n'a alors plus besoin du service hébergé.",
} as const;

export const OPEN_SOURCE = {
  eyebrow: "Open source",
  title: "Le code est public, sous licence MIT",
  text: "Tu peux lire, installer depuis les sources et contribuer. Le dépôt contient l'outil en ligne de commande, ce site et la documentation de développement.",
  cta: "Voir le dépôt sur GitHub",
  tags: ["MIT", "Python 3.10+", "Next.js"],
} as const;

export const PRIVACY = {
  eyebrow: "Confidentialité",
  title: "Ce qui part, ce qui reste",
  sentTitle: "Envoyé, seulement quand tu appuies sur Alt+E",
  sent: [
    "Ton OS et le shell actif.",
    "Le dossier courant, avec ton nom d'utilisateur remplacé par ~.",
    "La dernière commande et son code de sortie.",
    "La fin de la sortie d'erreur, 4 Ko maximum, secrets masqués.",
  ],
  neverTitle: "Jamais envoyé",
  never: [
    "Clés privées, jetons d'API et mots de passe : masqués avant l'envoi.",
    "L'historique complet de ton terminal.",
    "Le contenu de tes fichiers.",
    "Tes variables d'environnement.",
  ],
  more: "Détail complet dans la politique de confidentialité.",
} as const;

export const FAQ = {
  eyebrow: "FAQ",
  title: "Questions fréquentes",
  items: [
    { q: "ezShell exécute-t-il les commandes à ma place ?", a: "Non, jamais. La commande est insérée dans ton prompt. Tu la relis, tu la modifies ou tu appuies sur Entrée." },
    { q: "Faut-il une clé d'API ?", a: "Non. Par défaut, ezShell passe par son service hébergé avec un quota gratuit. Si tu as ta propre clé, configure-la avec `ezsh --set-key <clé>`." },
    { q: "Faut-il créer un compte ?", a: "Non. L'outil marche dès l'installation avec un jeton anonyme. Le compte sert à suivre ta consommation et à partager ton quota entre appareils." },
    { q: "Et si je pose une question au lieu d'une erreur ?", a: "Écris ta demande dans le prompt (« lister les ports ouverts »), puis Alt+E. ezShell la traduit en commande." },
    { q: "Mes secrets sont-ils protégés ?", a: "Les mots de passe, clés API, jetons, identifiants dans les URL et clés privées sont masqués sur ta machine avant l'envoi, puis une seconde fois sur le serveur." },
    { q: "Comment mettre à jour ou désinstaller ?", a: "Mise à jour : `ezsh --update`. Désinstallation : retire la ligne `ezsh init` de ton fichier de configuration, puis `pipx uninstall ezshell`." },
  ],
} as const;

export const FINAL_CTA = {
  title: "Prochaine erreur : Alt+E",
  text: "Installe ezShell en une commande. Gratuit, open source, rien n'est exécuté sans toi.",
} as const;

export const FOOTER = {
  tagline: "Ton terminal, en plus malin.",
  by: "Un projet Waddle_devTeam",
  product: "Produit",
  resources: "Ressources",
  legal: "Légal",
  links: {
    install: "Installation",
    quotas: "Quotas",
    docs: "Docs",
    changelog: "Changelog",
    github: "GitHub",
    status: "État du service",
    contact: "Contact",
    mentions: "Mentions légales",
    privacy: "Confidentialité",
  },
} as const;
