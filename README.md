# Precifica — frontend

Interface do **Web Crawler** (coleta e comparação de preços do comércio local), no visual do protótipo **Precifica** da seção *13 Protótipo das telas principais*.

O backend (API Go, fila e banco) ainda não entra aqui. Login, cadastro e alertas funcionam no navegador para apresentar as telas.

## Comandos

Na pasta `frontend`:

```bash
npm install
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173).

Gerar a versão de produção e conferir localmente:

```bash
npm run build
npm run preview
```

É preciso ter Node.js 18 ou mais novo.

## Telas

| Protótipo | Rota |
| --- | --- |
| 1. Tela inicial para acesso | `/` |
| 2. Criação de acesso (CPF / consumidor) | `/cadastro` |
| 3. Criação de acesso (CNPJ / mercado) | `/cadastro` com o cartão Mercado |
| 4. Pós-acesso CPF | `/consumidor` |
| Comparativo de produto | `/consumidor/produto/arroz` |
| 5. Pós-acesso CNPJ | `/mercado` |

Login e cadastro só mostram essas duas entradas. Depois do acesso, o menu lateral é o do perfil: consumidor (CPF), mercado (CNPJ) ou administrador do crawler.

## Contas de demonstração

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Consumidor (CPF) | `marina@email.com` | `123456` |
| Mercado (CNPJ) | `contato@bompreco.com` | `123456` |
| Administrador | `admin@precifica.com` | `123456` |

Também dá para criar uma conta nova. Os dados ficam só neste navegador.
