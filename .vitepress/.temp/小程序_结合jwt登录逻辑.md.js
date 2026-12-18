import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"小程序/结合jwt登录逻辑.md","filePath":"小程序/结合jwt登录逻辑.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "小程序/结合jwt登录逻辑.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>storage获取token数据</p><ul><li><p>有</p><ul><li>使用已有token，刷新token <ul><li>成功 <ul><li>首页</li><li>如果有returnUrl，使用returnUrl重定向</li></ul></li><li>失败 <ul><li>根据api状态码 <ul><li>跳转登录页、etc</li></ul></li></ul></li></ul></li></ul></li><li><p>无</p><ul><li><p>获取token</p><ul><li><p>wx.login获取code</p><ul><li>定时器，每5min刷新code <ul><li><a href="https://developers.weixin.qq.com/miniprogram/dev/api/open-api/login/wx.login.html" target="_blank" rel="noreferrer">https://developers.weixin.qq.com/miniprogram/dev/api/open-api/login/wx.login.html</a></li></ul></li></ul></li><li><p>用户点击登录button</p><ul><li>调用wx.getUserProfile获取用户基本信息 <ul><li>成功 <ul><li>展示手机授权button，引导授权手机号 <ul><li>成功 <ul><li>提交基本信息至后端 <ul><li>刷新token，保存至storage</li><li>使用该token，进行后续api的交互</li></ul></li></ul></li><li>失败 <ul><li>提示失败，etc</li></ul></li></ul></li></ul></li><li>失败 <ul><li>提示失败，etc</li></ul></li></ul></li></ul></li></ul></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("小程序/结合jwt登录逻辑.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __jwt____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __jwt____ as default
};
