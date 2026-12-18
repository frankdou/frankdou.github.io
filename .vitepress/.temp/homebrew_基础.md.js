import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"homebrew/基础.md","filePath":"homebrew/基础.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "homebrew/基础.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><table tabindex="0"><thead><tr><th>名称</th><th>主要功能</th><th>适用场景</th></tr></thead><tbody><tr><td><strong>Homebrew</strong></td><td>包管理器本体</td><td>安装和管理各种软件包</td></tr><tr><td><strong>homebrew-core</strong></td><td>核心命令行工具和库的仓库</td><td>开发者和系统管理员，安装 CLI 工具</td></tr><tr><td><strong>homebrew-cask</strong></td><td>GUI 应用的安装和管理</td><td>普通用户，安装 macOS 图形界面应用</td></tr><tr><td><strong>homebrew-bottles</strong></td><td>预编译二进制包的存储库</td><td>提高安装效率，避免源码编译</td></tr><tr><td><strong>homebrew-formulae</strong></td><td>软件包安装的配置描述文件集合</td><td>提供关于包如何安装、构建和依赖的详细信息</td></tr></tbody></table></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("homebrew/基础.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
