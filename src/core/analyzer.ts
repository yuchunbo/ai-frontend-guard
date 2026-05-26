import { 
  Rule, 
  RuleResult, 
  RuleContext, 
  AnalysisResult, 
  ProjectAnalysis,
  RuleCategory,
  CustomRuleConfig
} from '../types/index.js';
import { allRules, getRulesByFramework } from '../rules/index.js';

export class CodeAnalyzer {
  private rules: Rule[];
  private customRules: Rule[];

  constructor(enabledRules?: Rule[], customRules?: CustomRuleConfig[]) {
    this.rules = enabledRules || allRules;
    this.customRules = customRules ? this.convertCustomRules(customRules) : [];
  }

  private convertCustomRules(customConfigs: CustomRuleConfig[]): Rule[] {
    return customConfigs.map(config => ({
      id: config.id,
      name: config.name,
      description: config.description,
      category: config.category,
      severity: config.severity,
      framework: config.framework,
      check: (context: RuleContext): RuleResult[] => {
        const results: RuleResult[] = [];
        
        if (config.pattern) {
          if (context.code.includes(config.pattern)) {
            results.push({
              ruleId: config.id,
              message: config.message,
              severity: config.severity,
              suggestion: config.suggestion,
            });
          }
        } else if (config.regex) {
          try {
            const regex = new RegExp(config.regex);
            if (regex.test(context.code)) {
              results.push({
                ruleId: config.id,
                message: config.message,
                severity: config.severity,
                suggestion: config.suggestion,
              });
            }
          } catch {
            console.error(`Invalid regex pattern for rule ${config.id}`);
          }
        }
        
        return results;
      },
    }));
  }

  analyzeFile(code: string, filePath: string, framework?: string): AnalysisResult {
    const context: RuleContext = {
      code,
      filePath,
      framework,
    };

    const applicableRules = framework 
      ? getRulesByFramework(framework)
      : this.rules;

    const allApplicableRules = [...applicableRules, ...this.customRules];

    const results: RuleResult[] = [];
    
    for (const rule of allApplicableRules) {
      try {
        const ruleResults = rule.check(context);
        results.push(...ruleResults);
      } catch (error) {
        console.error(`Error running rule ${rule.id}:`, error);
      }
    }

    const score = this.calculateScore(results);
    const summary = this.generateSummary(results);

    return {
      filePath,
      results,
      score,
      summary,
    };
  }

  analyzeFiles(files: Array<{ code: string; path: string }>, framework?: string): ProjectAnalysis {
    const fileResults = files.map(file => 
      this.analyzeFile(file.code, file.path, framework)
    );

    const overallScore = this.calculateOverallScore(fileResults);
    const categories = this.categorizeResults(fileResults);
    const recommendations = this.generateRecommendations(fileResults);

    return {
      files: fileResults,
      overallScore,
      categories,
      recommendations,
    };
  }

  private calculateScore(results: RuleResult[]): number {
    if (results.length === 0) return 100;

    const weights = {
      error: 10,
      warning: 5,
      info: 1,
    };

    const totalPenalty = results.reduce((sum, result) => {
      return sum + weights[result.severity];
    }, 0);

    const maxPenalty = 100;
    const score = Math.max(0, 100 - (totalPenalty / maxPenalty) * 100);
    
    return Math.round(score);
  }

  private calculateOverallScore(fileResults: AnalysisResult[]): number {
    if (fileResults.length === 0) return 100;
    
    const totalScore = fileResults.reduce((sum, file) => sum + file.score, 0);
    return Math.round(totalScore / fileResults.length);
  }

  private generateSummary(results: RuleResult[]): string {
    if (results.length === 0) {
      return '代码质量良好，未发现问题';
    }

    const errorCount = results.filter(r => r.severity === 'error').length;
    const warningCount = results.filter(r => r.severity === 'warning').length;
    const infoCount = results.filter(r => r.severity === 'info').length;

    const parts: string[] = [];
    if (errorCount > 0) parts.push(`${errorCount} 个错误`);
    if (warningCount > 0) parts.push(`${warningCount} 个警告`);
    if (infoCount > 0) parts.push(`${infoCount} 个建议`);

    return `发现 ${parts.join('，')}`;
  }

  private categorizeResults(fileResults: AnalysisResult[]): Record<RuleCategory, { score: number; issues: number }> {
    const categories: Record<string, { total: number; count: number }> = {};
    const allRules = [...this.rules, ...this.customRules];
    
    fileResults.forEach(file => {
      file.results.forEach(result => {
        const rule = allRules.find(r => r.id === result.ruleId);
        if (rule) {
          if (!categories[rule.category]) {
            categories[rule.category] = { total: 0, count: 0 };
          }
          categories[rule.category].total += result.severity === 'error' ? 10 : 
                                              result.severity === 'warning' ? 5 : 1;
          categories[rule.category].count++;
        }
      });
    });

    const result: Record<RuleCategory, { score: number; issues: number }> = {} as any;
    const categoryList: RuleCategory[] = [
      'performance', 'security', 'accessibility', 'best-practices',
      'maintainability', 'typescript', 'react', 'vue', 'css'
    ];

    categoryList.forEach(category => {
      const data = categories[category] || { total: 0, count: 0 };
      result[category] = {
        score: Math.max(0, 100 - data.total),
        issues: data.count,
      };
    });

    return result;
  }

  private generateRecommendations(fileResults: AnalysisResult[]): string[] {
    const recommendations: string[] = [];
    const issueCounts: Record<string, number> = {};
    const allRules = [...this.rules, ...this.customRules];

    fileResults.forEach(file => {
      file.results.forEach(result => {
        issueCounts[result.ruleId] = (issueCounts[result.ruleId] || 0) + 1;
      });
    });

    const sortedIssues = Object.entries(issueCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    sortedIssues.forEach(([ruleId, count]) => {
      const rule = allRules.find(r => r.id === ruleId);
      if (rule) {
        recommendations.push(`优先解决: ${rule.name} (${count} 处) - ${rule.description}`);
      }
    });

    return recommendations;
  }
}
