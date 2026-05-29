# 性能检查清单

## 1. 包体积优化

### 1.1 大型包引入
- **规则**：避免引入整个大型库，只导入需要的部分
- **通过条件**：无不必要的大型依赖
- **示例**：
  - ❌ `import _ from 'lodash';`
  - ✅ `import debounce from 'lodash/debounce';`
  - ✅ `import { debounce } from 'lodash-es';`

### 1.2 Tree Shaking
- **规则**：确保代码支持 Tree Shaking
- **通过条件**：使用 ES modules，避免 side effect
- **检查方法**：查看打包产物大小

### 1.3 按需加载
- **规则**：非首屏必要的组件/模块必须按需加载
- **示例**：
  ```typescript
  const LazyComponent = React.lazy(() => import('./HeavyComponent'));
  ```

---

## 2. 渲染优化

### 2.1 React 渲染优化
- **规则**：使用 memo、useMemo、useCallback 避免不必要的重渲染
- **通过条件**：复杂组件使用 memo 包装
- **示例**：
  ```typescript
  const MemoizedComponent = React.memo(ExpensiveComponent);
  
  const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
  
  const memoizedCallback = useCallback(() => {
    doSomething(a, b);
  }, [a, b]);
  ```

### 2.2 列表渲染
- **规则**：列表渲染必须使用稳定的 key
- **通过条件**：列表项有唯一且稳定的 key
- **示例**：
  - ❌ `<Item key={index} />`
  - ✅ `<Item key={item.id} />`

### 2.3 避免内联函数
- **规则**：避免在 render 中定义函数
- **通过条件**：render 中无内联函数定义
- **示例**：
  - ❌ `<button onClick={() => handleClick(id)}>`
  - ✅ `<button onClick={handleClick}>`（使用 data-* 属性传递参数）

---

## 3. 网络优化

### 3.1 请求合并
- **规则**：避免重复请求，合并相同请求
- **通过条件**：相同请求在短时间内只发送一次
- **实现方式**：使用请求缓存或防抖

### 3.2 请求缓存
- **规则**：对不变数据进行缓存
- **示例**：
  ```typescript
  const cache = new Map();
  
  async function fetchData(key) {
    if (cache.has(key)) {
      return cache.get(key);
    }
    const data = await api.fetch(key);
    cache.set(key, data);
    return data;
  }
  ```

### 3.3 请求优先级
- **规则**：关键请求优先发送
- **通过条件**：首屏关键数据优先加载

---

## 4. 资源优化

### 4.1 图片优化
- **规则**：使用合适的图片格式和尺寸
- **通过条件**：图片经过压缩，使用 WebP/AVIF 格式

### 4.2 懒加载
- **规则**：非首屏图片必须懒加载
- **示例**：
  ```html
  <img loading="lazy" src="image.jpg" alt="..." />
  ```

### 4.3 字体优化
- **规则**：使用字体子集，避免加载完整字体
- **通过条件**：字体文件大小合理

---

## 5. 代码优化

### 5.1 循环优化
- **规则**：避免在循环中进行 DOM 操作或重复计算
- **通过条件**：循环逻辑高效

### 5.2 事件监听清理
- **规则**：组件卸载时必须清理事件监听
- **示例**：
  ```typescript
  useEffect(() => {
    const handler = () => { ... };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  ```

### 5.3 定时器清理
- **规则**：组件卸载时必须清理定时器
- **示例**：
  ```typescript
  useEffect(() => {
    const timer = setInterval(() => { ... }, 1000);
    return () => clearInterval(timer);
  }, []);
  ```

---

## 6. 打包优化

### 6.1 代码分割
- **规则**：使用代码分割减小首屏包体积
- **实现方式**：动态 import、React.lazy

### 6.2 Gzip/Brotli 压缩
- **规则**：开启服务器压缩
- **通过条件**：响应头包含 `Content-Encoding: gzip`

### 6.3 CDN 加速
- **规则**：静态资源使用 CDN 分发
- **通过条件**：资源 URL 使用 CDN 域名
