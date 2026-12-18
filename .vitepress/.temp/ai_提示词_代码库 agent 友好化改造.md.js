import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ai/提示词/代码库 agent 友好化改造.md","filePath":"ai/提示词/代码库 agent 友好化改造.md","lastUpdated":1796559474000}');
const _sfc_main = { name: "ai/提示词/代码库 agent 友好化改造.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>站在 AI coding agent 的角度审视代码库，找出让它难以理解、修改、测试和安全扩展的障碍，比如模块边界不清、隐藏依赖、重复的业务逻辑、缺少类型和契约、约定不一致、可测试性差、缺少验证工具，以及只存在于人脑里的架构决策。然后给出改造计划。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>站在 AI 编码 agent 的角度分析这个代码库。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>找出所有让 agent 难以理解、修改、测试和安全扩展本项目的因素。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>重点查找：</span></span>
<span class="line"><span>- 不清晰的模块边界。</span></span>
<span class="line"><span>- 隐藏的依赖。</span></span>
<span class="line"><span>- 重复的业务逻辑。</span></span>
<span class="line"><span>- 缺失的类型和契约。</span></span>
<span class="line"><span>- 不一致的约定。</span></span>
<span class="line"><span>- 较差的可测试性。</span></span>
<span class="line"><span>- 缺失的验证工具。</span></span>
<span class="line"><span>- 只存在于人们脑子里的架构决策。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>提出一份让代码库对 agent 友好的改造计划。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>优先采用确定性的强制手段，而不是文档。</span></span>
<span class="line"><span>只要可能，就让正确的实现成为最容易的实现。</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("ai/提示词/代码库 agent 友好化改造.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____agent______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____agent______ as default
};
