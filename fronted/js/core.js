// Utility function to query selector
const qs = (id) => document.getElementById(id);
const qsa = (selector) => document.querySelectorAll(selector);

function escapeHtml(text = "") {
  return text.replace(/[&<>\"']/g, m =>
    ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m])
  );
}

export { qs, qsa, escapeHtml };