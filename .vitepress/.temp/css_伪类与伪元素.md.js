import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/pseudo/Pseudo-classes.png";
const _imports_1 = "/pseudo/Pseudo-elements.png";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"css/伪类与伪元素.md","filePath":"css/伪类与伪元素.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "css/伪类与伪元素.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p><strong>伪类</strong>的操作对象是文档树中已有的元素，而<strong>伪元素</strong>则创建了一个文档树外的元素</p><h5 id="伪类" tabindex="-1">伪类 <a class="header-anchor" href="#伪类" aria-label="Permalink to &quot;伪类&quot;">​</a></h5><p>选择器的一种，它用于选择处于特定状态的元素。减少多余的标签、class定义，让代码更灵活、更易于维护</p><p><img${ssrRenderAttr("src", _imports_0)} alt="Pseudo-classes"></p><h5 id="伪元素" tabindex="-1">伪元素 <a class="header-anchor" href="#伪元素" aria-label="Permalink to &quot;伪元素&quot;">​</a></h5><p>创建了一个文档树外的元素，开头为双冒号::</p><p><img${ssrRenderAttr("src", _imports_1)} alt="Pseudo-elements"></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("css/伪类与伪元素.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
