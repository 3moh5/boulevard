(function(){
  var legend=document.querySelector('.legend'), btns=[].slice.call(document.querySelectorAll('.master button'));
  function pick(i){btns.forEach(function(b,k){b.classList.toggle('on',k===i);legend.children[k].classList.toggle('on',k===i)})}
  btns.forEach(function(b,i){var li=document.createElement('li');li.textContent=b.dataset.t;legend.appendChild(li);b.setAttribute('aria-label',b.dataset.t);
    b.onclick=b.onmouseenter=li.onmouseenter=li.onclick=function(){pick(i)}});
  var $=function(id){return document.getElementById(id)};
  $('form').addEventListener('submit',function(e){
    e.preventDefault(); var n=$('name').value.trim(), p=$('phone').value.trim(), m=$('msg');
    if(!n||p.replace(/\D/g,'').length<7){m.textContent='اكتب الاسم ورقم هاتف صحيح.';return}
    fetch('api/lead',{method:'POST',body:JSON.stringify({name:n,phone:p,interest:$('interest').value})}).catch(function(){});
    var text='طلب زيارة — '+window.CONFIG.name+'\nالاسم: '+n+'\nالهاتف: '+p+'\nالاهتمام: '+($('interest').value.trim()||'—');
    if(window.CONFIG.whatsapp){var a=document.createElement('a');a.href='https://wa.me/'+window.CONFIG.whatsapp+'?text='+encodeURIComponent(text);a.target='_blank';a.rel='noopener';m.textContent='';a.textContent='افتح واتساب لإرسال الطلب';m.appendChild(a);a.click();return}
    var show=function(t){m.textContent=t+'\n'+text};
    (navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(function(){show('لم يُربط رقم المبيعات بعد. نُسخ طلبك، أرسله إلى فريق المبيعات:')},function(){show('لم يُربط رقم المبيعات بعد. انسخ هذا الطلب وأرسله إلى فريق المبيعات:')});
  });
})();
