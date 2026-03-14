const ITEMS = [
  {
    q: '¿Es una agenda fechada?',
    a: 'No. NORTE es atemporal, para que puedas empezar en cualquier momento.',
  },
  {
    q: '¿Cuánto dura?',
    a: 'Está pensado como un ciclo de 90 días con planificación semanal.',
  },
  {
    q: '¿Cuándo se entrega?',
    a: 'La preventa corresponde a la primera edición. La entrega estimada es de 30 días luego del cierre de producción.',
  },
  {
    q: '¿Para quién está pensado?',
    a: 'Para personas que quieren ordenar su vida personal y laboral, bajar el ruido mental y enfocarse en lo importante.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="px-5 sm:px-6 py-16 sm:py-20 md:py-28 bg-norte-beige">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green text-center mb-12 sm:mb-16">
          Preguntas frecuentes
        </h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="bg-[#FDFCFA] border border-norte-green/[0.08] rounded-xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(45,74,62,0.04)]"
            >
              <dt className="font-medium text-norte-green text-base md:text-lg mb-3 sm:mb-4 leading-snug">
                {item.q}
              </dt>
              <dd className="text-norte-green/70 text-[15px] sm:text-base leading-relaxed">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
