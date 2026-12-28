'use client'

import * as Core from '../../core'
import { TrenHatlari3AdalarGemiFilosu } from './tren-hatlari-3-adalar-gemi-filosu'
import { TrenHatlari3HelikopterSiparisleri } from './tren-hatlari-3-helikopter-siparisleri'
import { TrenHatlari3KargoUcagi } from './tren-hatlari-3-kargo-ucagi'
import { TrenHatlari3TrenHatlari3 } from './tren-hatlari-3-tren-hatlari-3'

export function TrenHatlari3() {
  return (
    <Core.View className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
      <TrenHatlari3TrenHatlari3 />
      <TrenHatlari3KargoUcagi />
      <TrenHatlari3AdalarGemiFilosu />
      <TrenHatlari3HelikopterSiparisleri />
    </Core.View>
  )
}
