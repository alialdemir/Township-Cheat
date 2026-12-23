import { LegalPage } from 'app/features/legal/legal-page'
import { COOKIE_POLICY_SECTIONS } from 'app/features/legal/legal-content'

export default function Page() {
  return (
    <LegalPage
      title="Çerez Politikası"
      updatedAt="23.12.2026"
      intro="Web sitemizde kullanılan çerezlere ve tercih yönetimine ilişkin bilgilendirme."
      sections={COOKIE_POLICY_SECTIONS}
    />
  )
}
