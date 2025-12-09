import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema({
    nome: { type: String, required: true},
    email: { type: String, required: true},
    senha: { type: String, required: true},
})

export default mongoose.model('area21', UsuarioSchema)