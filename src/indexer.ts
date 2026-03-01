import * as ts from "typescript";
import * as fs from "fs";
import * as path from "path";

export interface MethodMetadata {
  qualifiedName: string;
  filePath: string;
  startLine: number;
  endLine: number;
}

function extractMethodsFromClass(
  classNode: ts.ClassDeclaration,
  sourceFile: ts.SourceFile,
  filePath: string
): MethodMetadata[] {
  const methods: MethodMetadata[] = [];
  const className = classNode.name?.getText(sourceFile) ?? "AnonymousClass";

  ts.forEachChild(classNode, (node) => {
    if (ts.isMethodDeclaration(node)) {
      const methodName = node.name.getText(sourceFile);
      const startPos = node.getStart(sourceFile);
      const endPos = node.getEnd();

      const startLineInfo = sourceFile.getLineAndCharacterOfPosition(startPos);
      const endLineInfo = sourceFile.getLineAndCharacterOfPosition(endPos);

      methods.push({
        qualifiedName: `${className}.${methodName}`,
        filePath: filePath,
        startLine: startLineInfo.line + 1,
        endLine: endLineInfo.line + 1,
      });
    }
  });

  return methods;
}

function indexFile(filePath: string): MethodMetadata[] {
  const absolutePath = path.resolve(filePath);
  const content = fs.readFileSync(absolutePath, "utf-8");

  const sourceFile = ts.createSourceFile(
    path.basename(filePath),
    content,
    ts.ScriptTarget.Latest,
    true
  );

  const methods: MethodMetadata[] = [];

  function visit(node: ts.Node): void {
    if (ts.isClassDeclaration(node)) {
      const classMethods = extractMethodsFromClass(node, sourceFile, absolutePath);
      methods.push(...classMethods);
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);

  return methods;
}

export function indexDirectory(directoryPath: string): MethodMetadata[] {
  const absoluteDir = path.resolve(directoryPath);
  const allMethods: MethodMetadata[] = [];

  const files = fs.readdirSync(absoluteDir);

  for (const file of files) {
    if (file.endsWith(".ts")) {
      const filePath = path.join(absoluteDir, file);
      const stat = fs.statSync(filePath);

      if (stat.isFile()) {
        const methods = indexFile(filePath);
        allMethods.push(...methods);
      }
    }
  }

  return allMethods;
}
