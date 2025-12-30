/**
 * 微信小程序Canvas封装
 */
class WxCanvas {
  constructor(ctx, canvasId, isNew) {
    this.ctx = ctx;
    this.canvasId = canvasId;
    this.chart = null;
    this.isNew = isNew;
    if (isNew) {
      this.dpr = wx.getSystemInfoSync().pixelRatio;
    } else {
      this.dpr = 1;
    }
  }

  setChart(chart) {
    this.chart = chart;
  }

  getContext(contextType) {
    if (contextType === '2d') {
      return this.ctx;
    }
  }

  getBoundingClientRect(callback) {
    if (this.ctx) {
      const query = wx.createSelectorQuery();
      query.select(`#${this.canvasId}`).boundingClientRect();
      query.exec((res) => {
        callback(res[0]);
      });
    }
  }

  attachEvent() {
    // noop
  }

  detachEvent() {
    // noop
  }
}

const methods = [
  'fillRect', 'clearRect', 'getImageData',
  'putImageData', 'getContext', 'toDataURL',
  'addEventListener', 'removeEventListener', 'dispatchEvent'
];

for (let method of methods) {
  if (!WxCanvas.prototype[method]) {
    WxCanvas.prototype[method] = function () {
      if (this.ctx && this.ctx[method]) {
        return this.ctx[method].apply(this.ctx, arguments);
      }
    };
  }
}

