type Project = {
  title: string
  description: string
  href?: string
}

const projects: Project[] = [
  {
    title: 'Projekt 1',
    description: 'Krótki opis projektu. Do uzupełnienia.',
  },
  {
    title: 'Projekt 2',
    description: 'Krótki opis projektu. Do uzupełnienia.',
  },
  {
    title: 'Projekt 3',
    description: 'Krótki opis projektu. Do uzupełnienia.',
  },
]

const skills = [
  'TypeScript',
  'JavaScript',
  'React',
  'HTML',
  'CSS',
  'Node.js',
  'Git',
  'SQL',
]

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <a className="logo" href="#top">
          AK
        </a>
        <nav className="nav" aria-label="Nawigacja">
          <a href="#o-mnie">O mnie</a>
          <a href="#umiejetnosci">Umiejętności</a>
          <a href="#projekty">Projekty</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <p className="eyebrow">Informatyk</p>
          <h1>Adam Kruzel</h1>
          <p className="lede">
            Tworzę czytelne oprogramowanie i proste interfejsy. Lubię porządek
            w kodzie, jasny cel i rozwiązania, które da się utrzymać.
          </p>
        </section>

        <section id="o-mnie" className="section">
          <h2>O mnie</h2>
          <div className="prose">
            <p>
              Jestem informatykiem. Interesuje mnie praktyczna strona
              programowania: od pomysłu, przez implementację, po dopracowanie
              szczegółów, które widać w codziennym użytkowaniu.
            </p>
            <p>
              Szukam projektów, w których liczy się jakość i prostota, a nie
              zbędna złożoność. Ten serwis to miejsce na wybrane prace i
              kontakt.
            </p>
          </div>
        </section>

        <section id="umiejetnosci" className="section">
          <h2>Umiejętności</h2>
          <ul className="skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section id="projekty" className="section">
          <h2>Projekty</h2>
          <ul className="projects">
            {projects.map((project) => (
              <li key={project.title} className="card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    Zobacz
                  </a>
                ) : (
                  <span className="muted">Wkrótce</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="kontakt" className="section">
          <h2>Kontakt</h2>
          <p className="prose">
            GitHub:{' '}
            <a
              href="https://github.com/adas2401"
              target="_blank"
              rel="noreferrer"
            >
              github.com/adas2401
            </a>
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Adam Kruzel</p>
      </footer>
    </div>
  )
}
