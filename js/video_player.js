// Oncology Engineering Atlas — 25-Driver Narrated Documentary Player & Series Gallery
import {
  DRIVER_VIDEOS,
  VIDEO_RELEASE_URL,
  VIDEO_SERIES_STATS,
  getDriverVideo,
  getAllDriverVideos,
  formatVideoTime,
} from './data/driver_videos.js?v=7.2';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTotalRuntime(totalSec) {
  const sec = Math.max(0, Math.round(Number(totalSec) || 0));
  if (!sec) return '~3h 45m';
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}

/**
 * Renders the crisp editorial Narrated Documentary player card for a driver page
 * or for the featured stage on #videos.
 */
export function renderDriverDocumentaryCardHtml(
  video,
  driver = null,
  { collapsible = true, startExpanded = true, showAllFilmsLink = true, showReadChapterLink = false } = {}
) {
  if (!video) return '';

  const chapters = Array.isArray(video.chapters) ? video.chapters : [];
  const actCount = chapters.length || 8;
  const durBadge = video.durationLabel || '~9:00';
  const isPublished = video.status === 'published';
  const resLabel = `${video.height || 1080}p · ${video.fps || 30}fps`;
  const firstAct = chapters[0] || { index: 1, title: 'Overview', timeLabel: '0:00' };

  const chapterPillsHtml = chapters
    .map(
      (ch, idx) => `
      <button
        type="button"
        class="doc-chapter-pill ${idx === 0 ? 'is-active' : ''}"
        data-doc-seek="${Number(ch.startSec) || 0}"
        data-doc-act="${ch.index || idx + 1}"
        title="Jump to Act ${ch.index || idx + 1}: ${escapeHtml(ch.title)} (${escapeHtml(ch.timeLabel || formatVideoTime(ch.startSec))})"
      >
        <span class="doc-chapter-meta mono">
          <span class="doc-chapter-num">Act ${ch.index || idx + 1}</span>
          <span class="doc-chapter-time">${escapeHtml(ch.timeLabel || formatVideoTime(ch.startSec))}</span>
        </span>
        <span class="doc-chapter-title">${escapeHtml(ch.title)}</span>
      </button>`
    )
    .join('');

  const headingTitle = driver
    ? `${driver.symbol} — Full Narrated Documentary`
    : `${video.symbol} — Full Narrated Documentary`;

  return `
    <section
      class="driver-doc-card ${startExpanded ? 'is-expanded' : 'is-collapsed'}"
      id="driver-documentary-card"
      data-doc-card="${escapeHtml(video.id)}"
      aria-label="Narrated documentary for ${escapeHtml(video.symbol)}"
    >
      <div class="driver-doc-head">
        <div class="driver-doc-head-main">
          <span class="driver-doc-kicker mono">
            <span class="driver-doc-play-dot" aria-hidden="true">▶</span>
            FULL NARRATED DOCUMENTARY
          </span>
          <h2 class="driver-doc-title">${escapeHtml(headingTitle)}</h2>
        </div>

        <div class="driver-doc-head-meta">
          <span class="badge badge-rx mono" data-doc-duration-badge>${escapeHtml(durBadge)}</span>
          <span class="badge mono">${escapeHtml(resLabel)}</span>
          <span class="badge mono">${actCount} Acts</span>
          ${
            video.fileSizeLabel
              ? `<span class="badge mono doc-hide-xs">${escapeHtml(video.fileSizeLabel)}</span>`
              : ''
          }
        </div>

        <div class="driver-doc-head-actions">
          ${
            showReadChapterLink
              ? `<a href="#driver/${escapeHtml(video.id)}" class="doc-action-link">Read Chapter →</a>`
              : ''
          }
          ${
            showAllFilmsLink
              ? `<a href="#videos" class="doc-action-link">All 25 Films</a>`
              : ''
          }
          <a
            href="${escapeHtml(video.mp4Url)}"
            class="doc-action-link mono"
            target="_blank"
            rel="noopener noreferrer"
            title="Open or download direct 1080p MP4 from GitHub Releases"
          >MP4 ↗</a>
          ${
            collapsible
              ? `<button
                   type="button"
                   class="doc-toggle-btn"
                   data-doc-toggle
                   aria-expanded="${startExpanded ? 'true' : 'false'}"
                   aria-controls="doc-body-${escapeHtml(video.id)}"
                 >${startExpanded ? 'Hide Player' : 'Watch Film'}</button>`
              : ''
          }
        </div>
      </div>

      <div class="driver-doc-body" id="doc-body-${escapeHtml(video.id)}" ${startExpanded ? '' : 'hidden'}>
        <div class="driver-doc-stage">
          <div class="driver-doc-video-wrap">
            <video
              class="driver-doc-video"
              data-doc-video
              controls
              preload="metadata"
              playsinline
              data-driver-id="${escapeHtml(video.id)}"
              data-mp4-url="${escapeHtml(video.mp4Url)}"
            >
              <source src="${escapeHtml(video.mp4Url)}" type="video/mp4" />
              Your browser does not support HTML5 MP4 video playback.
              <a href="${escapeHtml(video.mp4Url)}" target="_blank" rel="noopener noreferrer">Download ${escapeHtml(video.slug)}.mp4</a>.
            </video>
          </div>
          <div class="driver-doc-now-playing">
            <span class="mono driver-doc-np-label">CHAPTER</span>
            <span class="driver-doc-np-title" data-doc-now-playing>
              Act ${firstAct.index || 1} · ${escapeHtml(firstAct.title)}
            </span>
            <span class="mono driver-doc-np-time" data-doc-time-readout>0:00 / ${escapeHtml(durBadge)}</span>
          </div>
        </div>

        <div class="driver-doc-chapters-col">
          <div class="driver-doc-chapters-head">
            <span class="mono">8-ACT CHAPTER JUMP</span>
            <span class="mono driver-doc-chapters-hint">Click any act to seek</span>
          </div>
          <div class="doc-chapters-list" data-doc-chapters role="list" aria-label="Documentary act chapters">
            ${chapterPillsHtml}
          </div>
          <div class="driver-doc-foot mono">
            <span>${video.width || 1920}×${video.height || 1080} · H.264/AAC${video.fileSizeLabel ? ` · ${escapeHtml(video.fileSizeLabel)}` : ''}</span>
            <span class="driver-doc-foot-links">
              <a href="${escapeHtml(video.mp4Url)}" target="_blank" rel="noopener noreferrer">Direct MP4 (CDN) ↗</a>
              ${
                video.githubReleaseUrl
                  ? `<span>·</span><a href="${escapeHtml(video.githubReleaseUrl)}" target="_blank" rel="noopener noreferrer">GitHub Release ↗</a>`
                  : ''
              }
            </span>
          </div>
          ${
            !isPublished
              ? `<p class="driver-doc-pending-note mono">Final 1080p render is queued for release asset upload.</p>`
              : ''
          }
        </div>
      </div>
    </section>
  `;
}

/**
 * Wires interactive chapter seeking, timeupdate active-chapter tracking, and
 * collapse/expand controls for a mounted documentary card.
 */
export function wireDriverDocumentaryCard(rootEl, video) {
  const cardEl = rootEl?.querySelector?.('[data-doc-card]') || (rootEl?.matches?.('[data-doc-card]') ? rootEl : null);
  if (!cardEl || !video) return { destroy() {} };

  const videoEl = cardEl.querySelector('[data-doc-video]');
  const bodyEl = cardEl.querySelector('.driver-doc-body');
  const toggleBtn = cardEl.querySelector('[data-doc-toggle]');
  const nowPlayingEl = cardEl.querySelector('[data-doc-now-playing]');
  const timeReadoutEl = cardEl.querySelector('[data-doc-time-readout]');
  const durationBadgeEl = cardEl.querySelector('[data-doc-duration-badge]');
  const pills = Array.from(cardEl.querySelectorAll('[data-doc-seek]'));
  const chapters = Array.isArray(video.chapters) ? video.chapters : [];

  let currentActIdx = 0;

  function setActiveActUI(idx) {
    const safeIdx = Math.max(0, Math.min(Math.max(0, pills.length - 1), idx));
    currentActIdx = safeIdx;
    pills.forEach((pill, i) => {
      const isAct = i === safeIdx;
      pill.classList.toggle('is-active', isAct);
      pill.setAttribute('aria-current', isAct ? 'true' : 'false');
    });
    const ch = chapters[safeIdx];
    if (ch && nowPlayingEl) {
      nowPlayingEl.textContent = `Act ${ch.index || safeIdx + 1} · ${ch.title}`;
    }
  }

  function updateTimeReadout() {
    if (!videoEl || !timeReadoutEl) return;
    const cur = Number.isFinite(videoEl.currentTime) ? videoEl.currentTime : 0;
    const dur =
      Number.isFinite(videoEl.duration) && videoEl.duration > 0
        ? videoEl.duration
        : Number(video.durationSec) || 0;
    const durStr = dur > 0 ? formatVideoTime(dur) : video.durationLabel || '~9:00';
    timeReadoutEl.textContent = `${formatVideoTime(cur)} / ${durStr}`;
    if (dur > 0 && durationBadgeEl && (!video.durationSec || video.status !== 'published')) {
      durationBadgeEl.textContent = formatVideoTime(dur);
    }
  }

  function syncChapterFromTime() {
    if (!videoEl || !chapters.length) return;
    const t = videoEl.currentTime || 0;
    let foundIdx = 0;
    for (let i = 0; i < chapters.length; i++) {
      const start = Number(chapters[i].startSec) || 0;
      if (t + 0.25 >= start) {
        foundIdx = i;
      }
    }
    if (foundIdx !== currentActIdx) {
      setActiveActUI(foundIdx);
    }
    updateTimeReadout();
  }

  function seekToChapter(idx, { autoplay = true } = {}) {
    const ch = chapters[idx];
    const startSec = Number(ch?.startSec) || 0;
    setActiveActUI(idx);
    if (!videoEl) return;

    const applySeek = () => {
      try {
        const dur = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : Infinity;
        videoEl.currentTime = Math.min(startSec, Math.max(0, dur - 0.1));
      } catch (_e) {
        // ignore invalid seek state
      }
      updateTimeReadout();
      if (autoplay) {
        const playPromise = videoEl.play?.();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    };

    if (videoEl.readyState >= 1) {
      applySeek();
    } else {
      const onMeta = () => {
        videoEl.removeEventListener('loadedmetadata', onMeta);
        applySeek();
      };
      videoEl.addEventListener('loadedmetadata', onMeta, { once: true });
      try {
        videoEl.currentTime = startSec;
      } catch (_e) {
        // will apply on loadedmetadata
      }
      videoEl.load?.();
    }
  }

  const onToggleClick = () => {
    const expanded = cardEl.classList.toggle('is-expanded');
    cardEl.classList.toggle('is-collapsed', !expanded);
    if (bodyEl) bodyEl.hidden = !expanded;
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      toggleBtn.textContent = expanded ? 'Hide Player' : 'Watch Film';
    }
    if (!expanded && videoEl && !videoEl.paused) {
      videoEl.pause();
    }
  };

  toggleBtn?.addEventListener('click', onToggleClick);

  const pillHandlers = pills.map((pill, idx) => {
    const handler = () => seekToChapter(idx, { autoplay: true });
    pill.addEventListener('click', handler);
    return { pill, handler };
  });

  const onLoadedMeta = () => updateTimeReadout();
  videoEl?.addEventListener('timeupdate', syncChapterFromTime);
  videoEl?.addEventListener('seeked', syncChapterFromTime);
  videoEl?.addEventListener('loadedmetadata', onLoadedMeta);

  return {
    videoEl,
    seekToChapter,
    destroy() {
      toggleBtn?.removeEventListener('click', onToggleClick);
      for (const { pill, handler } of pillHandlers) {
        pill.removeEventListener('click', handler);
      }
      if (videoEl) {
        videoEl.removeEventListener('timeupdate', syncChapterFromTime);
        videoEl.removeEventListener('seeked', syncChapterFromTime);
        videoEl.removeEventListener('loadedmetadata', onLoadedMeta);
        try {
          videoEl.pause();
        } catch (_e) {
          // ignore
        }
      }
    },
  };
}

/**
 * Renders and wires the dedicated #videos ("25 Driver Video Series") overview page.
 */
export function mountVideoSeriesPage(
  pageContentEl,
  { driversById, orderedDrivers, roleLabelShort, initialDriverId = null }
) {
  const allVideos = getAllDriverVideos();
  const publishedCount = allVideos.filter((v) => v.status === 'published').length;
  const totalSec = allVideos.reduce((acc, v) => acc + (Number(v.durationSec) || 0), 0);
  const totalActs = allVideos.reduce((acc, v) => acc + (v.chapters?.length || 8), 0);

  let selectedId =
    initialDriverId && DRIVER_VIDEOS[initialDriverId]
      ? initialDriverId
      : allVideos.find((v) => v.status === 'published')?.id || allVideos[0]?.id || 'tp53';
  let roleFilter = 'all';
  let searchQuery = '';
  let featuredHandle = null;

  pageContentEl.innerHTML = `
    <section class="hero-block videos-hero">
      <p class="chapter-kicker">ANIMATED MOLECULAR ONCOLOGY DOCUMENTARY SERIES · 1080P 30FPS</p>
      <h1 class="chapter-title">25 Driver Narrated Video Series</h1>
      <p class="chapter-lead">
        Watch all 25 spotlight human cancer driver documentaries (~8–10 minutes each) with synchronized narration,
        deterministic molecular and pathway animations, and clickable 8-Act chapter navigation from healthy physiology
        to 3D structural vulnerability, clinical resistance, and next-generation engineering.
      </p>
      <div class="meta-strip">
        <div class="meta-cell">
          <span class="meta-label">Complete Series</span>
          <span class="meta-value">${publishedCount} / 25 Films Live</span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">Total Runtime</span>
          <span class="meta-value mono">${escapeHtml(formatTotalRuntime(totalSec || VIDEO_SERIES_STATS.totalDurationSec))}</span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">Structured Chapters</span>
          <span class="meta-value mono">${totalActs} Interactive Acts</span>
        </div>
        <div class="meta-cell">
          <span class="meta-label">Release Archive</span>
          <span class="meta-value">
            <a href="${escapeHtml(VIDEO_RELEASE_URL)}" target="_blank" rel="noopener noreferrer">GitHub Releases (v1) ↗</a>
          </span>
        </div>
      </div>
    </section>

    <div class="videos-featured-slot" id="videos-featured-slot" data-videos="featured"></div>

    <div class="videos-controls-bar">
      <div class="filter-bar" role="group" aria-label="Filter documentary series by driver class" style="margin:0;">
        <button type="button" class="ctrl-btn active" data-video-filter="all">All 25 Films</button>
        <button type="button" class="ctrl-btn" data-video-filter="gas_pedal">Oncogenes</button>
        <button type="button" class="ctrl-btn" data-video-filter="brake">Tumor Suppressors</button>
        <button type="button" class="ctrl-btn" data-video-filter="special">Neo-Enzyme / Circuit</button>
      </div>
      <div class="videos-search-wrap">
        <label for="videos-filter-input" class="sr-only">Filter 25 documentaries by gene, protein, or chapter title</label>
        <input
          type="search"
          id="videos-filter-input"
          class="search-input videos-search-input"
          placeholder="Filter films by gene, protein, or act…"
          autocomplete="off"
          spellcheck="false"
        />
      </div>
    </div>

    <div class="videos-grid" data-videos="grid"></div>
  `;

  const featuredSlotEl = pageContentEl.querySelector('[data-videos="featured"]');
  const gridEl = pageContentEl.querySelector('[data-videos="grid"]');
  const searchInputEl = pageContentEl.querySelector('#videos-filter-input');

  function mountFeatured(driverId, { autoplay = false, scrollToPlayer = false } = {}) {
    const vid = getDriverVideo(driverId) || allVideos[0];
    if (!vid || !featuredSlotEl) return;
    selectedId = vid.id;
    featuredHandle?.destroy?.();

    const drv = driversById[vid.id] || orderedDrivers.find((d) => d.id === vid.id) || null;
    featuredSlotEl.innerHTML = renderDriverDocumentaryCardHtml(vid, drv, {
      collapsible: false,
      startExpanded: true,
      showAllFilmsLink: false,
      showReadChapterLink: true,
    });
    featuredHandle = wireDriverDocumentaryCard(featuredSlotEl, vid);

    gridEl?.querySelectorAll('[data-video-card]').forEach((card) => {
      card.classList.toggle('is-playing', card.dataset.videoCard === selectedId);
    });

    if (scrollToPlayer) {
      featuredSlotEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (autoplay && featuredHandle?.videoEl) {
      const p = featuredHandle.videoEl.play?.();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }

  function renderGrid() {
    if (!gridEl) return;
    const q = searchQuery.trim().toLowerCase();
    const filtered = allVideos.filter((v) => {
      const drv = driversById[v.id] || orderedDrivers.find((d) => d.id === v.id) || {};
      const role = drv.roleType || '';
      if (roleFilter === 'gas_pedal' && role !== 'gas_pedal') return false;
      if (roleFilter === 'brake' && role !== 'brake') return false;
      if (roleFilter === 'special' && role !== 'neo_enzyme' && role !== 'brake_to_gas') return false;
      if (!q) return true;
      const blob = [
        v.symbol,
        v.proteinName,
        v.title,
        drv.oneLineHook,
        ...(v.chapters || []).map((c) => c.title),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });

    if (!filtered.length) {
      gridEl.innerHTML = `<p class="mono" style="grid-column:1/-1;color:var(--ink-muted);padding:18px 0;">No documentaries match that filter.</p>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((v) => {
        const drv = driversById[v.id] || orderedDrivers.find((d) => d.id === v.id) || {};
        const rankPad = String(v.rank).padStart(2, '0');
        const isSelected = v.id === selectedId;
        const actCount = v.chapters?.length || 8;
        const hook = drv.oneLineHook || v.proteinName || '';

        return `
          <article class="video-series-card ${isSelected ? 'is-playing' : ''}" data-video-card="${escapeHtml(v.id)}">
            <div class="vsc-top">
              <span class="vsc-rank mono">#${rankPad}</span>
              <span class="badge badge-${escapeHtml(drv.roleType || 'wt')} vsc-role">${escapeHtml(
                roleLabelShort(drv.roleType)
              )}</span>
              <span class="vsc-duration mono">${escapeHtml(v.durationLabel || '~9:00')}</span>
            </div>
            <h3 class="vsc-title">
              <span class="mono">${escapeHtml(v.symbol)}</span>
              <span class="vsc-protein">${escapeHtml(v.proteinName)}</span>
            </h3>
            <p class="vsc-hook">${escapeHtml(hook)}</p>
            <div class="vsc-meta mono">
              <span>${actCount} Acts · 1080p</span>
              ${v.fileSizeLabel ? `<span>${escapeHtml(v.fileSizeLabel)}</span>` : ''}
            </div>
            <div class="vsc-actions">
              <button type="button" class="vsc-play-btn" data-vsc-play="${escapeHtml(v.id)}">
                <span aria-hidden="true">▶</span> ${isSelected ? 'Loaded in Player' : 'Watch Film'}
              </button>
              <a href="#driver/${escapeHtml(v.id)}" class="vsc-link">Read Chapter →</a>
              <a href="${escapeHtml(v.mp4Url)}" class="vsc-link mono" target="_blank" rel="noopener noreferrer">MP4 ↗</a>
            </div>
          </article>
        `;
      })
      .join('');

    gridEl.querySelectorAll('[data-vsc-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.vscPlay;
        mountFeatured(id, { autoplay: true, scrollToPlayer: true });
        renderGrid();
      });
    });
  }

  pageContentEl.querySelectorAll('[data-video-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      roleFilter = btn.dataset.videoFilter;
      pageContentEl.querySelectorAll('[data-video-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderGrid();
    });
  });

  const onSearchInput = () => {
    searchQuery = searchInputEl?.value || '';
    renderGrid();
  };
  searchInputEl?.addEventListener('input', onSearchInput);

  mountFeatured(selectedId, { autoplay: false, scrollToPlayer: false });
  renderGrid();

  return {
    destroy() {
      searchInputEl?.removeEventListener('input', onSearchInput);
      featuredHandle?.destroy?.();
    },
  };
}
