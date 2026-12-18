import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"跨域.md","filePath":"跨域.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "跨域.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="jsonp" tabindex="-1">jsonp <a class="header-anchor" href="#jsonp" aria-label="Permalink to &quot;jsonp&quot;">​</a></h5><ul><li>只能用于get请求</li><li>客户端创建callback方法用于接受数据</li><li>创建script标签，进行api请求（带callback函数名为参数）</li><li>服务端返回内容：callback函数调用，参数为JSON数据</li></ul><p><a href="https://www.w3schools.com/js/tryit.asp?filename=tryjson_jsonp" target="_blank" rel="noreferrer">https://www.w3schools.com/js/tryit.asp?filename=tryjson_jsonp</a></p><h5 id="cors-跨域资源共享" tabindex="-1">cors（跨域资源共享） <a class="header-anchor" href="#cors-跨域资源共享" aria-label="Permalink to &quot;cors（跨域资源共享）&quot;">​</a></h5><ul><li><p>CORS需要浏览器和服务器同时支持</p><ul><li>服务端头 <ul><li>access-control-allow-origin</li></ul></li></ul></li><li><p>默认不发送Cookie</p><ul><li>xhr.withCredentials = true</li></ul></li><li><p>非简单请求</p><ul><li>会存在预检请求（options），以检测实际请求是否可以被服务器所接受</li><li>服务器基于从预检请求获得的信息来判断，是否接受接下来的实际请求</li></ul></li></ul><div class="language-json vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">json</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">    //告知服务器实际请求所携带的头字段，如果字段不符合服务器要求，请求就会报错</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    access-control-allow-headers: x-requested-with,content-type</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">    //告知服务器实际请求所使用的 HTTP 方法</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    access-control-allow-methods: GET,POST</span></span></code></pre></div><h6 id="简单请求" tabindex="-1">简单请求 <a class="header-anchor" href="#简单请求" aria-label="Permalink to &quot;简单请求&quot;">​</a></h6><p>Method</p><ul><li>GET</li><li>HEAD</li><li>POST</li></ul><p>Content-Type</p><ul><li>text/plain</li><li>multipart/form-data</li><li>application/x-www-form-urlencoded</li></ul><h5 id="postmessage" tabindex="-1">postMessage <a class="header-anchor" href="#postmessage" aria-label="Permalink to &quot;postMessage&quot;">​</a></h5><p>iframe的方式</p><h5 id="document-domain" tabindex="-1">document.domain <a class="header-anchor" href="#document-domain" aria-label="Permalink to &quot;document.domain&quot;">​</a></h5><p>只适用于二级域名相同的情况</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("跨域.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
