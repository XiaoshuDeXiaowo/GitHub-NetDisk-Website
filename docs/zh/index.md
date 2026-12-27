---
layout: home

hero:
  name: GitHub 网盘
  text: 网盘新纪元
  tagline: 在一个清爽的桌面应用中存储、整理和分享文件。不需要学习 Git 命令。
  image:
    src: /icon.png
    alt: GitHub 网盘应用图标
  actions:
    - theme: brand
      text: 下载应用
      link: /zh/download
    - theme: alt
      text: 查看使用方式
      link: /zh/#how-it-works

features:
  - icon:
      src: /features/package.png
      alt: 包裹
      width: 48
      height: 48
    title: 主页与网盘设置
    details: 创建网盘、打开仓库、切换分支，并查看当前可用的文件。
    link: /zh/#storage
    linkText: 了解存储方式
  - icon:
      src: /features/card-index-dividers.png
      alt: 文件卡片
      width: 48
      height: 48
    title: 文件浏览界面
    details: 浏览文件夹，上传、下载、重命名、删除文件，并生成分享链接。
    link: /zh/#file-management
    linkText: 查看文件功能
  - icon:
      src: /features/shield.png
      alt: 盾牌
      width: 48
      height: 48
    title: 任务与传输界面
    details: 查看进度、暂停或继续任务，拆分大文件并自动校验下载结果。
    link: /zh/#transfers
    linkText: 查看传输功能
  - icon:
      src: /features/locked-with-key.png
      alt: 带钥匙的锁
      width: 48
      height: 48
    title: 登录与权限界面
    details: 公开网盘可只读浏览，也可以通过 GitHub App 选择私有仓库。
    link: /zh/#access
    linkText: 查看授权方式
  - icon:
      src: /features/desktop-computer.png
      alt: 台式电脑
      width: 48
      height: 48
    title: 设置与桌面功能
    details: 设置主题、下载目录、系统托盘、自动更新和界面语言。
    link: /zh/#desktop
    linkText: 查看桌面功能
---

<section class="home-intro" aria-labelledby="what-is-github-netdisk">
<p class="home-eyebrow">更简单地使用 GitHub</p>
<h2 id="what-is-github-netdisk">打开首页，就能了解它能做什么</h2>
<p>GitHub 网盘把 GitHub 仓库（一个用来存放文件的项目空间）变成一个熟悉的桌面网盘。GitHub 负责保存数据，应用负责提供文件夹、文件操作和传输任务。</p>
<p>你不需要学习 Git，也不用使用命令行。下载安装应用、选择网盘，就可以开始管理文件。</p>
</section>

<section class="home-capabilities" aria-labelledby="capabilities">
<h2 id="capabilities" class="visually-hidden">GitHub 网盘功能</h2>

<article class="home-capability" id="storage">
  <div class="home-capability-copy">
    <p class="home-eyebrow">主页与网盘设置</p>
    <h2>在主页连接你的网盘</h2>
    <p>主页用于创建网盘或打开已有网盘。仓库就是 GitHub 上的项目文件夹，应用会把它显示成可以直接浏览的网盘。</p>
    <ul>
      <li>创建新的网盘，或打开已有的兼容网盘。</li>
      <li>需要查看另一套文件时，可以切换分支。</li>
      <li>一眼看到当前连接的仓库和分支。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/package.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability home-capability--reverse" id="file-management">
  <div class="home-capability-copy">
    <p class="home-eyebrow">文件浏览界面</p>
    <h2>在一个界面管理文件</h2>
    <p>应用的操作方式接近普通桌面文件管理器，即使刚接触 GitHub，也能轻松完成常见任务。</p>
    <ul>
      <li>上传、下载、重命名、删除文件，也可以换一个本地文件名保存。</li>
      <li>创建文件夹，递归下载整个文件夹。</li>
      <li>为文件生成可分享的网页下载链接。</li>
      <li>无需登录即可浏览公开网盘；修改内容需要写入权限。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/card-index-dividers.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability" id="transfers">
  <div class="home-capability-copy">
    <p class="home-eyebrow">任务与传输界面</p>
    <h2>查看每个上传和下载任务</h2>
    <p>GitHub 网盘会处理大文件传输中麻烦的部分，并在“任务”页面显示进度。</p>
    <ul>
      <li>超过 1.9 GiB 的文件会自动拆分为有序分片。</li>
      <li>上传和下载任务都可以暂停、继续或取消。</li>
      <li>下载后自动合并，并使用 SHA-256 校验完整性。</li>
      <li>公开仓库可使用最快镜像或 aria2；不可用时回退到内置下载器。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/shield.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability home-capability--reverse" id="access">
  <div class="home-capability-copy">
    <p class="home-eyebrow">登录与权限界面</p>
    <h2>在账号页面管理访问权限</h2>
    <p>先从最简单的方式开始，需要更多权限时再逐步添加。</p>
    <ul>
      <li>公开仓库可以用只读模式浏览。</li>
      <li>通过 GitHub App 授权，选择允许访问的私有仓库。</li>
      <li>只有在兼容性需要时，才使用 Personal Access Token。</li>
      <li>凭据保存在操作系统的安全凭据库中。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/locked-with-key.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability" id="desktop">
  <div class="home-capability-copy">
    <p class="home-eyebrow">设置与桌面功能</p>
    <h2>按你的习惯调整应用</h2>
    <p>该有的设置都在，但不会让复杂的细节打扰你的日常工作。</p>
    <ul>
      <li>浅色和深色主题、支持环境中的云母效果，以及高 DPI 缩放。</li>
      <li>系统托盘、可设置的下载目录和文件夹优先排序。</li>
      <li>自动检查更新，以及用于预先填写任务的应用链接。</li>
      <li>支持简体中文、繁体中文和英文界面。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/desktop-computer.png" alt="" width="180" height="180"></div>
</article>
</section>

<section class="home-how-it-works" aria-labelledby="how-it-works">
<p class="home-eyebrow">几分钟即可开始</p>
<h2 id="how-it-works">四步开始使用</h2>
<div class="home-steps">
  <article class="home-step"><span class="home-step-number" aria-hidden="true">1</span><h3>下载并安装</h3><p>前往<a href="/zh/download">下载页面</a>获取适合你电脑的 GitHub 网盘，安装完成后打开应用。</p></article>
  <article class="home-step"><span class="home-step-number" aria-hidden="true">2</span><h3>登录，或直接浏览</h3><p>浏览公开网盘，或登录一次并选择应用可以访问的私有仓库。</p></article>
  <article class="home-step"><span class="home-step-number" aria-hidden="true">3</span><h3>管理你的文件</h3><p>在应用中创建文件夹，上传和下载文件，切换分支。</p></article>
  <article class="home-step"><span class="home-step-number" aria-hidden="true">4</span><h3>放心分享</h3><p>生成下载链接，让应用自动校验大文件传输。</p></article>
</div>
</section>

<section class="home-audience" aria-labelledby="made-for">
<h2 id="made-for">开源，也把限制说清楚</h2>
<p>GitHub 网盘适合保存个人资料、项目文件，或在不同电脑之间分享版本。项目基于 GPL-3.0 开源。存储空间、流量和 API 调用次数仍由 GitHub 的服务条款与配额决定，应用不会绕过这些限制。</p>
</section>
