(function(){'use strict';
  const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.nav-menu');
  function closeMenu(){if(!menu||!toggle)return;menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  if(toggle&&menu){toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});}
  const form=document.querySelector('#heroForm');
  function openForm(){if(!form)return;form.classList.add('form-open');const iframe=form.querySelector('iframe');if(iframe&&iframe.dataset.src){iframe.src=iframe.dataset.src;delete iframe.dataset.src;}requestAnimationFrame(()=>{if(!document.querySelector('script[data-seller-form-embed]')){const script=document.createElement('script');script.src='https://link.msgsndr.com/js/form_embed.js';script.dataset.sellerFormEmbed='true';document.body.appendChild(script);}});}
  function track(event,params){if(navigator.doNotTrack==='1'||window.doNotTrack==='1')return;if(typeof window.gtag==='function')window.gtag('event',event,params||{});}
  if(form){document.querySelectorAll('a[href="#heroForm"]').forEach(a=>a.addEventListener('click',()=>{openForm();track('offer_form_open',{link_location:a.dataset.location||'page'});}));if(location.hash==='#heroForm'){openForm();requestAnimationFrame(()=>form.scrollIntoView());}window.addEventListener('hashchange',()=>{if(location.hash==='#heroForm')openForm();});}
  function launchSam(btn){
    track('sam_chat_open',{link_location:btn.closest('.mobile-contact')?'mobile_bar':'hero'});
    const parent=btn.parentElement;let status=parent.querySelector('.chat-status');
    if(!status){status=document.createElement('p');status.className='chat-status';status.setAttribute('role','status');parent.appendChild(status);}
    btn.disabled=true;btn.setAttribute('aria-busy','true');status.textContent='Opening Sam…';
    let tries=0;function attempt(){const widget=window.leadConnector?.chatWidget;if(widget&&typeof widget.openWidget==='function'){try{widget.openWidget();status.remove();btn.disabled=false;btn.removeAttribute('aria-busy');return;}catch(e){/* widget loading */}}if(++tries<35){setTimeout(attempt,250);}else{btn.disabled=false;btn.removeAttribute('aria-busy');status.textContent='If Sam does not open, tap the red chat bubble or ';const fallback=document.createElement('a');fallback.href='https://api.leadconnectorhq.com/widget/form/GEhGuAcCAM6q3IbfnEgZ';fallback.target='_blank';fallback.rel='noopener';fallback.textContent='open our online form';status.appendChild(fallback);status.append('.');}}attempt();
  }
  document.querySelectorAll('[data-open-chat]').forEach(btn=>btn.addEventListener('click',()=>launchSam(btn)));
  document.addEventListener('click',e=>{const link=e.target.closest('a');if(!link)return;if(link.getAttribute('href')?.startsWith('sms:'))track('text_click',{contact_method:'sms'});if(link.dataset.event)track(link.dataset.event,{link_location:link.dataset.location||'page'});});
}());
