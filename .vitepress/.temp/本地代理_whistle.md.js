import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"本地代理/whistle.md","filePath":"本地代理/whistle.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "本地代理/whistle.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="插件" tabindex="-1">插件 <a class="header-anchor" href="#插件" aria-label="Permalink to &quot;插件&quot;">​</a></h4><h5 id="whistle-inspect" tabindex="-1">whistle.inspect <a class="header-anchor" href="#whistle-inspect" aria-label="Permalink to &quot;whistle.inspect&quot;">​</a></h5><p>真机调试web页面</p><div class="language-shell vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">shell</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">https://www.baidu.com</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> whistle.inspect://eruda</span></span></code></pre></div><h5 id="whistle-vase" tabindex="-1">whistle.vase <a class="header-anchor" href="#whistle-vase" aria-label="Permalink to &quot;whistle.vase&quot;">​</a></h5><p>用于mock数据</p><h4 id="https代理" tabindex="-1">https代理 <a class="header-anchor" href="#https代理" aria-label="Permalink to &quot;https代理&quot;">​</a></h4><ul><li>npm install</li><li>w2 start开启</li><li>处于同一网络，手机访问电脑端的whistle ui界面 <ul><li>正常打开 <ul><li>电脑安装root证书</li><li>手机代理设置 <ul><li>电脑的ip：端口，默认8899 <ul><li>安装证书</li></ul></li></ul></li></ul></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("本地代理/whistle.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const whistle = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  whistle as default
};
