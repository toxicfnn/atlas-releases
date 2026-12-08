const REPO = 'toxicfnn/atlas-releases'
const GH = `https://github.com/${REPO}`

const $$ = (sel) => document.querySelectorAll(sel)

$$('[data-releases]').forEach((a) => (a.href = `${GH}/releases`))
$$('[data-contact]').forEach((a) => (a.href = `${GH}/issues`))
$$('[data-download]').forEach((a) => (a.href = `${GH}/releases/latest`))
$$('[data-year]').forEach((s) => (s.textContent = new Date().getFullYear()))

fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((rel) => {
    const exe = rel.assets.find((a) => /\.exe$/i.test(a.name))
    if (!exe) return
    $$('[data-download]').forEach((a) => (a.href = exe.browser_download_url))
    const mb = Math.round(exe.size / 1e6)
    const date = new Date(rel.published_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
    $$('[data-release]').forEach((s) => (s.textContent = `${rel.tag_name} · ${date} · ${mb} MB · Windows 10/11`))
  })
  .catch(() => {})

const screens = document.querySelector('[data-screens]')
if (screens) {
  const img = screens.querySelector('img')
  const tabs = [...screens.querySelectorAll('[data-src]')]
  const pick = (t) => {
    tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t)))
    img.src = t.dataset.src
    img.alt = `${t.textContent} screen`
  }
  tabs.forEach((t) => t.addEventListener('click', () => pick(t)))
}
