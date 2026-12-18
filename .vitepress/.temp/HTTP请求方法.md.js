import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"HTTP请求方法.md","filePath":"HTTP请求方法.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "HTTP请求方法.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><table tabindex="0"><thead><tr><th style="text-align:left;">方法</th><th style="text-align:left;">描述</th><th></th></tr></thead><tbody><tr><td style="text-align:left;">GET</td><td style="text-align:left;">应该只被用于获取数据</td><td></td></tr><tr><td style="text-align:left;">POST</td><td style="text-align:left;">用于创建资源</td><td></td></tr><tr><td style="text-align:left;">PUT</td><td style="text-align:left;">用于更新资源</td><td></td></tr><tr><td style="text-align:left;">PATCH</td><td style="text-align:left;">对资源部分修改</td><td></td></tr><tr><td style="text-align:left;">DELETE</td><td style="text-align:left;">删除指定的资源</td><td></td></tr><tr><td style="text-align:left;">HEAD</td><td style="text-align:left;">类似get，但响应不应包含响应正文。使用场景：在下载一个大文件前先获取其大小再决定是否要下载，以此可以节约带宽资源</td><td></td></tr><tr><td style="text-align:left;">OPTIONS</td><td style="text-align:left;">用于获取目的资源所支持的通信选项</td><td></td></tr><tr><td style="text-align:left;">CONNECT</td><td style="text-align:left;">开启一个客户端与所请求资源之间的双向沟通的通道，可以用于访问使用SSL（https）的网站，因为SSL使用了加密套接字层（SSL），所以在通信时需要建立一个安全通道</td><td></td></tr></tbody></table></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("HTTP请求方法.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const HTTP____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  HTTP____ as default
};
