'use strict';
const data = {
  figma: [
    { title: 'Wireframing', description: 'Low-fidelity page studies used to explore layout, information hierarchy, and the structure before moving into visual design.', images: ['wireframe-1','wireframe-2','wireframe-3'] },
    { title: 'Website mockups', description: 'Interface concepts and visual explorations for web projects, including a refresh of an existing WordPress site.', images: ['mockup-1','mockup-2','mockup-3'] },
    { title: 'Moodboards & brand direction', description: 'Visual references, color, typography, and style explorations for creating a consistent design direction.', images: ['moodboard-1','moodboard-2','moodboard-3'] },
  ],
  photoshop: [
    'Sunday cell celebration — event poster','Sunday cell celebration — live announcement','Pastor Jun Vestidas — speaker graphic','Sermon series — finding satisfaction','Sermon series — living water','Sermon series — faith and purpose','Sermon series — filling the emptiness','Sermon series — pain and growth','Sermon series — developing character','Sermon series — moving forward','Sermon series — preparation and reward'
  ].map((title,i)=>({file:'ps-'+(i+1),title})),
  canva: [
    'Motivational quote — vision and action','Faith-inspired quote graphic','First Fruit Sunday — event post','Faith-inspired quote — growth','Faith-inspired quote — humility','Pest prevention — Phoenix tip','Home security — spring break','Pest prevention — seal the gaps','Pest prevention — pet doors','Home security — travel reminder','Pest prevention — doors and windows','Pest prevention — weekend checklist','Home security — quick tech check','Restaurant daily specials promotion','Memorial Day graphic','Mother’s Day promotion'
  ].map((title,i)=>({file:'canva-'+(i+1),title}))
};
const caseGalleries = {
  web:[{file:'mockup-1',title:'Website UI and layout concepts'},{file:'mockup-2',title:'Website design refresh mockup'},{file:'mockup-3',title:'Website page design direction'}],
  social:data.canva.slice(5,13),
  campaign:data.photoshop
};
const videoPrefix='https://cdn.prod.website-files.com/688e16823032819fa86398e2%2F';
const videos=[
  ['Product promotion','Promotional content','6aa429e8289b21582e91cd9a_Product%20Promotion%20Earlybird'],
  ['Fitness explainer','Educational content','6aa42a6279288f6020660dea_How%20To%20Lose%20Fat%20Compressed'],
  ['Garage project','Short-form content','6aa466bfe1dde85cdd2fcd4d_July%2012'],
  ['Giving video','Message-led content','6aa42c983b805b13da3c5816_Giving%20Video%20Compressed'],
  ['Honoring the Leaders 2025','Event content','69a73a258cfb09a9f67cb157_Honoring%20The%20Leaders%202025%203']
];
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const imgPath = file => 'assets/'+file+'.webp';
const dialog = $('.lightbox');
let currentImages=[], currentIndex=0, lastFocused=null;
function showImage(){
  const item=currentImages[currentIndex];
  $('#lightbox-title').textContent=item.title;
  $('#lightbox-img').src=imgPath(item.file);
  $('#lightbox-img').alt=item.title;
  $('#lightbox-counter').textContent=(currentIndex+1)+' / '+currentImages.length;
  $('#prev-project').disabled=currentImages.length===1;
  $('#next-project').disabled=currentImages.length===1;
}
function openLightbox(items,index){
  lastFocused=document.activeElement;
  currentImages=items;currentIndex=index;showImage();
  dialog.showModal();document.body.style.overflow='hidden';
  $('.lightbox-close').focus();
}
function change(delta){if(!currentImages.length)return;currentIndex=(currentIndex+delta+currentImages.length)%currentImages.length;showImage()}
$('.lightbox-close').addEventListener('click',()=>dialog.close());
$('#prev-project').addEventListener('click',()=>change(-1));
$('#next-project').addEventListener('click',()=>change(1));
dialog.addEventListener('close',()=>{document.body.style.overflow='';$('#lightbox-img').removeAttribute('src');if(lastFocused)lastFocused.focus()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.addEventListener('keydown',e=>{if(dialog.open&&e.key==='ArrowLeft'){e.preventDefault();change(-1)}else if(dialog.open&&e.key==='ArrowRight'){e.preventDefault();change(1)}});
$$('[data-gallery]').forEach(button=>button.addEventListener('click',()=>openLightbox(caseGalleries[button.dataset.gallery],0)));
function imageTile(item,index,list){
  const b=document.createElement('button');
  b.type='button';b.className='image-button';b.setAttribute('aria-label','View '+item.title);
  const img=document.createElement('img');img.src=imgPath(item.file);img.alt=item.title;img.loading='lazy';img.decoding='async';
  const zoom=document.createElement('span');zoom.className='zoom';zoom.textContent='↗';zoom.setAttribute('aria-hidden','true');
  b.append(img,zoom);b.addEventListener('click',()=>openLightbox(list,index));return b;
}
data.figma.forEach(group=>{
  const card=document.createElement('article');card.className='figma-card';
  const copy=document.createElement('div');const heading=document.createElement('h3');heading.textContent=group.title;const desc=document.createElement('p');desc.textContent=group.description;copy.append(heading,desc);
  const row=document.createElement('div');row.className='figma-preview';
  const items=group.images.map((file,index)=>({file,title:group.title+' — '+(index+1)}));items.forEach((item,i)=>row.append(imageTile(item,i,items)));
  card.append(copy,row);$('#figma-projects').append(card);
});
function renderGraphic(category){
  const items=data[category];const grid=$('#graphics-gallery');grid.replaceChildren();
  items.forEach((item,i)=>{const figure=document.createElement('figure');figure.className='gallery-figure';const caption=document.createElement('figcaption');caption.textContent=item.title;figure.append(imageTile(item,i,items),caption);grid.append(figure)});
  $$('.filter').forEach(btn=>{const selected=btn.dataset.category===category;btn.classList.toggle('active',selected);btn.setAttribute('aria-pressed',String(selected))});
}
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>renderGraphic(btn.dataset.category)));
renderGraphic('photoshop');

const videoDialog=$('.video-dialog');
const player=$('#project-video');
let videoFocused=null;
function openVideo(title,url,poster){
  videoFocused=document.activeElement;
  $('#video-dialog-title').textContent=title;
  $('#video-original').href=url;
  $('.video-error').hidden=true;
  if(poster)player.poster=poster;else player.removeAttribute('poster');
  player.src=url;
  videoDialog.showModal();
  document.body.style.overflow='hidden';
  $('.video-close').focus();
  player.play().catch(()=>{});
}
player.addEventListener('error',()=>{if(videoDialog.open)$('.video-error').hidden=false});
$('.video-close').addEventListener('click',()=>videoDialog.close());
videoDialog.addEventListener('click',e=>{if(e.target===videoDialog)videoDialog.close()});
videoDialog.addEventListener('close',()=>{
  player.pause();player.removeAttribute('src');player.removeAttribute('poster');player.load();
  document.body.style.overflow='';if(videoFocused)videoFocused.focus();
});
videos.forEach(([title,category,slug],index)=>{
  const url=videoPrefix+slug+'_mp4.mp4';
  const button=document.createElement('button');button.type='button';button.className='video-card';button.setAttribute('aria-label','Preview '+title);
  const thumbnail=document.createElement('div');thumbnail.className='video-thumb';
  const icon=document.createElement('span');icon.className='play-icon';icon.textContent='▶';icon.setAttribute('aria-hidden','true');
  if(index>=3){
    thumbnail.classList.add('video-title-cover');
    const cover=document.createElement('span');cover.className='video-cover-text';cover.textContent=title;thumbnail.append(cover,icon);
  }else{
    const img=document.createElement('img');img.src=imgPath('video-'+(index+1));img.alt='';img.loading='lazy';
    thumbnail.append(img,icon);
  }
  const info=document.createElement('div');info.className='video-card-info';
  const type=document.createElement('span');type.className='video-category';type.textContent=category;
  const label=document.createElement('strong');label.append(title);const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';label.append(arrow);
  info.append(type,label);button.append(thumbnail,info);
  button.addEventListener('click',()=>openVideo(title,url,index<3?imgPath('video-'+(index+1)):null));
  $('#video-gallery').append(button);
});
const menu=$('.menu-toggle');const nav=$('#site-links');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open)}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
$$('#site-links a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
$('#copyright-year').textContent=new Date().getFullYear();
