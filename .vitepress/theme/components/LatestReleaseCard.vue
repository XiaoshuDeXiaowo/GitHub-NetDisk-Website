<script setup>
import { computed, onMounted, ref } from 'vue'
import { findFastestMirror, mirrorDownloadUrl, probeImage } from '../downloadMirrors'

const props = defineProps({ locale: { type: String, default: 'en' } })
const API_URL = 'https://api.github.com/repos/XiaoshuDeXiaowo/GitHub-NetDisk/releases/latest'
const RELEASES_URL = 'https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk/releases'
const messages = {
  en: { latest: 'Latest release', loading: 'Looking up the latest release…', error: 'The latest release could not be loaded right now.', version: 'Version', published: 'Published', downloadHint: 'The highlighted package matches your computer.', releaseNotes: 'View release notes', allReleases: 'See all releases', windows: 'Windows', macos: 'macOS', linux: 'Linux', recommended: 'Recommended', otherDownloads: 'Other downloads', unavailable: 'No installer found for this system yet.', detectUnknown: 'Your system could not be detected. Choose a package below.', x64: '64-bit', arm64: 'ARM64', x86: '32-bit', universal: 'Universal', checking: 'Checking GitHub connection…', findingMirror: 'GitHub is unavailable. Testing mirrors…', usingMirror: 'Using the fastest mirror: ', direct: 'GitHub is reachable; downloading directly.', unavailableNetwork: 'GitHub and the mirrors are unavailable. Try again later.' },
  zh: { latest: '最新版本', loading: '正在获取最新版本…', error: '暂时无法获取最新版本。', version: '版本', published: '发布于', downloadHint: '已突出显示与你的电脑匹配的安装包。', releaseNotes: '查看版本说明', allReleases: '查看全部版本', windows: 'Windows', macos: 'macOS', linux: 'Linux', recommended: '推荐', otherDownloads: '其他下载', unavailable: '暂时没有找到适合此系统的安装包。', detectUnknown: '无法识别你的系统，请从下面选择安装包。', x64: '64 位', arm64: 'ARM64', x86: '32 位', universal: '通用版', checking: '正在检测 GitHub 连接…', findingMirror: 'GitHub 暂时无法连接，正在测速镜像…', usingMirror: '使用最快镜像：', direct: 'GitHub 连接正常，将直接下载。', unavailableNetwork: 'GitHub 和镜像站都无法连接，请稍后重试。' },
  'zh-hk': { latest: '最新版本', loading: '正在取得最新版本…', error: '暫時無法取得最新版本。', version: '版本', published: '發布於', downloadHint: '已突出顯示與你的電腦匹配的安裝套件。', releaseNotes: '查看版本說明', allReleases: '查看全部版本', windows: 'Windows', macos: 'macOS', linux: 'Linux', recommended: '推薦', otherDownloads: '其他下載', unavailable: '暫時找不到適合此系統的安裝套件。', detectUnknown: '無法識別你的系統，請從下面選擇安裝套件。', x64: '64 位', arm64: 'ARM64', x86: '32 位', universal: '通用版', checking: '正在檢查 GitHub 連線…', findingMirror: 'GitHub 暫時無法連線，正在測速鏡像…', usingMirror: '使用最快鏡像：', direct: 'GitHub 連線正常，將直接下載。', unavailableNetwork: 'GitHub 與鏡像站都無法連線，請稍後再試。' },
}
const platformDefinitions = [
  { key: 'windows', matches: (name) => /(?:windows|win32|win64|\.exe$|\.msi$|win-)/i.test(name) },
  { key: 'macos', matches: (name) => /(?:macos|darwin|osx|\.dmg$|mac-)/i.test(name) },
  { key: 'linux', matches: (name) => /(?:linux|appimage|\.deb$|\.rpm$|\.tar\.gz$)/i.test(name) },
]
const t = computed(() => messages[props.locale] || messages.en)
const state = ref('loading'); const release = ref(null); const connection = ref('checking'); const selectedMirror = ref(''); const detected = ref({ platform: '', architecture: '' })
const formattedDate = computed(() => { if (!release.value?.published_at) return ''; const locale = props.locale === 'zh-hk' ? 'zh-HK' : props.locale === 'zh' ? 'zh-CN' : 'en-US'; return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(release.value.published_at)) })
const releaseName = computed(() => release.value?.name || release.value?.tag_name || '')
const assets = computed(() => Array.isArray(release.value?.assets) ? release.value.assets : [])
function assetArchitecture(name) { if (/arm64|aarch64|armv8/i.test(name)) return 'arm64'; if (/x86|i386|win32|ia32/i.test(name) && !/x86_64|x64|amd64/i.test(name)) return 'x86'; if (/universal/i.test(name)) return 'universal'; return 'x64' }
function scoreAsset(asset) { const name = asset.name || ''; const arch = assetArchitecture(name); let score = /setup|installer|appimage|\.dmg$|\.deb$|\.rpm$|\.msi$/i.test(name) ? 5 : 0; if (arch === detected.value.architecture) score += 10; if (arch === 'universal') score += 7; if (arch === 'x64') score += 2; return score }
const groupedAssets = computed(() => platformDefinitions.map((platform) => { const matches = assets.value.filter((asset) => platform.matches(asset.name || '')).sort((a, b) => scoreAsset(b) - scoreAsset(a)); return { ...platform, label: t.value[platform.key], assets: matches } }).filter((platform) => platform.assets.length))
const currentPlatform = computed(() => groupedAssets.value.find((item) => item.key === detected.value.platform) || null)
const recommendedAsset = computed(() => currentPlatform.value?.assets[0] || null)
const otherAssets = computed(() => groupedAssets.value
  .flatMap((platform) => platform.assets.map((asset) => ({ ...asset, platform: platform.key, platformLabel: platform.label })))
  .filter((asset) => !recommendedAsset.value || asset.id !== recommendedAsset.value.id && asset.name !== recommendedAsset.value.name))
function assetLabel(asset) {
  const platformLabel = asset.platformLabel || currentPlatform.value?.label || t.value[detected.value.platform] || detected.value.platform
  const architecture = assetArchitecture(asset.name || '')
  return `${platformLabel} · ${t.value[architecture] || architecture}`
}
function downloadUrl(asset) { return mirrorDownloadUrl(selectedMirror.value, asset.browser_download_url) }
function detectPlatform() { const source = `${navigator.userAgent || ''} ${navigator.platform || ''}`.toLowerCase(); detected.value.platform = /windows|win32|win64/.test(source) ? 'windows' : /macintosh|mac os|darwin/.test(source) ? 'macos' : /linux|x11/.test(source) ? 'linux' : ''; detected.value.architecture = /arm64|aarch64|armv8|apple silicon/.test(source) ? 'arm64' : /wow64|x86_64|amd64|x64/.test(source) ? 'x64' : /i[3-6]86|x86|ia32/.test(source) ? 'x86' : 'x64' }
async function detectArchitectureHint() { if (!navigator.userAgentData?.getHighEntropyValues) return; try { const data = await navigator.userAgentData.getHighEntropyValues(['architecture']); if (/arm/i.test(data.architecture || '')) detected.value.architecture = 'arm64'; else if (/86|32/i.test(data.architecture || '')) detected.value.architecture = 'x86' } catch { /* privacy settings may block the hint */ } }
async function checkConnection() { try { await probeImage(`https://github.com/favicon.ico?release-check=${Date.now()}`, 3000); connection.value = 'direct' } catch { connection.value = 'finding-mirror'; selectedMirror.value = await findFastestMirror(); connection.value = selectedMirror.value ? 'proxy' : 'unavailable' } }
async function loadRelease() {
  try {
    let response
    try {
      response = await fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } })
    } catch {
      selectedMirror.value = await findFastestMirror()
      if (!selectedMirror.value) throw new Error('GitHub and mirrors unavailable')
      connection.value = 'proxy'
      response = await fetch(mirrorDownloadUrl(selectedMirror.value, API_URL), { headers: { Accept: 'application/vnd.github+json' } })
    }
    if (!response.ok && !selectedMirror.value) {
      selectedMirror.value = await findFastestMirror()
      if (selectedMirror.value) {
        connection.value = 'proxy'
        response = await fetch(mirrorDownloadUrl(selectedMirror.value, API_URL), { headers: { Accept: 'application/vnd.github+json' } })
      }
    }
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
    const data = await response.json()
    if (!data || !Array.isArray(data.assets)) throw new Error('Invalid release response')
    release.value = data
    state.value = 'ready'
    if (connection.value !== 'proxy') await checkConnection()
  } catch (error) {
    console.warn('[LatestReleaseCard] Failed to load latest release', error)
    state.value = 'error'
  }
}
onMounted(async () => { detectPlatform(); await detectArchitectureHint(); await loadRelease() })
</script>

<template>
  <article v-if="state === 'loading'" class="release-card release-card--loading" aria-live="polite"><p class="release-card__eyebrow">{{ t.latest }}</p><p>{{ t.loading }}</p></article>
  <article v-else-if="state === 'error'" class="release-card release-card--error" aria-live="polite"><p class="release-card__eyebrow">{{ t.latest }}</p><p>{{ t.error }}</p><a class="VPButton medium brand no-icon" :href="RELEASES_URL" target="_blank" rel="noreferrer">{{ t.allReleases }}</a></article>
  <article v-else class="release-card" aria-live="polite">
    <div class="release-card__header"><div><p class="release-card__eyebrow">{{ t.latest }}</p><h2>{{ releaseName }}</h2><p class="release-card__meta">{{ t.version }} {{ release.tag_name }}<span v-if="formattedDate"> · {{ t.published }} {{ formattedDate }}</span></p></div></div>
    <p class="release-card__hint">{{ currentPlatform ? t.downloadHint : t.detectUnknown }}</p>
    <div v-if="recommendedAsset" class="release-card__downloads release-card__downloads--recommended"><a class="release-card__button release-card__button--recommended no-icon" :href="downloadUrl(recommendedAsset)" target="_blank" rel="noreferrer"><span><strong>{{ t.recommended }} · {{ assetLabel(recommendedAsset) }}</strong><small>{{ recommendedAsset.name }}</small></span><span class="release-card__download-icon" aria-hidden="true">↓</span></a></div>
    <p v-else class="release-card__meta">{{ t.unavailable }}</p>
    <details v-if="otherAssets.length" class="release-card__alternatives"><summary>{{ t.otherDownloads }} <span>({{ otherAssets.length }})</span></summary><div class="release-card__downloads"><a v-for="asset in otherAssets" :key="asset.id || asset.name" class="release-card__button no-icon" :href="downloadUrl(asset)" target="_blank" rel="noreferrer"><span><strong>{{ assetLabel(asset) }}</strong><small>{{ asset.name }}</small></span><span class="release-card__download-icon" aria-hidden="true">↓</span></a></div></details>
    <p class="release-card__network" :class="{ 'is-warning': connection === 'unavailable' }" aria-live="polite"><span v-if="connection === 'checking'">{{ t.checking }}</span><span v-else-if="connection === 'finding-mirror'">{{ t.findingMirror }}</span><span v-else-if="connection === 'proxy'">{{ t.usingMirror }}<code>{{ selectedMirror }}</code></span><span v-else-if="connection === 'unavailable'">{{ t.unavailableNetwork }}</span><span v-else>{{ t.direct }}</span></p>
    <div class="release-card__footer"><a class="no-icon" :href="release.html_url || RELEASES_URL" target="_blank" rel="noreferrer">{{ t.releaseNotes }}</a></div>
  </article>
</template>
