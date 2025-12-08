import express from 'express'
import mongoose from 'mongoose'

dotenv.config()
const app = express()

// Conexão com MongoDB
mongoose 
    .connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB conectado!'))
    .catch(err => console.error("Erro ao conectar:", err))

// Rotas 

app.post('/area21', async (req, res) => {
    try {
        const {nome, email, senha } = req.body

        if ( !nome || !email || !senha ){
            return res.status(400).json({erro: 'Preencha todos os campos'})
        }

        const novoUsuario = new usuario({nome, email, senha})
        await novoUsuario.save()
    
    } catch (e) {
        res.status(500).json({erro: error.message})
    }
})

// Rota para lista todos os pokemons

app.get('/area21', async ( req, res ) => {
    const s = await usuario.find()
    res.json(usuario)
})


app.listen(PORT, () => console.log('Servidor ligado!'))