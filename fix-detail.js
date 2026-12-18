(function() {
  var st = document.createElement("style");
  st.textContent = [
    "#detAddCart{background:#12B76A!important;color:#FFFFFF!important;border:none!important}",
    "#detAddCart:active{background:#0E9F5B!important}",
    "#detPrice{color:#0E9F5B!important}"
  ].join("");
  document.head.appendChild(st);

  function hideOldTools() {
    var btns = document.querySelectorAll(".yr-modal button, #detImgBox button");
    btns.forEach(function(b) {
      var t = (b.textContent || "").toLowerCase();
      if (t.indexOf("rasmiy qidiruv") !== -1 || t.indexOf("rasm havolasi") !== -1) {
        var row = b.parentElement;
        if (row && row.id !== "detImgBox" && !row.classList.contains("mc")) {
          row.style.display = "none";
        } else {
          b.style.display = "none";
        }
      }
    });
  }

  document.addEventListener("click", function() {
    setTimeout(hideOldTools, 30);
    setTimeout(hideOldTools, 200);
  }, true);

  setTimeout(hideOldTools, 300);
})();
