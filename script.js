(() => {
const C = window.CONFIG, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const I = n => `<i data-lucide="${n}" aria-hidden="true"></i>`;
const P = (src, alt, eager) => `<img src="${src}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.style.opacity=0">`;
const wa = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;

/* ---------- tema e SEO ---------- */
const rs = document.documentElement.style;
rs.setProperty('--navy', C.cores.marinho); rs.setProperty('--sky', C.cores.claro); rs.setProperty('--white', C.cores.branco); rs.setProperty('--sand', C.cores.bege);
document.title = `${C.nome} | ${C.slogan}`;
$('meta[name=description]').content = C.descricao;
$('meta[property="og:title"]').content = document.title;
$('meta[property="og:description"]').content = C.descricao;
const ld = document.createElement('script'); ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Dentist', name: C.nome, telephone: C.telefone, description: C.descricao, address: { '@type': 'PostalAddress', streetAddress: C.endereco } });
document.head.appendChild(ld);

/* ---------- conteúdo ---------- */
const brand = C.logo ? `<img class="logo-img" src="${C.logo}" alt="${esc(C.nome)}">` : `<span class="mark">${I('smile')}</span><span>${esc(C.nome)}</span>`;
$$('[data-brand]').forEach(e => e.innerHTML = brand);
const H = C.hero;
$('#hTitle').innerHTML = H.titulo.split(' ').map(w => `<span class="w"><span>${esc(w)}</span></span>`).join(' ');
$('#hSub').textContent = H.subtitulo;
$('#hStats').innerHTML = C.numeros.map(n => `<div><strong><span data-n="${n.valor}">${n.valor.toLocaleString('pt-BR')}</span>${n.sufixo || ''}</strong><span>${esc(n.rotulo)}</span></div>`).join('');
$('#arch1').innerHTML = P(H.imagem, H.alt, 1);
$('#arch2').innerHTML = P(H.imagem2, 'Detalhe do atendimento');
$('#seal').innerHTML = `${I('star')}<div><strong>${esc(H.selo.titulo)}</strong><span>${esc(H.selo.texto)}</span></div>`;

$('#espGrid').innerHTML = C.especialidades.map(e => `<article class="card" data-r><div class="cimg">${P(e.imagem, e.nome)}</div><div class="cbody"><span class="chip">${I(e.icone)}</span><h3>${esc(e.nome)}</h3><p>${esc(e.descricao)}</p><a class="btn sm" href="#agendamento" data-esp="${esc(e.nome)}">Agendar consulta</a></div></article>`).join('');

$('#sobreTitulo').textContent = C.sobre.titulo; $('#sobreTexto').textContent = C.sobre.texto;
$('#sobreImg').innerHTML = P(C.sobre.imagem, 'Consultório da clínica');
$('#difs').innerHTML = C.sobre.diferenciais.map(d => `<div class="dif" data-r>${I(d.icone)}<h3>${esc(d.titulo)}</h3><p>${esc(d.texto)}</p></div>`).join('');

$('#team').innerHTML = C.equipe.map(m => `<article class="member" data-r><div class="ph">${P(m.foto, m.nome)}</div><h3>${esc(m.nome)}</h3><p>${esc(m.especialidade)}</p><small>${esc(m.cro)}</small></article>`).join('');
$('#mosaic').innerHTML = C.galeria.map(g => `<figure class="gi rvi">${P(g.imagem, g.legenda)}<span>${esc(g.legenda)}</span></figure>`).join('');

const stars = n => `<div class="stars" role="img" aria-label="${n} de 5 estrelas">${[1, 2, 3, 4, 5].map(i => `<span class="${i > n ? 'off' : ''}">${I('star')}</span>`).join('')}</div>`;
$('#demoNote').textContent = C.avisoDepoimentos;
$('#track').innerHTML = C.depoimentos.map(d => `<div class="slide"><blockquote>${stars(d.estrelas)}<p>${esc(d.texto)}</p><cite>${esc(d.nome)}</cite></blockquote></div>`).join('');

const f = $('#form').elements;
f.esp.innerHTML = '<option value="">Selecione</option>' + C.especialidades.map(e => `<option>${esc(e.nome)}</option>`).join('');
f.hora.innerHTML = '<option value="">Selecione</option>' + C.horariosAgenda.map(h => `<option>${h}</option>`).join('');
const t0 = new Date(); t0.setMinutes(t0.getMinutes() - t0.getTimezoneOffset()); f.data.min = t0.toISOString().slice(0, 10);

const q = encodeURIComponent(C.mapaBusca);
$('#info').innerHTML = `<li>${I('map-pin')}<div><b>Endereço</b>${esc(C.endereco)}</div></li><li>${I('phone')}<div><b>Telefone</b><a href="tel:${C.telefone.replace(/\D/g, '')}">${esc(C.telefone)}</a></div></li><li>${I('message-circle')}<div><b>WhatsApp</b><a href="${wa('Olá! Gostaria de mais informações.')}" target="_blank" rel="noopener">${esc(C.telefone)}</a></div></li><li>${I('clock')}<div><b>Horário de funcionamento</b>${C.horarios.map(h => `${esc(h[0])}: ${esc(h[1])}`).join('<br>')}</div></li>`;
$('#map').src = `https://www.google.com/maps?q=${q}&output=embed`;
$('#rota').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
$('#waFloat').href = wa('Olá! Gostaria de mais informações.');

$('#fDesc').textContent = C.descricao;
$('#social').innerHTML = C.redes.map(r => `<a href="${r.url}" target="_blank" rel="noopener" aria-label="${esc(r.nome)}">${I(r.icone)}</a>`).join('');
$('#fEsp').innerHTML = C.especialidades.map(e => `<li><a href="#agendamento" data-esp="${esc(e.nome)}">${esc(e.nome)}</a></li>`).join('');
$('#fCon').innerHTML = `<li>${esc(C.endereco)}</li><li>${esc(C.telefone)}</li><li>${esc(C.email)}</li>`;
$('#copy').textContent = `© ${new Date().getFullYear()} ${C.nome}. Todos os direitos reservados.`;
if (window.lucide) lucide.createIcons();

/* ---------- interações ---------- */
const mb = $('#menuBtn'), nav = $('#nav');
const closeMenu = () => { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); document.body.classList.remove('lock'); };
mb.onclick = () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); document.body.classList.toggle('lock', o); };
$$('#nav a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => e.key === 'Escape' && closeMenu());
const hdr = $('#hdr'); const onScroll = () => hdr.classList.toggle('sc', scrollY > 30); addEventListener('scroll', onScroll, { passive: true }); onScroll();
document.addEventListener('click', e => { const a = e.target.closest('[data-esp]'); if (a) f.esp.value = a.dataset.esp; });

/* ---------- formulário -> WhatsApp ---------- */
f.tel.addEventListener('input', () => { const d = f.tel.value.replace(/\D/g, '').slice(0, 11); f.tel.value = d.length > 10 ? d.replace(/(\d\d)(\d{5})(\d{4})/, '($1) $2-$3') : d.length > 6 ? d.replace(/(\d\d)(\d{4})(\d*)/, '($1) $2-$3') : d.length > 2 ? d.replace(/(\d\d)(\d*)/, '($1) $2') : d; });
const msgEl = $('#formMsg');
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const v = { nome: f.nome.value.trim(), tel: f.tel.value.trim(), esp: f.esp.value, data: f.data.value, hora: f.hora.value }, bad = [];
  if (v.nome.length < 3) bad.push('nome'); if (v.tel.replace(/\D/g, '').length < 10) bad.push('telefone com DDD');
  if (!v.esp) bad.push('especialidade'); if (!v.data || v.data < f.data.min) bad.push('data a partir de hoje'); if (!v.hora) bad.push('horário');
  if (bad.length) { msgEl.textContent = 'Confira: ' + bad.join(', ') + '.'; msgEl.className = 'msg err'; return; }
  const [y, m, d] = v.data.split('-');
  const txt = `Olá! Gostaria de solicitar um agendamento.\n\nNome: ${v.nome}\nTelefone: ${v.tel}\nEspecialidade: ${v.esp}\nData desejada: ${d}/${m}/${y}\nHorário desejado: ${v.hora}\n\nAguardo a confirmação de disponibilidade.`;
  msgEl.textContent = 'Abrindo o WhatsApp. A clínica confirmará a disponibilidade por lá.'; msgEl.className = 'msg ok';
  window.open(wa(txt), '_blank', 'noopener');
});

/* ---------- carrossel ---------- */
const track = $('#track'), n = C.depoimentos.length, dots = $('#dots'); let i = 0, timer;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, hasG = !!window.gsap;
const per = () => innerWidth > 900 ? 2 : 1;
dots.innerHTML = C.depoimentos.map((_, k) => `<button aria-label="Depoimento ${k + 1}"></button>`).join('');
const go = (k, instant) => {
  const max = Math.max(0, n - per()); i = k > max ? 0 : k < 0 ? max : k;
  const x = -i * (100 / per());
  hasG && !instant && !reduce ? gsap.to(track, { xPercent: x, duration: .8, ease: 'power3.out' }) : (hasG ? gsap.set(track, { xPercent: x }) : track.style.transform = `translateX(${x}%)`);
  $$('button', dots).forEach((b, k2) => b.classList.toggle('on', k2 === i));
};
const setPer = () => { track.style.setProperty('--per', per()); $$('.slide').forEach(s => s.style.setProperty('--per', per())); go(i, true); };
const play = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), 6000); };
$('#next').onclick = () => { go(i + 1); play(); }; $('#prev').onclick = () => { go(i - 1); play(); };
$$('button', dots).forEach((b, k) => b.onclick = () => { go(k); play(); });
$('.car').addEventListener('mouseenter', () => clearInterval(timer)); $('.car').addEventListener('mouseleave', play);
addEventListener('resize', setPer); setPer(); play();

/* ---------- animações GSAP ---------- */
if (hasG && window.ScrollTrigger && !reduce) {
  gsap.registerPlugin(ScrollTrigger);
  const ease = 'power3.out';
  const tl = gsap.timeline({ defaults: { ease } });
  tl.from('.hdr', { y: -30, opacity: 0, duration: .8 })
    .fromTo('#arch1', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power4.inOut' }, 0)
    .from('#arch1 img', { scale: 1.35, duration: 1.8 }, 0)
    .from('.w > span', { yPercent: 110, duration: 1, stagger: .09 }, .3)
    .from('#hSub, .actions, .stats', { y: 24, opacity: 0, duration: .9, stagger: .12 }, .9)
    .from('#arch2', { scale: .7, opacity: 0, duration: 1 }, 1.1)
    .from('.seal', { y: 20, opacity: 0, duration: .9 }, 1.4)
    .from('.dot', { scale: 0, duration: .8, stagger: .15 }, 1.2);
  gsap.to('.a2', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('[data-n]').forEach(el => { const v = +el.dataset.n, o = { v: 0 }; el.textContent = '0'; gsap.to(o, { v, duration: 2, ease: 'power2.out', delay: 1.1, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('pt-BR') }); });
  gsap.set('[data-r]', { opacity: 0, y: 36 });
  ScrollTrigger.batch('[data-r]', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .9, stagger: .12, ease }) });
  $$('.rv, .rvi').forEach(el => {
    const im = $('img', el), s = { trigger: el, start: 'top 85%', once: true };
    gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: s });
    gsap.from(im, { scale: 1.3, duration: 1.6, ease, scrollTrigger: s });
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}
})();
