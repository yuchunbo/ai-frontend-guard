# 示例：在 Claude Code 中使用 AI Frontend Guard

这个示例展示如何在 Claude Code 工作流中集成 `ai-frontend-guard` 工具。

## 设置步骤

### 1. 安装工具

```bash
npm install -D frontend-aifg
```

### 2. 初始化配置

```bash
npx aifg init
```

选择你的框架和规则类别。

### 3. 创建 Claude Code 规则文件

在项目根目录创建 `.claude/rules.md`：

```markdown
# 项目代码规范

## 重要规则
1. 所有代码必须通过 `aifg analyze` 检查
2. 评分低于 80 分的代码需要重构
3. 安全问题（error级别）必须立即修复

## 工作流程
- 生成代码后，运行 `aifg check <file>` 验证
- 提交前运行 `aifg analyze` 确保质量
- 查看 `.claude/code-quality-report.md` 了解问题
```

### 4. 配置 package.json 脚本

```json
{
  "scripts": {
    "lint:ai": "aifg analyze",
    "lint:ai:fix": "aifg analyze --output markdown > .claude/code-quality-report.md"
  }
}
```

## 使用示例

### 场景 1：生成新组件后验证

```bash
# 假设你让 Claude 生成了一个组件
# Claude: "我为你创建了 UserCard 组件..."

# 你运行：
npx aifg check src/components/UserCard.tsx

# 如果有问题，让 Claude 修复：
# "请根据 aifg 的建议修复 UserCard 组件"
```

### 场景 2：代码审查

```bash
# 在 PR 审查前
npm run lint:ai

# 生成报告
npm run lint:ai:fix

# 将报告添加到 PR 描述中
```

### 场景 3：持续集成

```yaml
# .github/workflows/ai-quality.yml
name: AI Code Quality Check

on: [pull_request]

jobs:
  quality-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run lint:ai
```

## 与 Claude Code 的交互示例

### 示例 1：生成符合规范的代码

```
用户: 请创建一个用户列表组件

Claude: 我将创建一个符合前端规范的用户列表组件...

[生成代码]

用户: 请运行 aifg 验证这个组件

Claude: 运行 `aifg check src/UserList.tsx`...
发现 2 个警告：
1. 建议使用 useMemo 优化列表过滤
2. 避免使用内联函数

我将修复这些问题...
```

### 示例 2：代码重构

```
用户: 这个组件的性能评分只有 70 分，请优化

Claude: 分析问题：
1. 使用了内联函数 - 可能导致不必要的重渲染
2. 列表渲染未使用 key 属性
3. 缺少 useMemo 优化

优化方案：
[重构代码]

优化后评分：92/100
```

## 最佳实践

1. **每次生成代码后验证**
   - 让 Claude 在生成代码后自动运行 `aifg check`

2. **定期全项目检查**
   - 每周运行一次 `aifg analyze`
   - 关注评分趋势

3. **集成到 Git Hooks**
   ```bash
   # package.json
   "husky": {
     "hooks": {
       "pre-commit": "aifg check"
     }
   }
   ```

4. **团队协作**
   - 将 `.aifg.json` 提交到版本控制
   - 在 PR 模板中包含质量检查步骤

## 进阶用法

### 自定义规则

创建自定义规则来匹配你的项目需求：

```typescript
// custom-rules.ts
import { Rule } from 'frontend-aifg';

export const customRule: Rule = {
  id: 'custom-no-debugger',
  name: '禁止 debugger 语句',
  description: '生产代码中不应包含 debugger 语句',
  category: 'best-practices',
  severity: 'error',
  check: (context) => {
    if (context.code.includes('debugger')) {
      return [{
        ruleId: 'custom-no-debugger',
        message: '发现 debugger 语句',
        severity: 'error',
        suggestion: '移除 debugger 语句',
      }];
    }
    return [];
  },
};
```

### CI/CD 集成

```yaml
# 完整的 CI 配置
name: Code Quality

on: [push, pull_request]

jobs:
  ai-quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Run AI Guard Analysis
        run: |
          npm run lint:ai:fix
          echo "::set-output name=score::$(jq '.overallScore' code-quality-report.json)"
      - name: Check Score
        run: |
          SCORE=$(jq '.overallScore' code-quality-report.json)
          if [ $SCORE -lt 80 ]; then
            echo "Code quality score is too low: $SCORE"
            exit 1
          fi
      - name: Upload Report
        uses: actions/upload-artifact@v3
        with:
          name: quality-report
          path: code-quality-report.json
```

## 故障排查

### 问题：找不到配置文件

```bash
# 确保在项目根目录运行
cd /path/to/project
npx aifg init
```

### 问题：规则不生效

```bash
# 检查配置文件格式
cat .aifg.json

# 列出所有启用的规则
npx aifg rules
```

### 问题：评分过低

```bash
# 查看详细报告
npx aifg analyze --output markdown > report.md

# 按优先级修复问题
# 1. error 级别问题
# 2. warning 级别问题
# 3. info 级别建议
```
