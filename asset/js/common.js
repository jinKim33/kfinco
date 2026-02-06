window.addEventListener("load", function () {
  initLenis();

  // familySite 드롭다운
  initDropdown({
    buttonSelector: "footer .family-site .btn-family-site",
    listSelector: "#familySiteList",
    outsideSelector: ".family-site",
  });

  tblSwipeGuide();
  searchToggle(); // 검색 버튼 토글
  headerMenu(); // lnb 노출
  serviceHover(); // 메인 Service Box Hover Action
  tabMenu(); //탭메뉴
  initDetailToggle(); //약관자세히 보기
  faq();
  anchor();
  initAncWrapSticky();
  defaultSwiper();
  defaultSwiper02();
  subVisual();
  setQuickLinkActive(".quick-menu");
  allMenu();
  tabUrl();
  initTopButton();
  initCalendar();
});

/*  로딩시 적용안되는 경우  */
document.addEventListener("DOMContentLoaded", () => {
  tblSwipeGuide();
});

/* lenis body 스크롤 resize 적용 - 전역으로 변경 */

let lenis;

function initLenis() {
  lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    ScrollTrigger.update();
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}

/**
 * 드롭다운 공통
 **/
function initDropdown({
  buttonSelector,
  listSelector,
  outsideSelector,
  swapText = false,
}) {
  const button = document.querySelector(buttonSelector);
  const list = document.querySelector(listSelector);
  if (list) {
    const items = list.querySelectorAll("a");

    function openDropdown() {
      button.setAttribute("aria-expanded", "true");
      list.hidden = false;
      button.classList.add("active");
    }

    function closeDropdown() {
      button.setAttribute("aria-expanded", "false");
      list.hidden = true;
      button.classList.remove("active");
    }

    items.forEach((item) => {
      item.addEventListener("click", () => {
        closeDropdown();
      });
    });
  }

  // 버튼 클릭
  if (button) {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const expanded = button.getAttribute("aria-expanded") === "true";
      if (list) expanded ? closeDropdown() : openDropdown();
    });
  }

  // 옵션 텍스트 변경
  if (swapText) {
    items.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const tempText = button.textContent;
        button.textContent = item.textContent;
        item.textContent = tempText;

        if (list) closeDropdown();
      });
    });
  }

  // 외부 클릭 시 닫기
  document.addEventListener("click", (e) => {
    if (!e.target.closest(outsideSelector)) {
      if (list) closeDropdown();
    }
  });

  // 초기 상태 닫힘
  if (list) closeDropdown();
}

function searchToggle() {
  const searchBtns = document.querySelectorAll(".btn-search-toggle");
  const searchInputs = document.querySelectorAll(".search-wrap .input-area");

  if (!searchBtns.length || !searchInputs.length) return; // 요소 없을 때 종료

  searchBtns.forEach((searchBtn, index) => {
    const searchInput = searchInputs[index] || searchInputs[0]; // 버튼-입력영역 1:1 대응 or 첫 번째 사용

    searchBtn.addEventListener("click", function () {
      if (window.innerWidth <= 1400) {
        window.location.href = "/search-result";
        return;
      }

      searchInput.classList.toggle("show");

      const expanded = searchInput.classList.contains("show");
      searchBtn.setAttribute("aria-expanded", expanded);
      searchBtn.style.display = "none";

      if (expanded) {
        const inputEl = document.getElementById("site-search");
        if (inputEl) inputEl.focus();
      }
    });
  });
}

function headerMenu() {
  const depth1Items = document.querySelectorAll(".nav .menu");

  depth1Items.forEach((depth1Item) => {
    const depth2List = depth1Item.querySelector(".menu-depth2");
    const depth1Link = depth1Item.querySelector(".link-menu");
    if (!depth2List || !depth1Link) return;

    // 마우스 접근
    depth1Item.addEventListener("mouseenter", () => {
      openSubMenu(depth1Item, depth2List);
    });

    depth1Item.addEventListener("mouseleave", () => {
      closeSubMenu(depth1Item, depth2List);
    });

    // 키보드 접근 (탭으로 포커스 진입 시)
    depth1Link.addEventListener("focus", () => {
      openSubMenu(depth1Item, depth2List);
    });

    // 메뉴 영역 전체에서 포커스가 완전히 빠져나가면 닫기
    depth2List.addEventListener("focusout", (e) => {
      setTimeout(() => {
        if (!depth2List.contains(document.activeElement)) {
          closeSubMenu(depth1Item, depth2List);
        }
      }, 10);
    });
  });

  // 공통 함수
  function openSubMenu(item, subMenu) {
    // 다른 메뉴 닫기 (포커스 이동 시 여러 개 열리지 않게)
    document.querySelectorAll(".menu-depth2.active").forEach((el) => {
      el.classList.remove("active");
      const parent = el.closest(".menu");
      if (parent) parent.querySelector(".link-menu");
    });

    subMenu.classList.add("active");
  }
  function closeSubMenu(item, subMenu) {
    subMenu.classList.remove("active");
  }
}

//main-ourservice 웹접근성) 키보드 포커스 수정
function serviceHover() {
  const services = document.querySelectorAll(".box-service > div");
  if (!services.length) return;
  const parent = document.querySelector(".box-service");
  if (!parent) return;
  const isTouchDevice = window.matchMedia("(hover: none)").matches;

  const activate = (service) => {
    parent.classList.add("change");
    services.forEach((s) => {
      if (s === service) {
        s.classList.add("active");
        s.classList.remove("inactive-hover");
      } else {
        s.classList.remove("active");
        s.classList.add("inactive-hover");
      }
    });
  };

  const reset = () => {
    parent.classList.remove("change");
    services.forEach((s) => {
      s.classList.remove("active");
      s.classList.remove("inactive-hover");
    });
  };

  // 마우스 아웃
  parent.addEventListener("mouseleave", () => {
    if (isTouchDevice) return;
    reset();
  });

  // 키보드 포커스 완전 이탈
  parent.addEventListener("focusout", (e) => {
    if (isTouchDevice) return;
    if (parent.contains(e.relatedTarget)) return;
    reset();
  });

  services.forEach((service) => {
    // 마우스 hover
    service.addEventListener("mouseenter", () => {
      if (isTouchDevice) return;
      activate(service);
    });

    // 키보드 focus
    service.addEventListener("focusin", () => {
      if (isTouchDevice) return;
      activate(service);
    });

    // 터치
    service.addEventListener("click", () => {
      if (!isTouchDevice) return;
      activate(service);
    });
  });
}

// function serviceHover() {
//   const services = document.querySelectorAll(".box-service > div");
//   services.forEach((service) => {
//     const parent = service.parentElement;
//     parent.addEventListener("mouseleave", () => {
//       if (navigator.maxTouchPoints > 0) return;

//       parent.classList.remove("change");
//       services.forEach((s) => {
//         s.classList.remove("active");
//         s.classList.remove("inactive-hover");
//       });
//     });
//     parent.addEventListener("focus", () => {
//       if (navigator.maxTouchPoints > 0) return;

//       parent.classList.remove("change");
//       services.forEach((s) => {
//         s.classList.remove("active");
//         s.classList.remove("inactive-hover");
//       });
//     });

//     service.addEventListener("mouseenter", () => {
//       if (navigator.maxTouchPoints > 0) return;

//       parent.classList.add("change");
//       services.forEach((s) => {
//         if (s === service) {
//           s.classList.add("active");
//           s.classList.remove("inactive-hover");
//         } else {
//           s.classList.remove("active");
//           s.classList.add("inactive-hover");
//         }
//       });
//     });
//     service.addEventListener("focusin", () => {
//       if (navigator.maxTouchPoints > 0) return;

//       parent.classList.add("change");
//       services.forEach((s) => {
//         if (s === service) {
//           s.classList.add("active");
//           s.classList.remove("inactive-hover");
//         } else {
//           s.classList.remove("active");
//           s.classList.add("inactive-hover");
//         }
//       });
//     });
//     //pc 외
//     service.addEventListener("click", () => {
//       if (navigator.maxTouchPoints < 1) return;

//       parent.classList.add("change");
//       services.forEach((s) => {
//         if (s === service) {
//           s.classList.add("active");
//           s.classList.remove("inactive-hover");
//         } else {
//           s.classList.remove("active");
//           s.classList.add("inactive-hover");
//         }
//       });
//     });
//   });
// }

/*popup*/
document.querySelectorAll(".btn_move").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const popup = document.getElementById("layer_popup_01");
    const popupBody = document.querySelector(".popup_container");

    // 보이게 처리
    popup.style.display = "block";

    // 닫기 버튼으로 포커스 이동
    const closeBtn = popupBody.querySelector(".modal_off");
    if (closeBtn) {
      closeBtn.focus();
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // 레이어 팝업
  if (document.querySelectorAll(".popup-box").length) {
    popupInit();
  }

  if (typeof onPubInitCompleted === "function") {
    onPubInitCompleted();
  }
});

/* ==========================
   전역 변수
========================== */
let layerPopupFn;
let scrollY = 0;
let lastFocusedElement = null;

/* ==========================
   팝업 초기화
========================== */
function popupInit(popUpSelector) {
  const focusableSelector = `
    a[href],
    button:not([disabled]),
    textarea:not([disabled]),
    input:not([disabled]),
    select:not([disabled]),
    [tabindex]:not([tabindex="-1"])
  `;

  if (!popUpSelector) {
    popUpSelector = ".popup-container";
  }

  if (!layerPopupFn) {
    layerPopupFn = {
      /* ==========================
         팝업 열기
      ========================== */
      openFn: function (ID, clickEle) {
        const popup = document.getElementById(ID);
        if (!popup) return;

        /* 열었던 요소 저장 */
        if (clickEle) {
          lastFocusedElement = clickEle;
        }

        /* 접근성 속성 */
        popup.setAttribute("role", "dialog");
        popup.setAttribute("aria-modal", "true");
        popup.setAttribute("aria-hidden", "false");
        //popup.setAttribute("tabindex", "-1");

        popup.style.display = "block";

        /* 최초 포커스 */
        const focusableEls = popup.querySelectorAll(focusableSelector);
        (focusableEls[0] || popup).focus();

        /* ==========================
           포커스 트랩
        ========================== */
        popup._focusTrap = function (e) {
          if (e.key !== "Tab") return;

          const focusableEls = popup.querySelectorAll(focusableSelector);
          if (focusableEls.length === 0) {
            e.preventDefault();
            popup.focus();
            return;
          }

          const firstEl = focusableEls[0];
          const lastEl = focusableEls[focusableEls.length - 1];

          if (e.shiftKey && document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          } else if (!e.shiftKey && document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        };

        popup.addEventListener("keydown", popup._focusTrap);

        /* ==========================
           외부 포커스 차단
        ========================== */
        popup._focusinHandler = function (e) {
          if (!popup.contains(e.target)) {
            e.stopPropagation();
            popup.focus();
          }
        };
        document.addEventListener("focusin", popup._focusinHandler);

        /* ==========================
           ESC 닫기
        ========================== */
        popup._escHandler = function (e) {
          if (e.key === "Escape") {
            layerPopupFn.closeFn(ID);
          }
        };
        document.addEventListener("keydown", popup._escHandler);

        /* ==========================
           스크롤 잠금
        ========================== */
        scrollY = window.scrollY;
        document.body.style.overflow = "hidden";

        /* ==========================
      스크롤이 존재할때  스크롤로 포커스 
      ============================*/
        const scroll = popup.querySelector(".popup-body");

        const hasScroll =
          scroll.scrollHeight > scroll.clientHeight ||
          scroll.scrollWidth > scroll.clientWidth;
        if (hasScroll) {
          scroll.setAttribute("tabindex", "0");
        } else {
          scroll.removeAttribute("tabindex");
        }
      },

      /* ==========================
         팝업 닫기
      ========================== */
      closeFn: function (ID) {
        const popup = document.getElementById(ID);
        if (!popup) return;

        popup.setAttribute("aria-hidden", "true");
        popup.style.display = "none";

        /* 이벤트 제거 */
        if (popup._focusTrap) {
          popup.removeEventListener("keydown", popup._focusTrap);
          popup._focusTrap = null;
        }

        if (popup._focusinHandler) {
          document.removeEventListener("focusin", popup._focusinHandler);
          popup._focusinHandler = null;
        }

        if (popup._escHandler) {
          document.removeEventListener("keydown", popup._escHandler);
          popup._escHandler = null;
        }

        /* 포커스 복귀 */
        if (lastFocusedElement) {
          lastFocusedElement.focus();
          lastFocusedElement = null;
        }

        /* 스크롤 복원 */
        window.scrollTo(0, scrollY);
        document.body.style.overflow = "";
      },
    };
  }
}

/* ==========================
   a[href="javascript:openFn"] 보정
   (HTML 수정 없이!)
========================== */
document.addEventListener("DOMContentLoaded", function () {
  const popupLinks = document.querySelectorAll(
    'a[href^="javascript:layerPopupFn.openFn"]'
  );

  popupLinks.forEach((link) => {
    /* 접근성 속성 주입 */
    link.setAttribute("role", "button");
    link.setAttribute("aria-haspopup", "dialog");

    /* 클릭 가로채기 */
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const href = this.getAttribute("href");
      const match = href.match(/openFn\(['"](.+?)['"]\)/);
      if (!match) return;

      const popupId = match[1];

      /* 기존 openFn 호출 + 클릭 요소 전달 */
      layerPopupFn.openFn(popupId, this);
    });

    /* Space 키 보완 */
    link.addEventListener("keydown", function (e) {
      if (e.key === " ") {
        e.preventDefault();
        this.click();
      }
    });
  });
});

function tabMenu() {
  const tabWraps = document.querySelectorAll(".tab-wrap");

  tabWraps.forEach((wrap) => {
    const tabGroups = wrap.querySelectorAll(".tabs");

    tabGroups.forEach((tabsContainer) => {
      const tabs = tabsContainer.querySelectorAll(".tab");

      tabs.forEach((tab) => {
        tab.addEventListener("click", (e) => {
          e.stopPropagation();

          const targetId = tab.dataset.tabnumb;

          tabs.forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");

          const targetContent = document.getElementById(targetId);
          if (!targetContent) return;

          const siblingContents = Array.from(
            targetContent.parentElement.children
          ).filter((el) => el.classList.contains("tab-content"));

          siblingContents.forEach((c) => c.classList.remove("active"));
          targetContent.classList.add("active");

          if (lenis) {
            // 즉시
            lenis.resize();

            // 혹시 애니메이션이나 이미지 로딩 있을 경우 대비
            requestAnimationFrame(() => {
              lenis.resize();
            });
          }
        });
      });
    });
  });
}

//tab메뉴 웹접근성

document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll('[role="tab"]');
  const tabList = document.querySelector('[role="tablist"]');
  let tabFocus = 0;
  // 키보드로 탭 이동 기능 구현
  if (tabList) {
    tabList.addEventListener("keydown", function (e) {
      const keydownLeft = 37;
      const keydownRight = 39;
      // 왼쪽 화살표 키로 이동
      if (e.keyCode === keydownLeft) {
        tabs[tabFocus].setAttribute("tabindex", -1);
        if (tabFocus === 0) {
          tabFocus = tabs.length - 1;
        } else {
          tabFocus--;
        }
      }
      // 오른쪽 화살표 키로 이동
      else if (e.keyCode === keydownRight) {
        tabs[tabFocus].setAttribute("tabindex", -1);
        if (tabFocus === tabs.length - 1) {
          tabFocus = 0;
        } else {
          tabFocus++;
        }
      }
      tabs[tabFocus].setAttribute("tabindex", 0);
      tabs[tabFocus].focus();
    });
  }

  // 탭 클릭 시 탭 변경
  if (tabs) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", changeTabs);
    });
  }

  // 탭을 변경하는 함수
  function changeTabs(e) {
    const target = e.target;
    const parent = target.parentNode;
    const grandparent = parent.parentNode;
    // 현재 선택된 탭 제거
    parent
      .querySelectorAll('[aria-selected="true"]')
      .forEach((t) => t.setAttribute("aria-selected", "false"));
    // 선택된 탭 설정
    target.setAttribute("aria-selected", "true");
    // 모든 탭 패널 숨기기
    grandparent.parentNode
      .querySelectorAll('[role="tabpanel"]')
      .forEach((p) => p.setAttribute("hidden", "true"));
    // 선택된 탭 패널 보이기
    grandparent.parentNode
      .querySelector(`#${target.getAttribute("aria-controls")}`)
      .removeAttribute("hidden");
  }
});

//tab url 연결
function tabUrl() {
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = btn.dataset.url; // data-url 읽기
      if (url) {
        window.location.href = url; // 페이지 이동
      }
    });
  });
}

//FAQ
function faq() {
  const questions = document.querySelectorAll(".alink");

  questions.forEach(function (question) {
    question.addEventListener("click", function () {
      const faqBox = this.closest(".faq_box");
      if (!faqBox) return;
      //console.log("clicked");
      const answer = faqBox.querySelector(".accordion-cont, .answer");
      const toggleBtn = this.querySelector(".btn-more, .more, .more_view");
      if (!toggleBtn) return;

      const blindText = toggleBtn.querySelector(".blind");
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";

      toggleBtn.setAttribute("aria-expanded", String(!isExpanded));

      if (isExpanded) {
        faqBox.classList.remove("active");
        answer.setAttribute("hidden", "");
        answer.style.display = "none";
        // if (blindText) blindText.textContent = "내용 펼치기";
      } else {
        faqBox.classList.add("active");
        answer.removeAttribute("hidden");
        answer.style.display = "block";
        // if (blindText) blindText.textContent = "내용 접기";
      }

      if (lenis) lenis.resize();
    });
  });
}

function anchor() {
  const ancWraps = document.querySelectorAll(".anc-wrap");

  /*선택됨 글자 추가 */
  function setActive(items, target) {
    items.forEach((item) => {
      item.classList.remove("active");
      const blind = item.querySelector(".blind");
      if (blind) blind.remove();
    });

    target.classList.add("active");
    target.insertAdjacentHTML(
      "beforeend",
      '<span class="blind">(선택됨)</span>'
    );
  }

  ancWraps.forEach((anc) => {
    const ancItems = anc.querySelectorAll(".anc-item");
    const sections = [];
    let next = anc.nextElementSibling;
    while (next) {
      if (
        next.classList.contains("section-sub") ||
        next.classList.contains("section-sub02")
      ) {
        sections.push(next);
      }
      next = next.nextElementSibling;
    }

    const ancHeight = anc.offsetHeight; // 앵커 높이값
    let isClickScrolling = false;

    ancItems.forEach((item, idx) => {
      const targetSection = sections[idx];
      if (!targetSection) return;

      // 클릭 시 active 토글
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const sectionTop = targetSection.offsetTop;

        ancItems.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
        setActive(ancItems, item);
        isClickScrolling = true;

        window.scrollTo({
          top: sectionTop - ancHeight,
          behavior: "smooth",
        });

        setTimeout(() => {
          isClickScrolling = false;
        }, 500);
      });
    });

    function updateActive() {
      if (isClickScrolling) return;

      // 1. 기준선 설정 (화면 상단에서 조금 아래)
      const vh5 = window.innerHeight * 0.05;
      const scrollY = window.scrollY + ancHeight + vh5;

      let currentIdx = -1; // 현재 활성화될 인덱스를 저장할 변수

      // 2. 활성화할 섹션 인덱스 찾기 (Waterfall 방식)
      // 섹션들의 offsetTop과 비교하여, 스크롤이 넘어선 마지막 섹션을 찾습니다.
      sections.forEach((section, idx) => {
        if (scrollY >= section.offsetTop) {
          currentIdx = idx;
        }
      });

      // (옵션) 스크롤이 첫 섹션보다 위라면 첫번째 버튼을 선택하거나, 아무것도 선택 안 하거나 결정
      // 보통은 첫번째 섹션이 맨 위이므로 0으로 보정하거나 그대로 둡니다.
      if (currentIdx === -1 && sections.length > 0) {
        // 필요하다면 여기서 currentIdx = 0; 처리를 할 수 있습니다.
      }

      // 3. UI 업데이트 (실제 인덱스가 변경되었을 때만 실행하면 더 효율적)
      // 현재 활성화된 버튼이 이미 active라면 불필요한 연산을 줄일 수 있습니다.
      const currentActiveItem = document.querySelector(".anc-item.active");
      const targetItem = ancItems[currentIdx];

      if (targetItem && targetItem !== currentActiveItem) {
        // 기존 active 제거
        ancItems.forEach((i) => i.classList.remove("active"));

        // 새 active 추가
        targetItem.classList.add("active");

        // 4. 가로 스크롤 자동 이동 로직 (기존 코드 유지)
        const parent = document.querySelector(".anc-box");
        if (parent) {
          // parent가 있는지 안전하게 확인
          const parentWidth = parent.clientWidth;
          const targetOffset = targetItem.offsetLeft;
          const targetWidth = targetItem.clientWidth;

          if (targetOffset + targetWidth > parentWidth) {
            // 부드러운 스크롤을 원하면 behavior: 'smooth' 추가 가능
            parent.scrollTo({
              left: targetOffset + targetWidth - parentWidth + 20, // 여유값 조금 더 줌
              // behavior: 'smooth'
            });
          } else {
            parent.scrollTo({ left: 0 });
          }
        }
      }
    }
    window.addEventListener("scroll", () =>
      requestAnimationFrame(updateActive)
    );

    /* 페이지 리로드 시 현재 스크롤 위치 기준으로 active 초기화 */
    window.addEventListener("load", updateActive);
    updateActive();
  });
}

function initAncWrapSticky() {
  const ancWraps = document.querySelectorAll(".anc-wrap");

  ancWraps.forEach((anc) => {
    const ancOffsetTop = anc.offsetTop;

    function onScroll() {
      const scrollY = window.scrollY;

      if (scrollY >= ancOffsetTop) {
        anc.classList.add("is-sticky");
      } else {
        anc.classList.remove("is-sticky");
      }
    }
    window.addEventListener("scroll", () => requestAnimationFrame(onScroll));
    onScroll();
  });
}

window.addEventListener("load", function () {});

const defaultSwiper = function () {
  document.querySelectorAll(".default-swiper").forEach((el) => {
    let swiper = new Swiper(el, {
      breakpoints: {
        200: {
          slidesPerView: 2,
          spaceBetween: 10,
          grid: { rows: 2 },
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
      },
      /*DEV) 웹접근성 추가 */
      keyboard: {
        enabled: true,
        onlyInViewport: true /*화면에 보이는 Swiper만 키보드 제어 허용*/,
      },
      a11y: {
        enabled: true,
        /*role="group" aria-label="1 / 5 슬라이드" aria-live */
      },
      on: {
        slideChangeTransitionEnd() {
          const activeSlide = el.querySelector(".swiper-slide-active a");
          activeSlide?.focus(); //화살표키에도 포커스 색상 스타일 보잉게끔
        },
      },
      pagination: {
        el: el.querySelector(".swiper-pagination"),
        clickable: true,
      },
      navigation: {
        nextEl: el.querySelector(".swiper-button-next"),
        prevEl: el.querySelector(".swiper-button-prev"),
      },
    });

    // 리사이즈 시 스와이퍼 재생성
    window.addEventListener("resize", () => {
      clearTimeout(el.resizeTimer);
      el.resizeTimer = setTimeout(() => {
        swiper.destroy(true, true);
        swiper = new Swiper(el, {
          breakpoints: {
            200: {
              slidesPerView: 2,
              spaceBetween: 10,
              grid: { rows: 2 },
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          },
          pagination: {
            el: el.querySelector(".swiper-pagination"),
            clickable: true,
          },
          navigation: {
            nextEl: el.querySelector(".swiper-button-next"),
            prevEl: el.querySelector(".swiper-button-prev"),
          },
        });
      }, 200);
    });

    //슬라이드 1개 일경우 화살표버튼 숨기기
    const slideCount = el.querySelectorAll(".item-ceo-act").length;
    const controlBox = el.querySelector(".control-box");
    if (slideCount <= 3) {
      controlBox.style.display = "none";
    }

    //슬라이드 aria-label
    el.querySelectorAll(".item-ceo-act").forEach((el, i) => {
      el.setAttribute("aria-label", i + 1 + "번째 슬라이드");
    });
  });
};

const defaultSwiper02 = function () {
  document.querySelectorAll(".default-swiper02").forEach((el) => {
    new Swiper(el, {
      slidesPerView: 3,
      spaceBetween: 20,

      keyboard: {
        enabled: true,
        onlyInViewport: true,
      },
      a11y: {
        enabled: true,
      },
      on: {
        slideChangeTransitionEnd() {
          const activeSlide = el.querySelector(".swiper-slide-active a");
          activeSlide?.focus();
        },
      },

      breakpoints: {
        200: {
          //200px 이상
          slidesPerView: 1.27,
          spaceBetween: 16,
        },
        767: {
          // 767px 이상
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          // 1024px 이상

          slidesPerView: 3,
          spaceBetween: 20,
        },
      },
    });
  });
};

function subVisual() {
  gsap.registerPlugin(ScrollTrigger);

  const subVisual = document.querySelector(".wrap-visual-sub:not(.small)");
  const subVisualPin = document.querySelector(".visual-pin");

  if (!subVisual || !subVisualPin) return;

  const subVisualTL = gsap.timeline({
    scrollTrigger: {
      trigger: subVisualPin,
      start: "top top",
      end: "+=1000",
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
    },
  });
  const istablet = window.innerWidth <= 1350;
  subVisualTL.fromTo(
    subVisual,
    {
      width: () => (istablet ? "85%" : "calc(100% - 52rem)"),
      ease: "power2.out",
    },
    {
      height: "100dvh",
      width: () => (istablet ? window.innerWidth : "100%"),
      borderRadius: 0,
    }
  );
  subVisualTL.to(".visual-sub-bg .overlay", { opacity: 1 }, "<");

  subVisualTL.fromTo(
    ".visual-sub-txt",
    { top: "60%", opacity: 0 },
    { top: "50%", opacity: 1 }
  );

  window.addEventListener("resize", () => {
    ScrollTrigger.refresh();
  });
}

/* dev) 25-12-19  수정  */
function initTopButton() {
  const topBtn = document.querySelector(".btn-top");
  const skipNav = document.querySelector(".skip a");
  if (!topBtn || !lenis) return;

  lenis.on("scroll", (e) => {
    const scroll = e.animatedScroll ?? 0;

    topBtn.classList.toggle("show", scroll > 300);
  });

  topBtn.addEventListener("click", (e) => {
    e.preventDefault();
    lenis.scrollTo(0);
    skipNav.focus();
  });
}

/* dev) 25-12-19 수정 end */

/*클리어버튼 클릭시 */
const searchInput = document.getElementById("search-input");
const clearBtn = document.querySelector(".btn-clear");
// 입력 감지
if (searchInput) {
  searchInput.addEventListener("input", () => {
    clearBtn.style.display = searchInput.value ? "block" : "none";
  });
}

// clear 버튼 클릭 시 입력 초기화
if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearBtn.style.display = "none";
    searchInput.focus();
  });
}

/* 언어선택 */
document.addEventListener("DOMContentLoaded", function () {
  const langDropdowns = document.querySelectorAll(".lang-switch-drop-down");

  langDropdowns.forEach((dropdown) => {
    const langBtn = dropdown.querySelector(".btn-lang");
    const langList = dropdown.querySelector(".lang-list");
    const langItems = dropdown.querySelectorAll(".lang-item a");

    // 버튼 클릭 시 목록 토글
    langBtn.addEventListener("click", () => {
      const isOpen = langList.style.display === "block";
      langList.style.display = isOpen ? "none" : "block";
      langBtn.setAttribute("aria-expanded", !isOpen);
    });

    // 항목 클릭 시 버튼 텍스트 변경 + 링크 이동
    langItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        // 언어만 바꿀 거면 preventDefault 유지
        // 페이지 이동하려면 제거
        e.preventDefault();

        const selectedLang = item.textContent.trim();

        // 버튼 텍스트 변경
        langBtn.textContent = selectedLang;
        langList.style.display = "none";
        langBtn.setAttribute("aria-expanded", "false");

        // ★ 선택된 언어에 따라 이동
        window.location.href = item.getAttribute("href");
      });
    });

    // 외부 클릭 시 닫기
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        langList.style.display = "none";
        langBtn.setAttribute("aria-expanded", "false");
      }
    });
  });
});

/* 테이블 최초 로딩 시 스와이프 안내 아이콘 표시 */
function tblSwipeGuide(
  containerSelector = ".table-wrap.scroll, .pop-table-wrap.scroll",
  iconSelector = ".swipe-guide"
) {
  const tableWrappers = document.querySelectorAll(containerSelector);
  if (!tableWrappers.length) return;

  tableWrappers.forEach((tableWrapper) => {
    const guide = tableWrapper.querySelector(iconSelector);
    if (!guide) return;

    const hideGuide = () => {
      guide.classList.add("fade-out");
      guide.setAttribute("aria-hidden", "true");
    };

    guide.classList.remove("fade-out");
    guide.setAttribute("aria-hidden", "false");

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const timer = setTimeout(hideGuide, 2500);

            const onScroll = () => {
              hideGuide();
              clearTimeout(timer);
              tableWrapper.removeEventListener("scroll", onScroll);
            };

            tableWrapper.addEventListener("scroll", onScroll, {
              passive: true,
            });

            observer.unobserve(entry.target); // 이 테이블만 관찰 종료
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(tableWrapper);
  });
}

/* 전체메뉴 */
function allMenu() {
  const isMobile = window.innerWidth <= 1024;
  const isTablet = window.innerWidth <= 1400;
  const depth1Tits = document.querySelectorAll(".depth1-tit");
  const allMenuWrap = document.querySelector(".all-menu-wrap");
  const btnMobileMenu = document.querySelector(".btn-mobile-menu");
  const btnAllMenuClose = document.querySelector(".btn-allmenu-close");

  // 전체메뉴 열기
  if (btnMobileMenu) {
    btnMobileMenu.addEventListener("click", () => {
      allMenuWrap.classList.add("active");
      btnMobileMenu.setAttribute("aria-expanded", "true");
      btnMobileMenu.setAttribute("aria-label", "메뉴 닫기");
      document.body.style.overflow = "hidden";
    });
  }

  // 전체메뉴 닫기
  if (btnAllMenuClose) {
    btnAllMenuClose.addEventListener("click", () => {
      allMenuWrap.classList.remove("active");
      btnMobileMenu.setAttribute("aria-expanded", "false");
      btnMobileMenu.setAttribute("aria-label", "메뉴 열기");

      document.body.style.overflow = "";
    });
  }

  depth1Tits.forEach((h2) => {
    const nextEl = h2.nextElementSibling;
    let subMenus;

    if (nextEl && nextEl.classList.contains("menu-flex")) {
      subMenus = nextEl.querySelectorAll(".all-menu-depth2");
    } else {
      subMenus = [nextEl];
    }

    const existingBtn = h2.querySelector("button");
    if (isTablet) {
      if (!existingBtn) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "depth1-btn";
        btn.innerHTML = h2.textContent;
        btn.setAttribute("aria-expanded", "false");

        h2.textContent = "";
        h2.appendChild(btn);

        btn.addEventListener("click", () => {
          const isExpanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!isExpanded));

          // 다른 형제 메뉴 닫기
          depth1Tits.forEach((otherH2) => {
            const otherBtn = otherH2.querySelector("button");
            let otherSubMenus;
            const otherNext = otherH2.nextElementSibling;
            if (otherNext.classList.contains("menu-flex")) {
              otherSubMenus = otherNext.querySelectorAll(".all-menu-depth2");
            } else {
              otherSubMenus = [otherNext];
            }

            if (otherBtn && otherBtn !== btn) {
              otherBtn.setAttribute("aria-expanded", "false");
              otherSubMenus.forEach((sm) => {
                sm.classList.remove("active");
                sm.setAttribute("aria-hidden", "true");
              });
            }
          });

          // 클릭한 메뉴 토글
          subMenus.forEach((sm) => {
            if (!isExpanded) {
              sm.classList.add("active");
              sm.setAttribute("aria-hidden", "false");
            } else {
              sm.classList.remove("active");
              sm.setAttribute("aria-hidden", "true");
            }
          });
        });

        subMenus.forEach((sm) => {
          sm.classList.remove("active");
          sm.setAttribute("aria-hidden", "true");
        });
      }
    } else {
      if (existingBtn) {
        h2.textContent = existingBtn.textContent;
        existingBtn.remove();
      }

      if (subMenus && subMenus.length) {
        subMenus.forEach((sm) => {
          if (sm) {
            // sm이 null이 아닌 경우에만 실행
            sm.classList.remove("active");
            sm.setAttribute("aria-hidden", "true");
          }
        });
      }
    }
  });
  closeAllMenu();
}
function closeAllMenu() {
  const allMenuWrap = document.querySelector(".all-menu-wrap");
  const btnMobileMenu = document.querySelector(".btn-mobile-menu");

  if (!allMenuWrap) return;

  allMenuWrap.classList.remove("active");

  if (btnMobileMenu) {
    btnMobileMenu.setAttribute("aria-expanded", "false");
  }
  document.body.style.overflow = "";
}

function initCalendar() {
  document.querySelectorAll(".calendar").forEach((box) => {
    const input = box.querySelector(".inp-calender");
    const button = box.querySelector(".btn-calendar");

    if (!input || !button) return;

    const calendar = flatpickr(input, {
      dateFormat: "Y-m-d",
      locale: "ko",
      disableMobile: true,
      allowInput: true,

      // 숫자 8자리 YYYYMMDD 파싱
      parseDate: (datestr) => {
        if (/^\d{8}$/.test(datestr)) {
          const y = datestr.slice(0, 4);
          const m = datestr.slice(4, 6);
          const d = datestr.slice(6, 8);
          return new Date(Number(y), Number(m) - 1, Number(d));
        }
        return flatpickr.parseDate(datestr, "Y-m-d");
      },

      onReady(_, __, instance) {
        instance.input.removeAttribute("readonly");

        instance.input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            instance.close(); // 닫을 때 onClose 실행됨
          }
        });
      },

      onClose(_, __, instance) {
        const raw = instance.input.value.trim();

        // 8자리 입력을 yyyy-mm-dd 로 포맷팅
        if (/^\d{8}$/.test(raw)) {
          const y = raw.slice(0, 4);
          const m = raw.slice(4, 6);
          const d = raw.slice(6, 8);
          instance.input.value = `${y}-${m}-${d}`;
        }

        // multi-calendar 그룹 기준으로 포커스 이동
        const group = instance.input.closest(".multi-calendar");

        if (group) {
          const inputs = [...group.querySelectorAll(".inp-calender")];
          const idx = inputs.indexOf(instance.input);

          // 다음 input 이 존재하면 이동
          if (idx !== -1 && idx < inputs.length - 1) {
            const nextInput = inputs[idx + 1];
            setTimeout(() => nextInput.focus(), 10);
          }
        }
      },
    });

    // 캘린더 버튼 클릭
    button.addEventListener("click", () => {
      calendar.open();
    });
  });
}

document.addEventListener("DOMContentLoaded", initCalendar);
window.addEventListener("load", initCalendar);

/*전체메뉴 리사이즈시*/
window.addEventListener("resize", allMenu);

//하단 퀵메뉴 활성화
function setQuickLinkActive(selector) {
  const container = document.querySelector(selector);
  if (!container) return;

  const links = container.querySelectorAll(".quick-link");

  // 클릭 시 active 처리만
  links.forEach((link) => {
    link.addEventListener("click", function () {
      // 같은 ul 내의 다른 링크에서 active 제거
      const siblings = this.closest("ul").querySelectorAll(".quick-link");
      siblings.forEach((el) => el.classList.remove("active"));

      // 클릭한 항목에 active 추가
      this.classList.add("active");
    });
  });
}

/* 약관 자세히보기 & 닫기 버튼 */
/* DEV) 25 - 11 -26 수정*/
function initDetailToggle() {
  document.querySelectorAll(".detail").forEach(function (detail) {
    detail.addEventListener("click", function () {
      let view = this.nextElementSibling;
      if (view && view.classList.contains("detail_view")) {
        view.style.display = "block";
        this.style.display = "none";
      }
    });
  });

  document.querySelectorAll(".detail_view .colG").forEach(function (col) {
    col.addEventListener("click", function () {
      let view = this.closest(".detail_view");
      let prevDetail = view.previousElementSibling;

      view.style.display = "none";
      if (prevDetail && prevDetail.classList.contains("detail")) {
        prevDetail.style.display = "inline-block";
      }

      const offset =
        prevDetail.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({ top: offset, behavior: "smooth" });
    });
  });
}
/* DEV) 25 - 11 -26 수정 END*/
