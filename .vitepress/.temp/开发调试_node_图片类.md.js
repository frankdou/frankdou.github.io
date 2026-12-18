import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/node/图片类.md","filePath":"开发调试/node/图片类.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/node/图片类.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="sharp" tabindex="-1">sharp <a class="header-anchor" href="#sharp" aria-label="Permalink to &quot;sharp&quot;">​</a></h5><p>图片处理（尺寸转变、滤镜、水印、etc）</p><h5 id="图片处理" tabindex="-1">图片处理 <a class="header-anchor" href="#图片处理" aria-label="Permalink to &quot;图片处理&quot;">​</a></h5><ul><li>基于内容的图片裁剪 <ul><li>carver</li></ul></li><li>体积压缩 <ul><li>通用 <ul><li>imagemin</li></ul></li><li>png <ul><li>node-pngquant-native</li></ul></li><li>jpeg <ul><li>jpegtran</li></ul></li><li>gif <ul><li>gifsicle</li></ul></li></ul></li><li>雪碧图 + css生成 <ul><li>spritesmith</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/node/图片类.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
