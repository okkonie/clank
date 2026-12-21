#!/usr/bin/env node

const args = process.argv.slice(2)

const command = args[0]

switch (command) {
  case 'init':
    console.log('Initializing project...')
    break

  case 'build':
    console.log('Building project...')
    break

  default:
    console.log('Usage: clank <init|build>')
}
