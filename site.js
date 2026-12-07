// ---- Edit these two lines after you create the GitHub repo -------------------------------------
// The GitHub repo that holds your releases ("owner/name"). The download button reads its latest release.
const RELEASES_REPO = 'YOUR-GITHUB-NAME/atlas-releases'
// Where people can reach you. Defaults to the repo's Issues page.
const CONTACT_URL = `https://github.com/${RELEASES_REPO}/issues`
// -------------------------------------------------------------------------------------------------

const releasesPage = `https://github.com/${RELEASES_REPO}/releases/latest`

function fmtSize(bytes) {
  return bytes > 1e6 ? `${(bytes / 1e6).toFixed(0)} MB` : `${Math.round(bytes / 1e3)} KB`
}

async function loadRelease() {
  const btns = document.querySelectorAll('[data-download]')
  const meta = document.querySelectorAll('[data-release-meta]')
  btns.forEach((b) => (b.href = releasesPage))
  document.querySelectorAll('[data-contact]').forEach((a) => (a.href = CONTACT_URL))
  document.querySelectorAll('[data-releases]').forEach((a) => (a.href = `https://github.com/${RELEASES_REPO}/releases`))
  if (RELEASES_REPO.startsWith('YOUR-')) {
    meta.forEach((m) => (m.textContent = 'Windows 10 / 11 (64-bit)'))
    return
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${RELEASES_REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
    if (!res.ok) throw new Error(String(res.status))
    const rel = await res.json()
    const exe = rel.assets.find((a) => /setup.*\.exe$/i.test(a.name)) || rel.assets.find((a) => a.name.endsWith('.exe'))
    if (exe) btns.forEach((b) => (b.href = exe.browser_download_url))
    const date = new Date(rel.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    const text = `${rel.tag_name} · ${date}${exe ? ` · ${fmtSize(exe.size)}` : ''} · Windows 10 / 11 (64-bit)`
    meta.forEach((m) => (m.textContent = text))
    const notes = document.getElementById('release-notes')
    if (notes && rel.body) {
      notes.textContent = rel.body.trim().slice(0, 1200)
      notes.parentElement.hidden = false
    }
  } catch {
    meta.forEach((m) => (m.textContent = 'Windows 10 / 11 (64-bit) · see all releases on GitHub'))
  }
}

document.getElementById('year').textContent = new Date().getFullYear()
loadRelease()
