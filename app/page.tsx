import Image from "next/image";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { ClientWorkCard } from "@/components/client-work-card";
import { ThemeToggle } from "@/components/theme-toggle";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/viktorlyt",
    icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/viktor-lytvynenko-53986a67/",
    icon: LinkedInIcon,
  },
  {
    name: "X",
    href: "https://x.com/viktorlyt1",
    icon: XIcon,
  },
];

const openSourceProjects = [
  {
    title: "tezos-dev-kit",
    description:
      "A kit for TypeScript and Next.js developers to start building on Tezos and Etherlink. Includes tutorials, starter templates, and a docs MCP server that brings developer docs into AI coding assistants.",
    tags: ["Next.js", "TypeScript", "MCP", "wagmi", "viem", "Taquito"],
    image: "/projects/tezos-dev-kit.webp",
    imageAlt: "Tezos Dev Kit homepage showing tutorial navigation and Etherlink demo",
    demoUrl: "https://tezos-dev-kit.vercel.app/",
    codeUrl: "https://github.com/viktorlyt/tezos-dev-kit",
  },
  {
    title: "avax-indexer",
    description:
      "Self-hosted event indexer for Avalanche C-Chain and EVM-compatible L1s. Configure contracts and ABIs, store decoded events in PostgreSQL, and expose REST, GraphQL, and signed webhooks.",
    tags: ["TypeScript", "NestJS", "PostgreSQL", "Next.js", "GraphQL"],
    image: "/projects/avax-indexer.webp",
    imageAlt: "Avalanche Indexer demo showing event decoding interface",
    demoUrl: "https://avax-indexer.vercel.app",
    codeUrl: "https://github.com/viktorlyt/avax-indexer",
  },
  {
    title: "mcp-gate",
    description:
      "Permissions and audit gateway for AI agents using MCP. Set per-agent permissions, approve sensitive actions, revoke access, and review an audit log.",
    tags: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "MCP"],
    image: "/projects/mcp-gate.webp",
    imageAlt: "MCP Gate dashboard showing agent permissions and approval queue",
    demoUrl: "https://mcp-gate-eight.vercel.app",
    codeUrl: "https://github.com/viktorlyt/mcp-gate",
  },
  {
    title: "howtographql-next-poc",
    description:
      "A proof of concept for modernizing howtographql.com with Next.js. Includes migrated lessons and an in-browser GraphQL playground that runs queries locally.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "MDX", "graphql-js"],
    image: "/projects/howtographql-next-poc.webp",
    imageAlt: "How to GraphQL modernization showing lesson content and navigation",
    demoUrl: "https://howtographql-next-poc.vercel.app",
    codeUrl: "https://github.com/viktorlyt/howtographql-next-poc",
  },
];

const clientWork = [
  {
    title: "Lana Beauty Clinic",
    description:
      "Full-stack website for a medical spa and skin care clinic in Dieppe and Moncton, New Brunswick.",
    url: "https://lana.clinic",
    image: "/projects/lana-clinic.webp",
    imageAlt: "Lana Beauty Clinic homepage showing services and booking",
  },
  {
    title: "GigTax Canada",
    description:
      "Tax helper for gig workers in Canada. Keeps the km logbook CRA asks for, imports platform km, and tracks expenses.",
    url: "https://gigtaxcanada.com",
    image: "/projects/gigtax-canada.webp",
    imageAlt: "GigTax Canada landing page explaining km logbook features",
  },
  {
    title: "Wild Men",
    description:
      "Website for Wild Men Brotherhood Society, a non-profit organization fostering brotherhood, outdoor adventure, and community engagement in Calgary.",
    url: "https://wildmen.ca",
    image: "/projects/wildmen.webp",
    imageAlt: "Wild Men Brotherhood Society homepage with mission statement",
  },
  {
    title: "Add to Cart for Family",
    description: "Shared family shopping list app built on Firebase.",
    url: "https://add-to-cart-viktorlyt.netlify.app/",
    image: "/projects/add-to-cart.webp",
    imageAlt: "Add to Cart shopping list app interface",
    codeUrl: "https://github.com/viktorlyt/add_to_cart_for_family",
  },
];

const earlierProjects = [
  {
    title: "3DIsland",
    description: "An interactive 3D scene built with Three.js and React.",
    tags: ["Three.js", "React", "TypeScript"],
    image: "/projects/3disland.webp",
    imageAlt: "3D Island interactive scene with floating island and sky",
    demoUrl: "https://3-d-island-viktorlyts-projects.vercel.app",
    codeUrl: "https://github.com/viktorlyt/3DIsland",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <span className="font-semibold text-gray-900 dark:text-white">
            Viktor Lytvynenko
          </span>
          <ThemeToggle />
        </div>
      </header>

      <main className="pt-14">
        {/* Hero */}
        <section className="py-20 sm:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:gap-8">
              <div className="mb-6 sm:mb-0 sm:flex-shrink-0">
                <Image
                  src="/avatar.webp"
                  alt="Viktor Lytvynenko"
                  width={144}
                  height={144}
                  className="rounded-full w-28 h-28 sm:w-36 sm:h-36 object-cover"
                  priority
                  unoptimized
                />
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Viktor Lytvynenko
                </h1>
                <p className="mt-4 text-xl sm:text-2xl text-gray-600 dark:text-gray-300">
                  Senior Full-Stack Developer
                </p>
                <p className="mt-1 text-lg text-gray-500 dark:text-gray-400">
                  Calgary, Canada
                </p>
                <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl">
                  TypeScript, Node.js, NestJS, Vue, React, Next.js, PostgreSQL.
                  Open-source developer tools.
                </p>
                <div className="mt-8 flex gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                      aria-label={link.name}
                    >
                      <link.icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-16 bg-gray-50 dark:bg-slate-800/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              About
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                I&apos;m a full-stack developer. On the frontend I work with Vue
                and React (TypeScript, Next.js). On the backend I build services
                with Node.js, NestJS, PostgreSQL and MongoDB, and deploy them
                with Docker, GitHub Actions and Vercel. I also build open-source
                developer tools.
              </p>
              <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                Before Canada I worked as a frontend and React Native developer
                and mentored JavaScript students. I like clear code, simple
                products, and shipping things people can actually use.
              </p>
            </div>
          </div>
        </section>

        {/* Open-source */}
        <section id="open-source" className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Open-source projects
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {openSourceProjects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </section>

        {/* Client work */}
        <section
          id="client-work"
          className="py-16 bg-gray-50 dark:bg-slate-800/50"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Products and client work
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {clientWork.map((work) => (
                <ClientWorkCard key={work.title} {...work} />
              ))}
            </div>
          </div>
        </section>

        {/* Earlier projects */}
        <section id="earlier" className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Earlier projects
            </h2>
            <div className="max-w-md">
              {earlierProjects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                  aria-label={link.name}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
