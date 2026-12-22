import { reactive } from 'vue'
import data from './generated/site.json'

export const site = reactive(data)

export const paragraphs = (text?: string | null) => (text ?? '').split(/\n{2,}/).filter(Boolean)

const sections = ['home', 'radio', 'contact'] as const

// Draft preview of the site content sections, for the Areca visual editor.
function apply(result: any) {
  const name = sections.find((key) => key === result?.global)
  if (result?.kind !== 'global' || !name) return
  for (const [key, value] of Object.entries(result.entry.data)) {
    ;(site[name] as Record<string, unknown>)[key] = value ?? ''
  }
}

const token = new URLSearchParams(window.location.search).get('arecaPreview')

async function startPreview(token: string) {
  const response = await fetch(`/api/preview?token=${encodeURIComponent(token)}`)
  if (!response.ok) return
  const { cmsOrigin, result } = await response.json()
  apply(result)
  // Home, Radio and Contact share one page: open the preview at the section being edited.
  document.getElementById(result.global === 'radio' ? 'radio-mol' : result.global === 'contact' ? 'contact' : 'hero')?.scrollIntoView()
  const { createVisualBridge } = await import('@areca-cms/site-sdk/visual')
  createVisualBridge({ cmsOrigin, markers: false, onUpdate: apply })
}

// Not awaited: the page renders the published content while the draft loads.
if (token) void startPreview(token)
