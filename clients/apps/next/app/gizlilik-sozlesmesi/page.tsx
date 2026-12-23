import { LegalPage } from 'app/features/legal/legal-page'
import { PRIVACY_SECTIONS } from 'app/features/legal/legal-content'

export default function Page() {
  return (
    <LegalPage
      title="Gizlilik Sözleşmesi"
      updatedAt="23.12.2026"
      intro="Kişisel verilerinizin işlenmesine ilişkin esaslar aşağıda açıklanmıştır."
      sections={PRIVACY_SECTIONS}
    />
  )
}
