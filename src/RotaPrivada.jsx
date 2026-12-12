import { Navigate, Outlet } from "react-router-dom"; // Outlet: onde será exibida a página correspondente à rota filha
import { useAuth } from "./AuthContext.jsx";

// Protege um grupo de rotas: sem login vai para /login; com apenasAdmin, exige perfil admin.
export default function RotaPrivada({ apenasAdmin = false }) {
    const { usuario, carregando } = useAuth();

    if (carregando)
        return (
            <main>
                <p className="suave">Carregando...</p>
            </main>
        );

    if (!usuario) return <Navigate to="/login" replace />; 

    if (apenasAdmin && usuario.perfil !== "admin")
        return <Navigate to="/" replace />; // se o usuário não for admin, vai ser redirecionado para a pag. inicial

    return <Outlet />;
}
