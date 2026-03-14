const ITEMS = [
  {
    q: '¿Es una agenda fechada?',
    a: 'No. NORTE es undated: vos elegís cuándo empezar y cuándo termina cada ciclo de 90 días.',
  },
  {
    q: '¿Cuánto dura?',
    a: 'Un ciclo completo son 90 días. El planner está pensado para usarse por trimestres.',
  },
  {
    q: '¿Cuándo se entrega?',
    a: 'Las unidades de la primera edición se entregarán según el cronograma indicado al reservar.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="px-5 sm:px-6 py-16 sm:py-20 md:py-28 bg-norte-cream">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green text-center mb-10 sm:mb-14">
          Preguntas frecuentes
        </h2>
        <dl className="space-y-6 sm:space-y-8 md:space-y-10">
          {ITEMS.map((item, i) => (
            <div key={i} className="border-b border-norte-green/10 pb-6 sm:pb-8 last:border-0 last:pb-0">
              <dt className="font-medium text-norte-green text-base md:text-lg mb-2 sm:mb-3 leading-snug">
                {item.q}
              </dt>
              <dd className="text-norte-green/75 text-base leading-relaxed">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
