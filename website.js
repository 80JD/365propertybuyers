(function(){'use strict';
  const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.nav-menu');
  function closeMenu(){if(!menu||!toggle)return;menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  if(toggle&&menu){toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});}
  const form=document.querySelector('#heroForm');
  function openForm(){if(!form)return;form.classList.add('form-open');const iframe=form.querySelector('iframe');if(iframe&&iframe.dataset.src){iframe.src=iframe.dataset.src;delete iframe.dataset.src;}if(!document.querySelector('script[data-seller-form-embed]')){const script=document.createElement('script');script.src='https://link.msgsndr.com/js/form_embed.js';script.dataset.sellerFormEmbed='true';document.body.appendChild(script);} }
  function track(event,params){if(navigator.doNotTrack==='1'||window.doNotTrack==='1')return;if(typeof window.gtag==='function')window.gtag('event',event,params||{});}
  if(form){document.querySelectorAll('a[href="#heroForm"]').forEach(a=>a.addEventListener('click',()=>{openForm();track('offer_form_open',{link_location:a.dataset.location||'page'});}));if(location.hash==='#heroForm'){openForm();requestAnimationFrame(()=>form.scrollIntoView());}window.addEventListener('hashchange',()=>{if(location.hash==='#heroForm')openForm();});}
  document.addEventListener('click',e=>{const link=e.target.closest('a');if(!link)return;if(link.getAttribute('href')?.startsWith('sms:'))track('text_click',{contact_method:'sms'});if(link.dataset.event)track(link.dataset.event,{link_location:link.dataset.location||'page'});});
}());
