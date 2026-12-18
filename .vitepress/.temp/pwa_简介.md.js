import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"pwa/简介.md","filePath":"pwa/简介.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "pwa/简介.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>优势</p><ul><li>离线、弱网的情况下， 通过事先缓存的资源，加载运行当前应用，消除对网络的依赖</li><li>因为预先缓存了资源，达到秒开的效果</li><li>内容可以被搜索引擎收录</li></ul><p>技术实现</p><ul><li>全站支持https <ul><li>出于安全考量，Service workers只能由HTTPS承载</li></ul></li><li>应用Service workers <ul><li>拦截并修改资源请求，细粒度地缓存资源</li></ul></li><li>使用Manifest <ul><li>将Web应用程序安装到设备的主屏幕，为用户提供更快的访问和更丰富的体验</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pwa/简介.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
