# 可维护性检查清单

## 1. 代码组织

### 1.1 模块划分
- **规则**：代码按功能模块划分，职责清晰
- **通过条件**：每个文件/模块只负责一个功能
- **示例结构**：
  ```
  src/
    components/    # UI 组件
    hooks/         # 自定义 Hooks
    services/      # API 服务
    utils/         # 工具函数
    types/         # 类型定义
    store/         # 状态管理
  ```

### 1.2 文件大小
- **规则**：单个文件代码行数不超过 200 行
- **通过条件**：文件行数 ≤ 200
- **修复建议**：拆分文件、提取公共模块

### 1.3 目录深度
- **规则**：目录嵌套不超过 4 层
- **通过条件**：目录深度 ≤ 4

---

## 2. 注释规范

### 2.1 函数注释
- **规则**：所有导出函数必须有 JSDoc 注释
- **通过条件**：导出函数都有完整的 JSDoc
- **示例**：
  ```typescript
  /**
   * 获取用户信息
   * @param userId - 用户唯一标识
   * @param options - 请求选项
   * @returns 用户对象
   */
  export async function getUser(userId: string, options?: Options): Promise<User> {
    // ...
  }
  ```

### 2.2 模块注释
- **规则**：每个模块（文件）顶部有注释说明
- **通过条件**：文件顶部有模块说明

### 2.3 复杂逻辑注释
- **规则**：非直观的业务逻辑必须有注释
- **通过条件**：复杂逻辑都有注释解释

---

## 3. 错误处理

### 3.1 统一错误处理
- **规则**：使用统一的错误处理机制
- **通过条件**：所有错误都经过统一处理
- **示例**：
  ```typescript
  class ApiError extends Error {
    constructor(message: string, public statusCode: number) {
      super(message);
    }
  }
  ```

### 3.2 错误日志
- **规则**：错误必须记录日志
- **通过条件**：catch 块中有日志记录

---

## 4. 配置管理

### 4.1 集中配置
- **规则**：配置项集中管理
- **通过条件**：配置不在多个地方分散定义
- **示例**：
  ```typescript
  // config/index.ts
  export const API_CONFIG = {
    baseUrl: process.env.REACT_APP_API_URL,
    timeout: 30000,
  };
  ```

### 4.2 环境配置
- **规则**：不同环境使用不同配置
- **通过条件**：开发、测试、生产环境配置分离

---

## 5. 可测试性

### 5.1 函数可测试
- **规则**：函数应易于单元测试
- **通过条件**：函数无副作用，依赖可注入
- **示例**：
  ```typescript
  // ❌ 难测试：依赖外部状态
  let count = 0;
  function increment() {
    count++;
  }
  
  // ✅ 易测试：纯函数
  function add(a: number, b: number): number {
    return a + b;
  }
  ```

### 5.2 依赖注入
- **规则**：使用依赖注入解耦
- **通过条件**：依赖通过参数注入

---

## 6. 文档

### 6.1 README 文件
- **规则**：每个模块/组件应有 README 说明
- **通过条件**：关键模块有 README 文档

### 6.2 API 文档
- **规则**：公共 API 必须有文档
- **通过条件**：导出的函数/类有 JSDoc 注释

### 6.3 变更日志
- **规则**：记录代码变更历史
- **通过条件**：项目有 CHANGELOG.md

---

## 7. 代码风格一致性

### 7.1 ESLint 配置
- **规则**：项目必须配置 ESLint
- **通过条件**：存在 `.eslintrc` 配置文件

### 7.2 Prettier 配置
- **规则**：项目必须配置 Prettier
- **通过条件**：存在 `.prettierrc` 配置文件

### 7.3 EditorConfig
- **规则**：项目必须配置 EditorConfig
- **通过条件**：存在 `.editorconfig` 文件

---

## 8. 重构支持

### 8.1 类型安全
- **规则**：使用 TypeScript 确保类型安全
- **通过条件**：项目使用 TypeScript，无类型错误

### 8.2 静态分析
- **规则**：使用静态分析工具检测问题
- **通过条件**：配置了 ESLint、TypeScript 检查等

### 8.3 代码审查流程
- **规则**：代码提交前必须经过审查
- **通过条件**：有代码审查流程和检查清单
