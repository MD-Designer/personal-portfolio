import Hero from "../components/Hero"
import Services from "../components/Services"
import Projects from "./Projects"

const HomePage = () => {
  
  return (
    <div>
      <Hero />
      <Services />
      <Projects limit={3} />
    </div>
  )
}

export default HomePage