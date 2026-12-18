import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"监控/app监控.md","filePath":"监控/app监控.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "监控/app监控.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="监控方向" tabindex="-1">监控方向 <a class="header-anchor" href="#监控方向" aria-label="Permalink to &quot;监控方向&quot;">​</a></h5><ul><li>网络</li><li>启动</li><li>崩溃</li><li>页面</li><li>webview <ul><li>跳转-过场动画-加载完成</li></ul></li><li>报警服务</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("监控/app监控.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const app__ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  app__ as default
};
