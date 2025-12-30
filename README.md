# 价格统计小程序

一个用于统计多种商品和金融产品价格的微信小程序，支持实时价格查看和历史价格走势图表展示。

## 功能特性

- 📊 **多商品价格统计**：支持查看以下商品价格
  - 原油
  - 黄金
  - 白银
  - 92号汽油
  - 95号汽油
  - 0号柴油
  - 纳指100指数
  - 天然气
  - 铜

- 📈 **价格走势图表**：使用折线图展示历史价格走势
- ⏰ **多周期选择**：支持日/周/月/年四种周期查看
- 📱 **响应式设计**：适配不同屏幕尺寸
- 🎨 **现代化UI**：深色主题，美观易用

## 项目结构

```
.
├── app.js                 # 小程序入口文件
├── app.json              # 小程序配置文件
├── app.wxss              # 全局样式
├── pages/
│   └── index/            # 主页面
│       ├── index.js      # 页面逻辑
│       ├── index.wxml    # 页面结构
│       └── index.wxss    # 页面样式
├── utils/
│   └── api.js            # API工具函数
├── ec-canvas/            # ECharts图表组件
│   ├── ec-canvas.js
│   ├── ec-canvas.wxml
│   ├── ec-canvas.wxss
│   ├── ec-canvas.json
│   ├── wx-canvas.js
│   └── echarts.js        # 需要替换为完整的echarts库
└── README.md
```

## 安装说明

### 1. 安装ECharts图表库

小程序需要使用ECharts图表库，有两种方式：

**方式一：使用echarts-for-weixin（推荐）**

1. 访问 https://github.com/ecomfe/echarts-for-weixin
2. 下载或克隆项目
3. 将 `ec-canvas` 目录下的 `echarts.js` 文件复制到本项目的 `ec-canvas/echarts.js`

**方式二：使用npm安装**

```bash
npm install echarts
```

然后从 `node_modules/echarts/dist/echarts.js` 复制内容到 `ec-canvas/echarts.js`

### 2. 配置API接口

当前项目使用模拟数据，实际使用时需要：

1. 打开 `utils/api.js`
2. 替换 `getPriceData` 函数为真实的API调用
3. 根据你使用的API服务配置相应的密钥和接口地址

**推荐的API服务：**

- **金融数据**：
  - Alpha Vantage (https://www.alphavantage.co/)
  - Yahoo Finance API
  - 聚合数据 (https://www.juhe.cn/)
  
- **国内油价**：
  - 聚合数据油价API
  - 其他第三方API服务

**API调用示例：**

```javascript
export async function getPriceData(key, period) {
  const url = 'https://api.example.com/price';
  const res = await wx.request({
    url,
    data: { key, period },
    header: {
      'Authorization': 'Bearer YOUR_TOKEN'
    }
  });
  
  // 处理返回数据
  return {
    currentPrice: res.data.currentPrice,
    change: res.data.change,
    dates: res.data.dates,
    values: res.data.values
  };
}
```

## 使用说明

1. 使用微信开发者工具打开项目
2. 配置 `project.config.json` 中的 `appid`
3. 安装ECharts库（见上方说明）
4. 配置API接口（见上方说明）
5. 编译运行

## 功能说明

### 周期选择
- **日**：显示最近30天的价格走势
- **周**：显示最近90天的价格走势（每周一个数据点）
- **月**：显示最近一年的价格走势（每月一个数据点）
- **年**：显示最近一年的价格走势（每周一个数据点）

### 商品切换
点击顶部横向滚动的商品卡片可以切换查看不同商品的价格和走势图。

### 下拉刷新
在页面顶部下拉可以刷新最新价格数据。

## 注意事项

1. **API限制**：大多数免费API都有调用频率限制，请注意控制请求频率
2. **数据准确性**：确保使用的API数据源可靠
3. **网络请求**：需要在 `app.json` 中配置合法域名
4. **小程序审核**：如果使用第三方API，需要确保符合小程序审核规范

## 开发建议

1. 可以添加数据缓存机制，减少API调用
2. 可以添加价格预警功能
3. 可以添加价格对比功能
4. 可以添加更多技术指标（如MA、MACD等）

## 许可证

MIT License


