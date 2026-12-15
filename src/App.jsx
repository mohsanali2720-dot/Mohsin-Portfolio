import Header from './components/Header'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Experience from './components/Experience'
import FeaturedCaseStudy from './components/FeaturedCaseStudy'
import Showcase from './components/Showcase'
import ChartOfAccounts from './components/ChartOfAccounts'
import IntegrationFlow from './components/IntegrationFlow'
import Projects from './components/Projects'
import Education from './components/Education'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import PageIntro from './components/PageIntro'
import AnimatedBackdrop from './components/AnimatedBackdrop'
import { useLenis } from './hooks/useLenis'

function App() {
  useLenis()

  return (
    <div className="site-atmosphere relative min-h-screen">
      <AnimatedBackdrop />
      <PageIntro />
      <ScrollProgress />
      <CustomCursor />
      <div className="grain" aria-hidden />
      <Header />
      <main>
        <Hero />
        <MarqueeStrip />
        <About />
        <Capabilities />
        <Experience />
        <FeaturedCaseStudy />
        <Showcase />
        <ChartOfAccounts />
        <IntegrationFlow />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
