const QUESTIONS = [
  '¿Tenés más de 5 prioridades por semana?',
  '¿Terminás el día sin saber en qué avanzaste?',
  '¿Las listas te generan más estrés que claridad?',
  '¿Te cuesta decir qué es lo importante?',
  '¿Sentís que todo es urgente?',
];

export default function TestVisual() {
  return (
    <section id="test" className="px-5 sm:px-6 py-16 sm:py-20 md:py-28 bg-norte-cream">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green text-center mb-8 sm:mb-12">
          ¿Tu semana está bajo control?
        </h2>
        <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-12" role="list">
          {QUESTIONS.map((q, i) => (
            <li
              key={i}
              className="flex items-center gap-3 sm:gap-4 py-3.5 sm:py-3 border-b border-norte-green/10 last:border-0"
            >
              <span className="flex-shrink-0 w-6 h-6 rounded-full border border-norte-green/30" aria-hidden="true" />
              <span className="text-norte-green/85 text-base">{q}</span>
            </li>
          ))}
        </ul>
        <div className="pt-5 sm:pt-6 border-t border-norte-green/15 text-center">
          <p className="font-medium text-norte-green text-base italic leading-relaxed">
            Tu semana tiene demasiado ruido. Por eso creamos NORTE.
          </p>
        </div>
      </div>
    </section>
  );
}
