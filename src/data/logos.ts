// Logos du site. Les fichiers sont dans public/logos/.
// Pour ajouter un logo manquant : dépose le fichier dans ce dossier et ajoute une ligne ici,
// avec le même nom que dans profile.ts. La pastille avec l'initiale disparaît toute seule.

export type LogoDef = {
  src: string;
  srcCyber?: string; // variante pour le thème sombre
  mono?: boolean; // icône d'une seule couleur, teintée comme le texte
  invert?: 'dev' | 'cyber'; // thème sur lequel inverser les couleurs pour rester lisible
};

export const logos: Record<string, LogoDef> = {
  // Entreprises et certifications
  Enedis: { src: 'enedis.webp' },
  Thales: { src: 'thales.webp' },
  TryHackMe: { src: 'tryhackme-noir.svg', srcCyber: 'tryhackme-blanc.webp' },
  'TryHackMe icon': { src: 'tryhackme.svg', mono: true },
  PT1: { src: 'pt1.svg' },
  'Google Cybersecurity': { src: 'google-cyber.webp' },
  Epitech: { src: 'epitech.webp' },
  Ph0wn: { src: 'ph0wn.webp' },
  LinkedIn: { src: 'linkedin.webp' },
  // Développement
  C: { src: 'c.webp' },
  'C++': { src: 'cpp.svg' },
  Python: { src: 'python.webp' },
  TypeScript: { src: 'typescript.webp' },
  Bash: { src: 'bash.webp', invert: 'dev' },
  React: { src: 'react.webp' },
  Flutter: { src: 'flutter.svg', mono: true },
  'Node.js': { src: 'nodedotjs.svg', mono: true },
  Express: { src: 'express.svg', mono: true },
  MongoDB: { src: 'mongodb.webp' },
  Linux: { src: 'linux.svg', mono: true },
  Git: { src: 'git.webp' },
  GitHub: { src: 'github.webp', invert: 'cyber' },
  Docker: { src: 'docker.webp' },
  // Cybersécurité
  'Burp Suite': { src: 'burp.webp' },
  Wireshark: { src: 'wireshark.svg', mono: true },
  Metasploit: { src: 'metasploit.svg', mono: true },
  'Kali Linux': { src: 'kalilinux.svg', mono: true },
  Hashcat: { src: 'hashcat.svg', mono: true },
};
