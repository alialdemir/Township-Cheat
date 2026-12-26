import { redirect } from 'next/navigation'

export default function Page() {
  // Auth gate will be wired later; landing is the guest entry point.
  redirect('/tanitim')
}
