import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"数据库管理工具","description":"","frontmatter":{},"headers":[],"relativePath":"mac/开发环境/数据库管理.md","filePath":"mac/开发环境/数据库管理.md","lastUpdated":1796539210000}');
const _sfc_main = { name: "mac/开发环境/数据库管理.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="数据库管理工具" tabindex="-1">数据库管理工具 <a class="header-anchor" href="#数据库管理工具" aria-label="Permalink to &quot;数据库管理工具&quot;">​</a></h1><p>数据库客户端工具清单。其他命令行/GUI 工具见 <a href="./开发配置">开发配置</a> 与 <a href="./../工具与迁移/辅助工具">辅助工具</a>。</p><h2 id="关系型数据库-mysql、postgresql-等" tabindex="-1">关系型数据库（MySQL、PostgreSQL 等） <a class="header-anchor" href="#关系型数据库-mysql、postgresql-等" aria-label="Permalink to &quot;关系型数据库（MySQL、PostgreSQL 等）&quot;">​</a></h2><table tabindex="0"><thead><tr><th>工具</th><th>说明</th></tr></thead><tbody><tr><td>dbx</td><td><a href="https://github.com/t8y2/dbx" target="_blank" rel="noreferrer">https://github.com/t8y2/dbx</a></td></tr><tr><td>Sequel Ace</td><td><a href="https://github.com/Sequel-Ace/Sequel-Ace" target="_blank" rel="noreferrer">https://github.com/Sequel-Ace/Sequel-Ace</a></td></tr></tbody></table><h2 id="redis" tabindex="-1">Redis <a class="header-anchor" href="#redis" aria-label="Permalink to &quot;Redis&quot;">​</a></h2><table tabindex="0"><thead><tr><th>工具</th><th>说明</th></tr></thead><tbody><tr><td>another-redis-desktop-manager</td><td>Redis 桌面管理工具</td></tr></tbody></table></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("mac/开发环境/数据库管理.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____ as default
};
