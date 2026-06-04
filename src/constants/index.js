const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },

  {
    id: 2,
    name: "Gallery",
    type: "photos",
  },

  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "resume",
    name: "Resume",
    icon: "pdf.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "RIExpo",
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery",
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact",
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills",
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive",
    icon: "trash.png",
    canOpen: false,
  },




];

const blogPosts = [
  {
    id: 1,
    date: "Portfolio note",
    title: "How I rebuilt this desktop-style portfolio in React",
    image: "/images/blog1.png",
    link: "https://github.com/Dema2101",
  },
  {
    id: 2,
    date: "Project note",
    title: "What I focus on when building clean frontend interfaces",
    image: "/images/blog2.png",
    link: "https://github.com/Dema2101",
  },
  {
    id: 3,
    date: "Learning note",
    title: "A short log of tools and patterns I am improving",
    image: "/images/blog3.png",
    link: "https://github.com/Dema2101",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["HTML", "Next.js", "React"],
  },
 
  {
    category: "Styling",
    items: ["Tailwind CSS", "Sass", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS", "Hono"],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/Dema2101",
  },
  {
    id: 2,
    text: "Email",
    icon: "/icons/atom.svg",
    bg: "#4bcb63",
    link: "mailto:demirovicmarko10@gmail.com",
  },
  {
    id: 3,
    text: "Resume",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "/files/resume.pdf",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/gal1.png",
  },
  {
    id: 2,
    img: "/images/gal2.png",
  },
  {
    id: 3,
    img: "/images/gal3.png",
  },
  {
    id: 4,
    img: "/images/gal4.png",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "Hidrokop HP Auto",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5",
      windowPosition: "top-[5vh] left-4",
      children: [
        {
          id: 1,
          name: "hidrokop-hp-auto.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-14",
          description: [
            "Hidrokop HP Auto je moderna prezentacijska web stranica za autoservis i trgovinu autodijelovima iz Rijeke.",
            "Stranica je napravljena da posjetitelji brzo vide usluge, vucnu sluzbu, kontakt brojeve, lokaciju, recenzije i ponudu autodijelova.",
            "Fokus projekta je jasan landing page, responsive layout, brzi CTA gumbi za poziv i vizualno ozbiljan auto-servis identitet.",
            "Tech stack: React 19, TypeScript, Vite, Tailwind CSS 4, GSAP, Motion i Lucide React.",
          ],
        },
        {
          id: 2,
          name: "hidrokop-live.url",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://mdemirovic.github.io/Hidrokop-/",
          position: "top-6 left-16",
        },
        {
          id: 3,
          name: "hidrokop-home.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-44 left-12",
          imageUrl: "/images/hidrokop-home.png",
        },
        {
          id: 4,
          name: "hidrokop-services.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-36 right-52",
          imageUrl: "/images/hidrokop-services.png",
        },
        {
          id: 5,
          name: "hidrokop-location.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-56 right-16",
          imageUrl: "/images/hidrokop-location.png",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "SIBOlytics",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-40 left-5",
      windowPosition: "top-[22vh] left-8",
      children: [
        {
          id: 1,
          name: "sibolytics.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-14",
          description: [
            "SIBOlytics is a full-stack web app for tracking breath tests, daily symptoms, and useful medical knowledge about SIBO.",
            "I built it from a personal health experience, with the goal of helping patients organize symptoms and test data while giving doctors clearer context.",
            "The app includes symptom logging, breath test storage and interpretation support, account dashboards, OCR-assisted test extraction, and NIH-only AI/RAG retrieval.",
            "Tech stack: React, TypeScript, Vite, Tailwind, Node.js, Express, MongoDB, Docker, Render, and LLM API integrations.",
          ],
        },
        {
          id: 2,
          name: "sibolytics-live.url",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://sibolytics-yjvb.onrender.com",
          position: "top-4 left-16",
        },
        {
          id: 4,
          name: "sibolytics-breath-tests.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-48",
          imageUrl: "/images/sibolytics-2.png",
        },
        {
          id: 6,
          name: "sibolytics-ai-assistant.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-36 right-14",
          imageUrl: "/images/sibolytics-7.png",
        },
        {
          id: 5,
          name: "github-repository.url",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://github.com/MDemirovic/SIBOlytics",
          position: "top-44 left-11",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Interni portal Klett",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-72 left-5",
      windowPosition: "top-[39vh] left-3",
      children: [
        {
          id: 1,
          name: "interni-portal-klett.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-14",
          description: [
            "Interni Profil Klett je korporativni portal za pregled, upravljanje i distribuciju članaka prema korisničkim ulogama.",
            "Projekt samostalno razvijam kao interni sustav u kojem se korisnici mogu registrirati i prijaviti, a admin im dodjeljuje uloge poput admin, uprava ili zaposlenik.",
            "Admin dio omogućuje pregled članaka na čekanju, odobravanje sadržaja i odabir publike kojoj će se članak prikazati.",
            "Sustav koristi Openclaw automatizaciju koja prolazi kroz 85 linkova dva puta dnevno, sprema relevantne podatke u docker PostgreSQL bazu i šalje Telegram sažetak nakon svakog runa.",
            "Tech stack: Laravel, PHP, Filament, Vue, PostgreSQL, Docker, OpenClaw automatizacija i Telegram integracija.",
          ],
        },
        {
          id: 2,
          name: "klett-articles-approval.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-28",
          imageUrl: "/images/klett-articles-approval.png",
        },
        {
          id: 3,
          name: "klett-user-management.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-16 right-14",
          imageUrl: "/images/klett-user-management.png",
        },
        {
          id: 4,
          name: "klett-telegram-automation.jpg",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-60 right-14",
          imageUrl: "/images/klett-telegram-automation.jpg",
          windowSize: "compact",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/profile-1.jpg",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/profile-2.jpg",
    },
    {
      id: 3,
      name: "conference-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/profile-3.jpeg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/profile-1.jpg",
      description: [
        "Hi, I'm Marko, a developer building practical web interfaces with React, JavaScript, and modern frontend tools.",
        "I care about clean layouts, readable code, responsive behavior, and small details that make an app feel easier to use.",
        "This portfolio is being rebuilt around my own projects, screenshots, writing, and contact links.",
        "The final version should feel personal, polished, and clearly separate from the original tutorial code.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
