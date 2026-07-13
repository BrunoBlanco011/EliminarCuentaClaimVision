const form = document.getElementById("delete-account-form");
const submitBtn = document.getElementById("submit-btn");
const message = document.getElementById("form-message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  message.textContent = "";
  message.className = "form-message";

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      form.reset();
      message.textContent =
        "Tu solicitud fue enviada correctamente. Te contactaremos pronto.";
      message.classList.add("success");
    } else {
      const data = await response.json().catch(() => null);
      const errorText =
        data && data.errors
          ? data.errors.map((err) => err.message).join(", ")
          : "Ocurrió un error al enviar tu solicitud. Intenta de nuevo.";
      message.textContent = errorText;
      message.classList.add("error");
    }
  } catch (err) {
    message.textContent =
      "No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.";
    message.classList.add("error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Enviar solicitud";
  }
});
