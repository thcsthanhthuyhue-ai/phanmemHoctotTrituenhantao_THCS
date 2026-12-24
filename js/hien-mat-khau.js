/* HIỆN / ẨN MẬT KHẨU – tự gắn nút 👁 vào mọi ô mật khẩu của phần mềm (kể cả ô thêm về sau).
   Mặc định luôn che; mỗi lần mở lại hộp thoại thì ô trở về chế độ che. */
(function () {
  const CHU = { vi: ['Xem', 'Che', 'Xem mật khẩu', 'Che mật khẩu'], en: ['Show', 'Hide', 'Show password', 'Hide password'], fr: ['Voir', 'Cacher', 'Voir le mot de passe', 'Cacher le mot de passe'] };
  const chu = () => { const s = document.getElementById('hdLang'); return CHU[s && s.value] || CHU.vi; };
  function gan(o) {
    if (o.dataset.mk) return; o.dataset.mk = '1';
    const dangNhap = document.activeElement === o;
    const h = document.createElement('span'); h.className = 'mkhop'; o.parentNode.insertBefore(h, o); h.appendChild(o);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mknut'; h.appendChild(b);
    const ve = () => { const hien = o.type === 'text', c = chu(); b.textContent = (hien ? '🙈 ' : '👁 ') + c[hien ? 1 : 0]; b.setAttribute('aria-label', c[hien ? 3 : 2]); b.title = c[hien ? 3 : 2]; };
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); o.type = o.type === 'password' ? 'text' : 'password'; o.setAttribute('autocapitalize', 'none'); o.spellcheck = false; ve(); o.focus(); });
    ve(); if (dangNhap) o.focus();
  }
  const quet = () => document.querySelectorAll('input[type=password]:not([data-mk])').forEach(gan);
  new MutationObserver(quet).observe(document.body, { childList: true, subtree: true }); quet();
})();
