const echarts = require('../../ec-canvas/echarts.js');
const { getPriceData } = require('../../utils/api.js');

const app = getApp();

Page({
  data: {
    ec: {
      onInit: null
    },
    currentTab: 0, // 当前选中的商品索引
    currentPeriod: 'year', // 当前周期：day/week/month/year
    priceList: [
      { name: '原油', key: 'oil', unit: '美元/桶', value: 0, change: 0 },
      { name: '黄金', key: 'gold', unit: '美元/盎司', value: 0, change: 0 },
      { name: '白银', key: 'silver', unit: '美元/盎司', value: 0, change: 0 },
      { name: '92号汽油', key: 'gas92', unit: '元/升', value: 0, change: 0 },
      { name: '95号汽油', key: 'gas95', unit: '元/升', value: 0, change: 0 },
      { name: '0号柴油', key: 'diesel', unit: '元/升', value: 0, change: 0 },
      { name: '纳指100', key: 'nasdaq100', unit: '点', value: 0, change: 0 },
      { name: '天然气', key: 'naturalgas', unit: '美元/MMBtu', value: 0, change: 0 },
      { name: '铜', key: 'copper', unit: '美元/磅', value: 0, change: 0 }
    ],
    chartData: {
      dates: [],
      values: []
    },
    periods: [
      { label: '日', value: 'day' },
      { label: '周', value: 'week' },
      { label: '月', value: 'month' },
      { label: '年', value: 'year' }
    ]
  },

  onLoad() {
    this.initChart();
    this.loadPriceData();
  },

  onPullDownRefresh() {
    this.loadPriceData();
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  },

  // 初始化图表
  initChart() {
    this.setData({
      'ec.onInit': this.initChartCanvas.bind(this)
    });
  },

  // 初始化图表画布
  initChartCanvas(canvas, width, height, dpr) {
    const chart = echarts.init(canvas, null, {
      width: width,
      height: height,
      devicePixelRatio: dpr
    });
    canvas.setChart(chart);

    this.chart = chart;
    this.updateChart();
    return chart;
  },

  // 更新图表
  updateChart() {
    if (!this.chart) return;

    const { dates, values } = this.data.chartData;
    const currentItem = this.data.priceList[this.data.currentTab];

    const option = {
      backgroundColor: 'transparent',
      textStyle: {
        color: '#eee'
      },
      grid: {
        left: '10%',
        right: '10%',
        top: '15%',
        bottom: '15%'
      },
      xAxis: {
        type: 'category',
        data: dates,
        axisLine: {
          lineStyle: {
            color: '#4a5568'
          }
        },
        axisLabel: {
          color: '#a0aec0',
          rotate: dates.length > 20 ? 45 : 0,
          fontSize: 10
        }
      },
      yAxis: {
        type: 'value',
        axisLine: {
          lineStyle: {
            color: '#4a5568'
          }
        },
        axisLabel: {
          color: '#a0aec0',
          formatter: (value) => {
            return value.toFixed(2);
          }
        },
        splitLine: {
          lineStyle: {
            color: '#2d3748',
            type: 'dashed'
          }
        }
      },
      series: [{
        name: currentItem.name,
        type: 'line',
        data: values,
        smooth: true,
        lineStyle: {
          color: '#4299e1',
          width: 2
        },
        itemStyle: {
          color: '#4299e1'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [{
              offset: 0,
              color: 'rgba(66, 153, 225, 0.3)'
            }, {
              offset: 1,
              color: 'rgba(66, 153, 225, 0.05)'
            }]
          }
        },
        symbol: 'circle',
        symbolSize: 4
      }],
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        borderColor: '#4299e1',
        textStyle: {
          color: '#fff'
        },
        formatter: (params) => {
          const param = params[0];
          return `${param.name}<br/>${currentItem.name}: ${param.value.toFixed(2)} ${currentItem.unit}`;
        }
      }
    };

    this.chart.setOption(option);
  },

  // 加载价格数据
  async loadPriceData() {
    wx.showLoading({
      title: '加载中...',
      mask: true
    });

    try {
      const currentItem = this.data.priceList[this.data.currentTab];
      const data = await getPriceData(currentItem.key, this.data.currentPeriod);
      
      // 更新当前商品的价格
      const priceList = [...this.data.priceList];
      priceList[this.data.currentTab] = {
        ...currentItem,
        value: data.currentPrice,
        change: data.change
      };

      // 更新图表数据
      this.setData({
        priceList,
        chartData: {
          dates: data.dates,
          values: data.values
        }
      });

      this.updateChart();
    } catch (error) {
      console.error('加载数据失败:', error);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  // 切换商品
  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentTab: index
    });
    this.loadPriceData();
  },

  // 切换周期
  switchPeriod(e) {
    const period = e.currentTarget.dataset.period;
    this.setData({
      currentPeriod: period
    });
    this.loadPriceData();
  }
});

