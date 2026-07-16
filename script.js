/* 管理者向け: data/site.json と images/ 内の画像だけを更新してください。 */
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (v='') => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const render = d => {
    document.title=d.seo.title; $('meta[name="description"]').content=d.seo.description; document.querySelector('meta[property="og:title"]').content=d.seo.title; document.querySelector('meta[property="og:description"]').content=d.seo.description; document.querySelector('meta[property="og:image"]').content=d.seo.ogImage;
    document.querySelectorAll('.brand-name').forEach(e=>e.textContent=d.siteName); document.querySelectorAll('.brand-subtitle').forEach(e=>e.textContent=d.tagline); $('#year').textContent=new Date().getFullYear();
    document.querySelector('.hero-copy').innerHTML=`<p class="eyebrow">${esc(d.siteName)}</p><h1>${esc(d.hero.title).replace(/\n/g,'<br>')}</h1><p class="lead">${esc(d.hero.lead).replace(/\n/g,'<br>')}</p><div class="button-row">${d.hero.links.map((x,i)=>`<a class="button ${i?'button-outline':'button-dark'}" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)} ↗</a>`).join('')}</div>`;
    document.querySelector('.character-grid').innerHTML=d.characters.items.map(x=>`<article class="character-card"><img class="content-image" src="${esc(x.image)}" alt="${esc(x.name)}"><div class="card-body"><h3>${esc(x.name)} <span>${esc(x.reading)}</span></h3><p>${esc(x.profile)}</p></div></article>`).join('');
    document.querySelector('.series-grid').innerHTML=d.series.items.map((x,i)=>`<article class="series-card"><p class="series-number">${String(i+1).padStart(2,'0')}</p><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></article>`).join('');
    document.querySelector('.gallery-grid').innerHTML=d.gallery.items.map((x,i)=>`<a class="gallery-item" href="${esc(x.image)}" target="_blank"><img src="${esc(x.image)}" alt="${esc(x.title)}"><span>${String(i+1).padStart(2,'0')}</span><b>${esc(x.title)}</b></a>`).join('');
    document.querySelector('.video-grid').innerHTML=d.videos.items.map(x=>`<article class="video-card"><div class="video-placeholder">${x.embedUrl?`<iframe src="${esc(x.embedUrl)}" title="${esc(x.title)}" loading="lazy" allowfullscreen></iframe>`:'<span>▶</span>'}</div><h3>${esc(x.title)}</h3></article>`).join('');
  };
  $('.menu-button').onclick=()=>{const o=$('#site-nav').classList.toggle('is-open');$('.menu-button').setAttribute('aria-expanded',o)}; document.querySelectorAll('.site-nav a').forEach(a=>a.onclick=()=>$('#site-nav').classList.remove('is-open'));
  fetch('data/site.json').then(r=>r.json()).then(render).catch(console.error);
})();
