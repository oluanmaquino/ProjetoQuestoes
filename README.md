# Projeto Questões (PQ)

Plataforma de estudos para concursos: prática de questões, simulados, flashcards e gerenciador de conteúdo. HTML, CSS e JavaScript, compatíveis com GitHub Pages. Desenvolvido por [@luanm.aquino](https://www.instagram.com/luanm.aquino/).

## Publicar no GitHub Pages

1. Extraia o ZIP Projeto-Questoes-GitHub.zip.
2. Coloque todo o conteúdo extraído na raiz do seu repositório: index.html, styles.css, app.js, core.js, sw.js, admin-config.json, README.md, .nojekyll e a pasta data. Não envie apenas o ZIP.
3. No repositório, abra Settings → Pages.
4. Em Build and deployment, selecione Deploy from a branch. Selecione a branch main e a pasta /(root), depois Save.
5. Aguarde a publicação e abra o endereço exibido pelo GitHub.

Todos os caminhos são relativos, inclusive dados, imagens e service worker; funcionam em um domínio próprio ou no endereço usuario.github.io/repositorio/. O arquivo .nojekyll desativa o processamento de Jekyll. A pasta data precisa acompanhar o index.html. Nenhum pacote precisa ser instalado para hospedar o site.

## Gerenciar conteúdo: usuário e senha

Clique em **Gerenciar conteúdo**. Use o usuário e a senha fornecidos na conversa da entrega. Por privacidade, a senha em texto não acompanha os arquivos que serão publicados. O usuário inicial é **admin**.

Os botões de cadastro, edição, exclusão, disciplinas, importação, exportação e administração de flashcards ficam ocultos ou bloqueados na interface antes do login. URLs diretas de telas administrativas também levam ao formulário de acesso. A sessão termina ao sair ou recarregar a página.

**Limite importante:** GitHub Pages oferece hospedagem estática. Esta verificação de usuário e senha é um bloqueio da interface feito no navegador, e pode ser contornado por alguém com conhecimento técnico. Não é autenticação de servidor, não mantém código ou banco de questões em segredo e não autoriza escritas remotas. Para autenticação real, será necessário integrar um serviço externo que valide a sessão e as permissões no servidor. Não coloque dados confidenciais no banco publicado.

O arquivo admin-config.json guarda usuário, salt aleatório, número de iterações e hash PBKDF2-SHA256; não guarda a senha em texto. Em **Alterar acesso**, informe a senha atual e a nova senha. Essa mudança vale no navegador em uso. Para aplicá-la na publicação, clique em **Importar / exportar → Site completo (.zip)** e substitua os arquivos no GitHub. O admin-config.json exportado contém a configuração atualizada.

## Praticar questões

1. Abra Questões.
2. Escolha uma disciplina e, se quiser, um assunto.
3. Inicie a prática. São mostradas **10 questões por página**, sem uma tela individual para cada questão.
4. Selecione uma alternativa e clique em **Conferir resposta** na própria questão.
5. Use a tesoura à direita para riscar uma alternativa. Toque novamente para restaurar. Riscar a alternativa selecionada desmarca a resposta.
6. Navegue entre páginas. As alternativas marcadas, respostas corrigidas e cortes são mantidos durante a rodada. Só respostas confirmadas contam no resultado e no histórico.

Na última página pode haver menos de 10 questões. Depois de corrigida, a questão não aceita troca de resposta ou novos cortes. A explicação aparece após a confirmação.

## Simulados

Selecione disciplinas, formato e quantidade (1 a 200). As questões são sorteadas sem repetição e também aparecem em páginas de 10. A tesoura e a seleção são independentes em cada questão. O resultado e as explicações aparecem ao finalizar. Questões não respondidas são indicadas separadamente. Cada resposta entra uma única vez no histórico.

## Dados locais e publicação

Questões cadastradas, alterações, flashcards e histórico são guardados no IndexedDB deste navegador. Não existe sincronização automática entre computadores nem gravação no repositório do GitHub. Limpar os dados do navegador apaga suas alterações locais. **Exporte um backup regularmente.**

Para distribuir uma atualização: entre no gerenciador, faça as alterações, exporte o site completo e substitua os arquivos publicados. O backup inclui o histórico; a distribuição do site inclui questões e cartões, sem histórico pessoal. O backup de conteúdo não altera a senha do gerenciador.

## Offline

No gerenciador, abra Importar / exportar e baixe **Gerenciador offline (.html)**. O arquivo contém a base atual, imagens, flashcards e a configuração de acesso. Pode ser aberto no navegador sem servidor nem internet. Não abra o index.html do pacote de publicação diretamente pelo explorador de arquivos: seus módulos e arquivos JSON precisam ser servidos por HTTP/HTTPS. Para usar sem servidor, escolha o HTML offline gerado.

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
| core.js | IndexedDB, transações, validação, leitura TXT, escape de conteúdo e geração ZIP. |
| sw.js | Cache da aplicação e dos arquivos de disciplinas para uso offline. |
| admin-config.json | Configuração do acesso local ao gerenciador, sem senha em texto. |
| data/manifest.json | Disciplinas, assuntos, contagens, flashcards e relatório da migração. |
| data/<disciplina>.json | Questões de cada disciplina, carregadas sob demanda. |
| .nojekyll | Publicação estática sem processamento Jekyll. |
| README.md | Instruções de publicação, uso e manutenção. |

## Base migrada

Foram preservadas **1.286 questões válidas e 8 flashcards** da pasta principal do ZIP original. A cópia antiga duplicada foi desconsiderada. Cinco arquivos de Português estavam vazios, e a referência de Direitos Humanos não tinha arquivo. Os nomes dos assuntos foram mantidos para cadastro posterior. O conteúdo e os gabaritos foram preservados, sem revisão pedagógica.
