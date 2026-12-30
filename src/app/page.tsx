import { HeroBackdrop } from "@/components/hero-backdrop";
import { profile } from "@/content/profile";
import type { LinkItem } from "@/content/profile";

const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Stack", href: "#stack" },
  { label: "Contato", href: "#contato" },
];

function SmartLink({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.href}
      {...(link.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {link.label}
      {link.external ? (
        <span className="arrow" aria-hidden="true">
          {" "}
          ↗
        </span>
      ) : null}
    </a>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const webSocials = profile.socials.filter(
    (link) => !link.href.startsWith("mailto:"),
  );

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#topo">
            {profile.displayName}
          </a>
          <nav className="site-nav" aria-label="Seções da página">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="topo" aria-labelledby="titulo-principal">
          <HeroBackdrop />
          <div className="container hero-inner">
            <p className="eyebrow">{profile.location}</p>
            <h1 id="titulo-principal">{profile.displayName}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-summary">{profile.summary}</p>

            <ul className="link-list" aria-label="Perfis e contato">
              {profile.socials.map((link) => (
                <li key={link.href}>
                  <SmartLink link={link} />
                </li>
              ))}
            </ul>

            <dl className="stats">
              {profile.highlights.map((highlight) => (
                <div className="stat" key={highlight.label}>
                  <dt className="stat-label">{highlight.label}</dt>
                  <dd className="stat-value">{highlight.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="container">
          <section
            className="section"
            id="sobre"
            aria-labelledby="sobre-titulo"
          >
            <h2 className="section-title" id="sobre-titulo">
              <span className="section-index">01</span>
              Sobre
            </h2>
            <div className="prose">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section
            className="section"
            id="experiencia"
            aria-labelledby="experiencia-titulo"
          >
            <h2 className="section-title" id="experiencia-titulo">
              <span className="section-index">02</span>
              Experiência
            </h2>
            <ol className="entries">
              {profile.experiences.map((experience) => (
                <li
                  className="entry"
                  key={`${experience.company}-${experience.period}`}
                >
                  <p className="entry-period">{experience.period}</p>
                  <div className="entry-body">
                    <h3 className="entry-title">{experience.role}</h3>
                    <p className="entry-org">
                      {experience.company} · {experience.location}
                    </p>
                    <ul className="bullets">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section
            className="section"
            id="projetos"
            aria-labelledby="projetos-titulo"
          >
            <h2 className="section-title" id="projetos-titulo">
              <span className="section-index">03</span>
              Projetos
            </h2>
            <div className="project-list">
              {profile.projects.map((project) => (
                <article className="project" key={project.title}>
                  <h3 className="entry-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  {project.links.length > 0 ? (
                    <ul className="link-list project-links">
                      {project.links.map((link) => (
                        <li key={link.href}>
                          <SmartLink link={link} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          <section
            className="section"
            id="stack"
            aria-labelledby="stack-titulo"
          >
            <h2 className="section-title" id="stack-titulo">
              <span className="section-index">04</span>
              Stack
            </h2>
            <dl className="rows">
              {profile.skillGroups.map((group) => (
                <div className="row" key={group.label}>
                  <dt className="row-label">{group.label}</dt>
                  <dd className="row-value">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section
            className="section"
            id="formacao"
            aria-labelledby="formacao-titulo"
          >
            <h2 className="section-title" id="formacao-titulo">
              <span className="section-index">05</span>
              Formação
            </h2>
            <ol className="entries">
              {profile.education.map((item) => (
                <li className="entry" key={item.title}>
                  <p className="entry-period">{item.period}</p>
                  <div className="entry-body">
                    <h3 className="entry-title">{item.title}</h3>
                    <p className="entry-org">{item.institution}</p>
                    {item.description ? (
                      <p className="entry-description">{item.description}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
            <dl className="rows rows-spaced">
              <div className="row">
                <dt className="row-label">Idiomas</dt>
                <dd className="row-value">
                  {profile.languages
                    .map(
                      (language) =>
                        `${language.name} (${language.level.toLowerCase()})`,
                    )
                    .join(" · ")}
                </dd>
              </div>
            </dl>
          </section>

          <section
            className="section section-contact"
            id="contato"
            aria-labelledby="contato-titulo"
          >
            <h2 className="section-title" id="contato-titulo">
              <span className="section-index">06</span>
              Contato
            </h2>
            <p className="contact-lead">
              Tem um projeto, uma integração ou uma oportunidade em mente? Me
              chame por e-mail ou me encontre nas redes.
            </p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <span className="arrow" aria-hidden="true">
                {" "}
                ↗
              </span>
            </a>
            <ul
              className="link-list contact-links"
              aria-label="Redes profissionais"
            >
              {webSocials.map((link) => (
                <li key={link.href}>
                  <SmartLink link={link} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {year} {profile.displayName}
          </p>
          <p>{profile.location}</p>
        </div>
      </footer>
    </>
  );
}
