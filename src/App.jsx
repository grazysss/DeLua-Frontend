import { Route, Routes } from "react-router-dom";
import Layout from "./Layout.jsx";
import RotaPrivada from "./RotaPrivada.jsx";
import Biblioteca from "./paginas/Biblioteca.jsx";
import Cadastro from "./paginas/Cadastro.jsx";
import ConteudoDetalhe from "./paginas/ConteudoDetalhe.jsx";
import ConteudoForm from "./paginas/ConteudoForm.jsx";
import Login from "./paginas/Login.jsx";
import MeusSalvos from "./paginas/MeusSalvos.jsx";
import MitoVerdade from "./paginas/MitoVerdade.jsx";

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
