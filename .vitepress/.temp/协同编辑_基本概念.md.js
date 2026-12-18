import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"协同编辑/基本概念.md","filePath":"协同编辑/基本概念.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "协同编辑/基本概念.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h3 id="ot" tabindex="-1">OT <a class="header-anchor" href="#ot" aria-label="Permalink to &quot;OT&quot;">​</a></h3><p>Operational transformation，操作数据的转换</p><p>每个客户端的编辑行为会被编码为操作对象,操作对象会被传输给其他客户端重放。只有严格按照操作产生的顺序来重放操作,最终文档状态才会一致。</p><h3 id="crdt" tabindex="-1">CRDT <a class="header-anchor" href="#crdt" aria-label="Permalink to &quot;CRDT&quot;">​</a></h3><p>Conflict-free replicated data type，无冲突可复制数据类型</p><p><strong>基于状态的,操作顺序不敏感</strong> 每个客户端维护自己的状态,对文档的每次编辑都会直接修改本地状态。然后通过状态同步算法,不同客户端上的状态最终会融合到同一状态</p><p><strong>去中心化</strong> 不需要引入中心节点来唯一确定操作的合并时间顺序。这不仅减少了对单点服务器的依赖，还可以实现本地优先的应用架构</p><p><strong>性能</strong> 经过近年来的发展，CRDT已经实现了超越传统 OT 实现的吞吐量，内存占用已降低到可以接受的水平。 此外由于 CRDT 的去中心化特性，它可以容忍更高的延迟，并且可以在更长的离线时间后解决冲突。相比之下，相同条件下的 OT 计算对于服务器来说可能是不堪重负的。</p><p>例如,两个客户端分别对“abc”进行编辑: 客户端1:a -&gt; A,得到状态“Abc”<br> 客户端2:b -&gt; B,得到状态“aBc” 通过状态同步,最终两个客户端状态都会是“ABC”。</p><h3 id="yjs" tabindex="-1">YJS <a class="header-anchor" href="#yjs" aria-label="Permalink to &quot;YJS&quot;">​</a></h3><p>YJS通过组合使用 OT 算法和 CRDT 类型，通过共享和同步操作日志，实现协同编辑功能</p><ul><li>使用 OT(操作变换)算法来编码每个操作,以使操作可以被并行应用</li><li>使用 CRDT(冲突自由复制类型)来解决并发操作的冲突</li><li>对文本进行差分算法的压缩,以减小同步文本的大小</li><li>使用 WebSocket 实时同步操作日志</li><li>根据操作日志重放所有的操作,实现文档的同步</li></ul><p>refs:</p><ul><li><a href="https://blog.kevinjahns.de/are-crdts-suitable-for-shared-editing/" target="_blank" rel="noreferrer">https://blog.kevinjahns.de/are-crdts-suitable-for-shared-editing/</a></li><li><a href="https://medium.com/@affineworkos/why-affine-chose-crdt-over-ot-to-build-a-collaborative-editor-14b05689584c" target="_blank" rel="noreferrer">https://medium.com/@affineworkos/why-affine-chose-crdt-over-ot-to-build-a-collaborative-editor-14b05689584c</a></li><li><a href="https://github.com/pubuzhixing8/awesome-collaboration/blob/master/crdt/yjs/are-crdts-suitable-for-shared-editing.md" target="_blank" rel="noreferrer">https://github.com/pubuzhixing8/awesome-collaboration/blob/master/crdt/yjs/are-crdts-suitable-for-shared-editing.md</a></li><li><a href="https://github.com/yjs/yjs" target="_blank" rel="noreferrer">https://github.com/yjs/yjs</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("协同编辑/基本概念.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
