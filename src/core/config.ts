import { GuardConfig, RuleConfig } from '../types/index.js';
import { cosmiconfigSync } from 'cosmiconfig';

const defaultConfig: GuardConfig = {
  rules: [
    { ruleId: 'sec-no-dangerously-set-innerhtml', enabled: true, severity: 'error' },
    { ruleId: 'sec-no-eval', enabled: true, severity: 'error' },
    { ruleId: 'sec-no-hardcoded-secrets', enabled: true, severity: 'error' },
    { ruleId: 'ts-no-any', enabled: true, severity: 'warning' },
    { ruleId: 'bp-no-var', enabled: true, severity: 'warning' },
    { ruleId: 'bp-no-console-log', enabled: true, severity: 'warning' },
    { ruleId: 'perf-no-large-bundle', enabled: true, severity: 'warning' },
  ],
  frameworks: ['react'],
  aiTools: [
    { name: 'claude-code', enabled: true },
  ],
  output: {
    format: 'console',
  },
};

export class ConfigManager {
  private config: GuardConfig;

  constructor() {
    this.config = this.loadConfig();
  }

  private loadConfig(): GuardConfig {
    const explorer = cosmiconfigSync('aifg');
    const result = explorer.search();

    if (result && result.config) {
      return this.mergeConfig(defaultConfig, result.config);
    }

    return defaultConfig;
  }

  private mergeConfig(defaultCfg: GuardConfig, userCfg: Partial<GuardConfig>): GuardConfig {
    return {
      ...defaultCfg,
      ...userCfg,
      rules: [...defaultCfg.rules, ...(userCfg.rules || [])],
    };
  }

  getConfig(): GuardConfig {
    return this.config;
  }

  getEnabledRules(): string[] {
    return this.config.rules
      .filter(rule => rule.enabled)
      .map(rule => rule.ruleId);
  }

  getRuleConfig(ruleId: string): RuleConfig | undefined {
    return this.config.rules.find(rule => rule.ruleId === ruleId);
  }

  getFrameworks(): string[] {
    return this.config.frameworks;
  }

  getOutputFormat(): string {
    return this.config.output.format;
  }
}

export function createDefaultConfig(): GuardConfig {
  return defaultConfig;
}
