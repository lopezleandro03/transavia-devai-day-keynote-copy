import { BottomBar, Editable, Slide, useDisclosure } from '@deckio/deck-engine'
import styles from './SoftwareFactoryVideoSlide.module.css'

const videoTitle = 'The factory mindset: Agentic workflows in production'
const videoId = 'TYhsC-S-Fx0'
const startSeconds = 309
const endSeconds = 415

export default function SoftwareFactoryVideoSlide({ index }) {
  const { step, next, isActive, exporting } = useDisclosure(1, { index })

  return (
    <Slide index={index} className={styles.slide}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="h2" id="softwareFactoryVideo.title" className={styles.title}>
          {videoTitle}
        </Editable>
        <div className={styles.player}>
          {isActive && !exporting && step > 0 ? (
            <iframe
              className={styles.embed}
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1&start=${startSeconds}&end=${endSeconds}`}
              title={videoTitle}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className={styles.play}
              onClick={(event) => {
                event.stopPropagation()
                next()
              }}
            >
              <span className={styles.playIcon} aria-hidden="true">▶</span>
              Play video
            </button>
          )}
        </div>
        <div className={styles.references}>
          <a
            className={styles.watchLink}
            href="https://githubnext.com/talks/the-factory-mindset/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            <Editable as="span" id="softwareFactoryVideo.session">GitHub Universe session: The Factory Mindset</Editable>
          </a>
          <a
            className={styles.watchLink}
            href={`https://www.youtube.com/watch?v=${videoId}&t=${startSeconds}s`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            <Editable as="span" id="softwareFactoryVideo.link">Watch on YouTube</Editable>
          </a>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="softwareFactoryVideo.footer">Antea Group Keynote</Editable>} />
    </Slide>
  )
}
