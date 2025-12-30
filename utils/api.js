// API工具函数
// 注意：实际使用时需要替换为真实的API接口

/**
 * 获取价格数据
 * @param {string} key - 商品标识
 * @param {string} period - 周期：day/week/month/year
 * @returns {Promise} 返回价格数据
 */
function getPriceData(key, period = 'year') {
  return new Promise((resolve, reject) => {
    // 模拟API调用延迟
    setTimeout(() => {
      try {
        const data = generateMockData(key, period);
        resolve(data);
      } catch (error) {
        reject(error);
      }
    }, 500);
  });
}

/**
 * 生成模拟数据
 * 实际项目中应该调用真实API，例如：
 * - 金融数据API（如Alpha Vantage, Yahoo Finance等）
 * - 国内油价API
 * - 贵金属API等
 */
function generateMockData(key, period) {
  const now = new Date();
  const basePrices = {
    oil: 75.5,
    gold: 1950,
    silver: 24.5,
    gas92: 7.85,
    gas95: 8.35,
    diesel: 7.45,
    nasdaq100: 15000,
    naturalgas: 3.2,
    copper: 3.85
  };

  const basePrice = basePrices[key] || 100;
  const currentPrice = basePrice * (0.95 + Math.random() * 0.1);
  
  // 根据周期生成日期范围
  let days = 365;
  let interval = 1;
  
  switch (period) {
    case 'day':
      days = 30;
      interval = 1;
      break;
    case 'week':
      days = 90;
      interval = 7;
      break;
    case 'month':
      days = 365;
      interval = 30;
      break;
    case 'year':
      days = 365;
      interval = 7;
      break;
  }

  const dates = [];
  const values = [];
  let price = basePrice * 0.9; // 起始价格

  for (let i = days; i >= 0; i -= interval) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // 生成价格波动（随机游走）
    const change = (Math.random() - 0.5) * 0.02;
    price = price * (1 + change);
    
    // 确保价格在合理范围内
    price = Math.max(basePrice * 0.7, Math.min(basePrice * 1.3, price));

    dates.push(formatDate(date, period));
    values.push(parseFloat(price.toFixed(2)));
  }

  // 计算涨跌幅
  const firstPrice = values[0];
  const lastPrice = values[values.length - 1];
  const change = ((lastPrice - firstPrice) / firstPrice) * 100;

  return {
    currentPrice: parseFloat(currentPrice.toFixed(2)),
    change: parseFloat(change.toFixed(2)),
    dates: dates,
    values: values
  };
}

/**
 * 格式化日期
 */
function formatDate(date, period) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  switch (period) {
    case 'day':
      return `${month}/${day}`;
    case 'week':
      return `${month}/${day}`;
    case 'month':
      return `${month}月`;
    case 'year':
      return `${month}/${day}`;
    default:
      return `${month}/${day}`;
  }
}

/**
 * 实际API调用示例（需要替换为真实API）
 * 
 * 示例1：使用Alpha Vantage API（需要API密钥）
 * 
 * export async function getPriceData(key, period) {
 *   const apiKey = 'YOUR_API_KEY';
 *   const symbol = getSymbol(key); // 将key转换为API需要的symbol
 *   const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${apiKey}`;
 *   
 *   const res = await wx.request({ url });
 *   // 处理返回数据...
 * }
 * 
 * 示例2：使用国内API（如聚合数据等）
 * 
 * export async function getPriceData(key, period) {
 *   const url = 'https://api.example.com/price';
 *   const res = await wx.request({
 *     url,
 *     data: { key, period },
 *     header: {
 *       'Authorization': 'Bearer YOUR_TOKEN'
 *     }
 *   });
 *   // 处理返回数据...
 * }
 */

module.exports = {
  getPriceData
};

