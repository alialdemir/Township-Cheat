'use client'
import { Text, View } from '@tamagui/tailwind'

export function Card() {
  return (
    <View className="flex flex-row items-center gap-3 p-4 rounded-lg bg-slate-100 dark:bg-slate-800">
      <View className="w-10 h-10 rounded-full bg-blue-500" />
      <Text className="text-base font-semibold text-slate-900 dark:text-slate-100">
        Tamagui Tailwind
      </Text>
    </View>
  )
}
export function Screen({ title }: { title: string }) {
  return (
    <View className="flex flex-col items-center justify-center gap-3 p-4">
      <Card />
      <Text className="text-lg text-slate-900">{title}</Text>
    </View>
  )
}
