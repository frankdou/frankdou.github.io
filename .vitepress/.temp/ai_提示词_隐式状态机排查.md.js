import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ai/提示词/隐式状态机排查.md","filePath":"ai/提示词/隐式状态机排查.md","lastUpdated":1796559474000}');
const _sfc_main = { name: "ai/提示词/隐式状态机排查.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>让 AI 把隐藏的状态关系挖出来，往往能发现很多潜在 Bug。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>找出应用中所有隐式状态机。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>识别那些行为取决于事件序列、状态转换或隐藏条件的组件。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请记录：</span></span>
<span class="line"><span>1. 所有可能的状态。</span></span>
<span class="line"><span>2. 触发状态转换的事件。</span></span>
<span class="line"><span>3. 非法或不可达的状态。</span></span>
<span class="line"><span>4. 竞态条件和不一致的状态转换。</span></span>
<span class="line"><span>5. 哪些地方改成显式状态机会让代码更简单。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>暂时不要修改任何东西。先给出一份全面的报告。</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("ai/提示词/隐式状态机排查.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _______ as default
};
