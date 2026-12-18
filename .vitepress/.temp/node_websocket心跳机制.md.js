import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"node/websocket心跳机制.md","filePath":"node/websocket心跳机制.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "node/websocket心跳机制.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="心跳机制-heartbeat" tabindex="-1">心跳机制（Heartbeat） <a class="header-anchor" href="#心跳机制-heartbeat" aria-label="Permalink to &quot;心跳机制（Heartbeat）&quot;">​</a></h4><p>在 WebSocket 连接中扮演着至关重要的角色，主要目的是<strong>维持连接的活跃性并检测连接是否断开</strong>。</p><h5 id="存在原因" tabindex="-1">存在原因 <a class="header-anchor" href="#存在原因" aria-label="Permalink to &quot;存在原因&quot;">​</a></h5><p>许多网络设备（如路由器、防火墙）为了节省资源，会主动关闭长时间没有数据传输的连接。即使 WebSocket 连接没有数据传输，底层的 TCP 连接也可能因为这些设备策略而被断开。心跳机制通过定期发送少量数据来模拟活跃，防止连接被意外关闭</p><h5 id="实现方式" tabindex="-1">实现方式 <a class="header-anchor" href="#实现方式" aria-label="Permalink to &quot;实现方式&quot;">​</a></h5><ul><li>定时发送 Ping： 一方（通常是服务器）会定时发送 Ping 帧给另一方。</li><li>超时检测 Pong： 发送 Ping 后，会启动一个定时器，如果在指定时间内没有收到 Pong 帧，则认为连接已断开。</li><li>空闲检测： 如果在一定时间内没有数据传输（包括应用数据和心跳帧），则触发心跳机制</li></ul><p>ps：通常客户端（浏览器）会自动响应ping</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node/websocket心跳机制.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const websocket____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  websocket____ as default
};
