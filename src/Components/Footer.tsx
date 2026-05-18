import './Footer.css'
import type { FooterColumn } from '../types'


const cols: FooterColumn[] = [
    {
        title: 'Organisation',
        links: ['Faire un don', 'Carrières', 'Blog', 'Actifs de la marque', 'CGU & Confidentialité'],
    },
    {
        title: 'Téléchargement',
        links: ['Android', 'iPhone & iPad', 'Windows', 'Mac', 'Linux'],
    },
    {
        title: 'Réseaux sociaux',
        links: ['Bluesky', 'GitHub', 'Instagram', 'Mastodon', 'X'],
    },
    {
        title: 'Aide',
        links: ["Centre d'assistance", 'Communauté'],
    },
]


function FooterCol({ title, links }: FooterColumn) {
    return (
        <div>
            <h4 className="footer__col-title">{title}</h4>
            <ul className="footer__col-list">
                {links.map((link) => (
                    <li key={link}>
                        <a href="#" className="footer__col-link">{link}</a>
                    </li>
                ))}
            </ul>
        </div>
    )
}



export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__inner">

                <div className="footer__grid">


                    <div>
                        <a href="#" className="footer__brand-logo">
                            <svg width={28} height={28} viewBox="0 0 40 40" fill="none">
                                <circle cx="20" cy="20" r="20" fill="#3a76f0" />

                            </svg>
                            <span className="footer__brand-name">Signal</span>
                        </a>
                        <p className="footer__brand-copy">

                        </p>
                    </div>


                    {cols.map((col) => (
                        <FooterCol key={col.title} {...col} />
                    ))}

                </div>

                <div className="footer__bottom">

                </div>

            </div>
        </footer>
    )
}