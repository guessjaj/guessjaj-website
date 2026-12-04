import scorePhoto from '../assets/photos/score.jpg'
import { photographs } from '../data/site.ts'

export function ScoreBand() {
  return (
    <figure className="score-band">
      <img
        src={scorePhoto}
        alt={photographs.score.alt}
        width={1400}
        height={933}
        loading="lazy"
      />
      <figcaption>{photographs.score.caption}</figcaption>
    </figure>
  )
}
