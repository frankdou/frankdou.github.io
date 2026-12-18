import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"html/浏览器渲染过程.md","filePath":"html/浏览器渲染过程.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "html/浏览器渲染过程.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>执行JS有引擎，执行渲染使用渲染引擎</p><ol><li>解析 HTML、CSS：浏览器下载相应的 HTML、CSS 文件并解析，生成 Document Object Model（DOM）和 Cascading Style Sheets（CSSOM）模型</li><li>构建渲染树：将DOM树和CSSOM树合并成渲染树(Render Tree)，RenderLayer树</li><li>布局：浏览器根据渲染树的节点信息，计算每个元素的大小、位置等布局信息</li><li>绘制：浏览器根据计算好的布局、样式信息进行绘制</li><li>合成：浏览器将所有绘制出来的图层合成，生成最终的页面，显示给用户</li></ol><p>这个过程是不断交替进行的，当用户执行操作时，例如滚动页面、点击按钮等，浏览器会根据操作事件重新生成渲染树，计算布局、绘制和合成</p><h5 id="阻塞渲染" tabindex="-1">阻塞渲染 <a class="header-anchor" href="#阻塞渲染" aria-label="Permalink to &quot;阻塞渲染&quot;">​</a></h5><p>当浏览器在解析到script标签时，会暂停构建DOM，完成后才会从暂停的地方重新开始，这就是建议将script标签放在body标签底部的原因</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("html/浏览器渲染过程.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _______ as default
};
