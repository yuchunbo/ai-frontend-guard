import { Rule, RuleCategory } from '../types/index.js';

export const typescriptRules: Rule[] = [
  {
    id: 'ts-no-any',
    name: '避免使用 any',
    description: '使用 any 会失去 TypeScript 的类型检查优势',
    category: 'typescript' as RuleCategory,
    severity: 'warning',
    check: (context) => {
      const results = [];
      const anyPattern = /:\s*any\b/g;
      const matches = context.code.match(anyPattern);
      
      if (matches) {
        results.push({
          ruleId: 'ts-no-any',
          message: `检测到 ${matches.length} 处 any 类型使用`,
          severity: 'warning' as const,
          suggestion: '使用具体的类型定义或 unknown 替代 any',
        });
      }

      return results;
    },
  },
  {
    id: 'ts-explicit-return-type',
    name: '函数应明确返回类型',
    description: '为函数添加明确的返回类型注解',
    category: 'typescript' as RuleCategory,
    severity: 'info',
    check: (context) => {
      const results = [];
      const functionPattern = /(?:function\s+\w+|const\s+\w+\s*=\s*(?:async\s+)?\([^)]*\))\s*(?!:)/g;
      
      let match;
      while ((match = functionPattern.exec(context.code)) !== null) {
        const afterMatch = context.code.substring(match.index + match[0].length);
        if (!afterMatch.trim().startsWith(':')) {
          results.push({
            ruleId: 'ts-explicit-return-type',
            message: '函数缺少返回类型注解',
            severity: 'info' as const,
            suggestion: '为函数添加明确的返回类型',
          });
          break;
        }
      }

      return results;
    },
  },
  {
    id: 'ts-no-non-null-assertion',
    name: '避免非空断言',
    description: '使用非空断言 (!) 可能导致运行时错误',
    category: 'typescript' as RuleCategory,
    severity: 'warning',
    check: (context) => {
      const results = [];
      const nonNullPattern = /\w+!/g;
      const matches = context.code.match(nonNullPattern);
      
      if (matches && matches.length > 0) {
        results.push({
          ruleId: 'ts-no-non-null-assertion',
          message: `检测到 ${matches.length} 处非空断言`,
          severity: 'warning' as const,
          suggestion: '使用可选链或类型守卫替代非空断言',
        });
      }

      return results;
    },
  },
  {
    id: 'ts-prefer-interface',
    name: '优先使用 interface',
    description: '对于对象类型，优先使用 interface 而非 type',
    category: 'typescript' as RuleCategory,
    severity: 'info',
    check: (context) => {
      const results = [];
      const typeAliasPattern = /type\s+\w+\s*=\s*\{/;
      
      if (typeAliasPattern.test(context.code)) {
        results.push({
          ruleId: 'ts-prefer-interface',
          message: '检测到使用 type 定义对象类型',
          severity: 'info' as const,
          suggestion: '对于对象类型，优先使用 interface 以获得更好的扩展性',
        });
      }

      return results;
    },
  },
];
