# 前端代码规范指南

本文档定义了前端开发的核心规范，AI助手在生成代码时应遵循这些规范。

## 🎯 核心原则

1. **性能优先** - 避免引入不必要的依赖，优化渲染性能
2. **安全第一** - 防范常见安全漏洞，保护用户数据
3. **类型安全** - 充分利用TypeScript的类型系统
4. **可维护性** - 编写清晰、可读、易维护的代码

## 📦 依赖管理

### ✅ 推荐
- 使用具体的函数导入：`import { debounce } from 'lodash-es'`
- 使用轻量级替代库：`dayjs` 替代 `moment`
- 使用原生API：`fetch` 替代 `axios`（简单场景）

### ❌ 避免
- 导入整个库：`import _ from 'lodash'`
- 使用过时的重型库：`moment`、`jquery`
- 重复功能的依赖

## 🔒 安全规范

### 禁止使用
```typescript
// ❌ 危险：XSS风险
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ❌ 危险：代码注入
eval(userInput);

// ❌ 危险：硬编码密钥
const API_KEY = "sk-1234567890";
```

### 推荐做法
```typescript
// ✅ 安全：使用环境变量
const API_KEY = process.env.REACT_APP_API_KEY;

// ✅ 安全：内容转义
<div>{userInput}</div>

// ✅ 安全：使用安全的解析器
JSON.parse(jsonString);
```

## 🎨 React 最佳实践

### 组件设计
```typescript
// ✅ 推荐：函数组件 + Hooks
interface UserCardProps {
  user: User;
  onEdit: (id: string) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onEdit }) => {
  const handleClick = useCallback(() => {
    onEdit(user.id);
  }, [user.id, onEdit]);

  return (
    <div onClick={handleClick}>
      {user.name}
    </div>
  );
};
```

### 列表渲染
```typescript
// ✅ 正确：使用唯一key
{items.map(item => (
  <Item key={item.id} data={item} />
))}

// ❌ 错误：使用索引作为key
{items.map((item, index) => (
  <Item key={index} data={item} />
))}
```

### 性能优化
```typescript
// ✅ 使用useCallback避免不必要的渲染
const handleSubmit = useCallback((data: FormData) => {
  submitForm(data);
}, [submitForm]);

// ✅ 使用useMemo缓存计算结果
const sortedItems = useMemo(() => {
  return items.sort((a, b) => a.name.localeCompare(b.name));
}, [items]);
```

## 📘 TypeScript 规范

### 类型定义
```typescript
// ✅ 推荐：使用interface定义对象类型
interface User {
  id: string;
  name: string;
  email: string;
}

// ✅ 推荐：明确的返回类型
function fetchUser(id: string): Promise<User> {
  return api.get(`/users/${id}`);
}

// ❌ 避免：使用any
function process(data: any): any {
  return data.value;
}

// ✅ 改进：使用泛型或具体类型
function process<T extends { value: unknown }>(data: T): T['value'] {
  return data.value;
}
```

### 可选链和空值处理
```typescript
// ✅ 推荐：使用可选链
const name = user?.profile?.name;

// ✅ 推荐：使用空值合并
const displayName = name ?? 'Anonymous';

// ❌ 避免：非空断言
const name = user!.profile!.name;
```

## 🚀 性能优化

### 代码分割
```typescript
// ✅ 推荐：动态导入
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

// 使用
<Suspense fallback={<Loading />}>
  <HeavyComponent />
</Suspense>
```

### 避免内联对象和函数
```typescript
// ❌ 避免：内联对象
<Component style={{ margin: 10 }} />

// ✅ 改进：提取常量
const styles = { margin: 10 };
<Component style={styles} />
```

## 🧪 测试规范

### 单元测试
```typescript
describe('UserCard', () => {
  it('should display user name', () => {
    const user = { id: '1', name: 'John' };
    render(<UserCard user={user} onEdit={jest.fn()} />);
    expect(screen.getByText('John')).toBeInTheDocument();
  });
});
```

## 📝 代码风格

### 命名约定
- **组件**: PascalCase (`UserCard`)
- **函数**: camelCase (`fetchUserData`)
- **常量**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **文件**: kebab-case (`user-card.tsx`)

### 注释规范
```typescript
/**
 * 获取用户信息
 * @param userId - 用户ID
 * @returns 用户信息对象
 * @throws {NotFoundError} 用户不存在时抛出
 */
async function getUser(userId: string): Promise<User> {
  // 实现...
}
```

## 🔍 代码检查

在提交代码前，请运行：
```bash
# 运行代码质量检查
ai-guard analyze

# 检查单个文件
ai-guard check src/components/UserCard.tsx

# 生成报告
ai-guard analyze --output markdown > code-quality-report.md
```

## 📚 参考资源

- [React 官方文档](https://react.dev/)
- [TypeScript 最佳实践](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [Web 安全指南](https://owasp.org/www-project-web-security-testing-guide/)
- [性能优化指南](https://web.dev/performance/)
