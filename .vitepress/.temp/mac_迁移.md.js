import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"mac/迁移.md","filePath":"mac/迁移.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "mac/迁移.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="obsidian" tabindex="-1">obsidian <a class="header-anchor" href="#obsidian" aria-label="Permalink to &quot;obsidian&quot;">​</a></h5><p>从项目根目录，复制配置文件夹即可 <a href="https://forum.obsidian.md/t/how-to-backup-all-plugin-and-setting/34440" target="_blank" rel="noreferrer">https://forum.obsidian.md/t/how-to-backup-all-plugin-and-setting/34440</a></p><h5 id="git" tabindex="-1">git <a class="header-anchor" href="#git" aria-label="Permalink to &quot;git&quot;">​</a></h5><ul><li>.ssh <ul><li>复制配置</li></ul></li><li>~/.gitconfig <ul><li>.gitconfig-home</li><li>.gitconfig-workspace</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("mac/迁移.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
