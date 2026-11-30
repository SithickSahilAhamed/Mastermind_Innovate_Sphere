import Link from "next/link";
import { compactWork, featuredWork } from "@/data/site";

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <li
          key={item}
          className="rounded-full px-2.5 py-1 text-xs font-medium"
          style={{ background: "#eef1fd", color: "#3b5bdb", border: "1px solid #c5d0f5" }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function SelectedWork() {
  return (
    <section id="selected-work" className="section-padding scroll-mt-20 bg-white" aria-labelledby="selected-work-heading">
      <div className="container-max">
        <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: "#3b5bdb" }}>
          Client work
        </p>
        <h2
          id="selected-work-heading"
          className="mt-3 max-w-xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl"
          style={{ color: "#0d1321", letterSpacing: "-0.035em" }}
        >
          Selected Client Work
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: "#4a5568" }}>
          Recent systems and sites. Private client tools are described here without links to internal dashboards.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {featuredWork.map((project) => (
            <article
              key={project.name}
              className="flex flex-col justify-between rounded-3xl p-7 sm:p-10"
              style={{ background: "#0d1321", color: "#ffffff" }}
            >
              <div>
                {project.category && (
                  <p className="text-sm font-medium" style={{ color: "#a5b4fc" }}>
                    {project.category}
                  </p>
                )}
                <h3
                  className="mt-3 text-3xl font-bold text-balance sm:text-4xl"
                  style={{ letterSpacing: "-0.035em" }}
                >
                  {project.name}
                </h3>
                {project.description && (
                  <p className="mt-4 max-w-md text-base leading-relaxed sm:text-lg" style={{ color: "rgba(255,255,255,0.78)" }}>
                    {project.description}
                  </p>
                )}
              </div>
              <div className="mt-8">
                <TechList tech={project.tech} />
              </div>
            </article>
          ))}
        </div>

        <ul
          className="mt-5 overflow-hidden rounded-2xl"
          style={{ border: "1px solid #e4e8f0", background: "#ffffff" }}
        >
          {compactWork.map((project) => (
            <li
              key={project.name}
              className="flex flex-col gap-4 border-t border-[#e4e8f0] px-5 py-5 first:border-t-0 sm:px-6 sm:py-6 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold" style={{ color: "#0d1321", letterSpacing: "-0.02em" }}>
                    {project.name}
                  </h3>
                  {project.category && (
                    <p className="text-sm" style={{ color: "#8a95a8" }}>
                      {project.category}
                    </p>
                  )}
                </div>
                {project.description && (
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed" style={{ color: "#4a5568" }}>
                    {project.description}
                  </p>
                )}
                <div className="mt-3">
                  <TechList tech={project.tech} />
                </div>
              </div>
              <div className="flex max-w-[calc(100%-4.5rem)] flex-wrap gap-2 sm:max-w-none lg:justify-end">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="work-link">
                    Visit website
                  </a>
                )}
                {project.sourceUrl && (
                  <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="work-link">
                    View source
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm" style={{ color: "#4a5568" }}>
          <Link href="/projects" className="font-semibold" style={{ color: "#3b5bdb" }}>
            Browse public client websites
          </Link>
        </p>
      </div>
    </section>
  );
}
