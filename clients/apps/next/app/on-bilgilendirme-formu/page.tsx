import { LegalPage } from 'app/features/legal/legal-page'
import { PRE_INFO_SECTIONS } from 'app/features/legal/legal-content'

export default function Page() {
  return (
    <LegalPage
      title="Ön Bilgilendirme Formu"
      updatedAt="23.12.2026"
      intro="Sipariş ve ödeme adımlarından önce alıcıyı bilgilendirmek amacıyla hazırlanmış ön bilgilendirme metnidir."
      sections={PRE_INFO_SECTIONS}
    />
  )
}
