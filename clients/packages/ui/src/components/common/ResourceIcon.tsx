import { Banknote, Coins, Gift, Sparkles, Star, Users } from '@tamagui/lucide-icons'

const iconByName: Record<string, any> = {
  Coins,
  Banknote,
  Users,
  Star,
  Sparkles,
  Gift,
  coins: Coins,
  banknote: Banknote,
  users: Users,
  star: Star,
  sparkles: Sparkles,
  gift: Gift,
}

const iconImageByName: Record<string, string> = {
  Coins: '/icons/coin.webp',
  Banknote: '/icons/Cash.webp',
  Cash: '/icons/Cash.webp',
  Coin2: '/icons/coin.webp',
  gold: '/icons/coin.webp',
  tcash: '/icons/Cash.webp',
}

export const ResourceIcon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const src = iconImageByName[name]
  if (src) {
    return (
      <img
        src={src}
        alt=""
        style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
      />
    )
  }

  const Icon = iconByName[name] ?? Coins

  return <Icon size={size} color="$accent10" />
}
