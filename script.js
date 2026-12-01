
function toggleMenu(){document.querySelector('.links').classList.toggle('open')}
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.links').classList.remove('open')));
function sendEnquiry(e){e.preventDefault();const f=e.target;const v=new FormData(f);const msg=`Website enquiry - Crystal Securities%0AName: ${encodeURIComponent(v.get('name'))}%0APhone: ${encodeURIComponent(v.get('phone'))}%0AEmail: ${encodeURIComponent(v.get('email')||'Not provided')}%0AService: ${encodeURIComponent(v.get('service'))}%0AMessage: ${encodeURIComponent(v.get('message'))}`;window.open('https://wa.me/919599194828?text='+msg,'_blank','noopener,noreferrer')}
