var e=document.querySelector(`#builder-form`),t=document.querySelector(`#products`),n=document.querySelector(`#add-product`),r=document.querySelector(`#output`),i=document.querySelector(`#filename`),a=document.querySelector(`#result`),o=document.querySelector(`#copy-btn`),s=document.querySelector(`#download-btn`),c=document.querySelector(`#heroImage`),l=document.querySelector(`#hero-preview`),u=document.querySelector(`#path-warning`),d=0;function f(){d+=1;let e=document.createElement(`div`);return e.className=`product-row grid grid-cols-1 gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 sm:grid-cols-2`,e.innerHTML=`
      <div class="sm:col-span-2 flex items-center justify-between">
        <p class="text-sm font-semibold text-brand-700">Produkt #${d}</p>
        <button type="button" class="remove-product text-xs font-semibold text-terracotta-600 hover:underline">
          Entfernen
        </button>
      </div>
      <label class="text-sm text-brand-800">
        Name
        <input type="text" class="product-name mt-1 w-full rounded-lg border border-brand-200 px-3 py-2" placeholder="z. B. Faltbare Hunde-Trinkflasche" />
      </label>
      <label class="text-sm text-brand-800">
        Preis
        <input type="text" class="product-price mt-1 w-full rounded-lg border border-brand-200 px-3 py-2" placeholder="19,99 €" />
      </label>
      <label class="text-sm text-brand-800">
        Affiliate-Link (URL)
        <input type="url" class="product-url mt-1 w-full rounded-lg border border-brand-200 px-3 py-2" placeholder="https://partner-shop.de/produkt" />
      </label>
      <label class="text-sm text-brand-800">
        Produktbild (Pfad oder URL)
        <input type="text" class="product-image mt-1 w-full rounded-lg border border-brand-200 px-3 py-2" placeholder="/pictures/mein-produkt.jpg" />
      </label>
    `,e}n.addEventListener(`click`,()=>{t.appendChild(f())}),t.addEventListener(`click`,e=>{let t=e.target;t.classList.contains(`remove-product`)&&t.closest(`.product-row`)?.remove()}),c.addEventListener(`input`,()=>{let e=c.value.trim();e?(l.src=e,l.classList.remove(`is-hidden`)):l.classList.add(`is-hidden`)});function p(e){return e.toLowerCase().replace(/ä/g,`ae`).replace(/ö/g,`oe`).replace(/ü/g,`ue`).replace(/ß/g,`ss`).replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``)}function m(e){return e.replace(/"/g,`\\"`)}function h(e){let t=e.trim();if(!/^[a-zA-Z]:\\/.test(t)&&!t.includes(`\\`))return{path:t,wasConverted:!1};let n=t.replace(/\\/g,`/`),r=n.toLowerCase().lastIndexOf(`public/`);return{path:`/${(r===-1?n.split(`/`).pop()??n:n.slice(r+7)).replace(/^\/+/,``)}`,wasConverted:!0}}e.addEventListener(`submit`,e=>{e.preventDefault();let t=document.querySelector(`#title`).value.trim(),n=document.querySelector(`#description`).value.trim(),o=document.querySelector(`#date`).value,s=document.querySelector(`#tags`).value.split(`,`).map(e=>e.trim()).filter(Boolean),l=document.querySelector(`#content`).value.trim(),d=!1,f=h(c.value),g=f.path;d||=f.wasConverted;let _=Array.from(document.querySelectorAll(`.product-row`)).map(e=>{let t=h(e.querySelector(`.product-image`).value);return d||=t.wasConverted,{name:e.querySelector(`.product-name`).value.trim(),url:e.querySelector(`.product-url`).value.trim(),price:e.querySelector(`.product-price`).value.trim(),image:t.path}}).filter(e=>e.name&&e.url);d?u.classList.remove(`is-hidden`):u.classList.add(`is-hidden`);let v=[`---`];v.push(`title: "${m(t)}"`),v.push(`description: "${m(n)}"`),v.push(`date: ${o}`),v.push(`heroImage: "${m(g)}"`),v.push(s.length?`tags: [${s.map(e=>`"${m(e)}"`).join(`, `)}]`:`tags: []`),_.length?(v.push(`affiliateProducts:`),_.forEach(e=>{v.push(`  - name: "${m(e.name)}"`),v.push(`    url: "${m(e.url)}"`),v.push(`    price: "${m(e.price)}"`),v.push(`    image: "${m(e.image)}"`)})):v.push(`affiliateProducts: []`),v.push(`---`),r.value=`${v.join(`
`)}\n\n${l}\n`,i.value=`${p(t)||`neuer-artikel`}.md`,a.classList.remove(`is-hidden`),a.scrollIntoView({behavior:`smooth`})}),o.addEventListener(`click`,async()=>{await navigator.clipboard.writeText(r.value);let e=o.textContent;o.textContent=`Kopiert!`,setTimeout(()=>{o.textContent=e},1500)}),s.addEventListener(`click`,()=>{let e=new Blob([r.value],{type:`text/markdown`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=i.value||`neuer-artikel.md`,n.click(),URL.revokeObjectURL(t)});