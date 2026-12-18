import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"js/BroadcastChannel.md","filePath":"js/BroadcastChannel.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "js/BroadcastChannel.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>BroadcastChannel通过订阅，允许同源的不同浏览器窗口，Tab 页，frame 或者 iframe 下的不同文档之间相互通信</p><p>通过触发一个 message 事件，消息可以广播到所有监听了该频道的 BroadcastChannel 对象。</p><p>refs:</p><ul><li><a href="https://developer.mozilla.org/zh-CN/docs/Web/API/BroadcastChannel" target="_blank" rel="noreferrer">https://developer.mozilla.org/zh-CN/docs/Web/API/BroadcastChannel</a></li><li><a href="https://mp.weixin.qq.com/s/OChbJt7pfvxh54Vp5H-IUQ" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/s/OChbJt7pfvxh54Vp5H-IUQ</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("js/BroadcastChannel.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const BroadcastChannel = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  BroadcastChannel as default
};
