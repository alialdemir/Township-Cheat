import { Text } from 'tamagui'

interface LeTextProps {
  label: string | undefined
}

export const LeText = ({ label }: LeTextProps) => {
  if (!label) return null

  return (
    <Text
      fontSize={11}
      fontWeight="700"
      color="$color"
      textTransform="uppercase"
      letterSpacing={0.8}
      mb="$2"
    >
      {label}
    </Text>
  )
}
