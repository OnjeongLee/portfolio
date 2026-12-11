// script.js — 산출물 이미지 크게 보기(<dialog> + 핵심 인사이트), 이메일 복사 토스트, 히어로 KST 시계, 메뉴 활성 표시, 푸터 수정일. 없어도 내용은 그대로 읽힌다.
(function () {
  var viewer = document.getElementById("viewer");
  var img = document.getElementById("viewer-img");
  var cap = document.getElementById("viewer-cap");
  var insight = document.getElementById("viewer-insight");

  if (viewer && typeof viewer.showModal === "function") {
    document.querySelectorAll(".zoom").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var thumb = btn.querySelector("img");
        img.src = btn.getAttribute("data-src");
        img.alt = thumb ? thumb.alt : "";
        cap.textContent = btn.getAttribute("data-caption") || "";
        var text = btn.getAttribute("data-insight");
        insight.textContent = text ? "핵심 인사이트 · " + text : "";
        insight.hidden = !text;
        viewer.showModal();
      });
    });
    viewer.addEventListener("click", function (e) {
      if (e.target === viewer) viewer.close();
    });
  }

  // 이메일: 클릭하면 주소를 복사하고 토스트로 알린다. 복사가 안 되는 환경에서는 원래 mailto 로 동작.
  var toast = document.getElementById("toast");
  var timer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }
  document.querySelectorAll(".copy-email").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var email = a.getAttribute("data-email");
      if (!email || !navigator.clipboard || !window.isSecureContext) return;
      e.preventDefault();
      navigator.clipboard.writeText(email).then(function () {
        showToast("이메일 주소가 복사되었습니다 · " + email);
      }, function () {
        window.location.href = a.href;
      });
    });
  });

  // 히어로 시계: 서울 시간(KST)으로 1초마다 갱신
  var clock = document.getElementById("clock");
  if (clock) {
    var fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 1000);
  }

  // 등장 모션 하나: 화면에 들어오면 아래에서 떠오름(같은 곡선·같은 거리). 한 줄에 놓인 카드는 80ms씩 차례로.
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var groups2 = [
      ".sec-head", ".work-grid > li", ".impact > li", ".case-head", ".case .wrap > .block", ".case .wrap > .split > .block",
      ".case .wrap > .case-grid > .block", ".case .wrap > .result", ".case .wrap > .star > li", ".case .wrap > .shot",
      ".case .wrap > .gallery > *", ".case .wrap > .case-next", ".process > li", ".sub-head", ".timeline > li", ".skills > div", ".contact .wrap > *"
    ];
    var targets = [];
    groups2.forEach(function (sel) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (n) {
        var sib = n.parentElement ? Array.prototype.indexOf.call(n.parentElement.children, n) : 0;
        n.style.setProperty("--d", (sib % 4) * 80 + "ms");
        n.classList.add("rv");
        targets.push(n);
      });
    });
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (n) { rv.observe(n); });
  }

  // 터치 기기(호버 없음): 작업 카드가 화면 가운데쯤 오면 실제 화면으로 바뀜. 누르면 케이스로 이동.
  if (window.matchMedia && window.matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
    var peek = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle("peek", en.isIntersecting); });
    }, { rootMargin: "-35% 0px -35% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".work-grid > li"), function (n) { peek.observe(n); });
  }

  // 알약 메뉴: 지금 보고 있는 구역의 메뉴를 검정 알약으로 표시
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var groups = [
    { link: "#work", ids: ["work", "case-dterra", "case-mes", "case-ttogiyo", "case-bizq", "case-stagecue"] },
    { link: "#process", ids: ["process"] },
    { link: "#experience", ids: ["experience"] },
    { link: "#contact", ids: ["contact"] }
  ];
  if (links.length && "IntersectionObserver" in window) {
    var owner = {};
    groups.forEach(function (g) { g.ids.forEach(function (id) { owner[id] = g.link; }); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var target = owner[en.target.id];
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === target); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(owner).forEach(function (id) { var n = document.getElementById(id); if (n) io.observe(n); });
    var hero = document.querySelector(".hero");
    if (hero) new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) links.forEach(function (a) { a.classList.remove("is-active"); });
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }

  var el = document.getElementById("updated");
  if (el) {
    var v = el.getAttribute("datetime");
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) el.textContent = v.replace(/-/g, ".");
  }
})();
