import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"npm/install机制.md","filePath":"npm/install机制.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "npm/install机制.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="检查-npmrc-文件" tabindex="-1">检查 <code>.npmrc</code> 文件 <a class="header-anchor" href="#检查-npmrc-文件" aria-label="Permalink to &quot;检查 \`.npmrc\` 文件&quot;">​</a></h5><p>项目级 &gt; 用户级 &gt; 全局级 &gt; npm 内置</p><h5 id="确定依赖版本-构建依赖树" tabindex="-1">确定依赖版本，构建依赖树 <a class="header-anchor" href="#确定依赖版本-构建依赖树" aria-label="Permalink to &quot;确定依赖版本，构建依赖树&quot;">​</a></h5><ul><li>检查项目中lockfile文件 <ul><li>无 <ul><li>根据 <code>package.json</code> 构建依赖树 <ul><li>不管是直接依赖还是子依赖，优先放置在 <code>node_modules</code> 根目录</li><li>当遇到相同模块时，更高版本的包会安装到顶层目录，即 node_modules 目录；否则会分散在某些依赖的 node_modules 目录，如：node_modules/expect-jsx/node_modules/react 目录</li></ul></li><li>在缓存中依次查找依赖树中的每个包 <ul><li>不存在缓存 <ul><li>从 <code>npm</code> 远程仓库下载包</li><li>校验包的完整性</li><li>将下载的包复制到 <code>npm</code> 缓存目录</li></ul></li></ul></li><li>将下载（缓存）包按照依赖结构解压到 <code>node_modules</code></li><li>npm安装完成后，会在本地生成一个 <code>package-lock.json</code> 文件，它记录了所有依赖项的版本、依赖关系以及安装路径等信息，以确保在不同环境中的安装结果一致</li></ul></li><li>有 <ul><li>检查 <code>package.json</code> 中的依赖版本是否和lockfile文件中的依赖有冲突</li><li>如果没有冲突，直接跳过获取包信息、构建依赖树过程，开始在缓存中查找包信息，后续过程相同</li></ul></li></ul></li></ul><p>Ref:</p><ul><li><a href="https://mp.weixin.qq.com/s/Yr2_Jr0wv3yFDEQuGVqdyw" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/s/Yr2_Jr0wv3yFDEQuGVqdyw</a></li><li><a href="http://www.conardli.top/blog/article/%E5%89%8D%E7%AB%AF%E5%B7%A5%E7%A8%8B%E5%8C%96/%E5%89%8D%E7%AB%AF%E5%B7%A5%E7%A8%8B%E5%8C%96-%E5%89%96%E6%9E%90npm%E7%9A%84%E5%8C%85%E7%AE%A1%E7%90%86%E6%9C%BA%E5%88%B6%EF%BC%88%E5%AE%8C%E6%95%B4%E7%89%88%EF%BC%89.html#%E4%B8%89%E3%80%81%E5%89%96%E6%9E%90-npm-install-%E5%8E%9F%E7%90%86" target="_blank" rel="noreferrer">http://www.conardli.top/blog/article/前端工程化/前端工程化-剖析npm的包管理机制（完整版）.html#三、剖析-npm-install-原理</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("npm/install机制.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const install__ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  install__ as default
};
