/* ============================================================
   Icon marks / 图标
   ------------------------------------------------------------
   Shared by the app (app.js) and the preview sheet
   (tools/icons-preview.html), so both always show the same shapes.

   Drawing rules — keep to these when adding a mark:
   - 24x24 grid, artwork inside a 3.5 unit padding
   - stroke-width 1.8, round caps and joins, fill:none from CSS
   - silhouette must still read at 19px: no dashes, no fine detail
   - one idea per mark
   ============================================================ */
window.MARKS_ORDER = ['sun', 'day', 'orbit', 'stamp', 'moon', 'leaf'];

window.MARKS_NAMES = {
  sun: { zh: '日出', en: 'Sunrise' },
  day: { zh: '日子', en: 'Day' },
  orbit: { zh: '轨迹', en: 'Orbit' },
  stamp: { zh: '邮戳', en: 'Postmark' },
  moon: { zh: '月', en: 'Moon' },
  leaf: { zh: '叶', en: 'Leaf' }
};

window.MARKS_SVG = {
  // a sun coming up over a line: one day elsewhere
  sun: '<path d="M4.6 17.6h14.8"/>' +
       '<path d="M7.5 17.6a4.5 4.5 0 019 0"/>' +
       '<path d="M12 5.4v2.3"/>' +
       '<path d="M6.6 8.1l1.6 1.6"/>' +
       '<path d="M17.4 8.1l-1.6 1.6"/>',

  // a single date on a page
  day: '<rect x="3.6" y="4.9" width="16.8" height="14.9" rx="3.4"/>' +
       '<path d="M3.6 9.7h16.8"/>' +
       '<circle cx="7.9" cy="7.3" r=".95" fill="currentColor" stroke="none"/>' +
       '<circle cx="11.4" cy="7.3" r=".95" fill="currentColor" stroke="none"/>',

  // something travelling around somewhere else
  orbit: '<circle cx="12" cy="12" r="3.1"/>' +
         '<ellipse cx="12" cy="12" rx="8.4" ry="4.5" transform="rotate(-30 12 12)"/>' +
         '<circle cx="18.6" cy="8.1" r="1.35" fill="currentColor" stroke="none"/>',

  // a postmark date stamp
  stamp: '<circle cx="12" cy="12" r="8.1"/>' +
         '<path d="M8.2 10.3h7.6"/>' +
         '<path d="M8.2 13.7h4.9"/>',

  // crescent, cut out of a disc (the cut follows the surface colour)
  moon: '<circle cx="11.4" cy="12" r="8.1" fill="currentColor" stroke="none"/>' +
        '<circle class="cut" cx="15.7" cy="9.3" r="7.3" stroke="none"/>',

  // a leaf with one rib
  leaf: '<path d="M19.7 4.3c0 8.3-4.8 12.8-10.7 12.8A4.6 4.6 0 014.3 12.4C4.3 6.1 9.6 4.3 19.7 4.3z"/>' +
        '<path d="M5.3 19.3c3.2-4.3 6.7-7.3 10.6-9.4"/>'
};
