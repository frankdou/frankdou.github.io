import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"工程化/提交规范配置.md","filePath":"工程化/提交规范配置.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "工程化/提交规范配置.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p><a href="https://github.com/conventional-changelog/commitlint" target="_blank" rel="noreferrer">https://github.com/conventional-changelog/commitlint</a></p><ul><li>@commitlint/cli Commitlint 命令行工具</li><li>@commitlint/config-conventional 基于 Angular 的约定规范</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// 依赖安装</span></span>
<span class="line"><span>npm i @commitlint/config-conventional @commitlint/cli -D</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 添加钩子</span></span>
<span class="line"><span>npx husky add .husky/commit-msg &#39;npx --no-install commitlint --edit &quot;$1&quot;&#39;</span></span></code></pre></div><p><a href="https://github.com/Zhengqbbb/cz-git" target="_blank" rel="noreferrer">https://github.com/Zhengqbbb/cz-git</a> 更轻量</p><p><a href="https://github.com/typicode/husky" target="_blank" rel="noreferrer">https://github.com/typicode/husky</a> git hook</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("工程化/提交规范配置.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
