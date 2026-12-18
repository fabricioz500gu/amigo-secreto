# Amigo secreto da família — guia do organizador

## Links

| Para quê | Link | Quem usa |
|---|---|---|
| Formulário de cadastro | https://fabricioz500gu.github.io/amigo-secreto/ | Todos (mandar no grupo) |
| Acompanhar e fazer o sorteio | https://fabricioz500gu.github.io/amigo-secreto/conferir.html | Só o organizador |
| Código do site (para editar) | https://github.com/fabricioz500gu/amigo-secreto | Só o organizador |

## Datas

- **Cadastro:** até sábado, 19/12, de manhã
- **Sorteio:** sábado, 19/12, à tarde

## Como funciona

1. Cada pessoa abre o formulário e preenche o primeiro nome, o sobrenome, o WhatsApp com DDD e 3 ideias de presente, cada uma com valor **mínimo de R$ 200**.
2. Ela aperta **Continuar**, confere e aperta **Enviar pelo WhatsApp**. O cadastro chega como mensagem no WhatsApp do organizador, (11) 97840-6341.
3. Ninguém precisa de conta nem de login.

## Acompanhar quem já preencheu

1. Abra `conferir.html` **no celular** onde vai fazer o sorteio.
2. Copie as mensagens de cadastro do WhatsApp e cole na primeira caixa.
3. A tela mostra quantos cadastros estão certos, quem tem problema (por exemplo, presente abaixo de R$ 200) e, se você escrever a lista de convidados na segunda caixa, quem ainda falta.
4. O que você cola fica salvo só no aparelho. Para atualizar, cole as mensagens novas.

## Dia do sorteio

1. Em `conferir.html`, com todas as mensagens coladas, aperte **Fazer o sorteio**. São necessárias pelo menos 3 pessoas, e ninguém tira a si mesmo.
2. Aparece um botão verde por pessoa. Toque, e o WhatsApp abre com a mensagem pronta. Aperte enviar.
3. A mensagem leva só um **link lacrado**: o organizador não vê quem a pessoa tirou. Ao abrir o link, a pessoa vê o nome sorteado e as 3 ideias de presente.
4. O botão fica cinza com "enviado", para você não se perder.

### Cuidados

- Faça o sorteio e os envios **no mesmo celular** onde colou as mensagens.
- Use **Refazer o sorteio** só se ainda não enviou nenhum link, porque links enviados continuam mostrando o resultado antigo.
- Depois de enviar os links, **não mude o endereço do site nem o código de abrir o resultado** (o trecho `K='amigo-secreto-2026'`), senão os links param de funcionar.
- O lacre só embaralha o texto, não é uma senha forte. Basta para um amigo secreto de família.
- O repositório é público: o número de WhatsApp do organizador aparece no código.

## Como editar

### Pelo site do GitHub (mudanças pequenas, funciona no celular)

1. Entre em https://github.com/fabricioz500gu/amigo-secreto
2. Abra o arquivo, toque no **lápis** (Edit), faça a mudança e toque em **Commit changes**.
3. Em 1 ou 2 minutos o site já mostra a mudança.

### Pedindo para o Claude (mudanças maiores)

> Tenho um app de amigo secreto no GitHub em fabricioz500gu/amigo-secreto (index.html é o formulário, conferir.html é a tela de acompanhamento e sorteio, ferramentas/sorteio.js é um script alternativo de sorteio em Node). Quero mudar…

### Onde estão as coisas

| O quê | Arquivo | Procure por |
|---|---|---|
| Número de WhatsApp do organizador | `index.html` | `5511978406341` |
| Valor mínimo (R$ 200) | `index.html` e `conferir.html` | `MIN=200` e `>=200` |
| Endereço usado nos links do resultado | `conferir.html` | `SITE=` |
| Chave do lacre (não mudar depois do sorteio) | `index.html` e `conferir.html` | `amigo-secreto-2026` |

## Arquivos do repositório

- `index.html`: formulário de cadastro e tela que mostra o resultado quando a pessoa abre o link lacrado
- `conferir.html`: acompanhamento dos cadastros e sorteio
- `ferramentas/sorteio.js`: sorteio alternativo pelo computador (`node sorteio.js cadastros.txt`), gera uma página com os botões de envio