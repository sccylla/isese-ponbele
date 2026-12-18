const toggle = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
function showNavigation(open) {
  links.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
toggle.addEventListener('click',()=>showNavigation(!links.classList.contains('open')));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && links.classList.contains('open')){
    showNavigation(false);
    toggle.focus();
  }
});
