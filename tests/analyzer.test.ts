import { describe, it, expect } from 'vitest';
import { CodeAnalyzer } from '../src/core/analyzer';
import { performanceRules } from '../src/rules/performance';
import { securityRules } from '../src/rules/security';

describe('CodeAnalyzer', () => {
  const analyzer = new CodeAnalyzer();

  it('should detect security issues', () => {
    const code = `
      const apiKey = "sk-1234567890";
      eval("console.log('test')");
    `;
    
    const result = analyzer.analyzeFile(code, 'test.js');
    
    expect(result.results.length).toBeGreaterThan(0);
    expect(result.results.some(r => r.ruleId === 'sec-no-hardcoded-secrets')).toBe(true);
    expect(result.results.some(r => r.ruleId === 'sec-no-eval')).toBe(true);
  });

  it('should detect performance issues', () => {
    const code = `
      import _ from 'lodash';
      import moment from 'moment';
    `;
    
    const result = analyzer.analyzeFile(code, 'test.js');
    
    expect(result.results.some(r => r.ruleId === 'perf-no-large-bundle')).toBe(true);
  });

  it('should detect TypeScript issues', () => {
    const code = `
      function getData(): any {
        return fetch('/api');
      }
    `;
    
    const result = analyzer.analyzeFile(code, 'test.ts');
    
    expect(result.results.some(r => r.ruleId === 'ts-no-any')).toBe(true);
  });

  it('should calculate score correctly', () => {
    const code = `
      const apiKey = "secret";
      eval("test");
      console.log("debug");
    `;
    
    const result = analyzer.analyzeFile(code, 'test.js');
    
    expect(result.score).toBeLessThan(100);
    expect(result.score).toBeGreaterThanOrEqual(0);
  });

  it('should return perfect score for clean code', () => {
    const code = `
      const API_URL = process.env.API_URL;
      
      async function fetchData(): Promise<Response> {
        return fetch(API_URL);
      }
    `;
    
    const result = analyzer.analyzeFile(code, 'test.ts');
    
    expect(result.score).toBe(100);
  });
});

describe('Rules', () => {
  it('should have valid performance rules', () => {
    expect(performanceRules.length).toBeGreaterThan(0);
    performanceRules.forEach(rule => {
      expect(rule.id).toBeDefined();
      expect(rule.name).toBeDefined();
      expect(rule.check).toBeInstanceOf(Function);
    });
  });

  it('should have valid security rules', () => {
    expect(securityRules.length).toBeGreaterThan(0);
    securityRules.forEach(rule => {
      expect(rule.id).toBeDefined();
      expect(rule.name).toBeDefined();
      expect(rule.check).toBeInstanceOf(Function);
    });
  });
});
