export default function ComoFunciona() {
  const steps = [
    { num: '01', title: 'Definí tus prioridades' },
    { num: '02', title: 'Organizá con claridad' },
    { num: '03', title: 'Avanzá en lo importante' },
  ];

  return (
    <section id="como-funciona" className="px-5 sm:px-6 py-16 sm:py-20 md:py-28 bg-norte-beige">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green text-center mb-10 sm:mb-14">
          Cómo funciona
        </h2>
        <div className="space-y-8 sm:space-y-12 md:space-y-16">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <span className="font-serif text-xl sm:text-2xl md:text-3xl text-norte-gold/80 font-semibold" aria-hidden="true">
                {step.num}
              </span>
              <h3 className="font-medium text-norte-green text-base sm:text-lg md:text-xl flex-1 leading-snug m-0">
                {step.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
