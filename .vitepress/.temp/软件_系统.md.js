import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"软件/系统.md","filePath":"软件/系统.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "软件/系统.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="ventoy" tabindex="-1">Ventoy <a class="header-anchor" href="#ventoy" aria-label="Permalink to &quot;Ventoy&quot;">​</a></h5><p>通过usb系统安装</p><p>无需格式化，拷贝镜像文件即可</p><p><a href="https://github.com/ventoy/Ventoy" target="_blank" rel="noreferrer">https://github.com/ventoy/Ventoy</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("软件/系统.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
