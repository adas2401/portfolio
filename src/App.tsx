type Project = {
  title: string
  description: string
  tech: string[]
  href: string
}

const projects: Project[] = [
  {
    title: 'Jarvis',
    description:
      'Asystent głosowy na macOS (Apple Silicon) z animowaną kulką reagującą na głos. Rozpoznawanie mowy Whisper, lokalny model językowy przez Ollama, wykrywanie aktywności głosowej Silero VAD i szybka ścieżka komend systemowych bez LLM.',
    tech: ['Python', 'PySide6', 'Whisper', 'Ollama'],
    href: 'https://github.com/adas2401/jarvis',
  },
  {
    title: 'Network Monitor',
    description:
      'Modułowe narzędzie CLI do równoległego monitorowania hostów w podsieci IPv4. Skan ICMP, pomiar czasu odpowiedzi, zapis wyników do CSV i SQLite.',
    tech: ['Python', 'SQLite', 'CLI', 'Testy jednostkowe'],
    href: 'https://github.com/adas2401/network-monitor',
  },
  {
    title: 'System Helpdesk',
    description:
      'System zgłoszeń firmowych z logowaniem, rolami user/admin, wątkami komentarzy i statusami zgłoszeń. Zabezpieczenia przed SQL Injection i XSS.',
    tech: ['PHP 8', 'MySQL', 'PDO'],
    href: 'https://github.com/adas2401/helpdesk-system',
  },
  {
    title: 'Symulator Bankomatu',
    description:
      'Konsolowa aplikacja ATM z uwierzytelnianiem PIN-em, blokadą karty, wypłatami z kontrolą nominałów i historią transakcji. Programowanie obiektowe, zasady SOLID i wzorzec State.',
    tech: ['C++20', 'CMake'],
    href: 'https://github.com/adas2401/symulator-bankomatu',
  },
  {
    title: 'Hand Pitch App',
    description:
      'Aplikacja sterująca wysokością dźwięku gestami dłoni wykrywanymi przez kamerę.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'librosa'],
    href: 'https://github.com/adas2401/hand-pitch-app',
  },
]

const skills = [
  'Python',
  'C++',
  'PHP',
  'TypeScript',
  'React',
  'MySQL',
  'SQLite',
  'Git',
  'Node.js',
  'HTML',
  'CSS',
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
                <ul className="card-tech">
                  {project.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  className="card-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Zobacz kod
                </a>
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
