import 'dotenv/config'
import express from 'express'
import db from './db/db'

const app = express()
const PORT = process.env.PORT || 4000

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

export { db }
