/* Hidayati design layer: icon family + ornaments. UI only, no logic. */
(function(){
/* ornaments (inline, decorative only) */
window.HD_STAR=(s)=>`<svg class="orn-star" viewBox="0 0 48 48" width="${s||48}" height="${s||48}" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M13 13h22v22H13z"/><path d="M24 4.500 43.500 24 24 43.500 4.500 24z"/><circle cx="24" cy="24" r="4.500"/></svg>`;
window.HD_CORNER=`<svg class="orn-corner" viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M2 62V22a20 20 0 0 1 20-20h40"/><path d="M10 62V28a18 18 0 0 1 18-18h34" opacity=".6"/><path d="M22 22l6 6-6 6-6-6z"/><circle cx="40" cy="16" r="2"/><circle cx="16" cy="40" r="2"/></svg>`;
window.HD_DIVIDER=`<svg class="orn-div" viewBox="0 0 200 16" width="200" height="16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 8h78M122 8h78"/><path d="M100 1l5 7-5 7-5-7z"/><path d="M86 8l4-3 4 3-4 3zM106 8l4-3 4 3-4 3z"/></svg>`;
})();
