/**
 * @fileOverview This file contains the "knowledge base" for Globalcare products,
 * reading from the filesystem to populate its data.
 */
import fs from 'fs';
import path from 'path';

type ProductInfo = {
  name: string;
  content: string;
};

let KNOWLEDGE_BASE: ProductInfo[] = [];

/**
 * Loads information from text files in specified public directories.
 */
function loadKnowledgeBase() {
  // Prevent re-loading in development environments with hot-reloading
  if (KNOWLEDGE_BASE.length > 0) {
    return;
  }

  const directoriesToScan = ['brochures', 'install_base'];
  const loadedProducts: ProductInfo[] = [];

  directoriesToScan.forEach(dirName => {
    const directoryPath = path.join(process.cwd(), 'public', dirName);
    
    try {
      if (fs.existsSync(directoryPath)) {
        const filenames = fs.readdirSync(directoryPath);
      
        const products = filenames
          .filter(filename => filename.endsWith('.txt'))
          .map(filename => {
            const filePath = path.join(directoryPath, filename);
            const content = fs.readFileSync(filePath, 'utf8');
            
            // Infer product name from filename, e.g., "nexus-integration-hub.txt" -> "Nexus Integration Hub"
            const name = path.basename(filename, '.txt')
              .split('-')
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
              
            return { name: `${name} (${dirName})`, content };
          });

        loadedProducts.push(...products);
      }
    } catch (error) {
      console.error(`Failed to load knowledge base from public/${dirName}:`, error);
    }
  });

  KNOWLEDGE_BASE = loadedProducts;
}

// Load the knowledge base when the module is first imported
loadKnowledgeBase();

/**
 * Retrieves the entire knowledge base as a single formatted string.
 * @returns A string containing the full content of the knowledge base.
 */
export function getKnowledgeBaseContent(): string {
  if (KNOWLEDGE_BASE.length === 0) {
    return "No knowledge base articles have been loaded.";
  }

  return KNOWLEDGE_BASE.map(product =>
    `Document: ${product.name}\n---\n${product.content}`
  ).join('\n\n');
}

/**
 * Searches the knowledge base for a term.
 * @param searchTerm The term to search for.
 * @returns A formatted string of product information, or a not-found message.
 * @deprecated This function uses a basic keyword search and is less effective. Use getKnowledgeBaseContent() and let the LLM perform the search.
 */
export function searchKnowledgeBase(searchTerm: string): string {
  const lowercasedTerm = searchTerm.toLowerCase();
  
  // A simple search: find products whose name or content includes the search term.
  const results = KNOWLEDGE_BASE.filter(product =>
    product.name.toLowerCase().includes(lowercasedTerm) ||
    product.content.toLowerCase().includes(lowercasedTerm)
  );

  if (results.length === 0) {
    return "No specific information found for that product. I will use my general knowledge to answer.";
  }

  // Return the full content of the most relevant result(s)
  return results.map(product =>
    `Found Information for: ${product.name}\n---\n${product.content}`
  ).join('\n\n');
}
