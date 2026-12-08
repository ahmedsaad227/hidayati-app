/* ============================================================
   هدايتي — مكتبة الأيقونات المركزية
   Central icon library: custom Islamic line icons.
   Rules: one viewBox (0 0 24 24), one stroke width (1.7),
   round caps and joins, no fills except the gold accent group
   (class "ia"), no emoji, no stock sets.
   Usage: HD_ICON('quran')            default
          HD_ICON('quran',{variant:'active'})
          HD_ICON('quran',{cls:'big',size:32})
   ============================================================ */
(function(){
  const P = {
    /* ---- navigation ---- */
    home:'<path d="M3.6 20V10.9a8.4 8.4 0 0 1 16.8 0V20"/><path d="M2.6 20h18.8"/><path class="ia" d="M9.2 20v-6.3a2.8 2.8 0 0 1 5.6 0V20"/>',
    quran:'<path d="M12 7.4C9.7 5.8 6.5 5.3 3.7 5.9v12.5c2.8-.6 6 .1 8.3 1.7 2.3-1.6 5.5-2.3 8.3-1.7V5.9C17.5 5.3 14.3 5.8 12 7.4z"/><path d="M12 7.4v12.7"/><path class="ia" d="M12 2.9l.9 1.7 1.9.3-1.4 1.4.3 1.9-1.7-1-1.7 1 .3-1.9-1.4-1.4 1.9-.3z"/>',
    prayer:'<circle cx="11.6" cy="12.6" r="7.4"/><path d="M11.6 8.7v4.2l2.8 1.7"/><path class="ia" d="M19.4 3.4a2.7 2.7 0 1 0 2 4.4 3.3 3.3 0 0 1-2-4.4z"/>',
    adhkar:'<path d="M4.2 6.6A2.6 2.6 0 0 1 6.8 4h10.4a2.6 2.6 0 0 1 2.6 2.6v6.9a2.6 2.6 0 0 1-2.6 2.6H10l-4.3 3.4v-3.4a2.6 2.6 0 0 1-1.5-2.6z"/><path class="ia" d="M12 7.4l.9 1.8 2 .2-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.2z"/>',
    qibla:'<circle cx="12" cy="12" r="8.3"/><path class="ia" d="M12 6.2l2.3 6.2-2.3 5.4-2.3-5.4z"/><path d="M12 1.9v1.4M12 20.7v1.4M1.9 12h1.4M20.7 12h1.4"/>',
    tasbih:'<circle cx="12" cy="4.9" r="1.5"/><circle cx="17" cy="7" r="1.5"/><circle cx="19.1" cy="12" r="1.5"/><circle cx="17" cy="17" r="1.5"/><circle cx="12" cy="19.1" r="1.5"/><circle cx="7" cy="17" r="1.5"/><circle cx="4.9" cy="12" r="1.5"/><circle cx="7" cy="7" r="1.5"/><path class="ia" d="M12 6.6v3"/>',
    calendar:'<rect x="3.6" y="5.4" width="16.8" height="15" rx="2.4"/><path d="M3.6 10h16.8M8.2 3.4v3.4M15.8 3.4v3.4"/><path class="ia" d="M12 12.4l.8 1.6 1.8.2-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.2z"/>',
    hajj:'<path d="M6.2 6.4 12 3.9l5.8 2.5v11.2L12 20.1l-5.8-2.5z"/><path d="M6.2 6.4 12 8.9l5.8-2.5M12 8.9v11.2"/><path class="ia" d="M10.2 12.4h3.6v4.2h-3.6z"/>',
    dua:'<path d="M8.4 20.2C6.7 18.6 5.6 16.5 5.6 14.1V9.3a1.4 1.4 0 0 1 2.8 0v3.2"/><path d="M15.6 20.2c1.7-1.6 2.8-3.7 2.8-6.1V9.3a1.4 1.4 0 0 0-2.8 0v3.2"/><path d="M8.4 20.2h7.2"/><path class="ia" d="M12 3.4v3.4M10.4 5.2 12 3.4l1.6 1.8"/>',
    ruqyah:'<path d="M12 3.3l6.9 2.4v5.9c0 3.9-2.9 6.9-6.9 8.4-4-1.5-6.9-4.5-6.9-8.4V5.7z"/><path class="ia" d="M12 8.2l1 2 2.1.2-1.6 1.4.5 2.1-2-1.1-2 1.1.5-2.1-1.6-1.4 2.1-.2z"/>',
    khatmah:'<path d="M6.4 4.2h11.2v15.6H6.4z"/><path d="M6.4 4.2A2.1 2.1 0 0 0 4.3 6.3v13.5h13.3"/><path class="ia" d="M13.9 4.2v6.1l-1.9-1.5-1.9 1.5V4.2"/>',
    names:'<path d="M12 3.1l1.6 3.2 3.5-.6-.6 3.5L20 12l-3.5 2.8.6 3.5-3.5-.6L12 20.9l-1.6-3.2-3.5.6.6-3.5L4 12l3.5-2.8-.6-3.5 3.5.6z"/><circle class="ia" cx="12" cy="12" r="1.6"/>',
    hadith:'<path d="M7.2 4.3h10.4a2.1 2.1 0 0 1 2.1 2.1v11.3a2.1 2.1 0 0 1-2.1 2.1H8.1a2.1 2.1 0 0 1-2.1-2.1V6.4"/><path d="M9.6 8.4h7.2M9.6 11.8h7.2M9.6 15.2h4.6"/><path class="ia" d="M6 4.3a2.1 2.1 0 0 0 0 4.2"/>',
    library:'<path d="M4.4 19.6V9.2l3.6-1.8v12.2"/><path d="M8 19.6V7.4l3.6-1.8v14"/><path d="M11.6 19.6V9.2l3.6-1.8v12.2"/><path class="ia" d="M3.2 19.6h17.6"/>',
    /* ---- chrome ---- */
    settings:'<circle cx="12" cy="12" r="2.9"/><path d="M12 3.4l1.5 2.2 2.6-.5.3 2.6 2.2 1.4-1.2 2.4 1.2 2.4-2.2 1.4-.3 2.6-2.6-.5L12 20.6l-1.5-2.2-2.6.5-.3-2.6-2.2-1.4 1.2-2.4-1.2-2.4 2.2-1.4.3-2.6 2.6.5z"/><path class="ia" d="M12 9.1a2.9 2.9 0 0 1 0 5.8"/>',
    back:'<path d="M14.4 5.4 7.8 12l6.6 6.6"/><path class="ia" d="M19.2 12h-6.4"/>',
    search:'<circle cx="10.9" cy="10.9" r="6.4"/><path d="M15.6 15.6 20 20"/><path class="ia" d="M10.9 7.7a3.2 3.2 0 0 0 0 6.4"/>',
    bell:'<path d="M6.4 16.4V11a5.6 5.6 0 0 1 11.2 0v5.4l1.6 2.2H4.8z"/><path d="M9.9 18.6a2.1 2.1 0 0 0 4.2 0"/><path class="ia" d="M12 3.3v1.6"/>',
    mosque:'<path d="M12 3.2c2.6 2.1 4 4.3 4 6.6H8c0-2.3 1.4-4.5 4-6.6z"/><path d="M8 9.8v10.1h8V9.8"/><path d="M4.4 19.9v-7.4M19.6 19.9v-7.4"/><path class="ia" d="M10.8 19.9v-3.8a1.2 1.2 0 0 1 2.4 0v3.8"/>',
    sun:'<circle class="ia" cx="12" cy="12" r="3.8"/><path d="M12 3.1v2.2M12 18.7v2.2M3.1 12h2.2M18.7 12h2.2M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>',
    sunrise:'<path d="M2.9 19.2h18.2"/><path d="M7.4 19.2a4.6 4.6 0 0 1 9.2 0"/><path d="M12 4.1v6.6M9.1 7l2.9-2.9L14.9 7"/><path class="ia" d="M3.9 14.6 5.9 13M20.1 14.6 18.1 13"/>',
    sunset:'<path d="M2.9 19.2h18.2"/><path d="M7.4 19.2a4.6 4.6 0 0 1 9.2 0"/><path d="M12 10.7V4.1M9.1 7.8l2.9 2.9 2.9-2.9"/><path class="ia" d="M3.9 14.6 5.9 13M20.1 14.6 18.1 13"/>',
    moon:'<path d="M19.8 14.3A8.1 8.1 0 1 1 9.7 4.2 6.6 6.6 0 0 0 19.8 14.3z"/><path class="ia" d="M17.6 4.2l.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2z"/>',
    pin:'<path d="M12 20.8c4-4.2 6-7.4 6-9.9a6 6 0 1 0-12 0c0 2.5 2 5.7 6 9.9z"/><circle class="ia" cx="12" cy="10.6" r="2.2"/>',
    clock:'<circle cx="12" cy="12.2" r="8"/><path d="M12 7.7v4.7l3.2 1.9"/><path class="ia" d="M12 3.4v1.2"/>',
    close:'<path d="M6.6 6.6l10.8 10.8M17.4 6.6 6.6 17.4"/>',
    menu:'<path d="M3.8 7.4h16.4M3.8 12h11.4M3.8 16.6h16.4"/>',
    /* ---- actions ---- */
    note:'<path d="M5.6 4.4h8.8L19 9v10.6H5.6z"/><path d="M14.4 4.4V9H19"/><path class="ia" d="M8.4 12.9h6.4M8.4 16.2h4.2"/>',
    share:'<path d="M12 15.4V4.6M8.6 8 12 4.6 15.4 8"/><path d="M5.2 13.4v5.9h13.6v-5.9"/><path class="ia" d="M12 4.6v3.2"/>',
    copy:'<rect x="9" y="9" width="10.8" height="10.8" rx="2.4"/><path d="M15.2 6.6V6a1.6 1.6 0 0 0-1.6-1.6H6a1.6 1.6 0 0 0-1.6 1.6v7.6A1.6 1.6 0 0 0 6 15.2h.6"/><path class="ia" d="M12.6 12h3.6M12.6 15.4h2.4"/>',
    bookmark:'<path d="M6.4 4.4h11.2v15.6L12 16l-5.6 4z"/><path class="ia" d="M12 8.2v3.8M10.1 10.1h3.8"/>',
    play:'<path class="ia" d="M8.6 5.4 18 12l-9.4 6.6z"/>'
  };

  window.HD_P = P;
  window.HD_ICON = function(name, opts){
    const o = typeof opts === 'string' ? {cls:opts} : (opts || {});
    const body = P[name] || '';
    const cls = ['i', o.cls || '', o.variant === 'active' ? 'on' : '', o.rtl ? 'rtl' : ''].filter(Boolean).join(' ');
    const size = o.size || 24;
    return '<svg class="' + cls + '" viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  };
  window.HD_ICON_NAMES = Object.keys(P);
})();
