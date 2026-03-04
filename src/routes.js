const { Router } = require('express')
const { API_CHECK, CreateUser, ListUsers, FindByID, DeleteUser, UpdateUser } = require('./controllers/users')
const verifyToken = require('./Middlewares/AuthMiddleware')

const routes = Router()

//Rota GET para conferir se a API está no ar
routes.get('/health' , API_CHECK)

//Rota POST para criar um usuário
routes.post('/users', verifyToken, CreateUser)

//Rota GET para encontrar um usuário específico através do ID
routes.get('/users/:id', FindByID)

//Rota GET para listar os usuários existentes
routes.get('/listUsers', ListUsers)

//Cria uma rota PUT para atualizar as informações de um usuário
routes.put('/users/:id', verifyToken, UpdateUser)

//Cria uma rota DELETE para excluir um usuário
routes.delete('/users/:id', verifyToken, DeleteUser)

module.exports = routes