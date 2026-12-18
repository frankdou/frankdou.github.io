import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"webrtc/WebRTC多方通信.md","filePath":"webrtc/WebRTC多方通信.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "webrtc/WebRTC多方通信.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li>Mesh <ul><li>多终端之间两两进行连接，形成一个网状结构</li><li>不需要服务器中转数据，充分利用了客户端的带宽资源，但对各终端的带宽要求比较高</li></ul></li><li>MCU <ul><li>该方案由一个服务器和多个终端组成一个星形结构</li><li>各终端将自己要共享的音视频流发送给服务器，服务器端会将在同一个房间中的所有终端的音视频流进行混合，最终生成一个混合后的音视频流再发给各个终端</li><li>这种方案服务器的压力会非常大</li></ul></li><li>SFU <ul><li>该方案也是由一个服务器和多个终端组成</li><li>但与 MCU 不同的是，收到某个终端共享的音视频流后，就直接将该音视频流转发给房间内的其他终端，实际上就是一个音视频路由转发器</li><li>主流模式，配合Simulcast模式，不同终端发送不同分辨率的内容</li></ul></li></ul><p><a href="https://zhuanlan.zhihu.com/p/466172240" target="_blank" rel="noreferrer">https://zhuanlan.zhihu.com/p/466172240</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("webrtc/WebRTC多方通信.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const WebRTC____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  WebRTC____ as default
};
