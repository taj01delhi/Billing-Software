// app.js

// Define the logical pages / order
// Each page also has its own hero image.
const PAGES = [
  {
    id: "introduction",
    label: "Introduction",
    heroKicker: "Invoicing",
    heroTitle: "Guide",
    image: "invoice guide.png", // main hero image
    imageAlt: "Invoicing Guide hero"
  },
  {
    id: "invoicing-basics",
    label: "Invoicing Basics",
    heroKicker: "Invoicing",
    heroTitle: "Basics",
    image: "creating invoice.png", // TODO: replace with your own path
    imageAlt: "Invoicing Basics hero"
  },
  {
    id: "how-to-make-invoices",
    label: "How To Make Invoices",
    heroKicker: "Creating",
    heroTitle: "Invoices",
    image: "sending invoices.png", // TODO: replace with your own path
    imageAlt: "How To Make Invoices hero"
  },
  {
    id: "past-due-reminders",
    label: "Past Due Reminders",
    heroKicker: "Invoicing",
    heroTitle: "Guide",
    image: "getting paid.png", // TODO: replace with your own path
    imageAlt: "Past Due Reminders hero"
  },
  {
    id: "accounting-basics",
    label: "Accounting Basics",
    heroKicker: "Accounting",
    heroTitle: "Basics",
    image: "best practices.png", // TODO: replace with your own path
    imageAlt: "Accounting Basics hero"
  }
];

const heroKickerEl = document.getElementById("heroKicker");
const heroTitleEl = document.getElementById("heroTitle");
// use the full-width hero image on the guide page
const heroImageEl = document.querySelector(".guide-hero-image");
const currentSectionLabelEl = document.getElementById("currentSectionLabel");
const tocButton = document.getElementById("tocButton");
const tocMenu = document.getElementById("tocMenu");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const sections = Array.from(document.querySelectorAll(".page-section"));

/* ----- Build TOC ----- */
PAGES.forEach(page => {
  const a = document.createElement("a");
  a.href = `?page=${page.id}`;
  a.textContent = page.label;
  a.className = "toc-item";
  a.dataset.pageId = page.id;
  tocMenu.appendChild(a);
});

/* ----- Helpers ----- */
function getPageFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("page") || "introduction";
}

function showPage(pageId, pushState = true) {
  const idx = PAGES.findIndex(p => p.id === pageId);
  const page = idx === -1 ? PAGES[0] : PAGES[idx];

  // Update URL (so user can copy/share it)
  if (pushState) {
    const url = new URL(window.location.href);
    url.searchParams.set("page", page.id);
    window.history.pushState({ page: page.id }, "", url);
  }

  // Show / hide sections
  sections.forEach(sec => {
    sec.hidden = sec.dataset.pageId !== page.id;
  });

  // Update hero + "you are here" label (if present)
  if (heroKickerEl) {
    heroKickerEl.textContent = page.heroKicker;
  }
  if (heroTitleEl) {
    heroTitleEl.textContent = page.heroTitle;
  }
  if (currentSectionLabelEl) {
    currentSectionLabelEl.textContent = page.label;
  }

  // Update hero image according to current page (optional)
  if (heroImageEl && page.image) {
    heroImageEl.src = page.image;
    heroImageEl.alt = page.imageAlt || page.label;
  }

  // Highlight active item in TOC
  document
    .querySelectorAll(".toc-item")
    .forEach(item => item.classList.toggle("active", item.dataset.pageId === page.id));

  // Update bottom prev/next
  const prev = PAGES[idx - 1];
  const next = PAGES[idx + 1];

  if (prev) {
    prevButton.disabled = false;
    prevButton.textContent = prev.label;
    prevButton.dataset.target = prev.id;
  } else {
    prevButton.disabled = true;
    prevButton.textContent = " ";
    prevButton.dataset.target = "";
  }

  if (next) {
    nextButton.disabled = false;
    nextButton.textContent = next.label;
    nextButton.dataset.target = next.id;
  } else {
    nextButton.disabled = true;
    nextButton.textContent = " ";
    nextButton.dataset.target = "";
  }
}

/* ----- Events ----- */

// Open/close TOC dropdown
tocButton.addEventListener("click", () => {
  tocMenu.classList.toggle("open");
});

// Close TOC when clicking outside
document.addEventListener("click", e => {
  if (!tocMenu.contains(e.target) && e.target !== tocButton) {
    tocMenu.classList.remove("open");
  }
});

// TOC item click
tocMenu.addEventListener("click", e => {
  const item = e.target.closest(".toc-item");
  if (!item) return;
  e.preventDefault();
  const target = item.dataset.pageId;
  showPage(target);
  tocMenu.classList.remove("open");
});

// Bottom previous / next
prevButton.addEventListener("click", () => {
  const target = prevButton.dataset.target;
  if (target) showPage(target);
});

nextButton.addEventListener("click", () => {
  const target = nextButton.dataset.target;
  if (target) showPage(target);
});

// Handle back/forward browser buttons
window.addEventListener("popstate", event => {
  const page = (event.state && event.state.page) || getPageFromUrl();
  showPage(page, false);
});

// Initial render
showPage(getPageFromUrl(), false);