import { stdin as input, stdout as output } from 'node:process'
import { createInterface } from 'node:readline/promises'
import { createFeature } from './create_feature.ts'

const terminal = createInterface({ input, output })

const commands = {
  feature: createFeature
} as const

type Command = keyof typeof commands

const commandNames = Object.keys(commands) as Command[]

async function selectCommand(): Promise<Command | undefined> {
  console.log('\n¿Qué script quieres ejecutar?')

  commandNames.forEach((name, index) => {
    console.log(`${index + 1}. ${name}`)
  })

  const option = (await terminal.question('Selecciona una opción: ')).trim()
  const selectedIndex = Number(option) - 1

  return commandNames[selectedIndex]
}

try {
  const selectedCommand = process.argv[2] as Command | undefined
  const command = selectedCommand ?? await selectCommand()
  const executeCommand = command ? commands[command] : undefined

  if (!command || !executeCommand) {
    console.error('Opción no válida.')
    process.exitCode = 1
  } else {
    const featureName = (
      await terminal.question(`Nombre de la ${command}: `)
    ).trim()

    await executeCommand(featureName)
  }
} finally {
  terminal.close()
}