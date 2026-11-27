(() => {
  const dialog = document.getElementById("info-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");
  const closeBtn = dialog?.querySelector(".dialog-close");

  const copy = {
    privacy: {
      title: "Privacy",
      body: "This portfolio does not run tracking scripts or collect personal data. If you schedule an introductory call via Calendly, your details are used solely to respond to your inquiry.",
    },
    accessibility: {
      title: "Accessibility",
      body: "Designed and built with semantic HTML, keyboard navigation, visible focus states, and legible contrast across desktop, tablet, and mobile viewports.",
    },
  };

  document.querySelectorAll("[data-modal-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const key = trigger.getAttribute("data-modal-trigger");
      const content = copy[key];
      if (!dialog || !content) return;
      dialogTitle.textContent = content.title;
      dialogBody.textContent = content.body;
      dialog.showModal();
    });
  });

  closeBtn?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
