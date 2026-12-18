import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/import加载原理.md","filePath":"编译工具/webpack/import加载原理.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/import加载原理.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ol><li>解析导入的模块路径,得到模块标识符</li><li>检查是否有缓存的模块实例。如果有,直接使用缓存的模块。</li><li>加载模块。根据模块路径找到模块代码,使用适合的 loader 进行解析和转换,得到模块代码和模块资源(如图片)。</li><li>递归解析依赖。导入的模块中可能还有 import,会递归进行依赖解析。</li><li>实例化模块。使用模块代码和资源创建模块实例。</li><li>执行模块实例的代码。得到模块导出内容(export)。</li><li>缓存模块实例供下次使用</li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/import加载原理.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const import____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  import____ as default
};
