'use strict';
const data = {
  figma: [
    { title: 'Wireframing', description: 'This portfolio, prototyped first. Every layout decision on this site was tested in Figma before a single line went into a Website Builder.', images: ['wireframe-1','wireframe-2','wireframe-3'] },
    { title: 'UI Design (Mockups)', description: 'A refresh, not a rebuild. Updated an existing WordPress site’s design while keeping what the client already relied on intact.', images: ['mockup-1','mockup-2','mockup-3'] },
    { title: 'MoodBoard', description: 'One brand, every platform. A repeatable template system for YouTube banners, thumbnails, and event posters, so nothing looks like a one-off.', images: ['moodboard-1','moodboard-2','moodboard-3'] },
  ],
  photoshop: Array.from({length:11}, (_,i)=>({file:'ps-'+(i+1),title:'Photoshop design '+(i+1)})),
  canva: Array.from({length:16}, (_,i)=>({file:'canva-'+(i+1),title:'Canva design '+(i+1)})),
};
const videoPrefix='https://cdn.prod.website-files.com/688e16823032819fa86398e2%2F';
const videos=[
  ['Product promotion','6aa429e8289b21582e91cd9a_Product%20Promotion%20Earlybird'],
  ['Fitness explainer','6aa42a6279288f6020660dea_How%20To%20Lose%20Fat%20Compressed'],
  ['Garage project (July 12)','6aa466bfe1dde85cdd2fcd4d_July%2012'],
  ['Giving video','6aa42c983b805b13da3c5816_Giving%20Video%20Compressed'],
  ['Honoring the Leaders 2025','69a73a258cfb09a9f67cb157_Honoring%20The%20Leaders%202025%203']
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
  items.forEach((item,i)=>grid.append(imageTile(item,i,items)));
  $$('.filter').forEach(btn=>{const selected=btn.dataset.category===category;btn.classList.toggle('active',selected);btn.setAttribute('aria-pressed',String(selected))});
}
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>renderGraphic(btn.dataset.category)));
renderGraphic('photoshop');
videos.forEach(([title,slug],index)=>{
  const a=document.createElement('a');a.className='video-card';a.href=videoPrefix+slug+'_mp4.mp4';a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Watch '+title+' (opens original video in a new tab)');
  const thumbnail=document.createElement('div');thumbnail.className='video-thumb';
  const img=document.createElement('img');img.src=imgPath('video-'+(index+1));img.alt=title+' video thumbnail';img.loading='lazy';
  const icon=document.createElement('span');icon.className='play-icon';icon.textContent='▶';icon.setAttribute('aria-hidden','true');
  const label=document.createElement('strong');label.append(title);const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';label.append(arrow);
  if(index>=3){
    thumbnail.classList.add('video-title-cover');
    const cover=document.createElement('span');cover.className='video-cover-text';cover.textContent=title;thumbnail.append(cover,icon);
  }else{thumbnail.append(img,icon)}
  a.append(thumbnail,label);$('#video-gallery').append(a);
});
const menu=$('.menu-toggle');const nav=$('#site-links');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open)}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
$$('#site-links a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
