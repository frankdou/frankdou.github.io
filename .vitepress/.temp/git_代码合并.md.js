import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"git/代码合并.md","filePath":"git/代码合并.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "git/代码合并.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>代码合并，合并提交记录为1个</p><h5 id="squash" tabindex="-1">squash <a class="header-anchor" href="#squash" aria-label="Permalink to &quot;squash&quot;">​</a></h5><ul><li>切换至目标分支</li><li>git merge --squash 要合并的分支名</li><li>commit</li></ul><h5 id="rebase" tabindex="-1">rebase <a class="header-anchor" href="#rebase" aria-label="Permalink to &quot;rebase&quot;">​</a></h5><ul><li>git rebase -i commitId（被合并的commit之前的一个id） <ul><li>git rebase -i --root（合并项目的第一个commit）</li><li><a href="https://stackoverflow.com/questions/2246208/change-first-commit-of-project-with-git" target="_blank" rel="noreferrer">https://stackoverflow.com/questions/2246208/change-first-commit-of-project-with-git</a></li></ul></li><li>修改commit提交记录为fixup、squash等</li><li>解决冲突</li><li>代码提交</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("git/代码合并.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
