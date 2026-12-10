# Detector de spam por e-mail

Aplicação web em português que classifica o assunto e o corpo de um e-mail como provável spam, provavelmente legítimo ou inconclusivo. A classificação acontece localmente no navegador.

## Como executar

Na pasta do projeto, execute `python -m http.server 8000 --bind 127.0.0.1` e acesse http://127.0.0.1:8000. O Python serve os arquivos localmente. O aplicativo não tem dependências externas.

## Como funciona

O classificador Naive Bayes multinomial aprende a frequência das palavras em mensagens rotuladas. A normalização remove acentos e diferenças de capitalização. A suavização de Laplace evita probabilidades nulas. Palavras fora do vocabulário são ignoradas. O resultado é inconclusivo quando nenhuma palavra é conhecida ou a pontuação fica entre 40 e 60.

A amostra inicial tem 16 mensagens fictícias. A pontuação expressa a estimativa interna do modelo e não foi calibrada com e-mails reais. Para experimentar outros exemplos, edite `exemplos.mjs` e recarregue a página.

## Verificação

Execute `node verificar.mjs` para testar casos de spam, e-mail legítimo e vocabulário desconhecido.
