import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"工具/下载.md","filePath":"工具/下载.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "工具/下载.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>youtube下载</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>brew install yt-dlp ffmpeg</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//验证</span></span>
<span class="line"><span>yt-dlp --version</span></span>
<span class="line"><span>ffmpeg -version</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// mp4文件下载</span></span>
<span class="line"><span>yt-dlp -f &quot;bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]&quot; &quot;https://youtube链接&quot;</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("工具/下载.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
