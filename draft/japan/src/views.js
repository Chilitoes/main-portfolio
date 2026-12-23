// Views for Japan 47: Map (with Okinawa inset, region zoom, small-prefecture quick picker,
// inspector/sheet, private photos), List, Stamps (8 regions + 4 milestones + yearly stats), and Log.
(() => {
  'use strict';
  const JP = window.JP;
  const { el, svg, t } = JP;
  const MAP = window.JAPAN_MAP;
  const BY_CODE = Object.fromEntries(MAP.prefectures.map((p) => [p.code, p]));
  const BY_REGION = Object.fromEntries(MAP.regions.map((r) => [r.id, r]));

  const ui = (JP.ui = {
    tab: 'map',
    selectedCode: null,
    activeRegion: 'all',
    zoomFactor: 1,
    listSearch: '',
    listStatus: 'all',
    listRegion: 'all',
    logYear: 'all',
    editingVisitId: null,
  });

  function currentViewBox() {
    const base = ui.activeRegion === 'all'
      ? MAP.viewBox
      : (BY_REGION[ui.activeRegion] ? BY_REGION[ui.activeRegion].viewBox : MAP.viewBox);
    if (ui.zoomFactor === 1) return base;
    const [x, y, w, h] = base;
    const nw = w / ui.zoomFactor;
    const nh = h / ui.zoomFactor;
    const nx = x + (w - nw) / 2;
    const ny = y + (h - nh) / 2;
    return [nx, ny, nw, nh];
  }

  function isDesktop() {
    return window.innerWidth >= 1024;
  }

  function selectPrefecture(code) {
    ui.selectedCode = code;
    ui.editingVisitId = null;
    if (ui.tab === 'map' && (isDesktop() || JP.map3d.ready)) {
      if (JP.map3d.ready) JP.map3d.show();
      JP.render();
    } else {
      openPrefectureSheet(code);
    }
  }

  function openPrefectureSheet(code) {
    const p = BY_CODE[code];
    if (!p) return;
    const body = buildPrefectureDetail(p, true);
    JP.openSheet(JP.prefBoth(p), body, () => {
      ui.editingVisitId = null;
    });
  }

  // My own pictures from alstonshi.com, only where the place is certain.
  const MINE = {
    'JP-13': [['IMG_6229 2', 'Shibuya Crossing'], ['IMG_6090', 'Meguro River, Tokyo'], ['IMG_0496', 'Skytree & Sakura'], ['IMG_6819 2', 'Street Karts, Tokyo']],
    'JP-14': [['IMG_0393', 'Lake Ashi, Hakone'], ['IMG_0893', 'Great Buddha, Kamakura']],
    'JP-19': [['DSC_0516', 'Arakurayama Sengen Park, Fujiyoshida']],
    'JP-24': [['IMG_2564', 'Wedded Rocks, Ise']],
    'JP-26': [['_U5A6285', 'Boathouses, Ine'], ['_U5A5591', 'Sandbar View, Amanohashidate'], ['IMG_0358', 'Torii by the Water, Miyazu'], ['IMG_0544', 'Canal Boat, Kyoto'], ['IMG_5305 2', 'Rickshaw, Kyoto']],
    'JP-27': [['IMG_5583', 'Dotonbori, Osaka'], ['IMG_0590', 'Osaka Castle'], ['IMG_5931', 'Tsutenkaku, Osaka'], ['_U5A5558', 'Namba Yasaka Shrine, Osaka'], ['IMG_5936', 'Neon Alley, Tsuruhashi']],
    'JP-28': [['_U5A6727', 'Castle in the Clouds, Asago'], ['IMG_6265', 'Café Counter, Toyooka']],
  };
  const minePath = (f, w) => `/images/Japan/${encodeURIComponent(f)}-${w}.webp`;
  function mineStrip(p) {
    const list = MINE[p.code];
    if (!list) return null;
    const open = ([f, name]) => JP.openSheet(name, el('div', { class: 'stack' },
      el('img', { class: 'photo-full', src: minePath(f, 1920), alt: name }),
      el('p', { class: 'muted', text: t('photoBy') }),
    ), () => { if (!isDesktop() && !JP.map3d.ready) openPrefectureSheet(p.code); });
    return el('div', { class: 'mine' }, el('p', { class: 'mine-by', text: t('photoBy') }),
      el('div', { class: 'mine-row' }, list.map((x) => el('button', { type: 'button', 'aria-label': x[1], onclick: () => open(x) }, el('img', { src: minePath(x[0], 480), alt: '', loading: 'lazy', decoding: 'async' })))));
  }

  function buildPrefectureDetail(p, inSheet) {
    const st = JP.store.pref(p.code);
    const status = JP.store.prefStatus(p.code);
    const visits = JP.store.visitsFor(p.code);
    const photos = JP.store.photosFor(p.code);
    const reg = BY_REGION[p.region];

    const rerenderDetail = () => {
      JP.render();
      if (inSheet && document.body.classList.contains('sheet-open')) {
        openPrefectureSheet(p.code);
      }
    };

    // Meta line
    const metaLine = el('div', { class: 'pref-meta' },
      el('span', { text: `${t('region')}: ${JP.regionName(reg)}` }),
      el('span', { text: `${t('capital')}: ${JP.lang === 'ja' ? p.capJa : p.capEn}` }),
    );

    const notesIn = el('textarea', {
      class: 'input textarea',
      rows: 3,
      maxlength: 1000,
      placeholder: t('notesPlaceholder'),
    });
    notesIn.value = st.notes || '';

    // 3-way status buttons. Dated visits mean Visited: they must be removed before switching away.
    const setStatus = async (next) => {
      if (next !== 'visited' && visits.length) {
        JP.toast(JP.L().err.prefecture_has_visits);
        return;
      }
      try {
        await JP.store.setPrefecture(p.code, {
          visited: next === 'visited',
          wantToGo: next === 'want',
          notes: notesIn.value,
        });
        // On a phone the sheet covers the map: step aside so the stamp can be seen. The name tag opens it again.
        if (inSheet && next === 'visited' && status !== 'visited' && ui.tab === 'map' && JP.map3d.ready) {
          JP.closeSheet();
          JP.render();
          JP.map3d.show();
          return;
        }
        rerenderDetail();
      } catch (e) {
        JP.toast(JP.errText(e));
      }
    };
    const statusBar = el('div', { class: 'seg-row', role: 'group', 'aria-label': t('status') },
      el('button', { type: 'button', class: 'seg-btn' + (status === 'unvisited' ? ' on' : ''), text: t('unvisited'), 'aria-pressed': String(status === 'unvisited'), onclick: () => setStatus('unvisited') }),
      el('button', { type: 'button', class: 'seg-btn want' + (status === 'want' ? ' on' : ''), text: t('wantToGo'), 'aria-pressed': String(status === 'want'), onclick: () => setStatus('want') }),
      el('button', { type: 'button', class: 'seg-btn visited' + (status === 'visited' ? ' on' : ''), text: t('visited'), 'aria-pressed': String(status === 'visited'), onclick: () => setStatus('visited') }),
    );

    // Notes editor
    const notesForm = el('form', {
      class: 'stack-sm',
      onsubmit: async (e) => {
        e.preventDefault();
        try {
          await JP.store.setPrefecture(p.code, {
            visited: st.visited,
            wantToGo: st.wantToGo,
            notes: notesIn.value,
          });
          JP.toast(t('notesSaved'));
          rerenderDetail();
        } catch (err) {
          JP.toast(JP.errText(err));
        }
      },
    },
      el('label', { class: 'field' }, el('span', { text: t('notes') }), notesIn),
      el('div', { class: 'btn-row' }, el('button', { type: 'submit', class: 'btn small', text: t('saveNotes') })),
    );

    // Dated visits list + add form
    const visitItems = visits.length
      ? el('ul', { class: 'visit-list' }, visits.map((v) => {
          if (ui.editingVisitId === v.id) {
            const dIn = el('input', { type: 'date', class: 'input', value: v.visitedOn, required: true });
            const nIn = el('input', { type: 'text', class: 'input', value: v.note || '', maxlength: 400, placeholder: t('visitNotePlaceholder') });
            return el('li', { class: 'visit-item editing' },
              el('form', {
                class: 'stack-sm',
                onsubmit: async (e) => {
                  e.preventDefault();
                  try {
                    await JP.store.updateVisit(v.id, dIn.value, nIn.value);
                    ui.editingVisitId = null;
                    JP.toast(t('visitUpdated'));
                    rerenderDetail();
                  } catch (err) {
                    JP.toast(JP.errText(err));
                  }
                },
              },
                dIn,
                nIn,
                el('div', { class: 'btn-row' },
                  el('button', { type: 'submit', class: 'btn small primary', text: t('save') }),
                  el('button', { type: 'button', class: 'btn small quiet', text: t('cancel'), onclick: () => { ui.editingVisitId = null; rerenderDetail(); } }),
                ),
              ),
            );
          }
          return el('li', { class: 'visit-item' },
            el('div', { class: 'visit-main' },
              el('strong', { class: 'visit-date', text: v.visitedOn }),
              v.note ? el('span', { class: 'visit-note', text: v.note }) : null,
            ),
            el('div', { class: 'visit-actions' },
              el('button', { type: 'button', class: 'btn small quiet', text: t('edit'), onclick: () => { ui.editingVisitId = v.id; rerenderDetail(); } }),
              el('button', {
                type: 'button',
                class: 'btn small quiet danger-text',
                text: t('delete'),
                onclick: async () => {
                  try {
                    await JP.store.deleteVisit(v.id);
                    JP.toast(t('visitDeleted'));
                    rerenderDetail();
                  } catch (err) {
                    JP.toast(JP.errText(err));
                  }
                },
              }),
            ),
          );
        }))
      : el('p', { class: 'muted', text: t('noVisitsYet') });

    const newDate = el('input', { type: 'date', class: 'input', value: JP.todayIso(), required: true });
    const newNote = el('input', { type: 'text', class: 'input', maxlength: 400, placeholder: t('visitNotePlaceholder') });
    const addVisitForm = el('form', {
      class: 'stack-sm add-visit-form',
      onsubmit: async (e) => {
        e.preventDefault();
        try {
          await JP.store.addVisit(p.code, newDate.value, newNote.value);
          newNote.value = '';
          JP.toast(t('visitAdded'));
          rerenderDetail();
        } catch (err) {
          JP.toast(JP.errText(err));
        }
      },
    },
      el('div', { class: 'field-grid' },
        el('label', { class: 'field' }, el('span', { text: t('visitDate') }), newDate),
        el('label', { class: 'field' }, el('span', { text: t('visitNote') }), newNote),
      ),
      el('button', { type: 'submit', class: 'btn primary small', text: t('addVisit') }),
    );

    // Photos section
    const maxPrefPhotos = (JP.account.config && JP.account.config.maxPhotosPerPrefecture) || 6;
    const photosSection = buildPhotosSection(p, photos, maxPrefPhotos, rerenderDetail);

    return el('div', { class: 'pref-detail stack' },
      !inSheet ? el('div', { class: 'detail-head' },
        el('h2', { class: 'detail-title', text: JP.prefBoth(p) }),
      ) : null,
      metaLine,
      statusBar,
      inSheet && JP.map3d.ready && ui.tab === 'map' ? null : mineStrip(p),
      notesForm,
      el('div', { class: 'section-rule stack-sm' },
        el('h3', { class: 'subhead', text: t('visitsHeading') }),
        visitItems,
        addVisitForm,
      ),
      photosSection,
    );
  }

  function buildPhotosSection(p, photos, maxPrefPhotos, rerenderDetail) {
    const head = el('div', { class: 'row-between' },
      el('h3', { class: 'subhead', text: t('photosHeading') }),
      JP.store.isSignedIn() ? el('span', { class: 'muted tabular', text: t('photosLimitNote', { n: photos.length, max: maxPrefPhotos }) }) : null,
    );

    if (!JP.store.isSignedIn()) {
      return el('div', { class: 'section-rule stack-sm' },
        head,
        el('div', { class: 'callout' },
          el('p', { text: t('guestPhotoNote') }),
          el('button', { type: 'button', class: 'btn small', text: t('signIn'), onclick: () => JP.account.openSheet() }),
        ),
      );
    }

    const grid = photos.length
      ? el('div', { class: 'photo-grid' }, photos.map((ph) => {
          const img = el('img', { class: 'photo-thumb', alt: ph.caption || JP.prefName(p) });
          JP.store.getPhotoBlobUrl(ph.id).then((url) => {
            if (img.isConnected) img.src = url;
          }).catch(() => {});
          const openLightbox = async () => {
            try {
              const url = await JP.store.getPhotoBlobUrl(ph.id);
              const box = el('div', { class: 'stack' },
                el('img', { class: 'photo-full', src: url, alt: ph.caption || JP.prefName(p) }),
                ph.caption ? el('p', { text: ph.caption }) : null,
                ph.takenOn ? el('p', { class: 'muted', text: ph.takenOn }) : null,
              );
              JP.openSheet(JP.prefBoth(p), box, () => {
                if (!isDesktop()) openPrefectureSheet(p.code);
              });
            } catch (e) {
              JP.toast(JP.errText(e));
            }
          };
          const delBtn = el('button', {
            type: 'button',
            class: 'btn small quiet danger-text',
            text: t('delete'),
            onclick: async () => {
              try {
                await JP.store.deletePhoto(ph.id);
                JP.toast(t('photoDeleted'));
                rerenderDetail();
              } catch (e) {
                JP.toast(JP.errText(e));
              }
            },
          });
          return el('figure', { class: 'photo-tile' },
            el('button', { type: 'button', class: 'photo-btn', 'aria-label': ph.caption || JP.prefName(p), onclick: openLightbox }, img),
            el('figcaption', { class: 'photo-cap' },
              el('span', { class: 'photo-meta', text: [ph.caption, ph.takenOn].filter(Boolean).join(' · ') || `${ph.width}×${ph.height}` }),
              delBtn,
            ),
          );
        }))
      : null;

    let uploadBlock;
    if (photos.length >= maxPrefPhotos) {
      uploadBlock = el('p', { class: 'muted', text: t('photoLimitReached', { max: maxPrefPhotos }) });
    } else {
      const fileIn = el('input', {
        type: 'file',
        accept: 'image/jpeg,image/png,image/webp,image/heic,image/heif',
        class: 'input file-input',
        required: true,
      });
      const capIn = el('input', { type: 'text', class: 'input', maxlength: 200, placeholder: t('photoCaption') });
      const takenIn = el('input', { type: 'date', class: 'input' });
      const upErr = el('p', { class: 'form-err', role: 'alert' });
      const upBtn = el('button', { type: 'submit', class: 'btn small primary', text: t('uploadPhoto') });
      uploadBlock = el('form', {
        class: 'stack-sm',
        onsubmit: async (e) => {
          e.preventDefault();
          const file = fileIn.files && fileIn.files[0];
          if (!file) return;
          upErr.textContent = '';
          upBtn.disabled = true;
          upBtn.textContent = t('uploading');
          try {
            await JP.store.uploadPhoto(p.code, file, capIn.value, takenIn.value);
            fileIn.value = '';
            capIn.value = '';
            takenIn.value = '';
            JP.toast(t('photoUploaded'));
            rerenderDetail();
          } catch (err) {
            upErr.textContent = JP.errText(err);
          } finally {
            upBtn.disabled = false;
            upBtn.textContent = t('uploadPhoto');
          }
        },
      },
        el('label', { class: 'field' }, el('span', { text: t('choosePhoto') }), fileIn),
        el('div', { class: 'field-grid' },
          el('label', { class: 'field' }, el('span', { text: t('photoCaption') }), capIn),
          el('label', { class: 'field' }, el('span', { text: t('photoDate') }), takenIn),
        ),
        upErr,
        upBtn,
      );
    }

    return el('div', { class: 'section-rule stack-sm' }, head, grid, uploadBlock);
  }

  // ── Map Tab ─────────────────────────────────────────────────────────────────

  // Phone: the chosen prefecture under the 3D map, so marking it doesn't hide the map.
  function pickedBar(p) {
    const status = JP.store.prefStatus(p.code);
    const set = async (next) => {
      try {
        if (next !== 'visited' && JP.store.visitsFor(p.code).length) { JP.toast(JP.L().err.prefecture_has_visits); return; }
        await JP.store.setPrefecture(p.code, { visited: next === 'visited', wantToGo: next === 'want', notes: JP.store.pref(p.code).notes || '' });
        JP.render();
      } catch (e) { JP.toast(JP.errText(e)); }
    };
    const b = (id, cls, label) => el('button', { type: 'button', class: `seg-btn ${cls}${status === id ? ' on' : ''}`, 'aria-pressed': String(status === id), text: label, onclick: () => set(status === id ? 'unvisited' : id) });
    return el('div', { class: 'picked-bar' }, b('visited', 'visited', t('visited')), b('want', 'want', t('wantToGo')), el('button', { type: 'button', class: 'seg-btn', text: t('details'), onclick: () => openPrefectureSheet(p.code) }));
  }

  function buildMapTab(stats) {
    const vb = currentViewBox();
    const hoverReadout = el('div', { class: 'map-readout', 'aria-live': 'polite' },
      ui.selectedCode && BY_CODE[ui.selectedCode]
        ? JP.prefBoth(BY_CODE[ui.selectedCode])
        : `${stats.visitedCount}/47 ${t('visited')}`,
    );

    const inset = MAP.insetBox;
    const insetGroupKids = [
      svg('rect', {
        x: inset.x, y: inset.y, width: inset.w, height: inset.h, rx: 3,
        class: 'inset-frame',
      }),
      // Classic printed railway-map L-shaped inset separator
      svg('path', {
        d: `M${inset.x + inset.w + 8} ${inset.y} V${inset.y + inset.h + 8} H${inset.x}`,
        class: 'inset-divider',
      }),
      svg('text', {
        x: inset.x + 10,
        y: inset.y + 24,
        class: 'inset-label',
      }, JP.lang === 'ja' ? '沖縄県' : 'Okinawa'),
    ];

    const mainPaths = [];
    const insetPaths = [];

    for (const p of MAP.prefectures) {
      const status = JP.store.prefStatus(p.code);
      const isSelected = ui.selectedCode === p.code;
      const inRegion = ui.activeRegion === 'all' || ui.activeRegion === p.region;
      const pathNode = svg('path', {
        d: p.d,
        'data-code': p.code,
        'data-status': status,
        tabindex: '0',
        role: 'button',
        'aria-label': `${JP.prefBoth(p)} (${t(status === 'want' ? 'wantToGo' : status)})`,
        class: `pref-path ${status}${isSelected ? ' selected' : ''}${inRegion ? '' : ' dimmed'}`,
      });
      pathNode.addEventListener('click', () => selectPrefecture(p.code));
      pathNode.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectPrefecture(p.code);
        }
      });
      pathNode.addEventListener('mouseenter', () => {
        hoverReadout.textContent = `${JP.prefBoth(p)} · ${t(status === 'want' ? 'wantToGo' : status)}`;
      });
      if (p.inset) insetPaths.push(pathNode);
      else mainPaths.push(pathNode);
    }

    // Okinawa inset: full size in the Japan Sea corner for All Japan; for Kyushu-Okinawa, shrunk into
    // the open sea at that view's bottom-left corner so Okinawa stays on the map.
    let insetTransform = null;
    if (ui.activeRegion === 'kyushu-okinawa') {
      const s = 0.36;
      const [rx, ry, , rh] = BY_REGION['kyushu-okinawa'].viewBox;
      insetTransform = `translate(${rx + 1.5 - inset.x * s} ${ry + rh - 5 - (inset.y + inset.h) * s}) scale(${s})`;
    }
    const showInset = ui.activeRegion === 'all' || ui.activeRegion === 'kyushu-okinawa';
    const mapSvg = svg('svg', {
      viewBox: vb.join(' '),
      class: 'japan-svg',
      role: 'img',
      'aria-label': t('title'),
    },
      svg('g', { class: 'main-islands' }, mainPaths),
      showInset ? svg('g', { class: 'okinawa-inset', transform: insetTransform }, insetGroupKids, insetPaths) : null,
    );

    // Interactive Okinawa inset label button (always >=44px tap target in HTML!)
    const okinawaStatus = JP.store.prefStatus('JP-47');
    const okinawaQuickBtn = el('button', {
      type: 'button',
      class: `okinawa-chip ${okinawaStatus}`,
      text: JP.lang === 'ja' ? '沖縄県' : 'Okinawa · 沖縄',
      onclick: () => selectPrefecture('JP-47'),
    });

    const on3d = JP.map3d.ready;
    if (!on3d) JP.map3d.start();
    const zoomControls = el('div', { class: 'zoom-bar' + (on3d ? ' in-map' : '') },
      el('button', {
        type: 'button',
        class: 'btn small',
        text: '+',
        'aria-label': t('zoomIn'),
        onclick: () => { if (on3d) return JP.map3d.zoom(1 / 1.5); ui.zoomFactor = Math.min(3, Number((ui.zoomFactor + 0.5).toFixed(1))); JP.render(); },
      }),
      el('button', {
        type: 'button',
        class: 'btn small',
        text: '−',
        'aria-label': t('zoomOut'),
        onclick: () => { if (on3d) return JP.map3d.zoom(1.5); ui.zoomFactor = Math.max(1, Number((ui.zoomFactor - 0.5).toFixed(1))); JP.render(); },
      }),
      el('button', {
        type: 'button',
        class: 'btn small',
        text: t('allJapan'),
        'aria-label': t('zoomReset'),
        onclick: () => { ui.activeRegion = 'all'; ui.zoomFactor = 1; if (on3d) { ui.selectedCode = null; JP.map3d.reset(); } JP.render(); },
      }),
      on3d ? null : okinawaQuickBtn,
      on3d ? null : hoverReadout,
    );

    const legend = el('div', { class: 'legend' },
      el('span', { class: 'legend-item' }, el('span', { class: 'swatch visited' }), `${t('visited')} (${stats.visitedCount})`),
      el('span', { class: 'legend-item' }, el('span', { class: 'swatch want' }), `${t('wantToGo')} (${stats.wantCount})`),
      el('span', { class: 'legend-item' }, el('span', { class: 'swatch unvisited' }), `${t('unvisited')} (${47 - stats.visitedCount - stats.wantCount})`),
    );

    // Region zoom & filter bar (makes small prefectures like Tokyo, Osaka, Kagawa, Nara huge on phone!)
    const regionBar = el('div', { class: 'region-bar', role: 'group', 'aria-label': t('region') },
      el('button', {
        type: 'button',
        class: 'reg-btn' + (ui.activeRegion === 'all' ? ' on' : ''),
        text: `${t('allJapan')} (${stats.visitedCount}/47)`,
        onclick: () => { ui.activeRegion = 'all'; ui.zoomFactor = 1; if (on3d) { ui.selectedCode = null; JP.map3d.reset(); } JP.render(); },
      }),
      stats.regions.map((r) => el('button', {
        type: 'button',
        class: 'reg-btn' + (ui.activeRegion === r.id ? ' on' : '') + (r.complete ? ' complete' : ''),
        text: `${JP.regionName(r)} ${r.visited}/${r.total}`,
        onclick: () => { ui.activeRegion = r.id; ui.zoomFactor = 1; if (on3d) { ui.selectedCode = null; JP.map3d.reset(); } JP.render(); },
      })),
    );

    // Quick-pick prefecture buttons for the active region (or small/popular prefectures when All)
    const visiblePrefs = ui.activeRegion === 'all'
      ? MAP.prefectures
      : MAP.prefectures.filter((p) => p.region === ui.activeRegion);

    const quickList = el('div', { class: 'quick-pick' },
      el('h2', { class: 'section-label', text: ui.activeRegion === 'all' ? t('quickPickTitle') : JP.regionName(BY_REGION[ui.activeRegion]) }),
      el('div', { class: 'pref-chip-grid' }, visiblePrefs.map((p) => {
        const st = JP.store.prefStatus(p.code);
        return el('button', {
          type: 'button',
          class: `pref-pick ${st}${ui.selectedCode === p.code ? ' selected' : ''}`,
          'data-pref-pick': p.code,
          onclick: () => selectPrefecture(p.code),
        },
          el('span', { class: 'pref-pick-name', text: JP.lang === 'ja' ? p.ja : p.en }),
          el('span', { class: 'pref-pick-sub', text: JP.lang === 'ja' ? p.en : p.ja }),
        );
      })),
    );

    if (on3d) JP.map3d.sync({ selected: ui.selectedCode, activeRegion: ui.activeRegion });
    const mapStage = el('div', { class: 'map-stage' },
      on3d ? null : zoomControls,
      el('div', { class: 'map-canvas' + (on3d ? ' is-3d' : '') },
        on3d
          ? [el('div', { class: 'map3d-box' }, JP.map3d.mount({
              onPick: (code, again) => {
                if (code && (again || code === ui.selectedCode)) return isDesktop() ? null : openPrefectureSheet(code);
                ui.selectedCode = code;
                ui.editingVisitId = null;
                JP.render();
                return null;
              },
              onHover: (code) => {
                hoverReadout.textContent = code ? `${JP.prefBoth(BY_CODE[code])} · ${t(JP.store.prefStatus(code) === 'want' ? 'wantToGo' : JP.store.prefStatus(code))}` : `${stats.visitedCount}/47 ${t('visited')}`;
              },
            }), zoomControls, ui.activeRegion === 'kyushu-okinawa' && ui.selectedCode !== 'JP-47' ? okinawaQuickBtn : null),
            !isDesktop() && ui.selectedCode ? pickedBar(BY_CODE[ui.selectedCode]) : null,
            !isDesktop() && ui.selectedCode ? mineStrip(BY_CODE[ui.selectedCode]) : null]
          : mapSvg,
      ),
      legend,
      regionBar,
    );

    const sideCol = el('div', { class: 'map-side' },
      isDesktop() && ui.selectedCode && BY_CODE[ui.selectedCode]
        ? buildPrefectureDetail(BY_CODE[ui.selectedCode], false)
        : [
            el('p', { class: 'muted select-hint', text: t('selectPrefPrompt') }),
            quickList,
          ],
    );

    // On mobile, show quickList right under the map; on desktop, when a prefecture is selected in sideCol, still keep quickList under mapStage
    return el('div', { class: 'map-layout' },
      el('div', { class: 'map-main' },
        mapStage,
        isDesktop() && ui.selectedCode ? quickList : null,
      ),
      sideCol,
    );
  }

  // ── List Tab ────────────────────────────────────────────────────────────────

  function buildListTab(stats) {
    const resultsWrap = el('div', { class: 'stack' });
    const renderResults = () => {
      const q = ui.listSearch.trim().toLowerCase();
      const groups = [];
      for (const reg of stats.regions) {
        if (ui.listRegion !== 'all' && ui.listRegion !== reg.id) continue;
        const items = MAP.prefectures.filter((p) => {
          if (p.region !== reg.id) return false;
          const pst = JP.store.prefStatus(p.code);
          if (ui.listStatus !== 'all' && pst !== ui.listStatus) return false;
          if (q) {
            const hay = `${p.en} ${p.ja} ${p.capEn} ${p.capJa} ${p.code}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        if (!items.length) continue;
        groups.push(el('section', { class: 'region-group' },
          el('div', { class: 'region-group-head' },
            el('h2', { text: JP.regionName(reg) }),
            el('span', { class: 'tabular muted', text: `${reg.visited}/${reg.total}` }),
          ),
          el('div', { class: 'pref-rows' }, items.map((p) => {
            const pst = JP.store.prefStatus(p.code);
            const vCount = JP.store.visitsFor(p.code).length;
            const phCount = JP.store.photosFor(p.code).length;
            const extras = [];
            if (vCount) extras.push(t('visitCount', { n: vCount }));
            if (phCount) extras.push(t('photoCount', { n: phCount }));
            return el('button', {
              type: 'button',
              class: `pref-row ${pst}`,
              'data-pref-row': p.code,
              onclick: () => selectPrefecture(p.code),
            },
              el('span', { class: 'pref-row-left' },
                el('strong', { text: JP.prefName(p) }),
                el('span', { class: 'muted', text: JP.lang === 'ja' ? p.en : p.ja }),
              ),
              el('span', { class: 'pref-row-right' },
                extras.length ? el('span', { class: 'muted', text: extras.join(' · ') }) : null,
                el('span', { class: `status-mark ${pst}`, text: pst === 'unvisited' ? '—' : t(pst === 'want' ? 'wantToGo' : 'visited') }),
              ),
            );
          })),
        ));
      }
      resultsWrap.replaceChildren(...(groups.length ? groups : [el('p', { class: 'muted', text: t('noMatches') })]));
    };

    const searchIn = el('input', {
      type: 'search',
      class: 'input',
      value: ui.listSearch,
      placeholder: t('searchPlaceholder'),
      oninput: (e) => { ui.listSearch = e.target.value; renderResults(); },
    });
    const statusBtns = el('div', { class: 'seg-row' },
      ['all', 'visited', 'want', 'unvisited'].map((st) => el('button', {
        type: 'button',
        class: 'seg-btn' + (ui.listStatus === st ? ' on' : ''),
        text: t(st === 'want' ? 'wantToGo' : st),
        onclick: () => { ui.listStatus = st; JP.render(); },
      })),
    );

    const regSelect = el('select', {
      class: 'input',
      'aria-label': t('region'),
      onchange: (e) => { ui.listRegion = e.target.value; renderResults(); },
    },
      el('option', { value: 'all', text: `${t('allJapan')} (47)`, selected: ui.listRegion === 'all' }),
      stats.regions.map((r) => el('option', {
        value: r.id,
        text: `${JP.regionName(r)} (${r.visited}/${r.total})`,
        selected: ui.listRegion === r.id,
      })),
    );

    renderResults();

    return el('div', { class: 'stack' },
      el('div', { class: 'filter-bar stack-sm' },
        el('div', { class: 'field-grid' }, searchIn, regSelect),
        statusBtns,
      ),
      resultsWrap,
    );
  }

  // ── Stamps & Stats Tab ──────────────────────────────────────────────────────

  function buildStampsTab(stats) {
    const pct = Math.round((stats.visitedCount / 47) * 100);
    const summary = el('section', { class: 'passport-hero' },
      el('div', { class: 'passport-top' },
        el('div', {},
          el('h1', { class: 'passport-title', text: t('passportTitle') }),
          el('p', { class: 'muted', text: `${pct}%` }),
        ),
        el('div', { class: 'passport-fraction tabular' },
          el('span', { class: 'big-num', text: String(stats.visitedCount) }),
          el('span', { class: 'big-den', text: ' / 47' }),
        ),
      ),
      el('div', { class: 'progress-track', role: 'progressbar', 'aria-valuenow': String(stats.visitedCount), 'aria-valuemin': '0', 'aria-valuemax': '47' },
        el('div', { class: 'progress-fill', style: { width: `${pct}%` } }),
      ),
      el('dl', { class: 'stat-ledger' },
        el('div', {}, el('dt', { text: t('wantToGoCount') }), el('dd', { class: 'tabular', text: String(stats.wantCount) })),
        el('div', {}, el('dt', { text: t('totalVisits') }), el('dd', { class: 'tabular', text: String(stats.totalVisits) })),
        el('div', {}, el('dt', { text: t('firstVisit') }), el('dd', { class: 'tabular', text: stats.firstVisit || t('noneRecorded') })),
        el('div', {}, el('dt', { text: t('latestVisit') }), el('dd', { class: 'tabular', text: stats.latestVisit || t('noneRecorded') })),
      ),
    );

    const milestones = el('section', { class: 'section-rule stack-sm' },
      el('h2', { class: 'section-label', text: t('milestonesTitle') }),
      el('div', { class: 'stamp-grid' }, stats.milestones.map((m) => el('div', {
        class: 'stamp-cell' + (m.earned ? ' earned' : ''),
        'data-milestone': String(m.target),
      },
        JP.stampSvg('milestone', m.target, m.earned),
        el('strong', { text: t(m.titleKey) }),
        el('span', { class: 'muted', text: t(m.subKey) }),
        el('span', { class: m.earned ? 'stamp-flag earned' : 'stamp-flag', text: m.earned ? t('earned') : t('locked') }),
      ))),
    );

    const regions = el('section', { class: 'section-rule stack-sm' },
      el('h2', { class: 'section-label', text: t('regionsTitle') }),
      el('div', { class: 'stamp-grid' }, stats.regions.map((r) => el('div', {
        class: 'stamp-cell' + (r.complete ? ' earned' : ''),
        'data-region-stamp': r.id,
      },
        JP.stampSvg('region', r.id, r.complete),
        el('strong', { text: JP.regionName(r) }),
        el('span', { class: 'tabular muted', text: `${r.visited} / ${r.total}` }),
        el('span', { class: r.complete ? 'stamp-flag earned' : 'stamp-flag', text: r.complete ? t('earned') : t('locked') }),
      ))),
    );

    const maxYearCount = stats.visitsByYear.reduce((m, r) => Math.max(m, r.count), 1);
    const yearly = el('section', { class: 'section-rule stack-sm' },
      el('h2', { class: 'section-label', text: t('visitsPerYearTitle') }),
      stats.visitsByYear.length
        ? el('div', { class: 'year-bars' }, stats.visitsByYear.map((row) => el('div', { class: 'year-row' },
            el('span', { class: 'year-label tabular', text: row.year }),
            el('div', { class: 'year-track' },
              el('div', { class: 'year-fill', style: { width: `${Math.max(8, Math.round((row.count / maxYearCount) * 100))}%` } }),
            ),
            el('span', { class: 'year-count tabular', text: String(row.count) }),
          )))
        : el('p', { class: 'muted', text: t('noDatedVisitsForChart') }),
    );

    return el('div', { class: 'stack' }, summary, milestones, regions, yearly);
  }

  // ── Log & Backup Tab ────────────────────────────────────────────────────────

  function buildLogTab(stats) {
    const years = stats.visitsByYear.map((y) => y.year);
    if (ui.logYear !== 'all' && !years.includes(ui.logYear)) ui.logYear = 'all';
    const yearFilter = years.length
      ? el('div', { class: 'region-bar' },
          el('button', { type: 'button', class: 'reg-btn' + (ui.logYear === 'all' ? ' on' : ''), text: t('allYears'), onclick: () => { ui.logYear = 'all'; JP.render(); } }),
          years.map((y) => el('button', { type: 'button', class: 'reg-btn' + (ui.logYear === y ? ' on' : ''), text: y, onclick: () => { ui.logYear = y; JP.render(); } })),
        )
      : null;

    const shown = JP.store.state.visits.filter((v) => ui.logYear === 'all' || v.visitedOn.startsWith(ui.logYear));

    const logList = shown.length
      ? el('ul', { class: 'log-list' }, shown.map((v) => {
          const p = BY_CODE[v.code];
          return el('li', { class: 'log-row' },
            el('button', {
              type: 'button',
              class: 'log-btn',
              onclick: () => selectPrefecture(v.code),
            },
              el('span', { class: 'log-date tabular', text: v.visitedOn }),
              el('span', { class: 'log-pref' },
                el('strong', { text: p ? JP.prefBoth(p) : v.code }),
                v.note ? el('span', { class: 'muted', text: v.note }) : null,
              ),
            ),
          );
        }))
      : el('p', { class: 'muted', text: t('noLogEntries') });

    // Export / Import JSON + Map Credit
    const importInput = el('input', {
      type: 'file',
      accept: 'application/json,.json',
      class: 'sr-only',
      onchange: async (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          if (f.size > JP.store.MAX_IMPORT_BYTES) throw new Error(t('importTooLarge'));
          const text = await f.text();
          const res = await JP.store.importJsonText(text);
          JP.toast(t('importDone', { visits: res.visitsAdded || 0, prefs: res.prefecturesUpdated || 0 }));
          JP.render();
        } catch (err) {
          JP.toast(JP.errText(err));
        } finally {
          importInput.value = '';
        }
      },
    });

    const dataSection = el('section', { class: 'section-rule stack-sm' },
      el('h2', { class: 'section-label', text: t('dataTitle') }),
      el('p', { class: 'muted', text: t('importNote') }),
      el('div', { class: 'btn-row' },
        el('button', {
          type: 'button',
          class: 'btn small',
          text: t('exportJson'),
          onclick: async () => {
            try {
              const payload = await JP.store.exportData();
              const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = el('a', { href: url, download: `japan47-backup-${JP.todayIso()}.json` });
              document.body.appendChild(a);
              a.click();
              a.remove();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
              JP.toast(t('exportDone'));
            } catch (err) {
              JP.toast(JP.errText(err));
            }
          },
        }),
        el('button', {
          type: 'button',
          class: 'btn small',
          text: t('importJson'),
          onclick: () => importInput.click(),
        }),
        importInput,
      ),
      el('p', { class: 'credit-line' },
        el('strong', { text: `${t('mapCreditLabel')}: ` }),
        el('a', {
          href: MAP.source.url,
          target: '_blank',
          rel: 'noopener noreferrer',
          text: t('mapCreditText'),
        }),
      ),
    );

    return el('div', { class: 'stack' },
      el('h1', { class: 'passport-title', text: t('logTitle') }),
      yearFilter,
      logList,
      dataSection,
    );
  }

  // ── App Shell ───────────────────────────────────────────────────────────────

  JP.render = () => {
    const root = document.getElementById('app');
    if (!root) return;
    const stats = JP.store.computeStats();

    const accountBtn = JP.store.isSignedIn() && JP.account.user
      ? el('button', {
          type: 'button',
          class: 'top-btn account-on',
          'aria-label': t('account'),
          onclick: () => JP.account.openSheet(),
        }, el('span', { class: 'avatar', text: (JP.account.user.name || '?').slice(0, 1).toUpperCase() }))
      : el('button', {
          type: 'button',
          class: 'top-btn',
          text: t('signIn'),
          onclick: () => JP.account.openSheet(),
        });

    const header = el('header', { class: 'topbar' },
      el('div', { class: 'brand-wrap' },
        el('span', { class: 'brand-mark', text: t('brand') }),
        el('span', { class: 'brand-tally tabular', text: `${stats.visitedCount}/47` }),
      ),
      el('div', { class: 'top-actions' },
        el('button', {
          type: 'button',
          class: 'top-btn',
          text: t('langSwitch'),
          'aria-label': t('langSwitchAria'),
          onclick: () => {
            JP.setLang(JP.lang === 'en' ? 'ja' : 'en');
            JP.render();
          },
        }),
        accountBtn,
      ),
    );

    const tabs = el('nav', { class: 'tabs', 'aria-label': 'Primary' },
      [
        ['map', t('tabMap')],
        ['list', t('tabList')],
        ['stamps', t('tabStamps')],
        ['log', t('tabLog')],
      ].map(([id, label]) => el('button', {
        type: 'button',
        class: 'tab' + (ui.tab === id ? ' on' : ''),
        'aria-current': ui.tab === id ? 'page' : null,
        'data-tab': id,
        text: label,
        onclick: () => { ui.tab = id; JP.render(); window.scrollTo(0, 0); },
      })),
    );

    const guestNote = !JP.store.isSignedIn()
      ? el('div', { class: 'guest-strip' },
          el('span', { text: t('guestShort') }),
          el('button', { type: 'button', class: 'btn small quiet', title: t('guestBanner'), text: t('guestBtn'), onclick: () => JP.account.openSheet() }),
        )
      : null;

    let viewNode;
    if (ui.tab === 'map') viewNode = buildMapTab(stats);
    else if (ui.tab === 'list') viewNode = buildListTab(stats);
    else if (ui.tab === 'stamps') viewNode = buildStampsTab(stats);
    else viewNode = buildLogTab(stats);

    const main = el('main', { id: 'main' }, guestNote, viewNode);
    root.replaceChildren(header, tabs, main);
  };
})();
