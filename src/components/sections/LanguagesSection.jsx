import ScrollReveal from '../ui/ScrollReveal'
import VideoShot from '../ui/VideoShot'
import { useContent } from '../../i18n/context'

export default function LanguagesSection() {
  const { languagesVideo, ui } = useContent()
  const t = ui.languages

  return (
    <section className="bg-ink-950 py-28 md:py-36" id="idiomas">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-14 items-center">
        <ScrollReveal className="lg:col-span-7">
          <p className="font-mono text-xs text-gold uppercase tracking-widest mb-4">{t.eyebrow}</p>
          <h2 className="font-display text-5xl md:text-6xl tracking-tight mb-6 text-balance">
            {t.title} <span className="italic">{t.titleAccent}</span>
          </h2>
          <p className="text-mist-700 leading-relaxed mb-4 max-w-xl">{t.intro}</p>
          <p className="text-mist-900 leading-relaxed mb-10 max-w-xl">{t.why}</p>

          <ul className="flex flex-wrap gap-3">
            {t.list.map((language) => (
              <li
                key={language.name}
                className="font-mono text-sm px-4 py-2 rounded-full border border-white/10 text-mist-500"
              >
                {language.name}
                {language.note && <span className="text-mist-900"> · {language.note}</span>}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-5">
          <VideoShot
            video={languagesVideo}
            playLabel={t.video.play}
            title={t.video.title}
            caption={t.video.label(languagesVideo.duration)}
          />
        </ScrollReveal>
      </div>
    </section>
  )
}
