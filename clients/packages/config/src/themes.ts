import { defaultConfig } from '@tamagui/config/v6'

const status = {
  success: '#006A38',
  'on-success': '#FFFFFF',
  warning: '#904D00',
  'on-warning': '#FFFFFF',
  info: '#0369A1',
  'on-info': '#FFFFFF',
}

const lightRoles = {
  ...status,
  primary: '#006A38',
  'on-primary': '#FFFFFF',
  'primary-container': '#008648',
  'on-primary-container': '#F6FFF4',
  secondary: '#904D00',
  'on-secondary': '#FFFFFF',
  'secondary-container': '#FE932C',
  'on-secondary-container': '#663500',
  tertiary: '#BA0035',
  'on-tertiary': '#FFFFFF',
  'tertiary-container': '#E21E49',
  'on-tertiary-container': '#FFFBFF',
  error: '#BA1A1A',
  'on-error': '#FFFFFF',
  'error-container': '#FFDAD6',
  'on-error-container': '#93000A',
  background: '#FFFFFF',
  'on-background': '#171D18',
  surface: '#FFFFFF',
  'surface-dim': '#D6DCD3',
  'surface-bright': '#FFFFFF',
  'surface-container-lowest': '#FFFFFF',
  'surface-container-low': '#EFF5ED',
  'surface-container': '#EAF0E7',
  'surface-container-high': '#E4EAE1',
  'surface-container-highest': '#DEE4DC',
  'on-surface': '#171D18',
  'surface-variant': '#D9E6D8',
  'on-surface-variant': '#3E4A40',
  outline: '#6E7A6F',
  'outline-variant': '#BDCABD',
  'inverse-surface': '#2C322C',
  'inverse-on-surface': '#EDF2EA',
  'inverse-primary': '#70DC93',
  color: '#171D18',
  borderColor: '#BDCABD',
}

const darkRoles: typeof lightRoles = {
  ...status,
  primary: '#70DC93',
  'on-primary': '#00391B',
  'primary-container': '#35A462',
  'on-primary-container': '#000B03',
  secondary: '#FFB77D',
  'on-secondary': '#4D2600',
  'secondary-container': '#D97707',
  'on-secondary-container': '#3C1C00',
  tertiary: '#FFB3B6',
  'on-tertiary': '#68001A',
  'tertiary-container': '#FF5168',
  'on-tertiary-container': '#1A0003',
  error: '#FFB4AB',
  'on-error': '#690005',
  'error-container': '#93000A',
  'on-error-container': '#FFDAD6',
  background: '#0F1510',
  'on-background': '#DEE4DC',
  surface: '#0F1510',
  'surface-dim': '#0F1510',
  'surface-bright': '#353B35',
  'surface-container-lowest': '#0A100B',
  'surface-container-low': '#171D18',
  'surface-container': '#1B211C',
  'surface-container-high': '#252B26',
  'surface-container-highest': '#303631',
  'on-surface': '#DEE4DC',
  'surface-variant': '#3E4A40',
  'on-surface-variant': '#BDCABD',
  outline: '#889488',
  'outline-variant': '#3E4A40',
  'inverse-surface': '#DEE4DC',
  'inverse-on-surface': '#2C322C',
  'inverse-primary': '#006D39',
  color: '#DEE4DC',
  borderColor: '#3E4A40',
}

export const BRAND = {
  primary: lightRoles.primary,
  primaryDeep: '#006D39',
  primaryLight: lightRoles['inverse-primary'],
  secondary: lightRoles['surface-container-low'],
  secondaryDark: lightRoles['surface-container'],
  yellow: '#F5A623',
  orange: lightRoles['secondary-container'],
  green: lightRoles.success,
  red: lightRoles.tertiary,
  background: lightRoles.background,
  surface: lightRoles.surface,
  surfaceBand: lightRoles['surface-container-low'],
  surfaceHero: lightRoles['surface-container'],
  text: lightRoles['on-surface'],
  textMuted: lightRoles['on-surface-variant'],
  border: lightRoles['outline-variant'],
}

const scale = (colors: string[]) =>
  Object.fromEntries(colors.map((color, i) => [`accent${i + 1}`, color]))

const accentLight = scale([
  '#F6FFF4',
  '#EAF7EC',
  '#D5EFDA',
  '#B8E5C2',
  '#93D8A6',
  '#70DC93',
  '#008648',
  '#006A38',
  '#005C30',
  '#004F29',
  '#00391B',
  '#171D18',
])
const accentDark = scale([
  '#0A100B',
  '#0F1F14',
  '#00391B',
  '#00522A',
  '#006D39',
  '#008648',
  '#35A462',
  '#70DC93',
  '#8BE6A7',
  '#A8EFBC',
  '#CCF7D7',
  '#F6FFF4',
])

const base = defaultConfig.themes as any

export const themes = Object.fromEntries(
  Object.entries(base).map(([name, theme]: [string, any]) => {
    const isDark = name.startsWith('dark')
    const isMain = ['light', 'dark', 'light_accent', 'dark_accent'].includes(name)
    return [
      name,
      {
        ...theme,
        ...(isDark ? darkRoles : lightRoles),
        ...(isMain ? (isDark ? accentDark : accentLight) : {}),
      },
    ]
  })
) as any

export type Themes = typeof themes
