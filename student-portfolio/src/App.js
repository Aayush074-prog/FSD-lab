import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <div style={{ maxWidth: '800px', margin: 'auto' }}>
        <About />
        <Skills />
        <Projects />
      </div>
      <Footer />
    </div>
  );
}
export default App;