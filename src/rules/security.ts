import { Rule, RuleCategory, RuleResult } from '../types/index.js';

export const securityRules: Rule[] = [
  {
    id: 'sec-no-dangerously-set-innerhtml',
    name: '避免使用 dangerouslySetInnerHTML',
    description: '使用 dangerouslySetInnerHTML 可能导致 XSS 攻击',
    category: 'security' as RuleCategory,
    severity: 'error',
    framework: ['react'],
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      
      if (context.code.includes('dangerouslySetInnerHTML')) {
        results.push({
          ruleId: 'sec-no-dangerously-set-innerhtml',
          message: '检测到 dangerouslySetInnerHTML，存在 XSS 风险',
          severity: 'error' as const,
          suggestion: '避免使用 dangerouslySetInnerHTML，或确保内容经过严格消毒',
        });
      }

      return results;
    },
  },
  {
    id: 'sec-no-eval',
    name: '避免使用 eval',
    description: '使用 eval 可能导致代码注入风险',
    category: 'security' as RuleCategory,
    severity: 'error',
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const evalPattern = /\beval\s*\(/;
      
      if (evalPattern.test(context.code)) {
        results.push({
          ruleId: 'sec-no-eval',
          message: '检测到 eval 使用，存在代码注入风险',
          severity: 'error' as const,
          suggestion: '避免使用 eval，考虑更安全的替代方案',
        });
      }

      return results;
    },
  },
  {
    id: 'sec-no-hardcoded-secrets',
    name: '避免硬编码敏感信息',
    description: '检测代码中是否存在硬编码的密钥、密码等敏感信息',
    category: 'security' as RuleCategory,
    severity: 'error',
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const secretPatterns = [
        { pattern: /api[_-]?key\s*[=:]\s*['"][^'"]+['"]/i, name: 'API Key' },
        { pattern: /password\s*[=:]\s*['"][^'"]+['"]/i, name: 'Password' },
        { pattern: /secret[_-]?key\s*[=:]\s*['"][^'"]+['"]/i, name: 'Secret Key' },
        { pattern: /token\s*[=:]\s*['"][^'"]+['"]/i, name: 'Token' },
      ];

      secretPatterns.forEach(({ pattern, name }) => {
        if (pattern.test(context.code)) {
          results.push({
            ruleId: 'sec-no-hardcoded-secrets',
            message: `检测到可能的硬编码${name}`,
            severity: 'error' as const,
            suggestion: '使用环境变量或配置文件管理敏感信息',
          });
        }
      });

      return results;
    },
  },
  {
    id: 'sec-https-only',
    name: '使用 HTTPS',
    description: '确保外部资源链接使用 HTTPS 协议',
    category: 'security' as RuleCategory,
    severity: 'warning',
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const httpPattern = /https?:\/\/(?!localhost|127\.0\.0\.1)/g;
      const matches = context.code.match(httpPattern);
      
      if (matches && matches.some(url => url.startsWith('http://'))) {
        results.push({
          ruleId: 'sec-https-only',
          message: '检测到使用 HTTP 协议的外部资源',
          severity: 'warning' as const,
          suggestion: '使用 HTTPS 协议确保安全性',
        });
      }

      return results;
    },
  },
];
