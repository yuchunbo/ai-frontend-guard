import chalk from 'chalk';
import { AnalysisResult, ProjectAnalysis, RuleResult } from '../types/index.js';

export class Reporter {
  formatResult(result: AnalysisResult): string {
    const lines: string[] = [];
    
    lines.push(chalk.bold(`\n📄 ${result.filePath}`));
    lines.push(chalk.dim('─'.repeat(50)));
    
    if (result.results.length === 0) {
      lines.push(chalk.green('✓ 代码质量良好'));
    } else {
      result.results.forEach(issue => {
        const icon = this.getSeverityIcon(issue.severity);
        const color = this.getSeverityColor(issue.severity);
        lines.push(color(`${icon} [${issue.ruleId}] ${issue.message}`));
        if (issue.suggestion) {
          lines.push(chalk.dim(`  💡 ${issue.suggestion}`));
        }
      });
    }
    
    lines.push(chalk.dim(`\n评分: ${this.formatScore(result.score)}`));
    
    return lines.join('\n');
  }

  formatProjectAnalysis(analysis: ProjectAnalysis): string {
    const lines: string[] = [];
    
    lines.push(chalk.bold.blue('\n╔══════════════════════════════════════════╗'));
    lines.push(chalk.bold.blue('║     AI Frontend Guard 代码质量分析报告  ║'));
    lines.push(chalk.bold.blue('╚══════════════════════════════════════════╝'));
    
    lines.push(chalk.bold('\n📊 总体评分: ') + this.formatScore(analysis.overallScore));
    
    lines.push(chalk.bold('\n📁 文件分析:'));
    analysis.files.forEach(file => {
      const status = file.results.length === 0 ? chalk.green('✓') : chalk.yellow('!');
      lines.push(`  ${status} ${file.filePath} (${file.score}分)`);
    });
    
    lines.push(chalk.bold('\n📈 分类评分:'));
    Object.entries(analysis.categories).forEach(([category, data]) => {
      if (data.issues > 0) {
        lines.push(`  ${category}: ${this.formatScore(data.score)} (${data.issues} 个问题)`);
      }
    });
    
    if (analysis.recommendations.length > 0) {
      lines.push(chalk.bold('\n💡 优化建议:'));
      analysis.recommendations.forEach((rec, index) => {
        lines.push(`  ${index + 1}. ${rec}`);
      });
    }
    
    return lines.join('\n');
  }

  formatJson(analysis: ProjectAnalysis): string {
    return JSON.stringify(analysis, null, 2);
  }

  formatMarkdown(analysis: ProjectAnalysis): string {
    const lines: string[] = [];
    
    lines.push('# AI Frontend Guard 代码质量分析报告\n');
    lines.push(`**总体评分**: ${analysis.overallScore}/100\n`);
    
    lines.push('## 文件分析\n');
    analysis.files.forEach(file => {
      lines.push(`### ${file.filePath}\n`);
      lines.push(`- 评分: ${file.score}/100`);
      lines.push(`- 问题数: ${file.results.length}\n`);
      
      if (file.results.length > 0) {
        lines.push('#### 发现的问题\n');
        file.results.forEach(result => {
          lines.push(`- **${result.severity.toUpperCase()}**: ${result.message}`);
          if (result.suggestion) {
            lines.push(`  - 建议: ${result.suggestion}`);
          }
        });
      }
    });
    
    lines.push('\n## 分类评分\n');
    Object.entries(analysis.categories).forEach(([category, data]) => {
      if (data.issues > 0) {
        lines.push(`- **${category}**: ${data.score}/100 (${data.issues} 个问题)`);
      }
    });
    
    if (analysis.recommendations.length > 0) {
      lines.push('\n## 优化建议\n');
      analysis.recommendations.forEach((rec, index) => {
        lines.push(`${index + 1}. ${rec}`);
      });
    }
    
    return lines.join('\n');
  }

  private getSeverityIcon(severity: string): string {
    switch (severity) {
      case 'error': return '✗';
      case 'warning': return '⚠';
      case 'info': return 'ℹ';
      default: return '•';
    }
  }

  private getSeverityColor(severity: string): (text: string) => string {
    switch (severity) {
      case 'error': return chalk.red;
      case 'warning': return chalk.yellow;
      case 'info': return chalk.blue;
      default: return chalk.white;
    }
  }

  private formatScore(score: number): string {
    if (score >= 90) return chalk.green(`${score}/100`);
    if (score >= 70) return chalk.yellow(`${score}/100`);
    return chalk.red(`${score}/100`);
  }
}
