import {execFileSync} from 'node:child_process'
import {existsSync, readdirSync, readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const NOTES = fileURLToPath(new URL('../notes/', import.meta.url))

export type Post = {title: string; link: string; published: number}

// Every post under docs/notes/, oldest first. The sidebar and the list on
// /notes/ are both built from this, so publishing a post is adding its folder.
export function posts(): Post[] {
  return readdirSync(NOTES, {withFileTypes: true})
    .filter(entry => entry.isDirectory() && existsSync(`${NOTES}${entry.name}/index.md`))
    .map(({name}) => ({
      title: titleOf(`${NOTES}${name}/index.md`),
      link: `/notes/${name}/`,
      published: firstCommit(`${name}/index.md`)
    }))
    .sort((a, b) => a.published - b.published || a.link.localeCompare(b.link))
}

// The list on /notes/ as Markdown, newest first.
export function postList(): string {
  return posts().reverse()
    .map(({title, link}) => `* [${title.replace(/[\\`*_[\]<>]/g, '\\$&')}](${link})`)
    .join('\n')
}

// When the newest committed post was published, in milliseconds.
export function lastPublished(): number {
  return Math.max(0, ...posts().map(post => post.published).filter(Number.isFinite))
}

// When the post was first committed, in milliseconds; on main that is the merge
// that published it. A post not committed yet counts as the newest.
function firstCommit(file: string): number {
  const time = execFileSync('git', ['log', '-1', '--diff-filter=A', '--format=%ct', '--', file],
    {cwd: NOTES, encoding: 'utf8'}).trim()
  return time ? Number(time) * 1000 : Infinity
}

// The frontmatter's `title`, on one line: plain, 'single' or "double" quoted.
// Anything else stops the build, rather than putting a wrong name in a list.
function titleOf(file: string): string {
  const frontmatter = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
  const raw = frontmatter.match(/^title:[ \t]*(.*?)[ \t]*$/m)?.[1] ?? ''
  if (/^"(?:[^"\\]|\\["\\])+"$/.test(raw)) return JSON.parse(raw)
  if (/^'(?:[^']|'')+'$/.test(raw)) return raw.slice(1, -1).replaceAll("''", "'")
  if (raw && !/^["'>|&*!%@`[{#]|: | #/.test(raw)) return raw
  throw new Error(`${file}: needs a one-line "title:" in its frontmatter`)
}
