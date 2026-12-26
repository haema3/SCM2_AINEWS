import { readFile } from 'node:fs/promises';
import path from 'node:path';

export function createTemplates({ root, url, absoluteUrl, escapeHtml: e, slugify, formatDate, formatMonth, markdownToHtml, siteTitle, siteDescription }) {
  const icons = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h1m-1 7h1m-1 7h1"/>',
    sort: '<path d="M4 6h16M4 12h11M4 18h6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    external: '<path d="M7 17 17 7M7 7h10v10"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    spark: '<path d="m12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8z"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 1v5m6-5v5M9 18v5m6-5v5M1 9h5m-5 6h5m12-6h5m-5 6h5M10 10h4v4h-4z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6h14M5 18h14"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 11h18m-14 4h3m4 0h3"/>',
    book: '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    rss: '<circle cx="5" cy="19" r="1"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/>',
    moon: '<path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
  };
  const icon = (name, extra = '') => `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] ?? icons.spark}</svg>`;
  const nav = [['news', '/', 'AI 뉴스'], ['events', '/events/', 'AI 행사'], ['archive', '/categories/', '아카이브'], ['topics', '/tags/', '주제 탐색'], ['about', '/about/', '소개']];
  const cveWatchLink = 'href="https://haema3.github.io/cve-watch/" target="_blank" rel="noopener noreferrer"';
  const month = (post) => post.date.slice(5, 7);
  const year = (post) => post.date.slice(0, 4);
  const displayTitle = (post) => /^\d{2,4}년\s*\d{1,2}월\s*AI\s*News$/i.test(post.title)
    ? `${year(post)}년 ${Number(month(post))}월 AI 브리프`
    : post.title;

  const sticker = name => `<img class="sticker ${name}" src="${url('/assets/art/'+name+'.svg')}" alt="">`;
  const brandMark = `<svg class="brand-mark" viewBox="-1 -1 66 66" aria-hidden="true">
    <g stroke-linejoin="round" stroke-linecap="round">
      <g fill="#fff" stroke="#fff" stroke-width="6.6">
        <rect x="16" y="12" width="34" height="39" rx="8" transform="rotate(11 33 31.5)"/>
        <rect x="9" y="15" width="37" height="40" rx="8.5" transform="rotate(-6 27.5 35)"/>
      </g>
      <rect x="16" y="12" width="34" height="39" rx="8" transform="rotate(11 33 31.5)" fill="#ffda65" stroke="#191824" stroke-width="2.7"/>
      <g transform="rotate(-6 27.5 35)">
        <rect x="9" y="15" width="37" height="40" rx="8.5" fill="#fffdf7"/>
        <path d="M9 23.5A8.5 8.5 0 0 1 17.5 15h20A8.5 8.5 0 0 1 46 23.5v3H9Z" fill="#ff783c"/>
        <path d="M15 19.8h10" stroke="#ffd4bc" stroke-width="2.6" opacity=".9"/>
        <path d="M9 26.5h37" stroke="#191824" stroke-width="2.6"/>
        <rect x="15" y="32" width="12.5" height="11" rx="2.8" fill="#63bdff" stroke="#191824" stroke-width="2.3"/>
        <path d="M18.2 35.4h3.6" stroke="#dff3ff" stroke-width="2" opacity=".9"/>
        <path d="M31.5 34h8.5M31.5 40.5h8.5M15.5 48.5h24" stroke="#191824" stroke-width="3"/>
        <rect x="9" y="15" width="37" height="40" rx="8.5" fill="none" stroke="#191824" stroke-width="2.7"/>
      </g>
      <g class="brand-spark">
        <path d="M51 3.5Q52.8 11.4 59.5 13.2Q52.8 15 51 22.9Q49.2 15 42.5 13.2Q49.2 11.4 51 3.5Z" fill="#fff" stroke="#fff" stroke-width="6.4"/>
        <path d="M51 3.5Q52.8 11.4 59.5 13.2Q52.8 15 51 22.9Q49.2 15 42.5 13.2Q49.2 11.4 51 3.5Z" fill="#ffca28" stroke="#191824" stroke-width="2.5"/>
      </g>
    </g>
  </svg>`;
  const brand = `${brandMark}<span class="brand-word"><span class="brand-scm">SCM2</span> <em class="brand-ai">AI</em> <span class="brand-news">News</span></span>`;
  const issueArt = ['planet','mail','bot','lens','plane','folder','calendar','planet','lens','mail','bot','reporter'];
  const issueSticker = post => sticker(issueArt[Number(month(post))-1]);
  function layout({ title, description = siteDescription, body, type = 'website', robots = '' }) {
    return `<!doctype html>
<html lang="ko" data-theme="light"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#ffffff"><meta name="color-scheme" content="light dark">
<meta name="site-base" content="${url('').replace(/\/$/, '')}">
<meta name="description" content="${e(description)}"><meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(description)}"><meta property="og:type" content="${type}">
${robots ? `<meta name="robots" content="${robots}">` : ''}
<title>${e(title)} · ${siteTitle}</title>
<link rel="alternate" type="application/rss+xml" title="${e(siteTitle)}" href="${url('/feed.xml')}">
<link rel="icon" href="${url('/assets/favicon.svg')}?v=4" type="image/svg+xml">
<link rel="apple-touch-icon" href="${url('/assets/brand-mark.png')}?v=4">
<script>try{document.documentElement.dataset.theme=localStorage.getItem('scm-theme')==='dark'?'dark':'light'}catch{}</script>
<link rel="preload" href="${url('/assets/font/PretendardVariable.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${url('/assets/css/m3/tokens.css')}">
<link rel="stylesheet" href="${url('/assets/css/styles.css')}">
<script src="${url('/assets/js/main.js')}" defer></script></head><body>
<a class="skip-link" href="#main-content">본문으로 건너뛰기</a>
<header class="site-header" data-header>
  <div class="shell header-main">
    <a class="brand" href="${url('/')}" aria-label="SCM2 AI News 홈">${brand}</a>
    <div class="header-links" id="site-nav">
      <nav class="main-nav" aria-label="주요 메뉴">
        ${nav.map(([key,target,label]) => `<a href="${url(target)}" data-nav="${key}">${label}</a>`).join('')}
        <a class="nav-cve" ${cveWatchLink}><span lang="en">CVE Watch</span>${icon('external')}<span class="sr-only"> (새 탭)</span></a>
        <button data-open-search aria-label="브리프 검색" title="브리프 검색 (/)" aria-haspopup="dialog">${icon('search')}검색</button>
      </nav>
      <div class="header-actions">
        <a class="saved-link" href="${url('/')}?view=saved#briefs" aria-label="저장한 브리프" title="저장한 브리프">${icon('bookmark')}<b data-saved-count hidden>0</b></a>
        <a class="nav-rss" href="${url('/subscribe/')}" aria-label="RSS 구독" title="RSS 구독">${icon('rss')}</a>
        <button class="motion" data-motion-toggle role="switch" aria-label="모션" aria-checked="true"><span class="track"></span>Motion</button>
        <i aria-hidden="true"></i>
        <button class="mode" data-set-theme="dark" aria-label="다크 모드" aria-pressed="false">${icon('moon')}</button>
        <button class="mode" data-set-theme="light" aria-label="라이트 모드" aria-pressed="true">${icon('sun')}</button>
      </div>
    </div>
    <button class="menu-button" data-menu-button aria-label="메뉴 열기" aria-controls="site-nav" aria-expanded="false"><b></b><b></b><b></b></button>
  </div>
</header>
<dialog class="search" data-search aria-label="브리프 검색">
  <div class="search-field">${icon('search')}
    <input id="site-search" type="search" data-search-input placeholder="제목, 내용 요약, 주제로 검색" aria-label="브리프 검색" autofocus autocomplete="off" aria-controls="search-results" aria-expanded="false">
    <button class="icon-button" data-close-search aria-label="검색 닫기">${icon('close')}</button>
  </div>
  <div id="search-results" class="search-results" data-search-results hidden></div>
  <p class="search-suggestions">추천 검색어 ${['AI에이전트','과학AI','AI인프라'].map(t=>`<button data-query="${t}">#${t}</button>`).join('')}</p>
</dialog>
${body}
<footer class="site-footer"><div class="shell">
  <div class="footer-main"><a class="brand" href="${url('/')}">${brand}</a>
    <nav aria-label="하단 메뉴">${nav.slice(1).map(([,target,text])=>`<a href="${url(target)}">${text}</a>`).join('')}<a href="${url('/subscribe/')}">RSS 구독</a></nav>
    <span>© ${new Date().getFullYear()} SCM2 AI News</span>
  </div></div></footer>
<button class="back-to-top icon-button" data-back-to-top type="button" aria-label="맨 위로">${icon('arrow')}</button>
<div class="toast" role="status" data-toast></div></body></html>`;
  }

  function card(post) {
    const title = e(displayTitle(post));
    return `<article class="brief-card" data-brief-card data-month="${post.date.slice(0,7)}" data-date="${post.date.slice(0,10)}" data-post-id="${e(post.permalink)}">
      <a class="card-link" href="${url(post.permalink)}">
        <div class="card-image" aria-hidden="true">
          <span>${new Date(post.date.slice(0,10)).toLocaleString('en',{month:'short',timeZone:'UTC'})}</span>
          ${issueSticker(post)}
        </div>
        <div class="card-copy">
          <h3>${title}</h3>
          <p>${e(post.description)}</p>
          <div class="card-meta"><time datetime="${post.date.slice(0,10)}">${formatDate(post.date)}</time><span>${post.reading_time??4}분 읽기</span></div>
        </div>
      </a>
      <button class="icon-button save-button" data-save="${e(post.permalink)}" aria-label="${title} 저장" aria-pressed="false" type="button">${icon('bookmark')}</button>
    </article>`;
  }

  function hero(posts) {
    const latest = posts[0];
    if (!latest) return '<h1 class="empty-state">첫 번째 AI 브리프를 준비하고 있습니다.</h1>';
    const issue = latest.date.slice(0, 7);
    const date = new Intl.DateTimeFormat('en', { month:'long', year:'numeric', timeZone:'UTC' })
      .format(new Date(issue + '-01T00:00:00Z'));
    const lead = issue === '2026-11'
      ? '진료 문서부터 수학 난제까지, AI가 내놓은 답을 사람은 어떻게 검증할까요?'
      : latest.description;
    const count = String(posts.length).padStart(2,'0');
    return `<section class="hero shell" aria-labelledby="dispatch-title">
      <a class="dispatch" href="${url(latest.permalink)}">
        <p class="dispatch-date" lang="en"><time datetime="${issue}">${date}</time>Monthly Brief</p>
        <h1 id="dispatch-title" lang="en">AI in Review</h1>
        <p class="dispatch-lead">${e(lead)}</p>
        <span class="intro">${Number(month(latest))}월호 읽기 ${icon('arrow')}</span>
        <svg class="waves" viewBox="0 0 800 160" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#80cafa" d="M0 124Q160 44 314 102T590 81T800 38V160H0Z"/>
          <path fill="#479ff1" stroke="white" stroke-width="4" d="M-4 135Q95 85 232 120T470 106T715 80T810 62V170H-4Z"/>
          <path fill="#2479db" stroke="white" stroke-width="4" d="M-4 145Q120 114 260 145T505 132T690 113T810 95V170H-4Z"/>
          <path fill="none" stroke="white" stroke-width="4" stroke-linecap="round" d="M470 119l35-10m10-3 10-3m174 30 38-2m-355 7 13-3"/>
        </svg>
        <div class="surfer">${sticker('reporter')}<i></i></div>
        ${sticker('plane')}${sticker('glint')}
      </a>
      <nav class="shortcuts" aria-label="더 둘러보기">
        <a class="shortcut-tile" href="${url('/events/')}"><strong>AI 행사</strong>${icon('arrow')}${sticker('calendar')}</a>
        <a class="shortcut-tile shortcut-topics" href="${url('/tags/')}"><strong>주제 탐색</strong>${icon('arrow')}${sticker('lens')}</a>
        <a class="shortcut-archive" href="${url('/categories/')}">${sticker('folder')}<strong>월별 아카이브</strong>
          <span class="counter" aria-label="${count}개 브리프">${[...count].map(n=>`<b>${n}</b>`).join('')}</span>${icon('arrow')}
        </a>
        <a class="shortcut-cve" ${cveWatchLink}>
          ${sticker('vulnerability')}
          <span class="cve-copy"><strong lang="en">CVE Watch</strong><span>보안 취약점 검색</span></span>
          ${icon('external', 'cve-external')}<span class="sr-only"> (새 탭)</span>
        </a>
      </nav>
    </section>`;
  }

  function browse(posts, title = '월간 브리프') {
    const months = [...new Set(posts.map(p=>p.date.slice(0,7)))];
    return `<section class="browse-section" id="briefs" data-browse>
      <div class="browse-toolbar">
        <h2>${e(title)} <sup data-visible-count>${posts.length}</sup></h2>
        <div class="browse-controls">
          <button class="saved-filter" data-filter="saved" aria-pressed="false">${icon('bookmark')}저장한 글</button>
          <label class="select-control"><span class="sr-only">발행 월</span>
            <select data-month-select><option value="all">전체 월</option>${months.map(m=>`<option value="${m}">${m.slice(0,4)}년 ${Number(m.slice(5))}월</option>`).join('')}</select>${icon('chevron')}
          </label>
          <label class="select-control"><span class="sr-only">브리프 정렬</span>
            <select data-sort><option value="newest">최신순</option><option value="oldest">오래된순</option></select>${icon('chevron')}</label>
          <div class="view-toggle" role="group" aria-label="목록 보기 방식">
            <button data-view="grid" aria-label="그리드 보기" aria-pressed="true">${icon('grid')}</button>
            <button data-view="list" aria-label="목록 보기" aria-pressed="false">${icon('list')}</button>
          </div>
        </div>
      </div>
      <p class="sr-only" aria-live="polite" data-filter-status></p>
      <div class="brief-grid" data-brief-grid>${posts.map(card).join('')}</div>
      <div class="empty-state" data-filter-empty hidden>${icon('bookmark')}<h3>조건에 맞는 브리프가 없습니다</h3>
        <p>다른 월을 선택하거나 북마크를 눌러 브리프를 저장하세요.</p>
        <button class="button" data-reset-filter>전체 브리프 보기</button>
      </div>
    </section>`;
  }

  function rssBand() {
    return `<section class="rss-band shell">
      ${sticker('mail')}<div><p class="eyebrow">RSS Feed</p><h2>새 브리프를 RSS로 받아보세요.</h2></div>
      <a class="button" href="${url('/subscribe/')}">RSS 구독 안내 ${icon('arrow')}</a>
    </section>`;
  }

  function subscribePage(posts) {
    const body = `<main id="main-content" class="shell page-main">
      <header class="page-heading">${sticker('mail')}<p class="eyebrow">RSS Feed</p><h1>RSS 구독</h1>
        <p>사용하는 RSS 리더에서 매달 새 브리프의 전문을 받아보세요.</p></header>
      <section class="subscribe-panel">
        <div><h2>구독 방법</h2><ol>
          <li>피드 주소를 복사하세요.</li><li>RSS 리더에서 ‘구독 추가’를 선택하세요.</li><li>주소를 붙여 넣고 구독을 완료하세요.</li>
        </ol></div>
        <div class="subscribe-feed"><label for="rss-feed-url">RSS 피드 주소</label>
          <input id="rss-feed-url" type="url" value="${e(absoluteUrl('/feed.xml'))}" data-feed-url="${url('/feed.xml')}" readonly spellcheck="false">
          <div><button class="button" data-copy-feed type="button">${icon('copy')}피드 주소 복사</button>
          <a class="text-link" href="${url('/feed.xml')}">원본 XML 보기 ↗</a></div>
          <p data-feed-status role="status" aria-live="polite">이 페이지를 여는 것만으로 구독되지는 않습니다.</p>
        </div>
      </section>
      <section class="related-section"><div class="section-heading"><h2>최근 브리프</h2>
        <a class="text-link" href="${url('/categories/')}">전체 보기 ${icon('arrow')}</a></div>
        <div class="brief-grid">${posts.slice(0,3).map(card).join('')}</div>
      </section></main>`;
    return layout({title:'RSS 구독 안내',body});
  }

  function homePage(posts) {
    const body = `<main id="main-content" class="home-main">
      ${hero(posts)}
      <div class="shell">${browse(posts)}
      </div>${rssBand()}</main>`;
    return layout({title:'월간 AI 브리프',body});
  }

  function archivePage({title, description, posts, kind}) {
    const isTag = kind==='tag';
    const index = isTag && title==='주제 탐색';
    const tally = new Map();
    for (const post of posts) for (const tag of post.tags) tally.set(tag, (tally.get(tag)??0)+1);
    const tags = [...tally].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0],'ko'));
    const tagList = isTag ? `<section class="topics">
      <div class="section-heading"><h2>${index?'전체 주제':'연관 주제'} <sup>${tags.length}</sup></h2>
      ${index?`<label class="tag-search">${icon('search')}<input type="search" data-tag-query placeholder="주제 찾기" aria-label="주제 찾기"></label>`:`<a class="text-link" href="${url('/tags/')}">전체 주제 보기 ${icon('arrow')}</a>`}</div>
      <nav class="topic-cloud" aria-label="주제별 브리프">${tags.map(([t,n])=>`<a href="${url(`/tags/${slugify(t)}/`)}" ${title==='#'+t?'aria-current="page"':''}>#${e(t)} <small>${n}</small></a>`).join('')}</nav>
      <p data-tag-empty hidden>일치하는 주제가 없습니다.</p>
    </section>`:'';
    return layout({title,description,body:`<main id="main-content" class="shell page-main">
      <header class="page-heading">${sticker(isTag?'lens':'folder')}<p class="eyebrow">${isTag?'Topics':'Archive'}</p><h1>${e(title)}</h1><p>${e(description)}</p></header>
      ${tagList}${browse(posts,isTag&&!index?'관련 브리프':'월간 브리프')}</main>`});
  }

  function postPage(post, posts) {
    const position = posts.findIndex(p => p.permalink === post.permalink);
    // Older monthly files repeat the masthead and lead. Keep their fragment targets.
    const articleHtml = markdownToHtml(post.body)
      .replace(/^<h2 (id="[^"]+")>🗞️\s*\[\d{4}년 \d+월 AI 트렌드 리포트\]\s*<\/h2>\s*/u, '<span $1></span>')
      .replace(/^(<span .*?<\/span>)<h4 (id="[^"]+")>(.*?)<\/h4>/, (html, anchor, id, text) =>
        text === e(post.description) ? anchor + '<span ' + id + '></span>' : html);
    const toc = post.headings.map(h => `<li><a href="#${e(h.id)}">${e(h.label.replace(/^[^0-9]*/, ''))}</a></li>`).join('');
    const tags = post.tags.map(t => `<a href="${url(`/tags/${slugify(t)}/`)}">#${e(t)}</a>`).join('');
    const others = posts.filter(p => p.permalink !== post.permalink).slice(0, 3);
    const body = `<main id="main-content" class="shell article-main">
      <nav class="breadcrumb" aria-label="현재 위치"><a href="${url('/')}">AI 뉴스</a>${icon('chevron')}<a href="${url('/categories/')}">월별 브리프</a>${icon('chevron')}<span>${formatMonth(post.date)}</span></nav>
      <div class="article-layout">
        <article class="article">
          <header class="article-heading">${issueSticker(post)}
            <p class="eyebrow">MONTHLY AI BRIEF · ${year(post)}.${month(post)}</p>
            <h1>${e(displayTitle(post))}</h1>
            <p class="article-lead">${e(post.description)}</p>
            <div class="article-meta"><span>SCM2팀</span><time datetime="${post.date.slice(0, 10)}">${formatDate(post.date)}</time><span>${icon('clock')}${post.reading_time ?? 4}분 읽기</span>${post.updated ? `<span>수정 ${e(post.updated)}</span>` : ''}</div>
            <div class="article-tools">
              <button class="button button-small" data-save="${e(post.permalink)}" aria-pressed="false" type="button">${icon('bookmark')}<span data-save-label>브리프 저장</span></button>
              <button class="button button-small" data-copy-link type="button">${icon('copy')}링크 복사</button>
            </div>
          </header>
          ${toc ? `<details class="mobile-toc"><summary>이 브리프의 주요 내용</summary><ol>${toc}</ol></details>` : ''}
          <div class="prose">${articleHtml}</div>
          <div class="topic-cloud article-tags">${tags}</div>
          <nav class="article-pager" aria-label="다른 브리프">
            ${posts[position + 1] ? `<a href="${url(posts[position + 1].permalink)}"><small>← 이전 발행</small><strong>${e(displayTitle(posts[position + 1]))}</strong></a>` : ''}
            ${posts[position - 1] ? `<a href="${url(posts[position - 1].permalink)}"><small>다음 발행 →</small><strong>${e(displayTitle(posts[position - 1]))}</strong></a>` : ''}
          </nav>
        </article>
        <aside class="article-aside">
          <div class="toc">
            ${sticker('glint')}<p class="eyebrow">IN THIS BRIEF</p><h2>이번 호의 이야기</h2>
            ${toc ? `<ol>${toc}</ol>` : '<p>본문에서 전체 내용을 확인하세요.</p>'}
            <a class="text-link" href="${url('/categories/')}">전체 아카이브 ${icon('arrow')}</a>
          </div>
        </aside>
      </div>
      <section class="related-section">
        <div class="section-heading"><div><p class="eyebrow">KEEP EXPLORING</p><h2>다른 호 읽기</h2></div></div>
        <div class="brief-grid">${others.map(card).join('')}</div>
      </section>
    </main>`;
    return layout({ title: post.title, description: post.description, body, type: 'article' });
  }
  function aboutPage() {
    return layout({ title: 'SCM2 AI News 소개', body: `<main id="main-content" class="shell page-main">
      <header class="about-hero">${sticker('reporter')}<p class="eyebrow">About SCM2 AI News</p><h1>함께 읽는 <em>AI News</em></h1><p>SCM2 AI News는 모델·연구·정책·산업의 변화를<br>맥락과 함께 읽는 월간 AI 뉴스 브리프입니다.</p></header>
      <div class="about-principles">${[
        ['01', '변화를 고릅니다', '새 모델과 제품, 연구 결과, 산업 적용과 AI 거버넌스. 한 달 동안 무엇이 달라졌는지 함께 살펴봅니다.'],
        ['02', '맥락을 연결합니다', '발표와 수치 너머, 누가 영향을 받고 무엇을 더 확인해야 하는지 정리합니다. 사실과 해석을 구분하고 원문을 함께 남깁니다.'],
        ['03', '생각을 나눕니다', '새로운 기술을 우리 팀의 업무에 어떻게 활용할 수 있을지 질문을 던지고, 함께 시도해 볼 만한 실험을 제안합니다.']
      ].map(([n,t,d])=>`<section>${sticker(['lens','planet','mail'][Number(n)-1])}<span>${n}</span><h2>${t}</h2><p>${d}</p></section>`).join('')}</div>
      <section class="about-editorial prose"><p class="eyebrow">OUR EDITORIAL PRINCIPLES</p>
        <h2>뉴스를 검토하는 방법</h2><p>공식 발표와 원문을 우선 확인하고, 성능 수치와 도입 사례는 제공사의 조건을 함께 표시합니다. 확인되지 않은 주장은 단정하지 않고, 중요한 수정은 글에 변경 내용을 남깁니다.</p><a class="button button-primary" href="${url('/categories/')}">브리프 읽기 ${icon('arrow')}</a>
      </section>
    </main>${rssBand()}` });
  }
  function notFoundPage() {
    return layout({ title: '페이지를 찾을 수 없습니다', robots: 'noindex', body: `<main id="main-content" class="shell empty-page">${sticker('planet')}<span class="error-number">404</span><h1>페이지를 찾을 수 없습니다</h1><p>주소가 변경되었거나 아직 발행되지 않은 페이지입니다.</p><a class="button button-primary" href="${url('/')}">AI 뉴스로 돌아가기 ${icon('arrow')}</a></main>` });
  }
  async function eventsPage() {
    const source = await readFile(path.join(root, 'content/events/event.md'), 'utf8');
    const events = []; let currentMonth = '';
    for (const line of source.split(/\r?\n/)) {
      const m = line.match(/^##\s+(\d+)년\s+(\d+)월/);
      if (m) currentMonth = `${m[1].length === 2 ? '20' : ''}${m[1]}-${m[2].padStart(2, '0')}`;
      const heading = line.match(/^####\s+\[(.+)\]\((https?:\/\/\S+)\)/);
      if (heading) events.push({ title: heading[1], href: heading[2], month: currentMonth, host: '', date: '', type: '' });
      const field = line.match(/^\s*-\s+\*\*(주최|접수|일시|분류|안내)\*\*:\s*(.+)/);
      if (field && events.length) { const item = events.at(-1); if (field[1] === '주최') item.host = field[2]; else if (field[1] === '분류') item.type = field[2].replace(/`/g, ''); else if (field[1] === '안내') item.note = field[2]; else { item.date = field[2]; item.dateLabel = field[1]; } }
    }
    const months = [...new Set(events.map(x => x.month))];

    const cards = events.map(item => {
      const type = item.type.startsWith('오프라인') ? 'offline' : item.type.startsWith('온라인') ? 'online' : 'other';
      return `<article class="event-card" data-event-card data-event-month="${item.month}" data-event-type="${type}">
        <div class="event-date">${sticker(type==='online'?'planet':'calendar')}<strong>${item.month.replace('-','.')}</strong>
          <span>${icon(type==='online'?'globe':'calendar')}${e(item.type)}</span></div>
        <div class="event-details">
          <p>${e(item.host)}</p>
          <h2><a href="${e(item.href)}" target="_blank" rel="noopener noreferrer">${e(item.title)} <span aria-hidden="true">↗</span><span class="sr-only"> 주최 측 안내 새 창으로 열기</span></a></h2>
          ${item.note?`<p class="event-note">${e(item.note)}</p>`:''}
        </div>
        <p class="event-time"><b>${e(item.dateLabel??'일정')}</b>${e(item.date)}</p>
      </article>`;
    }).join('');
    return layout({title:'AI 행사',description:'AI·데이터·개발 커뮤니티의 행사와 컨퍼런스를 만나보세요.',body:`
      <main id="main-content" class="shell page-main">
        <header class="page-heading">${sticker('calendar')}<p class="eyebrow">Events</p><h1>AI 행사</h1>
          <p>AI와 데이터, 개발 커뮤니티의 행사입니다. 제목을 누르면 주최 측 안내가 열립니다.</p></header>
        <section class="events-section" data-events>
          <div class="browse-toolbar">
            <div class="filter-chips" role="group" aria-label="행사 형식">
              ${[['all','전체'],['offline','오프라인'],['online','온라인']].map(([key,name])=>`<button data-event-filter="${key}" aria-pressed="${key==='all'}">${name}</button>`).join('')}
            </div>
            <label class="select-control"><span class="sr-only">행사 월 선택</span>
              <select data-event-month-select><option value="all">전체 월</option>${months.map(m=>`<option value="${m}">${m.slice(0,4)}년 ${Number(m.slice(5))}월</option>`).join('')}</select>${icon('chevron')}
            </label>
          </div>
          <div class="event-notice"><span data-event-count>${events.length}개의 행사</span>지난 행사를 포함합니다. 접수 여부는 주최 측에서 확인하세요.</div>
          ${cards}
          <div class="empty-state" data-event-empty hidden><h2>조건에 맞는 행사가 없습니다.</h2><p>다른 월이나 행사 형식을 선택하세요.</p></div>
        </section>
      </main>`});
  }
  return { homePage, archivePage, postPage, aboutPage, notFoundPage, eventsPage, subscribePage };
}
