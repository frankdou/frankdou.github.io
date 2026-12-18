import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"https/本地配置.md","filePath":"https/本地配置.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "https/本地配置.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="方法1" tabindex="-1">方法1： <a class="header-anchor" href="#方法1" aria-label="Permalink to &quot;方法1：&quot;">​</a></h4><p><a href="https://github.com/caddyserver/caddy" target="_blank" rel="noreferrer">https://github.com/caddyserver/caddy</a></p><h4 id="方法2" tabindex="-1">方法2： <a class="header-anchor" href="#方法2" aria-label="Permalink to &quot;方法2：&quot;">​</a></h4><h6 id="安装" tabindex="-1">安装 <a class="header-anchor" href="#安装" aria-label="Permalink to &quot;安装&quot;">​</a></h6><p>brew install mkcert</p><h6 id="created-a-new-local-ca-可以通过keychain验证" tabindex="-1">Created a new local CA，可以通过keychain验证 <a class="header-anchor" href="#created-a-new-local-ca-可以通过keychain验证" aria-label="Permalink to &quot;Created a new local CA，可以通过keychain验证&quot;">​</a></h6><p>mkcert -install</p><h6 id="创建证书-https-github-com-filosottile-mkcert-mkcert" tabindex="-1">创建证书，<a href="https://github.com/FiloSottile/mkcert#mkcert" target="_blank" rel="noreferrer">https://github.com/FiloSottile/mkcert#mkcert</a> <a class="header-anchor" href="#创建证书-https-github-com-filosottile-mkcert-mkcert" aria-label="Permalink to &quot;创建证书，https://github.com/FiloSottile/mkcert#mkcert&quot;">​</a></h6><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">mkcert</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -key-file</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> \${key文件名} </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">-cert-file</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> \${cert文件名} \${域名}</span></span></code></pre></div><h6 id="demo" tabindex="-1">demo: <a class="header-anchor" href="#demo" aria-label="Permalink to &quot;demo:&quot;">​</a></h6><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">mkcert</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -key-file</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> key.pem</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -cert-file</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> cert.pem</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;*.baidu.com&quot;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;*.google.com&quot;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> localhost</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 127.0.0.1</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> ::1</span></span></code></pre></div><h6 id="nginx配置" tabindex="-1">nginx配置 <a class="header-anchor" href="#nginx配置" aria-label="Permalink to &quot;nginx配置&quot;">​</a></h6><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>server {</span></span>
<span class="line"><span>    listen       443 ssl;</span></span>
<span class="line"><span>    # 域名</span></span>
<span class="line"><span>    server_name  *.test.com;</span></span>
<span class="line"><span>    # 刚生成的crt</span></span>
<span class="line"><span>    ssl_certificate      /Users/aaa/workspace/proxy/_wildcard.test.com+3.pem;</span></span>
<span class="line"><span>    # 刚生成的key</span></span>
<span class="line"><span>    ssl_certificate_key  /Users/aaa/workspace/proxy/_wildcard.test.com+3-key.pem;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        # 本地服务器地址及端口</span></span>
<span class="line"><span>        proxy_pass http://localhost:3000;</span></span>
<span class="line"><span>        # for http</span></span>
<span class="line"><span>        # proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;</span></span>
<span class="line"><span>        # proxy_set_header Host $host;</span></span>
<span class="line"><span>        # proxy_set_header X-Forward-Proto https;</span></span>
<span class="line"><span>        # proxy_http_version 1.1;</span></span>
<span class="line"><span>        # for websocket</span></span>
<span class="line"><span>        # proxy_set_header Upgrade $http_upgrade;</span></span>
<span class="line"><span>        # proxy_set_header Connection &quot;upgrade&quot;;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><h6 id="hosts配置" tabindex="-1">Hosts配置 <a class="header-anchor" href="#hosts配置" aria-label="Permalink to &quot;Hosts配置&quot;">​</a></h6><p>127.0.0.1 a.test.com b.test.com</p><h6 id="访问以下服务" tabindex="-1">访问以下服务 <a class="header-anchor" href="#访问以下服务" aria-label="Permalink to &quot;访问以下服务&quot;">​</a></h6><p><a href="https://a.test.com/posts" target="_blank" rel="noreferrer">https://a.test.com/posts</a><a href="https://b.test.com/posts" target="_blank" rel="noreferrer">https://b.test.com/posts</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("https/本地配置.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
