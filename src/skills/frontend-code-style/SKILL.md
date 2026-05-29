---
name: frontend-code-style
description: 前端代码规范检查，覆盖命名规范、TypeScript类型、组件结构、样式规范、导入顺序等，确保代码风格一致性
---

# 前端代码规范技能

## 适用场景

**对话触发词**：
- "检查代码风格"
- "代码格式规范"
- "命名规范检查"
- "TypeScript 类型规范"
- "组件结构检查"
- "导入顺序检查"
- "ESLint 规则检查"

**工具自动触发时机**：
- 检测到 `.ts`、`.tsx`、`.js`、`.jsx` 文件时自动触发
- AI Frontend Guard 执行 `analyze` 命令时默认启用

## 执行流程

1. **扫描阶段**：递归扫描目标目录，识别所有 JS/TS/TSX 文件
2. **规则加载**：读取 `references/` 下的所有规范规则
3. **逐项检查**：
   - 检查文件命名是否符合 kebab-case/camelCase/PascalCase 规范
   - 检查变量、函数、类的命名规范
   - 检查 TypeScript 类型定义，禁止使用 `any`
   - 检查组件结构是否符合标准模式
   - 检查 CSS/SCSS 样式规范
   - 检查 import 导入顺序
4. **结果汇总**：生成结构化报告，包含问题位置、严重等级、修复建议

## 规则清单

### 1. 命名规范
参考：[naming-rules.md](references/naming-rules.md)

### 2. TypeScript 类型规范
参考：[code-style.md](references/code-style.md)

### 3. 组件结构规范
参考：[code-style.md](references/code-style.md)

### 4. 样式规范
参考：[code-style.md](references/code-style.md)

### 5. 导入顺序规范
参考：[import-order.md](references/import-order.md)

## 输出模板

```
┌─────────────────────────────────────────────────────────────┐
│              前端代码规范检查报告                            │
├─────────────────────────────────────────────────────────────┤
│ 文件: {{filePath}}                                          │
├─────────────────────────────────────────────────────────────┤
│ 问题总数: {{totalIssues}}                                   │
│   ✗ 错误: {{errorCount}}                                   │
│   ⚠ 警告: {{warningCount}}                                 │
│   ℹ 提示: {{infoCount}}                                    │
├─────────────────────────────────────────────────────────────┤
│ 详细问题:                                                   │
│ [{{severity}}] {{line}}:{{column}} - {{ruleName}}          │
│   {{description}}                                          │
│   建议: {{suggestion}}                                      │
└─────────────────────────────────────────────────────────────┘
```

### 严重等级说明

| 等级 | 标识 | 说明 |
|------|------|------|
| error | ✗ | 必须修复，违反核心规范 |
| warning | ⚠ | 建议修复，影响代码可维护性 |
| info | ℹ | 优化建议，提升代码质量 |
