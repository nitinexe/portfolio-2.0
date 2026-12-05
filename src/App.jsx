
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import PageReveal from './components/PageReveal'
import Journey from './components/Journey'
import AmbientBackground from './components/AmbientBackground'
import AIChatbot from './components/AIChatbot'

function App() {
  return (
    <>
      <AIChatbot />
      <AmbientBackground /> 
      <PageReveal />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Skills />
        <Contact />
      </main>
    </>
  )
}

export default App
