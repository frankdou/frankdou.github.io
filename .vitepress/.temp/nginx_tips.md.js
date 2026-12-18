import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"nginx/tips.md","filePath":"nginx/tips.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "nginx/tips.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="日志路径" tabindex="-1">日志路径 <a class="header-anchor" href="#日志路径" aria-label="Permalink to &quot;日志路径&quot;">​</a></h5><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>/usr/local/var/log/nginx</span></span></code></pre></div><h5 id="通过homebrew启动、关闭等" tabindex="-1">通过homebrew启动、关闭等 <a class="header-anchor" href="#通过homebrew启动、关闭等" aria-label="Permalink to &quot;通过homebrew启动、关闭等&quot;">​</a></h5><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>brew services restart nginx</span></span></code></pre></div><h5 id="隐藏nginx版本号" tabindex="-1">隐藏nginx版本号 <a class="header-anchor" href="#隐藏nginx版本号" aria-label="Permalink to &quot;隐藏nginx版本号&quot;">​</a></h5><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>server_tokens off;</span></span></code></pre></div><h5 id="查看配置文件所在文件夹" tabindex="-1">查看配置文件所在文件夹 <a class="header-anchor" href="#查看配置文件所在文件夹" aria-label="Permalink to &quot;查看配置文件所在文件夹&quot;">​</a></h5><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// 通常为 /opt/homebrew/etc/nginx/nginx.conf</span></span>
<span class="line"><span>nginx -t</span></span></code></pre></div><h5 id="静态文件地址" tabindex="-1">静态文件地址 <a class="header-anchor" href="#静态文件地址" aria-label="Permalink to &quot;静态文件地址&quot;">​</a></h5><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>/opt/homebrew/Cellar/nginx/版本号/html</span></span></code></pre></div><h4 id="嵌套的公共路径下部署项目配置" tabindex="-1">嵌套的公共路径下部署项目配置 <a class="header-anchor" href="#嵌套的公共路径下部署项目配置" aria-label="Permalink to &quot;嵌套的公共路径下部署项目配置&quot;">​</a></h4><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>location / {</span></span>
<span class="line"><span>	root html;</span></span>
<span class="line"><span>	index index.html index.htm;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>location /subpath {</span></span>
<span class="line"><span>	alias  dist（或者/opt/homebrew/Cellar/nginx/1.23.3/dist）;</span></span>
<span class="line"><span>	try_files $uri $uri/ /index.html;</span></span>
<span class="line"><span>}</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("nginx/tips.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const tips = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  tips as default
};
