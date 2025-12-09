import { Route, Routes} from "react-router-dom"
import Login from "../Pages/Login"
import Cadastro from "../Pages/Registro"
import Home from "../Pages/Home"


export default function RouterApp() {
    return(
        <Routes>
            <Route path="/" element={<Login/>} />
            <Route path="/cadastro" element={<Cadastro/>} />
            <Route path="/home" element={<Home/>} />

        </Routes>
    )
}