import { Rule, RuleCategory, RuleResult } from '../types/index.js';

export const performanceRules: Rule[] = [
  {
    id: 'perf-no-large-bundle',
    name: '避免大型包引入',
    description: '检测是否引入了过大的npm包，建议使用更轻量的替代方案',
    category: 'performance' as RuleCategory,
    severity: 'warning',
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const largeImports = [
        { pattern: /import.*lodash/, suggestion: '使用 lodash-es 或具体函数导入' },
        { pattern: /import.*moment/, suggestion: '使用 dayjs 或 date-fns 等轻量库' },
        { pattern: /import.*axios/, suggestion: '考虑使用 fetch 或更轻量的请求库' },
      ];

      largeImports.forEach(({ pattern, suggestion }) => {
        if (pattern.test(context.code)) {
          results.push({
            ruleId: 'perf-no-large-bundle',
            message: '检测到可能较大的包引入',
            severity: 'warning' as const,
            suggestion,
          });
        }
      });

      return results;
    },
  },
  {
    id: 'perf-no-inline-function',
    name: '避免内联函数定义',
    description: '在React组件中避免在渲染时创建内联函数，可能导致不必要的重渲染',
    category: 'performance' as RuleCategory,
    severity: 'warning',
    framework: ['react'],
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const inlineFunctionPattern = /onClick=\{.*=>/g;
      
      if (inlineFunctionPattern.test(context.code)) {
        results.push({
          ruleId: 'perf-no-inline-function',
          message: '检测到内联函数定义，可能导致性能问题',
          severity: 'warning' as const,
          suggestion: '使用 useCallback 或在组件外部定义函数',
        });
      }

      return results;
    },
  },
  {
    id: 'perf-use-memo',
    name: '合理使用 useMemo',
    description: '对于计算量大的值，建议使用 useMemo 进行优化',
    category: 'performance' as RuleCategory,
    severity: 'info',
    framework: ['react'],
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const expensiveOperations = [
        /\.map\(.*\.filter\(/,
        /\.filter\(.*\.map\(/,
        /\.reduce\(/,
      ];

      expensiveOperations.forEach(pattern => {
        if (pattern.test(context.code) && !context.code.includes('useMemo')) {
          results.push({
            ruleId: 'perf-use-memo',
            message: '检测到可能的复杂计算，建议使用 useMemo 优化',
            severity: 'info' as const,
            suggestion: '使用 useMemo 缓存计算结果',
          });
        }
      });

      return results;
    },
  },
];
