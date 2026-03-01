import * as fs from "fs";
import { indexDirectory, MethodMetadata } from "./indexer";
import { searchSymbol, getMethod } from "./tools";

async function main(): Promise<void> {
  console.log("=== Code MCP POC ===\n");

  console.log("1. Indexando diretório example-src...\n");
  const index: MethodMetadata[] = indexDirectory("example-src");

  console.log("2. Símbolos encontrados:");
  for (const method of index) {
    console.log(`   - ${method.qualifiedName} (${method.filePath}:${method.startLine}-${method.endLine})`);
  }
  console.log();

  console.log("3. Buscando símbolos que contêm 'login':");
  const loginResults = searchSymbol("login", index);
  for (const result of loginResults) {
    console.log(`   - ${result}`);
  }
  console.log();

  console.log("4. Extraindo método AuthService.login:\n");
  const methodContent = await getMethod("AuthService.login", index);
  if (methodContent) {
    console.log("--- Conteúdo do método ---");
    console.log(methodContent);
    console.log("--------------------------\n");
  } else {
    console.log("   Método não encontrado.\n");
  }

  console.log("5. Comparação de tamanhos:");
  const loginMethod = index.find((m) => m.qualifiedName === "AuthService.login");
  if (loginMethod && methodContent) {
    const fullFileSize = fs.statSync(loginMethod.filePath).size;
    const methodSize = Buffer.byteLength(methodContent, "utf-8");

    console.log(`   - Arquivo inteiro: ${fullFileSize} bytes`);
    console.log(`   - Método isolado:  ${methodSize} bytes`);
    console.log(`   - Economia:        ${((1 - methodSize / fullFileSize) * 100).toFixed(1)}%`);
  }

  console.log("\n=== POC Concluída ===");
}

main().catch(console.error);
