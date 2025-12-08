// import { Outlet } from 'react-router-dom'
import "./App.css";
import RouterApp from "./rotas/routes.JSX";
import { BrowserRouter } from "react-router-dom";
import Login from "./Pages/Login";

function App() {
 

  return (
   <div className='App'>
    <BrowserRouter>
      <RouterApp/>
    </BrowserRouter>
    </div>  
  )
}


export default App;
