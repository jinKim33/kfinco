(function () {
  let footer = "";

  footer += `       <footer class="footer">
      <div class="footer-wrap">
        <div class="corp-area">
          <div class="top-area">
            <span class="logo"><a href="https://www.kfinco.co.kr/" class="link-home"><span class="blind">kfinco 전문건설공제조합</span></a></span>
            <div class="wrap-corp-info">
              <div class="info">
                <address class="corp-address">
                  서울시 동작구 보라매로5길 15 (신대방동, 전문건설회관)
                </address>
                <span class="tel">
                  대표전화
                  <a href="tel:0232842000">02-3284-2000</a>
                </span>
              </div>
              <span class="copy">
                Copyright 2025 KFINCO. All rights reserved.
              </span>
            </div>
          </div>
          <div class="bottom-area">
            <div class="family-site">
              <button
                class="btn-family-site"
                aria-expanded="false"
                aria-controls="familySiteList">
                관련 사이트
              </button>
              <ul id="familySiteList" role="listbox" class="family-site-list">
                <li role="option" class="family-site-item">
                  <a
                    href="https://www.ricon.re.kr"
                    class="link-family-site"
                    target="_blank" title="새창 열림"
                    >대한건설정책연구원</a
                  >
                </li>
                <li role="option" class="family-site-item">
                  <a
                    href="https://www.molit.go.kr"
                    class="link-family-site"
                    target="_blank"
                     title="새창 열림"
                    >국토교통부</a
                  >
                </li>
                <li role="option" class="family-site-item">
                  <a
                    href="https://www.koscacc.kr"
                    class="link-family-site"
                    target="_blank"
                     title="새창 열림"
                    >코스카컨트리클럽</a
                  >
                </li>
                <li role="option" class="family-site-item">
                  <a
                    href="https://www.kiscon.net"
                    class="link-family-site"
                    target="_blank"
                     title="새창 열림"
                    >KISCON</a
                  >
                </li>
                <li role="option" class="family-site-item">
                  <a
                    href="https://www.kfinco.sc.kr"
                    class="link-family-site"
                    target="_blank"
                     title="새창 열림"
                    >전문건설공제조합 기술교육원</a
                  >
                </li>
                <li role="option" class="family-site-item">
                  <a
                    href="https://www.safekorea.go.kr"
                    class="link-family-site"
                    target="_blank"
                     title="새창 열림"
                    >재난안전정보시스템</a
                  >
                </li>
              </ul>
            </div>
            <div class="group-mark">
              <span class="mark wa"
                ><img
                  src="../asset/images/common/@img_web_access.png"
                  alt="과학기술정보토인부 웹접근성"
              /></span>
              <span class="mark isms"
                ><img
                  src="../asset/images/common/@img_isms.png"
                  alt="정보보호 관리체계인증 ISMS"
              /></span>
              <span class="mark fitch"
                ><img
                  src="../asset/images/common/@img_fitch.png"
                  alt="FitchRatings A+ stable"
              /></span>
              <span class="mark snpGlobal"
                ><img
                  src="../asset/images/common/@img_snpGlobal.png"
                  alt="S&P  Global A+ stable"
              /></span>
            </div>
          </div>
          <div class="btn-area go-pc">
            <a
              href="javascript:void(0);"
              download=""
              class="btn-line white medium">
              PC버전
            </a>
          </div>
        </div>

        <div class="footer-link-area">
          <ul class="list-footer-link">
            <li class="item-footer-link">
              <a href="javascript:void(0);" class="link-footer">
                <em class="accent">개인정보처리방침</em>
              </a>
            </li>
            <li class="item-footer-link">
              <a href="javascript:void(0);" class="link-footer">
                신용정보활용체제
              </a>
            </li>
            <li class="item-footer-link">
              <a href="javascript:void(0);" class="link-footer">
                영상정보처리기기운영 관리방침
              </a>
            </li>
            <li class="item-footer-link">
              <a href="javascript:void(0);" class="link-footer"> 클린센터 </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
    <!-- Quick menu -->
    <nav class="quick-menu" aria-label="퀵 메뉴">
      <ul class="quick-list">
        <li>
          <a href="javascript:void(0);" class="quick-link">인터넷 창구</a>
          <ul class="list-user">
            <li class="item-user union">
              <a href="javascript:void(0);" class="quick-link">조합원용</a>
            </li>
            <li class="item-user operator">
              <a href="javascript:void(0);" class="quick-link">기계업자용</a>
            </li>
          </ul>
        </li>
        
        <li>
          <a href="../html/main.html#extra-services" class="quick-link pc">부가서비스</a>
          <a href="/corp/directions" class="quick-link mobile">지점찾기</a>
        </li>
        <li>
          <a href="../html/KP_5-5-2T-0.html"  class="quick-link">통합자료실</a>
        </li>
        <li>
          <a href="../html/KP_5-6-0-0.html" class="quick-link pc"
            >발급사실/<br />진행현황</a
          >
          <a href="../html/KP_5-6-0-0.html" class="quick-link mobile"
            >발급<br />진행현황</a
          >
        </li>
         <li class="quick-hide">
          <a href="javascript:void(0);" class="quick-link">원격지원</a>
        </li>
      </ul>
    </nav>
    <!-- // Quick menu -->
    <!-- top 메뉴 -->
    <button href="#header" class="btn-top"><span class="blind">상단으로 이동</span></button>
    <!-- // top 메뉴 -->
    <!-- 팝업 시작 -->
`;
  // document.write(footer);

  document.addEventListener("DOMContentLoaded", () => {
    document.body.insertAdjacentHTML("beforeend", footer);
  });
})();
