import './Statement.css'
import type { StatementProps } from '../types'

export default function Statement({ tag, title, body, emoji, reverse, bg }: StatementProps) {
    return (
        <section
            className="statement"
            style={{ background: bg ?? '#fff' }}
        >
            <div className={`statement__inner ${reverse ? 'statement__inner--reverse' : ''}`}>

                <div className="statement__text">
                    <span className="statement__tag">{tag}</span>
                    <h2
                        className="statement__title"
                        dangerouslySetInnerHTML={{ __html: title }}
                    />
                    <p className="statement__body">{body}</p>
                </div>

                <div className="statement__visual">
                    <div className="statement__emoji-box">{emoji}</div>
                </div>

            </div>
        </section>
    )
}