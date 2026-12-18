import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"vue/模块.md","filePath":"vue/模块.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "vue/模块.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="vue3组件库" tabindex="-1">vue3组件库 <a class="header-anchor" href="#vue3组件库" aria-label="Permalink to &quot;vue3组件库&quot;">​</a></h5><ul><li>vee-validate <ul><li>表单验证</li></ul></li><li>vuestic <ul><li><a href="https://github.com/epicmaxco/vuestic-ui" target="_blank" rel="noreferrer">https://github.com/epicmaxco/vuestic-ui</a></li></ul></li><li>naive-ui <ul><li>图森未来</li><li><a href="https://github.com/TuSimple/naive-ui" target="_blank" rel="noreferrer">https://github.com/TuSimple/naive-ui</a></li></ul></li><li>vue-next <ul><li>腾讯</li><li><a href="https://tdesign.tencent.com/vue-next/components/getting-started" target="_blank" rel="noreferrer">https://tdesign.tencent.com/vue-next/components/getting-started</a></li></ul></li></ul><h5 id="参考项目" tabindex="-1">参考项目 <a class="header-anchor" href="#参考项目" aria-label="Permalink to &quot;参考项目&quot;">​</a></h5><ul><li>vue-vben-admin <ul><li>管理系统</li></ul></li><li><a href="https://github.com/pipipi-pikachu/PPTist" target="_blank" rel="noreferrer">https://github.com/pipipi-pikachu/PPTist</a><ul><li>基于 Vue3.x + TypeScript 的在线演示文稿（幻灯片）应用</li></ul></li></ul><h5 id="项目模板" tabindex="-1">项目模板 <a class="header-anchor" href="#项目模板" aria-label="Permalink to &quot;项目模板&quot;">​</a></h5><ul><li>vitesse</li></ul><h5 id="状态管理" tabindex="-1">状态管理 <a class="header-anchor" href="#状态管理" aria-label="Permalink to &quot;状态管理&quot;">​</a></h5><ul><li>Pinia <ul><li>更好的ts支持</li><li>无命名模块，扁平架构</li></ul></li></ul><h5 id="hooks" tabindex="-1">hooks <a class="header-anchor" href="#hooks" aria-label="Permalink to &quot;hooks&quot;">​</a></h5><ul><li>vueuse</li></ul><h5 id="公共" tabindex="-1">公共 <a class="header-anchor" href="#公共" aria-label="Permalink to &quot;公共&quot;">​</a></h5><ul><li>组件文档管理 <ul><li>vue-styleguidist</li></ul></li><li>插件 <ul><li>unplugin-vue-components <ul><li>自动加载依赖模块</li></ul></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("vue/模块.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
