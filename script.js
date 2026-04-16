// Update current time in milliseconds
function updateTime() {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  if (timeElement) {
    timeElement.textContent = Date.now();
  }
}

// Ensure DOM is ready before running scripts
function initializeApp() {
  // Initial time update - set current epoch time in milliseconds
  updateTime();

  // Update time every 500ms for real-time display
  setInterval(updateTime, 500);

  // Improve keyboard navigation visibility
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      document.body.classList.add("keyboard-nav");
    }
  });

  document.addEventListener("mousedown", () => {
    document.body.classList.remove("keyboard-nav");
  });

  // Social links logging for demonstration
  document
    .querySelectorAll('[data-testid^="test-user-social-"]')
    .forEach((link) => {
      link.addEventListener("click", (e) => {
        console.log(`Clicked on: ${link.getAttribute("title")}`);
      });
    });

  // Announce time updates to screen readers
  const timeDisplay = document.querySelector(".time-display");
  if (timeDisplay) {
    timeDisplay.setAttribute("aria-live", "polite");
    timeDisplay.setAttribute("aria-atomic", "true");
  }
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

// Improve keyboard navigation visibility
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-nav");
  }
});

document.addEventListener("mousedown", () => {
  document.body.classList.remove("keyboard-nav");
});

// Social links logging for demonstration
document
  .querySelectorAll('[data-testid^="test-user-social-"]')
  .forEach((link) => {
    link.addEventListener("click", (e) => {
      console.log(`Clicked on: ${link.getAttribute("title")}`);
    });
  });

// Announce time updates to screen readers
const timeDisplay = document.querySelector(".time-display");
if (timeDisplay) {
  timeDisplay.setAttribute("aria-live", "polite");
  timeDisplay.setAttribute("aria-atomic", "true");
}
