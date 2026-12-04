(function () {
  "use strict";

  // FAQ: show first 4 questions, toggle the rest
  var faqToggle = document.getElementById("faq-toggle");
  var faqLabel = document.getElementById("faq-toggle-label");
  var faqIcon = document.getElementById("faq-toggle-icon");
  var extraFaqs = document.querySelectorAll("details[data-extra]");

  if (faqToggle) {
    var expanded = false;
    faqToggle.addEventListener("click", function () {
      expanded = !expanded;
      extraFaqs.forEach(function (item) {
        item.hidden = !expanded;
        if (!expanded) item.open = false;
      });
      faqLabel.textContent = expanded ? "Show fewer questions" : "See all questions";
      faqIcon.textContent = expanded ? "−" : "+";
      faqToggle.setAttribute("aria-expanded", String(expanded));
    });
  }

  // Booking form: show the success message on submit, back button restores the form
  var form = document.getElementById("booking-form");
  var success = document.getElementById("success-message");
  var back = document.getElementById("back-to-form");

  if (form && success) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      // TODO: send the form data to your backend / form service here.
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    if (back) {
      back.addEventListener("click", function () {
        success.hidden = true;
        form.hidden = false;
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }
})();
