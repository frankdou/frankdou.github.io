import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"JWT.md","filePath":"JWT.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "JWT.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="json-web-token" tabindex="-1">Json Web Token <a class="header-anchor" href="#json-web-token" aria-label="Permalink to &quot;Json Web Token&quot;">​</a></h5><p>由三部分组成，这些部分由<code>.</code>分隔</p><h6 id="header" tabindex="-1">Header <a class="header-anchor" href="#header" aria-label="Permalink to &quot;Header&quot;">​</a></h6><p>Header会被Base64Url编码为JWT的第一部分</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>签名算法、令牌类型</span></span>
<span class="line"><span>{</span></span>
<span class="line"><span>    &quot;alg&quot;: &quot;HS256&quot;,</span></span>
<span class="line"><span>    &quot;typ&quot;: &quot;JWT&quot;</span></span>
<span class="line"><span>}</span></span></code></pre></div><h6 id="payload" tabindex="-1">Payload <a class="header-anchor" href="#payload" aria-label="Permalink to &quot;Payload&quot;">​</a></h6><ul><li>Payload是有关实体（通常是用户）和其他数据的声明，会被Base64Url编码为JWT的第二部分</li><li>因为base64是对称解密的，归类为明文信息，不建议存放敏感信息</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> iss（JWT的签发者）</span></span>
<span class="line"><span> exp（expires,到期时间）</span></span>
<span class="line"><span> sub（主题）</span></span>
<span class="line"><span> aud（JWT接收者）</span></span>
<span class="line"><span> iat(issued at，签发时间)</span></span>
<span class="line"><span> scopes（权限）</span></span>
<span class="line"><span> ...</span></span></code></pre></div><h6 id="signature" tabindex="-1">Signature <a class="header-anchor" href="#signature" aria-label="Permalink to &quot;Signature&quot;">​</a></h6><p>Signature部分的生成需要base64编码之后的Header，base64编码之后的Payload，密钥（secret）</p><div class="language-shell vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">shell</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">HMACSHA256(</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  base64UrlEncode(header</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) + </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;.&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> +</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  base64UrlEncode(payload</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">),</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  secret</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span></code></pre></div><h5 id="过程" tabindex="-1">过程 <a class="header-anchor" href="#过程" aria-label="Permalink to &quot;过程&quot;">​</a></h5><ul><li>用户登录 <ul><li>JWT生成token和refresh_token，返回客户端（refresh_token的过期时间长于token的过期时间） <ul><li>客户端保存token和refresh_token，并携带token，请求服务端资源 <ul><li>token校验 <ul><li>token解析，获取相关信息</li><li>对header、payload使用秘钥签名，对比是否一致，从而判断token有效性 <ul><li>没有过期 <ul><li>将请求资源返回给客户端</li></ul></li><li>已过期，返回token过期提示 <ul><li>客户端尝试用refresh_token请求新的token、refresh_token</li></ul></li></ul></li></ul></li></ul></li></ul></li></ul></li></ul><h5 id="优点" tabindex="-1">优点 <a class="header-anchor" href="#优点" aria-label="Permalink to &quot;优点&quot;">​</a></h5><ul><li>不会自动被带至请求头，需要手动获取发送</li><li>不依赖 Cookie，可跨端跨程序应用</li><li>易于扩展</li><li>服务器保持了无状态特性，不需要将用户信息存在服务器或Session中</li><li>对于单点登录需要不停的向 SSO站点发送验证请求的模式节省了大量请求</li></ul><h5 id="缺点" tabindex="-1">缺点 <a class="header-anchor" href="#缺点" aria-label="Permalink to &quot;缺点&quot;">​</a></h5><ul><li>假的登录失效，假如用之前的token只要没过期仍然能够登陆成功</li><li>安全性依赖密钥，一旦密钥暴露风险较大</li><li>加密生成的数据比较长，相对来说占用了更大的流量</li></ul><p>ref: <a href="https://www.ruanyifeng.com/blog/2018/07/json_web_token-tutorial.html" target="_blank" rel="noreferrer">https://www.ruanyifeng.com/blog/2018/07/json_web_token-tutorial.html</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("JWT.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const JWT = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  JWT as default
};
