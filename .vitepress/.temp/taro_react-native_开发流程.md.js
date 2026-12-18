import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"taro/react-native/开发流程.md","filePath":"taro/react-native/开发流程.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "taro/react-native/开发流程.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">brew</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> cocoapods</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">brew</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> watchman</span></span></code></pre></div><h5 id="cocoapods-镜像使用帮助" tabindex="-1">CocoaPods 镜像使用帮助 <a class="header-anchor" href="#cocoapods-镜像使用帮助" aria-label="Permalink to &quot;CocoaPods 镜像使用帮助&quot;">​</a></h5><p><a href="https://mirrors.tuna.tsinghua.edu.cn/help/CocoaPods/" target="_blank" rel="noreferrer">https://mirrors.tuna.tsinghua.edu.cn/help/CocoaPods/</a></p><p>refs:</p><p><a href="https://taro-docs.jd.com/taro/docs/react-native" target="_blank" rel="noreferrer">https://taro-docs.jd.com/taro/docs/react-native</a></p><p><a href="https://docs.taro.zone/blog/2021-10-14-Taro-React-Native-update#%E8%83%8C%E6%99%AF" target="_blank" rel="noreferrer">https://docs.taro.zone/blog/2021-10-14-Taro-React-Native-update#背景</a></p><p><a href="http://fykcy.top/?m=home&amp;c=View&amp;a=index&amp;aid=5301" target="_blank" rel="noreferrer">http://fykcy.top/?m=home&amp;c=View&amp;a=index&amp;aid=5301</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("taro/react-native/开发流程.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
