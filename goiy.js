(() => {
const box = document.getElementById('errors');
function goiY(msg) {
  const n = +(msg.match(/(?:line|Dòng) (\d+)/) || [])[1];
  const d = n ? (document.getElementById('code').value.split('\n')[n - 1] || '') : '';
  const t = d.trim();
  if (/Chạy quá/.test(msg)) return 'Vòng lặp có thể không dừng. Kiểm tra biến trong điều kiện while có thay đổi không.';
  if (/SyntaxError|ParseError|Indent|TokenError/.test(msg)) {
    if (/^(if|elif|else|for|while|def)\b/.test(t) && !t.endsWith(':')) return `Dòng ${n} thiếu dấu hai chấm (:) ở cuối.`;
    if (/^(if|elif|while)\b[^=<>!]*[^=<>!]=[^=]/.test(t)) return 'So sánh bằng phải dùng ==, còn = là phép gán.';
    if (t.split('(').length !== t.split(')').length) return 'Số dấu mở ngoặc và đóng ngoặc chưa bằng nhau.';
    if ((t.match(/"/g) || []).length % 2) return 'Thiếu một dấu nháy " để đóng xâu.';
    return 'Xem lại cách viết và thụt lề ở dòng này và dòng ngay trên nó.';
  }
  const ten = (msg.match(/name '(\w+)' is not defined/) || [])[1];
  if (ten) return `Chưa có "${ten}". Kiểm tra chính tả, chữ hoa chữ thường, và đã gán giá trị trước khi dùng chưa.`;
  if (/concatenate|unsupported operand|TypeError.*'str'.*'int'/.test(msg)) return 'Đang tính giữa xâu và số. Dữ liệu từ input() là xâu, hãy dùng int() hoặc float().';
  if (/ZeroDivision/.test(msg)) return 'Không chia được cho 0. Kiểm tra số chia trước khi chia.';
  if (/IndexError/.test(msg)) return 'Chỉ số vượt quá danh sách. Chỉ số chạy từ 0 đến len - 1.';
  if (/ValueError/.test(msg)) return 'Dữ liệu không đúng kiểu, ví dụ int() nhận chữ hoặc số thập phân.';
  return '';
}
const watch = new MutationObserver(() => {
  if (!box.classList.contains('err') || box.querySelector('.hint')) return;
  const h = goiY(box.textContent);
  if (!h) return;
  const s = document.createElement('span'); s.className = 'hint'; s.textContent = '💡 ' + h; box.append(s);
});
watch.observe(box, { childList: true, attributes: true });
})();
