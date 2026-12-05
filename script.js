// script.js — 푸터 "마지막 수정일"을 <time datetime> 값에서 YYYY.MM.DD 로 표시한다. 없어도 화면은 그대로다.
(function () {
  var el = document.getElementById("updated");
  if (!el) {
    return;
  }
  var value = el.getAttribute("datetime");
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    el.textContent = value.replace(/-/g, ".");
  }
})();
