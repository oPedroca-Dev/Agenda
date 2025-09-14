import { BrowserRouter, Routes, Route } from "react-router-dom";
import Listar from "./pages/listar";
import Cadastrar from "./pages/cadastrar"


export default function Navegacao() {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Listar />}/>
                <Route path="/Cadastrar" element={<Cadastrar />}/>
            </Routes>
        </BrowserRouter>
    )
}