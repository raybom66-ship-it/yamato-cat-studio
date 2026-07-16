/* Local JSON editor. No server or external library is required. */
(() => {
  let data, directoryHandle;
  const $ = s => document.querySelector(s);
  const status = text => $('#status').textContent = text;
  const field = (label, value, path, wide = false) => `<label class="${wide?'wide':''}">${label}<input data-path="${path}" value="${String(value || '').replace(/"/g,'&quot;')}"></label>`;
  const item = (html, type) => `<div class="item" data-type="${type}"><div class="item-grid">${html}</div><button class="remove" type="button">削除</button></div>`;
  const paths = { characters: x => item(field('名前',x.name,'name')+field('よみがな',x.reading,'reading')+field('プロフィール',x.profile,'profile',true)+field('画像パス',x.image,'image',true),'characters'), series: x => item(field('タイトル',x.title,'title')+field('説明',x.description,'description',true),'series'), gallery: x => item(field('タイトル',x.title,'title')+field('画像パス',x.image,'image'),'gallery'), videos: x => item(field('タイトル',x.title,'title')+field('埋め込みURL',x.embedUrl,'embedUrl',true),'videos') };
  function render(){
    $('#basic').innerHTML=field('サイト名',data.siteName,'siteName')+field('サブタイトル',data.tagline,'tagline')+field('SEOタイトル',data.seo.title,'seo.title',true)+field('SEO説明',data.seo.description,'seo.description',true)+field('OGP画像パス',data.seo.ogImage,'seo.ogImage',true);
    ['characters','series','gallery','videos'].forEach(k=>$('#'+k).innerHTML=data[k].items.map(paths[k]).join(''));
    const tiktok=data.hero.links.find(x=>x.label==='TikTok') || {url:''}; $('#tiktok').innerHTML=field('TikTok URL',tiktok.url,'tiktok.url',true);
  }
  function setPath(object,path,value){const keys=path.split('.');let node=object;keys.slice(0,-1).forEach(k=>node=node[k]);node[keys.at(-1)]=value}
  function read(){
    $('#basic').querySelectorAll('[data-path]').forEach(e=>setPath(data,e.dataset.path,e.value));
    ['characters','series','gallery','videos'].forEach(k=>{data[k].items=[...$('#'+k).children].map(row=>Object.fromEntries([...row.querySelectorAll('[data-path]')].map(e=>[e.dataset.path,e.value])))});
    const tik=data.hero.links.find(x=>x.label==='TikTok'); if(tik) tik.url=$('[data-path="tiktok.url"]').value;
  }
  function add(type){const defaults={characters:{name:'新しい猫',reading:'',profile:'',image:'images/new-cat.jpg'},series:{title:'新しいシリーズ',description:''},gallery:{title:'新しいギャラリー',image:'images/gallery-new.jpg'},videos:{title:'新しい動画',embedUrl:''}}; $('#'+type).insertAdjacentHTML('beforeend',paths[type](defaults[type]));}
  async function load(){const response=await fetch('data/site.json');data=await response.json();render();status('site.json を読み込みました');}
  async function save(){read();const text=JSON.stringify(data,null,2);if(directoryHandle){const dataDir=await directoryHandle.getDirectoryHandle('data');const file=await dataDir.getFileHandle('site.json',{create:true});const writable=await file.createWritable();await writable.write(text);await writable.close();status('data/site.json を保存しました');}else download(text);}
  function download(text){read();const blob=new Blob([text||JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='site.json';a.click();URL.revokeObjectURL(a.href);status('site.json をダウンロードしました');}
  $('#choose-folder').onclick=async()=>{try{directoryHandle=await window.showDirectoryPicker();status('フォルダを選択しました。保存を押してください');}catch{status('フォルダは選択されませんでした');}};
  $('#json-file').onchange=async e=>{data=JSON.parse(await e.target.files[0].text());render();status('選択したJSONを読み込みました')};
  $('#editor').onsubmit=e=>{e.preventDefault();save().catch(err=>status('保存できませんでした: '+err.message))};
  $('#download').onclick=()=>download(); $('#download-bottom').onclick=()=>download(); document.addEventListener('click',e=>{if(e.target.dataset.add)add(e.target.dataset.add);if(e.target.classList.contains('remove'))e.target.closest('.item').remove()});
  load().catch(()=>status('site.json を読み込めません。ファイル選択で読み込んでください。'));
})();
