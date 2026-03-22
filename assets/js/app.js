
function toggleMenu(){document.querySelector('.links')?.classList.toggle('open')}
function setActiveLink(){
  const path=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.querySelectorAll('.links a[data-page]').forEach(a=>{
    if(a.getAttribute('data-page')===path) a.classList.add('active');
  });
}
window.addEventListener('DOMContentLoaded', setActiveLink);
