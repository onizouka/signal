import './Donate.css'

export default function Donate() {
    return (
        <section className="donate">

            <p className="donate__label">À but non lucratif</p>

            <h2 className="donate__title">Une appli gratuite pour tous</h2>

            <p className="donate__body">
                Signal est un organisme indépendant. Aucune grande entreprise derrière.
                Pour continuer, nous comptons sur des personnes comme vous.
            </p>

            <a href="#" className="donate__btn">
                 Faire un don à Signal
            </a>

        </section>
    )
}