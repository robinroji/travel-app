

const express = require('express')
const userController = require('../Controller/user.js')

const app = express.Router()

app.get('/',userController.base)
app.post('/register',userController.register)
app.post('/login',userController.login)

module.exports = app
