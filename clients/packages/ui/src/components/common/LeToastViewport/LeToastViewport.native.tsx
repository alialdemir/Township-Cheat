import { Toast } from '@tamagui/toast'

export const LeToastViewport = () => (
  <Toast.Viewport
    top={60}
    left={0}
    right={0}
    mx="auto"
    width="90%"
    zIndex={999999}
  />
)
