// Small original line icons for the deal categories, drawn for this site (no brand art).
// Each icon is a 24x24 stroke drawing; colour comes from CSS (currentColor).

const PATHS = {
  earbuds:
    '<path d="M7 3v8a3 3 0 0 0 6 0V7"/><path d="M13 8h4a3 3 0 0 1 0 6h-2"/><path d="M7 14v3a4 4 0 0 0 8 0v-1"/>',
  headphones:
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/>',
  tv: '<rect x="2" y="5" width="20" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  laptop:
    '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  vacuum:
    '<path d="M3 8h11l3 4v5a1 1 0 0 1-1 1h-2"/><circle cx="7" cy="18" r="1.8"/><circle cx="14" cy="18" r="1.8"/><path d="M14 8h4l3 3"/>',
  console:
    '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M8 10.5v3M6.5 12h3"/><circle cx="16" cy="11" r="1"/><circle cx="18" cy="13" r="1"/>',
  watch:
    '<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M9 7V3.5h6V7M9 17v3.5h6V17"/><path d="M12 10.5v2l1.5 1"/>',
  ereader:
    '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  stick:
    '<rect x="3" y="9" width="12" height="6" rx="3"/><path d="M15 12h4a2 2 0 0 1 0 4h-1"/><circle cx="6.5" cy="12" r="1"/>',
  doorbell:
    '<rect x="8" y="3" width="8" height="18" rx="4"/><circle cx="12" cy="11" r="2.5"/><path d="M12 16v2"/>',
  bricks:
    '<path d="M4 9h8v6H4zM12 9h8v6h-8zM8 15h8v6H8z"/><path d="M7 9V6.5h2V9M15 9V6.5h2V9M11 15v-2.5h2V15"/>',
};

export function icon(name) {
  const inner = PATHS[name] ?? PATHS.tv;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}
