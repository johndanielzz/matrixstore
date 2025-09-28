
    // Simple client-side interactions: navigation, save handler, small validations
    (function(){
      const navBtns = document.querySelectorAll('.nav button');
      const sections = {
        account: document.querySelector('[data-section="account-panel"]'),
        shipping: document.querySelector('[data-section="shipping-panel"]'),
        payments: document.querySelector('[data-section="payments-panel"]'),
        notifications: document.querySelector('[data-section="notifications-panel"]'),
        preferences: document.querySelector('[data-section="preferences-panel"]'),
        security: document.querySelector('[data-section="security-panel"]')
      };

      navBtns.forEach(btn=> btn.addEventListener('click', ()=>{
        navBtns.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.section;
        for(const k in sections){ sections[k].style.display = 'none'; }
        sections[target].style.display = '';
        // scroll into view a bit
        sections[target].scrollIntoView({behavior:'smooth',block:'start'});
      }));

      document.getElementById('save-all').addEventListener('click', ()=>{
        // client-side validation example
        const email = document.getElementById('email').value.trim();
        const name = document.getElementById('fullName').value.trim();
        if(!name){ alert('Please enter your full name.'); return; }
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ alert('Please enter a valid email.'); return; }

        // Here you'd send the settings to your server via fetch/AJAX
        // Example (commented):
        fetch('/api/settings', {method:'POST', body: new FormData(document.getElementById('settings-form'))})
        //   .then(r => { if(r.ok) alert('Settings saved'); })

        alert('Settings saved (demo). Integrate client -> server to persist changes.');
      });

      // Delete account safety
      document.getElementById('delete-account').addEventListener('click', ()=>{
        if(confirm('Deleting your account is permanent. Type DELETE to confirm.')){
          const ok = prompt('Type DELETE to permanently remove your account');
          if(ok === 'DELETE'){
            alert('Account deletion requested (demo). Call your API to perform deletion.');
          } else { alert('Cancelled.'); }
        }
      });

      // Preview store (opens store link - replace with your store URL)
      document.getElementById('preview-store').addEventListener('click', ()=>{
        window.open('https://yourbrand.store','_blank');
      });

      // Small password confirm check
      const newPwd = document.getElementById('newPassword');
      const confirmPwd = document.getElementById('confirmPassword');
      if(newPwd && confirmPwd){
        confirmPwd.addEventListener('input', ()=>{
          if(confirmPwd.value && newPwd.value !== confirmPwd.value){ confirmPwd.style.borderColor = '#ff6b6b'; }
          else { confirmPwd.style.borderColor = ''; }
        });
      }

    })();
  