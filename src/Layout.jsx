import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";

const itens = [
    ["/", "Início"], // rota, texto exibido no menu
    ["/biblioteca", "Biblioteca"],
    ["/mito-verdade", "Mito ou Verdade"],
    ["/dados", "Dados Sociais"],
    ["/ajuda", "Onde Buscar Ajuda"],
    ["/sobre", "Sobre"],
];

export default function Layout() {
    const { usuario, sair } = useAuth();
    const navegar = useNavigate();

    function aoSair() { 
        sair();
        navegar("/");
    }

    return (
        <>
            <header className="cabecalho">
                <Link to="/">
                    <img src="/img/logo.png" alt="DeLua" height="40" />
                </Link>

                <nav>
                    {itens.map(([caminho, texto]) => (
                        <NavLink
                            key={caminho}
                            to={caminho}
                            end={caminho === "/"}
                            className={({ isActive }) =>
                                isActive ? "ativo" : ""
                            }
                        >
                            {texto}
                        </NavLink>
                    ))}

                    {usuario && <NavLink to="/salvos">Meus salvos</NavLink>}

                    {usuario?.perfil === "admin" && (
                        <NavLink to="/admin/conteudos/novo">
                            Novo conteúdo
                        </NavLink>
                    )}
                </nav>

                {/* se o usuário existir, exibe os dados; se não,  vai exibir o link "Entrar"*/}
                {usuario ? (
                    <button
                        className="avatar"
                        type="button"
                        title="Sair"
                        aria-label="Sair"
                        onClick={aoSair}
                    >
                        {usuario.nome.charAt(0).toUpperCase()}
                    </button>
                ) : (
                    <Link to="/login">Entrar</Link>
                )} 
            </header>

            <div className="conteudo">
                <Outlet />
            </div>
            

            <footer className="rodape">
                <strong>DeLua</strong>
                <p className="suave">
                    Projeto Final de Programação para Internet · IFRN, Campus Pau dos Ferros
                </p>
            </footer>
        </>
    );
}
