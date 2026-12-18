import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/node/其他.md","filePath":"开发调试/node/其他.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/node/其他.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="rust工具链" tabindex="-1">Rust工具链 <a class="header-anchor" href="#rust工具链" aria-label="Permalink to &quot;Rust工具链&quot;">​</a></h5><ul><li><a href="https://github.com/i5ting/rust-fe" target="_blank" rel="noreferrer">https://github.com/i5ting/rust-fe</a></li><li>使用Rust开发Node插件 <ul><li><a href="https://github.com/napi-rs/napi-rs" target="_blank" rel="noreferrer">https://github.com/napi-rs/napi-rs</a></li></ul></li></ul><h5 id="本地服务" tabindex="-1">本地服务 <a class="header-anchor" href="#本地服务" aria-label="Permalink to &quot;本地服务&quot;">​</a></h5><ul><li>json-server</li><li>serve</li></ul><h5 id="docker" tabindex="-1">Docker <a class="header-anchor" href="#docker" aria-label="Permalink to &quot;Docker&quot;">​</a></h5><ul><li>node调用dockerAPI <ul><li>dockerode</li></ul></li></ul><p>node useful links (github.com): <a href="https://gist.github.com/genadyp/317f00c9ff90e2b07ec2cd3ffb7d3d81" target="_blank" rel="noreferrer">https://gist.github.com/genadyp/317f00c9ff90e2b07ec2cd3ffb7d3d81</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/node/其他.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
