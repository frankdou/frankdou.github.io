import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"算法/相关文章.md","filePath":"算法/相关文章.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "算法/相关文章.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li><a href="https://github.com/geekxh/hello-algorithm" target="_blank" rel="noreferrer">https://github.com/geekxh/hello-algorithm</a></li><li><a href="https://labuladong.gitee.io/algo" target="_blank" rel="noreferrer">https://labuladong.gitee.io/algo</a></li><li><a href="https://github.com/doocs/leetcode" target="_blank" rel="noreferrer">https://github.com/doocs/leetcode</a></li><li>动画方式展示 <ul><li><a href="https://github.com/algorithm-visualizer/algorithm-visualizer" target="_blank" rel="noreferrer">https://github.com/algorithm-visualizer/algorithm-visualizer</a></li><li><a href="https://www.cs.usfca.edu/~galles/visualization/ComparisonSort.html" target="_blank" rel="noreferrer">https://www.cs.usfca.edu/~galles/visualization/ComparisonSort.html</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("算法/相关文章.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
