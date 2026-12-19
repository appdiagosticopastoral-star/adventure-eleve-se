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
