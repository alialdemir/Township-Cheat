// Kullanım: yarn feature album artist daily-reward
import { appendFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const names = process.argv.slice(2)
if (!names.length) {
  console.error('Kullanım: yarn feature <isim> [isim...]')
  process.exit(1)
}

function create(file, content) {
  const path = join(root, file)
  if (existsSync(path)) return false
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
  console.log('+', file)
  return true
}

for (const name of names) {
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
    console.error(`Geçersiz isim: ${name} (küçük harf ve tire kullan)`)
    process.exit(1)
  }
  const Screen = `${name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}Screen`
  const created = create(
    `packages/app/features/${name}/index.tsx`,
    `'use client'
import { Screen } from '@repo/ui'

export function ${Screen}() {
  return <Screen title="${name}" />
}
`
  )
  if (created) {
    appendFileSync(join(root, 'packages/app/index.tsx'), `export * from './features/${name}'\n`)
  }
  // landing ana sayfadır
  const route = name === 'landing' ? '' : `${name}/`
  const page = `import { ${Screen} } from '@repo/app'

export default function Page() {
  return <${Screen} />
}
`
  create(`apps/next/app/${route}page.tsx`, page)
  create(`apps/expo/app/${route}index.tsx`, page)
}
