import { useEffect, useState } from 'react'
import { BottomBar, Editable, Slide, useSlides } from '@deckio/deck-engine'
import styles from './SoftwareFactoryVideoSlide.module.css'

const videoTitle = 'The factory mindset: Agentic workflows in production'
const videoId = 'TYhsC-S-Fx0'

export default function SoftwareFactoryVideoSlide({ index }) {
  const { current } = useSlides()
  const isActive = current === index
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!isActive) setStarted(false)
  }, [isActive])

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
          {isActive && started ? (
            <iframe
              className={styles.embed}
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1`}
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
                setStarted(true)
              }}
            >
              <span className={styles.playIcon} aria-hidden="true">▶</span>
              Play video
            </button>
          )}
        </div>
        <a
          className={styles.watchLink}
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          <Editable as="span" id="softwareFactoryVideo.link">Watch on YouTube</Editable>
        </a>
      </div>

      <BottomBar text={<Editable as="span" id="softwareFactoryVideo.footer">Antea Group Keynote</Editable>} />
    </Slide>
  )
}
