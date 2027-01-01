/* ==========================================================================
   HYUNAH & HYUNJU — Interactive Twin Kids Model Portfolio Script (v4)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 다국어(KR / JP / EN) 텍스트 사전 & 모델/스토리 데이터
  ------------------------------------------------------------------------- */
  const TRANSLATIONS = {
    ko: {
      brandSub: "TWIN KIDS MODELS",
      navModels: "프로필",
      navStories: "스토리",
      navFeatured: "주요 활동",
      navGallery: "갤러리",
      navContact: "섭외 문의",
      btnReel: "REEL",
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
      storiesKicker: "STORY HIGHLIGHTS · 터치해서 자동 릴스 감상",
      story1: "토이저러스",
      story2: "이현아",
      story3: "이현주",
      story4: "테디베어",
      story5: "유니콘",
      story6: "무대·한복",
      story7: "백스테이지",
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
      lookbookTitle: "쌍둥이 시그니처 컷",
      swipeHint: "← 옆으로 넘겨보세요 →",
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
      dockModels: "프로필",
      dockReel: "릴스",
      dockFeatured: "활동",
      dockGallery: "갤러리",
      dockContact: "문의",
    },
    ja: {
      brandSub: "TWIN KIDS MODELS",
      navModels: "プロフィール",
      navStories: "ストーリー",
      navFeatured: "主な活動",
      navGallery: "ギャラリー",
      navContact: "お問い合わせ",
      btnReel: "REEL",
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
      storiesKicker: "STORY HIGHLIGHTS · タップしてリール再生",
      story1: "トイザらス",
      story2: "ヒョンア",
      story3: "ヒョンジュ",
      story4: "テディベア",
      story5: "ユニコーン",
      story6: "ステージ",
      story7: "舞台裏",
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
      lookbookTitle: "双子シグネチャーカット",
      swipeHint: "← 横にスワイプ →",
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
      dockModels: "プロフィール",
      dockReel: "リール",
      dockFeatured: "活動",
      dockGallery: "写真",
      dockContact: "連絡",
    },
    en: {
      brandSub: "TWIN KIDS MODELS",
      navModels: "Profiles",
      navStories: "Stories",
      navFeatured: "Featured",
      navGallery: "Gallery",
      navContact: "Contact",
      btnReel: "REEL",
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
      storiesKicker: "STORY HIGHLIGHTS · TAP TO PLAY REEL",
      story1: "Toys\"R\"Us",
      story2: "Hyunah",
      story3: "Hyunju",
      story4: "Teddy Bear",
      story5: "Unicorn",
      story6: "Hanbok",
      story7: "Backstage",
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
      lookbookTitle: "Twin Signature Cuts",
      swipeHint: "← Swipe horizontally →",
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
      dockModels: "Models",
      dockReel: "Reel",
      dockFeatured: "Work",
      dockGallery: "Gallery",
      dockContact: "Book",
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
      meters: [
        { k: "B", v: 69, r: 0.78 },
        { k: "W", v: 59, r: 0.66 },
        { k: "H", v: 79, r: 0.9 },
      ],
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
      meters: [
        { k: "B", v: 61, r: 0.69 },
        { k: "W", v: 58, r: 0.65 },
        { k: "H", v: 69, r: 0.78 },
      ],
      compCardSrc: "images/hyunju-compcard.jpg",
      compCardCaption: "HYUNJU LEE (이현주) — KIDS-TOKEI Official Comp Card",
    },
  };

  const STORY_SLIDES = [
    {
      src: "images/catalog-toysrus.jpg",
      tag: "COVER MODEL · 2026 AUTUMN",
      title: "HYUNAH & HYUNJU",
      sub: "Toys\"R\"Us × KIDS-TOKEI",
      caption: "Toys\"R\"Us Original Brand Catalog 2026 Autumn 메인 표지",
    },
    {
      src: "images/hyunah-solo.jpg",
      tag: "TWIN A · 130CM",
      title: "HYUNAH LEE (이현아)",
      sub: "KIDS-TOKEI Certified Model",
      caption: "이현아 · 2018.12.24 · B69 / W59 / H79",
    },
    {
      src: "images/hyunju-solo.jpg",
      tag: "TWIN B · 130CM",
      title: "HYUNJU LEE (이현주)",
      sub: "KIDS-TOKEI Certified Model",
      caption: "이현주 · 2018.12.24 · B61 / W58 / H69",
    },
    {
      src: "images/duo-teddy-1.jpg",
      tag: "STUDIO DUO",
      title: "TEDDY BEAR EDITORIAL",
      sub: "Twin Synergy Lookbook",
      caption: "환한 미소와 완벽한 쌍둥이 호흡의 스튜디오 메인 화보",
    },
    {
      src: "images/duo-unicorn-sit.jpg",
      tag: "STUDIO CLOSE-UP",
      title: "UNICORN PORTRAIT",
      sub: "Twin Synergy Lookbook",
      caption: "사랑스러운 표정 연기가 돋보이는 클로즈업 화보",
    },
    {
      src: "images/dance-hanbok.jpg",
      tag: "STAGE & PARADE",
      title: "KOREAN TRADITIONAL DANCE",
      sub: "Street Parade Performance",
      caption: "화려한 한복 의상과 함께한 거리 퍼레이드 공연",
    },
    {
      src: "images/dance-backstage.jpg",
      tag: "BACKSTAGE",
      title: "PERFORMANCE MOMENT",
      sub: "Live Stage Experience",
      caption: "무대 뒤 생생한 에너지와 프로페셔널한 집중력",
    },
  ];

  let currentLang = "ko";
  let activeMobileModel = "hyunah";

  /* ------------------------------------------------------------------------
     2. 스플릿 스테이지 인터랙션 (데스크톱 호버/패럴랙스 + 모바일 탭/스와이프)
  ------------------------------------------------------------------------- */
  const twinStage = document.getElementById("twinStage");
  const panelHyunah = document.getElementById("panel-hyunah");
  const panelHyunju = document.getElementById("panel-hyunju");
  const panels = [panelHyunah, panelHyunju];
  const mobileProfileStage = document.getElementById("mobileProfileStage");
  const mobileTabsContainer = document.getElementById("mobileTabs");
  const mobileProfileCard = document.getElementById("mobileProfileCard");
  const mobileTabs = document.querySelectorAll(".mobile-tab");

  const mobileMql = window.matchMedia("(max-width: 1060px)");
  const isMobileViewport = () => mobileMql.matches;

  function setHoverState(modelId) {
    twinStage.classList.remove("hover-hyunah", "hover-hyunju");
    if (modelId === "hyunah") twinStage.classList.add("hover-hyunah");
    if (modelId === "hyunju") twinStage.classList.add("hover-hyunju");
  }

  panels.forEach((panel) => {
    const modelId = panel.dataset.model;

    panel.addEventListener("mouseenter", () => {
      if (isMobileViewport()) return;
      setHoverState(modelId);
      panel.setAttribute("aria-expanded", "true");
    });

    panel.addEventListener("mouseleave", () => {
      if (isMobileViewport()) return;
      setHoverState(null);
      panel.setAttribute("aria-expanded", "false");
    });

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

    panel.addEventListener("click", (e) => {
      if (e.target.closest("button, a")) return;

      if (isMobileViewport()) {
        selectMobileModel(modelId, true);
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

    const metersHtml = model.meters
      .map(
        (m) => `
        <div class="meter-row">
          <span class="meter-key">${m.k}</span>
          <div class="meter-track"><span class="meter-fill" style="--ratio: ${m.r}"></span></div>
          <span class="meter-val">${m.v}</span>
        </div>`
      )
      .join("");

    mobileProfileCard.className = `mobile-profile-card theme-${modelId}`;
    mobileProfileCard.innerHTML = `
      <div class="profile-card-accent"></div>
      <div class="mobile-profile-anim${animate ? " is-entering" : ""}">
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
        <div class="size-meters" aria-hidden="true">${metersHtml}</div>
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

  // 모바일 좌우 스와이프로 이현아 <-> 이현주 프로필 전환 (수직 스크롤 방해 없음)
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

  selectMobileModel("hyunah", false);
  if (!isMobileViewport()) {
    setHoverState(null);
    panelHyunah.classList.remove("mobile-selected");
    panelHyunju.classList.remove("mobile-selected");
  }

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

  // 앵커 링크 부드러운 스크롤 (동적 링크 포함)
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
     3. 풀스크린 스토리 릴스 플레이어 (자동 재생 + 좌우 탭/스와이프 + 홀드 일시정지)
  ------------------------------------------------------------------------- */
  const storyModal = document.getElementById("storyModal");
  const storyShell = document.getElementById("storyShell");
  const storyProgressBars = document.getElementById("storyProgressBars");
  const storyImg = document.getElementById("storyImg");
  const storyTitle = document.getElementById("storyTitle");
  const storySub = document.getElementById("storySub");
  const storyTag = document.getElementById("storyTag");
  const storyCaption = document.getElementById("storyCaption");
  const storyCloseBtn = document.getElementById("storyCloseBtn");
  const storyPrevZone = document.getElementById("storyPrevZone");
  const storyNextZone = document.getElementById("storyNextZone");

  let storyIndex = 0;
  let storyTimer = null;
  let storyOpen = false;
  let storiesPreloaded = false;
  const STORY_DURATION = 4500;

  function preloadStoryImages() {
    if (storiesPreloaded) return;
    storiesPreloaded = true;
    STORY_SLIDES.forEach((slide) => {
      const img = new Image();
      img.decoding = "async";
      img.src = slide.src;
    });
  }

  function buildStoryBars() {
    storyProgressBars.innerHTML = STORY_SLIDES.map(
      () => '<div class="story-bar-track"><span class="story-bar-fill"></span></div>'
    ).join("");
  }

  function startStoryMotion(slideIndex) {
    const tracks = storyProgressBars.querySelectorAll(".story-bar-track");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!storyOpen || storyIndex !== slideIndex) return;
        storyImg.classList.add("is-kenburns");
        if (tracks[slideIndex]) {
          tracks[slideIndex].classList.add("is-running");
        }
      });
    });

    storyTimer = setTimeout(() => {
      showStorySlide(slideIndex + 1);
    }, STORY_DURATION);
  }

  function showStorySlide(index) {
    clearTimeout(storyTimer);
    if (index < 0) index = 0;
    if (index >= STORY_SLIDES.length) {
      closeStory();
      return;
    }

    storyIndex = index;
    const slide = STORY_SLIDES[storyIndex];

    storyTitle.textContent = slide.title;
    storySub.textContent = slide.sub;
    storyTag.textContent = slide.tag;
    storyCaption.textContent = slide.caption;

    storyImg.classList.remove("is-kenburns");
    storyImg.src = slide.src;
    storyImg.alt = slide.caption;

    const tracks = storyProgressBars.querySelectorAll(".story-bar-track");
    tracks.forEach((tr, i) => {
      tr.classList.remove("is-done", "is-running");
      if (i < storyIndex) tr.classList.add("is-done");
      if (i === storyIndex) {
        tr.innerHTML = '<span class="story-bar-fill"></span>';
      }
    });

    // 이미지 디코딩 완료 후 켄번즈 줌을 시작해 첫 프레임 끊김 방지
    if (storyImg.decode) {
      storyImg
        .decode()
        .catch(() => {})
        .finally(() => startStoryMotion(storyIndex));
    } else {
      startStoryMotion(storyIndex);
    }
  }

  function openStory(startIdx = 0) {
    preloadStoryImages();
    storyOpen = true;
    buildStoryBars();
    storyModal.classList.add("is-open");
    storyModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-modal-open");
    document.body.style.overflow = "hidden";
    showStorySlide(startIdx);
  }

  function closeStory() {
    storyOpen = false;
    clearTimeout(storyTimer);
    storyModal.classList.remove("is-open");
    storyModal.setAttribute("aria-hidden", "true");
    storyShell.classList.remove("is-paused");
    document.body.classList.remove("is-modal-open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const storyTrigger = e.target.closest(".js-open-story");
    if (storyTrigger) {
      const idx = Number(storyTrigger.dataset.storyIndex || 0);
      openStory(idx);
    }
  });

  storyCloseBtn.addEventListener("click", closeStory);
  storyPrevZone.addEventListener("click", () => showStorySlide(storyIndex - 1));
  storyNextZone.addEventListener("click", () => showStorySlide(storyIndex + 1));

  storyModal.addEventListener("click", (e) => {
    if (e.target.dataset.storyClose === "true") closeStory();
  });

  // 스토리 스와이프 지원 (좌/우 넘김, 아래로 스와이프 닫기)
  let storyTouchX = 0;
  let storyTouchY = 0;
  storyShell.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      storyTouchX = e.touches[0].clientX;
      storyTouchY = e.touches[0].clientY;
    },
    { passive: true }
  );
  storyShell.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - storyTouchX;
      const dy = e.changedTouches[0].clientY - storyTouchY;
      if (dy > 80 && Math.abs(dy) > Math.abs(dx) * 1.4) {
        closeStory();
      } else if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        showStorySlide(dx < 0 ? storyIndex + 1 : storyIndex - 1);
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     4. 다국어 전환 (KR / JP / EN)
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

    renderMobileProfileCard(activeMobileModel, false);
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     5. 갤러리 카테고리 필터 (스태거 팝인 애니메이션)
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
     6. 고화질 라이트박스 모달 (갤러리 + 컴카드 + 키보드/터치 스와이프)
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
    document.body.classList.add("is-modal-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-modal-open");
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

  document.addEventListener("click", (e) => {
    const compBtn = e.target.closest(".js-open-compcard");
    if (compBtn) {
      e.stopPropagation();
      openLightbox([{ src: compBtn.dataset.src, caption: compBtn.dataset.caption }], 0);
      return;
    }

    const trigger = e.target.closest(".js-lightbox-trigger");
    if (trigger) {
      const inGallery = trigger.closest("#galleryGrid");
      const inLookbook = trigger.closest("#lookbookTrack");
      if (inGallery) {
        const visibleTriggers = Array.from(
          document.querySelectorAll("#galleryGrid .gallery-item:not(.is-hidden) .js-lightbox-trigger")
        );
        const items = visibleTriggers.map((el) => ({ src: el.dataset.src, caption: el.dataset.caption }));
        openLightbox(items, Math.max(0, visibleTriggers.indexOf(trigger)));
      } else if (inLookbook) {
        const slides = Array.from(document.querySelectorAll("#lookbookTrack .js-lightbox-trigger"));
        const items = slides.map((el) => ({ src: el.dataset.src, caption: el.dataset.caption }));
        openLightbox(items, Math.max(0, slides.indexOf(trigger)));
      } else {
        openLightbox([{ src: trigger.dataset.src, caption: trigger.dataset.caption }], 0);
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
    if (storyOpen) {
      if (e.key === "Escape") closeStory();
      if (e.key === "ArrowLeft") showStorySlide(storyIndex - 1);
      if (e.key === "ArrowRight") showStorySlide(storyIndex + 1);
      return;
    }
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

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
     7. 이메일 복사 & 토스트 알림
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
     8. 스크롤 리빌 + 모바일 독 스크롤 스파이 + 상단 스크롤 진행 바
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
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));

    // 모바일 하단 플로팅 독 현재 섹션 자동 하이라이트
    const dockLinks = document.querySelectorAll(".mobile-dock .dock-link[data-section]");
    const trackedSections = ["models", "featured", "gallery", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const sectionSpy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            dockLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === activeId);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );
    trackedSections.forEach((sec) => sectionSpy.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    let ticking = false;
    let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const recomputeMaxScroll = () => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(recomputeMaxScroll);
      ro.observe(document.body);
    }
    window.addEventListener("load", recomputeMaxScroll, { once: true });

    const updateProgress = () => {
      const ratio = Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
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

  /* ------------------------------------------------------------------------
     9. 호버에도 절대 멈추지 않는 정밀 60/120fps 에디토리얼 마키
        (화면 밖에 있을 때는 자동 휴면해 상단 히어로 GPU 100% 확보!)
  ------------------------------------------------------------------------- */
  const marqueeWrap = document.querySelector(".editorial-marquee");
  const marqueeTrack = document.querySelector(".marquee-track");
  const marqueeGroup = marqueeTrack ? marqueeTrack.querySelector(".marquee-group") : null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (marqueeWrap && marqueeTrack && marqueeGroup && !reducedMotion) {
    while (marqueeTrack.children.length < 4) {
      marqueeTrack.appendChild(marqueeGroup.cloneNode(true));
    }

    let groupWidth = marqueeGroup.offsetWidth || 1000;
    let offset = 0;
    let lastTime = 0;
    let marqueeInView = true;
    const SPEED_PX_PER_SEC = 58;

    const measureMarquee = () => {
      const w = marqueeGroup.offsetWidth;
      if (w > 0) groupWidth = w;
    };

    if ("ResizeObserver" in window) {
      new ResizeObserver(measureMarquee).observe(marqueeGroup);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          marqueeInView = entries[0].isIntersecting;
          if (marqueeInView) lastTime = 0;
        },
        { rootMargin: "120px 0px" }
      ).observe(marqueeWrap);
    }
    window.addEventListener("load", measureMarquee, { once: true });

    const tickMarquee = (now) => {
      if (
        lastTime &&
        marqueeInView &&
        !document.hidden &&
        !document.body.classList.contains("is-modal-open")
      ) {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        offset = (offset + SPEED_PX_PER_SEC * dt) % groupWidth;
        marqueeTrack.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;
      }
      lastTime = now;
      requestAnimationFrame(tickMarquee);
    };

    requestAnimationFrame(tickMarquee);
  }
})();
