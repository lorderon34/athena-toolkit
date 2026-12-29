# ATHENA Toolkit 2.0

**Central técnica portátil para diagnóstico, manutenção e recuperação.**  
[🌐 Abrir a documentação do projeto](https://lorderon34.github.io/athena-toolkit/)

![Captura do assistente de sintomas ATHENA Toolkit 2.0](assets/assistente.png)

## O que é

ATHENA Toolkit 2.0 é uma adaptação independente de um kit multiboot para uso técnico, com um painel WPF e recursos de diagnóstico, backup verificado, relatórios, orientação por sintomas e recuperação.

**O repositório contém a documentação, capturas da interface e o código-fonte aprovado na edição de fontes do GitHub Releases.** Não disponibiliza ISOs, executáveis de terceiros, drivers pessoais nem o pacote completo inicializável. Use licenças legítimas e fontes oficiais para preparar uma mídia independente.

## Download

[Baixar ATHENA Toolkit 2.0 — fontes e guia (ZIP)](https://github.com/lorderon34/athena-toolkit/releases/download/v2.0.0-source/ATHENA-Toolkit-2.0-fontes.zip) · [Notas e SHA-256](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.0.0-source) · [Contador real de downloads](https://lorderon34.github.io/athena-toolkit/#download).

A edição de fontes deve ser extraída e preparada conforme seu guia; não é um instalador autossuficiente. O contador consulta o download_count público do arquivo ZIP no GitHub Releases e não contabiliza pessoas únicas.

### Recursos documentados

- 73 ações no painel, preservadas na revisão 2.0.
- Modo iniciante com 7 páginas e modo avançado com 12 páginas, incluindo o assistente de sintomas.
- Quatro fluxos guiados: PC lento, Windows que não inicia, sem internet e recuperar arquivos.
- Diagnóstico com indicadores e relatório HTML/JSON; backup com seleção, prévia, confirmação e SHA-256.
- Histórico comparativo, checklist pós-instalação e progresso baseado em etapas e contagens reais.
- 9 ambientes de boot; 11 pacotes extras de ferramentas no acervo pessoal preparado.

## Guia de uso

1. [Preparação segura e verificação dos arquivos](https://lorderon34.github.io/athena-toolkit/#primeiros-passos): preserve o conteúdo do USB, escolha a unidade correta, confirme capacidade e compatibilidade.
2. Para uma mídia multiboot independente, obtenha o [Ventoy](https://www.ventoy.net/en/download.html), verifique o hash e siga o [manual oficial](https://www.ventoy.net/en/doc_start.html). A instalação inicial apaga o dispositivo USB escolhido. Não execute outro gravador por cima de uma mídia multiboot existente.
3. Baixe as imagens compatíveis nos [fornecedores oficiais](https://lorderon34.github.io/athena-toolkit/#links), valide sua origem e compare hashes. No PowerShell, na pasta do arquivo baixado, use Get-FileHash -LiteralPath ".\arquivo.iso" -Algorithm SHA256 (substitua pelo nome correto e compare com o SHA-256 oficial da mesma versão).
4. Se você já possui uma mídia ATHENA preparada e íntegra, abra **INICIAR-ATHENA.cmd** no Windows ou escolha a opção de recuperação no [menu de boot](https://lorderon34.github.io/athena-toolkit/#boot). Consulte o [assistente](https://lorderon34.github.io/athena-toolkit/#assistente) antes de qualquer reparo.
5. Em uma recuperação de dados, sempre grave os resultados em outro dispositivo saudável. Não formate, não faça benchmark em disco suspeito e preserve a origem até conferir a integridade da cópia.

## Links oficiais

**Preparação de mídia:** [Ventoy](https://www.ventoy.net/en/download.html) · [Windows 11 ISO](https://www.microsoft.com/pt-br/software-download/windows11) · [AtlasOS](https://atlasos.net/docs/install/) · [Windows ADK / WinPE](https://learn.microsoft.com/pt-br/windows-hardware/get-started/adk-install).

**Recuperação e boot:** [Hiren’s BootCD PE](https://www.hirensbootcd.org/download/) · [SystemRescue](https://www.system-rescue.org/download/) · [Rescuezilla](https://rescuezilla.com/download.html) · [GParted Live](https://gparted.org/download.php) · [Linux Mint](https://www.linuxmint.com/download.php) · [Memtest86+](https://memtest.org/) · [PassMark MemTest86](https://www.memtest86.com/download.htm).

**Utilitários e dependências:** consulte a [lista agrupada de downloads oficiais](https://lorderon34.github.io/athena-toolkit/#links). Cada componente segue os próprios termos. Esta documentação não oferece espelhos ou instaladores.

## Validação e limites

- As 9 entradas de boot foram verificadas em ambiente virtual isolado.
- O painel WPF, as 73 ações, navegação, pesquisa e rotas do assistente foram conferidos; as rotas foram testadas sem executar operações destrutivas.
- Cópia de arquivos sintéticos entre discos verificada por SHA-256 e testes de integridade e progresso.
- A aplicação completa do AtlasOS não foi validada. Preparar o instalador Windows não significa que o AtlasOS já foi aplicado.
- Não há certificação de estabilidade, cobertura universal de hardware ou validação individual de todos os utilitários. Compare relatórios do mesmo computador. N/D significa indisponibilidade da leitura, não ausência de falha.

## Procedência

O projeto deriva do [Pendrive Kit Técnico, de Felipe Saliba](https://github.com/felipevieiraSR/pendrive-kit-tecnico), cujo repositório informa licença MIT. A adaptação ATHENA é independente e não tem vínculo oficial com Microsoft, AtlasOS, Ventoy ou demais fornecedores. As licenças e marcas dos componentes de terceiros permanecem aplicáveis; não há licença única concedida sobre a coleção inteira.

## Site estático

Os arquivos index.html e assets/ formam a página de documentação PT-BR, responsiva e sem frameworks, scripts de rastreamento ou autenticação. A área de downloads consulta a API pública do GitHub. Os arquivos estão preparados para publicação via GitHub Pages na raiz deste repositório (.nojekyll).
