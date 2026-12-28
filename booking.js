document.getElementById('bookingForm').addEventListener('submit', function (event) {
  event.preventDefault();
  if (!this.reportValidity()) return;
  const data = new FormData(this);
  const labels = {name:'Full name',phone:'Phone number',email:'Email address',company:'Company / organisation',eventType:'Event type',eventDate:'Event date',location:'Event venue / location',guests:'Estimated guests',meal:'Meal service',foodPreference:'Food preference',service:'Service required',notes:'Additional requests'};
  const lines = ['JWS ENTERPRISES — CATERING ENQUIRY', ''];
  for (const [key, label] of Object.entries(labels)) { const value = (data.get(key) || '').toString().trim(); if (value) lines.push(label + ': ' + value); }
  const subject = 'Catering enquiry — ' + data.get('name');
  const mailto = 'mailto:jwsenterprises22@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
  document.getElementById('formStatus').textContent = 'Your email app should open with the enquiry ready. Review it and press Send to contact JWS.';
  window.location.href = mailto;
});