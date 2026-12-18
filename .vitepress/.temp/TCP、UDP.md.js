import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"TCP、UDP.md","filePath":"TCP、UDP.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "TCP、UDP.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="tcp" tabindex="-1">TCP <a class="header-anchor" href="#tcp" aria-label="Permalink to &quot;TCP&quot;">​</a></h5><ul><li>面向连接的协议，收发数据前，必须和对方建立可靠的连接</li><li>无差错，不丢失，不重复，且按序到达</li><li>对系统资源的要求高</li><li>应用场景，更注重准确性 <ul><li>邮件、文件传输</li></ul></li></ul><h5 id="udp" tabindex="-1">UDP <a class="header-anchor" href="#udp" aria-label="Permalink to &quot;UDP&quot;">​</a></h5><ul><li>无连接的协议，传递数据前不需要三次握手建立连接</li><li>尽最大努力交付，不保证可靠交付 <ul><li>对系统资源的要求相对低</li><li>丢包</li><li>传输效率高 <ul><li>头部开销小</li><li>不对数据进行拆分、拼接等操作</li></ul></li></ul></li><li>应用场景，更注重实时性，非准确性 <ul><li>长视频、直播</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("TCP、UDP.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const TCP_UDP = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  TCP_UDP as default
};
