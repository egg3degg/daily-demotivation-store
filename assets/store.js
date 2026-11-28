(function(){
  var S = window.STORE || {};
  var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch(e){}
  var india = /^Asia\/(Kolkata|Calcutta)$/.test(tz) || /-IN$/i.test(navigator.language || "");
  var price = india ? S.PRICE_INR : S.PRICE_USD;
  var note  = india ? S.LAUNCH_NOTE_INR : S.LAUNCH_NOTE_USD;
  var url   = india ? (S.CHECKOUT_INR || S.CHECKOUT_USD) : S.CHECKOUT_USD;
  document.querySelectorAll("[data-price]").forEach(function(el){ el.textContent = price; });
  document.querySelectorAll("[data-launch]").forEach(function(el){ el.textContent = note; });
  document.querySelectorAll("[data-code]").forEach(function(el){ el.textContent = S.LAUNCH_CODE; });
  document.querySelectorAll("[data-buy]").forEach(function(el){
    if (url) { el.href = url; }
    else {
      el.href = "#soon";
      el.addEventListener("click", function(ev){
        ev.preventDefault();
        document.querySelectorAll(".soon").forEach(function(s){ s.classList.add("show"); });
      });
    }
  });
})();
