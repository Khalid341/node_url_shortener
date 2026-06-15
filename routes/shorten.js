const express = require('express')
const router = express.Router()
const Database = require('better-sqlite3')
const { nanoid } = require('nanoid')

const db = new Database('urls.db')

router.post('/shorten', (req, res) => {
  const { url } = req.body
  if (!url) return res.status(400).json({ error: 'URL is required' })

  try {
    new URL(url)
  } catch {
    return res.status(400).json({ error: 'Invalid URL' })
  }

  const code = nanoid(8)
  db.prepare('INSERT INTO urls (code, url) VALUES (?, ?)').run(code, url)
  res.json({ short: code, shortUrl: `${req.protocol}://${req.get('host')}/${code}` })
})

router.get('/stats/:code', (req, res) => {
  const row = db.prepare('SELECT * FROM urls WHERE code = ?').get(req.params.code)
  if (!row) return res.status(404).json({ error: 'Not found' })
  res.json(row)
})

module.exports = router
