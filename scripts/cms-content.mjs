// Turns the pulled Areca release into the one JSON file the browser bundle imports.
import { writeFileSync } from 'node:fs'
import { content } from '../src/generated/content/areca.gen.ts'

const sorted = (name) => content[name].all({ orderBy: { order: 'asc' } }).map((e) => ({ slug: e.slug, ...e.data }))
const section = (name) => Object.fromEntries(Object.entries(content.globals[name]).filter(([key]) => !key.startsWith('$')))

writeFileSync(
  new URL('../src/generated/site.json', import.meta.url),
  JSON.stringify({
    home: section('home'),
    radio: section('radio'),
    contact: section('contact'),
    projects: sorted('projects'),
    education: sorted('education'),
    photos: sorted('photos'),
  }),
)
