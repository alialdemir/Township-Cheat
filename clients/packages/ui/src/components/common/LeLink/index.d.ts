// Type declarations for LeLink - resolved by TypeScript before platform-specific files
declare module './LeLink' {
  export interface LeLinkProps {
    href: string
    children: React.ReactNode
    className?: string
    onPress?: () => void
  }
  export const LeLink: React.FC<LeLinkProps>
}
