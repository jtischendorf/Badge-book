// The workbook in use is downloaded after sign-in and kept on this device. Until then, a blank stand-in is shown.
{
let b = null;
try { const id = localStorage.getItem('bb-book'); if (id) b = JSON.parse(localStorage.getItem('bb-book-' + id)) } catch {}
window.BOOK = b && Array.isArray(b.badges) && b.badges.length ? b : window.BOOK_DEFAULT || {id: 'none', version: 0, title: 'No workbook yet', starts: '2999-01-01', ends: '2999-12-31', closing: '', categories: [], symbols: {}, patches: [], badges: [],
  ranks: Array.from({length: 11}, (_, i) => ({name: i ? 'Rank ' + i : 'New member', at: i * 5}))};
}
