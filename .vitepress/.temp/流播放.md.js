import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"流播放.md","filePath":"流播放.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "流播放.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="dash" tabindex="-1">DASH <a class="header-anchor" href="#dash" aria-label="Permalink to &quot;DASH&quot;">​</a></h5><p>Dynamic Adaptive Streaming over HTTP</p><ul><li>通过URL.createObjectURL创建容器的BLob URL，设置到video标签的src上</li><li>播放过程中，通过MediaSource.appendBuffer方法往容器里添加数据，更新视频内容</li></ul><h5 id="应用场景" tabindex="-1">应用场景 <a class="header-anchor" href="#应用场景" aria-label="Permalink to &quot;应用场景&quot;">​</a></h5><p>B站</p><p>ref:</p><ul><li><a href="https://libin1991.github.io/2019/07/14/video%E8%A7%86%E9%A2%91src%E6%98%AFblob-https-%E6%8E%A2%E7%A9%B6/" target="_blank" rel="noreferrer">https://libin1991.github.io/2019/07/14/video视频src是blob-https-探究/</a></li><li><a href="https://github.com/nickdesaulniers/netfix/tree/gh-pages/demo" target="_blank" rel="noreferrer">https://github.com/nickdesaulniers/netfix/tree/gh-pages/demo</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("流播放.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
