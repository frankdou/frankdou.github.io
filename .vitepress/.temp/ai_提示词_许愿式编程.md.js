import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ai/提示词/许愿式编程.md","filePath":"ai/提示词/许愿式编程.md","lastUpdated":1797089207000}');
const _sfc_main = { name: "ai/提示词/许愿式编程.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>用夸张的目标逼 agent 跳出&quot;小修小补&quot;的默认做法，去想架构、删冗余、查根因。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>你的提示词应该带一点&quot;妄想&quot;：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>• 让这段代码快100倍</span></span>
<span class="line"><span>• 删掉一半代码，而且不能弄坏任何东西</span></span>
<span class="line"><span>• 把我们修过的每一个 bug 都变成属性测试</span></span>
<span class="line"><span>• 找出所有隐含的不变量，对它们做形式化证明，或者找到反例</span></span></code></pre></div><p><a href="https://x.com/poteto/status/2126754224843473374?a=_wo0VF7qeSxT9FA_lDI&amp;s=20" target="_blank" rel="noreferrer">https://x.com/poteto/status/2126754224843473374?a=_wo0VF7qeSxT9FA_lDI&amp;s=20</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("ai/提示词/许愿式编程.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____ as default
};
