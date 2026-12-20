// Conexão com o banco do app (Supabase, conta appdiagnosticopastoral).
// A chave abaixo é a chave PÚBLICA: ela só permite enviar registros.
// Ler as respostas exige login de líder, garantido pelas regras do banco.
window.APP_CONFIG = {
  SUPABASE_URL: 'https://ckabwunsuhnftaomlzww.supabase.co',
  SUPABASE_KEY: 'sb_publishable_KHk1NqNiiUNpJHdgT1uPhQ_Rs7eb063'
};
window.sb = (window.supabase && window.APP_CONFIG)
  ? window.supabase.createClient(APP_CONFIG.SUPABASE_URL, APP_CONFIG.SUPABASE_KEY)
  : null;

// Líderes entram com USUÁRIO (sem e-mail real). Internamente vira um e-mail que nunca recebe mensagens.
window.emailDeLogin = function (v) {
  v = String(v || '').trim();
  return v.includes('@') ? v : v.toLowerCase() + '@lideres.adventure-eleve-se.app';
};
