import { Rule, RuleResult, RuleContext } from '../types/index.js';
import { performanceRules } from './performance.js';
import { securityRules } from './security.js';
import { bestPracticeRules } from './best-practices.js';
import { typescriptRules } from './typescript.js';
import { reactRules } from './react.js';

export const allRules: Rule[] = [
  ...performanceRules,
  ...securityRules,
  ...bestPracticeRules,
  ...typescriptRules,
  ...reactRules,
];

export function getRulesByCategory(category: string): Rule[] {
  return allRules.filter(rule => rule.category === category);
}

export function getRulesByFramework(framework: string): Rule[] {
  return allRules.filter(rule => 
    !rule.framework || rule.framework.includes(framework)
  );
}

export function getEnabledRules(enabledRuleIds: string[]): Rule[] {
  return allRules.filter(rule => enabledRuleIds.includes(rule.id));
}

export { performanceRules, securityRules, bestPracticeRules, typescriptRules, reactRules };
