import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Capabilities from './components/Capabilities.jsx';
import Promise from './components/Promise.jsx';
import Leadership from './components/Leadership.jsx';
import Clients from './components/Clients.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Promise />
        <Leadership />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
