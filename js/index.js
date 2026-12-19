(() => {
  const amountEl = document.getElementById('amount');
  const modes = [...document.querySelectorAll('[data-mode]')];
  const rates = [...document.querySelectorAll('[data-rate]')];
  const empty = document.getElementById('empty-state');
  const results = document.getElementById('results');
  let mode = 'inclusive', rate = 18, lastText = '';
  const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
  function clearResult(){empty.hidden=false;results.hidden=true;lastText='';}
  modes.forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.mode;modes.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});clearResult();}));
  rates.forEach(btn=>btn.addEventListener('click',()=>{rate=Number(btn.dataset.rate);rates.forEach(b=>b.classList.toggle('active',b===btn));clearResult();}));
  function calculate(){const amount=Number(amountEl.value);if(amountEl.value.trim()===''||!Number.isFinite(amount)||amount<0){amountEl.focus();amountEl.setCustomValidity('Enter a valid amount of zero or more.');amountEl.reportValidity();return;}amountEl.setCustomValidity('');const base=mode==='inclusive'?amount/(1+rate/100):amount;const gst=mode==='inclusive'?amount-base:amount*rate/100;const total=mode==='inclusive'?amount:amount+gst;const cgst=gst/2,sgst=gst/2;
    document.getElementById('total-caption').textContent=mode==='inclusive'?'TOTAL AMOUNT':'AMOUNT INCLUDING GST';document.getElementById('total').textContent=money(total);document.getElementById('total-note').textContent=mode==='inclusive'?'GST included in entered amount':'GST added to entered amount';document.getElementById('base').textContent=money(base);document.getElementById('rate-out').textContent=rate+'%';document.getElementById('cgst').textContent=money(cgst);document.getElementById('sgst').textContent=money(sgst);document.getElementById('gst').textContent=money(gst);empty.hidden=true;results.hidden=false;
    lastText=`GST calculation (${mode})\nEntered amount: ${money(amount)}\nGST rate: ${rate}%\nBase amount: ${money(base)}\nCGST: ${money(cgst)}\nSGST: ${money(sgst)}\nTotal GST: ${money(gst)}\nFinal amount: ${money(total)}`;
  }
  document.getElementById('calculate').addEventListener('click',calculate);amountEl.addEventListener('keydown',e=>{if(e.key==='Enter')calculate();});amountEl.addEventListener('input',clearResult);
  document.getElementById('clear').addEventListener('click',()=>{amountEl.value='';amountEl.setCustomValidity('');mode='inclusive';rate=18;modes.forEach(b=>{const a=b.dataset.mode===mode;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a));});rates.forEach(b=>b.classList.toggle('active',Number(b.dataset.rate)===rate));clearResult();amountEl.focus();});
  document.getElementById('copy').addEventListener('click',async()=>{if(!lastText)return;const btn=document.getElementById('copy');try{await navigator.clipboard.writeText(lastText);btn.textContent='✓  Copied to clipboard';setTimeout(()=>btn.textContent='▢  Copy breakdown',1600);}catch{btn.textContent='Copy unavailable in this browser';}});
})();