/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (Object.prototype.toString.call(now) !== '[object Date]' || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  // Ngày của now theo giờ máy, dạng YYYY-MM-DD, để so sánh chuỗi với due.
  const y = String(now.getFullYear()).padStart(4, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = `${y}-${m}-${d}`;

  const result = {};
  for (const t of Array.isArray(tasks) ? tasks : []) {
    if (!t || typeof t !== 'object') continue;
    if (t.done === true) continue;
    if (typeof t.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.due.trim())) continue;
    if (!(t.due.trim() < today)) continue;
    const name = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const key = name === '' ? 'Chưa giao' : name;
    result[key] = (result[key] || 0) + 1;
  }
  return result;
}
module.exports = { countOverdueByAssignee };
