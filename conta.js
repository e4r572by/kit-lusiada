/* Kit do Estudante Lusíada: contas de aluno (Supabase) */
(() => {
  const SB_URL = "https://glfvszvveduessufixii.supabase.co";
  const SB_KEY = "sb_publishable_eKvgjd4Y1-zX0xp-l-ZI-w_XGbAE4K0";
  const BASE = new URL(".", document.currentScript.src).href;
  if (!window.supabase?.createClient) return;
  const sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });

  const css = `
  .kc-btn{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid rgb(217 180 74/.6);background:rgb(255 255 255/.06);color:#f3dc93;font:700 14px "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer;white-space:nowrap}
  .kc-btn.in{background:linear-gradient(135deg,#f3dc93,#d4a838 55%,#b98a22);color:#1a1305;border:0}
  .kc-btn svg{width:18px;height:18px}
  .kc-fix{position:fixed;top:12px;right:12px;z-index:50;box-shadow:0 8px 24px rgb(0 0 0/.3);background:#0b1f3a}
  nav .kc-btn{margin-left:14px}
  .kc-ov{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:rgb(3 10 22/.72);backdrop-filter:blur(4px)}
  .kc-ov[hidden]{display:none}
  .kc-box{position:relative;width:min(420px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:26px 24px 22px;border-radius:24px;background:#0b1f3a;color:#e6ecf6;border:1px solid rgb(217 180 74/.45);box-shadow:0 30px 80px rgb(0 0 0/.55);font:400 15px/1.5 "Plus Jakarta Sans",system-ui,sans-serif}
  .kc-box h2{margin:0 0 4px;font:italic 700 26px/1.2 "Playfair Display",Georgia,serif;color:#fff}
  .kc-box .kc-sub{margin:0 0 18px;color:#c9d4e6;font-size:14px}
  .kc-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border:0;border-radius:50%;background:none;color:#c9d4e6;font-size:24px;cursor:pointer}
  .kc-tabs{display:flex;gap:6px;margin:0 0 18px;padding:4px;border-radius:999px;background:rgb(255 255 255/.06)}
  .kc-tabs button{flex:1;min-height:38px;border:0;border-radius:999px;background:none;color:#c9d4e6;font:700 14px inherit;font-family:inherit;cursor:pointer}
  .kc-tabs button[aria-selected=true]{background:linear-gradient(135deg,#f3dc93,#d4a838 55%,#b98a22);color:#1a1305}
  .kc-f{display:grid;gap:12px}
  .kc-f label{display:grid;gap:5px;font-size:13px;font-weight:600;color:#d4dceb}
  .kc-f input[type=text],.kc-f input[type=email],.kc-f input[type=password]{min-height:46px;padding:0 14px;border-radius:12px;border:1px solid rgb(255 255 255/.18);background:rgb(255 255 255/.06);color:#fff;font:400 16px inherit;font-family:inherit}
  .kc-f input:focus{outline:2px solid #e3c46a;outline-offset:1px}
  .kc-ck{display:flex!important;grid-template-columns:none!important;align-items:flex-start;gap:10px!important;font-weight:400!important;line-height:1.45}
  .kc-ck input{margin-top:3px;width:18px;height:18px;accent-color:#d4a838;flex:0 0 auto}
  .kc-box a{color:#f3dc93}
  .kc-go{min-height:48px;border:0;border-radius:999px;background:linear-gradient(135deg,#f3dc93,#d4a838 55%,#b98a22);color:#1a1305;font:700 15px inherit;font-family:inherit;cursor:pointer;margin-top:4px}
  .kc-go:disabled{opacity:.6;cursor:wait}
  .kc-ln{border:0;background:none;color:#f3dc93;font:600 13.5px inherit;font-family:inherit;text-decoration:underline;cursor:pointer;padding:6px 0;justify-self:start}
  .kc-msg{margin:0;padding:10px 12px;border-radius:12px;font-size:14px}
  .kc-msg.ok{background:rgb(74 222 128/.12);border:1px solid rgb(74 222 128/.4);color:#d1fadf}
  .kc-msg.err{background:rgb(229 72 77/.14);border:1px solid rgb(229 72 77/.45);color:#ffd9da}
  .kc-msg:empty{display:none}
  .kc-card{padding:14px;border-radius:16px;background:rgb(255 255 255/.05);border:1px solid rgb(255 255 255/.1);margin-bottom:14px}
  .kc-card b{display:block;color:#fff;font-size:16px}
  .kc-card span{color:#c9d4e6;font-size:14px;word-break:break-all}
  .kc-row{display:flex;gap:8px;flex-wrap:wrap}
  .kc-row button{flex:1}
  .kc-sec{min-height:46px;border-radius:999px;border:1px solid rgb(217 180 74/.6);background:none;color:#f3dc93;font:700 14px inherit;font-family:inherit;cursor:pointer}
  .kc-del{border-color:rgb(229 72 77/.6);color:#ffb3b5}
  .kc-f select{min-height:46px;padding:0 12px;border-radius:12px;border:1px solid rgb(255 255 255/.18);background:#132a4a;color:#fff;font:400 16px inherit;font-family:inherit}
  .kc-f select:focus{outline:2px solid #e3c46a;outline-offset:1px}
  .kc-perfil{margin-bottom:14px;padding:14px;border-radius:16px;background:rgb(255 255 255/.04);border:1px solid rgb(255 255 255/.1)}
  .kc-sh{font:700 12px/1.2 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#e3c46a}
  .kc-card .kc-ca{display:block;margin-top:4px;color:#f3dc93;font-weight:600}
  .kc-chips{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}
  .kc-chips li{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 12px;border-radius:12px;background:rgb(255 255 255/.06);font-size:14px}
  .kc-chips li{flex-wrap:wrap}.kc-chips li span{flex:1}.kc-chips .kc-tg{flex-basis:100%;display:flex;gap:6px;margin-top:2px}.kc-chips .kc-tg select{flex:1;min-width:0;padding:6px 8px;border-radius:10px;border:1px solid rgb(255 255 255/.15);background:#0f2140;color:#fff;font:inherit;font-size:13px}
  .kc-chips small{color:#e3c46a;font-weight:700;margin-left:4px}
  .kc-chips button{width:30px;height:30px;border:0;border-radius:50%;background:rgb(255 255 255/.1);color:#fff;font-size:18px;cursor:pointer}
  .kc-ano{border-radius:14px;background:rgb(255 255 255/.04);border:1px solid rgb(255 255 255/.1);padding:4px 12px}
  .kc-ano summary{cursor:pointer;padding:8px 0;font-weight:700;color:#f3dc93}
  .kc-ano .kc-ck{padding:6px 0;font-size:14px}
  .kc-tit{display:inline-block!important;margin-bottom:6px;padding:3px 10px;border-radius:999px;background:linear-gradient(135deg,#f3dc93,#d4a838 55%,#b98a22);color:#1a1305!important;font-size:12px!important;font-weight:800;letter-spacing:.02em}
  .kc-hello{display:inline-flex;align-items:center;gap:10px;margin:0 0 16px;padding:8px 16px 8px 8px;border-radius:999px;background:rgb(217 180 74/.14);border:1px solid rgb(217 180 74/.5);color:#f6e7c1;font:italic 600 17px "Playfair Display",Georgia,serif}
  .kc-hello[hidden]{display:none}
  .kc-hello b{color:#f3dc93}
  .kc-hello .kc-star{width:30px;height:30px;flex:0 0 30px;font-size:15px;font-style:normal}
  .kc-star{width:40px;height:40px;flex:0 0 40px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#f3dc93,#d4a838 55%,#b98a22);color:#1a1305;font-size:20px}
  .kc-box.kc-wide{width:min(920px,100%)}
  .kc-cols{display:grid;gap:14px}
  @media(min-width:780px){.kc-cols{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);align-items:start}}
  .kc-cols .kc-perfil{margin-bottom:0}.kc-col{display:grid;gap:14px;align-content:start}
  .kc-cads{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}
  .kc-cads li{padding:9px 10px 9px 12px;border-radius:12px;background:rgb(255 255 255/.06);font-size:14px}
  .kc-cads li>span{display:block;color:#fff;font-weight:600;margin-bottom:6px}
  .kc-cads .kc-tg,.kc-chips .kc-tg{display:flex;gap:6px}
  .kc-cads select,.kc-chips .kc-tg select{flex:1;min-width:0;padding:6px 8px;border-radius:10px;border:1px solid rgb(255 255 255/.15);background:#0f2140;color:#fff;font:inherit;font-size:13px}
  .kc-btn{position:relative}.kc-dot{position:absolute;top:-3px;right:-3px;width:12px;height:12px;border-radius:50%;background:#e5484d;border:2px solid #0b1f3a}
  .kc-note{margin:14px 0 0;color:#97a6bf;font-size:12.5px}
  @media(max-width:600px){nav .kc-btn{margin-left:0;min-height:36px;padding:0 12px;font-size:13px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "kc-btn"; btn.innerHTML = icon + "<span>Entrar</span>";
  const nav = document.querySelector("nav.top");
  if (nav) nav.appendChild(btn); else { btn.classList.add("kc-fix"); document.body.appendChild(btn); }

  const ov = document.createElement("div"); ov.className = "kc-ov"; ov.hidden = true;
  ov.innerHTML = '<div class="kc-box" role="dialog" aria-modal="true" aria-labelledby="kcT"><button type="button" class="kc-x" aria-label="Fechar">×</button><div id="kcBody"></div></div>';
  document.body.appendChild(ov);
  const body = ov.querySelector("#kcBody");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const close = () => { ov.hidden = true; };
  ov.querySelector(".kc-x").onclick = close;
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !ov.hidden) close(); });

  const ERR = m => {
    m = String(m || "");
    if (/invalid login/i.test(m)) return "Email ou palavra-passe errados.";
    if (/not confirmed/i.test(m)) return "Ainda não confirmaste a conta. Abre o email que te enviámos e carrega no link.";
    if (/already registered|already been registered/i.test(m)) return "Já existe uma conta com este email. Experimenta entrar.";
    if (/at least|password should/i.test(m)) return "A palavra-passe tem de ter pelo menos 8 caracteres.";
    if (/rate limit|too many/i.test(m)) return "Demasiados pedidos seguidos. Espera um pouco e tenta outra vez.";
    if (/not authorized/i.test(m)) return "De momento não conseguimos enviar emails para este endereço. Tenta mais tarde.";
    if (/valid email|invalid.*email/i.test(m)) return "Esse email não parece válido.";
    if (/fetch|network/i.test(m)) return "Sem ligação. Verifica a internet e tenta outra vez.";
    return "Algo correu mal. Tenta outra vez daqui a pouco.";
  };
  const PRIV = BASE + "privacidade/";
  let user = null, nome = "", curso = "", ano = null, atraso = [], titulo = "", turma = "", otg = "", pc = {}, anoLet = "";
  const carregarJS = (nome, test) => test() ? Promise.resolve() : new Promise(res => { const sc = document.createElement("script"); sc.src = BASE + nome; sc.onload = res; sc.onerror = res; document.head.appendChild(sc); });
  const carregarDir = () => carregarJS("direito.js", () => window.DIREITO);
  const nzc = x => String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^Opção [IVX0-9]* ?· ?/i, "").replace(/[^a-z0-9]+/gi, " ").trim().toLowerCase();
  const TURMAS = ["A","B","C","BB"];
  function gruposOT(cu, a, cad){
    if (cu !== "Direito" || !window.DIREITO) return [];
    const set = new Set();
    (window.DIREITO.ot[a] || []).forEach(([c, d, h]) => { if (nzc(c) !== nzc(cad)) return;
      String(h).replace(/OT([A-Z])(\d+)\s+a\s+OT([A-Z])(\d+)/g, (_, x, i, y, j) => { for (let k = +i; k <= +j; k++) set.add("OT" + x + k); return ""; });
      (String(h).match(/OT[A-Z]\d+/g) || []).forEach(g => set.add(g)); });
    return [...set].sort();
  }
  function selT(attr, val, label){ return `<select ${attr} aria-label="${esc(label)}"><option value="">A minha turma</option>${TURMAS.concat(val && !TURMAS.includes(val) ? [val] : []).map(t => `<option value="${esc(t)}"${val === t ? " selected" : ""}>Turma ${esc(t)}</option>`).join("")}</select>`; }
  function selG(attr, val, gs, tEf, label){
    if (!gs.length) return "";
    const auto = String(tEf || "").toUpperCase() === "BB" && gs.includes("OTB5") ? "OTB5" : "todos";
    return `<select ${attr} aria-label="${esc(label)}"><option value="">OT: automático (${auto})</option><option value="todos"${val === "todos" ? " selected" : ""}>OT: todos os grupos</option>${gs.map(g => `<option${val === g ? " selected" : ""}>${g}</option>`).join("")}</select>`;
  }
  let cadNomes = [];
  function cadList(cu, an, tu){
    const box = document.getElementById("kcCad"); if (!box) return;
    if (!cu || !an){ cadNomes = []; box.innerHTML = '<p class="kc-note" style="margin:8px 0 0">Escolhe o curso e o ano, e aparecem aqui as tuas cadeiras.</p>'; return; }
    const a = String(an), nomes = new Set(((window.FREQ || {})[cu]?.[a] || []).map(r => r[0]));
    if (cu === "Direito") (window.DIREITO?.ot[a] || []).forEach(r => { if (![...nomes].some(n => nzc(n) === nzc(r[0]))) nomes.add(r[0]); });
    cadNomes = [...nomes].sort((x, y) => x.localeCompare(y, "pt"));
    if (!cadNomes.length){ box.innerHTML = '<p class="kc-note" style="margin:8px 0 0">Ainda não temos a lista de cadeiras deste curso e ano.</p>'; return; }
    box.innerHTML = `<ul class="kc-cads">${cadNomes.map((c, i) => { const v = pc[c] || {}; return `<li><span>${esc(c)}</span><div class="kc-tg">${selT(`data-pct="${i}"`, v.t, "Turma em " + c)}${selG(`data-pcg="${i}"`, v.g, gruposOT(cu, a, c), v.t || tu, "Grupo de OT em " + c)}</div></li>`; }).join("")}</ul>`;
    box.querySelectorAll("[data-pct],[data-pcg]").forEach(sl => sl.onchange = () => {
      const c = cadNomes[Number(sl.dataset.pct ?? sl.dataset.pcg)], k = sl.dataset.pct != null ? "t" : "g", v = { ...(pc[c] || {}) };
      if (sl.value) v[k] = sl.value; else delete v[k];
      if (Object.keys(v).length) pc[c] = v; else delete pc[c];
      if (k === "t") cadList(cu, an, tu);
      const m = document.getElementById("kcM3"); if (m){ m.textContent = "Carrega em «Guardar perfil» para guardar."; m.className = "kc-msg err"; }
    });
  }
  const carregarFreq = () => window.FREQ ? Promise.resolve() : new Promise(res => { const sc = document.createElement("script"); sc.src = BASE + "frequencias.js"; sc.onload = res; sc.onerror = res; document.head.appendChild(sc); });
  const CURSOS = ["Arquitetura","Artes e Comunicação Multimédia","Design","Direito","Economia","Engenharia Informática","Gestão das Organizações Desportivas","Gestão de Empresas","Gestão de Recursos Humanos","Gestão do Turismo","Jazz e Música Moderna","Marketing","Psicologia","Relações Internacionais","Serviço Social","Outro curso"];

  // Atualização do perfil no fim do ano letivo: pede a partir do dia a seguir ao último exame da 2.ª época,
  // até "ate" (início das aulas + 2 semanas). Com ate = null, continua a pedir até a pessoa atualizar.
  const RENOVA = { ano: "2027/2028", de: "2027-07-24", ate: null };
  const hojeISO = () => { let t = ""; try{ t = localStorage.getItem("kc-teste-data") || ""; }catch(e){} if (/^\d{4}-\d\d-\d\d$/.test(t)) return t; const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const emRenovacao = () => { const h = hojeISO(); return h >= RENOVA.de && (!RENOVA.ate || h <= RENOVA.ate); };
  const falta = () => !!user && emRenovacao() && anoLet !== RENOVA.ano;
  function show(view, msg, ok){
    let h = "";
    if (view === "renovar"){
      h = `<h2 id="kcT">Novo ano letivo! 🎓</h2><p class="kc-sub">O ano letivo terminou. Atualiza o teu perfil para o site te mostrar as datas certas no ${esc(RENOVA.ano)}.</p>
      <div class="kc-perfil"><div class="kc-sh">O que confirmar</div><ul style="margin:10px 0 0;padding-left:18px;line-height:1.7;font-size:14px"><li>O ano em que estás agora</li><li>A tua turma</li><li>A turma e o grupo de OT de cada cadeira</li><li>As cadeiras em atraso</li></ul></div>
      <div class="kc-f"><button type="button" class="kc-go" id="kcRen">Atualizar o meu perfil</button><button type="button" class="kc-ln" id="kcLater">Agora não</button></div>
      <p class="kc-note">Vamos continuar a lembrar-te sempre que entrares, até atualizares.</p>`;
    } else if (view === "conta"){
      h = `${falta() ? '<p class="kc-msg err" style="margin:0 40px 12px 0">🎓 Novo ano letivo: confirma o ano, a turma e as cadeiras, e carrega em «Guardar perfil», mesmo que esteja tudo igual.</p>' : ""}<h2 id="kcT">Olá, ${esc(titulo ? titulo.split(" ")[0] + " " + (nome || "").split(" ")[0] : nome || "colega")}!</h2><p class="kc-sub">As tuas cadeiras, faltas e notas ficam guardadas nesta conta, em qualquer telemóvel ou computador.</p>
      <div class="kc-cols"><div class="kc-col">
      <div class="kc-card" style="margin:0">${titulo ? `<span class="kc-tit">★ ${esc(titulo)}</span>` : ""}<b>${esc(nome)}</b><span>${esc(user?.email)}</span>${curso ? `<span class="kc-ca">${esc(curso)}${ano ? " · " + ano + ".º ano" : ""}${turma ? " · Turma " + esc(turma) : ""}</span>` : ""}</div>
      <form class="kc-f kc-perfil" id="kcF">
        <div class="kc-sh">O meu perfil</div>
        <label>Nome<input type="text" id="kcN" maxlength="80" value="${esc(nome)}" required></label>
        <label>Curso<select id="kcCu"><option value="">Escolhe o teu curso</option>${CURSOS.map(c => `<option${c === curso ? " selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
        <label>Ano<select id="kcAn"><option value="">Escolhe o ano</option>${[1,2,3,4,5].map(n => `<option value="${n}"${n === ano ? " selected" : ""}>${n}.º ano</option>`).join("")}</select></label>
        <label>Turma<input type="text" id="kcTu" maxlength="6" list="kcTuL" placeholder="Ex.: A ou BB" value="${esc(turma)}" autocomplete="off" style="text-transform:uppercase"><datalist id="kcTuL"><option value="A"><option value="B"><option value="C"><option value="BB"></datalist></label>
        <p class="kc-msg ${ok ? "ok" : "err"}" id="kcM">${esc(msg || "")}</p>
        <button class="kc-go" type="submit">Guardar perfil</button>
      </form>
      <div class="kc-row"><button type="button" class="kc-sec" id="kcOut">Terminar sessão</button><button type="button" class="kc-sec kc-del" id="kcDel">Apagar conta</button></div>
      <p class="kc-note" style="margin:0"><a href="${PRIV}">Aviso de privacidade</a></p>
      </div><div class="kc-col">
      <div class="kc-perfil">
        <div class="kc-sh">As minhas cadeiras</div>
        <p class="kc-note" style="margin:6px 0 0">Escolhe a turma e o grupo de OT de cada cadeira. Por defeito fica a tua turma, e com a turma BB o grupo de OT é o OTB5.</p>
        <div id="kcCad"></div>
        <p class="kc-msg" id="kcM3" style="margin-top:8px"></p>
        <button class="kc-go" type="submit" form="kcF" style="width:100%;margin-top:10px">Guardar perfil</button>
      </div>
      <div class="kc-perfil kc-at">
        <div class="kc-sh">Cadeiras em atraso</div>
        ${atraso.length ? `<ul class="kc-chips">${atraso.map((x, i) => `<li><span>${esc(x.c)} <small>${x.a}.º ano</small></span><button type="button" data-rmat="${i}" aria-label="Tirar ${esc(x.c)}">×</button><div class="kc-tg">${selT(`data-att="${i}"`, x.t, "Turma em " + x.c)}${selG(`data-atg="${i}"`, x.g, gruposOT(curso, String(x.a), x.c), x.t || turma, "Grupo de OT em " + x.c)}</div></li>`).join("")}</ul>` : `<p class="kc-note" style="margin:8px 0 0">Tens cadeiras de anos anteriores por fazer? Junta-as e as datas delas aparecem na tua agenda.</p>`}
        ${atraso.length ? '<p class="kc-note" style="margin:8px 0 0">Também aqui escolhes a turma e o grupo de OT de cada cadeira. Muda logo, sem precisares de guardar.</p><p class="kc-msg" id="kcM2"></p>' : ""}<button type="button" class="kc-sec" id="kcAt" style="width:100%;margin-top:10px">${atraso.length ? "Mudar cadeiras em atraso" : "Adicionar cadeiras em atraso"}</button>
      </div>
      </div></div>`;
    } else if (view === "atraso"){
      const F = (window.FREQ || {})[curso] || {}, anos = Object.keys(F).sort();
      const sel = new Set(atraso.map(x => x.a + "|" + x.c));
      h = `<h2 id="kcT">Cadeiras em atraso</h2><p class="kc-sub">Marca as cadeiras que ainda tens por fazer. As frequências, os exames e as orais delas passam a aparecer na tua agenda.</p>
      <form class="kc-f" id="kcF">${curso ? (anos.length ? anos.map(a => `<details class="kc-ano"${Number(a) < (ano || 99) ? " open" : ""}><summary>${a}.º ano</summary>${[...new Set(F[a].map(r => r[0]))].sort((x, y) => x.localeCompare(y, "pt")).map(c => `<label class="kc-ck"><input type="checkbox" value="${esc(a + "|" + c)}"${sel.has(a + "|" + c) ? " checked" : ""}><span>${esc(c)}</span></label>`).join("")}</details>`).join("") : '<p class="kc-msg err">Ainda não temos a lista de cadeiras do teu curso.</p>') : '<p class="kc-msg err">Escolhe primeiro o teu curso no perfil.</p>'}
      <p class="kc-msg ${ok ? "ok" : "err"}" id="kcM">${esc(msg || "")}</p>
      ${curso && anos.length ? '<button class="kc-go" type="submit">Guardar cadeiras</button>' : ""}<button type="button" class="kc-ln" id="kcBack">Voltar ao perfil</button></form>`;
    } else if (view === "apagar"){
      h = `<h2 id="kcT">Apagar conta</h2><p class="kc-sub">A conta e todos os dados guardados nela são apagados de vez. Não dá para voltar atrás.</p>
      <form class="kc-f" id="kcF"><label>Para confirmar, escreve APAGAR<input type="text" id="kcC" autocomplete="off" required></label>
      <p class="kc-msg err" id="kcM">${esc(msg || "")}</p><button class="kc-go" type="submit">Apagar a minha conta</button><button type="button" class="kc-ln" id="kcBack">Cancelar</button></form>`;
    } else if (view === "nova"){
      h = `<h2 id="kcT">Nova palavra-passe</h2><p class="kc-sub">Escolhe uma palavra-passe nova para a tua conta.</p>
      <form class="kc-f" id="kcF"><label>Nova palavra-passe<input type="password" id="kcP" minlength="8" autocomplete="new-password" required></label>
      <p class="kc-msg ${ok ? "ok" : "err"}" id="kcM">${esc(msg || "")}</p><button class="kc-go" type="submit">Guardar</button></form>`;
    } else if (view === "esqueci"){
      h = `<h2 id="kcT">Recuperar palavra-passe</h2><p class="kc-sub">Escreve o email da tua conta e enviamos-te um link para escolheres uma palavra-passe nova.</p>
      <form class="kc-f" id="kcF"><label>Email<input type="email" id="kcE" autocomplete="email" required></label>
      <p class="kc-msg ${ok ? "ok" : "err"}" id="kcM">${esc(msg || "")}</p><button class="kc-go" type="submit">Enviar link</button><button type="button" class="kc-ln" id="kcBack">Voltar a entrar</button></form>`;
    } else {
      const reg = view === "criar";
      h = `<h2 id="kcT">${reg ? "Criar conta" : "Entrar"}</h2><p class="kc-sub">Com conta, as tuas cadeiras, faltas e notas ficam guardadas. Sem conta, o site funciona na mesma.</p>
      <div class="kc-tabs" role="tablist"><button type="button" role="tab" aria-selected="${!reg}" data-v="entrar">Entrar</button><button type="button" role="tab" aria-selected="${reg}" data-v="criar">Criar conta</button></div>
      <form class="kc-f" id="kcF">
        ${reg ? '<label>Nome<input type="text" id="kcN" maxlength="80" autocomplete="name" required></label>' : ""}
        <label>Email${reg ? " pessoal" : ""}<input type="email" id="kcE" autocomplete="email" required></label>
        <label>Palavra-passe<input type="password" id="kcP" minlength="${reg ? 8 : 1}" autocomplete="${reg ? "new-password" : "current-password"}" required></label>
        ${reg ? `<label class="kc-ck"><input type="checkbox" id="kcOk" required><span>Li o <a href="${PRIV}" target="_blank" rel="noopener">aviso de privacidade</a> e aceito que os meus dados fiquem guardados para usar o Kit do Estudante.</span></label>` : ""}
        <p class="kc-msg ${ok ? "ok" : "err"}" id="kcM">${esc(msg || "")}</p>
        <button class="kc-go" type="submit">${reg ? "Criar conta" : "Entrar"}</button>
        ${reg ? "" : '<button type="button" class="kc-ln" id="kcFg">Esqueci-me da palavra-passe</button>'}
      </form>`;
    }
    body.innerHTML = h; ov.hidden = false;
    const $ = id => body.querySelector("#" + id);
    body.querySelectorAll(".kc-tabs button").forEach(b => b.onclick = () => show(b.dataset.v));
    if ($("kcFg")) $("kcFg").onclick = () => show("esqueci");
    if ($("kcBack")) $("kcBack").onclick = () => show(view === "apagar" || view === "atraso" ? "conta" : "entrar");
    ov.querySelector(".kc-box").classList.toggle("kc-wide", view === "conta");
    if (view === "conta"){
      const pinta = () => cadList($("kcCu").value, $("kcAn").value, $("kcTu").value.trim().toUpperCase());
      pinta(); Promise.all([carregarFreq(), carregarDir()]).then(() => { if ($("kcCad")) pinta(); });
      $("kcCu").addEventListener("change", pinta); $("kcAn").addEventListener("change", pinta); $("kcTu").addEventListener("input", pinta);
    }
    if ($("kcRen")) $("kcRen").onclick = async () => { await Promise.all([carregarFreq(), carregarDir()]); show("conta"); };
    if ($("kcLater")) $("kcLater").onclick = () => close();
    if ($("kcAt")) $("kcAt").onclick = async () => { await carregarFreq(); show("atraso"); };
    body.querySelectorAll("[data-rmat]").forEach(b => b.onclick = async () => {
      const novo = atraso.filter((_, i) => i !== Number(b.dataset.rmat));
      const { error } = await sb.from("perfis").update({ atraso: novo }).eq("id", user.id);
      if (error){ show("conta", ERR(error.message)); return; }
      atraso = novo; avisar(); show("conta", "Cadeira retirada.", true);
    });
    body.querySelectorAll("[data-att],[data-atg]").forEach(sl => sl.onchange = async () => {
      const i = Number(sl.dataset.att ?? sl.dataset.atg), k = sl.dataset.att != null ? "t" : "g";
      const novo = atraso.map((x, j) => { if (j !== i) return x; const y = { ...x }; if (sl.value) y[k] = sl.value; else delete y[k]; return y; });
      const { error } = await sb.from("perfis").update({ atraso: novo }).eq("id", user.id);
      if (error){ show("conta", ERR(error.message)); return; }
      atraso = novo; avisar(); if (k === "t"){ show("conta"); return; } const m = $("kcM2"); if (m){ m.textContent = "Guardado."; m.className = "kc-msg ok"; }
    });
    if ($("kcOut")) $("kcOut").onclick = async () => { await sb.auth.signOut(); close(); };
    if ($("kcDel")) $("kcDel").onclick = () => show("apagar");
    const f = $("kcF"); if (!f) return;
    const first = f.querySelector("input"); if (first) setTimeout(() => first.focus(), 30);
    f.onsubmit = async e => {
      e.preventDefault();
      const go = f.querySelector(".kc-go"); go.disabled = true; $("kcM").textContent = "";
      try{
        if (view === "criar"){
          const n = $("kcN").value.trim();
          const { data, error } = await sb.auth.signUp({ email: $("kcE").value.trim(), password: $("kcP").value, options: { data: { nome: n }, emailRedirectTo: BASE } });
          if (error) throw error;
          if (data.session) { close(); return; }
          show("entrar", "Conta criada! Enviámos-te um email: carrega no link para a confirmar e depois entra aqui.", true); return;
        }
        if (view === "entrar"){
          const { error } = await sb.auth.signInWithPassword({ email: $("kcE").value.trim(), password: $("kcP").value });
          if (error) throw error; close(); return;
        }
        if (view === "esqueci"){
          const { error } = await sb.auth.resetPasswordForEmail($("kcE").value.trim(), { redirectTo: BASE });
          if (error) throw error;
          show("esqueci", "Se existir uma conta com esse email, vais receber um link daqui a pouco.", true); return;
        }
        if (view === "nova"){
          const { error } = await sb.auth.updateUser({ password: $("kcP").value });
          if (error) throw error;
          show("conta", "Palavra-passe alterada.", true); return;
        }
        if (view === "conta"){
          const n = $("kcN").value.trim(), cu = $("kcCu").value || null, an = $("kcAn").value ? Number($("kcAn").value) : null, tu = $("kcTu").value.trim().toUpperCase().replace(/^TURMA\s*/, "").slice(0, 6) || null
          if (!n){ $("kcM").textContent = "Escreve o teu nome."; go.disabled = false; return; }
          const { error } = await sb.from("perfis").update(Object.assign({ nome: n, curso: cu, ano: an, turma: tu, ot_grupo: null, por_cadeira: pc }, emRenovacao() ? { ano_letivo: RENOVA.ano } : {})).eq("id", user.id);
          if (error) throw error;
          nome = n; curso = cu || ""; ano = an; turma = tu || ""; otg = ""; if (emRenovacao()) anoLet = RENOVA.ano; pintarBotao(); avisar();
          show("conta", "Perfil guardado.", true); return;
        }
        if (view === "atraso"){
          const novo = [...f.querySelectorAll("input[type=checkbox]:checked")].map(i => { const k = i.value.indexOf("|"); const a = Number(i.value.slice(0, k)), c = i.value.slice(k + 1), old = atraso.find(x => x.a === a && x.c === c); return old ? { ...old } : { a, c }; }).slice(0, 60);
          const { error } = await sb.from("perfis").update({ atraso: novo }).eq("id", user.id);
          if (error) throw error;
          atraso = novo; avisar();
          show("conta", novo.length ? "Cadeiras em atraso guardadas." : "Sem cadeiras em atraso.", true); return;
        }
        if (view === "apagar"){
          if ($("kcC").value.trim().toUpperCase() !== "APAGAR"){ $("kcM").textContent = "Escreve APAGAR para confirmar."; go.disabled = false; return; }
          const { error } = await sb.rpc("apagar_minha_conta");
          if (error) throw error;
          await sb.auth.signOut(); limparLocal();
          show("entrar", "A tua conta e os teus dados foram apagados.", true); return;
        }
      }catch(err){ $("kcM").textContent = ERR(err?.message); go.disabled = false; }
    };
  }
  btn.onclick = () => show(user ? "conta" : "entrar");

  /* dados das ferramentas */
  const LIG = [];
  const timers = {};
  function guardar(chave, valor){
    if (!user) return;
    clearTimeout(timers[chave]);
    timers[chave] = setTimeout(async () => {
      await sb.from("dados").upsert({ user_id: user.id, chave, valor, atualizado_em: new Date().toISOString() });
    }, 700);
  }
  async function sincronizar(){
    for (const l of LIG){
      const { data, error } = await sb.from("dados").select("valor").eq("chave", l.chave).maybeSingle();
      if (error) continue;
      if (data && data.valor) l.aplicar(data.valor); else guardar(l.chave, l.obter());
    }
  }
  function limparLocal(){ LIG.forEach(l => l.limpar && l.limpar()); }
  function ligar(chave, obter, aplicar, limpar){ const l = { chave, obter, aplicar, limpar }; LIG.push(l); if (user) sincronizar(); }

  function boasVindas(){
    const el = document.getElementById("kitHello"); if (!el) return;
    el.innerHTML = `<span class="kc-star">★</span><span>Bem-vindo(a), <b>${esc(titulo || "estudante")}</b>!</span>`; el.hidden = false;
  }
  function pintarBotao(){ btn.classList.add("in"); btn.innerHTML = icon + "<span>" + esc((nome || "A minha conta").split(" ")[0]) + "</span>" + (falta() ? '<i class="kc-dot" title="Atualiza o teu perfil"></i>' : ""); }
  function avisar(){ window.dispatchEvent(new CustomEvent("kitconta", { detail: { user, nome, curso, ano, atraso, turma, otg, pc } })); }
  async function aoMudar(u){
    const antes = user?.id; user = u || null;
    if (user){
      const { data } = await sb.from("perfis").select("nome,curso,ano,atraso,titulo,turma,ot_grupo,por_cadeira,ano_letivo").eq("id", user.id).maybeSingle();
      nome = data?.nome || user.user_metadata?.nome || ""; curso = data?.curso || ""; ano = data?.ano || null; atraso = Array.isArray(data?.atraso) ? data.atraso : []; titulo = data?.titulo || ""; turma = data?.turma || ""; otg = data?.ot_grupo || ""; pc = (data?.por_cadeira && typeof data.por_cadeira === "object") ? data.por_cadeira : {}; anoLet = data?.ano_letivo || "";
      boasVindas();
      pintarBotao();
      if (falta()){ let visto = false; try{ visto = sessionStorage.getItem("kc-renova") === RENOVA.ano; sessionStorage.setItem("kc-renova", RENOVA.ano); }catch(e){} if (!visto && ov.hidden) setTimeout(() => show("renovar"), 600); }
      if (antes !== user.id) sincronizar();
    } else {
      nome = ""; curso = ""; ano = null; atraso = []; titulo = ""; turma = ""; otg = ""; pc = {}; anoLet = ""; boasVindas(); btn.classList.remove("in"); btn.innerHTML = icon + "<span>Entrar</span>";
      if (antes) limparLocal();
    }
    avisar();
  }
  sb.auth.onAuthStateChange((ev, s) => {
    setTimeout(() => {
      aoMudar(s?.user);
      if (ev === "PASSWORD_RECOVERY") show("nova");
      if (ev === "SIGNED_IN" && /type=signup|access_token/.test(location.hash)) { history.replaceState(null, "", location.pathname + location.search); show("conta", "Conta confirmada. Bem-vindo(a)!", true); }
    }, 0);
  });

  const nU = document.getElementById("nU");
  if (nU) sb.rpc("total_utilizadores").then(({ data, error }) => {
    if (error || typeof data !== "number") return;
    nU.textContent = data.toLocaleString("pt-PT"); document.getElementById("statU").hidden = false;
  });
  window.KitTurma = {
    // nota "… · Turma X": só serve para essa turma
    serve(nota, t){ const m = /Turma\s+([A-Z0-9]+)/i.exec(nota || ""); return !m || !t || m[1].toUpperCase() === String(t).toUpperCase(); },
    // "OTA1 a OTA6: 09h–11h · OTB5: 19h–21h" -> só a parte do grupo g ("" se não houver)
    // grupo de OT a usar: o escolhido, ou OTB5 para a turma BB de Direito (pós-laboral)
    grupo(p){ if (!p || p.curso !== "Direito") return ""; if (p.otg === "todos") return ""; if (p.otg) return p.otg; return String(p.turma || "").toUpperCase() === "BB" ? "OTB5" : ""; },
    ot(horas, g){ if (!g) return horas; const G = /^OT([A-Z])(\d+)$/.exec(g); if (!G) return horas;
      for (const seg of String(horas).split(" · ")){ const i = seg.lastIndexOf(":"); if (i < 0) continue; const grupos = seg.slice(0, i);
        let hit = false; grupos.replace(/OT([A-Z])(\d+)\s+a\s+OT([A-Z])(\d+)/g, (_, a, x, b, y) => { if (a === G[1] && +G[2] >= +x && +G[2] <= +y) hit = true; return ""; });
        (grupos.match(/OT[A-Z]\d+/g) || []).forEach(k => { if (k === g) hit = true; });
        if (hit) return g + ":" + seg.slice(i + 1); }
      return ""; }
  };
  window.KitConta = { guardar, ligar, utilizador: () => user, perfil: () => ({ nome, curso, ano, atraso, titulo, turma, otg, pc }), abrir: v => show(v || (user ? "conta" : "entrar")) };
  (window.KitContaQ || []).forEach(a => ligar(...a));
  window.KitContaQ = { push: a => ligar(...a) };
})();
