import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"性能优化/图片.md","filePath":"性能优化/图片.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "性能优化/图片.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="jpg" tabindex="-1">jpg <a class="header-anchor" href="#jpg" aria-label="Permalink to &quot;jpg&quot;">​</a></h5><ul><li>适用于照片等色彩较多的图像</li><li>有损压缩</li></ul><h5 id="png" tabindex="-1">png <a class="header-anchor" href="#png" aria-label="Permalink to &quot;png&quot;">​</a></h5><ul><li>图标、banner类</li><li>无损压缩</li><li>支持半透明</li></ul><h5 id="gif" tabindex="-1">gif <a class="header-anchor" href="#gif" aria-label="Permalink to &quot;gif&quot;">​</a></h5><ul><li>动画图标</li><li>完全透明、完全不透明</li></ul><h5 id="webp" tabindex="-1">webp <a class="header-anchor" href="#webp" aria-label="Permalink to &quot;webp&quot;">​</a></h5><ul><li>除照片类，均适合</li><li>保证图像质量的前提下，体积相对小</li><li>支持半透明、支持动画</li></ul><h5 id="优化方式" tabindex="-1">优化方式 <a class="header-anchor" href="#优化方式" aria-label="Permalink to &quot;优化方式&quot;">​</a></h5><h6 id="逐步加载-低质量模糊图占位" tabindex="-1">逐步加载（低质量模糊图占位） <a class="header-anchor" href="#逐步加载-低质量模糊图占位" aria-label="Permalink to &quot;逐步加载（低质量模糊图占位）&quot;">​</a></h6><ul><li>lqip <ul><li>data URI（base64）方式</li><li><a href="https://www.npmjs.com/package/lqip" target="_blank" rel="noreferrer">https://www.npmjs.com/package/lqip</a></li></ul></li><li>sqip <ul><li>svg方式</li><li><a href="https://www.npmjs.com/package/sqip" target="_blank" rel="noreferrer">https://www.npmjs.com/package/sqip</a></li></ul></li></ul><h6 id="响应式" tabindex="-1">响应式 <a class="header-anchor" href="#响应式" aria-label="Permalink to &quot;响应式&quot;">​</a></h6><ul><li>根据屏幕宽度，请求对应尺寸的图片</li><li>media screen</li><li>srcset（像素比） <ul><li>存在兼容性问题</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("性能优化/图片.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
