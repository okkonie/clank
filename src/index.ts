import readline from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import OpenAI from 'openai'

type Provider = {
  url: string
  key?: string
  client: OpenAI
}

const providers: Provider[] = []

const reader = readline.createInterface({
  input: stdin,
  output: stdout,
})

async function connect(): Promise<void> {
  const url = (await reader.question('URL: ')).trim()
  const key = (await reader.question('API KEY: ')).trim()

  const provider: Provider = {
    url: url,
    key: key,
    client: new OpenAI({ baseURL: url, apiKey: key || 'no_key' }),
  }
  providers.push(provider)
  return
}

async function main() {
  try {
    if (!providers.length) {
      console.log(
        `
welcome!
usage:
!connect
!q, !quit
`,
      )
      await connect()
    }
    while (true) {
      const input = (await reader.question('> ')).trim()
      switch (input) {
        case '!quit':
        case '!q':
          return
        case '!connect':
          await connect()
          break
        default:
          console.log('\n' + input + '\n')
          break
      }
    }
  } catch (e) {
    console.error(e)
  } finally {
    reader.close()
  }
}

main()
