(() => {
  const form = document.getElementById('accountForm');
  const message = document.getElementById('accountMessage');
  const showMessage = (text, success = false) => {
    message.textContent = text;
    message.className = `account-message ${success ? 'success' : 'error'}`;
  };

  fetch('api/auth.php?action=me', { credentials: 'same-origin' })
    .then(response => response.json())
    .then(result => {
      if (!result.user) {
        window.location.href = 'login-form.html?next=account.html';
        return;
      }
      form.elements.name.value = result.user.name || '';
      form.elements.phone.value = result.user.phone || '';
      form.elements.email.value = result.user.email || '';
    })
    .catch(() => showMessage('Không tải được thông tin. Vui lòng thử lại.'));

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    try {
      const response = await fetch('api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          action: 'profile_update',
          name: form.elements.name.value.trim(),
          phone: form.elements.phone.value.trim(),
          email: form.elements.email.value.trim()
        })
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Không lưu được thông tin.');
      showMessage(result.message, true);
    } catch (error) {
      showMessage(error.message || 'Đã xảy ra lỗi.');
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('accountLogout').addEventListener('click', () => window.logoutAccount());
})();
