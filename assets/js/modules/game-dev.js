/* Game-dev portfolio only. Two independent, non-essential behaviors:
   - an exclusive accordion over the case-study rows (one open at a time,
     the first one on load);
     videos with data-src only download once their row is first opened,
     and pause while their row is closed
   - a decorative contact-form "submit" (no backend — the real contact paths
     are the mailto/GitHub links beside it; this just mirrors the source
     design's own no-op form). */

const rows = document.querySelectorAll("[data-case-toggle]");

const setVideosPlaying = (detail, playing) => {
  detail.querySelectorAll("video").forEach((video) => {
    if (!playing) return video.pause();
    if (video.dataset.src) {
      video.src = video.dataset.src;
      delete video.dataset.src;
    }
    video.play().catch(() => {});
  });
};

const setOpen = (row, open) => {
  const detail = document.querySelector(`[data-case-detail="${row.dataset.caseToggle}"]`);
  const sign = row.querySelector("[data-case-sign]");
  if (!detail || !sign) return;
  detail.classList.toggle("is-open", open);
  row.setAttribute("aria-expanded", String(open));
  sign.textContent = open ? "−" : "+";
  setVideosPlaying(detail, open);
};

// Always start with the first case open, whatever the markup says.
rows.forEach((row, i) => setOpen(row, i === 0));

rows.forEach((row) => {
  row.addEventListener("click", () => {
    const opening = row.getAttribute("aria-expanded") !== "true";
    rows.forEach((other) => setOpen(other, opening && other === row));
  });
});

const form = document.querySelector("[data-gamedev-form]");
if (form) {
  const button = form.querySelector("button[type='submit']");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (button) button.textContent = "sent — talk soon";
  });
}
