---
layout: home

hero:
  name: GitHub 網盤
  text: 網盤新紀元
  tagline: 在一個清爽的桌面應用程式中儲存、整理和分享檔案。毋須學習 Git 指令。
  image:
    src: /icon.png
    alt: GitHub 網盤應用程式圖示
  actions:
    - theme: brand
      text: 下載應用程式
      link: /zh-hk/download
    - theme: alt
      text: 查看使用方式
      link: /zh-hk/#how-it-works

features:
  - icon:
      src: /features/package.png
      alt: 包裹
      width: 48
      height: 48
    title: 主頁與網盤設定
    details: 建立網盤、開啟儲存庫、切換分支，並查看目前可用的檔案。
    link: /zh-hk/#storage
    linkText: 了解儲存方式
  - icon:
      src: /features/card-index-dividers.png
      alt: 檔案卡片
      width: 48
      height: 48
    title: 檔案瀏覽介面
    details: 瀏覽資料夾，上載、下載、重新命名、刪除檔案，並產生分享連結。
    link: /zh-hk/#file-management
    linkText: 查看檔案功能
  - icon:
      src: /features/shield.png
      alt: 盾牌
      width: 48
      height: 48
    title: 任務與傳輸介面
    details: 查看進度、暫停或繼續任務，拆分大型檔案並自動驗證下載結果。
    link: /zh-hk/#transfers
    linkText: 查看傳輸功能
  - icon:
      src: /features/locked-with-key.png
      alt: 帶鑰匙的鎖
      width: 48
      height: 48
    title: 登入與權限介面
    details: 公開網盤可唯讀瀏覽，也可以透過 GitHub App 選擇私有儲存庫。
    link: /zh-hk/#access
    linkText: 查看授權方式
  - icon:
      src: /features/desktop-computer.png
      alt: 桌面電腦
      width: 48
      height: 48
    title: 設定與桌面功能
    details: 設定主題、下載目錄、系統匣、自動更新和介面語言。
    link: /zh-hk/#desktop
    linkText: 查看桌面功能
---

<section class="home-intro" aria-labelledby="what-is-github-netdisk">
<p class="home-eyebrow">更簡單地使用 GitHub</p>
<h2 id="what-is-github-netdisk">開啟主頁，就能了解它能做甚麼</h2>
<p>GitHub 網盤把 GitHub 儲存庫（用來存放檔案的專案空間）變成一個熟悉的桌面網盤。GitHub 負責保存資料，應用程式負責提供資料夾、檔案操作和傳輸任務。</p>
<p>你不需要學習 Git，也不用使用命令列。下載並安裝應用程式、選擇網盤，就可以開始管理檔案。</p>
</section>

<section class="home-capabilities" aria-labelledby="capabilities">
<h2 id="capabilities" class="visually-hidden">GitHub 網盤功能</h2>

<article class="home-capability" id="storage">
  <div class="home-capability-copy">
    <p class="home-eyebrow">主頁與網盤設定</p>
    <h2>在主頁連接你的網盤</h2>
    <p>主頁用來建立網盤或開啟現有網盤。儲存庫就是 GitHub 上的專案資料夾，應用程式會將它顯示成可直接瀏覽的網盤。</p>
    <ul>
      <li>建立新的網盤，或開啟現有的相容網盤。</li>
      <li>需要查看另一套檔案時，可以切換分支。</li>
      <li>一眼看到目前連接的儲存庫和分支。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/package.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability home-capability--reverse" id="file-management">
  <div class="home-capability-copy">
    <p class="home-eyebrow">檔案瀏覽介面</p>
    <h2>在一個介面管理檔案</h2>
    <p>應用程式的操作方式接近普通桌面檔案管理器，即使剛接觸 GitHub，也能輕鬆完成常見任務。</p>
    <ul>
      <li>上載、下載、重新命名、刪除檔案，也可以換一個本機檔名儲存。</li>
      <li>建立資料夾，遞迴下載整個資料夾。</li>
      <li>為檔案產生可分享的網頁下載連結。</li>
      <li>無需登入即可瀏覽公開網盤；修改內容需要寫入權限。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/card-index-dividers.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability" id="transfers">
  <div class="home-capability-copy">
    <p class="home-eyebrow">任務與傳輸介面</p>
    <h2>查看每個上載和下載任務</h2>
    <p>GitHub 網盤會處理大型檔案傳輸中麻煩的部分，並在「任務」頁面顯示進度。</p>
    <ul>
      <li>超過 1.9 GiB 的檔案會自動拆分為有序分片。</li>
      <li>上載和下載任務都可以暫停、繼續或取消。</li>
      <li>下載後自動合併，並使用 SHA-256 驗證完整性。</li>
      <li>公開儲存庫可使用最快鏡像或 aria2；無法使用時改用內建下載器。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/shield.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability home-capability--reverse" id="access">
  <div class="home-capability-copy">
    <p class="home-eyebrow">登入與權限介面</p>
    <h2>在帳戶頁面管理存取權限</h2>
    <p>先從最簡單的方式開始，需要更多權限時再逐步加入。</p>
    <ul>
      <li>公開儲存庫可以用唯讀模式瀏覽。</li>
      <li>透過 GitHub App 授權，選擇允許存取的私有儲存庫。</li>
      <li>只有在相容性需要時，才使用 Personal Access Token。</li>
      <li>憑據保存在作業系統的安全憑據庫中。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/locked-with-key.png" alt="" width="180" height="180"></div>
</article>

<article class="home-capability" id="desktop">
  <div class="home-capability-copy">
    <p class="home-eyebrow">設定與桌面功能</p>
    <h2>按你的習慣調整應用程式</h2>
    <p>該有的設定都在，但不會讓複雜的細節打擾你的日常工作。</p>
    <ul>
      <li>淺色和深色主題、支援環境中的雲母效果，以及高 DPI 縮放。</li>
      <li>系統匣、可設定的下載目錄和資料夾優先排序。</li>
      <li>自動檢查更新，以及用於預先填寫任務的應用程式連結。</li>
      <li>支援簡體中文、繁體中文和英文介面。</li>
    </ul>
  </div>
  <div class="home-capability-art" aria-hidden="true"><img src="/features/desktop-computer.png" alt="" width="180" height="180"></div>
</article>
</section>

<section class="home-how-it-works" aria-labelledby="how-it-works">
<p class="home-eyebrow">幾分鐘即可開始</p>
<h2 id="how-it-works">四步開始使用</h2>
<div class="home-steps">
  <article class="home-step"><span class="home-step-number" aria-hidden="true">1</span><h3>下載與安裝</h3><p>前往<a href="/zh-hk/download">下載頁面</a>取得適合你電腦的 GitHub 網盤，安裝完成後開啟應用程式。</p></article>
  <article class="home-step"><span class="home-step-number" aria-hidden="true">2</span><h3>登入，或直接瀏覽</h3><p>瀏覽公開網盤，或登入一次並選擇應用程式可以存取的私有儲存庫。</p></article>
  <article class="home-step"><span class="home-step-number" aria-hidden="true">3</span><h3>管理你的檔案</h3><p>在應用程式中建立資料夾，上載和下載檔案，切換分支。</p></article>
  <article class="home-step"><span class="home-step-number" aria-hidden="true">4</span><h3>放心分享</h3><p>產生下載連結，讓應用程式自動驗證大型檔案傳輸。</p></article>
</div>
</section>

<section class="home-audience" aria-labelledby="made-for">
<h2 id="made-for">開源，也把限制說清楚</h2>
<p>GitHub 網盤適合保存個人資料、項目檔案，或在不同電腦之間分享版本。項目以 GPL-3.0 授權條款開源。儲存空間、流量和 API 呼叫次數仍由 GitHub 的服務條款與配額決定，應用程式不會繞過這些限制。</p>
</section>
