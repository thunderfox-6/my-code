# 安装指南

## 快速开始

### 1. 安装 ECharts 图表库（必需）

小程序需要使用 ECharts 来显示图表。请按以下步骤安装：

#### 方法一：使用 echarts-for-weixin（推荐）

1. 访问 https://github.com/ecomfe/echarts-for-weixin
2. 下载或克隆项目
3. 将 `ec-canvas` 目录下的 `echarts.js` 文件复制到本项目的 `ec-canvas/echarts.js`，覆盖现有文件

或者直接下载：
```bash
# 使用 git
git clone https://github.com/ecomfe/echarts-for-weixin.git
cp echarts-for-weixin/ec-canvas/echarts.js ./ec-canvas/echarts.js
```

#### 方法二：使用 npm 安装

```bash
npm install echarts
```

然后从 `node_modules/echarts/dist/echarts.js` 复制内容到 `ec-canvas/echarts.js`

**注意**：如果使用 npm 安装，可能需要构建适配小程序的版本。推荐使用方法一。

### 2. 配置 API 接口（必需）

当前项目使用模拟数据，实际使用需要配置真实的 API 接口。

#### 步骤：

1. 打开 `utils/api.js` 文件
2. 找到 `getPriceData` 函数
3. 替换为真实的 API 调用代码

#### API 服务推荐：

**国际金融数据：**
- Alpha Vantage: https://www.alphavantage.co/ (需要注册获取免费API密钥)
- Yahoo Finance API (免费但有限制)
- Twelve Data: https://twelvedata.com/ (有免费额度)

**国内数据：**
- 聚合数据: https://www.juhe.cn/ (需要注册)
- 天行数据: https://www.tianapi.com/ (需要注册)

**示例代码：**

```javascript
// utils/api.js
async function getPriceData(key, period = 'year') {
  // 示例：使用 Alpha Vantage API
  const apiKey = 'YOUR_API_KEY';
  const symbolMap = {
    oil: 'CL=F',      // 原油期货
    gold: 'GC=F',     // 黄金期货
    silver: 'SI=F',   // 白银期货
    nasdaq100: 'NDX', // 纳指100
    naturalgas: 'NG=F', // 天然气
    copper: 'HG=F'    // 铜期货
  };
  
  const symbol = symbolMap[key];
  if (!symbol) {
    // 处理国内油价等特殊数据
    return getDomesticPriceData(key, period);
  }
  
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`;
  
  try {
    const res = await new Promise((resolve, reject) => {
      wx.request({
        url,
        success: resolve,
        fail: reject
      });
    });
    
    // 处理返回数据
    const timeSeries = res.data['Time Series (Daily)'];
    const dates = [];
    const values = [];
    
    // 根据周期筛选数据
    // ... 数据处理逻辑
    
    return {
      currentPrice: parseFloat(latestPrice),
      change: parseFloat(changePercent),
      dates: dates,
      values: values
    };
  } catch (error) {
    console.error('API调用失败:', error);
    throw error;
  }
}
```

### 3. 配置小程序合法域名

在微信公众平台配置服务器域名：

1. 登录微信公众平台
2. 进入"开发" -> "开发管理" -> "开发设置"
3. 在"服务器域名"中添加你使用的 API 域名

### 4. 配置 AppID

确保 `project.config.json` 中的 `appid` 是你的小程序 AppID。

## 测试

1. 使用微信开发者工具打开项目
2. 点击"编译"按钮
3. 如果看到图表正常显示，说明安装成功

## 常见问题

### Q: 图表不显示？
A: 请确保已正确安装 ECharts 库，`ec-canvas/echarts.js` 文件包含完整的 ECharts 代码。

### Q: API 调用失败？
A: 
1. 检查网络连接
2. 检查 API 密钥是否正确
3. 检查小程序合法域名配置
4. 查看控制台错误信息

### Q: 数据不更新？
A: 检查 API 返回的数据格式是否正确，确保 `getPriceData` 函数返回的数据格式符合要求。

## 下一步

- 添加数据缓存机制
- 实现价格预警功能
- 添加更多技术指标
- 优化 UI 界面


