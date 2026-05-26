export interface Rule {
  id: string;
  name: string;
  description: string;
  category: RuleCategory;
  severity: 'error' | 'warning' | 'info';
  framework?: string[];
  check: (context: RuleContext) => RuleResult[];
}

export interface CustomRuleConfig {
  id: string;
  name: string;
  description: string;
  category: RuleCategory;
  severity: 'error' | 'warning' | 'info';
  framework?: string[];
  pattern?: string;
  regex?: string;
  message: string;
  suggestion?: string;
}

export type RuleCategory = 
  | 'performance'
  | 'security'
  | 'accessibility'
  | 'best-practices'
  | 'maintainability'
  | 'typescript'
  | 'react'
  | 'vue'
  | 'css';

export interface RuleContext {
  code: string;
  filePath: string;
  ast?: any;
  framework?: string;
}

export interface RuleResult {
  ruleId: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
  line?: number;
  column?: number;
  suggestion?: string;
  fix?: string;
}

export interface GuardConfig {
  rules: RuleConfig[];
  customRules?: CustomRuleConfig[];
  frameworks: string[];
  aiTools: AIToolConfig[];
  output: OutputConfig;
}

export interface RuleConfig {
  ruleId: string;
  enabled: boolean;
  severity?: 'error' | 'warning' | 'info';
  options?: Record<string, any>;
}

export interface AIToolConfig {
  name: 'claude-code' | 'copilot' | 'cursor' | 'custom';
  configPath?: string;
  enabled: boolean;
}

export interface OutputConfig {
  format: 'json' | 'markdown' | 'console';
  outputPath?: string;
}

export interface AnalysisResult {
  filePath: string;
  results: RuleResult[];
  score: number;
  summary: string;
}

export interface ProjectAnalysis {
  files: AnalysisResult[];
  overallScore: number;
  categories: Record<RuleCategory, { score: number; issues: number }>;
  recommendations: string[];
}
