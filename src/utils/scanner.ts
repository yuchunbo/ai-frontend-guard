import * as fs from 'fs';
import * as path from 'path';
import { glob } from 'glob';

export interface FileInfo {
  path: string;
  code: string;
}

export class FileScanner {
  private extensions: string[];

  constructor(extensions?: string[]) {
    this.extensions = extensions || ['.ts', '.tsx', '.js', '.jsx', '.vue'];
  }

  async scanDirectory(dirPath: string): Promise<FileInfo[]> {
    const pattern = this.extensions.map(ext => `**/*${ext}`);
    const files: FileInfo[] = [];

    for (const ext of this.extensions) {
      const matches = await glob(`**/*${ext}`, {
        cwd: dirPath,
        ignore: ['node_modules/**', 'dist/**', 'build/**', '.next/**'],
        absolute: true,
      });

      for (const filePath of matches) {
        try {
          const code = fs.readFileSync(filePath, 'utf-8');
          files.push({ path: filePath, code });
        } catch (error) {
          console.error(`Error reading file ${filePath}:`, error);
        }
      }
    }

    return files;
  }

  scanFile(filePath: string): FileInfo | null {
    try {
      const code = fs.readFileSync(filePath, 'utf-8');
      return { path: filePath, code };
    } catch (error) {
      console.error(`Error reading file ${filePath}:`, error);
      return null;
    }
  }

  detectFramework(files: FileInfo[]): string | undefined {
    const code = files.map(f => f.code).join('\n');
    
    if (code.includes('react') || code.includes('React')) {
      return 'react';
    }
    if (code.includes('vue') || code.includes('Vue')) {
      return 'vue';
    }
    if (code.includes('angular') || code.includes('@angular')) {
      return 'angular';
    }
    
    return undefined;
  }
}
