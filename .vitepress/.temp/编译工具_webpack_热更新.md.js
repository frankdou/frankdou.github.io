import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/webpack/hmr.webp";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/热更新.md","filePath":"编译工具/webpack/热更新.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/热更新.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="开启hmr" tabindex="-1">开启HMR <a class="header-anchor" href="#开启hmr" aria-label="Permalink to &quot;开启HMR&quot;">​</a></h5><h6 id="plugins" tabindex="-1">plugins <a class="header-anchor" href="#plugins" aria-label="Permalink to &quot;plugins&quot;">​</a></h6><div class="language-shell vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">shell</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">plugins:</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">	new</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> webpack.HotModuleReplacementPlugin</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">()</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">],</span></span></code></pre></div><h6 id="devserver" tabindex="-1">devServer <a class="header-anchor" href="#devserver" aria-label="Permalink to &quot;devServer&quot;">​</a></h6><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// webpack.config.js</span></span>
<span class="line"><span>module.exports = {</span></span>
<span class="line"><span>  // ...</span></span>
<span class="line"><span>  devServer: {</span></span>
<span class="line"><span>    // 必须设置 devServer.hot = true，启动 HMR 功能</span></span>
<span class="line"><span>    hot: true</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>}</span></span></code></pre></div><h6 id="手动调用更新" tabindex="-1">手动调用更新 <a class="header-anchor" href="#手动调用更新" aria-label="Permalink to &quot;手动调用更新&quot;">​</a></h6><ul><li>通常不太需要对此过多关注，因为许多loader 已经提供了针对不同资源的 HMR 功能 <ul><li>react-hot-loader、vue-loader</li></ul></li></ul><div class="language-javascript vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">javascript</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">module</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.hot) {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">	module</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.hot.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">accept</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">()</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><h5 id="原理" tabindex="-1">原理 <a class="header-anchor" href="#原理" aria-label="Permalink to &quot;原理&quot;">​</a></h5><ul><li>使用 <code>webpack-dev-server</code> (后面简称 WDS)托管静态资源，WDS 调用 <code>HotModuleReplacementPlugin</code> 插件向应用的主 Chunk 注入一系列 HMR Runtime</li><li>浏览器加载页面后，与 WDS 建立 WebSocket 连接</li><li>Webpack 监听到文件变化后，增量构建发生变更的模块，并通过 WebSocket 发送 <code>hash</code> 事件</li><li>浏览器接收到 <code>hash</code> 事件后，请求 <code>manifest</code> 资源文件，确认增量变更范围 <ul><li><code>manifest</code> 文件 <ul><li>包含所有发生变更的模块列表 <ul><li>[hash].hot-update.json</li></ul></li></ul></li><li>模块变更文件 <ul><li>包含编译后的模块代码 <ul><li>[hash].hot-update.js</li></ul></li></ul></li></ul></li><li>浏览器加载完最新模块代码后，HMR 运行时会继续触发 <code>module.hot.accept</code> 回调，将最新代码替换到运行环境中</li></ul><p><img${ssrRenderAttr("src", _imports_0)} alt=""></p><p>refs:</p><p><a href="https://mp.weixin.qq.com/s/cbYMpuc4hnV9NA4VfqJLvg" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/s/cbYMpuc4hnV9NA4VfqJLvg</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/热更新.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
