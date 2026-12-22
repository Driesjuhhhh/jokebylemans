import { defineSiteContent } from '@areca-cms/site-sdk'

const text = (key: string, label: string, required = false) => ({ key, label, type: 'text' as const, required })
const area = (key: string, label: string) => ({ key, label, type: 'textarea' as const })
const url = (key: string, label: string) => ({ key, label, type: 'url' as const })
const image = (key: string, label: string) => ({ key, label, type: 'image' as const })
const order = { key: 'order', label: 'Volgorde', type: 'number' as const }
const slug = { key: 'slug', label: 'Slug', type: 'slug' as const, required: true }

export default defineSiteContent({
  siteKey: 'jokebylemans-be',
  assets: { download: true, dir: 'public/areca' },
  globals: {
    home: {
      label: 'Home',
      seo: true,
      previewPath: '/',
      fields: [
        text('heroWord', 'Groot woord', true),
        text('name', 'Naam', true),
        text('tagline', 'Ondertitel'),
        url('cvUrl', 'CV-link'),
        url('instagramUrl', 'Instagram'),
        url('linkedinUrl', 'LinkedIn'),
        text('aboutTitle', 'Titel "Wie ben ik"'),
        area('aboutText', 'Tekst "Wie ben ik"'),
      ],
    },
    radio: {
      label: 'Radio',
      previewPath: '/',
      fields: [
        text('title', 'Titel', true),
        area('text', 'Tekst'),
        text('schedule', 'Uitzenduur'),
        url('programUrl', 'Programmapagina'),
        url('instagramUrl', 'Instagram'),
        text('galleryTitle', 'Titel fotoreeks'),
        area('galleryText', 'Tekst fotoreeks'),
        image('mainImage', 'Hoofdfoto'),
      ],
    },
    contact: {
      label: 'Contact',
      previewPath: '/',
      fields: [text('title', 'Titel', true), area('text', 'Tekst'), text('email', 'E-mailadres', true)],
    },
  },
  collections: {
    projects: {
      label: 'Projecten',
      route: '/projecten/$slug',
      fields: [
        text('title', 'Titel', true),
        slug,
        order,
        text('kind', 'Soort'),
        area('summary', 'Beschrijving'),
        text('role', 'Rol'),
        { key: 'category', label: 'Categorie', type: 'select', options: ['Presentatie', 'Voice-over', 'Multicamera', 'Content Creation'] },
        text('tags', "Tags (komma's)"),
        image('image', 'Afbeelding / poster'),
        text('youtubeId', 'YouTube-ID'),
        { key: 'youtubeShort', label: 'YouTube Short', type: 'boolean' },
        text('videoPath', 'Videobestand (pad of URL)'),
        { key: 'portrait', label: 'Staand formaat', type: 'boolean' },
        text('linkUrl', 'Link'),
        text('linkLabel', 'Linktekst'),
        text('detailTagline', 'Detail: ondertitel'),
        area('detailIntro', 'Detail: intro'),
        { key: 'detailPhases', label: 'Detail: fases', type: 'richtext' },
        text('detailTeam', "Detail: team (komma's)"),
        area('detailContext', 'Detail: context'),
        url('detailUrl', 'Detail: externe link'),
        text('detailUrlLabel', 'Detail: linktekst'),
      ],
    },
    education: {
      label: 'Opleiding',
      route: '/opleiding/$slug',
      fields: [
        text('institution', 'School', true),
        slug,
        order,
        text('period', 'Periode'),
        text('program', 'Richting'),
        area('description', 'Beschrijving'),
        text('highlight', 'Hoogtepunt'),
        image('image', 'Foto'),
        { key: 'hasMoreInfo', label: 'Knop "Meer info"', type: 'boolean' },
      ],
    },
    photos: {
      label: "Foto's",
      route: '/fotos/$slug',
      fields: [
        text('title', 'Titel', true),
        slug,
        order,
        { key: 'section', label: 'Plaats', type: 'select', options: ['about', 'radio', 'project'], required: true },
        { key: 'project', label: 'Project', type: 'reference', collection: 'projects' },
        image('image', 'Foto'),
      ],
    },
  },
})
