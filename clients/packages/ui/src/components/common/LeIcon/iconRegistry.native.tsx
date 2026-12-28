type IconMap = {
  [key: string]: any
}
const iconMap: IconMap = {
  // 'arrow-down': require('../../../assets/icons/arrow-down.svg').default,
}

export class IconRegistry {
  static get(path: string) {
    return iconMap[path]
  }
}

export default IconRegistry
