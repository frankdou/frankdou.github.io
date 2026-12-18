import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"react/hooks/useLayoutEffect、useEffect.md","filePath":"react/hooks/useLayoutEffect、useEffect.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "react/hooks/useLayoutEffect、useEffect.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="uselayouteffect" tabindex="-1">useLayoutEffect <a class="header-anchor" href="#uselayouteffect" aria-label="Permalink to &quot;useLayoutEffect&quot;">​</a></h5><p>在render之前同步执行</p><h5 id="useeffect" tabindex="-1">useEffect <a class="header-anchor" href="#useeffect" aria-label="Permalink to &quot;useEffect&quot;">​</a></h5><p>在render之后异步执行</p><p>因此，<code>useLayoutEffect</code>里的回调肯定比<code>useEffect</code>更早前被调用、被执行。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("react/hooks/useLayoutEffect、useEffect.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const useLayoutEffect_useEffect = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  useLayoutEffect_useEffect as default
};
