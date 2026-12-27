'use client'

import * as Core from '../core'
import { SaticiVeriSorumlusuSaticiVeriSorumlusu } from './satici-veri-sorumlusu-satici-veri-sorumlusu'
import { SaticiVeriSorumlusuHakkimizda } from './satici-veri-sorumlusu-about'
import { SaticiVeriSorumlusuMesafeliSatis } from './satici-veri-sorumlusu-mesafeli-satis'
import { SaticiVeriSorumlusuOnBilgilendirme } from './satici-veri-sorumlusu-on-bilgilendirme'
import { SaticiVeriSorumlusuGizlilik } from './satici-veri-sorumlusu-privacy'
import { SaticiVeriSorumlusuTeslimatIade } from './satici-veri-sorumlusu-teslimat-iade'
import { SaticiVeriSorumlusuCerezPolitikasi } from './satici-veri-sorumlusu-cerez-policy'
import { SaticiVeriSorumlusuCerezAyarlari } from './satici-veri-sorumlusu-cerez-ayarlari'
import { SaticiVeriSorumlusuPart9 } from './satici-veri-sorumlusu-part-9'
import { SaticiVeriSorumlusuPart10 } from './satici-veri-sorumlusu-part-10'

export function SaticiVeriSorumlusu() {
  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
      <SaticiVeriSorumlusuSaticiVeriSorumlusu />
      <Core.View className="lg:col-span-8 flex flex-col gap-[24px] shrink min-w-0">
        <SaticiVeriSorumlusuHakkimizda />
        <SaticiVeriSorumlusuMesafeliSatis />
        <SaticiVeriSorumlusuOnBilgilendirme />
        <SaticiVeriSorumlusuGizlilik />
        <SaticiVeriSorumlusuTeslimatIade />
        <SaticiVeriSorumlusuCerezPolitikasi />
        <Core.View
          className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]"
          id="cerez-ayarlari"
        >
          <SaticiVeriSorumlusuCerezAyarlari />
          <SaticiVeriSorumlusuPart9 />
          <SaticiVeriSorumlusuPart10 />
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
