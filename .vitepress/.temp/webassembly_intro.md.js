import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"webassembly/intro.md","filePath":"webassembly/intro.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "webassembly/intro.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="特性" tabindex="-1">特性 <a class="header-anchor" href="#特性" aria-label="Permalink to &quot;特性&quot;">​</a></h4><ul><li>可移植</li><li>体积小</li><li>加载快</li><li>二进制格式，浏览器可以解析并运行这种格式，并拥有比 JavaScript 更高的性能和解析速度</li><li>可以通过编写 C / C++ 代码，通过专门的编译器生成 .wasm 格式的文件，直接运行在浏览器中</li></ul><h5 id="步骤" tabindex="-1">步骤 <a class="header-anchor" href="#步骤" aria-label="Permalink to &quot;步骤&quot;">​</a></h5><ol><li>通过 LLVM ，将 C/C++ 源代码编译为LLVM字节码（一种跨语言的底层虚拟机字节码，理论上所有强类型编程语言均可以生成这种字节码）</li><li>通过Emscripten中的后端编译器，将LLVM字节码生成asm.js格式的文件（一种特殊的js代码，一些js引擎会将这种格式以比通常的js代码更快的速度运行）</li><li>Emscripten通过一个名为Binaryen的编译器将asm.js生成为.wasm的WebAssembly文件 <ul><li>由于 WebAssembly 是二进制格式，相比 JavaScript 而言，其代码体积同比小很多</li><li>并且由于已经是面向机器码的格式，也无需在运行前对源代码耗费时间进行 JIT 编译操作</li></ul></li></ol><h5 id="应用场景" tabindex="-1">应用场景 <a class="header-anchor" href="#应用场景" aria-label="Permalink to &quot;应用场景&quot;">​</a></h5><ul><li>如果存在大量计算，可以将其替换为WebAssembly以提高性能</li><li><a href="https://github.com/mcuking/Awesome-WebAssembly-Applications" target="_blank" rel="noreferrer">https://github.com/mcuking/Awesome-WebAssembly-Applications</a></li></ul><h5 id="案例" tabindex="-1">案例 <a class="header-anchor" href="#案例" aria-label="Permalink to &quot;案例&quot;">​</a></h5><p><a href="https://madewithwebassembly.com/" target="_blank" rel="noreferrer">https://madewithwebassembly.com/</a></p><p>ref：</p><p><a href="https://zhuanlan.zhihu.com/p/30513129" target="_blank" rel="noreferrer">https://zhuanlan.zhihu.com/p/30513129</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("webassembly/intro.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const intro = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  intro as default
};
