(()=>{
 const slug=new URLSearchParams(location.search).get('projeto');
 const project=window.portfolioProjects.find(p=>p.slug===slug);
 if(!project){document.getElementById('detail-title').textContent='Projeto não encontrado';document.querySelector('.detail-info').hidden=true;document.title='Projeto não encontrado | Willian Moreira';return}
 document.title=project.title+' | Willian Moreira';
 document.getElementById('detail-title').textContent=project.title;
 document.getElementById('detail-category').textContent=project.category;
 document.getElementById('detail-kind').textContent=project.category;
 document.body.style.setProperty('--project-color',project.color);
 const image=document.getElementById('detail-image');image.src=project.image;image.alt='Imagem do projeto '+project.title;image.hidden=false;
 document.getElementById('detail-copy').innerHTML=project.details;
})();
