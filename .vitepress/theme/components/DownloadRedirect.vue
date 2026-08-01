<script setup>
import { computed, onMounted, reactive, ref } from 'vue'

const props = defineProps({
  locale: { type: String, default: 'en' },
})

const MAX_BROWSER_DOWNLOAD_SIZE = 1900 * 1024 * 1024
const MIRROR_PROBE_TARGET = 'https://github.com/vitejs/vite/raw/main/docs/public/logo.svg'
// Snapshot of hubporg/ghproxy-next components/nodes.ts (2026-07-21).
const GITHUB_MIRRORS = [
  'gh.dpik.top',
  'github.tbap.top',
  'ghfile.geekertao.top',
  'ghproxy.net',
  'gh-proxy.com',
  'gh-proxy.net',
  'cdn.gh-proxy.com',
  'github.dpik.top',
  'j.1lin.dpdns.org',
  'github.starrlzy.cn',
  'github-proxy.memory-echoes.cn',
  'git.yylx.win',
  'ghm.078465.xyz',
  'gh.927223.xyz',
  'ghf.无名氏.top',
  'gh.felicity.ac.cn',
  'gh.bugdey.us.kg',
  'cdn.akaere.online',
  'jiashu.1win.eu.org',
  'tvv.tw',
  'j.1win.ggff.net',
  'gitproxy.127731.xyz',
  'gh.inkchills.cn',
  'gh.catmak.name',
  'gh.b52m.cn',
  'down.mxw.xx.kg',
  'down.mxw.qzz.io',
  'github.mxw.qzz.io',
  'gh.acmsz.top',
  'gh.jjj.gv.uy',
  'slink.ltd',
  'github.tmby.shop',
  'ghpr.cc',
  'gh.tryxd.cn',
  'gitproxy.click',
  'github.chenc.dev',
  'gh.ddlc.top',
  'gitproxy.mrhjx.cn',
  'gh.sixyin.com',
  'gh.monlor.com',
  'ghpxy.hwinzniej.top',
  'git.669966.xyz',
  'ghfast.top',
  'gh.jasonzeng.dev',
  'github.geekery.cn',
  'gp.zkitefly.eu.org',
  'fastgit.cc',
  'ghproxy.1888866.xyz',
  'ghp.arslantu.xyz',
  'github.ednovas.xyz',
  'ghproxy.imciel.com',
  'ghproxy.cxkpro.top',
  'github.xxlab.tech',
  'gh.idayer.com',
  'free.cn.eu.org',
  'gh.chjina.com',
  'ghp.keleyaa.com',
  'proxy.yaoyaoling.net',
  'ghproxy.monkeyray.net',
  'gh.noki.icu',
  'g.blfrp.cn',
  'githubdog.com',
  'gh.meali.top',
  '777.z321.cc.cd',
  'gg.z321.cc.cd',
  'g.z321.cc.cd',
  'js.jiangss.shop',
  'gap.andyjin.website',
  'gh.my-website.ccwu.cc',
  'github.ikgy.top',
  'gh.07150721.xyz',
  'cfgh.ikgy.top',
  'xsadwsd.kdns.fr',
  'gh.ruan.dpdns.org',
]

const messages = {
  en: {
    eyebrow: 'GitHub NetDisk',
    title: 'Your file is ready',
    subtitle: 'Review the details and choose a download method.',
    repository: 'Repository',
    branch: 'Branch',
    path: 'File path',
    filename: 'File name',
    size: 'File size',
    appButton: 'Download with GitHub NetDisk',
    browserButton: 'Browser download',
    mirrorOption: 'Use the fastest mirror',
    mirrorDescription: 'When enabled, browser downloads always use the fastest available mirror.',
    checking: 'Checking GitHub…',
    findingMirror: 'Testing mirrors…',
    directTitle: 'Direct download available',
    direct: 'GitHub is reachable. Browser download will use the original GitHub link.',
    accelerated: 'Fastest mirror:',
    githubUnavailable: 'GitHub is unavailable. Enable mirrors or use the app instead.',
    noMirror: 'GitHub and all mirrors are unavailable. Use the app instead.',
    largeFile: 'This file is split across assets. Use the app to download and merge it.',
    appHint: 'GitHub NetDisk must be installed. Confirm the task after it opens.',
    invalidTitle: 'Invalid download link',
    invalidText: 'Return to the file list and create a new link.',
    missing: 'Invalid parameters:',
    privacy: 'Connectivity checks send no repository or file data.',
    unknown: 'Unknown',
  },
  zh: {
    eyebrow: 'GitHub 网盘',
    title: '文件已就绪',
    subtitle: '核对信息，选择下载方式。',
    repository: '仓库',
    branch: '分支',
    path: '文件路径',
    filename: '文件名',
    size: '文件大小',
    appButton: '用 GitHub 网盘下载',
    browserButton: '浏览器下载',
    mirrorOption: '使用最快镜像',
    mirrorDescription: '开启后，浏览器下载始终使用测速最快的镜像站。',
    checking: '检测 GitHub 连接…',
    findingMirror: 'GitHub 连接失败，正在测速镜像…',
    directTitle: '可直接下载',
    direct: 'GitHub 连接正常，浏览器下载将使用 GitHub 原始链接。',
    accelerated: '使用最快镜像：',
    githubUnavailable: 'GitHub 暂时无法连接，请启用镜像站或改用应用下载。',
    noMirror: 'GitHub 与镜像均不可用，请改用应用下载。',
    largeFile: '文件已分片，请使用应用下载并自动合并。',
    appHint: '需安装 GitHub 网盘；打开应用后确认任务。',
    invalidTitle: '下载链接无效',
    invalidText: '请返回文件列表，重新生成链接。',
    missing: '无效参数：',
    privacy: '连接检测不含仓库或文件信息。',
    unknown: '未知',
  },
  'zh-hk': {
    eyebrow: 'GitHub 網盤',
    title: '檔案已就緒',
    subtitle: '核對資料，選擇下載方式。',
    repository: '儲存庫',
    branch: '分支',
    path: '檔案路徑',
    filename: '檔案名稱',
    size: '檔案大小',
    appButton: '用 GitHub 網盤下載',
    browserButton: '瀏覽器下載',
    mirrorOption: '使用最快鏡像',
    mirrorDescription: '開啟後，瀏覽器下載一律使用測速最快的鏡像站。',
    checking: '檢查 GitHub 連線…',
    findingMirror: 'GitHub 無法連線，正在測速鏡像…',
    directTitle: '可直接下載',
    direct: 'GitHub 連線正常，瀏覽器下載將使用 GitHub 原始連結。',
    accelerated: '使用最快鏡像：',
    githubUnavailable: 'GitHub 暫時無法連線，請啟用鏡像站或改用應用程式下載。',
    noMirror: 'GitHub 與鏡像均無法使用，請改用應用程式下載。',
    largeFile: '檔案已分割，請使用應用程式下載並自動合併。',
    appHint: '需安裝 GitHub 網盤；開啟應用程式後確認任務。',
    invalidTitle: '下載連結無效',
    invalidText: '請返回檔案列表，重新產生連結。',
    missing: '無效參數：',
    privacy: '連線檢查不含儲存庫或檔案資料。',
    unknown: '未知',
  },
}

const t = computed(() => messages[props.locale] || messages.en)
const state = ref('loading')
const connection = ref('checking')
const useMirrors = ref(false)
const selectedMirror = ref('')
const invalid = ref([])
const file = reactive({
  repo: '',
  branch: 'main',
  path: '',
  filename: '',
  origin: '',
  size: 0,
})

const isBrowserDownloadAvailable = computed(
  () => state.value === 'ready' && file.size < MAX_BROWSER_DOWNLOAD_SIZE,
)

const appLink = computed(() => {
  const uri = `${file.repo}@${file.branch}${file.path}`
  return `github-netdisk://new-task/download/repo/?uri=${encodeURIComponent(uri)}&filename=${encodeURIComponent(file.filename)}`
})

function sanitizeAssetName(assetName) {
  const sanitized = assetName.replace(/\p{Script=Han}/gu, '').trim()
  if (!sanitized || /^\.+$/.test(sanitized)) return 'default'
  return sanitized.startsWith('.') ? `default${sanitized}` : sanitized
}

const directDownloadLink = computed(() => {
  const separator = file.origin.lastIndexOf('/')
  if (separator < 1 || separator === file.origin.length - 1) return ''
  const tag = file.origin.slice(0, separator)
  const asset = sanitizeAssetName(file.origin.slice(separator + 1))
  return `https://github.com/${file.repo}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(asset)}`
})

const browserLink = computed(() => {
  if (!directDownloadLink.value) return ''
  return connection.value === 'proxy'
    ? `https://${selectedMirror.value}/${directDownloadLink.value}`
    : directDownloadLink.value
})

const browserLinkReady = computed(
  () => isBrowserDownloadAvailable.value && ['direct', 'proxy'].includes(connection.value),
)

const formattedSize = computed(() => {
  if (!Number.isFinite(file.size) || file.size < 0) return t.value.unknown
  if (file.size === 0) return '0 B'
  const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB']
  const exponent = Math.min(Math.floor(Math.log(file.size) / Math.log(1024)), units.length - 1)
  const value = file.size / 1024 ** exponent
  return `${new Intl.NumberFormat(props.locale === 'zh-hk' ? 'zh-HK' : props.locale, { maximumFractionDigits: 2 }).format(value)} ${units[exponent]}`
})

function parseParameters() {
  const query = new URLSearchParams(window.location.search)
  file.repo = (query.get('repo') || '').trim().replace(/^\/+|\/+$/g, '')
  file.branch = (query.get('branch') || 'main').trim()
  file.path = (query.get('path') || '').trim()
  file.filename = (query.get('filename') || '').trim()
  file.origin = (query.get('origin') || '').trim().replace(/^\/+/, '')

  const rawSize = query.get('size')
  file.size = rawSize !== null && /^\d+$/.test(rawSize) ? Number(rawSize) : Number.NaN

  const errors = []
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(file.repo)) errors.push('repo')
  if (!file.branch || /[/?#&\s]/.test(file.branch)) errors.push('branch')
  if (!file.path.startsWith('/') || /[\u0000-\u001f]/.test(file.path)) errors.push('path')
  if (!file.filename || /[\u0000-\u001f]/.test(file.filename)) errors.push('filename')
  if (file.origin.lastIndexOf('/') < 1 || /[\u0000-\u001f]/.test(file.origin)) errors.push('origin')
  if (!Number.isSafeInteger(file.size) || file.size < 0) errors.push('size')

  invalid.value = errors
  state.value = errors.length ? 'error' : 'ready'
}

function probeImage(url, timeout = 4000) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const started = performance.now()
    const timer = window.setTimeout(() => {
      image.src = ''
      reject(new Error('timeout'))
    }, timeout)
    image.onload = () => {
      window.clearTimeout(timer)
      resolve(performance.now() - started)
    }
    image.onerror = () => {
      window.clearTimeout(timer)
      reject(new Error('unreachable'))
    }
    image.src = url
  })
}

function findFastestMirror() {
  const stamp = Date.now()
  return new Promise((resolve) => {
    let settled = false
    let remaining = GITHUB_MIRRORS.length
    for (const mirror of GITHUB_MIRRORS) {
      const probeUrl = `https://${mirror}/${MIRROR_PROBE_TARGET}?mirror-check=${stamp}`
      probeImage(probeUrl, 5000).then(() => {
        if (!settled) {
          settled = true
          resolve(mirror)
        }
      }).catch(() => {
        remaining -= 1
        if (!settled && remaining === 0) resolve('')
      })
    }
  })
}

let connectionCheckId = 0

async function connectToFastestMirror(checkId = ++connectionCheckId) {
  if (state.value !== 'ready' || !isBrowserDownloadAvailable.value) return

  connection.value = 'finding-mirror'
  selectedMirror.value = ''
  const mirror = await findFastestMirror()
  if (checkId !== connectionCheckId) return
  selectedMirror.value = mirror
  connection.value = mirror ? 'proxy' : 'unavailable'
}

async function connectToGithub({ fallbackToMirror = false } = {}) {
  const checkId = ++connectionCheckId
  if (state.value !== 'ready' || !isBrowserDownloadAvailable.value) return

  connection.value = 'checking'
  selectedMirror.value = ''

  try {
    await probeImage(`https://github.com/favicon.ico?connectivity-check=${Date.now()}`, 3000)
    if (checkId !== connectionCheckId) return
    useMirrors.value = false
    connection.value = 'direct'
  } catch {
    if (checkId !== connectionCheckId) return

    if (!fallbackToMirror) {
      connection.value = 'github-unavailable'
      return
    }

    useMirrors.value = true
    await connectToFastestMirror(checkId)
  }
}

function toggleMirrors() {
  useMirrors.value = !useMirrors.value
  if (useMirrors.value) {
    connectToFastestMirror()
  } else {
    connectToGithub()
  }
}

onMounted(async () => {
  parseParameters()
  await connectToGithub({ fallbackToMirror: true })
})
</script>

<template>
  <div class="redirect-page">
    <section v-if="state === 'error'" class="redirect-card redirect-error" aria-labelledby="redirect-error-title">
      <div class="redirect-icon error-icon" aria-hidden="true">!</div>
      <h1 id="redirect-error-title">{{ t.invalidTitle }}</h1>
      <p>{{ t.invalidText }}</p>
      <div class="parameter-error"><strong>{{ t.missing }}</strong> {{ invalid.join(', ') }}</div>
    </section>

    <section v-else class="redirect-card" aria-labelledby="redirect-title">
      <header class="redirect-header">
        <div class="redirect-brand">
          <img src="/icon.png" alt="" />
          <p class="redirect-eyebrow">{{ t.eyebrow }}</p>
        </div>
        <div class="redirect-intro">
          <h1 id="redirect-title">{{ t.title }}</h1>
          <p class="redirect-subtitle">{{ t.subtitle }}</p>
        </div>
      </header>

      <dl class="file-details">
        <div><dt>{{ t.filename }}</dt><dd>{{ file.filename || '—' }}</dd></div>
        <div><dt>{{ t.size }}</dt><dd>{{ state === 'loading' ? '—' : formattedSize }}</dd></div>
        <div><dt>{{ t.repository }}</dt><dd>{{ file.repo || '—' }}</dd></div>
        <div><dt>{{ t.branch }}</dt><dd>{{ file.branch || '—' }}</dd></div>
        <div class="detail-wide"><dt>{{ t.path }}</dt><dd>{{ file.path || '—' }}</dd></div>
      </dl>

      <div class="download-actions">
        <a
          class="redirect-button primary"
          :class="{ disabled: state !== 'ready' }"
          :href="state === 'ready' ? appLink : undefined"
          :aria-disabled="state !== 'ready'"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 20h14" /></svg>
          {{ t.appButton }}
        </a>
        <a
          class="redirect-button secondary"
          :class="{ disabled: !browserLinkReady }"
          :href="browserLinkReady ? browserLink : undefined"
          :download="file.filename || undefined"
          :aria-disabled="!browserLinkReady"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM4 9h16M8 15h8" /></svg>
          {{ t.browserButton }}
        </a>
      </div>

      <div class="mirror-option" :class="{ disabled: !isBrowserDownloadAvailable }">
        <span class="mirror-option-copy">
          <strong>{{ t.mirrorOption }}</strong>
          <span>{{ t.mirrorDescription }}</span>
        </span>
        <button
          type="button"
          class="mirror-switch"
          role="switch"
          :aria-checked="useMirrors"
          :aria-label="t.mirrorOption"
          :disabled="!isBrowserDownloadAvailable"
          @click="toggleMirrors"
        >
          <span aria-hidden="true" />
        </button>
      </div>

      <div
        class="redirect-status"
        :class="{ 'is-success': connection === 'direct' && isBrowserDownloadAvailable }"
        aria-live="polite"
      >
        <template v-if="state === 'ready' && !isBrowserDownloadAvailable">
          <span class="status-mark warning" aria-hidden="true">i</span><span>{{ t.largeFile }}</span>
        </template>
        <template v-else-if="connection === 'checking'">
          <span class="status-spinner" aria-hidden="true" /><span>{{ t.checking }}</span>
        </template>
        <template v-else-if="connection === 'finding-mirror'">
          <span class="status-spinner" aria-hidden="true" /><span>{{ t.findingMirror }}</span>
        </template>
        <template v-else-if="connection === 'proxy'">
          <span class="status-mark warning" aria-hidden="true">i</span><span>{{ t.accelerated }} <code>{{ selectedMirror }}</code></span>
        </template>
        <template v-else-if="connection === 'github-unavailable'">
          <span class="status-mark warning" aria-hidden="true">i</span><span>{{ t.githubUnavailable }}</span>
        </template>
        <template v-else-if="connection === 'unavailable'">
          <span class="status-mark warning" aria-hidden="true">i</span><span>{{ t.noMirror }}</span>
        </template>
        <template v-else>
          <span class="status-mark success" aria-hidden="true">✓</span>
          <span class="status-copy"><strong>{{ t.directTitle }}</strong><span>{{ t.direct }}</span></span>
        </template>
      </div>

      <p class="redirect-hint">{{ t.appHint }}</p>
      <p class="redirect-privacy">{{ t.privacy }}</p>
    </section>
  </div>
</template>

<style scoped>
.redirect-page {
  width: min(816px, 100%);
  margin: 0 auto;
  padding: 72px 24px 96px;
}

.redirect-card {
  width: 100%;
}

.redirect-header { min-width: 0; }
.redirect-brand { display: flex; align-items: center; gap: 14px; }
.redirect-brand img { width: 52px; height: 52px; border-radius: 11px; }
.redirect-eyebrow { margin: 0; color: var(--vp-c-brand-1); font-size: 17px; line-height: 1.4; font-weight: 600; }
.redirect-intro { margin-top: 26px; max-width: 640px; }
.redirect-card h1 { margin: 0; border: 0; color: var(--vp-c-text-1); font-size: 40px; line-height: 1.2; letter-spacing: -.025em; }
.redirect-subtitle { margin: 12px 0 0; color: var(--vp-c-text-2); font-size: 17px; line-height: 1.65; }

.file-details { display: grid; grid-template-columns: 1fr 1fr; gap: 0; margin: 40px 0 0; overflow: hidden; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); }
.file-details > div { min-width: 0; padding: 14px 16px; border-bottom: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); }
.file-details > div:nth-child(odd):not(.detail-wide) { border-right: 1px solid var(--vp-c-divider); }
.file-details .detail-wide { grid-column: 1 / -1; }
.file-details > div:last-child { border-bottom: 0; }
.file-details dt { margin-bottom: 4px; color: var(--vp-c-text-2); font-size: 12px; font-weight: 600; }
.file-details dd { margin: 0; overflow-wrap: anywhere; color: var(--vp-c-text-1); font-family: var(--vp-font-family-mono); font-size: 13px; line-height: 1.5; }

.download-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
.redirect-button { min-height: 40px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 20px; border: 1px solid transparent; border-radius: 20px; font-size: 14px; font-weight: 600; text-align: center; text-decoration: none; transition: color .2s, background-color .2s, border-color .2s; }
.redirect-button svg { flex: 0 0 auto; width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.redirect-button.primary { color: var(--vp-button-brand-text); border-color: var(--vp-button-brand-border); background: var(--vp-button-brand-bg); }
.redirect-button.primary:not(.disabled):hover { color: var(--vp-button-brand-hover-text); border-color: var(--vp-button-brand-hover-border); background: var(--vp-button-brand-hover-bg); }
.redirect-button.secondary { color: var(--vp-button-alt-text); border-color: var(--vp-button-alt-border); background: var(--vp-button-alt-bg); }
.redirect-button.secondary:not(.disabled):hover { color: var(--vp-button-alt-hover-text); border-color: var(--vp-button-alt-hover-border); background: var(--vp-button-alt-hover-bg); }
.redirect-button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.redirect-button.disabled { opacity: .48; cursor: not-allowed; pointer-events: none; }

.mirror-option { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 20px; padding: 13px 16px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-soft); }
.mirror-option.disabled { opacity: .55; }
.mirror-option-copy { display: grid; min-width: 0; gap: 2px; color: var(--vp-c-text-2); font-size: 12px; line-height: 1.5; }
.mirror-option-copy strong { color: var(--vp-c-text-1); font-size: 13px; font-weight: 600; }
.mirror-switch { position: relative; flex: 0 0 auto; width: 44px; height: 24px; padding: 2px; border: 1px solid var(--vp-c-divider); border-radius: 999px; background: var(--vp-c-bg); cursor: pointer; transition: border-color .2s, background-color .2s; }
.mirror-switch > span { display: block; width: 18px; height: 18px; border-radius: 50%; background: var(--vp-c-text-3); transition: transform .2s, background-color .2s; }
.mirror-switch[aria-checked='true'] { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-1); }
.mirror-switch[aria-checked='true'] > span { transform: translateX(20px); background: #fff; }
.mirror-switch:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.mirror-switch:disabled { cursor: not-allowed; }

.redirect-status { display: flex; align-items: flex-start; gap: 10px; margin-top: 12px; padding: 14px 16px; border-left: 4px solid var(--vp-c-brand-1); border-radius: 8px; color: var(--vp-c-text-2); background: var(--vp-custom-block-info-bg); font-size: 13px; line-height: 1.55; }
.redirect-status.is-success { border-left-color: var(--vp-c-success-1); background: var(--vp-custom-block-tip-bg); }
.redirect-status code { color: var(--vp-c-text-code); }
.status-copy { display: grid; gap: 2px; }
.status-copy strong { color: var(--vp-c-text-1); font-weight: 600; }
.status-mark { flex: 0 0 auto; width: 17px; height: 17px; display: grid; place-items: center; margin-top: 1px; border-radius: 50%; font-size: 10px; font-weight: 800; }
.status-mark.success { color: #087648; background: rgba(16, 150, 86, .12); }
.status-mark.warning { color: #9a6400; background: rgba(221, 145, 0, .14); }
.status-spinner { flex: 0 0 auto; width: 15px; height: 15px; margin-top: 2px; border: 2px solid var(--vp-c-divider); border-top-color: var(--vp-c-brand-1); border-radius: 50%; animation: redirect-spin .7s linear infinite; }
.redirect-hint { margin: 22px 0 0; padding-top: 20px; border-top: 1px solid var(--vp-c-divider); color: var(--vp-c-text-2); font-size: 13px; line-height: 1.55; }
.redirect-privacy { margin: 5px 0 0; color: var(--vp-c-text-3); font-size: 11px; }

.redirect-error { padding: 24px; border-radius: 12px; border-left: 4px solid var(--vp-c-danger-1); background: var(--vp-custom-block-danger-bg); }
.error-icon { width: 32px; height: 32px; display: grid; place-items: center; margin-bottom: 16px; border-radius: 50%; color: var(--vp-c-danger-1); background: var(--vp-c-danger-soft); font-size: 17px; font-weight: 700; }
.redirect-error > p { color: var(--vp-c-text-2); }
.parameter-error { margin-top: 16px; color: var(--vp-c-text-2); font-size: 13px; }

@keyframes redirect-spin { to { transform: rotate(360deg); } }

@media (max-width: 640px) {
  .redirect-page { padding: 40px 20px 64px; }
  .redirect-brand { gap: 12px; }
  .redirect-brand img { width: 46px; height: 46px; border-radius: 10px; }
  .redirect-eyebrow { font-size: 16px; }
  .redirect-intro { margin-top: 22px; }
  .redirect-card h1 { font-size: 32px; }
  .redirect-subtitle { margin-top: 10px; font-size: 16px; }
  .file-details { margin-top: 32px; }
  .file-details { grid-template-columns: 1fr; }
  .file-details .detail-wide { grid-column: auto; }
  .file-details > div:nth-child(odd):not(.detail-wide) { border-right: 0; }
  .download-actions { display: grid; grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .redirect-button { transition: none; }
  .mirror-switch,
  .mirror-switch > span { transition: none; }
  .status-spinner { animation: none; border-color: var(--vp-c-brand-1); opacity: .7; }
}
</style>
