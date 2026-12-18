import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"mac/开发配置.md","filePath":"mac/开发配置.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "mac/开发配置.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="email配置" tabindex="-1">email配置 <a class="header-anchor" href="#email配置" aria-label="Permalink to &quot;email配置&quot;">​</a></h5><ul><li>规则</li><li>签名</li><li>分类</li></ul><h5 id="homebrew" tabindex="-1">homebrew <a class="header-anchor" href="#homebrew" aria-label="Permalink to &quot;homebrew&quot;">​</a></h5><ul><li>tree</li><li>git</li><li>git-extras</li><li>mkcert</li><li>nginx</li><li>tailspin(log highlight)</li><li>tldr(linux命令文档)</li><li>brew remove --force $(brew list) 清理所有</li><li>homebrew bundle（版本管理）</li><li>noTunes（关闭apple music自动唤醒）</li><li>fx（terminal json可视化）</li><li>mise (多开发语言，版本管理)</li><li>mole（磁盘清理）</li></ul><h5 id="oh-my-zsh" tabindex="-1">oh-my-zsh <a class="header-anchor" href="#oh-my-zsh" aria-label="Permalink to &quot;oh-my-zsh&quot;">​</a></h5><ul><li>zsh-autosuggestions <ul><li>提示</li></ul></li><li>zsh-syntax-highlighting</li><li>zsh-z <ul><li>跳转</li></ul></li></ul><h5 id="git配置" tabindex="-1">git配置 <a class="header-anchor" href="#git配置" aria-label="Permalink to &quot;git配置&quot;">​</a></h5><h5 id="软件" tabindex="-1">软件 <a class="header-anchor" href="#软件" aria-label="Permalink to &quot;软件&quot;">​</a></h5><ul><li>hombrew可视化客户端 <ul><li><a href="https://github.com/milanvarady/Applite" target="_blank" rel="noreferrer">https://github.com/milanvarady/Applite</a></li></ul></li><li>postman替代 <ul><li><a href="https://github.com/usebruno/bruno" target="_blank" rel="noreferrer">https://github.com/usebruno/bruno</a></li></ul></li><li>MonitorControl扩展屏控制 <ul><li><a href="https://github.com/MonitorControl/MonitorControl/releases" target="_blank" rel="noreferrer">https://github.com/MonitorControl/MonitorControl/releases</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("mac/开发配置.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
