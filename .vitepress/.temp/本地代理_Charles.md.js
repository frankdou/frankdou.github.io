import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"本地代理/Charles.md","filePath":"本地代理/Charles.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "本地代理/Charles.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="http" tabindex="-1">http <a class="header-anchor" href="#http" aria-label="Permalink to &quot;http&quot;">​</a></h5><ul><li><p>Proxy ⇒ Proxy settings ⇒ Proxies ⇒ 设置端口号</p></li><li><p>获取ip地址</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>ifconfig en0</span></span></code></pre></div></li></ul><h5 id="https" tabindex="-1">https <a class="header-anchor" href="#https" aria-label="Permalink to &quot;https&quot;">​</a></h5><h6 id="mac" tabindex="-1">MAC <a class="header-anchor" href="#mac" aria-label="Permalink to &quot;MAC&quot;">​</a></h6><ol><li>Charles ⇒ Help ⇒ SSL Proxying ⇒ Install Charles Root Certificate</li><li>Keychain ⇒ 选择Charles根证书 ⇒ 设置为Always Trust</li><li>Charles ⇒ Proxy ⇒ SSL Proxying Settings ⇒ SSL Proxying ⇒ Enable SSL Proxying（Host: *，Port: *）</li></ol><h6 id="安卓" tabindex="-1">安卓 <a class="header-anchor" href="#安卓" aria-label="Permalink to &quot;安卓&quot;">​</a></h6><ol><li>wifi ⇒ 配置代理 ⇒ 手动 ⇒ 配置ip</li><li>浏览器访问 <a href="https://chls.pro/ssl" target="_blank" rel="noreferrer">https://chls.pro/ssl</a></li><li>下载证书</li><li>安装（必须选择vpn &amp; app，否则无法解析相关req、res）</li></ol><h6 id="ios" tabindex="-1">IOS <a class="header-anchor" href="#ios" aria-label="Permalink to &quot;IOS&quot;">​</a></h6><ol><li>wifi ⇒ 配置代理 ⇒ 手动 ⇒ 配置ip</li><li>浏览器访问<a href="https://chls.pro/ssl" target="_blank" rel="noreferrer">https://chls.pro/ssl</a></li><li>下载证书</li><li>通用 ⇒ 描述文件 ⇒ 安装证书</li><li>通用 ⇒ 关于本机 ⇒ 证书信任设置</li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("本地代理/Charles.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Charles = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  Charles as default
};
