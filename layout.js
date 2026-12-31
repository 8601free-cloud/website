/* THE SUWON shared layout · 20261231-v4 */
(function () {
  if (window.__dswSharedLayoutVersion === '20261231-v4') return;
  window.__dswSharedLayoutVersion = '20261231-v4';
/* 로고 주소 설정: 실제 헤더는 이 layout.js에서 생성됩니다. */
const DSW_BRAND_ASSETS = Object.freeze({
  dayLogo: 'logo.png',
  nightLogo: '샴페인 골드 더수원 로고.png'
});

function initLayout() {
  const openBtn = document.getElementById('careOpenLocationMenu');
  const menu = document.getElementById('careLocationMenu');

  function isMobileNav() {
    return window.matchMedia(
      '(max-width: 900px), (hover: none), (pointer: coarse)'
    ).matches;
  }

  function closeLocationMenu() {
    if (!openBtn || !menu) return;
    menu.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
  }

  function openLocationMenu() {
    if (!openBtn || !menu) return;
    menu.classList.add('open');
    openBtn.setAttribute('aria-expanded', 'true');
  }

  if (openBtn && menu) {
    openBtn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (menu.classList.contains('open')) {
        closeLocationMenu();
      } else {
        openLocationMenu();
      }
    });

    menu.addEventListener('click', function (event) {
      event.stopPropagation();

      if (event.target.closest('a')) {
        closeLocationMenu();
      }
    });

    document.addEventListener('click', function (event) {
      if (!menu.contains(event.target) && !openBtn.contains(event.target)) {
        closeLocationMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeLocationMenu();
        openBtn.focus();
      }
    });
  }

  const floatingGroup = document.querySelector('.floating-buttons');
  let scrollTimer = null;

  if (floatingGroup) {
    window.addEventListener(
      'scroll',
      function () {
        floatingGroup.classList.add('dimmed');

        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
          floatingGroup.classList.remove('dimmed');
        }, 260);
      },
      { passive: true }
    );
  }

  const dropdownItems = document.querySelectorAll(
    '.nav-item.has-dropdown'
  );

  function closeAllDropdowns() {
    dropdownItems.forEach(function (item) {
      item.classList.remove('open');

      const link = item.querySelector('.nav-link');

      if (link) {
        link.setAttribute('aria-expanded', 'false');
      }
    });
  }

  dropdownItems.forEach(function (item) {
    const link = item.querySelector('.nav-link');
    const dropdown = item.querySelector('.dropdown-menu');

    if (!link || !dropdown) return;

    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');

    link.addEventListener('click', function (event) {
      if (!isMobileNav()) return;

      event.preventDefault();
      event.stopPropagation();

      const isOpen = item.classList.contains('open');

      closeAllDropdowns();

      if (!isOpen) {
        item.classList.add('open');
        link.setAttribute('aria-expanded', 'true');
      }
    });

    dropdown.addEventListener('click', function (event) {
      event.stopPropagation();

      if (event.target.closest('a')) {
        closeAllDropdowns();
      }
    });
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.nav-item.has-dropdown')) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeAllDropdowns();
      closeLocationMenu();
    }
  });

  const images = document.querySelectorAll('img:not([loading])');

  images.forEach(function (image) {
    const isLogo = image.classList.contains('site-brand-logo');
    const isHero =
      image.closest('[class*="hero"]') ||
      image.closest('[class*="visual"]') ||
      image.closest('[class*="banner"]');

    if (!isLogo && !isHero) {
      image.setAttribute('loading', 'lazy');
    }

    if (!image.hasAttribute('decoding')) {
      image.setAttribute('decoding', 'async');
    }
  });
}

function openAdmissionTabFromUrl() {
  const path = decodeURIComponent(window.location.pathname);
  const target = window.location.hash.replace('#', '').toLowerCase();

  if (!path.endsWith('/입소안내.html') || target !== 'daycare') {
    return;
  }

  const daycareTab = document.querySelector(
    '#dsw-admission-desktop .dsw-admission-tab[data-tab="daycare"]'
  );

  if (daycareTab) {
    daycareTab.click();
  }
}

function injectFavicon() {
  if (window.DSW_LAYOUT_PREVIEW) return;
  const head = document.head;

  if (!head) return;

  const faviconPNG = '/favicon.png?v=5';

  document.querySelectorAll('link[rel*="icon"]').forEach(function (element) {
    element.remove();
  });

  const png = document.createElement('link');
  png.rel = 'icon';
  png.href = faviconPNG;
  png.type = 'image/png';
  head.appendChild(png);

  const shortcut = document.createElement('link');
  shortcut.rel = 'shortcut icon';
  shortcut.href = faviconPNG;
  shortcut.type = 'image/png';
  head.appendChild(shortcut);

  const apple = document.createElement('link');
  apple.rel = 'apple-touch-icon';
  apple.href = faviconPNG;
  head.appendChild(apple);

  let themeColor = document.querySelector('meta[name="theme-color"]');

  if (!themeColor) {
    themeColor = document.createElement('meta');
    themeColor.name = 'theme-color';
    head.appendChild(themeColor);
  }

  themeColor.content = document.body?.classList.contains('theme-night') ? '#191628' : '#fcf7ef';
}


function injectAdminNavStyle() {
  if (document.getElementById('dsw-admin-nav-style')) return;

  const style = document.createElement('style');
  style.id = 'dsw-admin-nav-style';
  style.textContent = `
    .nav-admin-login{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      min-height:30px;
      margin-left:2px;
      padding:0 9px;
      border:1px solid rgba(58,106,75,.22);
      border-radius:9px;
      background:linear-gradient(145deg,rgba(58,106,75,.12),rgba(58,106,75,.06));
      color:#2f5a40 !important;
      font-size:11.5px;
      font-weight:800;
      line-height:1;
      text-decoration:none !important;
      white-space:nowrap;
      box-shadow:inset 0 1px 0 rgba(255,255,255,.55);
      transition:transform .18s ease,background .18s ease,box-shadow .18s ease;
    }

    .nav-admin-login:hover{
      transform:translateY(-1px);
      background:linear-gradient(145deg,#3a6a4b,#2f5a40);
      color:#fff !important;
      box-shadow:0 8px 18px rgba(47,90,64,.18);
    }

    body.theme-night .nav-admin-login{
      border-color:rgba(241,182,109,.28);
      background:rgba(241,182,109,.11);
      color:#f1b66d !important;
    }

    body.theme-night .nav-admin-login:hover{
      background:linear-gradient(145deg,#f1b66d,#d97891);
      color:#2d1830 !important;
      box-shadow:0 8px 20px rgba(241,182,109,.18);
    }

    .nav-admin-login.is-logout{
      border-color:rgba(163,77,72,.24);
      background:rgba(163,77,72,.08);
      color:#8f403c !important;
    }

    .nav-admin-login.is-logout:hover{
      background:#9b4b46;
      color:#fff !important;
      box-shadow:0 8px 18px rgba(155,75,70,.18);
    }

    body.theme-night .nav-admin-login.is-logout{
      border-color:rgba(255,170,161,.24);
      background:rgba(255,170,161,.09);
      color:#ffb3aa !important;
    }

    body.theme-night .nav-admin-login.is-logout:hover{
      background:#b65f65;
      color:#fff !important;
    }

    @media (max-width:900px){
      .nav-admin-login{
        margin-left:0;
      }
    }
  `;

  document.head.appendChild(style);
}


function initAdminNavAuth() {
  const adminLink = document.querySelector('.nav-admin-login');
  if (!adminLink) return;

  const LOGIN_HREF = '/관리자로그인.html';
  const SUPABASE_CDN =
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  const CONFIG_SRC = '/video-config.js';

  function setLoggedOutState() {
    adminLink.textContent = '관리자 로그인';
    adminLink.href = LOGIN_HREF;
    adminLink.classList.remove('is-logout');
    adminLink.setAttribute(
      'aria-label',
      '더수원 영상 관리자 로그인'
    );
    adminLink.onclick = null;
  }

  function setLoggedInState(db) {
    adminLink.textContent = '관리자 로그아웃';
    adminLink.href = '#';
    adminLink.classList.add('is-logout');
    adminLink.setAttribute(
      'aria-label',
      '더수원 관리자 로그아웃'
    );

    adminLink.onclick = async function (event) {
      event.preventDefault();

      const confirmed = window.confirm(
        '정말 로그아웃 하시겠습니까?'
      );

      if (!confirmed) return;

      const originalText = adminLink.textContent;
      adminLink.textContent = '로그아웃 중…';
      adminLink.style.pointerEvents = 'none';

      try {
        const { error } = await db.auth.signOut();

        if (error) {
          throw error;
        }

        setLoggedOutState();
      } catch (error) {
        console.error(
          '관리자 로그아웃에 실패했습니다.',
          error
        );

        window.alert(
          '로그아웃에 실패했습니다. 잠시 후 다시 시도해 주세요.'
        );

        adminLink.textContent = originalText;
      } finally {
        adminLink.style.pointerEvents = '';
      }
    };
  }

  function loadScriptOnce(src, selector) {
    return new Promise(function (resolve, reject) {
      const existing = document.querySelector(selector);

      if (existing) {
        if (
          src === SUPABASE_CDN &&
          window.supabase
        ) {
          resolve();
          return;
        }

        if (
          src === CONFIG_SRC &&
          window.THE_SUWON_VIDEO_CONFIG
        ) {
          resolve();
          return;
        }

        existing.addEventListener(
          'load',
          function () {
            resolve();
          },
          { once: true }
        );

        existing.addEventListener(
          'error',
          function () {
            reject(
              new Error(
                '스크립트를 불러오지 못했습니다: ' + src
              )
            );
          },
          { once: true }
        );

        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.defer = true;

      if (src === SUPABASE_CDN) {
        script.dataset.dswSupabase = 'true';
      } else if (src === CONFIG_SRC) {
        script.dataset.dswVideoConfig = 'true';
      }

      script.addEventListener(
        'load',
        function () {
          resolve();
        },
        { once: true }
      );

      script.addEventListener(
        'error',
        function () {
          reject(
            new Error(
              '스크립트를 불러오지 못했습니다: ' + src
            )
          );
        },
        { once: true }
      );

      document.head.appendChild(script);
    });
  }

  async function start() {
    setLoggedOutState();

    try {
      if (!window.THE_SUWON_VIDEO_CONFIG) {
        await loadScriptOnce(
          CONFIG_SRC,
          'script[data-dsw-video-config="true"], script[src$="/video-config.js"], script[src="video-config.js"]'
        );
      }

      if (!window.supabase) {
        await loadScriptOnce(
          SUPABASE_CDN,
          'script[data-dsw-supabase="true"], script[src*="@supabase/supabase-js@2"]'
        );
      }

      const config =
        window.THE_SUWON_VIDEO_CONFIG || {};

      const configured = Boolean(
        config.supabaseUrl &&
        config.supabaseAnonKey &&
        config.adminUserId &&
        !String(config.supabaseUrl).includes('YOUR_') &&
        !String(config.supabaseAnonKey).includes('YOUR_') &&
        !String(config.adminUserId).includes('YOUR_')
      );

      if (!configured || !window.supabase) {
        return;
      }

      const db = window.supabase.createClient(
        config.supabaseUrl,
        config.supabaseAnonKey
      );

      function applySession(session) {
        const isAdmin = Boolean(
          session?.user?.id &&
          session.user.id === config.adminUserId
        );

        if (isAdmin) {
          setLoggedInState(db);
        } else {
          setLoggedOutState();
        }
      }

      const {
        data: { session }
      } = await db.auth.getSession();

      applySession(session);

      db.auth.onAuthStateChange(
        function (_event, nextSession) {
          applySession(nextSession);
        }
      );
    } catch (error) {
      console.warn(
        '관리자 로그인 상태를 확인하지 못했습니다.',
        error
      );

      setLoggedOutState();
    }
  }

  start();
}

function injectTrackingScript() {
  if (
    document.querySelector(
      'script[data-thesuwon-tracking="true"]'
    )
  ) {
    return;
  }

  const trackingScript = document.createElement('script');

  trackingScript.src = '/tracking.js?v=1';
  trackingScript.defer = true;
  trackingScript.dataset.thesuwonTracking = 'true';

  document.body.appendChild(trackingScript);
}

/* =========================================
   어르신 돌봄 평가 + 낮/밤 테마
   ========================================= */

/* Homepage care guide. These rules organize a consultation; they are not a clinical scale. */
const DSW_CARE_TYPE_KEY = 'dswCareType';
const DSW_CARE_RESULT_KEY = 'dswCareAssessmentResult';
const DSW_CARE_DISMISSED_KEY = 'dswCareDismissedThisSession';
const DSW_CARE_COMPLETED_KEY = 'dswCareAssessmentCompleted';
const DSW_CARE_VERSION = '20261228-v3';

const DSW_CARE_BASE_QUESTIONS = [
  {
    id: 'mobility', domain: '이동', category: '생활 기능',
    text: '실내에서 이동하실 때, 어느 정도 도움이 필요한가요?',
    hint: '걷기뿐 아니라 침대에서 일어나거나 의자로 옮겨 앉는 모습도 생각해주세요.',
    options: [
      ['다른 사람의 도움 없이 이동해요', '평소 실내 이동을 스스로 할 수 있어요.'],
      ['보조기구를 이용해 혼자 이동해요', '지팡이·보행기 등을 사용하지만 부축은 필요하지 않아요.'],
      ['지켜보거나 부축해야 해요', '옆에서 안전을 확인하거나 몸을 잡아드려야 해요.'],
      ['이동 과정에 많은 도움이 필요해요', '일어나기·옮겨 앉기 등을 대부분 도와드려요.']
    ]
  },
  {
    id: 'meals', domain: '식사', category: '생활 기능',
    text: '식사를 준비하고 드시는 데, 어떤 도움이 필요한가요?',
    hint: '식사 차림과 실제로 음식을 드시는 과정을 함께 살펴봐주세요.',
    options: [
      ['준비부터 식사까지 스스로 해요', '평소 식사 과정을 혼자서 챙길 수 있어요.'],
      ['식사를 차려드리면 혼자 드세요', '준비·차림은 도움이 필요하지만 식사는 스스로 해요.'],
      ['드시는 중에도 일부 도움이 필요해요', '음식을 잘라드리거나 수저 사용을 도와드려요.'],
      ['식사 대부분을 도와드려야 해요', '음식을 떠먹여드리는 등 지속적인 도움이 필요해요.']
    ]
  },
  {
    id: 'toileting', domain: '화장실·위생', category: '생활 기능',
    text: '화장실 이용과 뒤처리는 어느 정도 가능하신가요?',
    hint: '화장실까지 이동하기, 옷 정리, 사용 후 위생 관리를 기준으로 골라주세요.',
    options: [
      ['대부분 스스로 하세요', '이용부터 뒤처리까지 혼자 할 수 있어요.'],
      ['일부 과정만 도와드려요', '이동이나 옷 정리·마무리 중 일부에 도움이 필요해요.'],
      ['이용할 때마다 도움이 필요해요', '매번 여러 과정을 함께 도와드려야 해요.'],
      ['배설과 위생 관리를 전반적으로 도와드려요', '기저귀 교환 등을 포함해 지속적으로 관리해드려요.']
    ]
  },
  {
    id: 'medication', domain: '복약', category: '생활 기능',
    text: '정해진 시간에 약을 챙겨 드실 수 있나요?',
    hint: '약의 종류나 개수보다, 복용을 챙기는 데 필요한 도움을 확인해요.',
    options: [
      ['스스로 챙기거나 정기 복용약이 없어요', '약 복용에 별도의 도움이 필요하지 않아요.'],
      ['시간을 알려드리면 챙겨 드세요', '말씀드리거나 알림을 드리는 정도면 가능해요.'],
      ['약을 준비하고 복용 여부를 확인해야 해요', '복용할 약을 챙겨드리고 드셨는지 살펴봐야 해요.'],
      ['매번 직접 도와드려야 해요', '곁에서 복용 과정을 함께 도와드려야 해요.']
    ]
  },
  {
    id: 'cognition', domain: '기억력·안전', category: '생활 안전',
    text: '기억력 변화로 생활 안내나 안전 확인이 필요한가요?',
    hint: '진단명보다 평소의 모습에 가까운 답변을 골라주세요.',
    options: [
      ['일상에 큰 불편이 없어요', '익숙한 생활과 안전 수칙을 대부분 잘 지키세요.'],
      ['가끔 잊지만 안내하면 괜찮아요', '일정이나 물건 위치 등을 간혹 다시 알려드려요.'],
      ['같은 안내와 확인을 자주 반복해요', '일과나 행동을 여러 번 설명하고 확인해야 해요.'],
      ['안전을 위해 곁에서 자주 살펴야 해요', '길 찾기·가스 사용·외출 등에서 반복적인 확인이 필요해요.']
    ]
  },
  {
    id: 'daytimeAlone', domain: '낮 시간', category: '돌봄 환경',
    text: '낮 동안 돌봐줄 사람 없이 지내는 시간은 얼마나 되나요?',
    hint: '보통 하루를 기준으로, 가족이나 돌봄 인력이 함께 있지 않은 시간을 골라주세요.',
    options: [
      ['거의 혼자 계시지 않아요', '가족이나 돌봐주는 사람이 대부분 함께 있어요.'],
      ['하루 2시간 미만이에요', '잠깐씩 혼자 지내는 시간이 있어요.'],
      ['하루 2시간 이상, 6시간 미만이에요', '낮 시간 중 몇 시간은 혼자 지내세요.'],
      ['하루 6시간 이상이에요', '낮 시간의 상당 부분을 혼자 지내세요.']
    ]
  },
  {
    id: 'nightCare', domain: '야간 돌봄', category: '돌봄 환경',
    text: '밤중에 다른 사람의 도움이 필요한 날은 얼마나 되나요?',
    hint: '화장실 이동, 밤중 활동, 안전 확인 등으로 실제 도움이 필요했던 날을 떠올려주세요.',
    options: [
      ['거의 없어요', '밤에는 대체로 별도의 도움 없이 지내세요.'],
      ['한 달에 1~3일 정도예요', '가끔 밤중에 도움을 드려요.'],
      ['일주일에 1~3일 정도예요', '매주 반복해서 야간에 도움을 드려요.'],
      ['일주일에 4일 이상이에요', '대부분의 날에 야간 도움이 필요해요.']
    ]
  },
  {
    id: 'familySupport', domain: '가족 돌봄', category: '돌봄 환경',
    text: '낮 시간을 제외한 아침·저녁과 주말에는 돌봄이 가능한가요?',
    hint: '함께 사는지보다, 필요할 때 실제로 도움을 드릴 수 있는지를 기준으로 골라주세요.',
    options: [
      ['필요한 시간에 대부분 가능해요', '가족이나 돌봄 인력이 안정적으로 도와줄 수 있어요.'],
      ['일부 시간대만 어려워요', '대부분 가능하지만 일정한 시간에 공백이 있어요.'],
      ['도와줄 사람은 있지만 지속하기 어려워요', '일·건강·피로 등의 이유로 돌봄을 이어가기 벅차요.'],
      ['정기적으로 도와줄 사람이 없어요', '필요한 시간에 도움을 마련하기 어려운 상황이에요.']
    ]
  }
];

const DSW_CARE_EXTRA_QUESTIONS = [
  {
    id: 'nightSupport', domain: '야간 지원', category: '추가 확인',
    text: '밤중에 도움이 필요할 때, 실제로 도와줄 사람이 있나요?',
    hint: '주무시는 시간까지 포함해, 바로 도움을 드릴 수 있는 상황을 확인해요.',
    options: [
      ['필요할 때 바로 도와줄 수 있어요', '가족이나 돌봄 인력이 안정적으로 대응할 수 있어요.'],
      ['대부분 가능하지만 가끔 공백이 있어요', '일부 날이나 시간에는 도움을 받기 어려워요.'],
      ['함께 있어도 야간에 도와드리기 어려워요', '건강·수면·돌봄 부담 등의 이유로 대응이 어려워요.'],
      ['밤에는 도와줄 사람이 없어요', '야간 도움을 맡을 사람을 마련하지 못했어요.']
    ]
  },
  {
    id: 'nightTask', domain: '야간 도움 내용', category: '추가 확인',
    text: '밤중에는 주로 어떤 도움이 필요한가요?',
    hint: '여러 상황이 있다면 가장 돌봄 부담이 큰 한 가지를 골라주세요.',
    options: [
      ['말로 안내하거나 잠깐 확인하는 도움이에요', '안심시켜드리거나 한두 번 살피는 정도예요.'],
      ['화장실 이동이나 위생 관리 도움이에요', '부축·옷 정리·기저귀 교환 등을 도와드려요.'],
      ['반복적으로 움직이셔서 안전 확인이 필요해요', '밤중 외출 시도나 돌아다니는 모습 등을 살펴야 해요.'],
      ['건강 상태 관찰이나 별도 간호 상담이 필요해요', '필요한 돌봄과 의료적 지원을 개별적으로 확인하고 싶어요.']
    ]
  }
];

const DSW_CARE_HOME_PLAN = {
  id: 'homePlan', domain: '집에서의 지원', category: '추가 확인',
  text: '도움이 필요한 시간에 집에서 받을 지원을 마련할 수 있나요?',
  hint: '가족 외의 돌봄 인력이나 이용 중인 서비스까지 함께 생각해주세요.',
  options: [
    ['필요한 지원이 마련되어 있어요', '가족과 서비스의 도움으로 일상을 이어갈 수 있어요.'],
    ['일부 지원을 더 마련하면 가능해요', '특정 시간대의 도움을 보완하고 싶어요.'],
    ['지속적인 지원을 마련하기 어려워요', '현재 집에서의 돌봄을 계속 유지하기 벅찬 상황이에요.'],
    ['아직 판단하기 어려워 함께 상담하고 싶어요', '가능한 돌봄 방법부터 구체적으로 알아보고 싶어요.']
  ]
};

function getStoredCareType() {
  try { return localStorage.getItem(DSW_CARE_TYPE_KEY); } catch (_) { return null; }
}

function hasCompletedCareAssessment() {
  if (window.__dswCareCompleted === true) return true;
  try {
    if (localStorage.getItem(DSW_CARE_COMPLETED_KEY) === 'true') return true;
    const saved = JSON.parse(localStorage.getItem(DSW_CARE_RESULT_KEY) || 'null');
    // Honor results produced by earlier questionnaire versions, including consult results.
    if (saved && typeof saved.completedAt === 'string' && Number.isFinite(Date.parse(saved.completedAt))) return true;
  } catch (_) {}
  try { return sessionStorage.getItem(DSW_CARE_COMPLETED_KEY) === 'true'; } catch (_) { return false; }
}

function updateThemeColor(careType) {
  if (!document.head) return;
  let tag = document.querySelector('meta[name="theme-color"]');
  if (!tag) { tag = document.createElement('meta'); tag.name = 'theme-color'; document.head.appendChild(tag); }
  tag.content = careType === 'nursing' ? '#191628' : '#fcf7ef';
}

function applyCareTheme(careType) {
  if (!document.body) return;
  const type = careType === 'nursing' ? 'nursing' : 'daycare';
  document.body.classList.remove('theme-day', 'theme-night');
  document.body.classList.add(type === 'nursing' ? 'theme-night' : 'theme-day');
  document.body.dataset.careType = type;
  updateThemeColor(type);
  window.dispatchEvent(new CustomEvent('dsw:care-theme-change', { detail: { careType: type } }));
}

function getCareQuestions(answers) {
  const list = DSW_CARE_BASE_QUESTIONS.slice();
  if (answers.nightCare === 'unknown' || Number.isInteger(answers.nightCare) && answers.nightCare > 0) {
    return list.concat(DSW_CARE_EXTRA_QUESTIONS);
  }
  const needsHandsOn = ['mobility', 'meals', 'toileting'].some(id => answers[id] >= 2);
  if (answers.nightCare === 0 && needsHandsOn && answers.familySupport >= 2) list.push(DSW_CARE_HOME_PLAN);
  return list;
}

function getCareRecommendation(answers) {
  const questions = getCareQuestions(answers);
  const unknowns = questions.filter(q => answers[q.id] === 'unknown' || answers[q.id] === undefined);
  const handsOn = ['mobility', 'meals', 'toileting'].some(id => answers[id] >= 2);
  const extensive = ['mobility', 'meals', 'toileting'].some(id => answers[id] === 3);
  const nightNeed = Number.isInteger(answers.nightCare) && answers.nightCare > 0;
  const nightGap = nightNeed && answers.nightSupport >= 2;
  const frequentNight = answers.nightCare >= 2;
  const homeGap = answers.homePlan === 2;
  const reasons = [];
  const add = text => { if (text && !reasons.includes(text)) reasons.push(text); };
  if (answers.daytimeAlone >= 2) add('낮 동안 혼자 지내는 시간이 있다고 답하셨어요.');
  if (handsOn) add('이동·식사·화장실 이용 중 직접적인 도움이 필요한 항목이 있어요.');
  if (answers.medication >= 2) add('약을 준비하고 복용을 확인하는 도움이 필요해요.');
  if (answers.cognition >= 2) add('생활 안내나 안전 확인을 반복해서 해드려야 해요.');
  if (nightNeed) add(frequentNight ? '야간에 도움이 필요한 날이 매주 반복되고 있어요.' : '가끔 야간에 도움이 필요한 상황이 있어요.');
  if (nightGap) add('밤중에 필요한 도움을 바로 받기 어려운 상황이에요.');
  if (homeGap) add('집에서 지속적인 돌봄 지원을 마련하기 어렵다고 답하셨어요.');
  if (answers.familySupport >= 2) add('가족이 돌봄을 지속하는 데 어려움이 있다고 답하셨어요.');

  // No numeric total, risk percentage, or statutory grade is calculated.
  // The result is a starting point for consultation, never an admission decision.
  const needsClarification = unknowns.length >= 2 ||
    answers.nightCare === 'unknown' ||
    nightNeed && (answers.nightSupport === 'unknown' || answers.nightTask === 'unknown') ||
    answers.nightTask === 3 || answers.homePlan === 3;
  const type = nightGap || handsOn && homeGap || answers.cognition === 3 && answers.familySupport >= 2 ? 'nursing' : 'daycare';
  const confirmation = needsClarification || extensive || unknowns.length > 0;
  const clarificationText = needsClarification
    ? '확인이 필요한 답변이 있어요. 상담에서 주간보호와 요양원 중 실제로 맞는 지원을 다시 확인해주세요.'
    : extensive ? '직접적인 도움이 많이 필요한 항목이 있어, 제공 가능한 지원 범위를 먼저 확인해주세요.' : '';
  if (unknowns.length) reasons.unshift('일부 항목은 잘 모르겠다고 답하셔서 상담 중 확인이 필요해요.');
  if (answers.nightTask === 3) reasons.unshift('건강 관찰이나 간호 지원의 범위를 개별적으로 확인해야 해요.');
  if (type === 'nursing') {
    const priority = [nightGap ? '야간에 필요한 도움과 실제 지원 가능 시간 사이에 공백이 있어요.' : null, frequentNight ? '밤중 도움이 필요한 날이 반복되고 있어요.' : null, extensive ? '일상생활의 여러 과정에서 많은 도움이 필요해요.' : null, homeGap ? '집에서 지속적인 지원을 마련하기 어려운 상황이에요.' : null].filter(Boolean);
    return { type, needsConfirmation: confirmation, badge: '먼저 살펴볼 돌봄 · 요양원', title: '요양원을 중심으로\n상담을 시작해보세요', copy: '야간이나 집에서의 돌봄 공백을 함께 고려해, 24시간 생활 지원이 가능한 요양원부터 살펴보세요. 실제 이용 방향은 어르신의 상태와 가족의 희망을 확인해 함께 결정해요.', reasons: [...new Set(priority.concat(reasons))].slice(0, 3), next: clarificationText || '입소 안내에서 생활 지원과 이용 조건을 확인하고, 필요한 도움을 상담으로 구체화해보세요.', link: '입소안내.html', linkText: '요양원 선택하기', alternativeType: 'daycare', alternativeLink: '입소안내.html#daycare', alternativeText: '주간보호도 비교하기' };
  }
  if (answers.nightCare === 0) add('야간에는 대체로 별도의 도움 없이 지내신다고 답하셨어요.');
  if (answers.familySupport <= 1) add('아침·저녁과 주말에는 가족 등의 도움이 가능한 편이에요.');
  if (!reasons.length) add('현재 생활을 유지하면서 필요한 지원부터 살펴볼 수 있어요.');
  return { type, needsConfirmation: confirmation, badge: '먼저 살펴볼 돌봄 · 주간보호', title: '주간보호를 중심으로\n상담을 시작해보세요', copy: needsClarification ? '주간보호 상담을 시작점으로, 낮 동안 필요한 도움과 집에서의 돌봄 여건을 함께 확인해보세요. 확인이 필요한 답변에 따라 요양원을 포함한 다른 방향도 함께 살펴볼 수 있어요.' : '집에서의 생활을 이어가면서 낮 동안 식사·활동·안전 확인을 보완하는 주간보호부터 살펴보세요. 이용할 시간과 필요한 도움을 가족의 생활에 맞게 상담해드려요.', reasons: reasons.slice(0, 3), next: clarificationText || '이용 시간과 필요한 도움, 송영 가능 여부를 상담으로 확인해보세요.', link: '입소안내.html#daycare', linkText: '주간보호 선택하기', alternativeType: 'nursing', alternativeLink: '입소안내.html', alternativeText: '요양원도 비교하기' };
}

function saveCareResult(recommendation, answers) {
  const answerLabels = {};
  getCareQuestions(answers).forEach(q => {
    const answer = answers[q.id];
    answerLabels[q.id] = answer === 'unknown' ? '잘 모르겠어요' : q.options[answer]?.[0] || '';
  });
  window.__dswCareCompleted = true;
  const result = {
    schemaVersion: 3, questionnaireVersion: DSW_CARE_VERSION,
    careType: recommendation.type, completedAt: new Date().toISOString(),
    needsConfirmation: recommendation.needsConfirmation,
    answers: answerLabels, reasons: recommendation.reasons
  };
  try { localStorage.setItem(DSW_CARE_RESULT_KEY, JSON.stringify(result)); } catch (_) {}
  try { localStorage.setItem(DSW_CARE_COMPLETED_KEY, 'true'); } catch (_) {}
  try { localStorage.setItem(DSW_CARE_TYPE_KEY, recommendation.type); } catch (_) {}
  try { sessionStorage.setItem(DSW_CARE_COMPLETED_KEY, 'true'); } catch (_) {}
}

function getCareResetMarkup() {
  return `<button id="dswCareReset" class="dsw-care-reset" type="button" aria-label="우리 가족 돌봄 필요도 다시 확인" aria-haspopup="dialog" aria-controls="dswCareModal">
    <span class="dsw-care-reset-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M16 26S5 19.5 5 12.5a6 6 0 0 1 11-3 6 6 0 0 1 11 3C27 19.5 16 26 16 26Z"/><path d="M10 16h4l2-4 2.5 8 2-4H24"/></svg></span>
    <span class="dsw-care-reset-copy"><span class="dsw-care-reset-kicker">THE SUWON CARE GUIDE</span><span class="dsw-care-reset-title">우리 가족 돌봄 찾기</span></span>
    <svg class="dsw-care-reset-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>
  </button>`;
}

function getCareModalMarkup() {
  return `<div id="dswCareModal" class="dsw-care-modal" data-care-version="${DSW_CARE_VERSION}" role="dialog" aria-modal="true" aria-labelledby="dswCareTitle" aria-describedby="dswCareDescription" hidden>
    <div class="dsw-care-backdrop" data-care-close></div>
    <div class="dsw-care-dialog" tabindex="-1">
      <button class="dsw-care-close" type="button" aria-label="돌봄 안내 닫기" data-care-close><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>
      <aside class="dsw-care-aside" aria-hidden="true">
        <div class="dsw-care-wordmark">THE SUWON<span>CARE GUIDE</span></div>
        <div class="dsw-care-orbit"><div class="dsw-care-orbit-ring"></div><span class="dsw-care-orbit-dot"></span><div class="dsw-care-orb"></div><span class="dsw-care-horizon"></span></div>
        <p class="dsw-care-aside-copy"><span class="dsw-care-day-copy">익숙한 일상에,<br>따뜻한 돌봄을.</span><span class="dsw-care-night-copy">하루의 끝까지,<br>편안한 돌봄을.</span></p>
        <div class="dsw-care-aside-footer"><span>DAY CARE</span><i></i><span>NURSING HOME</span></div>
      </aside>
      <div class="dsw-care-content">
        <section id="dswCareIntro">
          <p class="dsw-care-eyebrow"><span></span> 우리 가족 돌봄 필요도 체크</p>
          <h2 id="dswCareTitle" class="dsw-care-title" tabindex="-1">우리 가족에게 맞는<br><em>돌봄을 찾아요.</em></h2>
          <p id="dswCareDescription" class="dsw-care-description">어르신의 평소 모습과 가족의 돌봄 여건을<br class="dsw-care-desktop-break"> 함께 살펴보고, 상담 방향을 안내해드려요.</p>
          <div class="dsw-care-intro-facts"><span><strong>8</strong> 기본 문항</span><span><strong>약 2분</strong> 예상 소요</span><span>필요한 경우만 추가 확인</span></div>
          <div class="dsw-care-intro-guide"><span aria-hidden="true">01—03</span><p>생활 기능 · 생활 안전 · 돌봄 환경<br><small>최근 한 달의 평소 모습을 떠올려주세요.</small></p></div>
          <div class="dsw-care-actions"><button id="dswCareStart" class="dsw-care-button dsw-care-button--primary" type="button">돌봄 체크 시작하기 <span aria-hidden="true">↗</span></button></div>
          <button class="dsw-care-skip" type="button" data-care-close>먼저 홈페이지 둘러보기 <span aria-hidden="true">→</span></button>
          <p class="dsw-care-disclaimer">상담을 위한 참고 안내이며, 의료적 진단이나 장기요양등급 판정은 아닙니다.</p>
        </section>
        <section id="dswCareQuiz" hidden>
          <div class="dsw-care-step-meta"><p id="dswCareStepLabel" class="dsw-care-step-label" aria-live="polite"></p><span id="dswCareCategory" class="dsw-care-category"></span></div>
          <div id="dswCareProgress" class="dsw-care-progress" role="progressbar" aria-label="돌봄 체크 진행률" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="dswCareProgressBar"></span></div>
          <h2 id="dswCareQuestion" class="dsw-care-question" tabindex="-1"></h2>
          <p id="dswCareHint" class="dsw-care-hint"></p>
          <div id="dswCareOptions" class="dsw-care-options" role="radiogroup" aria-labelledby="dswCareQuestion" aria-describedby="dswCareHint"></div>
          <div class="dsw-care-quiz-actions"><button id="dswCareBack" class="dsw-care-back" type="button">← 이전</button><p>답변을 선택하면 바로 다음으로 넘어가요.</p><button id="dswCareNext" class="dsw-care-button dsw-care-button--primary" type="button" hidden disabled>다음 <span aria-hidden="true">→</span></button></div>
        </section>
        <section id="dswCareResult" hidden>
          <p class="dsw-care-eyebrow">YOUR CARE GUIDE</p>
          <span id="dswCareResultBadge" class="dsw-care-result-badge"></span>
          <h2 id="dswCareResultTitle" class="dsw-care-result-title" tabindex="-1"></h2>
          <p id="dswCareResultCopy" class="dsw-care-result-copy"></p>
          <div class="dsw-care-reasons"><p class="dsw-care-reasons-label">이렇게 답해주셨어요</p><ul id="dswCareResultReasons"></ul></div>
          <p id="dswCareResultNext" class="dsw-care-result-next"></p>
          <div class="dsw-care-actions"><a id="dswCareResultLink" class="dsw-care-button dsw-care-button--primary" href="입소안내.html">돌봄 유형 선택하기 <span aria-hidden="true">↗</span></a><a id="dswCareAlternativeLink" class="dsw-care-button" href="입소안내.html#daycare">다른 돌봄도 비교하기</a></div>
          <div class="dsw-care-result-links"><button id="dswCareRestart" class="dsw-care-skip" type="button">다시 체크하기</button><a href="tel:16668853">전화 상담 1666-8853</a></div>
          <p class="dsw-care-disclaimer">상담을 위한 참고 안내이며, 의료적 진단이나 장기요양등급 판정은 아닙니다.</p>
        </section>
      </div>
    </div>
  </div>`;
}

function injectCareAssessmentMarkup() {
  const modals = [...document.querySelectorAll('[id="dswCareModal"]')];
  const current = modals.find(node => node.dataset.careVersion === DSW_CARE_VERSION);
  modals.forEach(node => { if (node !== current) node.remove(); });
  if (current && current.parentElement !== document.body) document.body.append(current);
  if (!current) document.body.insertAdjacentHTML('beforeend', getCareModalMarkup());
  const resets = [...document.querySelectorAll('[id="dswCareReset"]')];
  const reset = resets.find(node => node.dataset.careVersion === DSW_CARE_VERSION);
  resets.forEach(node => { if (node !== reset) node.remove(); });
  if (reset && reset.parentElement !== document.body) document.body.append(reset);
  if (!reset) {
    document.body.insertAdjacentHTML('beforeend', getCareResetMarkup());
    document.getElementById('dswCareReset').dataset.careVersion = DSW_CARE_VERSION;
  }
}

function initCareAssessment() {
  if (!document.body) return;
  let path = window.location.pathname;
  try { path = decodeURIComponent(path); } catch (_) { /* Keep the raw path. */ }
  if (/\/admin(?:-|\/|$)/i.test(path) || /\/관리자로그인\.html$/i.test(path)) return;
  injectCareAssessmentMarkup();
  const byId = id => document.getElementById(id);
  const modal = byId('dswCareModal');
  if (modal.dataset.careAssessmentReady === 'true') return;
  modal.dataset.careAssessmentReady = 'true';
  const dialog = modal.querySelector('.dsw-care-dialog');
  const optionsRoot = byId('dswCareOptions');
  const next = byId('dswCareNext');
  let answers = {};
  let index = 0;
  let questions = getCareQuestions(answers);
  let lastFocusedElement = null;
  let inertStates = new Map();
  let inertObserver = null;
  let renderRevision = 0;
  let advancing = false;

  function setScreen(screen) {
    ['Intro', 'Quiz', 'Result'].forEach(name => { byId('dswCare' + name).hidden = name.toLowerCase() !== screen; });
    modal.dataset.screen = screen;
    modal.setAttribute('aria-labelledby', screen === 'quiz' ? 'dswCareQuestion' : screen === 'result' ? 'dswCareResultTitle' : 'dswCareTitle');
    if (screen === 'intro') modal.setAttribute('aria-describedby', 'dswCareDescription');
    else modal.removeAttribute('aria-describedby');
    dialog.scrollTop = 0;
  }
  function focusHeading(id) { requestAnimationFrame(() => byId(id)?.focus({ preventScroll: true })); }
  function openModal() {
    if (!modal.hidden) return;
    lastFocusedElement = document.activeElement;
    answers = {}; index = 0; questions = getCareQuestions(answers);
    setScreen('intro');
    modal.hidden = false;
    document.body.classList.add('dsw-care-modal-open');
    inertStates = new Map();
    const makeBackgroundInert = node => {
      if (node === modal || /^(SCRIPT|STYLE|LINK)$/.test(node.tagName)) return;
      if (!inertStates.has(node)) inertStates.set(node, node.inert);
      node.inert = true;
    };
    [...document.body.children].forEach(makeBackgroundInert);
    inertObserver = new MutationObserver(records => {
      records.forEach(record => [...record.addedNodes].forEach(node => {
        if (node.nodeType === 1) makeBackgroundInert(node);
      }));
    });
    inertObserver.observe(document.body, { childList: true });
    focusHeading('dswCareTitle');
  }
  function closeModal() {
    if (modal.hidden) return;
    renderRevision++; advancing = false;
    modal.hidden = true;
    document.body.classList.remove('dsw-care-modal-open');
    inertObserver?.disconnect(); inertObserver = null;
    inertStates.forEach((value, node) => { node.inert = value; });
    inertStates.clear();
    try { sessionStorage.setItem(DSW_CARE_DISMISSED_KEY, 'true'); } catch (_) {}
    const focusTarget = lastFocusedElement?.isConnected && lastFocusedElement !== document.body ? lastFocusedElement : byId('dswCareReset');
    focusTarget?.focus({ preventScroll: true });
  }
  function renderQuestion() {
    renderRevision++; advancing = false;
    const revision = renderRevision;
    questions = getCareQuestions(answers);
    index = Math.max(0, Math.min(index, questions.length - 1));
    const q = questions[index];
    setScreen('quiz');
    const extra = index >= DSW_CARE_BASE_QUESTIONS.length;
    byId('dswCareStepLabel').textContent = extra ? '추가 확인 ' + (index - 7) + ' / ' + (questions.length - 8) : '기본 질문 ' + (index + 1).toString().padStart(2, '0') + ' / 08';
    byId('dswCareCategory').textContent = q.category + ' · ' + q.domain;
    const progress = extra ? 80 + (index - 8) / (questions.length - 8) * 20 : index / 8 * 80;
    byId('dswCareProgressBar').style.width = Math.round(progress) + '%';
    byId('dswCareProgress').setAttribute('aria-valuenow', Math.round(progress));
    byId('dswCareQuestion').textContent = q.text;
    byId('dswCareHint').textContent = q.hint;
    optionsRoot.replaceChildren();
    const choices = q.options.map((option, value) => ({ value, title: option[0], description: option[1] }));
    choices.push({ value: 'unknown', title: '잘 모르겠어요', description: '상담으로 함께 확인하고 싶어요.' });
    choices.forEach((choice, choiceIndex) => {
      const label = document.createElement('label');
      label.className = choice.value === 'unknown' ? 'dsw-care-choice dsw-care-choice--unknown' : 'dsw-care-choice';
      const radio = document.createElement('input');
      radio.type = 'radio'; radio.name = 'dsw-care-answer'; radio.value = String(choice.value);
      radio.checked = answers[q.id] === choice.value;
      const number = document.createElement('span');
      number.className = 'dsw-care-choice-number'; number.textContent = choice.value === 'unknown' ? '?' : String(choiceIndex + 1).padStart(2, '0'); number.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span'); text.className = 'dsw-care-choice-copy';
      const title = document.createElement('strong'); title.textContent = choice.title;
      const description = document.createElement('small'); description.textContent = choice.description;
      const marker = document.createElement('span'); marker.className = 'dsw-care-choice-marker'; marker.setAttribute('aria-hidden', 'true');
      text.append(title, description); label.append(radio, number, text, marker); optionsRoot.append(label);
      const recordAnswer = () => {
        if (revision !== renderRevision || modal.hidden || modal.dataset.screen !== 'quiz') return;
        const changed = answers[q.id] !== choice.value;
        answers[q.id] = choice.value;
        // Changing an earlier answer invalidates dependent follow-up answers.
        if (changed && index < 8) ['nightSupport', 'nightTask', 'homePlan'].forEach(id => delete answers[id]);
        const activeIds = new Set(getCareQuestions(answers).map(question => question.id));
        Object.keys(answers).forEach(id => { if (!activeIds.has(id)) delete answers[id]; });
        next.disabled = false;
        next.innerHTML = index === getCareQuestions(answers).length - 1 ? '결과 보기 <span aria-hidden="true">↗</span>' : '다음 <span aria-hidden="true">→</span>';
      };
      radio.addEventListener('change', recordAnswer);
      radio.addEventListener('click', () => {
        if (advancing || revision !== renderRevision || modal.hidden || modal.dataset.screen !== 'quiz') return;
        recordAnswer(); advancing = true;
        optionsRoot.querySelectorAll('input').forEach(input => { input.disabled = true; });
        requestAnimationFrame(() => {
          if (revision !== renderRevision || modal.hidden || modal.dataset.screen !== 'quiz') return;
          advanceQuestion();
        });
      });
      radio.addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); radio.click(); }
      });
    });
    next.disabled = !Object.prototype.hasOwnProperty.call(answers, q.id);
    next.innerHTML = index === questions.length - 1 ? '결과 보기 <span aria-hidden="true">↗</span>' : '다음 <span aria-hidden="true">→</span>';
    byId('dswCareBack').textContent = index ? '← 이전' : '← 처음으로';
    focusHeading('dswCareQuestion');
  }
  function showResult() {
    const recommendation = getCareRecommendation(answers);
    saveCareResult(recommendation, answers);
    applyCareTheme(recommendation.type);
    byId('dswCareResultBadge').textContent = recommendation.badge;
    byId('dswCareResultTitle').textContent = recommendation.title;
    byId('dswCareResultCopy').textContent = recommendation.copy;
    byId('dswCareResultNext').textContent = recommendation.next;
    const reasons = byId('dswCareResultReasons'); reasons.replaceChildren();
    recommendation.reasons.forEach(reason => { const li = document.createElement('li'); li.textContent = reason; reasons.append(li); });
    const link = byId('dswCareResultLink'); link.href = recommendation.link;
    link.replaceChildren(document.createTextNode(recommendation.linkText + ' '));
    const arrow = document.createElement('span'); arrow.textContent = '↗'; arrow.setAttribute('aria-hidden', 'true'); link.append(arrow);
    const alternative = byId('dswCareAlternativeLink');
    alternative.href = recommendation.alternativeLink;
    alternative.textContent = recommendation.alternativeText;
    alternative.dataset.careType = recommendation.alternativeType;
    modal.dataset.resultType = recommendation.type;
    setScreen('result'); focusHeading('dswCareResultTitle');
  }
  byId('dswCareStart').addEventListener('click', () => { answers = {}; index = 0; renderQuestion(); });
  byId('dswCareRestart').addEventListener('click', () => { answers = {}; index = 0; renderQuestion(); });
  byId('dswCareReset').addEventListener('click', openModal);
  byId('dswCareBack').addEventListener('click', () => { if (!index) { setScreen('intro'); focusHeading('dswCareTitle'); } else { index--; renderQuestion(); } });
  function advanceQuestion() {
    const q = questions[index];
    if (!Object.prototype.hasOwnProperty.call(answers, q.id)) return;
    questions = getCareQuestions(answers);
    if (index === questions.length - 1) showResult();
    else { index++; renderQuestion(); }
  }
  next.addEventListener('click', advanceQuestion);
  byId('dswCareAlternativeLink').addEventListener('click', event => {
    const type = event.currentTarget.dataset.careType;
    if (type !== 'daycare' && type !== 'nursing') return;
    try { localStorage.setItem(DSW_CARE_TYPE_KEY, type); } catch (_) {}
    applyCareTheme(type);
  });
  modal.querySelectorAll('[data-care-close]').forEach(button => button.addEventListener('click', closeModal));
  modal.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
    if (event.key !== 'Tab') return;
    const items = [...modal.querySelectorAll('a[href], button:not([disabled]), input:checked, input[type="radio"]:first-of-type, [tabindex="0"]')].filter(node => !node.closest('[hidden]') && node.getClientRects().length);
    if (!items.length) { event.preventDefault(); dialog.focus(); return; }
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !items.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  const storedType = getStoredCareType(); applyCareTheme(storedType);
  let dismissed = false;
  try { dismissed = sessionStorage.getItem(DSW_CARE_DISMISSED_KEY) === 'true'; } catch (_) {}
  // Completed visitors are never auto-prompted; the manual reopen button remains available.
  const isHome = /\/(?:index\.html)?$/i.test(path);
  if (!hasCompletedCareAssessment() && !dismissed && (isHome || !storedType)) openModal();
}

function startCareAssessmentEarly() {
  if (document.body) { initCareAssessment(); return; }
  const observer = new MutationObserver(() => {
    if (!document.body) return;
    observer.disconnect(); initCareAssessment();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
}
startCareAssessmentEarly();


function getCommonHeaderMarkup() {
  return `<div class="top-nav-wrap"><div class="top-nav-inner">
    <a href="index.html" class="site-brand" aria-label="더수원 홈으로 이동">
      <span class="dsw-logo-pair">
        <img src="${DSW_BRAND_ASSETS.dayLogo}" alt="더수원 낮 로고" class="site-brand-logo dsw-logo-day" width="145" height="145" decoding="async">
        <img src="${DSW_BRAND_ASSETS.nightLogo}" alt="더수원 밤 로고" class="site-brand-logo dsw-logo-night" width="145" height="145" decoding="async" onerror="this.onerror=null;this.src='${DSW_BRAND_ASSETS.dayLogo}';">
      </span>
      <span class="site-brand-label"><span class="site-brand-text" style="font-size:clamp(.975rem,1.98vw,1.6875rem);font-weight:600;letter-spacing:.075em;white-space:nowrap">THE SUWON</span><span class="site-brand-caption" style="font-size:clamp(.6875rem,1.1vw,.8125rem);letter-spacing:0;white-space:nowrap">주간보호 · 요양원 통합케어</span></span>
    </a>
    <nav class="top-nav" aria-label="주요 메뉴">
      <a href="index.html">홈</a>
      <div class="nav-item has-dropdown"><a href="운영철학.html" class="nav-link">센터소개</a><div class="dropdown-menu"><a href="운영철학.html">운영철학</a><a href="시설안내.html">시설 안내</a><a href="오시는길.html">오시는 길</a></div></div>
      <div class="nav-item has-dropdown"><a href="입소안내.html" class="nav-link">이용안내</a><div class="dropdown-menu"><a href="입소안내.html">입소 안내</a><a href="비용안내.html">비용 안내</a><a href="FAQ.html">자주 묻는 질문</a></div></div>
      <div class="nav-item has-dropdown"><a href="건강관리.html" class="nav-link">프로그램</a><div class="dropdown-menu"><a href="건강관리.html">건강관리</a><a href="인지활동.html">인지활동</a><a href="정서 사회교류.html">정서·사회교류</a><a href="주간일정표.html">주간 일정표</a></div></div>
      <div class="nav-item has-dropdown"><a href="공지사항.html" class="nav-link">소식</a><div class="dropdown-menu"><a href="공지사항.html">공지사항</a><a href="영상소식.html">영상소식</a></div></div>
      <a href="상담 및 문의.html">상담·문의</a>
    </nav>
  </div></div>
  <div class="floating-buttons" aria-label="빠른 상담 메뉴">
    <a href="tel:16668853" class="floating-btn" data-track-click="phone_click" aria-label="1666-8853 전화 문의하기"><span class="floating-btn__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a16 16 0 0 1-7-7l2-2-2-5Z"/></svg></span><span class="floating-btn__text">문의하기</span></a>
    <a href="https://blog.naver.com/thesuwonsilver" class="floating-btn" target="_blank" rel="noopener noreferrer" data-track-click="blog_click"><span class="floating-btn__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9M10 14l1-4L18 3l3 3-7 7-4 1ZM15 6l3 3"/></svg></span><span class="floating-btn__text">블로그</span></a>
    <button id="careOpenLocationMenu" class="floating-btn" type="button" aria-haspopup="true" aria-controls="careLocationMenu" aria-expanded="false" data-track-click="location_menu_open"><span class="floating-btn__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span class="floating-btn__text">위치 보기</span></button>
    <div id="careLocationMenu" class="care-location-menu" role="menu" aria-labelledby="careOpenLocationMenu"><div class="care-location-menu-title">가까운 돌봄 공간을 만나보세요</div>
      <a id="linkDaycare" class="care-location-link" href="https://map.naver.com/p/entry/place/2041796109" role="menuitem" target="_blank" rel="noopener noreferrer" data-track-click="daycare_map_click">더수원주간보호 <span aria-hidden="true">↗</span><small>네이버 지도 열기</small></a>
      <a id="linkNursing" class="care-location-link" href="https://map.naver.com/p/entry/place/1286446205" role="menuitem" target="_blank" rel="noopener noreferrer" data-track-click="nursing_map_click">더수원요양원 <span aria-hidden="true">↗</span><small>네이버 지도 열기</small></a>
    </div>
  </div>`;
}

function getCommonFooterMarkup() {
  return `<footer class="site-footer"><div class="site-footer-inner">
    <div class="dsw-footer-brand"><span>THE SUWON</span><p class="footer-title">더수원 어르신 통합케어</p></div>
    <div class="dsw-footer-details"><p class="footer-text">수원 주간보호 · 요양원 <a href="tel:16668853">상담전화 1666-8853 ↗</a></p><p class="footer-text">본 사이트의 사진·문구·디자인 무단 복제 및 무단 사용을 금합니다.</p><p class="footer-copy">© 2026 더수원. All rights reserved.</p></div>
  </div></footer>`;
}

function initCommonDesign() {
  // The static fragment and dynamically injected header use the same structure.
  document.querySelectorAll('.dsw-logo-day').forEach(image => { image.setAttribute('src', DSW_BRAND_ASSETS.dayLogo); });
  document.querySelectorAll('.dsw-logo-night').forEach(image => { image.setAttribute('src', DSW_BRAND_ASSETS.nightLogo); });
  // Synchronize older static brand labels while preserving the day/night theme colors.
  document.querySelectorAll('.site-brand .site-brand-text').forEach(label => {
    label.textContent = 'THE SUWON';
    label.style.fontSize = 'clamp(.975rem, 1.98vw, 1.6875rem)';
    label.style.fontWeight = '600';
    label.style.letterSpacing = '.075em';
    label.style.whiteSpace = 'nowrap';
  });
  document.querySelectorAll('.site-brand .site-brand-caption').forEach(label => {
    label.textContent = '주간보호 · 요양원 통합케어';
    label.style.fontSize = 'clamp(.6875rem, 1.1vw, .8125rem)';
    label.style.letterSpacing = '0';
    label.style.whiteSpace = 'nowrap';
  });
  // Keep older static navigation fragments in sync with the current shared menu.
  document.querySelectorAll('.top-nav a[href]').forEach(link => {
    const filename = decodeURIComponent(new URL(link.href, location.href).pathname.split('/').pop() || '');
    if (filename !== '활동사진.html') return;
    link.setAttribute('href', '영상소식.html');
    link.textContent = '영상소식';
  });
  // The consultation pages are now merged. Upgrade any older static dropdown.
  document.querySelectorAll('.top-nav > .nav-item.has-dropdown').forEach(item => {
    const link = item.querySelector('.nav-link[href]');
    if (!link) return;
    const filename = decodeURIComponent(new URL(link.href, location.href).pathname.split('/').pop() || '');
    if (!['상담안내.html', '문의하기.html', '상담 및 문의.html'].includes(filename)) return;
    const directLink = document.createElement('a');
    directLink.href = '상담 및 문의.html';
    directLink.textContent = '상담·문의';
    item.replaceWith(directLink);
  });
  const current = decodeURIComponent(location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.top-nav a[href]').forEach(link => {
    const filename = decodeURIComponent(new URL(link.href, location.href).pathname.split('/').pop() || 'index.html').toLowerCase();
    if (filename !== current) return;
    link.setAttribute('aria-current', 'page');
    link.closest('.nav-item')?.classList.add('is-current');
  });
  const header = document.querySelector('.top-nav-wrap');
  const updateMenuPosition = () => {
    if (header) document.documentElement.style.setProperty('--dsw-nav-bottom', Math.round(header.getBoundingClientRect().bottom + 8) + 'px');
  };
  updateMenuPosition();
  window.addEventListener('resize', updateMenuPosition, { passive: true });
  window.addEventListener('scroll', updateMenuPosition, { passive: true });
  if (header && 'ResizeObserver' in window) new ResizeObserver(updateMenuPosition).observe(header);
}

function initCommonLayout() {
    if (document.body.dataset.dswCommonLayoutVersion === DSW_CARE_VERSION) return;
    document.body.dataset.dswCommonLayoutVersion = DSW_CARE_VERSION;
    injectFavicon();
    injectAdminNavStyle();

    const headerRoot =
      document.getElementById('site-header');

    const footerRoot =
      document.getElementById('site-footer');

    if (headerRoot && !headerRoot.querySelector('.top-nav-wrap')) {
      headerRoot.innerHTML = getCommonHeaderMarkup();
    }
    if (footerRoot && !footerRoot.querySelector('.site-footer')) {
      footerRoot.innerHTML = getCommonFooterMarkup();
    }

    initCareAssessment();
    initCommonDesign();
    initLayout();
    initAdminNavAuth();
    openAdmissionTabFromUrl();
    if (!window.DSW_LAYOUT_PREVIEW) injectTrackingScript();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCommonLayout, { once: true });
} else {
  initCommonLayout();
}

/* =========================================
   SEO 자동 설정
   ========================================= */

(function injectSEO() {
  const head = document.head;

  if (!head) return;

  const cleanPath =
    window.location.pathname.replace(
      /\/index\.html$/,
      '/'
    );

  injectFavicon();

  if (
    !document.querySelector(
      'link[rel="canonical"]'
    )
  ) {
    const canonical =
      document.createElement('link');

    canonical.rel = 'canonical';
    canonical.href =
      window.location.origin + cleanPath;

    head.appendChild(canonical);
  }

  if (
    !document.querySelector(
      'meta[name="robots"]'
    )
  ) {
    const robots =
      document.createElement('meta');

    robots.name = 'robots';
    robots.content = 'index, follow';

    head.appendChild(robots);
  }

  const ogDefaults = {
    'og:type': 'website',
    'og:site_name': '더수원 어르신 통합케어',
    'og:image':
      'https://thesuwon.com/og-image.jpg',
    'twitter:card': 'summary_large_image'
  };

  Object.entries(ogDefaults).forEach(
    function (entry) {
      const property = entry[0];
      const content = entry[1];

      const attribute =
        property.startsWith('og:')
          ? 'property'
          : 'name';

      if (
        !document.querySelector(
          'meta[' +
            attribute +
            '="' +
            property +
            '"]'
        )
      ) {
        const meta =
          document.createElement('meta');

        meta.setAttribute(
          attribute,
          property
        );

        meta.content = content;

        head.appendChild(meta);
      }
    }
  );

  if (
    !document.querySelector(
      'script[data-schema="thesuwon-localbusiness"]'
    )
  ) {
    const schema =
      document.createElement('script');

    schema.type = 'application/ld+json';

    schema.dataset.schema =
      'thesuwon-localbusiness';

    schema.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: '더수원 어르신 통합케어',

      alternateName: [
        '더수원 주간보호',
        '더수원주간보호',
        '더수원 요양원',
        '더수원요양원',
        '수원 주간보호',
        '팔달구 주간보호',
        '수원 요양원',
        '팔달구 요양원'
      ],

      url: 'https://thesuwon.com',

      telephone: '1666-8853',

      areaServed: [
        '수원시',
        '수원 팔달구',
        '팔달구',
        '지동',
        '행궁동',
        '인계동',
        '우만동',
        '매교동',
        '화서동'
      ],

      knowsAbout: [
        '수원 주간보호',
        '팔달구 주간보호',
        '수원 주간보호센터',
        '노인 주간보호',
        '수원 요양원',
        '팔달구 요양원',
        '장기요양보험',
        '치매 어르신 케어'
      ],

      department: [
        {
          '@type': 'LocalBusiness',
          name: '더수원 주간보호',
          telephone: '1666-8853',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '정조로 804 5층',
            addressLocality: '수원시 팔달구',
            addressRegion: '경기도',
            addressCountry: 'KR'
          }
        },
        {
          '@type': 'LocalBusiness',
          name: '더수원 요양원',
          telephone: '1666-8853',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '중부대로125번길 14',
            addressLocality: '수원시 팔달구 지동',
            addressRegion: '경기도',
            addressCountry: 'KR'
          }
        }
      ],

      address: {
        '@type': 'PostalAddress',
        addressLocality: '수원시 팔달구',
        addressRegion: '경기도',
        addressCountry: 'KR'
      }
    });

    head.appendChild(schema);
  }
})();


window.DSWCare = Object.freeze({
  version: DSW_CARE_VERSION,
  setTheme: applyCareTheme,
  open: function () { document.getElementById('dswCareReset')?.click(); }
});
Object.assign(window, { initLayout, openAdmissionTabFromUrl, injectFavicon, injectAdminNavStyle, initAdminNavAuth, injectTrackingScript, getStoredCareType, hasCompletedCareAssessment, updateThemeColor, applyCareTheme, getCareQuestions, getCareRecommendation, saveCareResult, getCareResetMarkup, getCareModalMarkup, injectCareAssessmentMarkup, initCareAssessment, startCareAssessmentEarly, getCommonHeaderMarkup, getCommonFooterMarkup, initCommonDesign, initCommonLayout });

})();



