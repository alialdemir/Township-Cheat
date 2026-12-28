import { Toast } from '@tamagui/toast'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export const LeToastViewport = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return createPortal(
    <div
      style={{
        position: 'fixed',
        top: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 2147483647,
        width: 400,
        pointerEvents: 'none',
      }}
    >
      <div style={{ pointerEvents: 'all' }}>
        <Toast.Viewport />
      </div>
    </div>,
    document.body
  )
}
