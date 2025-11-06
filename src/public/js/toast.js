class Toast {
  constructor() {
    this.toastContainer = document.querySelector(".toast-container");
    if (!this.toastContainer) {
      this.toastContainer = document.createElement("div");
      this.toastContainer.className = "toast-container";
      document.body.appendChild(this.toastContainer);
    }
  }

  show(message, type = "info", duration = 3000) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    const icons = {
      success: "✓",
      error: "✕",
      info: "ℹ",
    };

    toast.innerHTML = `
      <span class="toast-icon">${icons[type]}</span>
      <span>${message}</span>
      <span class="toast-close">×</span>
    `;

    this.toastContainer.appendChild(toast);

    const closeBtn = toast.querySelector(".toast-close");
    closeBtn.addEventListener("click", () => {
      toast.remove();
    });

    setTimeout(() => {
      toast.style.animation = "slideOut 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  success(message, duration = 3000) {
    this.show(message, "success", duration);
  }

  error(message, duration = 3000) {
    this.show(message, "error", duration);
  }

  info(message, duration = 3000) {
    this.show(message, "info", duration);
  }
}

// Global instance
window.toast = new Toast();
