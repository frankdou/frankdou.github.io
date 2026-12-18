import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"数据与配置迁移","description":"","frontmatter":{},"headers":[],"relativePath":"mac/工具与迁移/数据与配置迁移.md","filePath":"mac/工具与迁移/数据与配置迁移.md","lastUpdated":1796539210000}');
const _sfc_main = { name: "mac/工具与迁移/数据与配置迁移.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="数据与配置迁移" tabindex="-1">数据与配置迁移 <a class="header-anchor" href="#数据与配置迁移" aria-label="Permalink to &quot;数据与配置迁移&quot;">​</a></h1><p>应用数据（浏览器书签）与个人配置（Obsidian、Git）的备份恢复方法。</p><h2 id="浏览器书签恢复" tabindex="-1">浏览器书签恢复 <a class="header-anchor" href="#浏览器书签恢复" aria-label="Permalink to &quot;浏览器书签恢复&quot;">​</a></h2><p>使用 Time Machine 恢复 bookmark 相关文件后，替换对应目录并重启浏览器。</p><h3 id="相关文件目录" tabindex="-1">相关文件目录 <a class="header-anchor" href="#相关文件目录" aria-label="Permalink to &quot;相关文件目录&quot;">​</a></h3><ul><li>Edge：<code>/Users/{用户名}/Library/Application Support/Microsoft Edge/Default</code></li><li>Chrome：<code>/Users/{用户名}/Library/Application Support/Google/Chrome/Default</code></li></ul><h3 id="操作步骤" tabindex="-1">操作步骤 <a class="header-anchor" href="#操作步骤" aria-label="Permalink to &quot;操作步骤&quot;">​</a></h3><ol><li>用 Time Machine 恢复上述目录下 bookmark 相关文件</li><li>清空收藏夹（注意是否需要先关闭同步）</li><li>替换文件</li><li>重启浏览器</li></ol><h2 id="应用配置迁移" tabindex="-1">应用配置迁移 <a class="header-anchor" href="#应用配置迁移" aria-label="Permalink to &quot;应用配置迁移&quot;">​</a></h2><h3 id="obsidian" tabindex="-1">Obsidian <a class="header-anchor" href="#obsidian" aria-label="Permalink to &quot;Obsidian&quot;">​</a></h3><p>从项目根目录复制配置文件夹即可。</p><ul><li><a href="https://forum.obsidian.md/t/how-to-backup-all-plugin-and-setting/34440" target="_blank" rel="noreferrer">https://forum.obsidian.md/t/how-to-backup-all-plugin-and-setting/34440</a></li></ul><h3 id="git" tabindex="-1">Git <a class="header-anchor" href="#git" aria-label="Permalink to &quot;Git&quot;">​</a></h3><ul><li><code>.ssh</code>：复制配置</li><li><code>~/.gitconfig</code>：区分 <code>.gitconfig-home</code>、<code>.gitconfig-workspace</code></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("mac/工具与迁移/数据与配置迁移.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _______ as default
};
