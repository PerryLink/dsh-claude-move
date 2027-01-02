// @ts-nocheck
// Eleven-language README sync gate: every canonical README must carry the same
// number of `## ` sections as the Chinese source, state the install command,
// contain every configuration key, and link to all 11 canonical language files.
import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const FILES = [
  'README.md',
  'README-en.md',
  'README-zh-TW.md',
  'README-ja.md',
  'README-ko.md',
  'README-hi.md',
  'README-es.md',
  'README-pt.md',
  'README-fr.md',
  'README-de.md',
  'README-ru.md',
]
const INSTALL_COMMAND = 'dsh plugin --profile web add dsh-claude-move'

const CONFIG_HEADING_RE = /^##\s+(?:Configuration|Config|Configuración|Configuração|Konfiguration|Конфигурация|配置|配置项|配置说明|設定|構成|구성|कॉन्फ़िगरेशन|कॉन्फ़िगर)\s*$/iu
const HEADER_CELLS = new Set([
  'key', 'flag', 'option', 'name', 'setting', 'field',
  '键', '配置键', '配置项', '参数', '选项', '字段',
  '設定鍵', '設定キー', '설정 키',
  'clave', 'chave', 'clé', 'schlüssel', 'ключ', 'कुंजी',
])
const SEPARATOR_ROW_RE = /^\|\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)+\|?\s*$/u

const failures = []
const read = (file) => {
  const filePath = path.join(root, file)
  if (!existsSync(filePath)) {
    failures.push(`${file} is missing`)
    return ''
  }
  return readFileSync(filePath, 'utf8')
}

const sectionCount = (text) => (text.match(/^## /gmu) ?? []).length

const configKeysOf = (text) => {
  const lines = text.split(/\r?\n/u)
  const start = lines.findIndex((line) => CONFIG_HEADING_RE.test(line.trim()))
  if (start === -1) return []
  const end = lines.findIndex((line, index) => index > start && /^##\s+/u.test(line))
  const section = lines.slice(start + 1, end === -1 ? undefined : end)
  const keys = []
  for (let i = 0; i < section.length; i++) {
    const line = section[i].trim()
    if (line.startsWith('|')) {
      if (SEPARATOR_ROW_RE.test(line)) continue
      const nextLine = (section[i + 1] ?? '').trim()
      if (SEPARATOR_ROW_RE.test(nextLine)) continue
      const cells = line.split('|').map((cell) => cell.trim())
      const key = cells[1]
      if (!key || HEADER_CELLS.has(key.toLowerCase()) || /^[\s:-]+$/u.test(key)) continue
      const tokens = [...key.matchAll(/`([^`]+)`/gu)].map((match) => match[1])
      if (tokens.length > 0) keys.push(...tokens)
      else keys.push(key)
    } else if (/^[-*]\s+`([a-zA-Z0-9_.-]+)`/u.test(line)) {
      const m = line.match(/^[-*]\s+`([a-zA-Z0-9_.-]+)`/u)
      if (m) keys.push(m[1])
    }
  }
  return [...new Set(keys)]
}

const contents = FILES.map(read)
const source = contents[0]
if (!source) process.exit(1)
const expectedSections = sectionCount(source)
const expectedKeys = configKeysOf(source)

for (let index = 0; index < FILES.length; index++) {
  const file = FILES[index]
  const text = contents[index]
  if (!text) continue
  if (sectionCount(text) !== expectedSections) {
    failures.push(`${file}: ${sectionCount(text)} '## ' sections, expected ${expectedSections}`)
  }
  if (!text.includes(INSTALL_COMMAND)) {
    failures.push(`${file}: missing the install command`)
  }
  for (const key of expectedKeys) {
    if (!text.includes(`\`${key}\``)) failures.push(`${file}: missing the config key \`${key}\``)
  }
  for (const target of FILES) {
    if (!text.includes(`(${target})`)) {
      failures.push(`${file}: missing language switcher link to (${target})`)
    }
  }
}

if (failures.length > 0) {
  console.error('readme-sync failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}
console.log(`readme-sync: all ${FILES.length} READMEs share ${expectedSections} sections, the install command, and ${expectedKeys.length} config keys`)
