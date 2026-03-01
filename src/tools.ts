import { MethodMetadata } from "./indexer";
import { readLines } from "./fileReader";

export function searchSymbol(name: string, index: MethodMetadata[]): string[] {
  return index
    .filter((method) =>
      method.qualifiedName.toLowerCase().includes(name.toLowerCase())
    )
    .map((method) => method.qualifiedName);
}

export async function getMethod(
  symbol: string,
  index: MethodMetadata[]
): Promise<string | null> {
  const method = index.find((m) => m.qualifiedName === symbol);

  if (!method) {
    return null;
  }

  const content = await readLines(method.filePath, method.startLine, method.endLine);
  return content;
}
