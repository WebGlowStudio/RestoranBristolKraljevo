(function(){
  var burger=document.getElementById('burger'), nav=document.getElementById('nav');
  function setMenu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open?'true':'false');burger.setAttribute('aria-label',open?'Zatvori meni':'Otvori meni');}
  burger.addEventListener('click',function(){setMenu(!nav.classList.contains('open'));});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);burger.focus();}});
  window.addEventListener('resize',function(){if(window.innerWidth>980)setMenu(false);});

  var EVENTS={
    andreana:{label:'Andreana Čekić · 12. februar',taken:[2,5,8,11,14,17,19]},
    carolija:{label:'Prednovogodišnja Čarolija · 25. decembar',taken:[1,3,6,9,12,15,18,20]}
  };
  var current='andreana', selected=null;
  var groups={vip:[1,2,3,4,5,6],left:[7,8,9,10],right:[11,12,13,14],back:[15,16,17,18,19,20]};
  var fEvent=document.getElementById('f-event'), fTable=document.getElementById('f-table');
  var tipRadios=document.querySelectorAll('input[name="tip"]');

  function info(n){var vip=n<=6;return {zone:vip?'VIP':'Standard',cap:vip?'8 osoba':'6–8 osoba'};}

  function build(){
    Object.keys(groups).forEach(function(g){
      var box=document.getElementById(g+'-tables'); box.innerHTML='';
      groups[g].forEach(function(n){
        var b=document.createElement('button'); b.type='button'; b.className='tbl'+(n<=6?' vip-t':''); b.dataset.table=n; b.textContent=n;
        box.appendChild(b);
      });
    });
  }
  function render(){
    var taken=EVENTS[current].taken;
    document.querySelectorAll('.tbl').forEach(function(b){
      var n=+b.dataset.table, t=taken.indexOf(n)>-1;
      b.disabled=t; b.classList.toggle('sel',selected===n&&!t);
      b.setAttribute('aria-pressed',selected===n?'true':'false');
      b.setAttribute('aria-label','Sto '+n+', '+(n<=6?'VIP':'Standard')+' zona, '+(t?'zauzet':'slobodan'));
    });
    document.querySelectorAll('.tab').forEach(function(t){t.setAttribute('aria-selected',t.dataset.event===current?'true':'false');});
    document.getElementById('plan').setAttribute('aria-labelledby','tab-'+current);
    var has=selected!==null;
    document.getElementById('pick-empty').hidden=has;
    document.getElementById('pick-details').hidden=!has;
    if(has){var i=info(selected);
      document.getElementById('pick-no').textContent=selected;
      document.getElementById('pick-zone').textContent=i.zone;
      document.getElementById('pick-cap').textContent=i.cap;
      document.getElementById('pick-ev').textContent=EVENTS[current].label;
    }
  }
  function syncForm(){
    fEvent.value=current;
    if(selected!==null){var i=info(selected);fTable.value='Sto '+selected+' · '+i.zone;}
    else fTable.value='';
  }
  function setEvent(ev){
    if(!EVENTS[ev])return;
    if(ev!==current){current=ev; if(selected!==null&&EVENTS[current].taken.indexOf(selected)>-1)selected=null;}
    render(); syncForm();
  }
  build(); render(); syncForm();

  document.getElementById('plan').addEventListener('click',function(e){
    var b=e.target.closest('.tbl'); if(!b||b.disabled)return;
    var n=+b.dataset.table; selected=(selected===n)?null:n;
    if(selected!==null){ tipRadios[0].checked=true; applyTip(); }
    render(); syncForm();
  });
  document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){setEvent(t.dataset.event);});});
  document.querySelectorAll('[data-event]').forEach(function(a){if(a.tagName==='A')a.addEventListener('click',function(){setEvent(a.dataset.event);});});
  fEvent.addEventListener('change',function(){setEvent(fEvent.value);});

  function applyTip(){
    var proslava=document.querySelector('input[name="tip"]:checked').value==='proslava';
    document.getElementById('row-sto').hidden=proslava;
    document.getElementById('map-link-wrap').hidden=proslava;
    document.getElementById('row-proslava').hidden=!proslava;
    var g=document.getElementById('f-guests');
    document.getElementById('lbl-gosti').firstChild.nodeValue=proslava?'Broj gostiju (150–520)':'Broj gostiju za stolom';
    g.placeholder=proslava?'npr. 250':'npr. 6';
    g.min=proslava?150:1;
  }
  tipRadios.forEach(function(r){r.addEventListener('change',applyTip);});
  applyTip();

  document.getElementById('form').addEventListener('submit',function(e){
    e.preventDefault();
    var msg=document.getElementById('form-msg');
    var ime=document.getElementById('f-ime').value.trim(), tel=document.getElementById('f-tel').value.trim();
    if(!ime||!tel){msg.textContent='Molimo unesite ime i broj telefona.';return;}
    var proslava=document.querySelector('input[name="tip"]:checked').value==='proslava';
    if(!proslava&&selected===null){msg.textContent='Izaberite sto na mapi sale ili nas pozovite na 063 401 853.';return;}
    msg.textContent='Hvala, '+ime+'! Vaš '+(proslava?'upit za proslavu':'zahtev za '+fTable.value)+' je zabeležen. Za potvrdu nas pozovite na 063 401 853 ili 063 683 329.';
  });
})();
