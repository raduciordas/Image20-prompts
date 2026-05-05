import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../dist')
const port = Number(process.env.PORT || 4173)

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
}

const server = createServer(async (req, res) => {
  try {
    const reqPath = req.url === '/' ? '/index.html' : req.url
    const cleanPath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '')
    let filePath = path.join(root, cleanPath)

    try {
      await readFile(filePath)
    } catch {
      filePath = path.join(root, 'index.html')
    }

    const content = await readFile(filePath)
    const ext = path.extname(filePath).toLowerCase()
    res.setHeader('Content-Type', mime[ext] || 'application/octet-stream')
    res.end(content)
  } catch {
    res.statusCode = 500
    res.end('Server error')
  }
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Static preview running at http://127.0.0.1:${port}`)
})
