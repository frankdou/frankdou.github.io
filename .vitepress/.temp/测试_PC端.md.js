import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"测试/PC端.md","filePath":"测试/PC端.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "测试/PC端.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>单元测试</p><ul><li><p>Vitest</p><ul><li>兼容JestAPI</li></ul></li><li><p>Jest</p><ul><li>facebook</li><li>测试框架</li><li>并行执行</li><li>每个测试文件，一个进程，独立的运行环境</li></ul></li><li><p>enzyme</p><ul><li>airbnb</li><li>测试工具库</li></ul></li><li><p>Puppeteer</p></li><li><p>Storybook</p></li><li><p><a href="https://testing-library.com/docs/" target="_blank" rel="noreferrer">https://testing-library.com/docs/</a></p></li><li><p>wallabyjs</p></li></ul><p>e2e</p><ul><li>Cypress</li><li>playwright</li><li>headless-recorder（recorder）</li><li>qawolf (recorder)</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("测试/PC端.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const PC_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  PC_ as default
};
