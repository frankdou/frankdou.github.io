import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"微前端/qiankun.md","filePath":"微前端/qiankun.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "微前端/qiankun.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="qiankun-lifecycle-not-found-from-entry-exports" tabindex="-1">[qiankun] lifecycle not found from entry exports <a class="header-anchor" href="#qiankun-lifecycle-not-found-from-entry-exports" aria-label="Permalink to &quot;[qiankun] lifecycle not found from entry exports&quot;">​</a></h5><p>qiankun加载子应用后，会使用window[packageName]暴露的出来的生命周期方法进行mount</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>output: {</span></span>
<span class="line"><span>    library: packageName,</span></span>
<span class="line"><span>    libraryTarget: &#39;umd&#39;,</span></span>
<span class="line"><span>},</span></span></code></pre></div><p><a href="https://github.com/umijs/qiankun/issues/1092#issuecomment-1002435064" target="_blank" rel="noreferrer">https://github.com/umijs/qiankun/issues/1092#issuecomment-1002435064</a></p><h5 id="样式隔离" tabindex="-1">样式隔离 <a class="header-anchor" href="#样式隔离" aria-label="Permalink to &quot;样式隔离&quot;">​</a></h5><p>strictStyleIsolation</p><ul><li>原理为shadowDom</li><li>样式之间的真正隔离</li></ul><p>experimentalStyleIsolation</p><ul><li>原理为子应用的全局前缀</li><li><a href="https://zhuanlan.zhihu.com/p/131022025" target="_blank" rel="noreferrer">https://zhuanlan.zhihu.com/p/131022025</a></li></ul><h5 id="项目使用styled-components-重复打开一个子应用-样式丢失" tabindex="-1">项目使用styled-components，重复打开一个子应用，样式丢失 <a class="header-anchor" href="#项目使用styled-components-重复打开一个子应用-样式丢失" aria-label="Permalink to &quot;项目使用styled-components，重复打开一个子应用，样式丢失&quot;">​</a></h5><p>需要关闭<code>SC_DISABLE_SPEEDY</code></p><p><a href="https://stackoverflow.com/questions/53486470/react-styled-components-stripped-out-from-production-build" target="_blank" rel="noreferrer">https://stackoverflow.com/questions/53486470/react-styled-components-stripped-out-from-production-build</a></p><h5 id="antd-dialog等全局组件插入位置设置" tabindex="-1">antd，Dialog等全局组件插入位置设置 <a class="header-anchor" href="#antd-dialog等全局组件插入位置设置" aria-label="Permalink to &quot;antd，Dialog等全局组件插入位置设置&quot;">​</a></h5><p><a href="https://ant.design/components/config-provider-cn#%E9%85%8D%E7%BD%AE-getpopupcontainer-%E5%AF%BC%E8%87%B4-modal-%E6%8A%A5%E9%94%99" target="_blank" rel="noreferrer">https://ant.design/components/config-provider-cn#配置-getpopupcontainer-导致-modal-报错</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("微前端/qiankun.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const qiankun = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  qiankun as default
};
