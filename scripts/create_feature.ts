import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export async function createFeature(featureName: string) {
  const currentFile = fileURLToPath(import.meta.url)
  const projectRoot = path.dirname(path.dirname(currentFile))

  const featureDirectory = path.join(
    projectRoot,
    'src',
    'features',
    featureName
  )

  const componentFile = path.join(featureDirectory, 'index.tsx')

  const content = `const ${featureName}Main = () => {
  return <main>Hola mundo</main>
}

export default ${featureName}Main
`

  await mkdir(featureDirectory, { recursive: true })
  await writeFile(componentFile, content, 'utf8')

  console.log(`Feature creada: src/feature/${featureName}/index.tsx`)
}