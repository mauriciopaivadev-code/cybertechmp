/* Funcionamento da página. Para mudar preços, textos dos sistemas ou número, use config.js */

/* ===== LINKS DO WHATSAPP ===== */
const zap = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
document.querySelectorAll(".wa").forEach(a=>{a.href=zap(a.dataset.msg);a.target="_blank";a.rel="noopener"});

/* ===== PLANOS E MENSAGEM ENVIADA NO WHATSAPP ===== */
const planosDe=p=>p.preco?[ // serviço com um preço só
 {id:"unico", nome:"Serviço freelancer", preco:p.preco, detalhe:"Aplicação básica para celular ou Windows.", resumo:p.preco, sim:p.itens, nao:[]}
]:[
 {id:"unico", nome:"Valor único", preco:p.unico, detalhe:`Pagamento uma única vez, em até ${PARCELAS} no cartão.`,
  resumo:`${p.unico}, pagamento único`,
  sim:BENEFICIOS.unico.inclui, nao:BENEFICIOS.unico.naoInclui},
 {id:"mes", nome:"Mensal", preco:`${p.mensal}/mês`, detalhe:`Na contratação você paga só a adesão de ${p.adesao}. A primeira mensalidade vence 1 mês depois.`,
  resumo:`adesão de ${p.adesao} na contratação; ${p.mensal}/mês a partir do mês seguinte`,
  sim:BENEFICIOS.mensal.inclui, nao:BENEFICIOS.mensal.naoInclui}
];
const contratar=(pl,sis)=>zap(pl.nome==="Serviço freelancer"?`Olá! Quero contratar um serviço freelancer.\nServiço: ${sis}\nValor: ${pl.resumo}`:`Olá! Quero contratar um sistema.\nSistema: ${sis}\nPlano: ${pl.nome} (${pl.resumo})`);
const link=(pl,sis)=>`<a class="btn" target="_blank" rel="noopener" href="${contratar(pl,sis)}">${pl.nome==="Serviço freelancer"?"Contratar serviço":"Contratar plano "+pl.nome.toLowerCase()}</a>`;
const valoresDe=p=>p.preco?`<span class="valores"><span style="grid-column:1/-1"><small>Serviço freelancer</small><b>${p.preco}</b></span></span>`:`<span class="valores"><span><small>Valor único</small><b>${p.unico}</b><small>até ${PARCELAS} no cartão</small></span><span><small>Mensal</small><b>${p.mensal}</b><small>por mês, a partir do 2º mês. Na contratação, só a adesão de ${p.adesao}</small></span></span>`;

/* ===== MOLDURAS DE NOTEBOOK E CELULAR ===== */
const FORMATOS=["jpg","jpeg","png"];
function proximoFormato(img){ // tenta a mesma imagem em outro formato
  const n=+(img.dataset.f||0)+1;
  if(n>=FORMATOS.length)return;
  img.dataset.f=n;img.src=img.src.replace(/\.\w+$/,"."+FORMATOS[n]);
}
const tela=(src)=>`<span class="tela"><i></i><i></i><i></i></span><img src="${src}" alt="" hidden onerror="proximoFormato(this)" onload="this.previousElementSibling.remove();this.hidden=false">`;
const mockup=p=>`<span class="mock"><span class="note">${tela(`fotos/${p.pasta}/${p.pasta==="topo"?"topo":"capa"}.jpg`)}</span><span class="base"></span><span class="cel">${tela(`fotos/${p.pasta}/${p.pasta==="topo"?"topo-celular":"celular"}.jpg`)}</span></span>`;

/* ===== ÍCONES DAS FUNÇÕES ===== */
const ICONES=[
 [/aluno|cadastro/i,'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-8 16-8 16 0"/>'],
 [/mensal|venda|pagamento/i,'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
 [/turma|modalidade/i,'<path d="M4 5h16v16H4zM4 10h16M9 3v4M15 3v4"/>'],
 [/gradua|faixa/i,'<circle cx="12" cy="9" r="6"/><path d="M9 14l-2 8 5-3 5 3-2-8"/>'],
 [/card|menu/i,'<path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h4"/>'],
 [/preparo|acompanha/i,'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>']
];
const icone=t=>`<svg viewBox="0 0 24 24" aria-hidden="true">${(ICONES.find(x=>x[0].test(t))||[0,'<path d="M5 12l5 5 9-10"/>'])[1]}</svg>`;

/* ===== CARTÕES DOS SISTEMAS ===== */
const d = document.getElementById("detalhe");
PRODUTOS.forEach(p=>{
  const b=document.createElement("button");b.className="prod";
  b.innerHTML=`<span class="capa"><span class="selo">Imagem ilustrativa</span>${mockup(p)}</span><h3>${p.nome}</h3><p>${p.resumo}</p>${valoresDe(p)}<span class="mais">Ver detalhes e fotos</span>`;
  const nota=b.querySelector(".note img");nota.addEventListener("load",()=>b.querySelector(".selo").remove());
  b.onclick=()=>abrir(p);
  document.getElementById("lista").append(b);
});
document.getElementById("vitrine").innerHTML=mockup({pasta:"topo"});

/* ===== JANELA DE DETALHES E GALERIA ===== */
function abrir(p){
  d.innerHTML=`<div class="topo"><h3 id="titulo">${p.nome}</h3><button class="fechar">Fechar</button></div>
  <div class="corpo"><div><div class="palco"><img class="foto sem" src="img/emblema.png" alt="Fotos em breve">
  <button class="seta ant" aria-label="Foto anterior" hidden>‹</button><button class="seta prox" aria-label="Próxima foto" hidden>›</button><span class="conta">Fotos em breve</span></div><div class="minis"></div></div>
  <div><p>${p.resumo}</p><ul>${p.itens.map(i=>`<li>${icone(i)}${i}</li>`).join("")}</ul>
  </div></div><div class="planos janela">${planosDe(p).map(pl=>`<div class="plano ${pl.id}"><h3>${pl.nome}</h3><span class="preco">${pl.preco}</span><p>${pl.detalhe}</p><ul>${pl.sim.map(i=>`<li>${i}</li>`).join("")}${pl.nao.map(i=>`<li class="nao">${i}</li>`).join("")}</ul>${link(pl,p.nome)}</div>`).join("")}</div>`;
  const q=s=>d.querySelector(s), grande=q(".foto"), fotos=[];
  let atual=0;
  const mostrar=n=>{
    atual=(n+fotos.length)%fotos.length;
    grande.src=fotos[atual].src;grande.classList.remove("sem");grande.alt="Tela do sistema";
    q(".conta").textContent=`${atual+1} de ${fotos.length}`;
    fotos.forEach((f,k)=>f.mini.classList.toggle("ativa",k===atual));
    const m=fotos[atual].mini,t=m.parentElement;t.scrollTo({left:m.offsetLeft-t.clientWidth/2+m.clientWidth/2,behavior:"smooth"});
    d.querySelectorAll(".seta").forEach(s=>s.hidden=fotos.length<2);
  };
  /* carrega 1, 2, 3... em jpg, jpeg ou png, até faltar um número */
  const trilho=q(".minis");
  const carregar=(n,f=0)=>{
    const i=new Image();
    i.onerror=()=>{if(f+1<FORMATOS.length)carregar(n,f+1)};
    i.onload=()=>{
      if(!trilho.isConnected)return; // a janela já foi trocada
      const mini=document.createElement("button");mini.append(i);mini.setAttribute("aria-label","Ver foto "+n);trilho.append(mini);
      fotos.push({src:i.src,mini});
      mini.onclick=()=>mostrar(n-1);
      mostrar(atual);
      carregar(n+1);
    };
    i.src=`fotos/${p.pasta}/${n}.${FORMATOS[f]}`;
  };
  carregar(1);
  /* arrastar com o dedo no celular */
  let inicio=0;
  q(".palco").ontouchstart=e=>inicio=e.touches[0].clientX;
  q(".palco").ontouchend=e=>{const x=e.changedTouches[0].clientX-inicio;if(fotos.length&&Math.abs(x)>40)mostrar(atual+(x<0?1:-1))};
  q(".fechar").onclick=()=>d.close();
  q(".ant").onclick=()=>mostrar(atual-1);
  q(".prox").onclick=()=>mostrar(atual+1);
  d.onkeydown=e=>{if(fotos.length&&e.key==="ArrowLeft")mostrar(atual-1);if(fotos.length&&e.key==="ArrowRight")mostrar(atual+1)};
  d.showModal();
}
d.onclick=e=>{if(e.target===d)d.close()};

/* ===== ANO DO RODAPÉ E EFEITO 3D DOS CARTÕES ===== */
document.getElementById("ano").textContent=new Date().getFullYear();
if(matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches)
 document.querySelectorAll(".prod").forEach(c=>{
  c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   c.style.setProperty("--rx",(.5-y)*6+"deg");c.style.setProperty("--ry",(x-.5)*8+"deg");
   const k=c.querySelector(".capa"),q=k.getBoundingClientRect();
   k.style.setProperty("--x",e.clientX-q.left+"px");k.style.setProperty("--y",e.clientY-q.top+"px")};
  c.onpointerleave=()=>{c.style.removeProperty("--rx");c.style.removeProperty("--ry")};
 });
