import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"网站基础概念.md","filePath":"网站基础概念.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "网站基础概念.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="基础" tabindex="-1">基础 <a class="header-anchor" href="#基础" aria-label="Permalink to &quot;基础&quot;">​</a></h5><p><code>https://www.baidu.com/s?news=1</code></p><ul><li>协议 <ul><li>https</li></ul></li><li>域名 <ul><li><code>www.baidu.com</code></li></ul></li><li>path <ul><li>/s</li></ul></li><li>query <ul><li>?news=1</li></ul></li></ul><h5 id="基本过程" tabindex="-1">基本过程 <a class="header-anchor" href="#基本过程" aria-label="Permalink to &quot;基本过程&quot;">​</a></h5><ol><li>域名dns解析得到访问ip</li><li>https协议默认访问443端口</li><li>请求方法、路径、请求头</li><li>状态码 + 响应头</li></ol><h5 id="网站组成" tabindex="-1">网站组成 <a class="header-anchor" href="#网站组成" aria-label="Permalink to &quot;网站组成&quot;">​</a></h5><ul><li>域名</li><li>服务器</li><li>后端 <ul><li>静态文件</li><li>动态内容 <ul><li>数据库</li></ul></li></ul></li><li>前端 <ul><li>html、css、js、etc</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("网站基础概念.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
