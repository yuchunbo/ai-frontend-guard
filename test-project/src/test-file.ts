// 测试自定义规则的代码文件

// 测试 custom-no-alert 规则
alert('Hello World');

// 测试 custom-no-console-debug 规则
console.debug('Debug info');

// 测试 custom-import-alias 规则
import utils from '../../utils/helper';

// 测试内置规则
const data: any = { name: 'test' };

// 安全规则测试
eval('console.log("test")');
