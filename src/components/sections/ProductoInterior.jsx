import { ProductImage } from '../ProductImage';

export default function ProductoInterior() {
  return (
    <section className="px-5 sm:px-6 py-12 sm:py-16 md:py-20 bg-norte-beige" aria-label="Interior del planner">
      <div className="max-w-4xl mx-auto">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-norte-green/50 font-medium text-center mb-6 sm:mb-8">
          Por dentro
        </p>
        <ProductImage
          src="/images/norte-open-spread.png"
          alt="Interior del planner NORTE - doble página semanal del Sistema de Enfoque"
          aspectRatio="aspect-[4/3]"
          objectFit="object-cover"
          className="w-full max-w-[320px] sm:max-w-[400px] md:max-w-[520px] mx-auto"
        />
      </div>
    </section>
  );
}
