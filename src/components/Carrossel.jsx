import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CartaoConteudo from "./CartaoConteudo.jsx";


export default function Carrossel({ conteudos, aoMudar, rotulo }) {
    const trilho = useRef(null);

    function rolar(direcao) {
        const largura = trilho.current.clientWidth * 0.9;
        trilho.current.scrollBy({ left: direcao * largura, behavior: "smooth" });
    }

    return (
        <div className="carrossel" role="region" aria-label={rotulo}>
            <button
                type="button"
                className="carrossel-seta carrossel-seta-esquerda"
                aria-label="Voltar"
                onClick={() => rolar(-1)}
            >
                <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <div className="carrossel-trilho" ref={trilho}>
                {conteudos.map((c) => (
                    <div className="carrossel-item" key={c.id}>
                        <CartaoConteudo conteudo={c} aoMudar={aoMudar} />
                    </div>
                ))}
            </div>

            <button
                type="button"
                className="carrossel-seta carrossel-seta-direita"
                aria-label="Avançar"
                onClick={() => rolar(1)}
            >
                <ChevronRight size={22} aria-hidden="true" />
            </button>
        </div>
    );
}