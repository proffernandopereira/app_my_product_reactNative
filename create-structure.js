const fs = require("fs");
const path = require("path");

function createDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log("📁 Diretório criado:", dirPath);
  }
}

function createFile(filePath) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "");
    console.log("📄 Arquivo criado:", filePath);
  }
}

// Base path
const base = path.join(__dirname, "src");

// Estrutura de diretórios
const structure = [
  "navigation",
  "presentation/screens",
  "presentation/components",
  "domain/entities",
  "domain/repositories",
  "domain/usecases",
  "data/datasources",
  "data/repositories",
];

// Criar diretórios
structure.forEach((dir) => createDir(path.join(base, dir)));

// Estrutura de arquivos
const files = [
  "navigation/AppNavigator.tsx",

  "presentation/screens/ProductListScreen.tsx",
  "presentation/screens/ProductListScreen.styles.ts",
  "presentation/screens/ScannerScreen.tsx",
  "presentation/screens/ScannerScreen.styles.ts",
  "presentation/screens/ProductFormScreen.tsx",
  "presentation/screens/ProductFormScreen.styles.ts",

  "domain/entities/Product.ts",
  "domain/repositories/ProductRepository.ts",
  "domain/usecases/saveProduct.ts",
  "domain/usecases/listProducts.ts",

  "data/datasources/LocalProductDataSource.ts",
  "data/repositories/ProductRepositoryImpl.ts"
];

// Criar arquivos
files.forEach((file) => createFile(path.join(base, file)));

console.log("\n✨ Estrutura criada com sucesso!");
console.log("➡ Agora é só preencher os arquivos! 🚀");
