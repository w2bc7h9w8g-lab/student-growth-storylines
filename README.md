# Student Growth Storylines

Crie um protótipo web completo, navegável e visualmente impressionante para apresentação institucional de um produto chamado "Journey — Student Development". É uma plataforma de acompanhamento contínuo do desenvolvimento individual de alunos, inicialmente pensada para a Escola Americana de Petrópolis. O objetivo é demonstrar como registros cotidianos feitos por professores se transformam em uma timeline longitudinal e em um relatório anual baseado em evidências.

IMPORTANTE: entregar uma experiência funcional de demonstração com dados fictícios, sem alegar integração real com sistemas escolares e sem exigir backend/autenticação real nesta primeira versão. Use dados mockados persistidos em estado/localStorage se conveniente. Interface em português do Brasil, com alguns termos educacionais em inglês apenas onde fizer sentido. Responsiva, desktop-first mas ótima no celular.

DIREÇÃO VISUAL:
- SaaS educacional premium, elegante, acolhedor e institucional.
- Paleta: azul-marinho profundo, azul petróleo, branco quente, cinzas claros e acento verde/teal discreto.
- Tipografia moderna, excelente hierarquia, cartões limpos, gráficos refinados, ícones Lucide, espaçamento generoso.
- Evitar aparência infantil/cartoon. Público: direção, coordenação, professores e famílias.
- Marca "JOURNEY" com subtítulo "Student Development Platform". Inserir selo discreto "DEMO • DADOS FICTÍCIOS".
- Criar layout com sidebar fixa no desktop e navegação adaptada no mobile.

NARRATIVA DO PRODUTO:
"Cada aluno tem uma trajetória única. O Journey transforma observações cotidianas em uma visão contínua, contextualizada e individual do desenvolvimento — valorizando evidências, conquistas e próximos passos."

ESTRUTURA E TELAS:
1) DASHBOARD / VISÃO GERAL:
- Boas-vindas "Bom dia, equipe pedagógica".
- Cards KPI: 248 alunos acompanhados, 1.386 registros no ano, 92% dos alunos com registros recentes, 18 alunos para acompanhamento.
- Gráfico de registros ao longo dos meses e distribuição por dimensões (Acadêmica, Linguística, Social, Emocional, Criativa).
- Feed de registros recentes com nome fictício do aluno, turma, dimensão, professor e data.
- Bloco "Atenção pedagógica" com alertas neutros, nunca diagnósticos: alunos com poucos registros recentes ou habilidades que merecem observação.
- Filtros de período, turma e dimensão funcionais.

2) ALUNOS:
- Lista pesquisável e filtrável de alunos com avatar/iniciais, nome, turma, status de acompanhamento, número de registros e última atualização.
- Dados fictícios coerentes para pelo menos 8 alunos em diferentes turmas.
- Ao clicar em aluno, abrir perfil detalhado.

3) PERFIL DO ALUNO / TIMELINE:
- Perfil do aluno fictício Lucas Martins, Grade 4, turma 4A, ano letivo 2027.
- Cabeçalho com iniciais/avatar, turma, período e resumo.
- Indicadores de acompanhamento por dimensão.
- Timeline cronológica com observações reais fictícias distribuídas ao longo do ano (fevereiro a novembro), com data, dimensão, professor, contexto/atividade, observação objetiva e evidência/anexo ilustrativo.
- Filtros por dimensão, professor e período.
- Destaques de evolução e conquistas, sem transformar registros isolados em conclusões definitivas.
- Aba "Visão geral", "Linha do tempo", "Competências" e "Relatório anual".
- Incluir linguagem de desenvolvimento, evitar rótulos fixos sobre a criança.

4) NOVO REGISTRO:
- Formulário funcional de observação: selecionar aluno, data, dimensão, competência relacionada, contexto/atividade, observação descritiva, evidência opcional e próximo passo.
- Campo de observação com orientação: "Descreva o que você observou, em qual contexto e quais evidências sustentam essa percepção."
- Ação salvar registro atualiza a timeline e o feed com toast de sucesso.
- Permitir também escolher entre "Conquista", "Em desenvolvimento", "Precisa de novas oportunidades" como status da habilidade, sem notas numéricas ou diagnósticos.
- Interface rápida, simples, sem tornar o professor burocrata.

5) COMPETÊNCIAS:
- Visualização por dimensão e competência, com evolução temporal baseada na frequência e natureza dos registros.
- Explicar claramente que indicadores representam registros documentados e não uma nota, diagnóstico ou medida absoluta do aluno.
- Exemplos: comunicação, colaboração, autonomia, pensamento crítico, leitura, escrita, resolução de problemas, expressão em inglês, criatividade, autorregulação.

6) RELATÓRIO ANUAL:
- Para Lucas Martins, montar uma prévia bonita de relatório de fim de ano, estruturado em: síntese da trajetória; desenvolvimento acadêmico; desenvolvimento linguístico; competências sociais e emocionais; criatividade e pensamento crítico; conquistas e evidências; habilidades que merecem continuidade; recomendações pedagógicas para o próximo ciclo.
- O relatório deve parecer gerado a partir dos registros demonstrativos e trazer linguagem humana, equilibrada, específica e construtiva.
- Botão "Gerar prévia do relatório" funcional (pode compor a prévia localmente com os dados mockados), botão imprimir/exportar via window.print ou alternativa apropriada.
- Incluir aviso: "Relatório demonstrativo elaborado a partir dos registros fictícios desta apresentação. A versão institucional deverá passar por revisão e validação pedagógica antes de ser compartilhada com a família."

7) ÁREA DE COORDENAÇÃO:
- Visão de cobertura de registros por turma/professor, distribuição por dimensões e alunos que necessitam de mais observações.
- Não criar ranking de professores nem ranking de alunos.
- Foco em consistência documental e apoio pedagógico.

8) SOBRE O JOURNEY / COMO FUNCIONA:
- Apresentar fluxo em 4 etapas: professor registra observação; sistema organiza por dimensão/competência; timeline reúne evidências ao longo do ano; coordenação revisa e relatório anual é gerado.
- Explicar princípios: individualidade, continuidade, evidências, privacidade, revisão humana.
- Deixar claro: IA apoia a organização e a síntese dos registros, não avalia autonomamente o aluno nem substitui o julgamento profissional do professor.

INTERAÇÕES:
- Sidebar links realmente navegam entre telas.
- Busca e filtros funcionais.
- Cards de alunos clicáveis.
- Formulário de novo registro funcional, adicionando observação ao estado da aplicação e refletindo na timeline/feed.
- Abas de perfil funcionais.
- Botões de gerar prévia e imprimir relatório funcionais.
- Criar estados vazios e feedbacks visuais.
- Não deixar botões decorativos sem ação; se algo for apenas demonstrativo, sinalizar claramente.

DADOS E PRIVACIDADE:
- Usar apenas nomes e dados totalmente fictícios.
- Inserir aviso persistente "Ambiente demonstrativo — não inserir dados reais de alunos".
- Não incluir informações sensíveis, diagnósticos ou inferências sobre saúde/deficiência.
- Preparar a arquitetura visual para futura integração com backend e controle de acesso por perfil, mas não implementar integrações externas agora.

QUALIDADE:
- Criar um produto que eu possa abrir numa reunião e navegar como se fosse uma solução real em demonstração.
- Priorizar acabamento visual, consistência, conteúdo em português natural e fluxo de apresentação.
- Começar na tela Dashboard e incluir um acesso evidente ao perfil de Lucas Martins e ao relatório anual.
- Garanta que o projeto compile e que as principais interações funcionem.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://student-growth-storylines.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1211af49-18ec-44ba-8fe2-1549bde62029).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```


## Working agreements

- Keep demonstration data fictional; never commit identifiable student information.
- Treat observations as contextual evidence, not as grades, diagnoses, or definitive judgments.
- Keep AI-generated summaries subject to educator review before any family-facing use.
- Prefer small, documented changes so the project remains easy to review and maintain.

## Initial development priorities

1. Review the existing screens and core navigation.
2. Validate the observation-entry flow and timeline updates.
3. Define the data model for students, observations, dimensions, and competencies.
4. Plan authentication and role-based access before introducing real student records.
