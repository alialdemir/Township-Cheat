import { useEffect, useRef } from 'react'
import { View, Animated, Easing, StyleSheet } from 'react-native'

const darkBg = '#0f0f0f'
const lightBg = '#fffbeb'

const BAR_CONFIGS = [
  { color: '#d97706', duration: 900, delay: 0 },
  { color: '#f59e0b', duration: 1000, delay: 100 },
  { color: '#fbbf24', duration: 1100, delay: 200 },
  { color: '#f59e0b', duration: 1000, delay: 300 },
  { color: '#d97706', duration: 900, delay: 400 },
]

const sizeMap = {
  sm: { barH: 36, barW: 6, gap: 5 },
  md: { barH: 48, barW: 8, gap: 6 },
  lg: { barH: 64, barW: 10, gap: 8 },
}
const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

const BASE_NOTES = [
  { char: '♪', side: 'left' as const },
  { char: '♫', side: 'right' as const },
  { char: '♩', side: 'left' as const },
  { char: '♪', side: 'right' as const },
  { char: '♫', side: 'left' as const },
  { char: '♩', side: 'right' as const },
]

const NOTES = Array.from({ length: 8 }).map((_, i) => {
  const base = BASE_NOTES[i % BASE_NOTES.length]!
  return {
    ...base,
    offset: random(30, 140), // sağa sola yayılma
    delayMs: random(0, 5000), // animasyon gecikmesi
  }
})

function AnimatedBar({
  height,
  width,
  color,
  duration,
  delay,
}: {
  height: number
  width: number
  color: string
  duration: number
  delay: number
}) {
  const scale = useRef(new Animated.Value(0.3)).current

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1,
          duration: duration / 2,
          delay,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.3,
          duration: duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    )

    loop.start()
    return () => loop.stop()
  }, [])

  return (
    <Animated.View
      style={{
        width,
        height,
        marginHorizontal: 2,
        borderRadius: width / 2,
        backgroundColor: color,
        transform: [{ scaleY: scale }],
      }}
    />
  )
}

function FloatingNote({
  char,
  side,
  offset,
  delayMs,
  dark,
}: {
  char: string
  side: 'left' | 'right'
  offset: number
  delayMs: number
  dark: boolean
}) {
  const translateY = useRef(new Animated.Value(0)).current
  const opacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const run = () => {
      translateY.setValue(0)
      opacity.setValue(0)

      Animated.sequence([
        Animated.delay(delayMs),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0.9,
            duration: 300,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: -60,
            duration: 2400,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) run()
      })
    }
    run()
  }, [])

  const dir = side === 'left' ? -offset : offset

  return (
    <Animated.Text
      style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        fontSize: 18,
        color: dark ? '#fbbf24' : '#d97706',
        opacity,
        transform: [{ translateX: dir }, { translateY }],
      }}
    >
      {char}
    </Animated.Text>
  )
}

export interface LeLoaderProps {
  size?: 'sm' | 'md' | 'lg'
  dark?: boolean
}

export const LeLoader = ({ size = 'lg', dark = true }: LeLoaderProps) => {
  const s = sizeMap[size]

  return (
    <View style={[styles.container]}>
      <View style={{ position: 'relative', height: s.barH + 44, justifyContent: 'flex-end' }}>
        {NOTES.map((note, i) => (
          <FloatingNote
            key={i}
            char={note.char}
            side={note.side}
            offset={s.barH / 2 + note.offset}
            delayMs={note.delayMs}
            dark={dark}
          />
        ))}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-end',
            height: s.barH,
          }}
        >
          {BAR_CONFIGS.map((cfg, i) => (
            <AnimatedBar
              key={i}
              height={s.barH}
              width={s.barW}
              color={cfg.color}
              duration={cfg.duration}
              delay={cfg.delay}
            />
          ))}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
