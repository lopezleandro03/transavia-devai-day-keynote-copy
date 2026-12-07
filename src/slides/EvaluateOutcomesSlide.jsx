import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import sdlcImage from '../data/images/sdlc-before-after.png'
import styles from './EvaluateOutcomesSlide.module.css'

export default function EvaluateOutcomesSlide({ index }) {
  return (
    <Slide index={index} className={styles.slide}>
      <div className="accent-bar" />
      <div className={styles.body}>
        <img
          src={sdlcImage}
          alt="Software development life cycle: before and after agentic coding tools"
          className={styles.image}
        />
        <p className={styles.source}>
          <Editable as="span" id="evaluateOutcomes.sourceLabel">Source: Anthropic, </Editable>
          <a
            href="https://resources.anthropic.com/hubfs/2026%20Agentic%20Coding%20Trends%20Report.pdf?hsLang=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Editable as="span" id="evaluateOutcomes.sourceTitle">2026 Agentic Coding Trends Report (PDF)</Editable>
          </a>
        </p>
      </div>
      <BottomBar text={<Editable as="span" id="evaluateOutcomes.footer">Antea Group Keynote</Editable>} />
    </Slide>
  )
}
