/* 2-Nine Labs form delivery. Submissions are emailed to LEAD_EMAIL through FormSubmit.co. */
const LEAD_EMAIL = 'info@2ninelabs.com';

async function sendLead(fields) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch('https://formsubmit.co/ajax/' + LEAD_EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ ...fields, _template: 'table' }),
      signal: ctrl.signal
    });
    const out = await res.json();
    if (!res.ok || String(out.success) !== 'true') throw new Error(out.message || 'Not sent');
  } finally {
    clearTimeout(timer);
  }
}

/* Sends once, shows progress on the button, and calls onSuccess only if the email was accepted. */
async function submitLead(button, fields, onSuccess) {
  if (button.disabled) return;
  const label = button.innerHTML;
  const row = button.closest('.form-nav') || button;
  let msg = document.getElementById('form-error');
  if (msg) msg.remove();
  button.disabled = true;
  button.textContent = 'Sending...';
  try {
    await sendLead(fields);
  } catch (err) {
    console.error('Form not sent:', err);
    msg = document.createElement('p');
    msg.id = 'form-error';
    msg.setAttribute('role', 'alert');
    msg.style.cssText = 'margin-top:14px;font-size:14px;line-height:1.6;color:#a93226;';
    msg.innerHTML = 'We couldn\'t send this. Your answers are still here, so please try again, or email <a href="mailto:' + LEAD_EMAIL + '" style="text-decoration:underline;">' + LEAD_EMAIL + '</a>.';
    row.insertAdjacentElement('afterend', msg);
    return;
  } finally {
    button.disabled = false;
    button.innerHTML = label;
  }
  onSuccess();
}
