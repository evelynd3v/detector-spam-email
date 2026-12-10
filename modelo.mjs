function termos(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .match(/[a-z]+|\d+/g) ?? [];
}

export function treinar(exemplos) {
  const classes = ["spam", "legitimo"];
  const vocabulario = new Set();
  const estatisticas = new Map(classes.map(classe => [
    classe, { documentos: 0, total: 0, contagens: new Map() }
  ]));

  for (const [classe, texto] of exemplos) {
    const dados = estatisticas.get(classe);
    dados.documentos++;
    for (const termo of termos(texto)) {
      vocabulario.add(termo);
      dados.total++;
      dados.contagens.set(termo, (dados.contagens.get(termo) ?? 0) + 1);
    }
  }

  if (classes.some(classe => !estatisticas.get(classe).documentos) || !vocabulario.size) {
    throw new Error("Inclua exemplos nas duas classes e pelo menos uma palavra.");
  }

  return texto => {
    const conhecidos = termos(texto).filter(termo => vocabulario.has(termo));
    if (!conhecidos.length) return { classe: "inconclusivo", pontuacao: null };

    const [spam, legitimo] = classes.map(classe => {
      const { documentos, total, contagens } = estatisticas.get(classe);
      return conhecidos.reduce((soma, termo) =>
        soma + Math.log((1 + (contagens.get(termo) ?? 0)) / (total + vocabulario.size)),
      Math.log(documentos / exemplos.length));
    });

    const pontuacao = 1 / (1 + Math.exp(legitimo - spam));
    return {
      classe: pontuacao >= 0.60 ? "spam" : pontuacao <= 0.40 ? "legitimo" : "inconclusivo",
      pontuacao
    };
  };
}
