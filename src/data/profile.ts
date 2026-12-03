// Tout le contenu du site est ici : modifie ce fichier pour mettre à jour le portfolio.
// Chaque texte existe en français (fr) et en anglais (en).

export type L = { fr: string; en: string };
export type Side = 'dev' | 'cyber';

export const links = {
  email: 'antoine.bernard@epitech.eu',
  linkedin: 'https://www.linkedin.com/in/antoine-bernard',
  tryhackme: 'https://tryhackme.com/p/antoine.bernard',
  area: 'https://github.com/antoinetech/AREA-project',
  jardineo: 'https://jardineo.eu',
};

export const hero = {
  name: 'Antoine Bernard',
  dev: {
    title: { fr: 'Développeur logiciel', en: 'Software developer' },
    text: {
      fr: 'Python, C/C++ et TypeScript. J’automatise des processus métier, de Thales à Enedis.',
      en: 'Python, C/C++ and TypeScript. I automate business processes, from Thales to Enedis.',
    },
  },
  cyber: {
    prompt: 'antoine@thm:~$ whoami',
    title: { fr: 'Pentester junior', en: 'Junior pentester' },
    text: {
      fr: 'Certifié PT1. Tests d’intrusion web, réseau et Active Directory.',
      en: 'PT1 certified. Web, network and Active Directory penetration testing.',
    },
  },
  drag: { fr: 'Faites glisser pour changer de côté', en: 'Drag to switch sides' },
};

export const about = {
  statement: {
    fr: 'Étudiant en 5e année à Epitech Nice, je développe des outils qui font gagner du temps et je cherche les failles avant les autres. Mes stages chez Thales et Enedis m’ont fait passer de l’automatisation Python à la cybersécurité.',
    en: 'Final-year student at Epitech Nice, I build tools that save people time and look for vulnerabilities before anyone else does. My internships at Thales and Enedis took me from Python automation to cybersecurity.',
  },
  availability: {
    fr: 'Je cherche un stage de mars à août 2027, puis un CDI après mon diplôme.',
    en: 'I’m looking for an internship from March to August 2027, then a permanent position after graduating.',
  },
  facts: [
    { k: { fr: 'Basé à', en: 'Based in' }, v: { fr: 'Nice (06), France', en: 'Nice, France' } },
    { k: { fr: 'Langues', en: 'Languages' }, v: { fr: 'Anglais C1 (5 mois aux États-Unis), espagnol A2', en: 'English C1 (5 months in the US), Spanish A2' } },
    { k: { fr: 'Qualités', en: 'Strengths' }, v: { fr: 'Esprit d’analyse, autonomie, travail en équipe, adaptabilité', en: 'Analytical mind, autonomy, teamwork, adaptability' } },
    { k: { fr: 'En dehors', en: 'Outside work' }, v: { fr: 'Rugby, piano, moto, tennis, musculation, padel', en: 'Rugby, piano, motorcycling, tennis, fitness, padel' } },
  ],
};

export type Job = {
  side: Side;
  company: string;
  role: L;
  dates: L;
  note?: L;
  points: L[];
};

export const jobs: Job[] = [
  {
    side: 'cyber',
    company: 'Enedis',
    role: { fr: 'Appui au référent cybersécurité', en: 'Cybersecurity officer support' },
    dates: { fr: 'Oct. 2026 – fév. 2027', en: 'Oct 2026 – Feb 2027' },
    note: { fr: 'En cours, temps partiel', en: 'Ongoing, part-time' },
    points: [
      { fr: 'Participation aux audits de sites', en: 'Took part in site audits' },
      { fr: 'Suivi des versions logicielles (PHP, Node.js)', en: 'Tracked software versions (PHP, Node.js)' },
      { fr: 'Contribution aux rapports nationaux', en: 'Contributed to national reports' },
      { fr: 'Sensibilisation des équipes à la cybersécurité', en: 'Ran cybersecurity awareness for staff' },
    ],
  },
  {
    side: 'dev',
    company: 'Thales',
    role: { fr: 'Stage, développement Python', en: 'Python development intern' },
    dates: { fr: 'Avril – août 2025', en: 'April – August 2025' },
    points: [
      { fr: 'Automatisation en Python du traitement de données normées, dans un environnement de défense', en: 'Automated the processing of standardised data in Python, in a defence environment' },
      { fr: 'Moins de tâches manuelles et des traitements plus fiables', en: 'Fewer manual tasks and more reliable processing' },
    ],
  },
  {
    side: 'dev',
    company: 'Enedis',
    role: { fr: 'Stage, développement Python & data', en: 'Python & data development intern' },
    dates: { fr: 'Juil. – déc. 2023', en: 'July – December 2023' },
    points: [
      { fr: 'Outils Python d’automatisation des processus internes, dont un déployé à l’échelle nationale', en: 'Python tools automating internal processes, one of them rolled out nationwide' },
      { fr: 'Création de tableaux de bord Power BI', en: 'Built Power BI dashboards' },
    ],
  },
];

export const skills = {
  dev: {
    heading: { fr: 'Ce que je sais construire', en: 'What I build with' },
    groups: [
      { name: { fr: 'Langages', en: 'Languages' }, items: ['C', 'C++', 'Python', 'TypeScript', 'Bash'] as (string | L)[] },
      { name: { fr: 'Web et mobile', en: 'Web & mobile' }, items: ['React', 'Flutter', 'Node.js', 'MongoDB'] },
      { name: { fr: 'Outils', en: 'Tooling' }, items: ['Linux', 'Git', 'GitHub', 'Docker', 'Power BI'] },
    ],
  },
  cyber: {
    heading: { fr: 'Ce que je sais tester', en: 'What I test' },
    groups: [
      { name: { fr: 'Offensif', en: 'Offensive' }, items: [{ fr: 'Pentest web', en: 'Web pentesting' }, { fr: 'Pentest réseau', en: 'Network pentesting' }, 'Active Directory'] },
      { name: { fr: 'Défensif', en: 'Defensive' }, items: [{ fr: 'Analyse des logs', en: 'Log analysis' }, { fr: 'Rapports d’audit', en: 'Audit reports' }, { fr: 'Sensibilisation', en: 'Security awareness' }] },
      { name: { fr: 'Entraînement', en: 'Practice' }, items: ['CTF Ph0wn', 'MEGA CTF', { fr: 'CTF interne Enedis', en: 'Enedis internal CTF' }, { fr: 'Labs TryHackMe', en: 'TryHackMe labs' }] },
    ],
    tools: ['Nmap', 'Burp Suite', 'Metasploit', 'Wireshark', 'Hydra', 'Gobuster', 'sqlmap', 'John the Ripper', 'Hashcat', 'BloodHound', 'Kali Linux'],
  },
};

export type Project = {
  side: Side;
  name: string | L;
  text: L;
  stack: string[];
  logo?: string; // nom défini dans logos.ts
  code?: string;
  demo: boolean; // true = une démo est prévue dans le labo
  live?: string; // adresse de la version en ligne : le bouton "Tester" y mène
};

export const projects: Project[] = [
  {
    side: 'dev',
    name: 'Jardineo',
    text: { fr: 'Application mobile de gestion de jardin, mon projet de fin d’études à Epitech.', en: 'Garden management mobile app, my Epitech final-year project.' },
    stack: ['Flutter', 'TypeScript', 'MongoDB'],
    demo: true,
    live: links.jardineo,
  },
  {
    side: 'dev',
    name: 'AREA',
    text: { fr: 'Plateforme d’automatisation qui relie des services entre eux, à la manière d’IFTTT.', en: 'Automation platform that links services together, IFTTT-style.' },
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    code: links.area,
    demo: false,
  },
  {
    side: 'dev',
    name: { fr: 'Serveurs de jeux', en: 'Game servers' },
    text: { fr: 'Serveurs de jeux vidéo multijoueurs : communications réseau et gestion des connexions clients.', en: 'Multiplayer game servers: network communication and client connection handling.' },
    stack: ['C', 'C++', 'Sockets'],
    demo: false,
  },
  {
    side: 'dev',
    name: 'Ray tracer',
    text: { fr: 'Moteur de rendu 3D par lancer de rayons, avec une machine virtuelle et du multithreading dans la même série de projets.', en: '3D ray-tracing renderer, alongside a virtual machine and multithreading projects.' },
    stack: ['C++', 'Multithreading'],
    demo: true,
  },
  {
    side: 'dev',
    name: 'Compression & labyrinthes',
    text: { fr: 'Algorithmes de compression de fichiers et de résolution de labyrinthe.', en: 'File compression and maze-solving algorithms.' },
    stack: ['C'],
    demo: true,
  },
  {
    side: 'cyber',
    name: 'CTF Ph0wn',
    logo: 'Ph0wn',
    text: { fr: 'Compétition de sécurité dédiée aux objets connectés.', en: 'Security competition dedicated to connected devices.' },
    stack: [],
    demo: false,
  },
  {
    side: 'cyber',
    name: 'MEGA CTF',
    text: { fr: 'Compétition de capture the flag.', en: 'Capture the flag competition.' },
    stack: [],
    demo: false,
  },
  {
    side: 'cyber',
    name: { fr: 'CTF interne Enedis', en: 'Enedis internal CTF' },
    logo: 'Enedis',
    text: { fr: 'Capture the flag organisé en interne chez Enedis.', en: 'Capture the flag run internally at Enedis.' },
    stack: [],
    demo: false,
  },
  {
    side: 'cyber',
    name: { fr: 'Labs TryHackMe', en: 'TryHackMe labs' },
    text: { fr: 'Laboratoires pratiques réguliers : web, réseau, Active Directory. Suivez ma progression sur mon profil.', en: 'Regular hands-on labs: web, network, Active Directory. Follow my progress on my profile.' },
    stack: ['Web', 'Active Directory'],
    code: links.tryhackme,
    demo: true,
  },
];

export const lab = [
  { name: { fr: 'Ray tracer en direct', en: 'Live ray tracer' }, how: { fr: 'C++ compilé en WebAssembly', en: 'C++ compiled to WebAssembly' }, cmd: 'run raytracer --wasm' },
  { name: { fr: 'Solveur de labyrinthe', en: 'Maze solver' }, how: { fr: 'C compilé en WebAssembly', en: 'C compiled to WebAssembly' }, cmd: 'run maze --size 41' },
  { name: { fr: 'Jardineo, version web', en: 'Jardineo, web version' }, how: { fr: 'Build Flutter web', en: 'Flutter web build' }, cmd: 'open jardineo', url: links.jardineo },
  { name: { fr: 'Mini CTF', en: 'Mini CTF' }, how: { fr: 'Un terminal pour trouver le flag', en: 'A terminal to find the flag' }, cmd: 'nc lab.antoine 1337' },
];

export const education = [
  {
    name: 'Epitech Nice',
    logo: 'Epitech',
    what: { fr: 'Bac+5, titre Expert en ingénierie logicielle (en cours)', en: 'Master’s level, Software Engineering Expert degree (in progress)' },
    dates: '2022 – 2027',
  },
  {
    name: { fr: 'États-Unis', en: 'United States' },
    what: { fr: 'Échange de 5 mois en cybersécurité', en: '5-month cybersecurity exchange' },
    dates: '',
  },
];

export const certs = [
  { name: 'PT1, Junior Penetration Tester', by: 'TryHackMe', logo: 'PT1', when: { fr: 'Déc. 2026, web, réseau et AD', en: 'Dec 2026, web, network and AD' }, url: links.tryhackme },
  { name: 'Google Cybersecurity', by: 'Google', logo: 'Google Cybersecurity', when: { fr: 'Professional Certificate', en: 'Professional Certificate' } },
];
