/**
 * Imagen con estilo editorial: bordes suaves, responsive, opcional lazy.
 * Rutas desde /public: ej. src="/images/nombre.png"
 */
export function ProductImage({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[3/4]',
  objectFit = 'object-cover',
  loading = 'lazy',
  priority = false,
}) {
  return (
    <div
      className={`overflow-hidden rounded-md border border-norte-green/10 bg-norte-beige/30 ${aspectRatio} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : loading}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={`w-full h-full ${objectFit}`}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
      />
    </div>
  );
}
