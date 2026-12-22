(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var form = document.getElementById("demo-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var button = form.querySelector("button[type=submit]");

  function show(message, ok) {
    status.textContent = message;
    status.className = "form-status " + (ok ? "ok" : "err");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      show("Please complete the required fields.", false);
      return;
    }

    var endpoint = (window.NEXGENORG_CONFIG || {}).formEndpoint;
    if (!endpoint) {
      show("Our request form isn't open just yet. Please try again shortly.", false);
      return;
    }

    var data = new URLSearchParams(new FormData(form));
    data.set("consent", form.consent.checked ? "yes" : "no");
    data.set("page", location.href);

    button.disabled = true;
    show("Sending…", true);

    // Apps Script web apps don't send CORS headers, so the response can't be read.
    // "no-cors" still delivers the request; a network failure is caught below.
    fetch(endpoint, { method: "POST", mode: "no-cors", body: data })
      .then(function () {
        form.reset();
        show("Thank you. We've received your request and will be in touch soon.", true);
      })
      .catch(function () {
        show("Sorry, something went wrong. Please try again in a moment.", false);
      })
      .finally(function () {
        button.disabled = false;
      });
  });
})();
