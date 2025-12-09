import {FaUser, FaLock} from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css"   
import { useNavigate } from "react-router-dom";
import axios from "axios";
 

const Login = () => {
    const [email, setemail] = useState("");
    const [senha, setsenha] = useState("");
    const navigate =useNavigate();

    async function handleSubmit(event) {
      event.preventDefault();
      try {
        const usuario = await axios.get(`http://localhost:3000/area21/${email}` )
        console.log(usuario.data.senha)
        if (senha === usuario.data.senha){
          navigate("/home")
        }
      }
      catch(e) {
        console.log(e.message)

      }

      alert("Enviando os dados:" + email + " - " + senha)
    };
    

  return (
    <div className="container">
        <form onSubmit={handleSubmit}> 
            <h1>Acesse o sistema</h1>
          <div className="input-field">
            <input type="email"
             placeholder="email" 
            onChange={(e) => setemail(e.target.value)} 
            />
            <FaUser className="icon" />
          </div>
          <div className="input-field">
            <input type="senha" 
             placeholder="senha" 
            onChange={(e) => setsenha(e.target.value)} 
            />
            <FaLock className="icon" />
          </div>

            <div className="recall-forget">
                <label>
                    Lembre de mim
                </label>
                <input type="checkbox" />
                <a href="#">Esqueceu da senha irmao?</a>
            </div>
          
          <button>Entrar</button>

          <div className="signup-link">
            <p>
             Não tem uma conta? <Link to="/cadastro">Registrar</Link>
            </p>
          </div>
        </form>
      
  </div>    
  );
};

export default Login;
