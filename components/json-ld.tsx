// Dane strukturalne (schema.org) w <script type="application/ld+json">.
// "<" zamieniamy na \u003c, żeby tekst w danych nie mógł zamknąć znacznika.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
