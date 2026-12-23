import { LegalPage } from 'app/features/legal/legal-page'
import { DISTANCE_SALES_SECTIONS } from 'app/features/legal/legal-content'

export default function Page() {
  return (
    <LegalPage
      title="Mesafeli Satış Sözleşmesi"
      updatedAt="23.12.2026"
      intro="Bu sözleşme, web sitesi üzerinden gerçekleştirilen dijital ürün satışlarına ilişkin tarafların hak ve yükümlülüklerini belirler."
      sections={DISTANCE_SALES_SECTIONS}
    />
  )
}
