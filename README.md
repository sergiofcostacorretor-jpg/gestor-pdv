# FCosta Gestor PDV (versão para qualquer negócio)

Frente de caixa, estoque e financeiro + loja online. Serve para mercado, adega, padaria, depósito, pet shop ou qualquer comércio.
Feito por **FCOSTA Sistemas & Apps**.

## O que tem aqui

| Pasta / arquivo | Para que serve |
| --- | --- |
| `index.html` | Página de download do sistema do caixa |
| `fcosta-gestor.html` | O sistema do caixa (PC). Nome, logo e cores em **Cadastros → Dados da Loja** |
| `FCostaGestor-Instalador.exe` | Instalador do Windows (é criado sozinho pelo GitHub, aba **Actions**) |
| `loja/` | Site da loja para o cliente: `loja/?l=CODIGO-CURTO` |
| `central/` | Central do dono (pedidos, avisos, produtos, marca): `central/?l=CODIGO-CURTO` |
| `leitor/` | Leitor de notas no celular (liga no caixa pelo QR) |

- Licença: a mesma chave **FCG1** de sempre. O gerador de licenças fica **só no computador do Sérgio** (nunca no GitHub).
- Banco: o mesmo Supabase do Mercado Pinheiro e Costa (tabelas `mercado_*`, cada loja separada pelo código curto).
- Novo cliente: use a página **nova-loja.html** que fica **só no computador** (cria o comando para o Supabase e os links).

## Endereços (depois de ligar o GitHub Pages)

- Download do caixa: https://sergiofcostacorretor-jpg.github.io/gestor-pdv/
- Loja: https://sergiofcostacorretor-jpg.github.io/gestor-pdv/loja/?l=CODIGO-CURTO
- Central: https://sergiofcostacorretor-jpg.github.io/gestor-pdv/central/?l=CODIGO-CURTO
- Exemplo: https://sergiofcostacorretor-jpg.github.io/gestor-pdv/loja/?demo=1

## Publicar uma melhoria do caixa

1. Edite `fcosta-gestor.html` e aumente `const APP_VERSAO = 'X.Y.Z';`
2. Escreva as novidades em `notas-versao.txt`.
3. Suba os dois arquivos. Em 1 ou 2 minutos a aba **Actions** fica verde e o instalador é refeito sozinho.

Configuração única: **Settings → Actions → General → Workflow permissions → Read and write permissions → Save**.

Versão atual: <!--VER-->3.0.0<!--/VER--> · Conferência do instalador (SHA-256): <!--SHA-->13a4a96d2322914c2ba5bc4dd6839a3375eb3e0d1471b0c06a69d247e2a9ed5c<!--/SHA-->
