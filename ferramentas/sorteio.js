// Sorteio do amigo secreto.
// Uso: node sorteio.js cadastros.txt [saida.html]
// cadastros.txt = as mensagens de cadastro do WhatsApp, coladas como vierem.
// Gera uma página com um botão de WhatsApp por pessoa. Cada mensagem leva só
// um link "lacrado": quem tirou quem não aparece no terminal nem na página.
const fs = require('fs');
const crypto = require('crypto');

const SITE = 'https://fabricioz500gu.github.io/amigo-secreto/';
const K = 'amigo-secreto-2026';
const [, , entrada, saida = 'envios.html'] = process.argv;
if (!entrada) { console.error('Uso: node sorteio.js cadastros.txt [saida.html]'); process.exit(1); }

const texto = fs.readFileSync(entrada, 'utf8').replace(/\r/g, '');
const blocos = texto.split(/\*?AMIGO SECRETO - CADASTRO\*?/i).slice(1);
const campo = (b, nome) => (b.match(new RegExp('^\\s*' + nome + ':\\s*(.+)$', 'mi')) || [])[1]?.trim();
const valor = s => parseFloat(s.replace(/[^\d,]/g, '').replace(',', '.'));

const porFone = new Map();
const problemas = [];
blocos.forEach((b, i) => {
  const nome = campo(b, 'Nome'), sobrenome = campo(b, 'Sobrenome');
  const fone = (campo(b, 'WhatsApp') || '').replace(/\D/g, '');
  const g = [1, 2, 3].map(n => {
    const m = (campo(b, 'Presente ' + n) || '').match(/^(.*?)\s+-\s+(R\$.*)$/);
    return m ? [m[1].trim(), valor(m[2])] : null;
  });
  if (!nome || !sobrenome || !/^\d{10,11}$/.test(fone) || g.some(x => !x || !(x[1] >= 200))) {
    problemas.push(`Cadastro nº ${i + 1} (${nome || '?'} ${sobrenome || ''}) está incompleto e ficou de fora.`);
    return;
  }
  porFone.set(fone, { nome, sobrenome, fone, g }); // o último cadastro do mesmo número vale
});

const p = [...porFone.values()];
if (problemas.length) console.log(problemas.join('\n'));
if (p.length < 3) { console.error(`Só ${p.length} cadastro(s) válido(s). São necessários pelo menos 3.`); process.exit(1); }

// Embaralha e cada um tira o próximo da roda: ninguém tira a si mesmo.
for (let i = p.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [p[i], p[j]] = [p[j], p[i]]; }

const lacrar = o => Buffer.from(Buffer.from(JSON.stringify(o)).map((x, i) => x ^ K.charCodeAt(i % K.length)))
  .toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const envios = p.map((de, i) => {
  const para = p[(i + 1) % p.length];
  const link = SITE + '#r=' + lacrar({ a: de.nome, n: `${para.nome} ${para.sobrenome}`, g: para.g });
  const msg = `Olá ${de.nome}! O sorteio do amigo secreto foi feito. Toque no link para ver quem você tirou (não mostre para ninguém):\n${link}`;
  return { nome: `${de.nome} ${de.sobrenome}`, wa: `https://wa.me/55${de.fone}?text=${encodeURIComponent(msg)}` };
}).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

fs.writeFileSync(saida, `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Enviar resultados</title>
<style>body{font:19px/1.5 system-ui,sans-serif;max-width:640px;margin:auto;padding:20px}a{display:block;margin:10px 0;padding:16px;border-radius:12px;background:#128c4a;color:#fff;text-decoration:none;font-weight:700}a:visited{background:#777}a:visited::after{content:" — enviado"}</style></head><body>
<h1>Enviar resultados (${envios.length})</h1><p>Toque em cada nome e depois na setinha de enviar no WhatsApp. A mensagem leva só um link: você não vê quem a pessoa tirou.</p>
${envios.map(e => `<a href="${esc(e.wa)}" target="_blank" rel="noopener">${esc(e.nome)}</a>`).join('\n')}
</body></html>`);

console.log(`Sorteio feito com ${envios.length} pessoas. Abra ${saida} para enviar.`);
