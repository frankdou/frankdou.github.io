import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"1.x、2.0、3.0/1.0.md","filePath":"1.x、2.0、3.0/1.0.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "1.x、2.0、3.0/1.0.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="http1-0-参考文档" tabindex="-1">http1.0（参考文档） <a class="header-anchor" href="#http1-0-参考文档" aria-label="Permalink to &quot;http1.0（参考文档）&quot;">​</a></h4><ul><li>增加了 HEAD、POST 等新方法</li><li>增加了响应错误状态码，标记可能的错误原因</li><li>引入了协议版本号概念</li><li>引入了 HTTP Header概念，让 HTTP 处理请求和响应更加灵活</li><li>传输的数据不再仅限于文本</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("1.x、2.0、3.0/1.0.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _1_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _1_0 as default
};
