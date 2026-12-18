import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ssr/基础.md","filePath":"ssr/基础.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "ssr/基础.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><table tabindex="0"><thead><tr><th></th><th>客户端渲染</th><th>服务端渲染</th></tr></thead><tbody><tr><td>请求</td><td>多个请求</td><td>一个请求</td></tr><tr><td>加载过程</td><td>html、数据请求串行加载</td><td>1个请求返回html、数据</td></tr><tr><td>渲染</td><td>前端渲染</td><td>服务端渲染</td></tr><tr><td>可交互</td><td>图片等静态资源加载完成、js逻辑执行完，可交互</td><td>同</td></tr></tbody></table><p>总结：服务端渲染核心是减少请求</p><h5 id="优势" tabindex="-1">优势 <a class="header-anchor" href="#优势" aria-label="Permalink to &quot;优势&quot;">​</a></h5><ul><li>降低首屏渲染时间 <ul><li>请求数量减少</li></ul></li><li>SEO</li><li>减少白屏时间</li></ul><h5 id="存在问题" tabindex="-1">存在问题 <a class="header-anchor" href="#存在问题" aria-label="Permalink to &quot;存在问题&quot;">​</a></h5><ul><li><p>浏览器的全局变量</p><ul><li>根据环境判断执行</li><li>根据打包环境进行适配</li></ul></li><li><p>nodejs无法解析css</p><ul><li>使用针对浏览器打包的html模板</li><li>设置占位符，动态插入组件</li></ul></li><li><p>首屏数据如何共享</p><ul><li>设置占位符，stringfy进行替换</li><li>挂载到window上</li></ul></li></ul><h5 id="步骤" tabindex="-1">步骤 <a class="header-anchor" href="#步骤" aria-label="Permalink to &quot;步骤&quot;">​</a></h5><ul><li>不同的webpack设置，不同的打包结果</li><li>renderToString <ul><li>整体返回</li></ul></li><li>renderToStream <ul><li>流式返回</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("ssr/基础.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
