import cegedimLetter from "./assets/letters/recommendation-cegedim-cristian-lupu.docx?url"
import aufLogo from "./assets/logos/auf.png"
import globantLogo from "./assets/logos/globant.png"
import lightcyphersLogo from "./assets/logos/lightcyphers.png"
import pentalogLogo from "./assets/logos/pentalog.png"

const logos = {
  globant: { src: globantLogo, alt: "Globant" },
  pentalog: { src: pentalogLogo, alt: "Pentalog" },
  auf: { src: aufLogo, alt: "Agence Universitaire de la Francophonie" },
  lightcyphers: { src: lightcyphersLogo, alt: "Lightcyphers" },
}

export const site = {
  name: "Verginiu Vacarov",
  role: "Senior Software Engineer",
  place: "Chișinău, Moldova",
  greeting: "Hi, I'm Verginiu",
  intro:
    "Hello from Chișinău! For nine years I've been building web apps and design systems people enjoy using — Vue.js on the front, Symfony on the back, and AI in the loop.",
  status: "Currently building design systems at Globant",
  cta: {
    primary: { label: "Say hello", href: "mailto:vervacw@gmail.com" },
    secondary: { label: "See my work", hash: "#work" },
  },
  gamesLabel: "Beat me at a game",
  builtWith: {
    lead: "Hand-built with",
    react: "React",
    middle: ", pair-programmed with",
    cursor: "Cursor",
  },
  recommendations: {
    label: "Recommendations",
    eyebrow: "Letters of recommendation",
    upcoming: "Another letter is on its way",
    downloadLabel: "Download original",
    letters: [
      {
        id: "cegedim",
        date: "22 December 2026",
        title: "Letter of Recommendation",
        salutation: "To whom it may concern,",
        highlight: "Verginiu never stands still.",
        file: {
          href: cegedimLetter,
          name: "Verginiu-Vacarov-Recommendation-Cegedim.docx",
          type: "DOCX",
          size: "54 KB",
        },
        paragraphs: [
          "It is a real pleasure for me to recommend Verginiu VACAROV, who worked with Cegedim as an external developer for eight years, across several projects. Except for the first project, I did not manage him directly, but I followed his work closely over that time.",
          "Verginiu joined us as a junior full-stack PHP developer. When our needs evolved, he willingly took on a new challenge and moved to a front-end role built on JavaScript. Verginiu embraced the change with curiosity and determination, and together with the technical lead put the basis of a five developers’ team. Today he is a senior contributor and a reliable reference for the people around him. Seeing that journey over the years has been genuinely impressive.",
          "What I have always appreciated is that Verginiu never stands still. He takes a real interest in the evolution of our technical stack and regularly suggests ways to keep our tools and practices modern, which has benefited the quality of our applications and our teams. He is equally generous with his time: Verginiu has helped many newcomers find their feet by sharing knowledge patiently and making them feel welcome. Several colleagues have told me how much that support meant to them.",
          "Throughout these eight years, Verginiu's professionalism never wavered. He is reliable, communicates clearly and takes ownership of the work. He worked well with colleagues, stakeholders and other contractors, and met each challenge we gave him with the same seriousness. In an environment where contractors often come and go, a collaboration of this length reflects the confidence we had in him.",
          "I recommend Verginiu without reservation and I am confident he will bring the same value to any organization. I am happy to answer any questions.",
        ],
        signoff: "Best regards,",
        author: {
          name: "Cristian Lupu",
          role: "R&D Dpt. Manager",
          org: "Cegedim Service Center Romania",
          email: "cristian.lupu@cegedim.com",
        },
        facts: [
          { value: "8", label: "years together" },
          { value: "5", label: "dev team co-founded" },
          { value: "PHP → JS", label: "role evolution" },
        ],
      },
    ],
  },
  nav: [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],
  about: {
    heading: "About",
    paragraphs: [
      "Senior Software Engineer with over nine years of experience building scalable web applications and enterprise UI design systems across Vue.js frontend architectures and PHP/Symfony backend services.",
      "I use Cursor in day-to-day engineering — multi-file refactoring, component prototyping, and automated test generation — while leading frontend modernization, accessible component library architecture, and Agile/Scrum team mentorship.",
    ],
    languages: [
      { name: "Romanian", level: "Native" },
      { name: "English", level: "Professional working" },
      { name: "French", level: "Professional working" },
      { name: "Russian", level: "Fluent" },
    ],
  },
  work: {
    heading: "Work",
    roles: [
      {
        title: "Senior Web UI Developer",
        org: "Globant",
        logos: [logos.globant],
        period: "Sep 2023 — Present",
        location: "Chișinău, Moldova · Remote",
        highlights: [
          "Architected and launched an enterprise UI component library from scratch, delivering 100+ accessible, reusable components (WCAG/ARIA) documented in Storybook.",
          "Integrated Cursor into daily engineering workflows to accelerate multi-file refactoring, component prototyping, and unit test scaffolding while upholding strict code quality standards.",
          "Managed Rollup build pipelines and multi-version compatibility while providing ongoing cross-team support across multiple internal products.",
          "Led core Vue ecosystem modernization, establishing scalable frontend architecture and state management standards with Pinia and Vuex.",
          "Engineered interactive data grids and visualization modules using AgGrid and Highcharts to support complex analytics workflows.",
          "Mentored and onboarded engineers to accelerate project delivery and uphold code quality across Agile/Scrum teams.",
        ],
      },
      {
        title: "Full-Stack Developer",
        org: "Pentalog",
        logos: [logos.pentalog],
        period: "Sep 2017 — Sep 2023",
        location: "Chișinău, Moldova",
        highlights: [
          "Translated complex business requirements into scalable technical solutions, leading effort estimation and architectural design.",
          "Developed and maintained high-performance full-stack applications, backend microservices, and RESTful APIs using PHP, Symfony (API Platform, FOSRestBundle, Twig), Doctrine ORM, RabbitMQ, and JWT Auth.",
          "Designed and optimized relational database schemas in MySQL and MS SQL while managing containerized deployments with Docker, Docker Compose, and CI/CD pipelines.",
          "Drove Scrum and Kanban delivery through sprint planning, peer code reviews, automated testing with PHPUnit, and developer mentoring.",
        ],
      },
      {
        title: "Software Developer Intern",
        org: "Pentalog / AUF / Lightcyphers",
        period: "Jun 2016 — Aug 2017",
        location: "Chișinău, Moldova",
        highlights: [
          {
            logo: logos.pentalog,
            text: "Pentalog (Jul 2017 – Aug 2017): developed full-stack features for an interactive collaborative web application using Symfony and Angular.",
          },
          {
            logo: logos.auf,
            text: "Agence Universitaire de la Francophonie – AUF (Oct 2016 – Dec 2016): designed and built dynamic PHP-based user interfaces.",
          },
          {
            logo: logos.lightcyphers,
            text: "Lightcyphers (Jun 2016 – Jul 2016): implemented the SMPP messaging protocol in Elixir and managed version control workflows with Git.",
          },
        ],
      },
    ],
  },
  skills: {
    heading: "Skills",
    domains: [
      {
        name: "Frontend & UI",
        levels: [
          {
            label: "Expert",
            items: [
              "Vue.js (Vue 2 / 3)",
              "JavaScript (ES6+)",
              "HTML5",
              "CSS3",
              "SCSS",
              "Storybook",
              "AgGrid",
              "Rollup",
              "Vite",
              "Web Accessibility (WCAG / ARIA)",
              "Design Systems & Atomic Design",
            ],
          },
          {
            label: "Proficient",
            items: [
              "Pinia",
              "Vuex",
              "Web Components (Lit)",
              "Quasar",
              "Tailwind CSS",
              "Highcharts",
              "UX/UI & Figma",
              "Multi-Version Packaging",
            ],
          },
          {
            label: "Familiar",
            items: ["Angular", "TypeScript"],
          },
        ],
      },
      {
        name: "Backend & APIs",
        levels: [
          {
            label: "Expert",
            items: [
              "PHP",
              "Symfony (API Platform, FOSRestBundle, Workflow)",
              "Twig",
              "Doctrine ORM",
              "RESTful APIs",
              "JWT Auth",
            ],
          },
          {
            label: "Proficient",
            items: ["RabbitMQ", "Clean Architecture", "Design Patterns & SOLID"],
          },
          {
            label: "Familiar",
            items: ["Node.js", "Java", "Elixir", "C#"],
          },
        ],
      },
      {
        name: "AI Tools",
        levels: [
          {
            label: "Proficient",
            items: [
              "Cursor AI",
              "Grok AI",
              "Prompt Engineering",
              "AI-Assisted Code Review",
            ],
          },
          {
            label: "Familiar",
            items: ["LLM API Integration"],
          },
        ],
      },
      {
        name: "Databases",
        levels: [
          {
            label: "Expert",
            items: [
              "MySQL",
              "MS SQL",
              "DBeaver",
              "Relational Modeling & Query Optimization",
            ],
          },
          {
            label: "Proficient",
            items: ["Oracle"],
          },
        ],
      },
      {
        name: "DevOps, Tools & Agile",
        levels: [
          {
            label: "Expert",
            items: [
              "JetBrains IDEs (PhpStorm, WebStorm, DataGrip)",
              "Git (GitHub, GitLab, Bitbucket)",
              "Scrum / Kanban",
              "Postman",
              "Insomnia",
              "Code Reviews",
            ],
          },
          {
            label: "Proficient",
            items: [
              "Docker",
              "Docker Compose",
              "CI/CD Pipelines",
              "macOS",
              "Linux (Ubuntu)",
            ],
          },
          {
            label: "Familiar",
            items: ["Windows", "PHPUnit", "Jest"],
          },
        ],
      },
    ],
  },
  education: {
    heading: "Education",
    items: [
      {
        title: "Bachelor of Engineering in Information Technology",
        org: "Technical University of Moldova (UTM), Chișinău",
        period: "2014 — 2018",
        summary:
          "Filière Francophone Informatique (FCIM) — curriculum delivered in French.",
      },
    ],
    honors: {
      heading: "Honors & hackathons",
      items: [
        "2nd Degree Diploma — Edusoft Hackathon (2015)",
        "3rd Degree Diploma — Creative Lab Competition (2016)",
        "Diplomas of Participation — BEST Hackathon & Start-Up Weekend (2016)",
      ],
    },
  },
  games: [
    {
      slug: "knight-move",
      title: "Knight Move",
      players: "One player",
      summary: "Ride one knight through every square. A square, once left, stays closed.",
    },
    {
      slug: "set-show-bet",
      title: "Set Show & Bet",
      players: "Two players",
      summary:
        "Two devices, hidden cups, then seven reveals. The higher coin takes the round.",
    },
  ],
  contact: {
    heading: "Contact",
    line: "Based in Chișinău. Email is best; LinkedIn and GitHub are there too.",
    email: "vervacw@gmail.com",
    links: [
      { label: "Email", href: "mailto:vervacw@gmail.com" },
      { label: "Phone", href: "tel:+37368320810" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/verginiu-vacarov-565833147" },
      { label: "GitHub", href: "https://github.com/Vacarov" },
    ],
  },
}
