import Header from './components/Header'
import HeroSection from './components/HeroSection'
import CompanySection from './components/CompanySection'
import ServicesSection from './components/ServicesSection'
import ProjectsSection from './components/ProjectsSection'
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <CompanySection />
      <ServicesSection />
      <ProjectsSection />
    </div>
  )
}
export default App