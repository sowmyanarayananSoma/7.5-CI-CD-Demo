const express = require('express')
const app = express()

app.use(express.json())

const menuItems = [
  { id: 1, name: 'Espresso' },
  { id: 2, name: 'Cappuccino'},
  { id: 3, name: 'Latte'},
  { id: 4, name: 'Cold Brew' },
  { id: 5, name: 'Matcha Latte' },
]

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Code Bean Café API ☕' })
})

app.get('/menu', (req, res) => {
  res.json(menuItems)
})

app.get('/menu/:id', (req, res) => {
  const item = menuItems.find(i => i.id === parseInt(req.params.id))
  if (!item) return res.status(404).json({ error: 'Item not found' })
  res.json(item)
})

module.exports = app
