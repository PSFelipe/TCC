import express from 'express'
import mongoose from 'mongoose'
import Usuario from './Models/Usuario.js'
// const cors = require('cors')
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())



// Conexão com MongoDB
mongoose 
    .connect("mongodb://localhost:27017/area21")
    .then(() => console.log('MongoDB conectado!'))
    .catch(err => console.error("Erro ao conectar:", err))

// Rotas 

app.post('/area21', async (req, res) => {
    try {
        const {nome, email, senha } = req.body
        console.log("chegouuuuuuu")

        if ( !nome || !email || !senha ){
            return res.status(400).json({erro: 'Preencha todos os campos'})
        }

        const novoUsuario = new Usuario({nome, email, senha})
        await novoUsuario.save()

        res.status(200).json({
            sucess:"foi"
        })

    } catch (e) {
        res.status(500).json({erro: error.message})
    }
})


app.get('/area21/:email', async ( req, res ) => {
    console.log("veio veio")
    const email = req.params.email
    const usuario = await Usuario.findOne({email})
    if(!usuario){
        return res.status(404).json({erro:"não existe irmão, simples"})
    }
    res.json(usuario)
})


app.listen(3000, () => console.log('Servidor ligado!'))