const pageUrl = new URL(location.href);
const isInvitee = pageUrl.searchParams.get('ref') === 'demo';
const flags = [
  { key: 'link', control: 'flag-link', section: 'invite' },
  { key: 'steps', control: 'flag-steps', section: 'steps' },
];

if (isInvitee) {
  document.getElementById('title').textContent = 'Вас пригласили в Т-Крипто';
  document.getElementById('description').textContent = 'Так выглядит приглашение для друга. Это демо реферальной программы.';
  document.querySelector('.settings').hidden = true;
}

const inviteLink = document.getElementById('invite-link');
const inviteUrl = new URL(pageUrl.pathname, pageUrl.origin);
inviteUrl.searchParams.set('ref', 'demo');
inviteLink.value = inviteUrl.href;

for (const { key, control, section } of flags) {
  const checkbox = document.getElementById(control);
  const panel = document.getElementById(section);
  checkbox.checked = pageUrl.searchParams.get(key) !== '0';
  panel.hidden = isInvitee || !checkbox.checked;
  checkbox.addEventListener('change', () => {
    panel.hidden = !checkbox.checked;
    if (checkbox.checked) {
      pageUrl.searchParams.delete(key);
    } else {
      pageUrl.searchParams.set(key, '0');
    }
    history.replaceState(null, '', pageUrl);
  });
}

const status = document.getElementById('copy-status');
document.getElementById('copy-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    await navigator.clipboard.writeText(inviteLink.value);
    status.textContent = 'Ссылка скопирована.';
  } catch {
    inviteLink.focus();
    inviteLink.select();
    status.textContent = 'Ссылка выделена. Скопируйте её вручную.';
  }
});
