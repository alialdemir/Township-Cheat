import { defaultConfig } from '@tamagui/config/v6'
import { createTamagui } from 'tamagui'
import { fonts } from './fonts'
import { themes } from './themes'

export const config = createTamagui({ ...defaultConfig, themes, fonts })
export default config

type Conf = typeof config
declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
