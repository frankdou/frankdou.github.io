import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/基础.md","filePath":"编译工具/webpack/基础.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/基础.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="webpack" tabindex="-1">webpack <a class="header-anchor" href="#webpack" aria-label="Permalink to &quot;webpack&quot;">​</a></h5><p>核型模块</p><h5 id="webpack-cli" tabindex="-1">webpack-cli <a class="header-anchor" href="#webpack-cli" aria-label="Permalink to &quot;webpack-cli&quot;">​</a></h5><p>命令行工具</p><h5 id="webpack-dev-server" tabindex="-1">webpack-dev-server <a class="header-anchor" href="#webpack-dev-server" aria-label="Permalink to &quot;webpack-dev-server&quot;">​</a></h5><p>本地开发服务器</p><ul><li>使用webpack进行模块打包，并处理打包结果的资源请求 <ul><li>放在内存中</li></ul></li><li>处理静态资源请求</li><li>HMR（模块热更新）</li></ul><h5 id="loader" tabindex="-1">loader <a class="header-anchor" href="#loader" aria-label="Permalink to &quot;loader&quot;">​</a></h5><ul><li>主要用于处理非js的文件</li></ul><h5 id="plugins" tabindex="-1">plugins <a class="header-anchor" href="#plugins" aria-label="Permalink to &quot;plugins&quot;">​</a></h5><ul><li>在webpack运行的生命周期中，通过监听相关的事件，在合适的时机改变输出结果。用于打包优化、文件生成、变量注入等 <ul><li>插件需要导出为类，通过new使用</li><li>插件编写 <ul><li>原型添加apply方法 <ul><li>constructor接受用户自定义配置</li><li>compiler <ul><li>webpack配置</li><li>事件绑定</li></ul></li><li>compilation <ul><li>文件资源清单</li><li>添加修改文件</li></ul></li></ul></li></ul></li></ul></li></ul><h5 id="优势" tabindex="-1">优势 <a class="header-anchor" href="#优势" aria-label="Permalink to &quot;优势&quot;">​</a></h5><ul><li>默认支持多个模块标准 <ul><li>AMD、Commonjs、Es6</li></ul></li><li>完备的代码分割（code splitting）解决方案 <ul><li>首屏只加载必要的内容，提升首页渲染速度</li></ul></li><li>可以处理各种类型的资源</li><li>社区支持</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/基础.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
