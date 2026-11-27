# EcoBairro — Reciclagem e Coleta Seletiva

Projeto desenvolvido na disciplina Programação Web Front-End,
utilizando HTML, CSS e JavaScript, sem frameworks.

## Integrante

Nicollas Berti

## Objetivo

Orientar moradores sobre a separação de papel, plástico, vidro
e metal, incentivando a reciclagem e o descarte adequado dos resíduos.

## Público-alvo

Moradores interessados em aprender sobre coleta seletiva
e contribuir para uma comunidade mais sustentável.

## ODS atendido

ODS 12 — Consumo e Produção Responsáveis.

O projeto se relaciona à meta 12.5, que aborda a redução
da geração de resíduos, a reciclagem e o reúso.

## Páginas

- Página principal: apresentação, materiais recicláveis e ODS.
- Cadastro: formulário demonstrativo com cinco campos obrigatórios.
- Login: formulário demonstrativo de e-mail e senha.
- Currículo: informações do desenvolvedor, acessíveis pelo rodapé.
- Adm: administração de usuários com JavaScript.

Os formulários de cadastro e login do Projeto 1 demonstram
interface e navegação, sem realizar autenticação.

## Funcionalidades do Projeto 2

Na página Adm, é possível:

- Cadastrar usuários com nome e e-mail.
- Visualizar uma lista com data, horário, nome e e-mail.
- Limpar os campos do formulário.
- Pesquisar usuários pelo nome ou parte dele.
- Excluir um usuário mediante confirmação.
- Excluir todos os usuários mediante confirmação.
- Recuperar os registros ao recarregar a página.

A pesquisa não diferencia letras maiúsculas de minúsculas.

## Armazenamento dos dados

Os registros são armazenados no localStorage do navegador,
em uma única chave chamada ecobairroUsuarios.

O valor dessa chave é uma string JSON contendo um objeto
com a lista de usuários.

JSON.stringify() converte os dados antes do armazenamento.
JSON.parse() recupera os dados para uso no JavaScript.

Os registros ficam no navegador utilizado e não são enviados
a um servidor nem compartilhados entre computadores.

Utilize dados fictícios nos testes.

## Estrutura do projeto

| Arquivo ou pasta | Função |
|---|---|
| index.html | Página principal |
| cadastro.html | Cadastro demonstrativo |
| login.html | Login demonstrativo |
| adm.html | Administração de usuários |
| css/estilo.css | Estilos do EcoBairro |
| js/adm.js | Cadastro, pesquisa, exclusão e armazenamento |
| figs/ | Imagens da página principal |
| curriculo/ | HTML, CSS e imagens do currículo |
| validacoes/ | Capturas das validações do Projeto 1 |
| README.md | Documentação do projeto |

## Tecnologias e recursos

- HTML5 com elementos semânticos.
- CSS com Flexbox.
- JavaScript.
- API DOM.
- API Web Storage.
- Google Fonts.
- Google Material Icons.

## Como executar

Abra a pasta do projeto no VS Code e utilize a extensão
Live Server para abrir index.html.

No menu principal, clique em Adm para acessar
a administração de usuários.

## Site publicado

https://nicollas-berti.github.io/ecobairro/

## Referência sobre o ODS

https://brasil.un.org/pt-br/sdgs/12
