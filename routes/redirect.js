const express = require('express')
const router = express.Router()
const Database = require('better-sqlite3')

const db = new Database('urls.db')

router.get('/:code', (req, res) => {
  const row = db.prepare('SELECT * FROM urls WHERE code = ?').get(req.params.code)
  if (!row) return res.status(404).send('URL not found')
  db.prepare('UPDATE urls SET clicks = clicks + 1 WHERE code = ?').run(req.params.code)
  res.redirect(301, row.url)
})

module.exports = router
