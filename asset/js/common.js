window.addEventListener("load", function () {
  // familySite 드롭다운
  initDropdown({
    buttonSelector: "footer .family-site .btn-family-site",
    listSelector: "#familySiteList",
    outsideSelector: ".family-site",
  });

  // language 드롭다운
  initDropdown({
    buttonSelector: ".btn-lang",
    listSelector: "#langList",
    outsideSelector: ".lang-switch-drop-down",
    swapText: true,
  });

  searchToggle(); // 검색 버튼 토글
  headerMenu(); // lnb 노출
  serviceHover(); // 메인 Service Box Hover Action
  tabMenu(); //탭메뉴
  faq();
});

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

  // 버튼 클릭
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const expanded = button.getAttribute("aria-expanded") === "true";
    expanded ? closeDropdown() : openDropdown();
  });

  items.forEach((item) => {
    item.addEventListener("click", () => {
      closeDropdown();
    });
  });

  // 옵션 텍스트 변경
  if (swapText) {
    items.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const tempText = button.textContent;
        button.textContent = item.textContent;
        item.textContent = tempText;

        closeDropdown();
      });
    });
  }

  // 외부 클릭 시 닫기
  document.addEventListener("click", (e) => {
    if (!e.target.closest(outsideSelector)) {
      closeDropdown();
    }
  });

  // 초기 상태 닫힘
  closeDropdown();
}

function searchToggle() {
  const searchBtn = document.querySelector("header .btn-search-toggle");
  const searchInput = document.querySelector("header .search-wrap .input-area");

  searchBtn.addEventListener("click", function () {
    searchInput.classList.toggle("show");

    const expanded = searchInput.classList.contains("show");
    searchBtn.setAttribute("aria-expanded", expanded);
    if (expanded) {
      inputArea.querySelector("input").focus();
    }
  });
}

function headerMenu() {
  const depth1Items = document.querySelectorAll(".nav .menu");

  depth1Items.forEach((depth1Item) => {
    const depth2List = depth1Item.querySelector(".menu-depth2");
    if (!depth2List) return;

    depth1Item.addEventListener("mouseenter", function () {
      depth2List.classList.add("active");
    });

    depth1Item.addEventListener("mouseleave", function () {
      depth2List.classList.remove("active");
    });
  });
}

function serviceHover() {
  const services = document.querySelectorAll(".box-service > div");

  services.forEach((service) => {
    const parent = service.parentElement;
    service.addEventListener("mouseenter", () => {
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
    });

    service.addEventListener("mouseleave", () => {
      parent.classList.remove("change");
      services.forEach((s) => {
        s.classList.remove("active");
        s.classList.remove("inactive-hover");
      });
    });
  });
}

//tab menu
function tabMenu(){
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // 탭 활성화 변경
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // 콘텐츠 활성화 변경
        contents.forEach(c => c.classList.remove('active'));
        const target = document.getElementById(tab.dataset.tab);
        target.classList.add('active');
      });
    });  
}


//FAQ
function faq(){
  const questions = document.querySelectorAll(".question.link");

  questions.forEach(function (question) {
    question.addEventListener("click", function () {
      const faqBox = this.closest(".faq_box"); 
      const answer = this.nextElementSibling; 

      if (faqBox.classList.contains("active")) {
        faqBox.classList.remove("active");
        answer.style.display = "none"; 
      } else {
        faqBox.classList.add("active");
        answer.style.display = "block";
      }
    });
  });
}
// 서브비쥬얼 이미지 인터렉션
