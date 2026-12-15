import { Route, Routes } from "react-router-dom";
import Layout from "./Layout.jsx";
import RotaPrivada from "./RotaPrivada.jsx";
import Biblioteca from "./pages/Biblioteca.jsx";
import Cadastro from "./pages/Cadastro.jsx";
import ConteudoDetalhe from "./pages/ConteudoDetalhe.jsx";
import ConteudoForm from "./pages/ConteudoForm.jsx";
import Login from "./pages/Login.jsx";
import MeusSalvos from "./pages/MeusSalvos.jsx";
import MitoVerdade from "./pages/MitoVerdade.jsx";
import OndeBuscarAjuda from "./pages/OndeBuscarAjuda.jsx";
import DadosSociais from "./pages/DadosSociais.jsx";

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route
                    index
                    element={
                        <main>
                            <h1>DeLua</h1>
                            <p className="suave">
                                Página inicial: veja a tabela das demais telas.
                            </p>
                        </main>
                    }
                />

                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/login" element={<Login />} />
                <Route path="/biblioteca" element={<Biblioteca />} />
                <Route path="/biblioteca/:id" element={<ConteudoDetalhe />} />
                <Route path="/mito-verdade" element={<MitoVerdade />} />
                <Route path="/ajuda" element={<OndeBuscarAjuda />} />
                <Route path="/dados-sociais" element={<DadosSociais />} />

                {/* só com login */}
                <Route element={<RotaPrivada />}>
                    <Route path="/salvos" element={<MeusSalvos />} />
                </Route>

                {/* só admin */}
                <Route element={<RotaPrivada apenasAdmin />}>
                    <Route
                        path="/admin/conteudos/novo"
                        element={<ConteudoForm />}
                    />
                    <Route
                        path="/admin/conteudos/:id/editar"
                        element={<ConteudoForm />}
                    />
                </Route>

                <Route
                    path="*"
                    element={
                        <main>
                            <p className="suave">Página não encontrada.</p>
                        </main>
                    }
                />
            </Route>
            
        </Routes>
    );
}
