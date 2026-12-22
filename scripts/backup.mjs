// Writes the pulled release to backup/: one readable JSON file plus the media.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { content } from '../src/generated/content/areca.gen.ts'

const backup = new URL('../backup/', import.meta.url)
rmSync(backup, { recursive: true, force: true })
mkdirSync(backup)

const data = {
  globals: content.globals,
  projects: content.projects.all({ orderBy: { order: 'asc' } }),
  education: content.education.all({ orderBy: { order: 'asc' } }),
  photos: content.photos.all({ orderBy: { slug: 'asc' } }),
}
writeFileSync(new URL('content.json', backup), JSON.stringify(data, null, 2) + '\n')
cpSync(new URL('../public/areca/', import.meta.url), new URL('media/', backup), { recursive: true })
