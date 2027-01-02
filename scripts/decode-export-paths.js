const fs = require('fs')
const path = require('path')

const OUT_DIR = path.join(process.cwd(), 'out')

function decodeName(name) {
  if (!/%[0-9A-Fa-f]{2}/.test(name)) return name
  try {
    return decodeURIComponent(name)
  } catch {
    return name
  }
}

function decodeTree(dir) {
  if (!fs.existsSync(dir)) return

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const currentPath = path.join(dir, entry.name)
    if (entry.isDirectory()) decodeTree(currentPath)

    const decodedName = decodeName(entry.name)
    if (decodedName === entry.name) continue

    const decodedPath = path.join(dir, decodedName)
    fs.renameSync(currentPath, decodedPath)
  }
}

decodeTree(OUT_DIR)
