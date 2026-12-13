(() => {
  const root = document.documentElement;
  const base = document.querySelector('meta[name="site-base"]')?.content ?? '';
  const toastNode = document.querySelector('[data-toast]');
  let toastTimeout;
  const toast = (message) => {
    if (!toastNode) return;
    toastNode.textContent = message;
    toastNode.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastNode.classList.remove('is-visible'), 2400);
  };

  const modes = document.querySelectorAll('[data-set-theme]');
  const applyTheme = theme => {
    root.dataset.theme = theme;
    modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.setTheme === theme)));
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#2e2e2e' : '#fafafa';
  };
  applyTheme(root.dataset.theme);
  modes.forEach(button => button.addEventListener('click', () => {
    applyTheme(button.dataset.setTheme);
    try { localStorage.setItem('scm-theme', root.dataset.theme); } catch {}
  }));

  const header = document.querySelector('[data-header]');
  const menuButton = document.querySelector('[data-menu-button]');
  const closeMenu = () => {
    header?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', '메뉴 열기');
  };
  menuButton?.addEventListener('click', () => {
    const open = header?.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    if (open) header.querySelector('[data-nav]')?.focus();
  });
  window.matchMedia('(min-width:961px)').addEventListener('change', closeMenu);
  document.addEventListener('click', event => {
    if (!header?.contains(event.target)) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!header?.contains(event.target)) closeMenu();
  });
  const path = window.location.pathname.slice(base.length);
  const section = path.startsWith('/subscribe') ? 'rss' : path.startsWith('/categories') ? 'archive' : path.startsWith('/tags') ? 'topics' : path.startsWith('/events') ? 'events' : path.startsWith('/about') ? 'about' : 'news';
  if (section === 'rss') document.querySelectorAll('.nav-rss').forEach(a => a.setAttribute('aria-current','page'));
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === section) link.setAttribute('aria-current', 'page');
  });
  const back = document.querySelector('[data-back-to-top]');
  const updateScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 5);
    back?.classList.toggle('is-visible', window.scrollY > 500);
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();
  back?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: root.dataset.motion === 'off' ? 'instant' : 'smooth' }));

  const motion = document.querySelector('[data-motion-toggle]');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let animate = true;
  try { animate = localStorage.getItem('scm-motion') !== 'off'; } catch {}
  function updateMotion() {
    const enabled = animate && !reduced.matches;
    motion.disabled = reduced.matches;
    motion.setAttribute('aria-checked', String(enabled));
    root.dataset.motion = enabled ? 'on' : 'off';
  }
  motion.addEventListener('click', () => {
    animate = !animate;
    try { localStorage.setItem('scm-motion', animate ? 'on' : 'off'); } catch {}
    updateMotion();
  });
  reduced.addEventListener('change', updateMotion);
  updateMotion();

  // Stable content permalinks keep saved articles valid across rebuilds.
  let saved = new Set();
  const readSaved = () => {
    try {
      const value = JSON.parse(localStorage.getItem('scm-saved-briefs') ?? '[]');
      return new Set(Array.isArray(value) ? value.filter(x => typeof x === 'string') : []);
    } catch { return new Set(); }
  };
  saved = readSaved();
  const browseUpdates = [];
  const syncSaved = () => {
    document.querySelectorAll('[data-save]').forEach(button => {
      const active = saved.has(button.dataset.save);
      button.setAttribute('aria-pressed', String(active));
      const label = button.querySelector('[data-save-label]');
      if (label) label.textContent = active ? '저장됨' : '브리프 저장';
      if (!button.dataset.originalLabel) button.dataset.originalLabel = button.getAttribute('aria-label') ?? '브리프 저장';
      button.setAttribute('aria-label', active ? button.dataset.originalLabel.replace(/저장$/, '저장 취소') : button.dataset.originalLabel);
    });
    document.querySelectorAll('[data-saved-count]').forEach(node => { node.textContent = saved.size; node.hidden = !saved.size; });
    browseUpdates.forEach(update => update());
  };
  document.querySelectorAll('[data-save]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.save;
      const active = !saved.has(id);
      if (active) saved.add(id); else saved.delete(id);
      let persisted = true;
      try { localStorage.setItem('scm-saved-briefs', JSON.stringify([...saved])); } catch { persisted = false; }
      syncSaved();
      toast(active ? (persisted ? '다시 읽을 브리프에 저장했어요.' : '현재 화면에서 저장했어요. 브라우저 저장 공간은 사용할 수 없어요.') : '저장한 브리프에서 해제했어요.');
    });
  });
  window.addEventListener('storage', event => {
    if (event.key === 'scm-saved-briefs' || event.key === null) { saved = readSaved(); syncSaved(); }
  });


  const tagQuery = document.querySelector('[data-tag-query]');
  tagQuery?.addEventListener('input', () => {
    const query = tagQuery.value.trim().replace(/^#/, '').toLowerCase();
    const tags = [...document.querySelectorAll('.topics .topic-cloud a')];
    tags.forEach(link => { link.hidden = !link.firstChild.textContent.toLowerCase().includes(query); });
    document.querySelector('[data-tag-empty]').hidden = tags.some(link => !link.hidden);
  });

  document.querySelectorAll('[data-browse]').forEach(browse => {
    const grid = browse.querySelector('[data-brief-grid]');
    const cards = [...grid.children];
    const onlySaved = browse.querySelector('[data-filter="saved"]');
    const month = browse.querySelector('[data-month-select]');
    const empty = browse.querySelector('[data-filter-empty]');
    const sort = browse.querySelector('[data-sort]');
    const modes = browse.querySelectorAll('[data-view]');
    const query = new URLSearchParams(location.search);
    let savedOnly = query.get('view') === 'saved';
    if ([...month.options].some(o => o.value === query.get('month'))) month.value = query.get('month');
    if (query.get('order') === 'oldest') sort.value = 'oldest';
    const setView = value => {
      grid.classList.toggle('list-view', value === 'list');
      modes.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === value));
    };
    try { setView(localStorage.getItem('scm-layout') === 'list' ? 'list' : 'grid'); } catch {}
    modes.forEach(button => button.addEventListener('click', () => {
      setView(button.dataset.view);
      try { localStorage.setItem('scm-layout', button.dataset.view); } catch {}
    }));
    const render = () => {
      let visible = 0;
      for (const card of cards) {
        card.hidden = (savedOnly && !saved.has(card.dataset.postId)) ||
          (month.value !== 'all' && month.value !== card.dataset.month);
        if (!card.hidden) visible++;
      }
      onlySaved.setAttribute('aria-pressed', savedOnly);
      empty.hidden = visible > 0;
      browse.querySelector('[data-filter-status]').textContent = (savedOnly ? '저장한 ' : '') + '브리프 ' + visible + '개';
      browse.querySelector('[data-visible-count]').textContent = visible;
    };
    const orderCards = () => {
      const direction = sort.value === 'oldest' ? 1 : -1;
      cards.sort((a,b) => direction * a.dataset.date.localeCompare(b.dataset.date));
      grid.replaceChildren(...cards);
    };
    const update = () => {
      const address = new URL(location.href);
      for (const [key,value] of Object.entries({
        view: savedOnly && 'saved', month: month.value !== 'all' && month.value, order: sort.value === 'oldest' && 'oldest'
      })) {
        if (value) address.searchParams.set(key, value);
        else address.searchParams.delete(key);
      }
      history.replaceState(null, '', address);
      render();
    };
    onlySaved.addEventListener('click', () => { savedOnly = !savedOnly; update(); });
    browse.querySelector('[data-reset-filter]').addEventListener('click', () => {
      savedOnly = false;
      month.value = 'all';
      update();
      onlySaved.focus();
    });
    month.addEventListener('change', update);
    sort.addEventListener('change', () => { orderCards(); update(); });
    browseUpdates.push(render);
    orderCards();
  });
  syncSaved();

  const eventSection = document.querySelector('[data-events]');
  if (eventSection) {
    const cards = [...eventSection.querySelectorAll('[data-event-card]')];
    const buttons = [...eventSection.querySelectorAll('[data-event-filter]')];
    const monthSelect = eventSection.querySelector('[data-event-month-select]');
    let mode = 'all';
    const filter = () => {
      let count = 0;
      cards.forEach(card => {
        card.hidden = !((mode === 'all' || mode === card.dataset.eventType) && (monthSelect.value === 'all' || monthSelect.value === card.dataset.eventMonth));
        if (!card.hidden) count++;
      });
      buttons.forEach(button => { const active = mode === button.dataset.eventFilter; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
      const label = eventSection.querySelector('[data-event-count]');
      label.setAttribute('aria-live', 'polite'); label.textContent = `${count}개의 행사`;
      eventSection.querySelector('[data-event-empty]').hidden = count > 0;
    };
    buttons.forEach(button => button.addEventListener('click', () => { mode = button.dataset.eventFilter; filter(); }));
    monthSelect.addEventListener('change', filter);
  }

  // Search creates DOM text nodes rather than interpreting article metadata as HTML.
  const input = document.querySelector('[data-search-input]');
  const results = document.querySelector('[data-search-results]');
  let indexPromise;
  let searchVersion = 0;
  const closeSearch = () => { if (results) results.hidden = true; input?.setAttribute('aria-expanded', 'false'); };
  const showMessage = (message) => { const p = document.createElement('p'); p.className = 'search-message'; p.textContent = message; results.replaceChildren(p); };
  const getIndex = () => {
    if (!indexPromise) indexPromise = fetch(`${base}/search.json`).then(response => { if (!response.ok) throw new Error('Search unavailable'); return response.json(); }).catch(error => { indexPromise = null; throw error; });
    return indexPromise;
  };
  const search = async () => {
    const version = ++searchVersion;
    const query = input.value.trim().toLocaleLowerCase('ko-KR');
    if (!query) { closeSearch(); return; }
    results.hidden = false; input.setAttribute('aria-expanded', 'true'); showMessage('브리프를 찾고 있어요…');
    try {
      const index = await getIndex();
      if (version !== searchVersion || !input.value.trim()) return;
      const headline = post => /^\d{2,4}년\s*\d{1,2}월\s*AI\s*News$/i.test(post.title)
        ? post.date.slice(0,4) + '년 ' + Number(post.date.slice(5,7)) + '월 AI 브리프'
        : post.title;
      const matches = index.filter(post => {
        const heading = headline(post);
        return [post.title,heading,post.description,post.category,...post.tags].join(' ').toLocaleLowerCase('ko-KR').includes(query);
      });
      if (!matches.length) { showMessage('일치하는 브리프가 없어요. 다른 검색어를 입력해 보세요.'); return; }
      const list = document.createElement('ul');
      matches.forEach(post => {
        const li = document.createElement('li'); const link = document.createElement('a'); link.href = post.url;
        const category = document.createElement('span'); category.textContent = post.description;
        const title = document.createElement('strong'); title.textContent = headline(post);
        const meta = document.createElement('small'); meta.textContent = post.date.slice(0,10);
        link.append(title,meta,category); li.append(link); list.append(li);
      });
      results.replaceChildren(list);
    } catch { if (version === searchVersion) showMessage('검색을 불러오지 못했어요. 다시 입력하면 재시도합니다.'); }
  };
  input?.addEventListener('input', search);
  input?.addEventListener('focus', () => { if (input.value.trim()) search(); });
  input?.addEventListener('keydown', event => {
    if ((event.key === 'ArrowDown' || event.key === 'Enter') && !results.hidden) {
      const first = results.querySelector('a');
      if (first) { event.preventDefault(); first.focus(); }
    }
  });
  results?.addEventListener('keydown', event => {
    const links = [...results.querySelectorAll('a')]; const i = links.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') { event.preventDefault(); links[(i+1)%links.length]?.focus(); }
    if (event.key === 'ArrowUp') { event.preventDefault(); if (i <= 0) input.focus(); else links[i-1]?.focus(); }
  });

  const dialog = document.querySelector('[data-search]');
  const openSearch = () => {
    closeMenu();
    if (matchMedia("(max-width:960px)").matches) menuButton.focus();
    if (!dialog.open) dialog.showModal();
    input.focus();
    input.select();
  };
  document.querySelector('[data-open-search]').addEventListener('click', openSearch);
  document.querySelector('[data-close-search]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { searchVersion++; closeSearch(); });
  dialog.querySelectorAll('[data-query]').forEach(b => b.addEventListener('click', () => {
    input.value = b.dataset.query;
    if (document.activeElement === input) search();
    else input.focus();
  }));
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !event.target.closest('input,textarea,select,[contenteditable]')) {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.querySelectorAll('[data-copy-link]').forEach(button => button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); toast('브리프 링크를 복사했어요.'); }
    catch { window.prompt('이 주소를 복사해 주세요.', location.href); }
  }));
  const feedInput = document.querySelector('[data-feed-url]');
  if (feedInput) {
    feedInput.value = new URL(feedInput.dataset.feedUrl, location.origin).href;
    document.querySelector('[data-copy-feed]')?.addEventListener('click', async () => {
      const status = document.querySelector('[data-feed-status]');
      try {
        await navigator.clipboard.writeText(feedInput.value);
        status.textContent = '복사했어요. RSS 리더의 구독 추가 메뉴에 붙여 넣어 주세요.';
      } catch {
        feedInput.focus();
        feedInput.select();
        status.textContent = '주소를 선택했어요. 길게 누르거나 Ctrl+C (Mac: ⌘C)로 복사해 주세요.';
      }
    });
  }
  const tocLinks = [...document.querySelectorAll('.toc ol a')];
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) tocLinks.forEach(link => link.classList.toggle('is-active', decodeURIComponent(link.hash.slice(1)) === entry.target.id));
      });
    }, { rootMargin: '-175px 0px -55% 0px' });
    tocLinks.forEach(link => { const heading = document.getElementById(decodeURIComponent(link.hash.slice(1))); if (heading) observer.observe(heading); });
  }
})();
