import { Rule, RuleCategory } from '../types/index.js';

export const bestPracticeRules: Rule[] = [
  {
    id: 'bp-no-console-log',
    name: '避免 console.log',
    description: '生产代码中应避免使用 console.log',
    category: 'best-practices' as RuleCategory,
    severity: 'warning',
    check: (context) => {
      const results = [];
      const consolePattern = /console\.(log|debug|info|warn)\(/;
      
      if (consolePattern.test(context.code)) {
        results.push({
          ruleId: 'bp-no-console-log',
          message: '检测到 console 调用',
          severity: 'warning' as const,
          suggestion: '使用专业的日志库或在生产环境移除 console 语句',
        });
      }

      return results;
    },
  },
  {
    id: 'bp-prefer-const',
    name: '优先使用 const',
    description: '对于不会重新赋值的变量，应使用 const 声明',
    category: 'best-practices' as RuleCategory,
    severity: 'info',
    check: (context) => {
      const results = [];
      const letPattern = /let\s+(\w+)\s*=[^=]/g;
      let match;

      while ((match = letPattern.exec(context.code)) !== null) {
        const varName = match[1];
        const restOfCode = context.code.substring(match.index);
        const reassignmentPattern = new RegExp(`\\b${varName}\\s*=[^=]`);
        
        if (!reassignmentPattern.test(restOfCode.substring(match[0].length))) {
          results.push({
            ruleId: 'bp-prefer-const',
            message: `变量 ${varName} 未被重新赋值，建议使用 const`,
            severity: 'info' as const,
            suggestion: '使用 const 声明不会被重新赋值的变量',
          });
        }
      }

      return results;
    },
  },
  {
    id: 'bp-no-var',
    name: '避免使用 var',
    description: '使用 let 或 const 替代 var',
    category: 'best-practices' as RuleCategory,
    severity: 'warning',
    check: (context) => {
      const results = [];
      const varPattern = /\bvar\s+/;
      
      if (varPattern.test(context.code)) {
        results.push({
          ruleId: 'bp-no-var',
          message: '检测到 var 关键字',
          severity: 'warning' as const,
          suggestion: '使用 let 或 const 替代 var',
        });
      }

      return results;
    },
  },
  {
    id: 'bp-meaningful-names',
    name: '使用有意义的变量名',
    description: '避免使用单字母变量名（循环变量除外）',
    category: 'best-practices' as RuleCategory,
    severity: 'info',
    check: (context) => {
      const results = [];
      const shortVarPattern = /(?:let|const|var)\s+([a-z])\s*=/g;
      let match;

      while ((match = shortVarPattern.exec(context.code)) !== null) {
        results.push({
          ruleId: 'bp-meaningful-names',
          message: `检测到单字母变量名: ${match[1]}`,
          severity: 'info' as const,
          suggestion: '使用更具描述性的变量名',
        });
      }

      return results;
    },
  },
  {
    id: 'bp-no-magic-numbers',
    name: '避免魔法数字',
    description: '代码中的数字应定义为常量',
    category: 'best-practices' as RuleCategory,
    severity: 'info',
    check: (context) => {
      const results = [];
      const magicNumberPattern = /(?<!["\d.])\b\d{2,}\b(?!["\d.])/g;
      
      const matches = context.code.match(magicNumberPattern);
      if (matches && matches.length > 0) {
        results.push({
          ruleId: 'bp-no-magic-numbers',
          message: `检测到 ${matches.length} 个魔法数字`,
          severity: 'info' as const,
          suggestion: '将数字定义为有意义的常量',
        });
      }

      return results;
    },
  },
];
