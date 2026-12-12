# Portf-lio-com-C-digo
Portfólio Diego Leônidas

# Reflexão pedida pela atividade

Essa separação facilita bastante a organização do projeto. Se todo o código ficar junto, conforme novas páginas e funcionalidades forem adicionadas, vai ficando mais difícil encontrar e corrigir os eventuais problemas que provavelmente vão começar a acontecer.

Separar os componentes também evita ter que escrever o mesmo código várias vezes. Por exemplo, se eu quiser alterar um botão usado em várias páginas, posso fazer a alteração no componente em vez de modificar cada página individualmente.

O mesmo vale para a API. Deixar as requisições em `services` facilita a manutenção, porque a lógica de busca e validação dos dados fica separada da parte visual. Assim, cada arquivo tem uma função mais clara e fica mais fácil continuar desenvolvendo o projeto no futuro.

# Portfólio

Este portfólio foi desenvolvido como parte do curso de Análise e Desenvolvimento de Sistemas na Universidade CEUMA (Oxygeni HUB). A ideia do projeto é reunir meus trabalhos, conhecimentos e certificados em um só lugar, além de colocar em prática o conteúdo estudado sobre React.
O design inicial foi feito no Figma Make e depois adaptado para uma aplicação React.

## Sobre o projeto

O site possui três páginas principais: Início, Sobre mim e Projetos. Na página de projetos, é possível acessar os detalhes dos trabalhos desenvolvidos em equipe para o Grupo SP Participações e o Grupo Transágua. O site também possui links para os certificados do Coursera e os meus meios de contato.

## Tecnologias utilizadas

- React e TypeScript
- Vite
- Tailwind CSS
- React Router
- Context API
- Fetch API
- LocalStorage

## Como executar

Vc precisa ter o Node.js e o npm instalados. Dentro da pasta do projeto, execute:

npm install
npm run dev

Depois, abre o endereço que aparecer no terminal.

No PowerShell do Windows, se acabar dando erro, é possível utilizar `npm.cmd install` e `npm.cmd run dev`.

Para executar os testes e verificar a compilação do projeto:

## Organização das pastas

```text
src/
  components/  # Componentes reutilizáveis
  pages/       # Páginas do site
  services/    # Comunicação com a API
  contexts/    # Estado global do tema
  hooks/       # Lógica reutilizável
  config/      # Informações pessoais e contatos
  data/        # Tipos dos dados dos projetos
public/
  api/         # Dados dos projetos em JSON
  images/      # Imagens utilizadas no site
```

## Funcionalidades

A navegação entre as páginas é feita pelo React Router. O Header e o Footer são compartilhados pelo layout principal, que usa o Outlet para exibir a página selecionada. Componentes como Button e Card são utilizados em diferentes partes do site.

Os dados dos projetos são carregados pelo `fetch()` através da rota `GET /api/projects.json`. O arquivo `services/api.js` é responsável pela requisição e pela validação da resposta. Os dados ficam em um arquivo JSON local, servido pelo Vite, sem necessidade de um banco de dados ou de uma API externa.

Também foi utilizado o Context API para alternar entre os temas claro e escuro. A escolha fica salva no `localStorage`, então o tema continua o mesmo quando a página é recarregada.

