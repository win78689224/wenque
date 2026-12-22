/* 文雀导演台官网交互：导航、滚动揭示、进度时间码、B 站视频课懒加载播放 */
(() => {
  const doc = document.documentElement
  doc.classList.add('js')
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const config = window.WENQUE_SITE_CONFIG || { videos: [] }
  const $ = (sel, root = document) => root.querySelector(sel)
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

  /* ---------- 顶部导航：滚动状态 + 移动菜单 ---------- */
  const header = $('#site-header')
  const menuBtn = $('#menu-btn')
  const nav = $('#site-nav')
  const closeMenu = (restoreFocus = false) => {
    if (!header || !menuBtn) return
    const wasOpen = header.classList.contains('nav-open')
    header.classList.remove('nav-open')
    document.body.classList.remove('menu-open')
    menuBtn.setAttribute('aria-expanded', 'false')
    menuBtn.setAttribute('aria-label', '打开导航菜单')
    if (restoreFocus && wasOpen) menuBtn.focus()
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = header.classList.toggle('nav-open')
      document.body.classList.toggle('menu-open', open)
      menuBtn.setAttribute('aria-expanded', String(open))
      menuBtn.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单')
      if (open) window.setTimeout(() => nav?.querySelector('a')?.focus({ preventScroll: true }), 40)
    })
  }
  if (nav) {
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu()
    })
  }
  document.addEventListener('click', (e) => {
    if (!header?.classList.contains('nav-open')) return
    if (!header.contains(e.target)) closeMenu()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu(true)
      closeToast()
    }
  })

  /* ---------- 滚动揭示 ---------- */
  const revealEls = $$('[data-reveal]')
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'))
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('in')
        revealObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    revealEls.forEach((el) => revealObserver.observe(el))
  }

  /* ---------- 导航高亮 + 滚动时间码 ---------- */
  const navLinks = $$('#site-nav a[href^="#"]')
  const sections = navLinks
    .map((a) => ({ link: a, section: document.getElementById(a.getAttribute('href').slice(1)) }))
    .filter((item) => item.section)
  let ticking = false
  const updateScrollUI = () => {
    ticking = false
    const y = window.scrollY || window.pageYOffset || 0
    if (header) header.classList.toggle('scrolled', y > 12)
    const mobileCta = $('#mobile-cta')
    const contactEl = $('#contact')
    if (mobileCta) {
      const nearContact = contactEl && y + window.innerHeight > contactEl.offsetTop + 120
      mobileCta.classList.toggle('show', y > 420 && !nearContact)
    }
    let current = null
    const probe = y + 140
    sections.forEach((item) => {
      if (item.section.offsetTop <= probe) current = item
    })
    navLinks.forEach((a) => a.classList.toggle('is-active', current && current.link === a))
  }
  const onScroll = () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(updateScrollUI)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  updateScrollUI()

  /* ---------- 轻提示 ---------- */
  const toast = $('#toast')
  let toastTimer = null
  function showToast(text) {
    if (!toast) return
    toast.textContent = text
    toast.classList.add('show')
    window.clearTimeout(toastTimer)
    toastTimer = window.setTimeout(closeToast, 3200)
  }
  function closeToast() {
    if (toast) toast.classList.remove('show')
  }

  /* ---------- FAQ：一次只展开一项 ---------- */
  const faqDetails = $$('.faq-list details')
  faqDetails.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return
      faqDetails.forEach((other) => {
        if (other !== item) other.open = false
      })
    })
  })

  /* ---------- 复制邮箱 ---------- */
  const copyBtn = $('#copy-email')
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || ''
      try {
        await navigator.clipboard.writeText(email)
        showToast(`邮箱已复制：${email}`)
      } catch {
        const input = document.createElement('textarea')
        input.value = email
        input.setAttribute('readonly', '')
        input.className = 'copy-fallback'
        document.body.appendChild(input)
        input.select()
        try {
          document.execCommand('copy')
          showToast(`邮箱已复制：${email}`)
        } catch {
          showToast(`请手动复制邮箱：${email}`)
        }
        input.remove()
      }
    })
  }

  /* ---------- B 站视频课（全部跳转 B 站） ---------- */
  const videos = Array.isArray(config.videos) ? config.videos.filter((v) => v && v.title) : []
  const playlist = $('#playlist')
  const spaceLink = $('#bilibili-space-link')
  const watchLink = $('#player-watch')
  const biliUrl = config.bilibiliUrl || config.bilibiliSpace || 'https://space.bilibili.com/1114337430/upload/video'
  if (spaceLink) spaceLink.href = biliUrl
  if (watchLink) watchLink.href = biliUrl
  const fmtIndex = (i) => String(i + 1).padStart(2, '0')
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  }
  if (playlist) {
    playlist.innerHTML = ''
    if (!videos.length) {
      const empty = document.createElement('p')
      empty.className = 'video-empty'
      empty.textContent = '视频课目录准备中，请先到 B 站查看。'
      playlist.appendChild(empty)
    } else {
      videos.forEach((video, i) => {
        const link = document.createElement('a')
        link.className = 'video-item'
        link.href = biliUrl
        link.target = '_blank'
        link.rel = 'noopener'
        link.setAttribute('aria-label', `${video.title}，前往 B 站观看`)
        link.innerHTML = `
          <span class="video-thumb"><img src="${video.cover || 'assets/img/videos/refer.webp'}" alt="" loading="lazy" decoding="async"></span>
          <span class="video-info">
            <span class="video-title">${escapeHtml(video.title)}</span>
            <span class="video-meta">${escapeHtml(video.topic || '视频课')} · 第 ${fmtIndex(i)} 集</span>
          </span>
          <span class="video-side"><span class="video-dur">${escapeHtml(video.duration || '')}</span><span class="video-play-mark" aria-hidden="true">↗</span></span>
        `
        playlist.appendChild(link)
      })
    }
  }
})()
