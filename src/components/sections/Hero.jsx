import { ProductImage } from '../ProductImage';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row md:items-center md:justify-between gap-12 sm:gap-16 md:gap-20 px-5 sm:px-6 py-16 sm:py-20 md:py-32 md:px-12 lg:px-20 bg-norte-beige overflow-hidden">
      {/* Contenido: badge, título, descripción, precio, CTAs */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1 max-w-xl w-full">
        <Badge />
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-norte-green mt-5 sm:mt-6 md:mt-8 leading-[0.95]">
          NORTE
        </h1>
        <p className="font-serif text-lg sm:text-xl md:text-2xl text-norte-green/75 italic mt-2 sm:mt-3 md:mt-4">
          Sistema de Enfoque
        </p>
        <p className="text-norte-green/70 text-[15px] sm:text-base md:text-lg mt-6 sm:mt-8 md:mt-10 leading-relaxed max-w-[32ch] md:max-w-none">
          Un planner diseñado para ordenar tu mente y enfocarte en lo que realmente importa.
        </p>
        <PriceLine />
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10 md:mt-12 w-full sm:w-auto">
          <a
            href="#preventa"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-4 sm:py-3.5 text-base sm:text-sm font-medium tracking-wide text-norte-beige bg-norte-green hover:bg-norte-greenLight transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-norte-green focus:ring-offset-2 focus:ring-offset-norte-beige"
          >
            Reservar en preventa
          </a>
          <a
            href="#producto"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-4 sm:py-3.5 text-base sm:text-sm font-medium text-norte-green/80 hover:text-norte-green transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-norte-green focus:ring-offset-2 focus:ring-offset-norte-beige"
          >
            Ver detalles
          </a>
        </div>
      </div>

      {/* Imagen principal del planner */}
      <div className="order-1 md:order-2 w-full flex justify-center md:justify-end md:flex-1 md:min-h-[75vh] md:flex md:items-center">
        <div className="w-full max-w-[260px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[420px]">
          <ProductImage
            src="/images/norte-cover-beige-gold.png"
            alt="NORTE Sistema de Enfoque - Planner tapa beige con logo dorado"
            aspectRatio="aspect-[3/4]"
            objectFit="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}

function Badge() {
  return (
    <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-norte-green/60 font-medium">
      Primera edición <span className="text-norte-gold/80">·</span> 50 unidades
    </p>
  );
}

function PriceLine() {
  return (
    <div className="mt-6 sm:mt-8 md:mt-10 pt-5 sm:pt-6 md:pt-8 border-t border-norte-green/10">
      <p className="text-sm text-norte-green/60">
        <span className="font-serif text-norte-green font-medium">Preventa</span>
        <span className="mx-2 text-norte-green/40">—</span>
        <span className="font-serif text-norte-green">$29.999</span>
      </p>
    </div>
  );
}
