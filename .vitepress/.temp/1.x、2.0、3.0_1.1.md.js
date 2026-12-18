import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"1.x、2.0、3.0/1.1.md","filePath":"1.x、2.0、3.0/1.1.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "1.x、2.0、3.0/1.1.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="http1-1" tabindex="-1">http1.1 <a class="header-anchor" href="#http1-1" aria-label="Permalink to &quot;http1.1&quot;">​</a></h4><ul><li><p>增加了 PUT、DELETE 等新方法</p></li><li><p>允许持久连接（keep-alive），一定程度上弥补了HTTP1.0每次请求都要创建连接的缺点</p></li><li><p>允许响应数据分块(chunked)，利于传输大文件</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> 请求头</span></span>
<span class="line"><span> Range: bytes=0-1104898</span></span>
<span class="line"><span> </span></span>
<span class="line"><span> 响应头</span></span>
<span class="line"><span> Accept-Ranges: bytes</span></span>
<span class="line"><span> Content-Range: bytes 0-1104898/5524488</span></span>
<span class="line"><span> Content-Disposition: inline; filename=&quot;xxx.mp4&quot;</span></span>
<span class="line"><span> </span></span>
<span class="line"><span> Status Code: 206 Partial Content</span></span></code></pre></div><ul><li><p>参考demo</p><ul><li><a href="https://github.com/nickdesaulniers/netfix/tree/gh-pages/demo" target="_blank" rel="noreferrer">https://github.com/nickdesaulniers/netfix/tree/gh-pages/demo</a></li></ul></li></ul></li><li><p>Host头，让互联网主机托管成为可能</p><ul><li>能够使不同域名配置在同一个IP地址的服务器上</li></ul></li><li><p>增加了缓存管理和控制</p></li><li><p>错误状态响应码增加</p></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("1.x、2.0、3.0/1.1.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _1_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _1_1 as default
};
