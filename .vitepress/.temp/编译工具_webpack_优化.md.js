import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/webpack/externals.png";
const _imports_1 = "/webpack/vendors.png";
const _imports_2 = "/webpack/all.png";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/优化.md","filePath":"编译工具/webpack/优化.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/优化.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="查看编译耗时" tabindex="-1">查看编译耗时 <a class="header-anchor" href="#查看编译耗时" aria-label="Permalink to &quot;查看编译耗时&quot;">​</a></h5><ul><li>speed-measure-webpack-plugin</li></ul><h5 id="利用缓存" tabindex="-1">利用缓存 <a class="header-anchor" href="#利用缓存" aria-label="Permalink to &quot;利用缓存&quot;">​</a></h5><p>缓存相关依赖、编译结果在node_modules</p><ul><li>babel-loader</li><li>terser-webpack-plugin</li><li>hard-source-webpack-plugin（模块缓存）</li></ul><h5 id="缩小构建目标" tabindex="-1">缩小构建目标 <a class="header-anchor" href="#缩小构建目标" aria-label="Permalink to &quot;缩小构建目标&quot;">​</a></h5><ul><li>exclude：node_modules</li><li>resolve <ul><li>alias <ul><li>减少查找lib的时间（react、vue、etc）</li></ul></li><li>extension <ul><li>只查找[&#39;.js&#39;]</li></ul></li><li>mainFilelds <ul><li>只查找pkg.json的[&#39;main&#39;]字段</li></ul></li></ul></li></ul><h5 id="基础库分离" tabindex="-1">基础库分离 <a class="header-anchor" href="#基础库分离" aria-label="Permalink to &quot;基础库分离&quot;">​</a></h5><p>不进行打包，走cdn</p><ul><li>htmlWebpackExternalsPlugin <ul><li>添加script到html <img${ssrRenderAttr("src", _imports_0)} alt="1"></li></ul></li><li>splitChunks <ul><li>分离基础lib <img${ssrRenderAttr("src", _imports_1)} alt="1"></li><li>分离公共文件 <img${ssrRenderAttr("src", _imports_2)} alt="1"></li><li>添加vendors到html</li></ul></li></ul><h5 id="定位体积较大的模块" tabindex="-1">定位体积较大的模块 <a class="header-anchor" href="#定位体积较大的模块" aria-label="Permalink to &quot;定位体积较大的模块&quot;">​</a></h5><p>webpack-bundle-analyzer（分析bundle）</p><h5 id="动态polyfill服务" tabindex="-1">动态polyfill服务 <a class="header-anchor" href="#动态polyfill服务" aria-label="Permalink to &quot;动态polyfill服务&quot;">​</a></h5><p>polyfill.io</p><h5 id="使用本地磁盘文件缓存" tabindex="-1">使用本地磁盘文件缓存 <a class="header-anchor" href="#使用本地磁盘文件缓存" aria-label="Permalink to &quot;使用本地磁盘文件缓存&quot;">​</a></h5><div class="language-js vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">cache</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">	type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;filesystem&quot;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/优化.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
