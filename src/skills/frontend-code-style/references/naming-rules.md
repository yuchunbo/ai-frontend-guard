# 前端命名规范

## 1. 文件命名

### 1.1 通用文件
- **规则**：全部小写，使用连字符 `-` 分隔
- **示例**：
  - ✅ `user-profile.ts`
  - ✅ `api-client.ts`
  - ❌ `UserProfile.ts`
  - ❌ `userProfile.ts`

### 1.2 组件文件
- **规则**：PascalCase（大驼峰）
- **示例**：
  - ✅ `UserProfile.tsx`
  - ✅ `Button.tsx`
  - ❌ `user-profile.tsx`
  - ❌ `userProfile.tsx`

### 1.3 工具函数文件
- **规则**：全部小写，使用连字符 `-` 分隔
- **示例**：
  - ✅ `format-date.ts`
  - ✅ `http-client.ts`

---

## 2. 变量命名

### 2.1 普通变量
- **规则**：camelCase（小驼峰）
- **示例**：
  - ✅ `userName`
  - ✅ `maxLength`
  - ❌ `UserName`
  - ❌ `user_name`

### 2.2 常量
- **规则**：全部大写，使用下划线 `_` 分隔
- **示例**：
  - ✅ `MAX_RETRY_COUNT`
  - ✅ `API_BASE_URL`
  - ❌ `maxRetryCount`
  - ❌ `MaxRetryCount`

### 2.3 Boolean 变量
- **规则**：以 `is`、`has`、`can`、`should` 开头
- **示例**：
  - ✅ `isLoading`
  - ✅ `hasError`
  - ✅ `canSubmit`
  - ✅ `shouldValidate`
  - ❌ `loading`
  - ❌ `error`

---

## 3. 函数命名

### 3.1 普通函数
- **规则**：camelCase，使用动词开头
- **示例**：
  - ✅ `getUserInfo()`
  - ✅ `formatDate()`
  - ✅ `calculateTotal()`
  - ❌ `GetUserInfo()`
  - ❌ `userInfo()`

### 3.2 异步函数
- **规则**：使用 `async` 前缀或 `Async` 后缀
- **示例**：
  - ✅ `async getUser()`
  - ✅ `fetchDataAsync()`

---

## 4. 类与接口命名

### 4.1 类
- **规则**：PascalCase
- **示例**：
  - ✅ `UserService`
  - ✅ `ApiClient`
  - ❌ `userService`
  - ❌ `user_service`

### 4.2 接口
- **规则**：PascalCase，以 `I` 前缀（可选，根据团队约定）
- **示例**：
  - ✅ `User`
  - ✅ `IUser`
  - ✅ `UserProfile`
  - ❌ `user`
  - ❌ `I_User`

### 4.3 Type 类型别名
- **规则**：PascalCase
- **示例**：
  - ✅ `UserId`
  - ✅ `ApiResponse`
  - ❌ `userId`

---

## 5. React 相关命名

### 5.1 组件
- **规则**：PascalCase
- **示例**：
  - ✅ `Button`
  - ✅ `UserProfileCard`

### 5.2 Hooks
- **规则**：以 `use` 前缀，camelCase
- **示例**：
  - ✅ `useState`
  - ✅ `useUser`
  - ✅ `useDebounce`
  - ❌ `useState`
  - ❌ `UserHook`

### 5.3 Props 类型
- **规则**：组件名 + `Props`
- **示例**：
  - ✅ `ButtonProps`
  - ✅ `UserProfileProps`

---

## 6. 目录命名

- **规则**：全部小写，使用连字符 `-` 分隔
- **示例**：
  - ✅ `components/`
  - ✅ `hooks/`
  - ✅ `utils/`
  - ✅ `api-client/`
  - ❌ `Components/`
  - ❌ `utils-functions/`
