import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"serverless/基础.md","filePath":"serverless/基础.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "serverless/基础.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="云函数" tabindex="-1">云函数 <a class="header-anchor" href="#云函数" aria-label="Permalink to &quot;云函数&quot;">​</a></h5><ul><li>屏蔽服务器细节</li><li>减少对运维、架构的考虑 <ul><li>缩短业务上线周期</li><li>减少出错的概率</li><li>业务开发更容易</li></ul></li></ul><h5 id="react-vue" tabindex="-1">react/vue <a class="header-anchor" href="#react-vue" aria-label="Permalink to &quot;react/vue&quot;">​</a></h5><ul><li>domless</li></ul><h5 id="node" tabindex="-1">node <a class="header-anchor" href="#node" aria-label="Permalink to &quot;node&quot;">​</a></h5><ul><li>threadless</li></ul><h5 id="js" tabindex="-1">js <a class="header-anchor" href="#js" aria-label="Permalink to &quot;js&quot;">​</a></h5><ul><li>typeless</li></ul><h5 id="java-c" tabindex="-1">java/C# <a class="header-anchor" href="#java-c" aria-label="Permalink to &quot;java/C#&quot;">​</a></h5><ul><li>内存管理less</li></ul><h5 id="lowcode" tabindex="-1">lowcode <a class="header-anchor" href="#lowcode" aria-label="Permalink to &quot;lowcode&quot;">​</a></h5><ul><li>编程less</li></ul><h5 id="框架" tabindex="-1">框架 <a class="header-anchor" href="#框架" aria-label="Permalink to &quot;框架&quot;">​</a></h5><ul><li>通用能力less</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("serverless/基础.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
