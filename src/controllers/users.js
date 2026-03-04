const users = []


function API_CHECK(req, res) {
    return res.status(200).json("API is on...relax")
}


function ListUsers(req,res) {
    return res.status(200).json(users)
}


function CreateUser(req, res) {
     const {name, age, city} = req.body

    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name,
         age,
        city}

    users.push(newUser)
    return res.status(201).json(newUser)

}


function FindByID(req, res) {

    const currentUser = users.find(
        (user) => user.id === parseInt(req.params.id)
    )

    if(!currentUser)
        return res.status(404).json("O usuário que você procura não foi encontrado.")
    else
        return res.status(200).json(currentUser)

}


function UpdateUser(req,res) {

    const {name, age, city} = req.body

    const index = users.findIndex(
        (user) => user.id === parseInt(req.params.id)
    )

    if(index === -1) {
        res.status(404).json("O usuário que você deseja atualizar não foi encontrado.")
    }
    else {
        const updatedUser = {
            id: users[index].id,
            name: name,
            age: age,
            city: city
        }
        users[index] = updatedUser
        res.status(200).json("Usuário atualizado com sucesso.")
    }
}


function DeleteUser(req, res) {

    const index = users.findIndex(
        (user) => user.id === parseInt(req.params.id)
    )

    if(index === -1)
        return res.status(404).json("O usuário que você deseja deletar não foi encontrado.")
    else {
        users.splice(index, 1)
        return res.status(200).json("Usuário deletado com sucesso.")
    }
}


module.exports = { CreateUser, API_CHECK, ListUsers, FindByID, DeleteUser, UpdateUser }