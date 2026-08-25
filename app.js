document.querySelectorAll('[data-year]').forEach((node)=>{ node.textContent = new Date().getFullYear(); });

document.querySelectorAll('.capture-form').forEach((form)=>form.addEventListener('submit',(event)=>{
  event.preventDefault();
  const email = new FormData(form).get('email');
  localStorage.setItem('ai-bayani-os-email', email);
  const status = form.parentElement.querySelector('.status');
  if(status){ status.textContent = 'Saved for this demo — no email was sent.'; status.classList.add('show'); }
}));

document.querySelectorAll('.checkout-form').forEach((form)=>form.addEventListener('submit',(event)=>{
  event.preventDefault();
  const registration = Object.fromEntries(new FormData(form).entries());
  localStorage.setItem('ai-bayani-os-registration', JSON.stringify(registration));
  window.location.href = 'confirmed.html';
}));

document.querySelectorAll('[data-demo-action]').forEach((button)=>button.addEventListener('click',()=>{
  const status = document.querySelector('.status');
  if(status){ status.textContent = 'Demo action complete. No payment, message, or calendar event was created.'; status.classList.add('show'); }
}));
