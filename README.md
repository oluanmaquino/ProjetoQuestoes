# Projeto Questões (PQ)

Plataforma de estudos para concursos: concursos por cargo, prática de questões, simulados com tempo, caderno de erros, desempenho por conteúdo e administração de conteúdo. HTML, CSS e JavaScript, compatíveis com GitHub Pages.

## Publicar no GitHub Pages

1. Extraia o ZIP.
2. Coloque todo o conteúdo extraído na raiz do seu repositório: index.html, styles.css, app.js, core.js, conta.js, editor.js, comunidade.js, privacidade.html, icone.png, google.svg, sw.js, admin-config.json, README.md, .nojekyll e a pasta data. Não envie apenas o ZIP.
3. No repositório, abra Settings → Pages.
4. Em Build and deployment, selecione Deploy from a branch. Selecione a branch main e a pasta /(root), depois Save.
5. Aguarde a publicação e abra o endereço exibido pelo GitHub.

Todos os caminhos são relativos, inclusive dados, imagens e service worker; funcionam em um domínio próprio ou no endereço usuario.github.io/repositorio/. O arquivo .nojekyll desativa o processamento de Jekyll. A pasta data precisa acompanhar o index.html. Nenhum pacote precisa ser instalado para hospedar o site.

## Área do administrador: usuário e senha

O site não mostra botão para esta área. Abra `https://questoes.aquinosistemas.dev/#login` e use o usuário e a senha definidos por quem administra o site. Por privacidade, a senha em texto não acompanha os arquivos que serão publicados. O usuário inicial é **admin**.

Os botões de cadastro, edição, exclusão, disciplinas, importação, exportação e administração de flashcards ficam ocultos ou bloqueados na interface antes do login. URLs diretas de telas administrativas também levam ao formulário de acesso. A sessão termina ao sair ou recarregar a página.

**Limite importante:** GitHub Pages oferece hospedagem estática. Esta verificação de usuário e senha é um bloqueio da interface feito no navegador, e pode ser contornado por alguém com conhecimento técnico. Não é autenticação de servidor, não mantém código ou banco de questões em segredo e não autoriza escritas remotas. Para autenticação real, será necessário integrar um serviço externo que valide a sessão e as permissões no servidor. Não coloque dados confidenciais no banco publicado.

O arquivo admin-config.json guarda usuário, salt aleatório, número de iterações e hash PBKDF2-SHA256; não guarda a senha em texto. Em **Alterar acesso**, informe a senha atual e a nova senha. Essa mudança vale no navegador em uso. Para aplicá-la na publicação, clique em **Importar e backup → Site completo (.zip)** e substitua os arquivos no GitHub. O admin-config.json exportado contém a configuração atualizada.

## Início

Quem ainda não escolheu o cargo vê a apresentação do concurso e a busca de cargo. Depois disso, o Início mostra os dias até a prova, a meta diária (10, 20, 30 ou 50 questões), a semana, os dias seguidos de estudo e uma sugestão: o conteúdo mais errado do cargo (a partir de 5 respostas e abaixo de 80% de acertos) ou, sem ponto fraco, uma matéria da prova. A meta fica no aparelho e, para quem entra, também na conta.

## Questões

1. Use a busca por palavra e os filtros: matéria, conteúdo, situação, origem, prova, ano, cargo e explicação. Banca e formato aparecem quando houver mais de um no banco.
2. São mostradas **10 questões por página**. A lista só muda quando um filtro muda.
3. Selecione uma alternativa e clique em **Conferir resposta**. A explicação aparece em seguida, e a resposta entra no histórico.
4. Use a tesoura para riscar uma alternativa. Riscar a alternativa selecionada desmarca a resposta.

Prova e ano existem só nas questões de prova. Os últimos filtros ficam lembrados no navegador. Usar os filtros não encerra um simulado em andamento.

## Concursos e cargos

Em **Área do administrador → Concursos e cargos**, crie o concurso (nome, banca, data e formato) e adicione os cargos. Em cada cargo, informe quantas questões de cada disciplina caem na prova e, se quiser, quais assuntos. Sem assunto marcado, a disciplina inteira conta. **Copiar** duplica um cargo para aproveitar a parte comum.

O aluno escolhe o cargo uma vez e passa a ver a contagem de dias, as disciplinas da prova e o simulado na mesma divisão do edital. A mesma questão serve a vários cargos. Concursos ocultos só aparecem para o administrador.

## Simulados

- **Por cargo:** a tela lista os cargos por escolaridade, com busca. Ao tocar em um cargo, o simulado sorteia as questões das matérias dele, nas quantidades, nos pesos e no tempo cadastrados.
- **Tempo:** o do cadastro do cargo (180 minutos em Patis, item 5.6.2 do edital). O relógio para em **Pausar e sair**, ao mudar de tela ou ao fechar a página. Ao zerar, o simulado é corrigido.
- **Nota:** acertos sobre o total de questões. Cada acerto vale o peso da disciplina no cargo. Em branco conta como não acertada.

A rodada fica salva no navegador e aparece no Início em **Continue de onde parou**. Existe uma rodada em andamento por vez.

Para treinar uma matéria só, use **Questões**.

## Caderno de erros

Reúne toda questão que o aluno já errou, com a alternativa marcada, a certa, a explicação e um espaço para anotação. Fica em **A superar** enquanto a última resposta for errada e passa para **Superadas** quando é acertada. A aba **Anotadas** reúne toda questão com anotação, mesmo sem erro. A aba **Minha anotação** aparece em cada questão, na prática, no simulado e no resultado. O gabarito fica escondido enquanto a questão não foi respondida ou está em um simulado em andamento. Dá para filtrar por matéria e conteúdo e refazer. Respostas anteriores a esta versão não guardaram a alternativa marcada.

## Conta do aluno

Resolver questões não exige conta. O login vai direto ao Google e volta para o próprio site, por isso cada endereço (site e painel) precisa estar em **Authorized redirect URIs** do cliente no Google Cloud, com a barra no fim. Quem entra com o Google tem respostas, caderno de erros, anotações, cargo, meta e rodada em andamento salvos no Supabase, iguais em todos os aparelhos. O que já foi respondido no aparelho sobe no primeiro login. Sem internet, as respostas ficam no aparelho e sobem depois. Ao sair, o progresso é retirado do aparelho e continua na conta.

- **conta.js** guarda o endereço do projeto e a chave pública. Ela pode ficar no site: as regras do banco (RLS) só liberam a cada aluno os próprios dados. Nunca coloque aqui a chave secreta (service_role).
- **Zerar estatísticas**, em Desempenho, apaga tudo ou uma matéria, em todos os aparelhos.
- **.github/workflows/manter-ativo.yml** consulta o banco uma vez por dia, para o plano gratuito não pausar por falta de uso.
- Se o endereço do site mudar, atualize-o em Authentication → URL Configuration, no Supabase.

## Comentários, porcentagem e avisos

Embaixo de cada questão há cinco abas: Explicação, Comentários, Estatísticas, Minha anotação e Avisar erro. As três primeiras abrem depois de responder; a Explicação já vem aberta. Os comentários aparecem dos mais curtidos aos menos, aceitam negrito, itálico, sublinhado, marca-texto e listas e têm até 1.000 letras. Ler não exige conta; comentar, curtir, responder e denunciar exige conta e apelido. Links são recusados. Com 3 denúncias, o comentário sai do site até a equipe decidir, no painel. O sino mostra respostas e curtidas recebidas.

A porcentagem de cada alternativa conta só a primeira resposta de cada pessoa, com ou sem conta, e aparece quando a questão tem 5 respostas (`SOC_MIN`, em comunidade.js), ao lado de cada alternativa e na aba Estatísticas. Quem já respondeu a questão vê, em cima dela, se acertou ou errou na última vez.

Sem conta, o aluno responde até 10 questões diferentes por dia (`FREE_DAY`, em app.js), sem simulado nem caderno de erros. A contagem fica no navegador. A ordem das questões do dia é a mesma para todos os que estão sem conta.

**A cada versão nova**, troque o número `?v=` em index.html, app.js, comunidade.js e sw.js (e em painel-questoes, quando editor.js mudar lá também) e o `VERSION` do sw.js. É isso que faz todos receberem os arquivos novos na mesma hora.

## Mudança de endereço

O site fica em dois endereços, publicados do mesmo repositório: o antigo (GitHub Pages) e o novo, definido em `NEW_SITE`, no app.js. Quando o novo está no ar, quem abre o antigo vê só o aviso de mudança, com um botão que leva ao novo e carrega o progresso, se houver. A área do administrador (`#login`) continua abrindo no antigo. Não configure o domínio em Settings → Pages: o GitHub passaria a redirecionar o endereço antigo e o progresso dos alunos ficaria inacessível.

## Desempenho

Gráfico de acertos e erros, gráfico de questões por dia com botões de intervalo (7, 15, 30 e 90 dias, tudo ou datas escolhidas), resultado por matéria e, dentro dela, por conteúdo, do pior para o melhor. **Onde você mais erra** considera conteúdos com pelo menos 5 respostas. Todas as respostas contam, inclusive as repetidas.

## Flashcards

O aluno vê o item como **Em breve**. O administrador continua podendo cadastrar cartões.

## Feedback

O aluno informa o nome e envia nota, sugestão ou aviso de erro em uma questão sem sair do site. O nome fica lembrado no navegador dele.

As mensagens vão para o banco e aparecem no painel do administrador, que fica em outro repositório. O formulário do Google ligado em **Área do administrador → Feedback dos alunos** é só uma reserva, para quando o banco não responder.

## Contagem de acessos

O site registra um acesso por aparelho e por dia, com um número sorteado, sem nome nem conta. A origem vem do link: `?de=Instagram`, `?de=WhatsApp`, `?de=Facebook` ou `?de=Google`. Sem isso, o site tenta descobrir sozinho.

## Publicar no site

**Área do administrador → Publicar no site** envia disciplinas, questões, concursos, flashcards e o acesso do administrador para o repositório. É preciso uma chave do GitHub (fine-grained token) limitada ao repositório, com **Contents: Read and write**. O passo a passo está na própria tela. A chave não entra no site nem no backup.

Os arquivos precisam estar na raiz do repositório. Se outro navegador tiver publicado antes, o site avisa antes de substituir.

## Dados locais e publicação

Questões cadastradas, alterações, flashcards e histórico são guardados no IndexedDB deste navegador. Histórico e anotações só passam para outro aparelho pela conta do aluno. O conteúdo só chega ao site quando você publica. Limpar os dados do navegador apaga suas alterações locais. **Exporte um backup regularmente.**

Para atualizar o site, use **Publicar no site** ou exporte o site completo e substitua os arquivos. O backup inclui o histórico e as anotações; a distribuição do site inclui questões e cartões, sem histórico pessoal. O backup de conteúdo não altera a senha do gerenciador.

## Offline

No gerenciador, abra Importar e backup e baixe **Gerenciador offline (.html)**. O arquivo contém a base atual, imagens, flashcards e a configuração de acesso. Pode ser aberto no navegador sem servidor nem internet. Não abra o index.html do pacote de publicação diretamente pelo explorador de arquivos: seus módulos e arquivos JSON precisam ser servidos por HTTP/HTTPS. Para usar sem servidor, escolha o HTML offline gerado.

O site hospedado também mantém cache dos recursos para uso offline após o primeiro acesso completo, quando o navegador permite service workers. Novos cadastros continuam no navegador: use o backup para transferi-los.

## Cadastro e importação

Cadastro com formatos A–E, A–D ou Certo/Errado; disciplina, assunto, banca, ano, concurso, cargo, escolaridade, enunciado, alternativas, gabarito, explicação e imagens PNG/JPG/WebP/GIF (até 3 MB por imagem). Explicação é opcional; os cadastros sem comentário aparecem como pendentes.

Importações TXT/JSON são conferidas antes de gravar. O assunto é obrigatório no TXT. A disciplina escolhida é aplicada ao lote. Duplicatas com mesmo enunciado e alternativas são ignoradas.

A imagem do enunciado aparece antes do texto. Para colocá-la em outro ponto, escreva `[imagem]` no lugar desejado.

### TXT

```text
ENUNCIADO: Escreva a pergunta.
A) Alternativa A
B) Alternativa B
C) Alternativa C
D) Alternativa D
CORRETA: B
EXPLICACAO: Comentário da resposta.
---
ENUNCIADO: Escreva uma afirmação.
CORRETA: CERTO
EXPLICACAO: Comentário da resposta.
```

Use `---` em uma linha para separar questões. A quantidade de alternativas A–E/A–D é inferida. Para Certo/Errado, omita as alternativas e informe CORRETA: CERTO ou CORRETA: ERRADO.

### JSON

Lista de objetos com `subject`, `type` ("5", "4" ou "ce"), `statement`, `options` (textos), `answer` (índice começando em zero), `explanation`, `board` e `year`. O importador aceita também enunciado, alternativas, correta, explicacao e assunto. Imagens são data URLs dos tipos permitidos. Arquivos JSON por disciplina exportados pelo gerenciador são compatíveis com a importação.

## Organização dos arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| index.html | Estrutura, idioma, título, favicon PQ e carregamento dos recursos. |
| styles.css | Tema escuro, painéis, formulários, questões, tesoura, login e responsividade. |
| app.js | Navegação, login local, gerenciador, estudo, paginação, cortes, simulados e exportações. |
| core.js | Sorteio, nota, leitura das questões coladas, IndexedDB, transações, validação, leitura TXT, escape de conteúdo e geração ZIP. |
| conta.js | Login com Google, chamadas ao banco e contagem de acessos. |
| editor.js | Campo de comentário com formatação. |
| comunidade.js | Avatares, porcentagem das alternativas, comentários, curtidas e avisos do sino. |
| sw.js | Cache da aplicação e dos arquivos de disciplinas para uso offline. |
| admin-config.json | Configuração do acesso local ao gerenciador, sem senha em texto. |
| data/manifest.json | Disciplinas, assuntos, contagens, concursos, flashcards e controle de limpeza. |
| data/<disciplina>.json | Questões de cada disciplina, carregadas sob demanda. |
| .nojekyll | Publicação estática sem processamento Jekyll. |
| README.md | Instruções de publicação, uso e manutenção. |

## Conteúdo inicial

Concurso da Prefeitura de Patis, Edital 01/2026 (1ª Retificação): 65 cargos, 30 disciplinas e os assuntos do Anexo IV. Cada prova tem 30 questões com pesos 5, 3 e 2, somando 100 pontos, e mínimo de 50% dos pontos. O banco inicial reúne questões de provas da COTEC (com a origem indicada) e questões inéditas.

O campo `resetId` do manifest limpa, uma única vez, o conteúdo e o histórico guardados em cada navegador. Troque o valor somente se quiser zerar tudo novamente.
