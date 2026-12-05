(function(){
var t=document.querySelector('.navtoggle'),m=document.getElementById('menu');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
document.querySelectorAll('.dd').forEach(function(d){
var b=d.querySelector('.ddbtn');if(!b)return;
b.addEventListener('click',function(){
var c=d.classList.toggle('collapsed');d.classList.toggle('open',!c);
b.setAttribute('aria-expanded',c?'false':'true');
});
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.dd.open').forEach(function(d){d.classList.remove('open');d.classList.add('collapsed');});if(m)m.classList.remove('open');}});
})();
