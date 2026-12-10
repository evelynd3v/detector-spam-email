import assert from "node:assert/strict";
import { treinar } from "./modelo.mjs";
import { exemplos } from "./exemplos.mjs";

const classificar = treinar(exemplos);
assert.equal(classificar("Clique agora para ganhar um prêmio em dinheiro").classe, "spam");
assert.equal(classificar("O relatório da reunião está em anexo para revisão").classe, "legitimo");
assert.deepEqual(classificar("xyz abc"), { classe: "inconclusivo", pontuacao: null });
assert.deepEqual(classificar(""), { classe: "inconclusivo", pontuacao: null });
console.log("Quatro verificações passaram.");
