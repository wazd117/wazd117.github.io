import { useEffect, useState } from 'react'
import {
  Button,
  Card,
  Grid,
  Navbar,
  NavLink,
  WindowFrame,
  IconGlobe,
  //IconUser,
  IconFolder,
  IconDocument,
  IconMonitor,
  IconGamepad,
  IconMail,
  IconClock,
  IconChevronRight,
} from '@frutiger.js/react'
import './App.css'

// 修改这一处即可更新 GitHub 个人主页链接。
const GITHUB_URL = 'https://github.com/wazd117'

//导入自定义icons
const customIcons = import.meta.glob<string>(
  './assets/icons/*.{png,svg,webp,jpg,jpeg,ico}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const AvatarIcon = CustomIcon('msnlittlegreenman.jpg')

function CustomIcon(name: string) {
  return function Icon({ size = 62 }: { size?: number }) {
    return (
      <img
        src={customIcons[`./assets/icons/${name}`]}
        width={size}
        height={size}
        className="custom-icon"
        alt=""
      />
    )
  }
}



type Page = 'home' | 'about' | 'projects' | 'resume' | 'research' | 'games' | 'contact' | 'log'

const pageTitles: Record<Page, string> = {
  home: 'Welcome Center',
  about: 'My Profile',
  projects: 'Project Gallery',
  resume: 'Résumé Center',
  research: 'Research Lab',
  games: 'Game Studio',
  contact: 'Contact',
  log: 'Development Log',
}

const workspace = [
  { page: 'about', title: 'My Profile', description: 'About me', Icon: CustomIcon('msnlittlegreenman.jpg')},
  { page: 'projects', title: 'Project Gallery', description: 'Selected works', Icon: IconFolder },
  { page: 'research', title: 'Research Lab', description: 'Academic research', Icon: IconMonitor },
  { page: 'games', title: 'Game Studio', description: 'Design & prototypes', Icon: IconGamepad },
] as const

const navigation = [
  { page: 'home', label: 'Home' },
  { page: 'about', label: 'About' },
  { page: 'projects', label: 'Projects' },
  { page: 'resume', label: 'Résumé' },
  { page: 'contact', label: 'Contact' },
] as const

function readPage(): Page {
  const value = window.location.hash.slice(1)
  return Object.prototype.hasOwnProperty.call(pageTitles, value) ? value as Page : 'home'
}

function App() {
  const [page, setPage] = useState<Page>(readPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lastPage, setLastPage] = useState<Page>(() => readPage() === 'home' ? 'projects' : readPage())

  useEffect(() => {
    function handleHashChange() {
      const next = readPage()
      setPage(next)
      setMenuOpen(false)
      if (next !== 'home') setLastPage(next)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.title = page === 'home' ? 'AeroSpace' : pageTitles[page] + ' | AeroSpace'
  }, [page])

  useEffect(() => {
    if (!menuOpen) return
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  function go(next: Page) {
    setMenuOpen(false)
    window.location.hash = next === 'home' ? '#home' : '#' + next
  }

  return (
    <div className="aerospace">
      <a className="aero-skip" href="#main-content" onClick={event => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}>Skip to content</a>
      <Navbar
        className="aero-nav"
        brand={
          <a className="aero-brand" href="#home" aria-label="AeroSpace home">
            <IconGlobe size={38} aria-hidden="true" />
            <span>AeroSpace</span>
          </a>
        }
      >
        {navigation.map(item => (
          <NavLink key={item.page} href={'#' + item.page} isActive={page === item.page}>
            {item.label}
          </NavLink>
        ))}
      </Navbar>

      <main className="aero-main" id="main-content" tabIndex={-1}>
        {page === 'home' ? (
          <>
            <WindowFrame className="aero-welcome" variant="glass" title="Welcome Center"
              icon={<IconGlobe size={19} aria-hidden="true" />}>
              <div className="aero-hero">
                <div className="aero-avatar" aria-hidden="true">
                  <AvatarIcon size={78} />
                </div>
                <div className="aero-intro">
                  <p className="aero-eyebrow">Welcome to my digital world</p>
                  <h1>Explore. Learn. Create.</h1>
                  <p className="aero-subtitle">Computing · Research · Game Design</p>
                  <div className="aero-actions">
                    <Button variant="aero" onClick={() => go('projects')}>Explore my work</Button>
                    <Button variant="success" onClick={() => go('resume')}>View résumé</Button>
                  </div>
                </div>
              </div>
            </WindowFrame>

            <section className="aero-workspace" aria-labelledby="workspace-title">
              <h2 id="workspace-title">Explore my workspace</h2>
              <Grid className="aero-workspace-grid" minChildWidth="210px" gap="14px">
                {workspace.map(({ page: target, title, description, Icon }) => (
                  <Card key={target} className="aero-tile" variant="glass">
                    <a className="aero-tile-link" href={'#' + target}>
                      <Icon size={62} aria-hidden="true" />
                      <span className="aero-tile-title">{title}</span>
                      <span className="aero-tile-description">{description}</span>
                      <IconChevronRight className="aero-tile-arrow" size={16} aria-hidden="true" />
                    </a>
                  </Card>
                ))}
              </Grid>
            </section>

            <div className="aero-status">
              <span className="aero-status-copy"><span className="aero-indicator" aria-hidden="true" />Portfolio under development</span>
              <a href="#log">Development log <IconChevronRight size={15} aria-hidden="true" /></a>
            </div>
          </>
        ) : (
          <WindowFrame
            className="aero-detail"
            variant="glass"
            title={pageTitles[page]}
            icon={<IconDocument size={20} aria-hidden="true" />}
            onClose={() => go('home')}
            onMinimize={() => go('home')}
          >
            <div className="aero-detail-body">
              <div className="aero-detail-heading">
                <h1>{pageTitles[page]}</h1>
                <Button variant="glass" onClick={() => go('home')}>Back to home</Button>
              </div>
              <Detail page={page} />
            </div>
          </WindowFrame>
        )}
      </main>

      <footer className="aero-taskbar">
        <div className="aero-explore-wrap">
          {menuOpen && (
            <Card className="aero-explore-menu" variant="glass" id="explore-menu">
              <span className="aero-menu-title">Explore AeroSpace</span>
              {([
                ['about', 'My Profile'],
                ['resume', 'Résumé Center'],
                ['projects', 'Project Gallery'],
                ['research', 'Research Lab'],
                ['games', 'Game Studio'],
                ['contact', 'Contact'],
                ['log', 'Development Log'],
              ] as const).map(([target, label]) => (
                <a key={target} href={'#' + target} onClick={() => setMenuOpen(false)}>
                  {label}<IconChevronRight size={16} aria-hidden="true" />
                </a>
              ))}
            </Card>
          )}
          <Button variant="success" className="aero-explore-button" aria-expanded={menuOpen}
            aria-controls={menuOpen ? 'explore-menu' : undefined} onClick={() => setMenuOpen(value => !value)}>
            <IconGlobe size={21} aria-hidden="true" /> Explore
          </Button>
        </div>
        <div className="aero-tasklinks">
          <a href="#home" className={page === 'home' ? 'is-active' : ''}><IconMonitor size={19} aria-hidden="true" />Home</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><IconGlobe size={19} aria-hidden="true" />GitHub</a>
          <a href={'#' + lastPage} className={page !== 'home' ? 'is-active' : ''}><IconFolder size={19} aria-hidden="true" />{page === 'home' ? 'Files' : pageTitles[page]}</a>
        </div>
        <span className="aero-version">AeroSpace · v0.1</span>
      </footer>
    </div>
  )
}

function Detail({ page }: { page: Exclude<Page, 'home'> }) {
  switch (page) {
    case 'about':
      return <Card variant="glass" className="aero-content-card">
        <AvatarIcon size={50} aria-hidden="true" /> 
        <h2>About me</h2>
        <p>Personal introduction, education and interests will appear here.</p>
        <p className="aero-placeholder">Profile details have not been added yet.</p>
      </Card>

    case 'projects':
      return <Grid minChildWidth="230px" gap="14px">
        <Card variant="glass" className="aero-content-card">
          <IconFolder size={46} aria-hidden="true" />
          <h2>AeroSpace</h2>
          <p>A personal portfolio inspired by Frutiger Aero, built with React, TypeScript, Vite and Frutiger.js.</p>
          <a className="aero-text-link" href={GITHUB_URL + '/wazd117.github.io'} target="_blank" rel="noopener noreferrer">Website repository ↗</a>
        </Card>
        <Card variant="glass" className="aero-content-card">
          <IconMonitor size={46} aria-hidden="true" />
          <h2>More projects</h2>
          <p>Programming, data analysis and machine learning projects can be added here.</p>
          <a className="aero-text-link" href={GITHUB_URL + '?tab=repositories'} target="_blank" rel="noopener noreferrer">Browse GitHub repositories ↗</a>
        </Card>
      </Grid>

    case 'resume':
      return <Card variant="glass" className="aero-content-card">
        <IconDocument size={50} aria-hidden="true" />
        <h2>Curriculum vitae</h2>
        <p className="aero-placeholder">The online résumé and PDF have not been uploaded yet.</p>
      </Card>

    case 'research':
      return <Card variant="glass" className="aero-content-card">
        <IconMonitor size={50} aria-hidden="true" />
        <h2>Research</h2>
        <p>Research interests, experiments, publications and research notes will be organized here.</p>
        <p className="aero-placeholder">No research entries have been added yet.</p>
      </Card>

    case 'games':
      return <Card variant="glass" className="aero-content-card">
        <IconGamepad size={50} aria-hidden="true" />
        <h2>Game design & prototypes</h2>
        <p>A collection of future design documents, gameplay concepts and prototypes.</p>
        <p className="aero-placeholder">No game entries have been added yet.</p>
      </Card>

    case 'contact':
      return <Card variant="glass" className="aero-content-card">
        <IconMail size={50} aria-hidden="true" />
        <h2>Get in touch</h2>
        <a className="aero-text-link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub · wazd117 ↗</a>
        <p className="aero-placeholder">Additional public contact information can be added later.</p>
      </Card>

    case 'log':
      return <Card variant="glass" className="aero-content-card">
        <IconClock size={50} aria-hidden="true" />
        <h2>v0.1 — Homepage prototype</h2>
        <p>Responsive home layout, glass workspace cards, navigation and taskbar.</p>
      </Card>
  }
}

export default App
