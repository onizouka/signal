import './index.css'
import Nav       from './components/Nav'
import Hero      from './components/Hero'
import Features  from './components/Features'
import Statement from './components/Statement'
import Donate    from './components/Donate'
import Footer    from './components/Footer'


export default function App() {
    return (
        <>
            <Nav />
            <Hero />
            <Features />
            <Statement
            tag="Sécurité"
            title="Zéro compromis<br/>sur la sécurité"
            body="Chiffrement de bout en bout ultra moderne, open source."
            emoji="🔒"
            />

            <statement
            tag="Respect"
            title="Zéro pub.<br/>Zéro tracking"
            body="Aucune publicité"
            emoji="alert"
            reverse
            bg="#f5f7ff"
            />
            <Donate />
            <Footer />
            </>

            )
}
