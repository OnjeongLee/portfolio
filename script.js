// script.js — 산출물 이미지 크게 보기(<dialog> + 핵심 인사이트), 이메일 복사 토스트, 푸터 수정일. 없어도 내용은 그대로 읽힌다.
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

  var el = document.getElementById("updated");
  if (el) {
    var v = el.getAttribute("datetime");
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) el.textContent = v.replace(/-/g, ".");
  }
})();
