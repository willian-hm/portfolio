/* A prévia responde somente ao ponteiro ou teclado, nunca à rolagem. */
(()=>{
 const rows=[...document.querySelectorAll('.p-row')],image=document.getElementById('work-preview-image'),panel=document.querySelector('.work-preview');
 let hovered=null;
 function paint(row){rows.forEach(r=>r.classList.toggle('active',r===row));panel.classList.toggle('has-preview',!!row);if(row){image.src=row.dataset.img;document.body.style.setProperty('--project-color',row.dataset.color)}else{document.body.style.removeProperty('--project-color')}}
 function focused(){return rows.find(r=>r.contains(document.activeElement))||null}
 rows.forEach(row=>{
   row.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){hovered=row;paint(row)}});
   row.addEventListener('pointerleave',()=>{hovered=null;paint(focused())});
   row.addEventListener('focusin',()=>paint(row));
   row.addEventListener('focusout',()=>queueMicrotask(()=>paint(hovered||focused())));
 });
 addEventListener('pageshow',()=>{hovered=null;paint(focused())});
})();
