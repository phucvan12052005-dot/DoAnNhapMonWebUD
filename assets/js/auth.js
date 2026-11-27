(() => {
  const showMessage = (message, success = false) => {
    const box = document.getElementById('authMessage');
    if (!box) return;
    box.textContent = message;
    box.className = `auth-message${success ? ' success' : ' error'}`;
  };

  async function sendAuthRequest(action, fields) {
    const response = await fetch('api/auth.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ action, ...fields })
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Có lỗi xảy ra.');
    return result;
  }

  document.getElementById('registerForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    showMessage('Đang tạo tài khoản...', true);
    try {
      await sendAuthRequest('register', {
        name: String(data.get('name') || '').trim(),
        phone: String(data.get('phone') || '').trim(),
        email: String(data.get('email') || '').trim(),
        password: String(data.get('password') || ''),
        confirm_password: String(data.get('confirm_password') || '')
      });
      window.location.href = 'index.html';
    } catch (error) {
      showMessage(error.message);
    } finally {
      submit.disabled = false;
    }
  });

  document.getElementById('loginForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    showMessage('Đang đăng nhập...', true);
    try {
      await sendAuthRequest('login', {
        identifier: String(data.get('identifier') || '').trim(),
        password: String(data.get('password') || ''),
        remember: Boolean(data.get('remember'))
      });
      const next = new URLSearchParams(window.location.search).get('next');
      window.location.href = next && /^(index|detail|cart|location)\.html(?:[?#].*)?$/.test(next) ? next : 'index.html';
    } catch (error) {
      showMessage(error.message);
    } finally {
      submit.disabled = false;
    }
  });

  if (new URLSearchParams(window.location.search).has('registered')) {
    showMessage('Đăng ký thành công. Hãy đăng nhập bằng email hoặc số điện thoại.', true);
  }
})();
