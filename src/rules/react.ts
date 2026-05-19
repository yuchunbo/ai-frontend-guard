import { Rule, RuleCategory, RuleResult } from '../types/index.js';

export const reactRules: Rule[] = [
  {
    id: 'react-use-key-prop',
    name: '列表项需要 key 属性',
    description: '在渲染列表时，每个列表项都应该有唯一的 key 属性',
    category: 'react' as RuleCategory,
    severity: 'error',
    framework: ['react'],
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const mapPattern = /\.map\s*\([^)]*\)\s*=>\s*\(?\s*<\w+/g;
      
      if (mapPattern.test(context.code) && !context.code.includes('key=')) {
        results.push({
          ruleId: 'react-use-key-prop',
          message: '列表渲染缺少 key 属性',
          severity: 'error' as const,
          suggestion: '为列表项添加唯一的 key 属性',
        });
      }

      return results;
    },
  },
  {
    id: 'react-no-unused-props',
    name: '避免未使用的 props',
    description: '组件 props 应该被实际使用',
    category: 'react' as RuleCategory,
    severity: 'warning',
    framework: ['react'],
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const propsPattern = /(?:interface\s+\w*Props|type\s+\w*Props)\s*=\s*\{([^}]+)\}/;
      const match = context.code.match(propsPattern);
      
      if (match) {
        const propsBlock = match[1];
        const propNames = propsBlock.match(/\w+\s*[?:]/g);
        
        if (propNames) {
          propNames.forEach(propMatch => {
            const propName = propMatch.replace(/[?:]/, '').trim();
            const propUsagePattern = new RegExp(`\\b${propName}\\b`, 'g');
            const usageCount = (context.code.match(propUsagePattern) || []).length;
            
            if (usageCount <= 1) {
              results.push({
                ruleId: 'react-no-unused-props',
                message: `Prop "${propName}" 可能未被使用`,
                severity: 'warning' as const,
                suggestion: '移除未使用的 props 或使用它们',
              });
            }
          });
        }
      }

      return results;
    },
  },
  {
    id: 'react-prefer-functional-component',
    name: '优先使用函数组件',
    description: '推荐使用函数组件和 Hooks',
    category: 'react' as RuleCategory,
    severity: 'info',
    framework: ['react'],
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const classComponentPattern = /class\s+\w+\s+extends\s+(React\.)?Component/;
      
      if (classComponentPattern.test(context.code)) {
        results.push({
          ruleId: 'react-prefer-functional-component',
          message: '检测到类组件',
          severity: 'info' as const,
          suggestion: '考虑使用函数组件和 Hooks 替代类组件',
        });
      }

      return results;
    },
  },
  {
    id: 'react-deps-array',
    name: '检查依赖数组',
    description: 'useEffect 等 Hooks 应该有正确的依赖数组',
    category: 'react' as RuleCategory,
    severity: 'warning',
    framework: ['react'],
    check: (context): RuleResult[] => {
      const results: RuleResult[] = [];
      const useEffectPattern = /useEffect\s*\([^,]+,\s*\[\s*\]/;
      
      if (useEffectPattern.test(context.code)) {
        results.push({
          ruleId: 'react-deps-array',
          message: '检测到空依赖数组的 useEffect',
          severity: 'warning' as const,
          suggestion: '确认空依赖数组是预期行为，否则添加正确的依赖项',
        });
      }

      return results;
    },
  },
];
