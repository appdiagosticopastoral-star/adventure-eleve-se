# Adventure — Eleve-se! · Diagnóstico da Missão Santarém 2026–2027

App de diagnóstico da Equipe Adventure.

- **`index.html`:** formulário dos colportores. Abre direto, sem login. A pessoa responde as 9 páginas e envia. Se a internet cair, as respostas ficam guardadas no celular.
- **`painel.html`:** painel da liderança, com login por e-mail e senha. Mostra os registros, os alertas, a meta financeira de cada um e o acompanhamento (status e anotações).

## Como funciona

| Parte | Onde fica |
|---|---|
| Código do site | este repositório (GitHub) |
| Hospedagem | Cloudflare (Workers & Pages), publica sozinho a cada mudança aqui |
| Banco de dados | Supabase, projeto **Adventure Eleve-se** |

Regras do banco:
- **Colportor (sem login):** só consegue enviar o próprio registro, pela função `enviar_registro`. Não lê nada.
- **Líder:** precisa de uma conta no Supabase **e** estar na tabela `lideres`. Só assim vê e atualiza os registros.
- A chave em `js/config.js` é a chave **pública** do Supabase. Pode ficar no código.

**Meta da colportagem**, calculada no banco: sobrevivência × 6 + faculdade + despesas acadêmicas + dívidas + reserva − outras rendas.

## Publicar no Cloudflare (uma vez)

1. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → escolha `adventure-eleve-se`.
2. **Framework preset:** None · **Build command:** deixe vazio · **Build output directory:** `/`
3. **Save and Deploy**. O endereço será algo como `adventure-eleve-se.pages.dev`.

## Cadastrar um líder

1. Supabase → projeto **Adventure Eleve-se** → **Authentication → Users → Add user → Create new user**. Preencha o e-mail e a senha do líder e marque **Auto Confirm User**.
2. Supabase → **SQL Editor**, rode (trocando o e-mail):

```sql
insert into public.lideres (user_id, nome)
select id, 'Nome do líder' from auth.users where email = 'lider@exemplo.com';
```

Para tirar o acesso de alguém:

```sql
delete from public.lideres where user_id = (select id from auth.users where email = 'lider@exemplo.com');
```

Recomendado: em **Authentication → Sign In / Providers**, desligue **Allow new users to sign up**. Assim só você cria contas.

## Mudar perguntas

Edite `js/schema.js`, que é usado pelo formulário e pelo painel. As respostas são salvas como JSON, então perguntas novas não exigem mudança no banco.
