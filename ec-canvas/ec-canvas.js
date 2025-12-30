const WxCanvas = require('./wx-canvas.js');
const echarts = require('./echarts.js');

let ctx;

Component({
  properties: {
    canvasId: {
      type: String,
      value: 'ec-canvas'
    },
    ec: {
      type: Object
    }
  },

  data: {
    dpr: 1
  },

  ready: function () {
    const systemInfo = wx.getSystemInfoSync();
    this.setData({
      dpr: systemInfo.pixelRatio || 1
    });
    if (!this.data.ec) {
      console.warn('组件需传入 ec 参数，参数为 canvas 初始化函数');
      return;
    }

    const query = wx.createSelectorQuery().in(this);
    query
      .select('.ec-canvas')
      .boundingClientRect(res => {
        if (!res) {
          setTimeout(() => this.init(), 100);
          return;
        }
        this.init(res.width, res.height);
      })
      .exec();
  },

  methods: {
    init: function (width, height) {
      const version = wx.version.version.split('.').map(n => parseInt(n, 10));
      const isValid = version[0] > 1 || (version[0] === 1 && version[1] >= 9)
        || (version[0] === 1 && version[1] === 8 && version[2] >= 90);
      if (!isValid) {
        console.error('微信基础库版本过低，需大于等于 1.9.0。');
        return;
      }

      ctx = wx.createCanvasContext(this.data.canvasId, this);
      const canvas = new WxCanvas(ctx, this.data.canvasId, true);

      echarts.setCanvasCreator(() => {
        return canvas;
      });

      const query = wx.createSelectorQuery().in(this);
      query
        .select('.ec-canvas')
        .boundingClientRect()
        .exec(res => {
          if (typeof this.data.ec.onInit === 'function') {
            this.chart = this.data.ec.onInit(canvas, res[0].width, res[0].height, this.data.dpr);
          } else if (this.data.ec.lazyLoad) {
            this.chart = echarts.init(canvas, null, {
              width: res[0].width,
              height: res[0].height,
              devicePixelRatio: this.data.dpr
            });
          }
        });
    },

    canvasToTempFilePath(opt) {
      if (this.chart) {
        const canvas = this.chart.getDom();
        if (canvas) {
          ctx.draw();
        }
      }
      return wx.canvasToTempFilePath(opt, this);
    },

    touchStart(e) {
      if (this.chart && this.chart.getZr) {
        this.chart.getZr().handler.dispatch('mousedown', e);
      }
    },

    touchMove(e) {
      if (this.chart && this.chart.getZr) {
        this.chart.getZr().handler.dispatch('mousemove', e);
      }
    },

    touchEnd(e) {
      if (this.chart && this.chart.getZr) {
        this.chart.getZr().handler.dispatch('mouseup', e);
      }
    }
  }
});

