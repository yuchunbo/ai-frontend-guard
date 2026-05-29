# 导入顺序规范

## 1. 导入分组

### 1.1 分组顺序
- **规则**：导入必须按以下顺序分组，每组之间用空行分隔
- **顺序**：
  1. 外部依赖（npm 包）
  2. 内部绝对路径导入（@/ 开头）
  3. 相对路径导入（./ 或 ../ 开头）
  4. 样式文件导入

### 1.2 组内排序
- **规则**：每组内按字母顺序排序
- **示例**：
  ```typescript
  // 外部依赖
  import React from 'react';
  import { useState, useEffect } from 'react';
  import axios from 'axios';
  import clsx from 'clsx';
  
  // 内部绝对路径
  import { User } from '@/types';
  import { apiClient } from '@/services';
  
  // 相对路径
  import Button from './Button';
  import styles from './App.module.css';
  ```

---

## 2. React 导入

### 2.1 React 导入位置
- **规则**：React 必须放在外部依赖的第一个
- **示例**：
  - ✅ `import React from 'react';`
  - ✅ `import React, { useState } from 'react';`

### 2.2 Hooks 导入
- **规则**：React Hooks 必须从 react 包导入
- **示例**：
  - ✅ `import { useState, useEffect } from 'react';`
  - ❌ `import useState from 'react';`

---

## 3. 命名导入

### 3.1 单行导入
- **规则**：单个命名导出使用单行导入
- **示例**：
  - ✅ `import { useUser } from '@/hooks';`

### 3.2 多行导入
- **规则**：多个命名导出超过 3 个时使用多行，每个导出占一行
- **示例**：
  ```typescript
  import {
    useState,
    useEffect,
    useCallback,
    useMemo,
  } from 'react';
  ```

---

## 4. 样式导入

### 4.1 CSS Modules
- **规则**：样式文件必须使用 default import，变量名为 `styles`
- **示例**：
  - ✅ `import styles from './Button.module.css';`
  - ❌ `import * as styles from './Button.module.css';`

### 4.2 全局样式
- **规则**：全局样式使用 side-effect import
- **示例**：
  - ✅ `import './global.css';`

---

## 5. 禁用的导入方式

### 5.1 禁止默认导出和命名导出混用
- **规则**：避免在同一 import 语句中混用默认导出和命名导出
- **示例**：
  - ❌ `import React, { useState } from 'react';`
  - ✅ `import React from 'react';`
  - ✅ `import { useState } from 'react';`

### 5.2 禁止通配符导入
- **规则**：禁止使用 `import * as` 导入（样式文件除外）
- **示例**：
  - ❌ `import * as utils from '@/utils';`
  - ✅ `import { formatDate } from '@/utils';`

---

## 6. 导出规范

### 6.1 优先使用命名导出
- **规则**：优先使用命名导出，便于按需导入
- **示例**：
  - ✅ `export const Button = () => { ... };`
  - ❌ `export default Button;`

### 6.2 统一导出
- **规则**：在 index.ts 中统一导出模块内容
- **示例**：
  ```typescript
  // components/index.ts
  export { Button } from './Button';
  export { Card } from './Card';
  ```
