// Ilustraciones monolínea en el estilo del logo de SunMist.
// Sirven como marcador elegante hasta que el negocio cargue sus fotografías reales.

const INK = 'var(--art-ink, #1A1917)'

const shapes = {
  helmet: (c) => (
    <>
      <path d="M38 128c0-48 28-80 62-80s62 32 62 80z" fill={c} />
      <path d="M38 128c0-48 28-80 62-80s62 32 62 80" />
      <path d="M30 130h140" />
      <path d="M70 62c10-6 20-8 30-8m28 6c8 5 15 12 20 21" />
      <rect x="80" y="74" width="40" height="14" rx="7" fill="var(--art-bg, #EDE9E1)" />
      <path d="M56 104h14m60 0h14" />
      <path d="M62 132l18 34h40l18-34" />
      <path d="M92 166h16" />
    </>
  ),
  harness: (c) => (
    <>
      <ellipse cx="100" cy="74" rx="66" ry="24" stroke={c} strokeWidth="13" />
      <ellipse cx="100" cy="74" rx="66" ry="24" />
      <ellipse cx="68" cy="140" rx="26" ry="17" stroke={c} strokeWidth="9" />
      <ellipse cx="132" cy="140" rx="26" ry="17" stroke={c} strokeWidth="9" />
      <ellipse cx="68" cy="140" rx="26" ry="17" />
      <ellipse cx="132" cy="140" rx="26" ry="17" />
      <path d="M100 98v14" />
      <ellipse cx="100" cy="118" rx="9" ry="8" />
      <path d="M88 122l-14 6m38-6l14 6" />
      <rect x="88" y="90" width="24" height="10" rx="3" fill="var(--art-bg, #EDE9E1)" />
      <path d="M40 88l-6 14m126-14l6 14" />
    </>
  ),
  belay: (c) => (
    <>
      <path d="M62 54h76l-10 70H72z" fill={c} />
      <path d="M62 54h76l-10 70H72z" />
      <rect x="78" y="66" width="14" height="38" rx="7" fill="var(--art-bg, #EDE9E1)" />
      <rect x="108" y="66" width="14" height="38" rx="7" fill="var(--art-bg, #EDE9E1)" />
      <path d="M86 124c-6 20 0 42 14 42s20-22 14-42" />
      <path d="M100 54V40" />
      <circle cx="100" cy="36" r="5" />
    </>
  ),
  carabiner: (c) => (
    <>
      <path d="M78 34c-22 0-30 18-28 44l8 72c3 20 22 26 40 18l42-22c16-8 18-24 10-40L118 50c-9-14-22-16-40-16z" stroke={c} strokeWidth="13" />
      <path d="M78 34c-22 0-30 18-28 44l8 72c3 20 22 26 40 18l42-22c16-8 18-24 10-40L118 50c-9-14-22-16-40-16z" />
      <path d="M118 50l32 60" stroke="var(--art-bg, #EDE9E1)" strokeWidth="8" />
      <path d="M118 50l32 60" />
      <rect x="128" y="78" width="16" height="28" rx="4" transform="rotate(-28 136 92)" fill={c} />
      <rect x="128" y="78" width="16" height="28" rx="4" transform="rotate(-28 136 92)" />
    </>
  ),
  iceaxe: (c) => (
    <>
      <path d="M112 54L92 172" strokeWidth="9" />
      <path d="M112 54L92 172" stroke="var(--art-bg, #EDE9E1)" strokeWidth="3" />
      <path d="M48 52c30-12 74-14 110-2l4 8c-36-8-76-6-108 6z" fill={c} />
      <path d="M48 52c30-12 74-14 110-2l4 8c-36-8-76-6-108 6z" />
      <path d="M150 50c6-4 12-4 18 2" />
      <path d="M96 140l-4 26" stroke={c} strokeWidth="11" />
      <path d="M92 172l-2 12" />
      <path d="M86 184h8" />
      <path d="M122 70c8 4 12 10 12 18" />
    </>
  ),
  headlamp: (c) => (
    <>
      <path d="M34 120C40 62 160 62 166 120" stroke={c} strokeWidth="9" />
      <path d="M34 120C40 62 160 62 166 120" />
      <ellipse cx="100" cy="126" rx="70" ry="22" stroke={c} strokeWidth="9" />
      <ellipse cx="100" cy="126" rx="70" ry="22" />
      <path d="M100 66v12" />
      <rect x="64" y="110" width="72" height="50" rx="12" fill="#2C2B29" />
      <rect x="64" y="110" width="72" height="50" rx="12" />
      <circle cx="92" cy="135" r="13" fill="#F4EBC9" />
      <circle cx="92" cy="135" r="13" />
      <circle cx="92" cy="135" r="5" />
      <circle cx="120" cy="128" r="4" fill="#C9412B" />
      <rect x="114" y="140" width="12" height="7" rx="2" stroke="#F3F0EA" strokeWidth="2" />
      <path d="M92 176v14M70 170l-8 12M114 170l8 12" stroke="var(--ember, #D9541E)" />
    </>
  ),
  backpack: (c) => (
    <>
      <path d="M58 70c0-18 14-30 42-30s42 12 42 30v92c0 8-6 14-14 14H72c-8 0-14-6-14-14z" fill={c} />
      <path d="M58 70c0-18 14-30 42-30s42 12 42 30v92c0 8-6 14-14 14H72c-8 0-14-6-14-14z" />
      <path d="M60 72c12 10 68 10 80 0" />
      <rect x="74" y="112" width="52" height="40" rx="10" />
      <path d="M86 112v-6m28 6v-6" />
      <path d="M90 40c0-10 20-10 20 0" />
      <path d="M58 96H46m96 0h12M46 96v58m108-58v58" />
      <path d="M86 130h28" />
    </>
  ),
  daypack: (c) => (
    <>
      <path d="M62 64c0-16 16-26 38-26s38 10 38 26v100c0 6-4 10-10 10H72c-6 0-10-4-10-10z" fill={c} />
      <path d="M62 64c0-16 16-26 38-26s38 10 38 26v100c0 6-4 10-10 10H72c-6 0-10-4-10-10z" />
      <path d="M62 92c20 8 56 8 76 0" />
      <path d="M78 120h44v34H78z" />
      <path d="M94 128h12" />
      <path d="M92 38c0-8 16-8 16 0" />
    </>
  ),
  vest: (c) => (
    <>
      <path d="M64 38h20c4 22 28 22 32 0h20l16 42-6 92h-32l-6-76H92l-6 76H54l-6-92z" fill={c} />
      <path d="M64 38h20c4 22 28 22 32 0h20l16 42-6 92h-32l-6-76H92l-6 76H54l-6-92z" />
      <rect x="58" y="84" width="22" height="46" rx="8" fill="var(--art-bg, #EDE9E1)" />
      <rect x="120" y="84" width="22" height="46" rx="8" fill="var(--art-bg, #EDE9E1)" />
      <path d="M64 84v-8h10v8m52 0v-8h10v8" />
      <path d="M80 108h40m-40 14h40" />
    </>
  ),
  goggles: (c) => (
    <>
      <path d="M28 92c20-18 124-18 144 0l-4 26c-6 20-30 24-46 14-10-6-14-6-22-6s-12 0-22 6c-16 10-40 6-46-14z" fill={c} />
      <path d="M28 92c20-18 124-18 144 0l-4 26c-6 20-30 24-46 14-10-6-14-6-22-6s-12 0-22 6c-16 10-40 6-46-14z" />
      <path d="M90 124c4-10 16-10 20 0" />
      <path d="M44 98c20-6 40-8 52-6" stroke="var(--art-bg, #EDE9E1)" strokeWidth="5" />
      <path d="M28 92l-8 6v18m160-24l8 6v18" />
    </>
  ),
  poles: (c) => (
    <>
      <path d="M78 40l26 140M122 40L96 180" />
      <rect x="66" y="30" width="16" height="36" rx="6" transform="rotate(-10 74 48)" fill={c} />
      <rect x="118" y="30" width="16" height="36" rx="6" transform="rotate(10 126 48)" fill={c} />
      <rect x="66" y="30" width="16" height="36" rx="6" transform="rotate(-10 74 48)" />
      <rect x="118" y="30" width="16" height="36" rx="6" transform="rotate(10 126 48)" />
      <path d="M70 30c-10-14 4-22 10-8m50 8c10-14-4-22-10-8" />
      <ellipse cx="102" cy="166" rx="10" ry="3" />
      <ellipse cx="98" cy="166" rx="10" ry="3" />
      <path d="M86 104l4 0m20 0l4 0" />
    </>
  ),
  sleepingbag: (c) => (
    <>
      <path d="M72 30c-16 0-22 22-20 48l6 98h84l6-98c2-26-4-48-20-48z" fill={c} />
      <path d="M72 30c-16 0-22 22-20 48l6 98h84l6-98c2-26-4-48-20-48z" />
      <ellipse cx="100" cy="56" rx="22" ry="16" fill="var(--art-bg, #EDE9E1)" />
      <ellipse cx="100" cy="56" rx="22" ry="16" />
      <path d="M56 96c28 6 60 6 88 0M57 120c28 6 58 6 86 0M58 146c28 6 56 6 84 0" />
      <path d="M120 70l4 104" strokeDasharray="4 5" />
    </>
  ),
  jacket: (c) => (
    <>
      <path d="M80 36c4-10 36-10 40 0l30 16 18 46-18 8-6-20v86H56V86l-6 20-18-8 18-46z" fill={c} />
      <path d="M80 36c4-10 36-10 40 0l30 16 18 46-18 8-6-20v86H56V86l-6 20-18-8 18-46z" />
      <path d="M80 36c0 16 8 26 20 30 12-4 20-14 20-30" />
      <path d="M100 66v106" />
      <path d="M66 120h20m28 0h20" />
      <path d="M144 86v86M56 86v86" />
    </>
  ),
  beanie: (c) => (
    <>
      <circle cx="100" cy="40" r="14" fill={c} />
      <circle cx="100" cy="40" r="14" />
      <path d="M48 138c0-52 22-84 52-84s52 32 52 84z" fill={c} />
      <path d="M48 138c0-52 22-84 52-84s52 32 52 84" />
      <rect x="42" y="132" width="116" height="34" rx="8" fill={c} />
      <rect x="42" y="132" width="116" height="34" rx="8" />
      <path d="M58 136v26M74 136v26M90 136v26M106 136v26M122 136v26M138 136v26" />
      <path d="M72 90c8-14 18-20 28-22" />
    </>
  ),
  crossbody: (c) => (
    <>
      <path d="M58 44c20 30 64 30 84 0" />
      <path d="M50 92c0-12 8-18 20-18h60c12 0 20 6 20 18v52c0 12-8 20-20 20H70c-12 0-20-8-20-20z" fill={c} />
      <path d="M50 92c0-12 8-18 20-18h60c12 0 20 6 20 18v52c0 12-8 20-20 20H70c-12 0-20-8-20-20z" />
      <path d="M58 102h84" />
      <rect x="82" y="118" width="36" height="20" rx="3" fill="var(--art-bg, #EDE9E1)" />
      <rect x="82" y="118" width="36" height="20" rx="3" />
      <path d="M58 44v30m84-30v30" />
    </>
  ),
  waistpack: (c) => (
    <>
      <path d="M20 112c30-8 50-10 80-10s50 2 80 10" />
      <path d="M50 100c0-14 22-22 50-22s50 8 50 22v24c0 16-22 24-50 24s-50-8-50-24z" fill={c} />
      <path d="M50 100c0-14 22-22 50-22s50 8 50 22v24c0 16-22 24-50 24s-50-8-50-24z" />
      <path d="M56 98c24 10 64 10 88 0" />
      <path d="M86 120c6 6 22 6 28 0" />
      <rect x="164" y="106" width="16" height="12" rx="2" />
    </>
  ),
}

export default function ProductArt({ type, color = '#D9541E', title, className = '' }) {
  const draw = shapes[type] ?? shapes.backpack
  return (
    <svg
      className={`product-art ${className}`}
      viewBox="0 0 200 200"
      role="img"
      aria-label={title}
      fill="none"
      stroke={INK}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {draw(color)}
    </svg>
  )
}
