# 安全检查清单

## 1. XSS 防护

### 1.1 危险的 DOM 操作
- **规则**：禁止使用 `dangerouslySetInnerHTML`
- **通过条件**：代码中不存在 `dangerouslySetInnerHTML`
- **修复建议**：使用 React 内置的转义机制或使用安全的富文本库

### 1.2 innerHTML 使用
- **规则**：禁止直接使用 `innerHTML`
- **通过条件**：代码中不存在 `innerHTML` 赋值
- **修复建议**：使用 `textContent` 或 React JSX

### 1.3 链接安全
- **规则**：禁止使用 `javascript:` 伪协议链接
- **通过条件**：代码中不存在 `javascript:` 链接
- **示例**：
  - ❌ `<a href="javascript:alert('XSS')">`
  - ✅ `<a href="/safe-link">`

---

## 2. 输入验证

### 2.1 用户输入验证
- **规则**：所有用户输入必须进行验证和清理
- **通过条件**：表单输入有验证逻辑
- **示例**：
  ```typescript
  const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
  ```

### 2.2 URL 参数验证
- **规则**：URL 参数必须验证后使用
- **通过条件**：从 URL 获取的参数经过验证
- **示例**：
  ```typescript
  const id = parseInt(params.id, 10);
  if (isNaN(id)) {
    throw new Error('Invalid ID');
  }
  ```

---

## 3. 敏感信息保护

### 3.1 硬编码密钥
- **规则**：禁止硬编码 API Key、密码等敏感信息
- **通过条件**：代码中不存在硬编码的敏感信息
- **修复建议**：使用环境变量或配置管理
- **示例**：
  - ❌ `const API_KEY = 'sk-xxxxxxxx';`
  - ✅ `const API_KEY = process.env.REACT_APP_API_KEY;`

### 3.2 日志脱敏
- **规则**：禁止在日志中记录敏感信息
- **通过条件**：日志中不包含密码、Token、个人信息
- **示例**：
  - ❌ `console.log('User token:', token);`
  - ✅ `console.log('User authenticated');`

### 3.3 环境变量使用
- **规则**：敏感配置必须使用环境变量
- **通过条件**：所有敏感配置都从环境变量获取

---

## 4. CSRF 防护

### 4.1 请求验证
- **规则**：所有 POST 请求必须验证来源
- **通过条件**：后端配置 CSRF token 验证

### 4.2 Same-Site Cookie
- **规则**：Cookie 必须设置 Same-Site 属性
- **通过条件**：Cookie 配置包含 `SameSite=Strict` 或 `SameSite=Lax`

---

## 5. 依赖安全

### 5.1 依赖漏洞扫描
- **规则**：定期扫描依赖包的安全漏洞
- **检查方法**：运行 `npm audit` 或使用安全扫描工具

### 5.2 锁定依赖版本
- **规则**：使用 package-lock.json 或 yarn.lock 锁定版本
- **通过条件**：项目存在 lock 文件

---

## 6. 安全最佳实践

### 6.1 HTTPS 使用
- **规则**：所有 API 请求必须使用 HTTPS
- **通过条件**：API 地址使用 `https://` 协议

### 6.2 CSP 配置
- **规则**：配置内容安全策略（CSP）
- **通过条件**：响应头包含 `Content-Security-Policy`

### 6.3 安全的存储
- **规则**：敏感信息不应存储在 localStorage/sessionStorage
- **通过条件**：localStorage 中不存储敏感数据

### 6.4 JWT 处理
- **规则**：JWT Token 应存储在 HttpOnly Cookie 中
- **通过条件**：Token 不在 localStorage 中存储

---

## 7. 代码安全

### 7.1 禁止 eval 使用
- **规则**：禁止使用 `eval()` 函数
- **通过条件**：代码中不存在 `eval()`
- **风险**：代码注入攻击

### 7.2 禁止 new Function 使用
- **规则**：禁止使用 `new Function()` 动态执行代码
- **通过条件**：代码中不存在 `new Function()`

### 7.3 禁止 document.write
- **规则**：禁止使用 `document.write()`
- **通过条件**：代码中不存在 `document.write()`
