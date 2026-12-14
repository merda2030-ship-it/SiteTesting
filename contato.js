// Preencha seus contatos aqui. Em branco, o bloco aparece sem link.
// whatsapp: só números, com 55 e DDD. instagram: link completo do perfil.
(()=>{
const c={whatsapp:"",instagram:"",email:"",horario:""};
const url={whatsapp:v=>"https://wa.me/"+v,instagram:v=>v,email:v=>"mailto:"+v};
document.querySelectorAll("[data-contact]").forEach(el=>{const k=el.dataset.contact,v=c[k];if(!v)return;el.hidden=false;if(url[k])el.href=url[k](v);const t=el.querySelector(".value");if(t&&(k==="email"||k==="horario"))t.textContent=v});
})();
