# AI Frontend Guard

## 🎯 项目概述

这是一个专为前端开发者设计的AI代码质量管控工具，帮助开发者在使用 Claude Code、GitHub Copilot、Cursor 等AI编程助手时，确保生成的代码符合前端最佳实践和规范。

## ✨ 核心特性

### 1. 多维度代码质量检测
- **性能优化** - 检测大型包引入、内联函数、缺少优化等问题
- **安全检查** - 检测XSS风险、代码注入、硬编码密钥等安全问题
- **最佳实践** - 检测console语句、var使用、魔法数字等
- **TypeScript规范** - 检测any类型、缺少类型注解等问题
- **React规范** - 检测key属性、未使用props、依赖数组等问题

### 2. 灵活的规则系统
- 可配置的规则开关和严重级别
- 支持按框架筛选规则（React、Vue、Angular）
- 可扩展的自定义规则

### 3. 多种输出格式
- 控制台彩色输出
- JSON格式（便于程序处理）
- Markdown格式（便于文档集成）

### 4. AI工具集成
- Claude Code 集成指南和配置模板
- GitHub Copilot 集成建议
- Cursor 集成配置

## 📦 项目结构

```
ai-frontend-guard/
├── src/
│   ├── core/              # 核心功能
│   │   ├── analyzer.ts    # 代码分析器
│   │   └── config.ts      # 配置管理
│   ├── rules/             # 规则定义
│   │   ├── performance.ts # 性能规则
│   │   ├── security.ts    # 安全规则
│   │   ├── best-practices.ts
│   │   ├── typescript.ts
│   │   └── react.ts
│   ├── utils/             # 工具函数
│   │   ├── scanner.ts     # 文件扫描器
│   │   └── reporter.ts    # 报告生成器
│   ├── types/             # 类型定义
│   ├── cli.ts             # CLI入口
│   └── index.ts           # 主入口
├── configs/               # 预设配置
│   └── .aifg.json
├── templates/             # 模板文件
│   ├── ai-prompts/        # AI提示词模板
│   └── aifg.strict.json
├── examples/              # 使用示例
└── tests/                 # 测试文件
```

## 🚀 快速开始

### 安装
```bash
npm install -g ai-frontend-guard
```

### 初始化配置
```bash
aifg init
```

### 分析代码
```bash
# 分析整个项目
aifg analyze

# 分析特定文件
aifg check src/App.tsx

# 指定框架和输出格式
aifg analyze --framework react --output markdown
```

## 📊 内置规则示例

### 安全规则
- `sec-no-dangerously-set-innerhtml` - 避免XSS风险
- `sec-no-eval` - 避免代码注入
- `sec-no-hardcoded-secrets` - 避免硬编码敏感信息

### 性能规则
- `perf-no-large-bundle` - 避免大型包引入
- `perf-no-inline-function` - 避免内联函数
- `perf-use-memo` - 建议使用useMemo

### TypeScript规则
- `ts-no-any` - 避免any类型
- `ts-explicit-return-type` - 函数返回类型注解

### React规则
- `react-use-key-prop` - 列表项需要key属性
- `react-no-unused-props` - 避免未使用的props

## 🔧 配置示例

```json
{
  "rules": [
    { "ruleId": "sec-no-dangerously-set-innerhtml", "enabled": true, "severity": "error" },
    { "ruleId": "ts-no-any", "enabled": true, "severity": "warning" }
  ],
  "frameworks": ["react"],
  "aiTools": [
    { "name": "claude-code", "enabled": true }
  ],
  "output": {
    "format": "console"
  }
}
```

## 🔗 与AI工具集成

### Claude Code
1. 创建 `.claude/rules.md` 文件
2. 添加前端代码规范
3. 运行 `aifg analyze` 生成报告

详细集成指南请查看 [examples/claude-code-integration.md](examples/claude-code-integration.md)

## 📈 使用场景

1. **AI代码生成后验证** - 确保AI生成的代码符合规范
2. **代码审查辅助** - 自动检测常见问题
3. **持续集成** - 在CI/CD流程中集成质量检查
4. **团队规范统一** - 通过配置文件统一团队代码标准

## 🎓 教育价值

这个项目展示了：
- 如何设计和实现一个代码质量检测工具
- TypeScript高级类型系统的应用
- CLI工具的开发最佳实践
- 规则引擎的设计模式
- 与AI工具集成的思路

## 📝 后续改进方向

1. **更多规则** - 添加Vue、Angular、CSS等更多规则
2. **自动修复** - 支持自动修复部分问题
3. **IDE插件** - 开发VSCode等IDE插件
4. **在线服务** - 提供在线代码质量检测服务
5. **机器学习** - 使用ML改进规则检测准确性

## 📄 License

MIT License

---

**Made with ❤️ for Frontend Developers**
