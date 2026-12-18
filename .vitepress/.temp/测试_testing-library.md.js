import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"测试/testing-library.md","filePath":"测试/testing-library.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "测试/testing-library.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="完整示例" tabindex="-1">完整示例 <a class="header-anchor" href="#完整示例" aria-label="Permalink to &quot;完整示例&quot;">​</a></h5><p><a href="https://testing-library.com/docs/react-testing-library/example-intro/" target="_blank" rel="noreferrer">https://testing-library.com/docs/react-testing-library/example-intro/</a></p><h5 id="延迟显示的判断" tabindex="-1">延迟显示的判断 <a class="header-anchor" href="#延迟显示的判断" aria-label="Permalink to &quot;延迟显示的判断&quot;">​</a></h5><p><a href="https://testing-library.com/docs/guide-disappearance/" target="_blank" rel="noreferrer">https://testing-library.com/docs/guide-disappearance/</a></p><h5 id="用户行为模拟" tabindex="-1">用户行为模拟 <a class="header-anchor" href="#用户行为模拟" aria-label="Permalink to &quot;用户行为模拟&quot;">​</a></h5><p><a href="https://testing-library.com/docs/ecosystem-user-event" target="_blank" rel="noreferrer">https://testing-library.com/docs/ecosystem-user-event</a></p><h5 id="hooks测试" tabindex="-1">hooks测试 <a class="header-anchor" href="#hooks测试" aria-label="Permalink to &quot;hooks测试&quot;">​</a></h5><p><a href="https://github.com/testing-library/react-testing-library#hooks" target="_blank" rel="noreferrer">https://github.com/testing-library/react-testing-library#hooks</a></p><h5 id="覆盖率" tabindex="-1">覆盖率 <a class="header-anchor" href="#覆盖率" aria-label="Permalink to &quot;覆盖率&quot;">​</a></h5><p><a href="https://stackoverflow.com/questions/57886008/how-to-get-code-coverage-in-react-with-react-testing-library" target="_blank" rel="noreferrer">https://stackoverflow.com/questions/57886008/how-to-get-code-coverage-in-react-with-react-testing-library</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("测试/testing-library.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const testingLibrary = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  testingLibrary as default
};
