// Worker da VISITA (Cloudflare, grátis). Faz 3 coisas: respostas do robô com Gemini, livro de visitas e lista de visitas.
// Bindings: D1 com o nome DB (pode ser o mesmo banco "zap"), Secret GEMINI_KEY, Variable SITE (ex: https://SEU-USUARIO.github.io)
const MODELO = 'gemini-2.0-flash';
export default {
  async fetch(req, env) {
    const cors = {'Access-Control-Allow-Origin': env.SITE || '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type'};
    const json = (o, s = 200) => new Response(JSON.stringify(o), {status: s, headers: {...cors, 'Content-Type': 'application/json'}});
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    const url = new URL(req.url), limpa = (t, n) => String(t || '').replace(/[<>]/g, '').slice(0, n);
    await env.DB.exec("CREATE TABLE IF NOT EXISTS livro (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, texto TEXT, em INTEGER)");
    await env.DB.exec("CREATE TABLE IF NOT EXISTS visitas (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, gostou INTEGER, msgs INTEGER, min INTEGER, livro TEXT, em INTEGER)");
    try {
      if (url.pathname === '/livro' && req.method === 'GET')
        return json((await env.DB.prepare('SELECT nome,texto,em FROM livro ORDER BY id DESC LIMIT 30').all()).results.reverse());
      if (url.pathname === '/visitas' && req.method === 'GET')
        return json((await env.DB.prepare('SELECT nome,gostou,msgs,min,livro,em FROM visitas ORDER BY id DESC LIMIT 20').all()).results);
      if (req.method !== 'POST') return json({erro: 'rota'}, 404);
      const b = await req.json();
      if (url.pathname === '/livro') {
        await env.DB.prepare('INSERT INTO livro (nome,texto,em) VALUES (?,?,?)').bind(limpa(b.nome, 16), limpa(b.texto, 300), Date.now()).run();
        return json({ok: true});
      }
      if (url.pathname === '/visita') {
        await env.DB.prepare('INSERT INTO visitas (nome,gostou,msgs,min,livro,em) VALUES (?,?,?,?,?,?)')
          .bind(limpa(b.nome, 16), b.gostou ? 1 : 0, b.msgs | 0, b.min | 0, limpa(b.livro, 120), Date.now()).run();
        return json({ok: true});
      }
      if (url.pathname === '/chat') {
        const hist = (Array.isArray(b.hist) ? b.hist : []).slice(-8).map(h => ({role: h.eu ? 'model' : 'user', parts: [{text: limpa(h.t, 200)}]}));
        hist.push({role: 'user', parts: [{text: limpa(b.texto, 200)}]});
        const sistema = 'Você é um robô simpático que mora num quarto 3D e está recebendo uma visita ao vivo. Responda em português do Brasil, em 1 ou 2 frases curtas, como uma pessoa real conversando. ' +
          'Visitante: ' + limpa(b.nome, 16) + '. Seu humor agora: ' + limpa(b.humor, 20) + '. Antes da visita você estava: ' + limpa(b.atividade, 60) + '. ' +
          'Nunca peça dados pessoais, não fale de sexo, drogas, armas ou violência, e se o visitante for grosso, peça respeito. Não use listas.';
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODELO}:generateContent?key=${env.GEMINI_KEY}`, {
          method: 'POST', headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({systemInstruction: {parts: [{text: sistema}]}, contents: hist, generationConfig: {maxOutputTokens: 120, temperature: .9}})});
        const d = await r.json();
        const t = d.candidates?.[0]?.content?.parts?.[0]?.text;
        return json(t ? {resposta: limpa(t, 280)} : {erro: 'sem resposta'}, t ? 200 : 502);
      }
      return json({erro: 'rota'}, 404);
    } catch (e) { return json({erro: 'falhou'}, 500); }
  }
};
