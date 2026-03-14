import { ProductImage } from '../ProductImage';

const PRODUCT_IMAGES = [
  {
    src: '/images/norte-open-spread.png',
    alt: 'Interior del planner NORTE - doble página semanal',
    aspectRatio: 'aspect-[4/3]',
  },
  {
    src: '/images/norte-packaging.png',
    alt: 'NORTE - empaque y presentación',
    aspectRatio: 'aspect-[4/3]',
  },
  {
    src: '/images/norte-cover-beige-gold.png',
    alt: 'Tapa del planner NORTE - beige con logo dorado',
    aspectRatio: 'aspect-[3/4]',
  },
];

const FEATURES = [
  { label: 'Tapa dura', value: 'Cuero sintético' },
  { label: 'Detalle', value: 'Logo dorado hot stamping' },
  { label: 'Papel', value: 'Ahuesado 90 g' },
  { label: 'Cierre', value: 'Elástico' },
  { label: 'Organización', value: 'Cinta separadora' },
];

export default function Producto() {
  return (
    <section id="producto" className="px-5 sm:px-6 py-16 sm:py-20 md:py-28 bg-norte-cream">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-norte-green text-center mb-10 sm:mb-14">
          Detalles del producto
        </h2>

        {/* Galería editorial: 2-3 imágenes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 mb-12 sm:mb-16 md:mb-20">
          {PRODUCT_IMAGES.map((img, i) => (
            <ProductImage
              key={i}
              src={img.src}
              alt={img.alt}
              aspectRatio={img.aspectRatio}
              objectFit="object-cover"
              className="w-full max-w-[320px] sm:max-w-none mx-auto sm:mx-0"
            />
          ))}
        </div>

        {/* Especificaciones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {FEATURES.map((item, i) => (
            <div
              key={i}
              className="border border-norte-green/10 bg-norte-beige/50 rounded-md p-5 sm:p-6 text-center"
            >
              <p className="text-xs uppercase tracking-wider text-norte-gold mb-1.5 sm:mb-2">
                {item.label}
              </p>
              <p className="font-medium text-norte-green text-base">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
