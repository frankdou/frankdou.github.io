import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"代码片段/大量参数下，文件下载的方式.md","filePath":"代码片段/大量参数下，文件下载的方式.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "代码片段/大量参数下，文件下载的方式.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li><p>前端通过form表单提交相关参数</p></li><li><p>后端response的header添加如下信息</p></li></ul><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">content-disposition:</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> attachment</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">; filename</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">xxx.csv</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">content-type:</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> application/vnd.ms-excel</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;charset</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">UTF-8</span></span></code></pre></div><p>这样就能保证大量参数的提交，同时自动进行文件的下载，还有文件名称和类型的保持</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("代码片段/大量参数下，文件下载的方式.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____________ as default
};
