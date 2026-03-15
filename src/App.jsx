import Hero from './components/sections/Hero';
import ProductoInterior from './components/sections/ProductoInterior';
import Problema from './components/sections/Problema';
import Solucion from './components/sections/Solucion';
import Producto from './components/sections/Producto';
import ComoFunciona from './components/sections/ComoFunciona';
import TestVisual from './components/sections/TestVisual';
import Preventa from './components/sections/Preventa';
import FAQ from './components/sections/FAQ';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="absolute -left-full top-4 z-[100] px-4 py-2 bg-norte-green text-norte-beige rounded-sm focus:left-4 focus:outline-none focus:ring-2 focus:ring-norte-gold focus:ring-offset-2 focus:ring-offset-norte-beige"
      >
        Saltar al contenido
      </a>
      <main id="main">
        <Hero />
        <ProductoInterior />
        <Problema />
        <Solucion />
        <Producto />
        <ComoFunciona />
        <TestVisual />
        <Preventa />
        <FAQ />
      </main>
      <footer className="px-5 sm:px-6 py-6 sm:py-8 bg-norte-beige border-t border-norte-green/10">
        <div className="text-center space-y-2">
          <p className="text-sm text-norte-green/50">
            NORTE · Sistema de Enfoque
          </p>
          <a
            href="#preventa"
            className="inline-block text-sm text-norte-green/60 hover:text-norte-green transition-colors focus:outline-none focus:ring-2 focus:ring-norte-green focus:ring-offset-2 focus:ring-offset-norte-beige rounded-sm"
          >
            Reservar en preventa
          </a>
        </div>
      </footer>
    </>
  );
}
