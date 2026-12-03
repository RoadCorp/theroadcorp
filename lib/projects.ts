export interface Project {
  description: string;
  href: string;
  logo: string;
  name: string;
  route: string;
}

export const PROJECTS: readonly Project[] = [
  {
    route: "01",
    name: "AveNews",
    logo: "/projects/avenews.png",
    href: "https://www.avenews.am",
    description: "News for the curious, in English and Armenian.",
  },
  {
    route: "02",
    name: "Baylus",
    logo: "/projects/baylus.svg",
    href: "https://www.baylus.am",
    description: "A morning show with Rafa Lyóvson, in Armenian.",
  },
  {
    route: "03",
    name: "Bagaran",
    logo: "/projects/bagaran.svg",
    href: "https://www.bagaranagency.com",
    description: "Websites, content and business systems.",
  },
  {
    route: "04",
    name: "Lyóvson.com",
    logo: "/projects/lyovson.png",
    href: "https://www.lyovson.com",
    description: "Writing, projects and research by Rafa and Jess Lyóvson.",
  },
  {
    route: "05",
    name: "Concerned EU",
    logo: "/projects/concernedeu.png",
    href: "https://www.concernedeu.com",
    description:
      "A satirical press office: file any concern and get an official EU press release.",
  },
];
