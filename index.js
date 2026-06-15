const express = require('express')
const path = require('path')
const Database = require('better-sqlite3')

const app = express()
const db = new Database('urls.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS urls (
    code TEXT PRIMARY KEY,
    url TEXT NOT NULL,
    clicks INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api', require('./routes/shorten'))
app.use('/', require('./routes/redirect'))

app.get('/', (req, res) => {
  res.render('index', { shortUrl: null, error: null })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`URL Shortener running on http://localhost:${PORT}`))
