(function(){
  if(window.__multi_jogos_iframes) return;
  window.__multi_jogos_iframes = true;

  const jogos = [
    'https://zombsroyale.io',
    'https://bonk.io',
    // mais URLs aqui
  ];
  const gatilho = 'lt00725';
  let buf = '';
  const janelas = [];
  let jaCriadas = false; // controla se os iframes já foram criados

  function criaJanela(url, i){
    const wrap = document.createElement('div');
    wrap.style.position = 'fixed';
    wrap.style.left = 50 + i*150 + 'px';
    wrap.style.top = 50 + i*50 + 'px';
    wrap.style.width = '800px';
    wrap.style.height = '600px';
    wrap.style.zIndex = 2147483646 + i;
    wrap.style.borderRadius = '8px';
    wrap.style.boxShadow = '0 12px 40px rgba(0,0,0,.6)';
    wrap.style.overflow = 'hidden';
    wrap.style.background = '#111';
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.fontFamily = 'system-ui,Segoe UI,Roboto,Arial';
    wrap.style.cursor = 'default';

    wrap.innerHTML = `
      <div class="cabecalho" style="height:34px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;background:linear-gradient(180deg, rgba(255,255,255,0.03), rgba(0,0,0,0.05));cursor:move;user-select:none;color:#eee;font-size:13px">
        <div class="titulo">LT 🫡</div>
      </div>
      <iframe src="${url}" style="flex:1;border:0;background:#000"></iframe>
      <div class="redim" style="width:28px;height:28px;position:absolute;right:0;bottom:0;cursor:nwse-resize;background:#555;border-radius:4px;"></div>
      <button class="fecha" style="position:absolute;top:6px;right:6px;z-index:2147483647;background:#d33;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">✕</button>
    `;
    document.documentElement.appendChild(wrap);
    janelas.push(wrap);

    wrap.querySelector('.fecha').addEventListener('click', ()=>{ wrap.style.display='none'; });

    // arrastar
    (function(){
      const cab = wrap.querySelector('.cabecalho');
      let drag=false, sx=0, sy=0, lx=0, ly=0;
      cab.addEventListener('mousedown', e=>{
        drag=true; sx=e.clientX; sy=e.clientY;
        const rect = wrap.getBoundingClientRect();
        lx=rect.left; ly=rect.top;
        wrap.style.transform='none';
        wrap.style.left=rect.left+'px';
        wrap.style.top=rect.top+'px';
        document.body.style.userSelect='none';
      });
      window.addEventListener('mousemove', e=>{
        if(!drag) return;
        wrap.style.left = (lx + e.clientX - sx)+'px';
        wrap.style.top  = (ly + e.clientY - sy)+'px';
      });
      window.addEventListener('mouseup', ()=>{ drag=false; document.body.style.userSelect=''; });
    })();

    // redimensionar
    (function(){
      const h = wrap.querySelector('.redim');
      let redim=false, sx=0, sy=0, sw=0, sh=0;
      h.addEventListener('mousedown', e=>{
        e.stopPropagation(); e.preventDefault();
        redim=true; sx=e.clientX; sy=e.clientY;
        const rect = wrap.getBoundingClientRect();
        sw=rect.width; sh=rect.height;
        document.body.style.userSelect='none';
      });
      window.addEventListener('mousemove', e=>{
        if(!redim) return;
        wrap.style.width  = Math.max(300, sw + e.clientX - sx)+'px';
        wrap.style.height = Math.max(200, sh + e.clientY - sy)+'px';
      });
      window.addEventListener('mouseup', ()=>{ redim=false; document.body.style.userSelect=''; });
    })();
  }

  window.addEventListener('keydown', e=>{
    buf += e.key.toLowerCase();
    if(buf.length > gatilho.length) buf = buf.slice(-gatilho.length);

    if(buf === gatilho){
      // se ainda não criou, cria todas
      if(!jaCriadas){
        jogos.forEach((url,i)=> criaJanela(url,i));
        jaCriadas = true;
      } else {
        // alterna visibilidade
        const algumaVisivel = janelas.some(f => f.style.display !== 'none');
        janelas.forEach(f => f.style.display = algumaVisivel ? 'none' : 'flex');
      }
      buf = '';
    }
  });
})();
