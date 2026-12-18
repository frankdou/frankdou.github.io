import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"homebrew/源设置.md","filePath":"homebrew/源设置.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "homebrew/源设置.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="环境变量设置" tabindex="-1">环境变量设置 <a class="header-anchor" href="#环境变量设置" aria-label="Permalink to &quot;环境变量设置&quot;">​</a></h5><div class="language-shell vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">shell</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> HOMEBREW_BREW_GIT_REMOTE</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;https://mirrors.ustc.edu.cn/brew.git&quot;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> HOMEBREW_CORE_GIT_REMOTE</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;https://mirrors.ustc.edu.cn/homebrew-core.git&quot;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> HOMEBREW_BOTTLE_DOMAIN</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;https://mirrors.ustc.edu.cn/homebrew-bottles&quot;</span></span></code></pre></div><h5 id="安装" tabindex="-1">安装 <a class="header-anchor" href="#安装" aria-label="Permalink to &quot;安装&quot;">​</a></h5><p>如果无法下载安装脚本，可以使用<strong>jsDelivr CDN</strong>下载</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>/bin/bash -c &quot;$(curl -fsSL https://github.com/Homebrew/install/raw/HEAD/install.sh)&quot;</span></span></code></pre></div><h5 id="homebrew-cask-源使用帮助" tabindex="-1">Homebrew Cask 源使用帮助 <a class="header-anchor" href="#homebrew-cask-源使用帮助" aria-label="Permalink to &quot;Homebrew Cask 源使用帮助&quot;">​</a></h5><p><a href="https://mirrors.ustc.edu.cn/help/homebrew-cask.git.html" target="_blank" rel="noreferrer">https://mirrors.ustc.edu.cn/help/homebrew-cask.git.html</a></p><h5 id="homebrew-cask-versions-源使用帮助" tabindex="-1">Homebrew Cask Versions 源使用帮助 <a class="header-anchor" href="#homebrew-cask-versions-源使用帮助" aria-label="Permalink to &quot;Homebrew Cask Versions 源使用帮助&quot;">​</a></h5><p><a href="https://mirrors.ustc.edu.cn/help/homebrew-cask-versions.git.html?highlight=brew" target="_blank" rel="noreferrer">https://mirrors.ustc.edu.cn/help/homebrew-cask-versions.git.html?highlight=brew</a></p><p>Refs: <a href="https://mirrors.ustc.edu.cn/help/brew.git.html?highlight=brew#homebrew-linuxbrew" target="_blank" rel="noreferrer">https://mirrors.ustc.edu.cn/help/brew.git.html?highlight=brew#homebrew-linuxbrew</a><a href="https://mirror.tuna.tsinghua.edu.cn/help/homebrew/" target="_blank" rel="noreferrer">https://mirror.tuna.tsinghua.edu.cn/help/homebrew/</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("homebrew/源设置.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
