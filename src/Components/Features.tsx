import './Features.css'
import type { FeatureItem } from '../types'


function FeatureCard({ icon, title, desc }: FeatureItem) {
    return (
        <div className="feature-card">
            <div className="feature-card__icon">{icon}</div>
            <h3 className="feature-card__title">{title}</h3>
            <p className="feature-card__desc">{desc}</p>
        </div>
    )
}


const items: FeatureItem[] = [
    {
        icon: '💬',
        title: 'Échanges illimités',
        desc: 'Messages texte, vocaux, photos, vidéos, GIF — gratuitement via votre connexion de données.',
    },
    {
        icon: '📞',
        title: 'Appels cristallins',
        desc: 'Appels vocaux et vidéo haute qualité, partout dans le monde. Gratuits et sécurisés.',
    },
    {
        icon: '😄',
        title: 'Stickers chiffrés',
        desc: 'Exprimez-vous avec des stickers 100% chiffrés. Créez et partagez vos propres packs.',
    },
    {
        icon: '👥',
        title: 'Groupes sécurisés',
        desc: 'Restez connecté avec famille, amis et collègues dans des groupes entièrement chiffrés.',
    },
]

export default function Features() {
    return (
        <section className="features">

            <div className="features__header">
                <h2 className="features__title">Pourquoi choisir Signal ?</h2>
                <p className="features__subtitle">
                    Simplicité. Puissance. Sécurité. Ce qui fait de Signal une messagerie à part.
                </p>
            </div>

            <div className="features__grid">
                {items.map((item) => (
                    <FeatureCard key={item.title} {...item} />
                ))}
            </div>

        </section>
    )
}