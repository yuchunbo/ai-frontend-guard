# AI Frontend Guard Skill 体系使用说明

## 概述

本项目包含两个核心 Skill：

1. **frontend-code-style** - 前端代码规范检查
2. **frontend-code-review** - 前端代码审查

这些 Skill 可以通过两种方式使用：
- **对话调用**：用户手动触发
- **自动调用**：AI Frontend Guard 工具执行时自动加载

---

## 一、对话调用方式

### 1. 显性调用

用户可以直接指定要使用的 Skill：

```
用 frontend-code-style 检查 src/ 下的代码
```

```
用 frontend-code-review 审查项目代码
```

### 2. 隐性触发

用户使用相关关键词时自动触发：

**触发 frontend-code-style 的关键词**：
- "检查代码风格"
- "代码格式规范"
- "命名规范检查"
- "TypeScript 类型规范"
- "组件结构检查"
- "导入顺序检查"

**触发 frontend-code-review 的关键词**：
- "代码审查"
- "代码质量检查"
- "代码审计"
- "安全检查"
- "性能优化检查"
- "复杂度分析"
- "代码门禁"

### 3. 调用示例

```
用户：帮我查一下这段代码规范

系统：好的，我将使用 frontend-code-style 技能为您检查代码规范...

报告：
┌─────────────────────────────────────────────────────────────┐
│              前端代码规范检查报告                            │
├─────────────────────────────────────────────────────────────┤
│ 文件: src/App.tsx                                          │
├─────────────────────────────────────────────────────────────┤
│ 问题总数: 3                                                │
│   ✗ 错误: 1                                                │
│   ⚠ 警告: 2                                                │
│   ℹ 提示: 0                                                │
├─────────────────────────────────────────────────────────────┤
│ 详细问题:                                                   │
│ [error] 15:4 - 禁止使用 any 类型                           │
│   描述: 检测到使用 `any` 类型，违反 TypeScript 规范         │
│   建议: 使用具体类型或 unknown 替代                          │
│ [warning] 23:8 - 变量命名不规范                            │
│   描述: 变量名 'un' 不够清晰，建议使用描述性名称             │
│   建议: 改为 'userName' 或 'userNickname'                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 二、工具自动调用

### 1. 自动触发时机

AI Frontend Guard 在执行以下命令时会自动调用相关 Skill：

| 命令 | 自动调用的 Skill |
|------|------------------|
| `aifg analyze` | frontend-code-style + frontend-code-review |
| `aifg check <file>` | frontend-code-style |
| `aifg rules` | 不调用（仅展示规则列表） |

### 2. 启用/禁用自动调用

默认情况下，Skill 自动调用是启用的。可以通过配置文件控制：

```json
{
  "skills": {
    "frontend-code-style": {
      "enabled": true
    },
    "frontend-code-review": {
      "enabled": true
    }
  }
}
```

### 3. 检查结果融入报告

当 AI Frontend Guard 执行分析时，Skill 的检查结果会自动融入工具输出报告：

```bash
$ aifg analyze

╔══════════════════════════════════════════╗
║     AI Frontend Guard 代码质量分析报告  ║
╚══════════════════════════════════════════╝

📊 总体评分: 85/100

📁 文件分析:
  ✓ src/App.tsx (90分)
  ✗ src/utils/helper.ts (78分)

📈 分类评分:
  代码风格: 92/100
  代码质量: 88/100
  性能: 85/100
  安全性: 90/100
  可维护性: 82/100

💡 优化建议:
  1. 优先解决: 禁止使用 any 类型 (2 处)
  2. 优先解决: 圈复杂度超过阈值 (1 处)
```

---

## 三、Skill 规则管理

### 1. 添加自定义规则

所有规则都以 Markdown 文件形式管理，位于 `.trae/skills/<skill-name>/references/` 目录下。

要添加新规则：

1. 在对应的 references 目录下创建新的 `.md` 文件
2. 在 SKILL.md 的「规则清单」部分引用该文件
3. 规则格式遵循现有规范

### 2. 规则优先级

规则按以下优先级执行：

1. 内置规则（工具自带）
2. Skill 规则（.trae/skills/ 目录下）
3. 用户自定义规则（配置文件中）

### 3. 规则格式要求

每个规则必须包含：
- **规则名称**：清晰描述规则内容
- **规则说明**：规则的具体要求
- **通过条件**：如何判断代码符合规则
- **检查方法**：如何检查该规则
- **修复建议**：不符合规则时的修复方案

---

## 四、Skill 目录结构

```
.trae/
└── skills/
    ├── frontend-code-style/
    │   ├── SKILL.md              # 技能入口文件
    │   └── references/           # 规则引用目录
    │       ├── naming-rules.md   # 命名规范
    │       ├── code-style.md     # 代码风格规范
    │       └── import-order.md   # 导入顺序规范
    └── frontend-code-review/
        ├── SKILL.md              # 技能入口文件
        └── references/           # 规则引用目录
            ├── checklist.md              # 代码质量检查清单
            ├── performance-checklist.md  # 性能检查清单
            ├── security-checklist.md     # 安全检查清单
            └── maintainability-checklist.md  # 可维护性检查清单
```

---

## 五、与 Trae 平台集成

### 1. Skill 识别

Trae 平台会自动扫描 `.trae/skills/` 目录，识别所有 SKILL.md 文件。

### 2. 自动匹配触发

Trae 根据 SKILL.md 中的 `description` 字段和「适用场景」中的触发词进行自动匹配。

### 3. 结构化输出

Skill 执行结果会以结构化格式返回，便于 Trae 平台展示和后续处理。

---

## 六、最佳实践

### 1. 定期更新规则

定期审查和更新规则文件，保持与团队规范同步。

### 2. 团队协作

将规则文件纳入版本控制，团队共享同一套规范。

### 3. 持续集成

在 CI/CD 流程中集成 AI Frontend Guard，确保代码质量门禁。

### 4. 教育培训

将规则文档作为团队培训材料，帮助新成员快速上手。
