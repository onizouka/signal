import './Hero.css'
import type { Message } from '../types'


function ChatBubble({ text, sent, time }: Message) {
    return (
        <div className={`bubble ${sent ? 'bubble--sent' : 'bubble--received'}`}>
            {text}
            <span className="bubble__time">{time} {sent && '✓✓'}</span>
        </div>
    )
}


interface PhoneProps {
    messages: Message[]
    contactName: string
    contactStatus: string
    floatClass: 'phone--float' | 'phone--float2'
}

function PhoneMockup({ messages, contactName, contactStatus, floatClass }: PhoneProps) {
    return (
        <div className={`phone ${floatClass}`}>
            <div className="phone__screen">

                <div className="phone__header">
                    <div className="phone__avatar">{contactName[0]}</div>
                    <div>
                        <span className="phone__contact-name">{contactName}</span>
                        <span className="phone__contact-status">
              <span className="phone__status-dot pulse" />
                            {contactStatus}
            </span>
                    </div>
                    <span className="phone__lock">🔒</span>
                </div>

                <div className="phone__messages">
                    {messages.map((m, i) => <ChatBubble key={i} {...m} />)}
                </div>

            </div>
        </div>
    )
}


const chat1: Message[] = [
    { text: "T'as vu les nouvelles fonctionnalités ? 😍", sent: false, time: "14:32" },
    { text: "Oui ! Tout est chiffré 🔒", sent: true, time: "14:33" },
    { text: "C'est pour ça que j'adore Signal !", sent: false, time: "14:33" },
    { text: "Exactement 🙌", sent: true, time: "14:34" },
]

const chat2: Message[] = [
    { text: "Réunion dimanche à 15h 📅", sent: false, time: "10:15" },
    { text: "Je serai là ! 🎉", sent: true, time: "10:20" },
    { text: "On t'attend tous !", sent: false, time: "10:21" },
    { text: "Apportez des gâteaux 🍰", sent: true, time: "10:22" },
    { text: "Promis ! 😄", sent: false, time: "10:23" },
]

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero__glow" />

            <div className="hero__badge fade-up">
                <span className="hero__badge-dot pulse" />
                Messagerie sécurisée open source
            </div>

            <h1 className="hero__title fade-up-1">
                <span className="hero__title-gradient">Exprimez-vous</span>
                <br />librement
            </h1>

            <p className="hero__subtitle fade-up-2">
                Ici commence une expérience de messagerie vraiment différente.
                La confidentialité n'est pas une option — c'est notre fondation.
            </p>

            <div className="hero__actions fade-up-3">
                <a href="#" className="hero__cta">↓ Installer Signal</a>
                <a href="#" className="hero__link">En savoir plus →</a>
            </div>

            <div className="hero__phones fade-up-4">
                <PhoneMockup
                    messages={chat1}
                    contactName="Marie"
                    contactStatus="En ligne"
                    floatClass="phone--float"
                />
                <PhoneMockup
                    messages={chat2}
                    contactName="Famille 👨‍👩‍👧"
                    contactStatus="4 membres"
                    floatClass="phone--float2"
                />
            </div>
        </section>
    )
}