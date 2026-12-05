import { useState } from 'react'
import { Play } from 'lucide-react'
import { useLanguage } from '../../i18n/context'

// Vídeo do YouTube com capa própria: nada do YouTube carrega até o clique,
// e o player só entra (com som) quando o visitante pede.
// As miniaturas do YouTube vêm com faixas pretas (16:9 dentro de 4:3, ou vertical dentro
// de 16:9); object-cover no quadro do formato recorta exatamente a área do vídeo.
const BOTH_FORMATS = {
  landscape: 'hidden md:block aspect-video',
  portrait: 'md:hidden aspect-[9/16] max-w-[360px] mx-auto',
}
// Vídeo só vertical: o mesmo quadro em todas as telas.
const PORTRAIT_ONLY = {
  portrait: 'aspect-[9/16] max-w-[360px] mx-auto',
}

// video: { landscape?: { id, thumb }, portrait: { id, thumb } }
// playLabel: aria-label do botão; title: título do player; caption: legenda sobre a capa.
export default function VideoShot({ video, playLabel, title, caption }) {
  const [playing, setPlaying] = useState(null)
  const { lang } = useLanguage()
  const formats = video.landscape ? BOTH_FORMATS : PORTRAIT_ONLY

  return Object.entries(formats).map(([format, frame]) => {
    const { id, thumb } = video[format]
    const captions = lang === 'en' ? '&cc_load_policy=1' : ''
    return (
      <div
        key={format}
        className={`relative w-full rounded-xl overflow-hidden border border-white/10 bg-ink-800 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${frame}`}
      >
        {playing === format ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&hl=${lang}&cc_lang_pref=${lang}${captions}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(format)}
            className="group absolute inset-0 w-full h-full"
            data-cursor="hover"
            aria-label={playLabel}
          >
            <img
              src={`https://i.ytimg.com/vi/${id}/${thumb}.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-ink-950/20" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-20 h-20 rounded-full bg-gold text-ink-950 shadow-[0_0_40px_rgba(214,164,79,0.45)] transition-transform duration-300 group-hover:scale-110">
                <Play size={30} fill="currentColor" className="ml-1" />
              </span>
            </span>
            {/* Etiqueta escura: legível mesmo quando a base da miniatura é clara. */}
            <span className="absolute left-4 bottom-4 max-w-[calc(100%-2rem)] font-mono text-[11px] uppercase tracking-widest text-mist-100/90 bg-ink-950/75 px-2.5 py-1 rounded">
              {caption}
            </span>
          </button>
        )}
      </div>
    )
  })
}
