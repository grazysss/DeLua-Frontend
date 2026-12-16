import { Accessibility, Handshake, Venus, Earth } from "lucide-react";

export default function Sobre() {
    return (
        <main className="sobre">
            <section className="sobre-banner">
                <div className="sobre-banner-conteudo">
                    <h1>
                        Caiu aqui de paraquedas e não sabe o que é o DeLua?
                    </h1>
                    <p>Vem que a gente explica!</p>
                    <div className="lua"></div>
                </div>
            </section>

            <div className="sobre-conteudo">
                <section className="sobre-apresentacao">
                    <div className="apresentacao-texto">
                        <h2>DeLua</h2>

                        <p>
                            Por que ainda é tão difícil conversar sobre assuntos
                            que fazem parte da nossa própria realidade?
                        </p>

                        <p>
                            O DeLua é uma plataforma educativa de caráter
                            feminista que busca tornar mais acessíveis as
                            informações sobre saúde feminina, sexualidade,
                            direitos e desigualdades de gênero.
                        </p>

                        <p>
                            Por aqui, queremos esclarecer dúvidas, desconstruir
                            preconceitos e incentivar conversas que muitas vezes
                            são deixadas de lado por vergonha, medo ou falta de
                            informação.
                        </p>
                    </div>

                    <div className="apresentacao-logo">
                        <img src="/img/logo.png" alt="Logo do DeLua" />
                    </div>
                </section>

                <section className="sobre-historia">
                    <h2>Como tudo começou?</h2>

                    <p>
                        Nossa história começou em 2021, quando um grupo de
                        alunas do IFRN, Campus Pau dos Ferros, teve a ideia
                        de criar um site feminista voltado à educação sexual.
                        A intenção era oferecer aos jovens um espaço para
                        aprender, tirar dúvidas e compartilhar experiências
                        sobre assuntos que ainda eram considerados tabus.
                    </p>

                    <p>
                        Em 2026, decidimos dar continuidade a essa ideia e
                        ampliar um pouco a conversa. Percebemos que muitas
                        das questões que afetam as mulheres estão relacionadas
                        à maneira como nossa sociedade se organiza, aos
                        costumes que reproduzimos e às expectativas que
                        aprendemos a aceitar desde cedo.
                    </p>

                    <p>
                        Foi assim que o DeLua ganhou uma nova fase, unindo
                        Informática e Sociologia para ajudar a compreender e
                        questionar essas desigualdades.
                    </p>
                </section>

                <section className="sobre-identidade">
                    <div className="identidade-card">
                        <h2>Por trás do nome</h2>

                        <p>
                            Você provavelmente já ouviu alguém dizer que uma
                            pessoa é "de lua", né?
                        </p>

                        <p>
                            A expressão costuma ser utilizada para descrever
                            alguém que muda de humor ou de opinião com
                            frequência e, muitas vezes, carrega um sentido
                            negativo.
                        </p>

                        <p>Mas quem disse que mudar é uma coisa ruim?</p>

                        <p>
                            Assim como a lua passa por diferentes fases, nós
                            também estamos em constante transformação. Mudar
                            de ideia, questionar aquilo que aprendemos e
                            reconhecer que algo precisa ser diferente também
                            faz parte de crescer.
                        </p>
                    </div>

                    <div className="identidade-card invertido">
                        <h2>Por trás do símbolo</h2>

                        <p>
                            O que você enxerga quando olha para a nossa logo?
                            Se pensou em mais de uma coisa, saiba que foi de
                            propósito!
                        </p>

                        <p>
                            O semicírculo amarelo lembra tanto uma lua
                            crescente quanto um diafragma, um método
                            contraceptivo. Já o formato em "Y" faz referência
                            à região pélvica e ao DIU, o dispositivo
                            intrauterino.
                        </p>

                        <p>
                            Assim, conseguimos reunir em uma única imagem o
                            nome do projeto, a feminilidade e a educação
                            sexual, elementos que fazem parte da nossa origem.
                        </p>
                    </div>

                    <div className="identidade-card">
                        <h2>Por trás das cores</h2>

                        <p>As nossas cores também têm uma história!</p>

                        <p>
                            A inspiração veio das sufragistas britânicas,
                            mulheres que lutaram pelo direito ao voto.
                            Na proposta original do DeLua, o lilás representa
                            a nobreza, o branco simboliza a pureza da luta
                            feminina e o verde representa a esperança da
                            vitória.
                        </p>

                        <p>
                            E, claro, não poderia faltar um pouquinho de
                            amarelo para trazer o brilho da lua.
                        </p>

                        <div className="paleta">
                            <span className="cor roxo"></span>
                            <span className="cor lilas"></span>
                            <span className="cor verde"></span>
                            <span className="cor branco"></span>
                            <span className="cor amarelo"></span>
                        </div>
                    </div>
                </section>

                <section className="sobre-valores">
                    <h2>Nossos valores</h2>

                    <div className="valores-grid">
                        <div className="valor-card">
                            <Accessibility size={65} />
                            <h3>Acessibilidade</h3>
                        </div>

                        <div className="valor-card">
                            <Handshake size={65} />
                            <h3>Cooperação</h3>
                        </div>

                        <div className="valor-card">
                            <Venus size={65} />
                            <h3>Autonomia</h3>
                        </div>

                        <div className="valor-card">
                            <Earth size={65} />
                            <h3>Esperança</h3>
                        </div>
                    </div>
                </section>
            </div>

            <section className="equipe-banner">
                <div>
                    <h2>Está gostando do passeio?</h2>
                    <p>
                        Agora que você já conhece um pouquinho da nossa
                        história, que tal conhecer quem está por trás de
                        tudo isso?
                    </p>
                </div>
            </section>

            <section className="sobre-equipe">
                <h2>Fundadoras</h2>
                <p>Equipe original de 2021</p>

                <ul className="equipe-grid">
                    <li>Ana Clara</li>
                    <li>Giovana Lisboa</li>
                    <li>Isadora Bessa</li>
                    <li>Laura Beatriz</li>
                    <li>Maria Fernanda</li>
                </ul>

                <h2>Orientadores do projeto original</h2>

                <ul className="equipe-grid">
                    <li>Gilson Rodrigues</li>
                    <li>Aluísio Rêgo</li>
                </ul>

                <h2>Equipe atual</h2>
                <p>Projeto Integrador de 2026</p>

                <ul className="equipe-grid">
                    <li>Anna Clara Holanda Castro Rêgo</li>
                    <li>Grazielly de Souza Ribeiro</li>
                    <li>Maria Júlia Campos Silveira Chaves</li>
                    <li>Yonara Gomes de Paiva</li>
                </ul>

                <h2>Orientadoras</h2>

                <ul className="equipe-grid">
                    <li>Beatriz Soares de Souza</li>
                    <li>Monalisa Ribeiro Gama</li>
                </ul>
            </section>
        </main>
    );
}