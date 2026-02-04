// script.js - simple interactivity: demo payment and chat widget
document.addEventListener('DOMContentLoaded', function(){
  const chatToggle = document.getElementById('chatToggle');
  const chatWidget = document.getElementById('chatWidget');
  const chatClose = document.getElementById('chatClose');
  const chatForm = document.getElementById('chatForm');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');

  function openChat(){ chatWidget.style.display='flex'; chatWidget.setAttribute('aria-hidden','false'); chatToggle.style.display='none'; }
  function closeChat(){ chatWidget.style.display='none'; chatWidget.setAttribute('aria-hidden','true'); chatToggle.style.display='block'; }
  chatToggle.addEventListener('click', openChat);
  chatClose.addEventListener('click', closeChat);
  chatWidget.style.display='none';

  chatForm.addEventListener('submit', function(e){
    e.preventDefault();
    const text = chatInput.value.trim();
    if(!text) return;
    const out = document.createElement('div'); out.className='msg user'; out.textContent = 'You: ' + text; chatMessages.appendChild(out);
    chatInput.value='';
    // simple canned bot response
    setTimeout(()=>{ const bot = document.createElement('div'); bot.className='msg bot'; bot.textContent='Support: Thanks! We received your question — we will respond soon.'; chatMessages.appendChild(bot); chatMessages.scrollTop = chatMessages.scrollHeight; }, 700);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });

  // Demo payment handler
  const payBtn = document.getElementById('payBtn');
  const paymentResult = document.getElementById('paymentResult');
  payBtn.addEventListener('click', function(){
    const name = document.getElementById('fullname').value || 'Attendee';
    const email = document.getElementById('email').value || 'email@example.com';
    const ticket = document.getElementById('ticket').value;
    paymentResult.innerHTML = 'Processing demo payment...';
    setTimeout(()=>{ paymentResult.innerHTML = '<strong>Success (demo):</strong> ' + name + ' is registered. Confirmation sent to ' + email + '.'; }, 900);
  });
});
