// Rótulo + campo de formulário. Recebe qualquer atributo de <input> (type, placeholder...).

export default function Campo({ rotulo, nome, valor, aoMudar, ...resto }) {
    return (
        <>
            <label htmlFor={nome}>{rotulo}</label>
            <input
                id={nome}
                name={nome}
                value={valor}
                onChange={aoMudar}
                required
                {...resto}
            />
        </>
    );
}
