import { Router, Router, Routes} from "react-router-dom"
import Login from "../Pages/Login"
import Cadastro from "../Pages/Registro"


export default function RouterApp() {
    return(
        <Routes>
            <Route path="/" element={<Login/>} />
            <Route path="/cadastro" element={<Cadastro/>} />

        </Routes>
    )
}