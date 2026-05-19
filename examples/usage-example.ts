// 示例：使用 frontend-ai-guard 检测代码质量问题

import { CodeAnalyzer, FileScanner, Reporter } from '../src/index.js';

async function main() {
  console.log('🔍 前端 AI 代码质量检测示例\n');

  const scanner = new FileScanner();
  const analyzer = new CodeAnalyzer();
  const reporter = new Reporter();

  // 示例代码：包含多个问题
  const sampleCode = `
import _ from 'lodash';
import moment from 'moment';

const API_KEY = "sk-1234567890abcdef";
const password = "my-secret-password";

function getData(): any {
  console.log("Fetching data...");
  eval("alert('test')");
  return fetch('http://api.example.com/data');
}

export const UserList = ({ users }) => {
  return (
    <div>
      {users.map(user => (
        <div>{user.name}</div>
      ))}
    </div>
  );
};
`;

  // 分析代码
  console.log('分析示例代码...\n');
  const result = analyzer.analyzeFile(sampleCode, 'example.tsx', 'react');

  // 输出结果
  console.log(reporter.formatResult(result));
  console.log('\n' + '='.repeat(60) + '\n');

  // 详细问题列表
  console.log('📋 发现的问题详情:\n');
  result.results.forEach((issue, index) => {
    console.log(`${index + 1}. [${issue.severity.toUpperCase()}] ${issue.ruleId}`);
    console.log(`   ${issue.message}`);
    if (issue.suggestion) {
      console.log(`   💡 建议: ${issue.suggestion}`);
    }
    console.log();
  });

  // 评分说明
  console.log(`📊 代码质量评分: ${result.score}/100`);
  if (result.score < 70) {
    console.log('⚠️  代码质量需要改进');
  } else if (result.score < 90) {
    console.log('✓ 代码质量良好，仍有改进空间');
  } else {
    console.log('✓ 代码质量优秀');
  }
}

main().catch(console.error);
