
let slides=document.querySelectorAll('.slide');let current=0,t;const music=document.getElementById('bg-music');
function iniciarApresentacao(){document.getElementById('start-screen').style.display='none';music.play().catch(()=>{});next();}
function show(i){slides[current].classList.remove('active');if(i>=slides.length-1){slides[i].classList.add('active');let v=document.getElementById('homenagem-video');music.pause();v.play();v.onended=end;current=i;return;}current=i;slides[current].classList.add('active');next();}
function next(){t=setTimeout(()=>show(current+1),6000);}
function end(){document.body.innerHTML='<div style="height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;color:white"><h1>Dona Geraldina ❤️</h1><p>Seu amor, sua fé e seu legado permanecerão para sempre em nossos corações.</p></div>';}
