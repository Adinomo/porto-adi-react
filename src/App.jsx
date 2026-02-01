
import { Navbar } from './layout/Navbar.jsx';
import { Hero } from './sections/Hero.jsx'
import { About } from './sections/About.jsx'
import { Projects } from './sections/projects.jsx'
import {Experience} from './sections/Experience.jsx'
import { Testimonials } from './sections/Testimonials';
import { Contact } from './sections/Contact';

function App() {
  return (
    <div className='min-h-screen overflow-hidden'>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact />
    </main>
    </div>
  );
}

export default App