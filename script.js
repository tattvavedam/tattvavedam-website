(() => {
  const config = window.TATTVAVEDAM_CONFIG || {};
  const whatsapp = String(config.whatsappNumber || "").replace(/\D/g, "");
  const email = String(config.email || "").trim();
  const validWhatsApp = /^\d{8,15}$/.test(whatsapp);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("navigation");
  const closeMenu = () => {
    menu?.setAttribute("aria-expanded", "false");
    navigation?.classList.remove("is-open");
  };
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  if (document.getElementById("year")) document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("enquiry-form");
  if (!form) return;
  const serviceSelect = form.elements.service;
  const query = new URLSearchParams(location.search);
  const selectedService = query.get("service");
  if ([...serviceSelect.options].some(o => o.value === selectedService)) serviceSelect.value = selectedService;
  const interest = (query.get("interest") || "").trim().slice(0, 180);
  if (interest && form.elements.interest) {
    form.elements.interest.value = interest;
    document.getElementById("interest-field").hidden = false;
  }
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => { serviceSelect.value = link.dataset.service; });
  });
  const result = document.getElementById("form-result");
  const preview = document.getElementById("enquiry-preview");
  const send = document.getElementById("send-enquiry");
  const emailSend = document.getElementById("email-enquiry");
  const deliveryNote = document.getElementById("delivery-note");
  const copyStatus = document.getElementById("copy-status");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const enquiry = [
      "Hello Tattvavedam, I would like to request a consultation.",
      "", "Name: " + String(data.get("name")).trim(),
      "Location: " + (String(data.get("city")).trim() || "Not provided"),
      "Service: " + data.get("service"),
      ...(data.get("interest") ? ["Advisory reference: " + data.get("interest")] : []),
      "Property details: " + String(data.get("message")).trim()
    ].join("\n");
    preview.value = enquiry;
    copyStatus.textContent = "";
    send.hidden = true;
    emailSend.hidden = true;
    if (validWhatsApp) {
      send.href = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(enquiry);
      send.hidden = false;
    }
    if (validEmail) {
      emailSend.href = "mailto:" + email + "?subject=" + encodeURIComponent("Tattvavedam consultation enquiry") + "&body=" + encodeURIComponent(enquiry);
      emailSend.hidden = false;
    }
    deliveryNote.textContent = validWhatsApp && validEmail ?
      "Choose WhatsApp or email, then review and send your enquiry in that app." :
      validWhatsApp ? "Review your message and send it in WhatsApp." :
      validEmail ? "Review your message and send it from your email app." :
      "Online contact is not configured. Copy this message to share with Tattvavedam directly.";
    result.hidden = false;
    preview.focus();
  });
  document.getElementById("copy-enquiry").addEventListener("click", async () => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(preview.value);
      copyStatus.textContent = "Enquiry copied.";
    } catch {
      preview.focus();
      preview.select();
      copyStatus.textContent = "Text selected. Use your device’s copy command.";
    }
  });
})();
