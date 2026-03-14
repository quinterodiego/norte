export default function Preventa() {
  return (
    <section id="preventa" className="px-5 sm:px-6 py-16 sm:py-20 md:py-28 bg-norte-beige">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green mb-3 sm:mb-4">
          Primera edición limitada
        </h2>
        <p className="text-norte-green/75 text-base sm:text-sm mb-8 sm:mb-10">50 unidades disponibles</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-8 sm:mb-10">
          <span className="text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green">
            $29.999
          </span>
          <span className="text-lg sm:text-xl text-norte-green/50 line-through">$39.999</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full sm:w-auto">
          <a
            href="https://link.mercadopago.com/tu-link-aqui"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-6 py-4 sm:py-3.5 text-base sm:text-sm font-medium tracking-wide text-norte-beige bg-norte-green hover:bg-norte-greenLight transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-norte-green focus:ring-offset-2 focus:ring-offset-norte-beige"
          >
            Reservar ahora
          </a>
          {/* Reemplazar href por la URL de Instagram de NORTE */}
          <a
            href="#"
            aria-label="Consultar por Instagram"
            className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-6 py-4 sm:py-3.5 text-base sm:text-sm font-medium text-norte-green border border-norte-green/30 hover:border-norte-green/50 transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-norte-green focus:ring-offset-2 focus:ring-offset-norte-beige"
          >
            Consultar por Instagram
          </a>
        </div>
        <p className="mt-5 sm:mt-6 text-sm sm:text-xs text-norte-green/55 max-w-sm mx-auto leading-relaxed px-1">
          Preventa de la primera edición. Entrega estimada en 30 días luego del cierre de producción.
        </p>
      </div>
    </section>
  );
}
