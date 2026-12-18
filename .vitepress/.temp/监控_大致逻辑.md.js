import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"监控/大致逻辑.md","filePath":"监控/大致逻辑.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "监控/大致逻辑.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="⻚面埋点" tabindex="-1">⻚面埋点 <a class="header-anchor" href="#⻚面埋点" aria-label="Permalink to &quot;⻚面埋点&quot;">​</a></h5><h6 id="统计数据" tabindex="-1">统计数据 <a class="header-anchor" href="#统计数据" aria-label="Permalink to &quot;统计数据&quot;">​</a></h6><ul><li>PV / UV</li><li>停留时⻓</li><li>流量来源</li><li>用户交互</li></ul><h6 id="方式" tabindex="-1">方式 <a class="header-anchor" href="#方式" aria-label="Permalink to &quot;方式&quot;">​</a></h6><ul><li>手动埋点 <ul><li>需要监控的地方进行埋点</li></ul></li><li>无埋点 <ul><li>统计所有事件</li><li>过滤需要数据</li></ul></li></ul><h5 id="性能监控" tabindex="-1">性能监控 <a class="header-anchor" href="#性能监控" aria-label="Permalink to &quot;性能监控&quot;">​</a></h5><ul><li>performance API (timing) <ul><li>fetch</li><li>domain</li><li>connect</li><li>request start + response start</li><li>response start + response end</li><li>dom loading</li><li>dom interactive dom可用</li><li>dom complete 资源</li><li>load event end</li></ul></li><li>load <ul><li>dns解析时长 domainLookupEnd - domainLookupStart</li><li>tcp连接时长 connectEnd - connectStart</li><li>请求到相应时长 responseEnd - requestStart</li><li>ttfb首字节长 responseStart - navigationStart</li><li>dom准备时长 domInteractive - domLoading</li><li>白屏 white screen domLoading - navigationStart</li><li>dom解析时长 domComplete - domLoading</li><li>onload执行时长 loadEventEnd - loadEventStart</li><li>总时长 loadEventEnd - navigationStart</li><li>loadEventEnd如果为0，表明还未加载完成，设置定时检查，避免负数 （重要）</li></ul></li><li>domcontentloaded <ul><li>domready先统计一次，避免未加载完毕，用户关闭页面</li></ul></li></ul><h5 id="异常监控" tabindex="-1">异常监控 <a class="header-anchor" href="#异常监控" aria-label="Permalink to &quot;异常监控&quot;">​</a></h5><ul><li><p>try-catch</p><ul><li>预知情况下监控特定错误</li></ul></li><li><p>window.onerror</p><ul><li>主要用来捕获预料之外的错误</li><li>同步任务、异步任务都可捕获</li></ul></li><li><p>Promise异常</p><div class="language-js vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">window.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">addEventListener</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;unhandledrejection&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">e</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =&gt;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">	console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;unhandledrejection&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">,e)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">});</span></span></code></pre></div></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("监控/大致逻辑.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
