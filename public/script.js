(() => {
  const form = document.querySelector("#student-survey");
  const steps = [...document.querySelectorAll(".form-step")];
  const nextButton = document.querySelector("#next-button");
  const backButton = document.querySelector("#back-button");
  const submitButton = document.querySelector("#submit-button");
  const progressBar = document.querySelector("#progress-bar");
  const stepLabel = document.querySelector("#step-label");
  const stepCount = document.querySelector("#step-count");
  const successState = document.querySelector("#success-state");
  const improvement = document.querySelector("#improvement");
  const charCount = document.querySelector("#char-count");
  const labels = ["About you", "Your experience", "Final thoughts"];
  let currentStep = 0;

  function validateStep(index) {
    const step = steps[index];
    let valid = true;
    const required = [...step.querySelectorAll("[required]")];
    const radioNames = new Set();

    step.querySelectorAll(".invalid").forEach(element => element.classList.remove("invalid"));
    document.querySelector(".consent-error").classList.remove("visible");

    required.forEach(input => {
      if (input.type === "radio") {
        if (radioNames.has(input.name)) return;
        radioNames.add(input.name);
        if (!step.querySelector(`input[name="${input.name}"]:checked`)) {
          input.closest("fieldset").classList.add("invalid");
          valid = false;
        }
      } else if (input.type === "checkbox") {
        if (!input.checked) {
          document.querySelector(".consent-error").classList.add("visible");
          valid = false;
        }
      } else if (!input.value.trim()) {
        input.closest(".field").classList.add("invalid");
        valid = false;
      }
    });

    const firstInvalid = step.querySelector(".invalid, .consent-error.visible");
    if (firstInvalid) firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    return valid;
  }

  function showStep(index) {
    currentStep = index;
    steps.forEach((step, i) => step.classList.toggle("active", i === index));
    stepLabel.textContent = labels[index];
    stepCount.textContent = `Step ${index + 1} of ${steps.length}`;
    progressBar.style.width = `${((index + 1) / steps.length) * 100}%`;
    backButton.hidden = index === 0;
    nextButton.hidden = index === steps.length - 1;
    submitButton.hidden = index !== steps.length - 1;
    document.querySelector(".survey-card").scrollIntoView({ behavior: "smooth", block: "start" });
    steps[index].querySelector("h2").focus?.();
  }

  nextButton.addEventListener("click", () => {
    if (validateStep(currentStep)) showStep(currentStep + 1);
  });
  backButton.addEventListener("click", () => showStep(currentStep - 1));

  form.addEventListener("input", event => {
    const wrapper = event.target.closest(".field");
    if (wrapper) wrapper.classList.remove("invalid");
    if (event.target === improvement) charCount.textContent = improvement.value.length;
    if (event.target.id === "consent") document.querySelector(".consent-error").classList.remove("visible");
  });
  form.addEventListener("change", event => {
    const fieldset = event.target.closest("fieldset");
    if (fieldset) fieldset.classList.remove("invalid");
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!validateStep(currentStep)) return;
    const response = Object.fromEntries(new FormData(form).entries());
    response.submittedAt = new Date().toISOString();
    const stored = JSON.parse(localStorage.getItem("studentSurveyResponses") || "[]");
    stored.push(response);
    localStorage.setItem("studentSurveyResponses", JSON.stringify(stored));

    form.hidden = true;
    document.querySelector(".progress-wrap").hidden = true;
    successState.hidden = false;
    successState.focus();
  });

  document.querySelector("#new-response").addEventListener("click", () => {
    form.reset();
    charCount.textContent = "0";
    form.hidden = false;
    document.querySelector(".progress-wrap").hidden = false;
    successState.hidden = true;
    showStep(0);
  });
})();
