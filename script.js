/* ==========================================================================
   HYUNAH & HYUNJU — Interactive Twin Kids Model Portfolio Script
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 다국어(KR / JP / EN) 텍스트 사전 & 모델 프로필 데이터
  ------------------------------------------------------------------------- */
  const TRANSLATIONS = {
    ko: {
      brandSub: "TWIN KIDS MODELS",
      navModels: "프로필",
      navFeatured: "주요 활동",
      navGallery: "갤러리",
      navContact: "섭외 문의",
      heroBadge: "KIDS-TOKEI 공인 쌍둥이 모델",
      heroHintDesktop: "각 모델 위에 마우스를 올리면 상세 프로필이 동적으로 나타납니다",
      heroHintMobile: "사진을 터치하거나 좌우로 스와이프해 프로필을 확인해보세요",
      viewProfile: "프로필 보기",
      certBadge: "KIDS-TOKEI 공인 모델",
      hyunahNameMain: "이현아",
      hyunjuNameMain: "이현주",
      hyunahNameLocal: "이현아 · イ ヒョンア",
      hyunjuNameLocal: "이현주 · イ ヒョンジュ",
      hyunahTab: "이현아 (HYUNAH)",
      hyunjuTab: "이현주 (HYUNJU)",
      labelDob: "생년월일",
      labelAgeGender: "나이 · 성별",
      ageGenderVal: "7세 · 여자",
      labelHeight: "신장",
      labelSizes: "3사이즈 (B·W·H)",
      asOfDate: "* 2026년 6월 측정 기준",
      btnCompCard: "컴카드 원본 보기",
      btnGallery: "화보 보기",
      scrollExplore: "PORTFOLIO",
      featuredTitle: "주요 활동 및 화보",
      featuredDesc:
        "쌍둥이 특유의 밝은 에너지와 완벽한 호흡으로 브랜드 카탈로그, 스튜디오 화보, 무대 공연까지 폭넓게 활동하고 있습니다.",
      zoomLabel: "크게 보기",
      featuredBody:
        'KIDS-TOKEI × 토이저러스(Toys"R"Us) 2026 Autumn 오리지널 브랜드 카탈로그 메인 커버 모델로 선정되어, 사랑스럽고 생동감 넘치는 쌍둥이 케미를 선보였습니다.',
      career1Title: "KIDS-TOKEI 공인 모델",
      career1Desc: "일본 키즈토케이(キッズ時計) 정식 인증 쌍둥이 키즈 모델",
      career2Title: "브랜드 & 스튜디오 화보",
      career2Desc: "캐주얼, 포멀, 스쿨룩 등 다양한 콘셉트의 자연스러운 표정 연기",
      career3Title: "한국무용 & 무대 퍼포먼스",
      career3Desc: "거리 퍼레이드 및 공연 무대 경험을 통한 뛰어난 표현력과 집중력",
      hyunahCompBtn: "이현아 컴카드",
      hyunjuCompBtn: "이현주 컴카드",
      galleryTitle: "화보 & 활동 갤러리",
      galleryDesc: "사진을 클릭하시면 고화질 원본으로 감상하실 수 있습니다.",
      filterAll: "전체",
      filterStudio: "스튜디오 화보",
      filterComp: "컴카드 & 카탈로그",
      filterStage: "공연 & 무대",
      contactTitle: "촬영 및 섭외 문의",
      contactDesc:
        "광고, 카탈로그, 의류 피팅, 방송 및 공연 섭외 문의는 아래 KIDS-TOKEI 공식 창구를 통해 연락해 주세요.",
      copyEmail: "이메일 복사",
      copiedToast: "이메일 주소가 복사되었습니다: model@kids-tokei.com",
      backToTop: "맨 위로 ↑",
    },
    ja: {
      brandSub: "TWIN KIDS MODELS",
      navModels: "プロフィール",
      navFeatured: "主な活動",
      navGallery: "ギャラリー",
      navContact: "お問い合わせ",
      heroBadge: "キッズ時計 認定双子モデル",
      heroHintDesktop: "モデルにカーソルを合わせるとプロフィールが表示されます",
      heroHintMobile: "写真をタップまたは左右スワイプでプロフィール切替",
      viewProfile: "プロフィール",
      certBadge: "キッズ時計認定モデル",
      hyunahNameMain: "イ ヒョンア",
      hyunjuNameMain: "イ ヒョンジュ",
      hyunahNameLocal: "イ ヒョンア · 이현아",
      hyunjuNameLocal: "イ ヒョンジュ · 이현주",
      hyunahTab: "ヒョンア (HYUNAH)",
      hyunjuTab: "ヒョンジュ (HYUNJU)",
      labelDob: "生年月日",
      labelAgeGender: "年齢 · 性別",
      ageGenderVal: "7歳 · 女の子",
      labelHeight: "身長",
      labelSizes: "3サイズ (B·W·H)",
      asOfDate: "※ 2026年6月時点",
      btnCompCard: "コンポジを見る",
      btnGallery: "ギャラリー",
      scrollExplore: "PORTFOLIO",
      featuredTitle: "主な活動・実績",
      featuredDesc:
        "双子ならではの明るい笑顔と息の合った表現力で、ブランドカタログ、スタジオ撮影、ステージ公演まで幅広く活動しています。",
      zoomLabel: "拡大表示",
      featuredBody:
        "キッズ時計 × トイザらス・ベビーザらス 2026 Autumn オリジナルブランドカタログのメインカバーモデルに選出されました。",
      career1Title: "キッズ時計認定モデル",
      career1Desc: "KIDS-TOKEI 公式認定の双子キッズモデルとして活動中",
      career2Title: "カタログ・スタジオ撮影",
      career2Desc: "カジュアル・フォーマル・スクールなど幅広いスタイリングに対応",
      career3Title: "韓国伝統舞踊・ステージ経験",
      career3Desc: "パレードや舞台公演で培った豊かな表現力と集中力",
      hyunahCompBtn: "ヒョンア コンポジ",
      hyunjuCompBtn: "ヒョンジュ コンポジ",
      galleryTitle: "ポートフォリオギャラリー",
      galleryDesc: "写真をクリックすると高画質でご覧いただけます。",
      filterAll: "すべて",
      filterStudio: "スタジオ",
      filterComp: "コンポジ・カタログ",
      filterStage: "ステージ・公演",
      contactTitle: "お仕事のご依頼・お問い合わせ",
      contactDesc:
        "広告・カタログ・ファッション撮影・イベント出演のご依頼は、下記キッズ時計公式窓口までお願いいたします。",
      copyEmail: "メールをコピー",
      copiedToast: "メールアドレスをコピーしました: model@kids-tokei.com",
      backToTop: "トップへ ↑",
    },
    en: {
      brandSub: "TWIN KIDS MODELS",
      navModels: "Profiles",
      navFeatured: "Featured",
      navGallery: "Gallery",
      navContact: "Contact",
      heroBadge: "KIDS-TOKEI CERTIFIED TWIN MODELS",
      heroHintDesktop: "Hover over either model to dynamically reveal her profile",
      heroHintMobile: "Tap or swipe left/right to explore each profile",
      viewProfile: "View Profile",
      certBadge: "KIDS-TOKEI Certified",
      hyunahNameMain: "Hyunah Lee",
      hyunjuNameMain: "Hyunju Lee",
      hyunahNameLocal: "이현아 · イ ヒョンア",
      hyunjuNameLocal: "이현주 · イ ヒョンジュ",
      hyunahTab: "HYUNAH LEE",
      hyunjuTab: "HYUNJU LEE",
      labelDob: "Date of Birth",
      labelAgeGender: "Age · Gender",
      ageGenderVal: "7 yrs · Girl",
      labelHeight: "Height",
      labelSizes: "3 Sizes (B·W·H)",
      asOfDate: "* Measured as of June 2026",
      btnCompCard: "View Comp Card",
      btnGallery: "Gallery",
      scrollExplore: "PORTFOLIO",
      featuredTitle: "Featured Work & Career",
      featuredDesc:
        "Bringing radiant twin chemistry to brand catalogs, fashion editorials, and traditional dance stage performances.",
      zoomLabel: "Enlarge",
      featuredBody:
        'Featured as the cover models for the Toys"R"Us Original Brand Catalog 2026 Autumn by KIDS-TOKEI, showcasing bright energy and natural twin harmony.',
      career1Title: "KIDS-TOKEI Certified Models",
      career1Desc: "Officially certified twin kids models representing KIDS-TOKEI Japan",
      career2Title: "Brand & Studio Editorials",
      career2Desc: "Versatile expression across casual, formal, and school-look styling",
      career3Title: "Traditional Dance & Stage",
      career3Desc: "Experienced in cultural parades and live stage performances",
      hyunahCompBtn: "Hyunah Comp Card",
      hyunjuCompBtn: "Hyunju Comp Card",
      galleryTitle: "Portfolio Gallery",
      galleryDesc: "Click any photo to view in full resolution.",
      filterAll: "All",
      filterStudio: "Studio",
      filterComp: "Comp Card & Catalog",
      filterStage: "Stage & Dance",
      contactTitle: "Booking & Casting Inquiries",
      contactDesc:
        "For commercial, catalog, fashion lookbook, or event bookings, please reach out through KIDS-TOKEI.",
      copyEmail: "Copy Email",
      copiedToast: "Email copied: model@kids-tokei.com",
      backToTop: "Back to Top ↑",
    },
  };

  const MODELS = {
    hyunah: {
      id: "hyunah",
      enName: "HYUNAH LEE",
      kana: "イ ヒョンア",
      chip: "TWIN A",
      dob: "2018.12.24",
      height: "130",
      sizes: "69 · 59 · 79",
      compCardSrc: "images/hyunah-compcard.jpg",
      compCardCaption: "HYUNAH LEE (이현아) — KIDS-TOKEI Official Comp Card",
    },
    hyunju: {
      id: "hyunju",
      enName: "HYUNJU LEE",
      kana: "イ ヒョンジュ",
      chip: "TWIN B",
      dob: "2018.12.24",
      height: "130",
      sizes: "61 · 58 · 69",
      compCardSrc: "images/hyunju-compcard.jpg",
      compCardCaption: "HYUNJU LEE (이현주) — KIDS-TOKEI Official Comp Card",
    },
  };

  let currentLang = "ko";
  let activeMobileModel = "hyunah";

  /* ------------------------------------------------------------------------
     2. 스플릿 스테이지 인터랙션 (데스크톱 호버 + 미세 패럴랙스 + 모바일 탭)
  ------------------------------------------------------------------------- */
  const twinStage = document.getElementById("twinStage");
  const panelHyunah = document.getElementById("panel-hyunah");
  const panelHyunju = document.getElementById("panel-hyunju");
  const panels = [panelHyunah, panelHyunju];
  const mobileProfileStage = document.getElementById("mobileProfileStage");
  const mobileTabsContainer = document.getElementById("mobileTabs");
  const mobileProfileCard = document.getElementById("mobileProfileCard");
  const mobileTabs = document.querySelectorAll(".mobile-tab");

  const mobileMql = window.matchMedia("(max-width: 960px)");
  const isMobileViewport = () => mobileMql.matches;

  function setHoverState(modelId) {
    twinStage.classList.remove("hover-hyunah", "hover-hyunju");
    if (modelId === "hyunah") twinStage.classList.add("hover-hyunah");
    if (modelId === "hyunju") twinStage.classList.add("hover-hyunju");
  }

  panels.forEach((panel) => {
    const modelId = panel.dataset.model;
    const watermark = panel.querySelector(".watermark-name");
    const portrait = panel.querySelector(".portrait-wrap");

    // 데스크톱 호버 진입
    panel.addEventListener("mouseenter", () => {
      if (isMobileViewport()) return;
      setHoverState(modelId);
      panel.setAttribute("aria-expanded", "true");
    });

    // 데스크톱 마우스 움직임에 따른 부드러운 3D 패럴랙스
    panel.addEventListener("mousemove", (e) => {
      if (isMobileViewport()) return;
      const rect = panel.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      if (watermark) {
        watermark.style.transform = `translateX(calc(-50% + ${-relX * 26}px)) translateY(${-relY * 14}px)`;
      }
      if (portrait) {
        portrait.style.transform = `translate3d(${relX * 10}px, ${relY * 6}px, 0)`;
      }
    });

    // 데스크톱 호버 이탈
    panel.addEventListener("mouseleave", () => {
      if (isMobileViewport()) return;
      setHoverState(null);
      panel.setAttribute("aria-expanded", "false");
      if (watermark) watermark.style.transform = "";
      if (portrait) portrait.style.transform = "";
    });

    // 키보드 포커스 지원
    panel.addEventListener("focus", () => {
      if (!isMobileViewport()) {
        setHoverState(modelId);
        panel.classList.add("is-active");
        panel.setAttribute("aria-expanded", "true");
      }
    });

    panel.addEventListener("blur", (e) => {
      if (!panel.contains(e.relatedTarget)) {
        panel.classList.remove("is-active");
        panel.setAttribute("aria-expanded", "false");
        if (!isMobileViewport()) setHoverState(null);
      }
    });

    // 클릭/터치: 모바일에서는 해당 모델 프로필을 아래에 부드럽게 전환, 데스크톱에서는 고정 토글
    panel.addEventListener("click", (e) => {
      // 내부 버튼/링크 클릭은 그대로 동작
      if (e.target.closest("button, a")) return;

      if (isMobileViewport()) {
        selectMobileModel(modelId);
      } else {
        const alreadyActive = panel.classList.contains("is-active");
        panels.forEach((p) => p.classList.remove("is-active"));
        if (!alreadyActive) {
          panel.classList.add("is-active");
          setHoverState(modelId);
        } else {
          setHoverState(null);
        }
      }
    });
  });

  function renderMobileProfileCard(modelId, animate = true) {
    const model = MODELS[modelId];
    const t = TRANSLATIONS[currentLang];
    const mainName = modelId === "hyunah" ? t.hyunahNameMain : t.hyunjuNameMain;
    const btnClass = modelId === "hyunah" ? "btn-hyunah" : "btn-hyunju";

    mobileProfileCard.className = `mobile-profile-card theme-${modelId}`;
    if (animate) {
      requestAnimationFrame(() => {
        mobileProfileCard.classList.add("is-entering");
      });
    }

    mobileProfileCard.innerHTML = `
      <div class="profile-card-accent"></div>
      <div class="profile-header">
        <div>
          <span class="profile-cert-pill">${t.certBadge}</span>
          <h2 class="profile-name">
            <span>${mainName}</span>
            <span class="profile-name-sub">${model.enName}</span>
          </h2>
          <p class="profile-kana">${model.kana}</p>
        </div>
        <span class="profile-twin-chip">${model.chip}</span>
      </div>
      <dl class="profile-stats">
        <div class="stat-item">
          <dt>${t.labelDob}</dt>
          <dd>${model.dob}</dd>
        </div>
        <div class="stat-item">
          <dt>${t.labelAgeGender}</dt>
          <dd>${t.ageGenderVal}</dd>
        </div>
        <div class="stat-item">
          <dt>${t.labelHeight}</dt>
          <dd class="stat-highlight">${model.height} <span>cm</span></dd>
        </div>
        <div class="stat-item">
          <dt>${t.labelSizes}</dt>
          <dd>${model.sizes} <span>cm</span></dd>
        </div>
      </dl>
      <p class="profile-footnote">${t.asOfDate}</p>
      <div class="profile-actions">
        <button
          type="button"
          class="btn-primary ${btnClass} js-open-compcard"
          data-src="${model.compCardSrc}"
          data-caption="${model.compCardCaption}"
        >
          ${t.btnCompCard}
        </button>
        <a href="#gallery" class="btn-ghost">${t.btnGallery}</a>
      </div>
    `;
  }

  function selectMobileModel(modelId, animate = true) {
    activeMobileModel = modelId;
    setHoverState(modelId);

    panelHyunah.classList.toggle("mobile-selected", modelId === "hyunah");
    panelHyunju.classList.toggle("mobile-selected", modelId === "hyunju");

    if (mobileTabsContainer) {
      mobileTabsContainer.classList.toggle("is-hyunju", modelId === "hyunju");
    }

    // 선택 시 해당 모델 사진 위로 은은한 빛(Sheen) 스윕 재생
    if (animate) {
      const targetPanel = modelId === "hyunah" ? panelHyunah : panelHyunju;
      panels.forEach((p) => p.classList.remove("is-shimmer"));
      requestAnimationFrame(() => {
        targetPanel.classList.add("is-shimmer");
      });
    }

    mobileTabs.forEach((tab) => {
      const isSelected = tab.dataset.target === modelId;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    renderMobileProfileCard(modelId, animate);
  }

  mobileTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectMobileModel(tab.dataset.target, true));
  });

  // 모바일 좌우 스와이프로 이현아 <-> 이현주 프로필 자연스럽게 전환 (수직 스크롤 방해 없음)
  [twinStage, mobileProfileStage].forEach((zone) => {
    if (!zone) return;
    let startX = 0;
    let startY = 0;
    zone.addEventListener(
      "touchstart",
      (e) => {
        if (!isMobileViewport() || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );
    zone.addEventListener(
      "touchend",
      (e) => {
        if (!isMobileViewport() || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && activeMobileModel !== "hyunju") {
            selectMobileModel("hyunju", true);
          } else if (dx > 0 && activeMobileModel !== "hyunah") {
            selectMobileModel("hyunah", true);
          }
        }
      },
      { passive: true }
    );
  });

  // 초기 모바일 카드 렌더링
  selectMobileModel("hyunah", false);
  if (!isMobileViewport()) {
    setHoverState(null);
    panelHyunah.classList.remove("mobile-selected");
    panelHyunju.classList.remove("mobile-selected");
  }

  // 모바일 스크롤 시 주소창 높이 변화로 발생하는 window resize 무시,
  // 오직 데스크톱 <-> 모바일 브레이크포인트(960px) 전환 시에만 레이아웃 동기화
  const handleBreakpointChange = (e) => {
    if (!e.matches) {
      setHoverState(null);
      panelHyunah.classList.remove("mobile-selected");
      panelHyunju.classList.remove("mobile-selected");
    } else {
      selectMobileModel(activeMobileModel, false);
    }
  };

  if (mobileMql.addEventListener) {
    mobileMql.addEventListener("change", handleBreakpointChange);
  } else {
    mobileMql.addListener(handleBreakpointChange);
  }

  // 앵커 링크 클릭 시에만 부드러운 스크롤 적용 (동적 링크 포함, 터치 스크롤 간섭 방지)
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ------------------------------------------------------------------------
     3. 다국어 전환 (KR / JP / EN)
  ------------------------------------------------------------------------- */
  const langBtns = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    renderMobileProfileCard(activeMobileModel);
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     4. 갤러리 카테고리 필터
  ------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      let visibleIdx = 0;
      galleryItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !match);
        item.classList.remove("is-pop");
        if (match) {
          item.classList.add("is-visible");
          item.style.animationDelay = `${Math.min(visibleIdx * 45, 280)}ms`;
          visibleIdx += 1;
          requestAnimationFrame(() => item.classList.add("is-pop"));
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. 고화질 라이트박스 모달 (갤러리 + 컴카드 + 키보드/터치 스와이프)
  ------------------------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let lightboxList = [];
  let lightboxIndex = 0;

  function openLightbox(items, startIndex = 0) {
    lightboxList = items;
    lightboxIndex = startIndex;
    panels.forEach((p) => {
      p.classList.remove("is-active");
      p.setAttribute("aria-expanded", "false");
    });
    if (!isMobileViewport()) setHoverState(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    updateLightboxView();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightboxView() {
    const item = lightboxList[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "Portfolio photo";
    lightboxCaption.textContent = item.caption || "";

    const single = lightboxList.length <= 1;
    lightboxPrev.classList.toggle("is-hidden", single);
    lightboxNext.classList.toggle("is-hidden", single);
  }

  function stepLightbox(delta) {
    if (lightboxList.length <= 1) return;
    lightboxIndex = (lightboxIndex + delta + lightboxList.length) % lightboxList.length;
    updateLightboxView();
  }

  // 이벤트 위임으로 동적 버튼(모바일 컴카드 버튼 포함) 모두 처리
  document.addEventListener("click", (e) => {
    const compBtn = e.target.closest(".js-open-compcard");
    if (compBtn) {
      e.stopPropagation();
      openLightbox(
        [
          {
            src: compBtn.dataset.src,
            caption: compBtn.dataset.caption,
          },
        ],
        0
      );
      return;
    }

    const trigger = e.target.closest(".js-lightbox-trigger");
    if (trigger) {
      // 갤러리 내 클릭 시 현재 표시 중인 갤러리 목록으로 슬라이드 가능
      const inGallery = trigger.closest("#galleryGrid");
      if (inGallery) {
        const visibleTriggers = Array.from(
          document.querySelectorAll("#galleryGrid .gallery-item:not(.is-hidden) .js-lightbox-trigger")
        );
        const items = visibleTriggers.map((el) => ({
          src: el.dataset.src,
          caption: el.dataset.caption,
        }));
        const idx = visibleTriggers.indexOf(trigger);
        openLightbox(items, Math.max(0, idx));
      } else {
        openLightbox(
          [
            {
              src: trigger.dataset.src,
              caption: trigger.dataset.caption,
            },
          ],
          0
        );
      }
    }
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target.dataset.close === "true") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // 모바일 라이트박스 좌우 스와이프
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 48) {
        stepLightbox(diff > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     6. 이메일 복사 & 토스트 알림
  ------------------------------------------------------------------------- */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-shown");
    }, 2600);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("input");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(TRANSLATIONS[currentLang].copiedToast);
    });
  }

  /* ------------------------------------------------------------------------
     7. 스크롤 리빌 애니메이션 (IntersectionObserver)
  ------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
  /* ------------------------------------------------------------------------
     8. 상단 그라데이션 스크롤 진행 바 (rAF + passive + GPU scaleX 전용)
  ------------------------------------------------------------------------- */
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    let ticking = false;
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }
})();
