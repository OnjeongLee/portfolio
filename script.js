// script.js — 산출물 이미지 크게 보기(<dialog>)와 푸터 수정일 표시. 없어도 화면 내용은 그대로 읽힌다.
(function () {
  var viewer = document.getElementById("viewer");
  var img = document.getElementById("viewer-img");
  var cap = document.getElementById("viewer-cap");

  if (viewer && typeof viewer.showModal === "function") {
    document.querySelectorAll(".zoom").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var thumb = btn.querySelector("img");
        img.src = btn.getAttribute("data-src");
        img.alt = thumb ? thumb.alt : "";
        cap.textContent = btn.getAttribute("data-caption") || "";
        viewer.showModal();
      });
    });
    viewer.addEventListener("click", function (e) {
      if (e.target === viewer) viewer.close();
    });
  }

  var el = document.getElementById("updated");
  if (el) {
    var v = el.getAttribute("datetime");
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) el.textContent = v.replace(/-/g, ".");
  }
})();
