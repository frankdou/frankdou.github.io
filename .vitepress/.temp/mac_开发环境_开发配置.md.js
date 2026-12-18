import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"开发环境配置","description":"","frontmatter":{},"headers":[],"relativePath":"mac/开发环境/开发配置.md","filePath":"mac/开发环境/开发配置.md","lastUpdated":1796539210000}');
const _sfc_main = { name: "mac/开发环境/开发配置.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="开发环境配置" tabindex="-1">开发环境配置 <a class="header-anchor" href="#开发环境配置" aria-label="Permalink to &quot;开发环境配置&quot;">​</a></h1><p>新机器搭建开发环境时的工具与配置清单，按用途分组。GUI 类软件见 <a href="./../工具与迁移/辅助工具">辅助工具</a>，数据库类工具见 <a href="./数据库管理">数据库管理</a>。</p><h2 id="包管理" tabindex="-1">包管理 <a class="header-anchor" href="#包管理" aria-label="Permalink to &quot;包管理&quot;">​</a></h2><ul><li><strong>homebrew</strong>：macOS 包管理器 <ul><li><code>brew remove --force $(brew list)</code> 清理所有</li><li>homebrew bundle（版本管理）</li></ul></li><li><strong>mise</strong>：多开发语言版本管理，详细配置见 <a href="./mise配置">mise配置</a></li></ul><h2 id="命令行工具-cli" tabindex="-1">命令行工具（CLI） <a class="header-anchor" href="#命令行工具-cli" aria-label="Permalink to &quot;命令行工具（CLI）&quot;">​</a></h2><table tabindex="0"><thead><tr><th>工具</th><th>用途</th></tr></thead><tbody><tr><td>tree</td><td>目录树</td></tr><tr><td>git</td><td>版本控制</td></tr><tr><td>git-extras</td><td>git 增强命令</td></tr><tr><td>mkcert</td><td>本地 HTTPS 证书</td></tr><tr><td>nginx</td><td>Web 服务器</td></tr><tr><td>tailspin</td><td>日志高亮</td></tr><tr><td>tldr</td><td>简化版命令文档</td></tr><tr><td>fx</td><td>终端 JSON 可视化</td></tr><tr><td>noTunes</td><td>关闭 Apple Music 自动唤醒</td></tr><tr><td>mole</td><td>磁盘清理</td></tr><tr><td>rtk</td><td>token 节省</td></tr></tbody></table><h2 id="shell-配置-oh-my-zsh" tabindex="-1">Shell 配置（oh-my-zsh） <a class="header-anchor" href="#shell-配置-oh-my-zsh" aria-label="Permalink to &quot;Shell 配置（oh-my-zsh）&quot;">​</a></h2><table tabindex="0"><thead><tr><th>插件</th><th>用途</th></tr></thead><tbody><tr><td>zsh-autosuggestions</td><td>命令提示</td></tr><tr><td>zsh-syntax-highlighting</td><td>语法高亮</td></tr><tr><td>zsh-z</td><td>快速跳转</td></tr></tbody></table><h2 id="npm-全局工具" tabindex="-1">npm 全局工具 <a class="header-anchor" href="#npm-全局工具" aria-label="Permalink to &quot;npm 全局工具&quot;">​</a></h2><table tabindex="0"><thead><tr><th>工具</th><th>用途</th></tr></thead><tbody><tr><td>port-whisperer</td><td>端口占用查看</td></tr><tr><td>czg</td><td>commit</td></tr><tr><td>serve</td><td>本地服务</td></tr></tbody></table><h2 id="邮件配置" tabindex="-1">邮件配置 <a class="header-anchor" href="#邮件配置" aria-label="Permalink to &quot;邮件配置&quot;">​</a></h2><ul><li>规则</li><li>签名</li><li>分类</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("mac/开发环境/开发配置.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
