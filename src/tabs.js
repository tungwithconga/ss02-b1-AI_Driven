/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const list = Array.isArray(tasks) ? tasks : [];
  const done = list.filter(t => Boolean(t) && t.done === true).length;
  let key = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  if (key !== 'active' && key !== 'done') key = 'all';
  const tabs = [
    ['all', `Tất cả (${list.length})`],
    ['active', `Đang làm (${list.length - done})`],
    ['done', `Đã xong (${done})`],
  ];
  return tabs.map(([k, label]) => (k === key ? `[${label}]` : label)).join(' · ');
}
module.exports = { renderTabs };
