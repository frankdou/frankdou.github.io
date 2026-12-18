import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/前端/icons.md","filePath":"开发调试/前端/icons.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/前端/icons.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="字体生成" tabindex="-1">字体生成 <a class="header-anchor" href="#字体生成" aria-label="Permalink to &quot;字体生成&quot;">​</a></h4><ul><li>svg2ttf</li><li>svgr <ul><li>转化svg至react组件</li><li><code>svgr *.svg --no-dimensions --template scripts/icons.js --out-dir 目标文件夹</code></li></ul></li></ul><h4 id="公共" tabindex="-1">公共 <a class="header-anchor" href="#公共" aria-label="Permalink to &quot;公共&quot;">​</a></h4><ul><li>fluentui-system-icons <ul><li>microsoft</li><li><a href="https://github.com/microsoft/fluentui-system-icons" target="_blank" rel="noreferrer">https://github.com/microsoft/fluentui-system-icons</a></li></ul></li><li>IconPark <ul><li>字节</li><li><a href="https://github.com/bytedance/IconPark" target="_blank" rel="noreferrer">https://github.com/bytedance/IconPark</a></li></ul></li><li>iconfont <ul><li>阿里</li><li><a href="http://iconfont.cn" target="_blank" rel="noreferrer">http://iconfont.cn</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/前端/icons.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const icons = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  icons as default
};
