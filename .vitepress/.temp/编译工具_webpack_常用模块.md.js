import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/常用模块.md","filePath":"编译工具/webpack/常用模块.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/常用模块.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="loaders" tabindex="-1">loaders <a class="header-anchor" href="#loaders" aria-label="Permalink to &quot;loaders&quot;">​</a></h5><ul><li>babel-loader</li><li>eslint-loader</li><li>style-loader</li><li>css-loader</li><li>less-loader</li><li>url-loader</li><li>file-loader</li></ul><h5 id="plugins" tabindex="-1">plugins <a class="header-anchor" href="#plugins" aria-label="Permalink to &quot;plugins&quot;">​</a></h5><ul><li>HtmlWebpackPlugin <ul><li>依据模板生成包含js产出物的html</li></ul></li><li>DefinePlugin <ul><li>定义环境变量</li></ul></li><li>HotModuleReplacementPlugin <ul><li>热更新插件</li></ul></li><li>MiniCssExtractPlugin <ul><li>将CSS提取到单独的文件</li></ul></li><li>interpolate-html-plugin <ul><li>配合html-webpack-plugin，模板变量替换</li></ul></li><li>webpack-manifest-plugin <ul><li>manifest文件生成</li></ul></li><li>ProgressPlugin <ul><li>自定义命令行进度状况输出</li></ul></li><li>@soda/friendly-errors-webpack-plugin <ul><li>错误提示</li></ul></li><li>CopyWebpackPlugin <ul><li>文件复制</li></ul></li><li>TerserWebpackPlugin <ul><li>js压缩</li></ul></li><li>SplitChunksPlugin <ul><li>自动分包</li></ul></li><li>css-minimizer-webpack-plugin <ul><li>css压缩</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/常用模块.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
