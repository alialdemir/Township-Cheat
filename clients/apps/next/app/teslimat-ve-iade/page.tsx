import { LegalPage } from 'app/features/legal/legal-page'
import { DELIVERY_REFUND_SECTIONS } from 'app/features/legal/legal-content'

export default function Page() {
  return (
    <LegalPage
      title="Teslimat ve İade Şartları"
      updatedAt="23.12.2026"
      intro="Dijital ürün teslimatı ve iade süreçlerine ilişkin bilgilendirme."
      sections={DELIVERY_REFUND_SECTIONS}
    />
  )
}
