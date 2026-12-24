# Projeto Questões (PQ)

Plataforma de estudos para concursos: concursos por cargo, prática de questões, simulados com tempo, caderno de erros, desempenho por conteúdo e administração de conteúdo. HTML, CSS e JavaScript, compatíveis com GitHub Pages.

## Publicar no GitHub Pages

1. Extraia o ZIP.
2. Coloque todo o conteúdo extraído na raiz do seu repositório: index.html, styles.css, app.js, core.js, sw.js, admin-config.json, README.md, .nojekyll e a pasta data. Não envie apenas o ZIP.
3. No repositório, abra Settings → Pages.
4. Em Build and deployment, selecione Deploy from a branch. Selecione a branch main e a pasta /(root), depois Save.
5. Aguarde a publicação e abra o endereço exibido pelo GitHub.

Todos os caminhos são relativos, inclusive dados, imagens e service worker; funcionam em um domínio próprio ou no endereço usuario.github.io/repositorio/. O arquivo .nojekyll desativa o processamento de Jekyll. A pasta data precisa acompanhar o index.html. Nenhum pacote precisa ser instalado para hospedar o site.

## Área do administrador: usuário e senha

Clique em **Área do administrador**. Use o usuário e a senha fornecidos na conversa da entrega. Por privacidade, a senha em texto não acompanha os arquivos que serão publicados. O usuário inicial é **admin**.

Os botões de cadastro, edição, exclusão, disciplinas, importação, exportação e administração de flashcards ficam ocultos ou bloqueados na interface antes do login. URLs diretas de telas administrativas também levam ao formulário de acesso. A sessão termina ao sair ou recarregar a página.

**Limite importante:** GitHub Pages oferece hospedagem estática. Esta verificação de usuário e senha é um bloqueio da interface feito no navegador, e pode ser contornado por alguém com conhecimento técnico. Não é autenticação de servidor, não mantém código ou banco de questões em segredo e não autoriza escritas remotas. Para autenticação real, será necessário integrar um serviço externo que valide a sessão e as permissões no servidor. Não coloque dados confidenciais no banco publicado.

O arquivo admin-config.json guarda usuário, salt aleatório, número de iterações e hash PBKDF2-SHA256; não guarda a senha em texto. Em **Alterar acesso**, informe a senha atual e a nova senha. Essa mudança vale no navegador em uso. Para aplicá-la na publicação, clique em **Importar e backup → Site completo (.zip)** e substitua os arquivos no GitHub. O admin-config.json exportado contém a configuração atualizada.

## Praticar questões

1. Abra Questões.
2. Escolha uma disciplina e, se quiser, um assunto.
3. Inicie a prática. São mostradas **10 questões por página**, sem uma tela individual para cada questão.
4. Selecione uma alternativa e clique em **Conferir resposta** na própria questão.
5. Use a tesoura à direita para riscar uma alternativa. Toque novamente para restaurar. Riscar a alternativa selecionada desmarca a resposta.
6. Navegue entre páginas. As alternativas marcadas, respostas corrigidas e cortes são mantidos durante a rodada. Só respostas confirmadas contam no resultado e no histórico.

Na última página pode haver menos de 10 questões. Depois de corrigida, a questão não aceita troca de resposta ou novos cortes. A explicação aparece após a confirmação.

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

Reúne toda questão que o aluno já errou, com a alternativa marcada, a certa, a explicação e um espaço para anotação. Fica em **A superar** enquanto a última resposta for errada e passa para **Superadas** quando é acertada. A aba **Anotadas** reúne toda questão com anotação, mesmo sem erro. O botão **Anotar** aparece em cada questão, na prática, no simulado e no resultado. O gabarito fica escondido enquanto a questão não foi respondida ou está em um simulado em andamento. Dá para filtrar por matéria e conteúdo e refazer. Respostas anteriores a esta versão não guardaram a alternativa marcada.

## Desempenho

Gráfico de acertos e erros, gráfico de questões por dia com botões de intervalo (7, 15, 30 e 90 dias, tudo ou datas escolhidas), resultado por matéria e, dentro dela, por conteúdo, do pior para o melhor. **Onde você mais erra** considera conteúdos com pelo menos 5 respostas. Todas as respostas contam, inclusive as repetidas.

## Levar o progresso para outro aparelho

Em **Desempenho**, **Salvar meu progresso** baixa um arquivo JSON com respostas, caderno de erros, anotações, cargo e nome usado no feedback. No outro aparelho, **Carregar progresso** soma ao que já existe, sem apagar nem contar em dobro. Não é automático e não leva uma rodada em andamento.

## Flashcards

O aluno vê o item como **Em breve**. O administrador continua podendo cadastrar cartões.

## Aviso de IA e feedback

O Início avisa que parte do conteúdo foi gerada por IA, e cada questão de IA leva um selo. O aluno informa o nome e envia nota, sugestão ou aviso de erro em uma questão sem sair do site. O nome fica lembrado no navegador dele.

Em **Área do administrador → Feedback dos alunos**, siga os passos para ligar um formulário do Google Forms. Sem formulário, o aluno copia a mensagem e envia por conta própria.

## Cadastrar com IA

Há dois modos:

- **Extrair de prova:** copia questões de uma prova anterior. Na IA, anexe a prova e o gabarito em PDF junto com o pedido. Banca, ano, concurso e cargo são guardados.
- **Criar inéditas:** a IA elabora questões a partir do conteúdo do edital para o cargo escolhido. Aparecem com o selo **Gerada por IA. Pode conter erros.**

Passos:

1. Escolha o modo, o cargo e a prova. Assuntos, nível e conteúdo do edital entram sozinhos no pedido.
2. Clique em **Copiar pedido** e envie na IA.
3. Cole a resposta inteira e clique em **Conferir e enviar para revisão**.
4. Se houver erro, use **Copiar pedido de correção**. Se faltar questão, use **Copiar pedido para continuar**. Envie na mesma conversa da IA.
5. Em **A revisar**, complete assunto ou imagem quando solicitado e aprove cada questão.

A IA pode errar gabarito e legislação: confira antes de aprovar. As questões a revisar ficam somente neste navegador e entram no backup completo.

## Publicar no site

**Área do administrador → Publicar no site** envia disciplinas, questões, concursos, flashcards e o acesso do administrador para o repositório. É preciso uma chave do GitHub (fine-grained token) limitada ao repositório, com **Contents: Read and write**. O passo a passo está na própria tela. A chave não entra no site nem no backup.

Os arquivos precisam estar na raiz do repositório. Se outro navegador tiver publicado antes, o site avisa antes de substituir.

## Dados locais e publicação

Questões cadastradas, alterações, flashcards e histórico são guardados no IndexedDB deste navegador. Histórico e anotações só passam para outro aparelho pelo arquivo de progresso. O conteúdo só chega ao site quando você publica. Limpar os dados do navegador apaga suas alterações locais. **Exporte um backup regularmente.**

Para atualizar o site, use **Publicar no site** ou exporte o site completo e substitua os arquivos. O backup inclui o histórico e as anotações; a distribuição do site inclui questões e cartões, sem histórico pessoal. O backup de conteúdo não altera a senha do gerenciador.

## Offline

No gerenciador, abra Importar e backup e baixe **Gerenciador offline (.html)**. O arquivo contém a base atual, imagens, flashcards e a configuração de acesso. Pode ser aberto no navegador sem servidor nem internet. Não abra o index.html do pacote de publicação diretamente pelo explorador de arquivos: seus módulos e arquivos JSON precisam ser servidos por HTTP/HTTPS. Para usar sem servidor, escolha o HTML offline gerado.

O site hospedado também mantém cache dos recursos para uso offline após o primeiro acesso completo, quando o navegador permite service workers. Novos cadastros continuam no navegador: use o backup para transferi-los.

## Cadastro e importação

Cadastro com formatos A–E, A–D ou Certo/Errado; disciplina, assunto, banca, ano, concurso, cargo, escolaridade, enunciado, alternativas, gabarito, explicação e imagens PNG/JPG/WebP/GIF (até 3 MB por imagem). Explicação é opcional; os cadastros sem comentário aparecem como pendentes.

Importações TXT/JSON são conferidas antes de gravar. O assunto é obrigatório no TXT. A disciplina escolhida é aplicada ao lote. Duplicatas com mesmo enunciado e alternativas são ignoradas.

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
| core.js | Sorteio, nota, leitura da resposta da IA, IndexedDB, transações, validação, leitura TXT, escape de conteúdo e geração ZIP. |
| sw.js | Cache da aplicação e dos arquivos de disciplinas para uso offline. |
| admin-config.json | Configuração do acesso local ao gerenciador, sem senha em texto. |
| data/manifest.json | Disciplinas, assuntos, contagens, concursos, flashcards e controle de limpeza. |
| data/<disciplina>.json | Questões de cada disciplina, carregadas sob demanda. |
| .nojekyll | Publicação estática sem processamento Jekyll. |
| README.md | Instruções de publicação, uso e manutenção. |

## Conteúdo inicial

Concurso da Prefeitura de Patis, Edital 01/2026 (1ª Retificação): 65 cargos, 30 disciplinas e os assuntos do Anexo IV. Cada prova tem 30 questões com pesos 5, 3 e 2, somando 100 pontos, e mínimo de 50% dos pontos. O banco inicial reúne questões de provas da COTEC (com a origem indicada) e questões inéditas geradas por IA.

O campo `resetId` do manifest limpa, uma única vez, o conteúdo e o histórico guardados em cada navegador. Troque o valor somente se quiser zerar tudo novamente.
