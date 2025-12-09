import {FaUser, FaLock} from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
 

const Cadastros =   () => {
    const [nome, setnome] = useState("");
    const [email, setemail] = useState("");
    const [senha, setsenha] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(event) {
      event.preventDefault();

      const dados = {nome: nome, email: email, senha: senha}
      console.log(dados)
      try{
        await axios.post("http://localhost:3000/area21", dados ).then(() => {
          console.log("vish, deu certo em irmao")
          navigate("/")
       })
      }
      catch(e) {
        console.log("vish meu irmao, deu erro" )
      }

      alert("Enviando os dados:" + nome + "   " + email + "  -  " + senha)
    };
    

  return (
    <div className="container">
        <form onSubmit={handleSubmit}> 
            <h1>Acesse o sistema</h1>
          <div className="input-field">
            <input type="nome"
             placeholder="nome" 
            onChange={(e) => setnome(e.target.value)} 
            />
            <FaUser className="icon" />
          </div>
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
                    Lembre de mim por favor
                </label>
                <input type="checkbox" />
               
            </div>

          <button>
            Entrar
          </button>
            
        </form>
      
    </div>
  );
};

export default Cadastros;