(function () {
  // Register the service worker (needs HTTPS or localhost).
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (error) {
        console.warn("Service worker could not be registered.", error);
      });
    });
  }

  var standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) return;

  var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  var deferredPrompt = null;
  var holder = document.querySelector(".top-actions");
  if (!holder) return;

  var button = document.createElement("button");
  button.id = "install-app";
  button.type = "button";
  button.className = "button button-outline button-small";
  button.textContent = "⬇ Install app";
  button.style.marginRight = "10px";
  button.hidden = true;
  holder.prepend(button);

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    button.hidden = false;
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    button.hidden = true;
  });

  // iOS Safari has no install prompt, so show the button with instructions instead.
  if (isIos) button.hidden = false;

  button.addEventListener("click", function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () {
        deferredPrompt = null;
        button.hidden = true;
      });
    } else if (isIos) {
      alert('To install on iPhone or iPad: tap the Share button in Safari, then choose "Add to Home Screen".');
    }
  });
})();
