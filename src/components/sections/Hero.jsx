import { ProductImage } from '../ProductImage';

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col md:flex-row md:items-center md:justify-between gap-10 sm:gap-12 md:gap-10 lg:gap-12 px-5 sm:px-6 py-16 sm:py-20 md:py-28 lg:py-32 md:px-12 lg:px-20 bg-norte-beige overflow-hidden"
      aria-label="NORTE Sistema de Enfoque"
    >
      <div className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1 w-full md:max-w-[400px] lg:max-w-[420px] flex-shrink-0">
        <Badge />
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-norte-green mt-5 sm:mt-6 leading-[0.96]">
          NORTE
        </h1>
        <p className="font-serif text-lg sm:text-xl md:text-2xl text-norte-green/70 italic mt-3 sm:mt-4 leading-snug">
          Sistema de Enfoque
        </p>
        <p className="text-norte-green/65 text-[15px] sm:text-base md:text-lg mt-6 sm:mt-7 md:mt-8 leading-relaxed max-w-[32ch] md:max-w-none">
          Un planner diseñado para ordenar tu mente y enfocarte en lo que realmente importa.
        </p>
        <PriceBlock />
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mt-8 sm:mt-10 w-full sm:w-auto">
          <a
            href="https://link.mercadopago.com/tu-link-aqui"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] px-7 py-4 sm:py-3.5 text-base sm:text-sm font-medium tracking-wide text-norte-beige bg-norte-green hover:bg-norte-greenLight transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-norte-green focus:ring-offset-2 focus:ring-offset-norte-beige"
          >
            Reservar en preventa
          </a>
          <a
            href="#producto"
            className="inline-flex items-center gap-1.5 text-sm text-norte-green/65 hover:text-norte-green transition-colors focus:outline-none focus:ring-2 focus:ring-norte-green focus:ring-offset-2 focus:ring-offset-norte-beige rounded-sm"
          >
            Ver detalles
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="mt-5 sm:mt-6 text-xs sm:text-[13px] text-norte-green/50 max-w-[28ch] md:max-w-none leading-relaxed">
          Primera edición limitada a 50 unidades. Entrega estimada: 30 días.
        </p>
      </div>

      <div className="order-1 md:order-2 w-full flex justify-center md:justify-end md:items-center md:min-h-[82vh] md:flex-1 md:pl-2 lg:pl-4">
        <div className="w-full max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[580px] xl:max-w-[620px]">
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
    <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-norte-green/55 font-medium">
      Primera edición <span className="text-norte-gold/70">·</span> 50 unidades
    </p>
  );
}

function PriceBlock() {
  return (
    <div className="mt-7 sm:mt-8 md:mt-9">
      <p className="text-[11px] sm:text-xs uppercase tracking-wider text-norte-green/50 font-medium mb-1">
        Preventa
      </p>
      <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green tracking-tight">
        $29.999
      </p>
      <p className="mt-2 text-sm text-norte-green/40 line-through">
        Precio final $39.999
      </p>
    </div>
  );
}
