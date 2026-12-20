#!/usr/bin/env node
'use strict'
const { execFileSync } = require('node:child_process')
const path = require('node:path')
const process = require('node:process')

function cleanNodeOptions(options = '') {
  return options
    .replace(/(?:^|\s)--(?:require|-r)\s+\S*\.pnp\.cjs(?=\s|$)/g, '')
    .replace(/(?:^|\s)--(?:experimental-loader|loader|import)\s+\S*\.pnp\.loader\.mjs(?=\s|$)/g, '')
    .trim()
}

function main() {
  const args = [
    path.resolve(__dirname, '..', 'dist', 'index.mjs'),
    ...Array.from(process.argv).slice(2),
  ]
  const env = { ...process.env }
  const nodeOptions = cleanNodeOptions(env.NODE_OPTIONS)
  if (nodeOptions)
    env.NODE_OPTIONS = nodeOptions
  else
    delete env.NODE_OPTIONS

  execFileSync(String(require('electron')), args, { stdio: 'inherit', env })
}

if (require.main === module)
  main()

module.exports = { cleanNodeOptions }
