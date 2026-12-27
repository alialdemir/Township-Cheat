'use client'

import * as Core from '../core'
import { SeninUserIdSeninUserId } from './senin-user-id-senin-user-id'
import { SeninUserIdArkadasininUserId } from './senin-user-id-arkadasinin-user-id'

export function SeninUserId() {
  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] items-start">
      <SeninUserIdSeninUserId />
      <SeninUserIdArkadasininUserId />
    </Core.View>
  )
}
