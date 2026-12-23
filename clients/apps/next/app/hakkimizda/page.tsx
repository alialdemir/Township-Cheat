import { LegalPage } from 'app/features/legal/legal-page'
import { ABOUT_SECTIONS, COMPANY } from 'app/features/legal/legal-content'

export default function Page() {
  return (
    <LegalPage
      title="Hakkımızda"
      updatedAt="23.12.2026"
      intro={`${COMPANY.name}, dijital oyun içi kaynakların güvenli ve hızlı şekilde teslim edilmesini amaçlayan bir çevrim içi platformdur.`}
      sections={ABOUT_SECTIONS}
    />
  )
}
