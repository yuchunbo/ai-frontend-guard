import { GuardConfig, RuleConfig, CustomRuleConfig } from '../types/index.js';
import { cosmiconfigSync } from 'cosmiconfig';
import * as fs from 'fs';
import * as path from 'path';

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
    
    let result = explorer.search();
    
    if (!result) {
      const customConfigPath = path.join(process.cwd(), '.aifg.json');
      if (fs.existsSync(customConfigPath)) {
        try {
          const configContent = fs.readFileSync(customConfigPath, 'utf-8');
          result = {
            config: JSON.parse(configContent),
            filepath: customConfigPath,
          };
        } catch (error) {
          console.error('Error reading .aifg.json:', error);
        }
      }
    }

    if (result && result.config) {
      return this.mergeConfig(defaultConfig, result.config);
    }

    return defaultConfig;
  }

  private mergeConfig(defaultCfg: GuardConfig, userCfg: Partial<GuardConfig>): GuardConfig {
    const mergedRules = [...defaultCfg.rules];
    
    if (userCfg.rules) {
      userCfg.rules.forEach(userRule => {
        const existingIndex = mergedRules.findIndex(r => r.ruleId === userRule.ruleId);
        if (existingIndex >= 0) {
          mergedRules[existingIndex] = { ...mergedRules[existingIndex], ...userRule };
        } else {
          mergedRules.push(userRule);
        }
      });
    }
    
    return {
      ...defaultCfg,
      ...userCfg,
      rules: mergedRules,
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

  getCustomRules(): CustomRuleConfig[] {
    return this.config.customRules || [];
  }
}

export function createDefaultConfig(): GuardConfig {
  return defaultConfig;
}
