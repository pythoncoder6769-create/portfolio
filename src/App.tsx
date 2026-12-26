import { useCallback, useState } from 'react'
import { Header } from './components/layout/Header'
import { Prelude } from './components/layout/Prelude'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { shouldShowPrelude } from './lib/intro'
import { About } from './sections/About'
import { CapsuleShowcase } from './sections/CapsuleShowcase'
import { Contact } from './sections/Contact'
import { GitHubSection } from './sections/GitHubSection'
import { Hero } from './sections/Hero'
import { OtherProjects } from './sections/OtherProjects'
import { Skills } from './sections/Skills'

function App() {
  const [showPrelude, setShowPrelude] = useState<boolean>(shouldShowPrelude)

  useSmoothScroll()

  const handlePreludeDone = useCallback(() => {
    setShowPrelude(false)
  }, [])

  return (
    <>
      <div inert={showPrelude}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <ScrollProgress />
        <Header />

        <main id="main" tabIndex={-1}>
          <Hero introActive={showPrelude} />
          <About />
          <CapsuleShowcase />
          <OtherProjects />
          <Skills />
          <GitHubSection />
          <Contact />
        </main>
      </div>

      {showPrelude ? <Prelude onDone={handlePreludeDone} /> : null}
    </>
  )
}

export default App
