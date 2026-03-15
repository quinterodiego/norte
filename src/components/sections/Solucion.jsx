export default function Solucion() {
  const benefits = [
    { title: 'Ciclo de 90 días', desc: 'Trabajá por trimestres con metas claras.' },
    { title: 'Planificación semanal', desc: 'Una vista simple de cada semana.' },
    { title: '3 prioridades por semana', desc: 'Solo lo esencial, sin ruido.' },
    { title: 'Enfoque en lo esencial', desc: 'Menos listas, más resultados.' },
  ];

  return (
    <section id="solucion" className="px-5 sm:px-6 py-16 sm:py-20 md:py-28 bg-norte-beige">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green text-center mb-5 sm:mb-6">
          Un sistema simple para ordenar la mente
        </h2>
        <p className="text-norte-green/75 text-center text-base md:text-lg mb-10 sm:mb-14 leading-relaxed max-w-[40ch] mx-auto">
          NORTE te ayuda a enfocarte en lo importante con una estructura mínima y clara.
        </p>
        <ul className="space-y-6 sm:space-y-8 md:space-y-10">
          {benefits.map((item, i) => (
            <li key={i} className="flex gap-4 sm:gap-5 items-start">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-norte-gold font-serif text-base sm:text-lg font-semibold border border-norte-gold/40 rounded-sm">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-medium text-norte-green text-base mb-1">{item.title}</h3>
                <p className="text-norte-green/70 text-base">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
