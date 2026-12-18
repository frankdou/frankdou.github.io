import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/文件指纹策略.md","filePath":"编译工具/webpack/文件指纹策略.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/文件指纹策略.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="hash" tabindex="-1">hash <a class="header-anchor" href="#hash" aria-label="Permalink to &quot;hash&quot;">​</a></h5><p>任何文件的修改，整个项目的hash值就会发生变化，否则永不变化</p><ul><li>根据构建过程中所有内容计算而来</li><li>共享一个hash值</li><li>不建议使用</li></ul><h5 id="chunkhash" tabindex="-1">chunkhash <a class="header-anchor" href="#chunkhash" aria-label="Permalink to &quot;chunkhash&quot;">​</a></h5><p>根据不同的入口文件进行依赖文件解析，生成对应的哈希值</p><ul><li>各文件自己的hash值</li><li>没办法在热更新一起使用</li><li>主要应用在公共库</li></ul><h5 id="contenthash" tabindex="-1">contenthash <a class="header-anchor" href="#contenthash" aria-label="Permalink to &quot;contenthash&quot;">​</a></h5><p>根据文件内容计算而来</p><ul><li>主要用于css</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/文件指纹策略.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
