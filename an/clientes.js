/* Araraquara News: rodízio de clientes no fim da matéria. Dados prontos pelo robô (galho "clientes"). Um cliente por página aberta. */
(function () {
  if (window.__anClientes || location.pathname.indexOf("/noticia/") !== 0) return;
  /* nada de anúncio em página de falecimento */
  if (/faleciment|falece|com-pesar|se-despede|nos-despedimos|velorio|sepultamento/.test(location.pathname)) return;
  window.__anClientes = true;
  /* busca os dados logo no começo, junto com a página */
  var dados = fetch("https://raw.githubusercontent.com/portalafricas-jpg/automacao-africas/clientes/clientes.json").then(function (r) { return r.json(); });
  function pronto() {
    var texto = document.getElementById("content");
    if (!texto) return;
    dados.then(function (d) {
        var l = d.clientes || [];
        if (!l.length) return;
        var n;
        try { n = parseInt(localStorage.getItem("an-cliente"), 10); } catch (e) {}
        n = isNaN(n) || n === undefined ? Math.floor(Math.random() * l.length) : (n + 1) % l.length;
        try { localStorage.setItem("an-cliente", n); } catch (e) {}
        var c = l[n];
        function el(t, css, txt) { var x = document.createElement(t); x.style.cssText = css; if (txt) x.textContent = txt; return x; }
        function link(css, txt) { var a = el("a", css + ";text-decoration:none", txt); a.href = c.link; a.target = "_blank"; a.rel = "sponsored noopener"; return a; }
        var caixa = el("div", "max-width:480px;margin:32px auto;clear:both;font-family:inherit");
        caixa.appendChild(el("div", "font-size:12px;letter-spacing:.5px;color:#777;margin-bottom:8px;text-transform:uppercase", "Publicidade · Parceiro do Araraquara News"));
        var cartao = el("div", "border:1px solid #ddd;border-radius:14px;overflow:hidden;background:#fff");
        var topo = link("display:flex;align-items:center;gap:12px;padding:12px;color:#111");
        var logo = el("img", "width:44px;height:44px;border-radius:50%;object-fit:cover;margin:0"); logo.src = c.logo; logo.alt = "";
        var nomes = el("div", "line-height:1.3");
        nomes.appendChild(el("div", "font-weight:700;font-size:17px;color:#111", c.nome));
        nomes.appendChild(el("div", "font-size:14px;color:#777", "@" + c.usuario));
        topo.appendChild(logo); topo.appendChild(nomes); cartao.appendChild(topo);
        var foto = link("display:block;position:relative;background:#f3f3f3");
        var img = el("img", "width:100%;max-height:480px;object-fit:contain;display:block;margin:0"); img.src = c.imagem; img.alt = "Publicação de " + c.nome + " no Instagram";
        foto.appendChild(img);
        if (c.video) foto.appendChild(el("span", "position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;font-size:28px;line-height:64px;text-align:center", "\u25B6"));
        cartao.appendChild(foto);
        var pe = el("div", "padding:14px");
        pe.appendChild(el("div", "font-size:16px;line-height:1.45;color:#222;margin-bottom:12px", c.texto));
        pe.appendChild(link("display:block;border:2px solid #dc1e26;color:#dc1e26;text-align:center;font-weight:700;padding:11px;border-radius:10px;font-size:16px", "Ver no Instagram"));
        var vende = el("a", "display:block;background:#dc1e26;color:#fff;text-align:center;font-weight:700;padding:13px;border-radius:10px;font-size:16px;margin-top:10px;text-decoration:none", "Divulgue sua loja aqui");
        vende.href = "https://wa.me/5516997907987?text=" + encodeURIComponent("Olá! Vi o anúncio no Araraquara News e quero divulgar minha loja.");
        vende.target = "_blank"; vende.rel = "noopener"; pe.appendChild(vende);
        cartao.appendChild(pe); caixa.appendChild(cartao);
        img.onerror = function () { caixa.remove(); };
        texto.appendChild(caixa);
      }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pronto); else pronto();
})();
