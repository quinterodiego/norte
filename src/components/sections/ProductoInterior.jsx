import { ProductImage } from '../ProductImage';

export default function ProductoInterior() {
  return (
    <section
      className="px-5 sm:px-6 py-16 sm:py-20 md:py-24 bg-norte-beige"
      aria-label="Interior del planner NORTE"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green mb-4 sm:mb-5">
          Claridad en cada semana
        </h2>
        <p className="text-norte-green/70 text-base md:text-lg leading-relaxed max-w-[32ch] mx-auto mb-12 sm:mb-14 md:mb-16">
          Una estructura simple para definir tus prioridades, organizar tu semana y enfocarte en lo importante.
        </p>
        <div className="rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(45,74,62,0.06)] w-full max-w-[320px] sm:max-w-[400px] md:max-w-[480px] mx-auto">
          <ProductImage
            src="/images/norte-open-spread.png"
            alt="Interior del planner NORTE - doble página semanal del Sistema de Enfoque"
            aspectRatio="aspect-[4/3]"
            objectFit="object-cover"
            className="rounded-xl w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
