import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"安全/基础.md","filePath":"安全/基础.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "安全/基础.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="登录" tabindex="-1">登录 <a class="header-anchor" href="#登录" aria-label="Permalink to &quot;登录&quot;">​</a></h5><ul><li>RSA非对称加密</li></ul><h5 id="数据库id" tabindex="-1">数据库id <a class="header-anchor" href="#数据库id" aria-label="Permalink to &quot;数据库id&quot;">​</a></h5><ul><li>非自增</li></ul><h5 id="金额计算" tabindex="-1">金额计算 <a class="header-anchor" href="#金额计算" aria-label="Permalink to &quot;金额计算&quot;">​</a></h5><ul><li>通过后端获取</li></ul><h5 id="避免get进行更新操作" tabindex="-1">避免get进行更新操作 <a class="header-anchor" href="#避免get进行更新操作" aria-label="Permalink to &quot;避免get进行更新操作&quot;">​</a></h5><ul><li>get请求通过短链服务进行伪装</li><li>用户登录状态，点击链接，完成转账等敏感操作</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("安全/基础.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
