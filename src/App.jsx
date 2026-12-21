import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Navbar from './components/common/Navbar'
import Hero from './components/hero/Hero'
import Skills from './components/skills/Skills'
import Projects from './components/projects/Projects'
import Experience from './components/experience/Experience'
import Contact from './components/contact/Contact'
import Footer from './components/common/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
  <div className="min-h-screen bg-bg-primary text-text-main transition-colors duration-300 font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <Skills/>
        <Projects/>
        <Experience/>
        <Contact/>
      </main>
      <Footer/>
    </div>
   </>
  )
}

export default App
