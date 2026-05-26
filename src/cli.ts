#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { CodeAnalyzer } from './core/analyzer.js';
import { ConfigManager, createDefaultConfig } from './core/config.js';
import { FileScanner } from './utils/scanner.js';
import { Reporter } from './utils/reporter.js';
import * as fs from 'fs';
import * as path from 'path';

const program = new Command();

program
  .name('aifg')
  .description('AI Frontend Guard - 前端AI代码质量管控工具')
  .version('1.0.0');

program
  .command('analyze [path]')
  .description('分析指定路径的代码质量')
  .option('-f, --framework <framework>', '指定框架 (react, vue, angular)')
  .option('-o, --output <format>', '输出格式 (console, json, markdown)', 'console')
  .option('--config <config>', '配置文件路径')
  .action(async (targetPath = '.', options) => {
    const spinner = ora('正在扫描文件...').start();
    
    try {
      const scanner = new FileScanner();
      const configManager = new ConfigManager();
      const customRules = configManager.getCustomRules();
      const analyzer = new CodeAnalyzer(undefined, customRules);
      const reporter = new Reporter();

      const absolutePath = path.resolve(targetPath);
      const files = await scanner.scanDirectory(absolutePath);
      
      spinner.text = `找到 ${files.length} 个文件，正在分析...`;
      
      const framework = options.framework || scanner.detectFramework(files);
      const analysis = analyzer.analyzeFiles(files, framework);

      spinner.succeed('分析完成');

      let output: string;
      switch (options.output) {
        case 'json':
          output = reporter.formatJson(analysis);
          break;
        case 'markdown':
          output = reporter.formatMarkdown(analysis);
          break;
        default:
          output = reporter.formatProjectAnalysis(analysis);
      }

      console.log(output);

      if (analysis.overallScore < 70) {
        console.log(chalk.yellow('\n⚠️  代码质量需要改进，请查看上述建议'));
        process.exit(1);
      }
    } catch (error) {
      spinner.fail('分析失败');
      console.error(chalk.red(error));
      process.exit(1);
    }
  });

program
  .command('check <file>')
  .description('检查单个文件的代码质量')
  .option('-f, --framework <framework>', '指定框架')
  .action(async (filePath, options) => {
    const scanner = new FileScanner();
    const configManager = new ConfigManager();
    const customRules = configManager.getCustomRules();
    const analyzer = new CodeAnalyzer(undefined, customRules);
    const reporter = new Reporter();

    const file = scanner.scanFile(path.resolve(filePath));
    if (!file) {
      console.error(chalk.red('文件不存在或无法读取'));
      process.exit(1);
    }

    const result = analyzer.analyzeFile(file.code, file.path, options.framework);
    console.log(reporter.formatResult(result));
  });

program
  .command('init')
  .description('初始化配置文件')
  .action(async () => {
    const answers = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'frameworks',
        message: '选择项目使用的框架:',
        choices: [
          { name: 'React', value: 'react', checked: true },
          { name: 'Vue', value: 'vue' },
          { name: 'Angular', value: 'angular' },
          { name: 'Vanilla JS/TS', value: 'vanilla' },
        ],
      },
      {
        type: 'checkbox',
        name: 'categories',
        message: '选择要启用的规则类别:',
        choices: [
          { name: '性能优化', value: 'performance', checked: true },
          { name: '安全检查', value: 'security', checked: true },
          { name: '最佳实践', value: 'best-practices', checked: true },
          { name: 'TypeScript', value: 'typescript', checked: true },
          { name: 'React 规则', value: 'react' },
          { name: 'Vue 规则', value: 'vue' },
        ],
      },
      {
        type: 'list',
        name: 'aiTool',
        message: '选择要集成的AI工具:',
        choices: [
          { name: 'Claude Code', value: 'claude-code' },
          { name: 'GitHub Copilot', value: 'copilot' },
          { name: 'Cursor', value: 'cursor' },
          { name: '全部', value: 'all' },
        ],
      },
    ]);

    const config = createDefaultConfig();
    config.frameworks = answers.frameworks;
    config.aiTools = answers.aiTool === 'all' 
      ? [
          { name: 'claude-code', enabled: true },
          { name: 'copilot', enabled: true },
          { name: 'cursor', enabled: true },
        ]
      : [{ name: answers.aiTool, enabled: true }];

    const configPath = path.join(process.cwd(), '.aifg.json');
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    
    console.log(chalk.green('✓ 配置文件已创建: .aifg.json'));
    console.log(chalk.dim('\n下一步:'));
    console.log(chalk.dim('  1. 运行 `aifg analyze` 分析你的代码'));
    console.log(chalk.dim('  2. 查看 .aifg.json 自定义规则配置'));
  });

program
  .command('rules')
  .description('列出所有可用的规则')
  .option('-c, --category <category>', '按类别筛选')
  .action((options) => {
    const configManager = new ConfigManager();
    const { allRules } = require('./rules/index.js');
    
    console.log(chalk.bold('\n📋 可用规则列表:\n'));
    
    const categories = [...new Set(allRules.map((r: any) => r.category))] as string[];
    
    categories.forEach(category => {
      if (options.category && category !== options.category) return;
      
      console.log(chalk.bold.blue(`\n${category.toUpperCase()}`));
      console.log(chalk.dim('─'.repeat(40)));
      
      allRules
        .filter((r: any) => r.category === category)
        .forEach((rule: any) => {
          const severity = rule.severity === 'error' ? chalk.red('[ERROR]') :
                          rule.severity === 'warning' ? chalk.yellow('[WARN]') :
                          chalk.blue('[INFO]');
          console.log(`  ${severity} ${rule.id}`);
          console.log(chalk.dim(`    ${rule.description}`));
        });
    });
  });

program.parse();
