# 前端代码风格规范

## 1. TypeScript 类型规范

### 1.1 禁止使用 any
- **规则**：严禁使用 `any` 类型，必须使用具体类型或泛型
- **通过条件**：代码中不存在 `: any` 或 `any` 作为类型注解
- **示例**：
  - ❌ `const data: any = fetchData();`
  - ✅ `const data: User = fetchData();`
  - ✅ `const data: unknown = fetchData();`

### 1.2 显式返回类型
- **规则**：函数必须显式声明返回类型
- **通过条件**：所有函数都有明确的返回类型注解
- **示例**：
  - ❌ `function getUser() { return { name: 'John' }; }`
  - ✅ `function getUser(): User { return { name: 'John' }; }`

### 1.3 接口完整性
- **规则**：接口必须包含所有必要属性，使用 `Partial<T>` 表示部分属性
- **示例**：
  - ✅ `interface User { id: string; name: string; }`
  - ✅ `type PartialUser = Partial<User>;`

### 1.4 类型导出
- **规则**：公共类型必须导出，私有类型使用 `interface` 或 `type`
- **示例**：
  - ✅ `export interface User { ... }`

---

## 2. 组件结构规范

### 2.1 React 组件结构
- **规则**：组件代码必须按以下顺序组织：
  1. 导入语句
  2. 类型定义
  3. Hooks 使用
  4. 状态定义
  5. 辅助函数
  6. 渲染逻辑
- **示例**：
  ```tsx
  import React, { useState, useEffect } from 'react';
  
  interface ButtonProps {
    label: string;
    onClick?: () => void;
  }
  
  export const Button = ({ label, onClick }: ButtonProps) => {
    const [isPressed, setIsPressed] = useState(false);
    
    useEffect(() => {
      // 副作用逻辑
    }, []);
    
    const handleClick = () => {
      setIsPressed(true);
      onClick?.();
    };
    
    return <button onClick={handleClick}>{label}</button>;
  };
  ```

### 2.2 组件拆分
- **规则**：单一职责，一个组件只做一件事
- **通过条件**：组件代码行数不超过 150 行，职责清晰

### 2.3 Props 验证
- **规则**：所有 Props 必须定义类型，必要属性必须提供默认值
- **示例**：
  ```tsx
  interface CardProps {
    title: string;
    subtitle?: string;
  }
  
  const Card = ({ title, subtitle = '暂无描述' }: CardProps) => { ... };
  ```

---

## 3. 样式规范

### 3.1 CSS 类命名
- **规则**：使用 BEM 命名规范
- **示例**：
  - ✅ `block`
  - ✅ `block__element`
  - ✅ `block__element--modifier`
  - ✅ `card`
  - ✅ `card__title`
  - ✅ `card__title--highlight`

### 3.2 样式组织
- **规则**：组件样式与组件放在同一目录或相邻位置
- **推荐结构**：
  ```
  components/
    Button/
      Button.tsx
      Button.module.css
  ```

### 3.3 避免全局样式
- **规则**：除非必要，否则不使用全局样式
- **通过条件**：全局样式只包含基础重置和主题变量

### 3.4 CSS Modules
- **规则**：使用 CSS Modules 避免样式冲突
- **示例**：
  ```tsx
  import styles from './Button.module.css';
  
  const Button = () => (
    <button className={styles.button}>Click</button>
  );
  ```

---

## 4. 代码格式

### 4.1 缩进
- **规则**：使用 2 个空格缩进
- **通过条件**：编辑器配置为 2 空格缩进

### 4.2 行长度
- **规则**：单行代码不超过 120 字符
- **通过条件**：每行代码字符数 ≤ 120

### 4.3 空格
- **规则**：运算符前后、逗号后必须有空格
- **示例**：
  - ✅ `const result = a + b;`
  - ❌ `const result=a+b;`
  - ✅ `const arr = [1, 2, 3];`
  - ❌ `const arr=[1,2,3];`

### 4.4 分号
- **规则**：语句结尾必须加分号
- **示例**：
  - ✅ `const name = 'John';`
  - ❌ `const name = 'John'`

---

## 5. 注释规范

### 5.1 函数注释
- **规则**：导出函数必须有 JSDoc 注释
- **示例**：
  ```typescript
  /**
   * 获取用户信息
   * @param userId - 用户ID
   * @returns 用户对象
   */
  export async function getUser(userId: string): Promise<User> {
    // ...
  }
  ```

### 5.2 复杂逻辑注释
- **规则**：复杂业务逻辑必须有注释说明
- **通过条件**：非直观的逻辑都有注释解释

### 5.3 注释风格
- **规则**：使用 `//` 单行注释，使用 `/* */` 多行注释
- **示例**：
  - ✅ `// 处理用户登录`
  - ✅ `/* 复杂计算逻辑 */`
