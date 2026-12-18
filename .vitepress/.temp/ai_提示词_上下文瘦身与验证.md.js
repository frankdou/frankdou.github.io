import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ai/提示词/上下文瘦身与验证.md","filePath":"ai/提示词/上下文瘦身与验证.md","lastUpdated":1796559474000}');
const _sfc_main = { name: "ai/提示词/上下文瘦身与验证.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>审计仓库里所有写给 agent 的文字（AGENTS.md、skills、规则文件、架构文档），能转成代码检查的就转成代码并删掉文字，剩下的用盲测对照实验验证，没效果的一律删除。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>审计本仓库中所有面向 agent 的非结构化文字（AGENTS.md、skills、cursor rules、架构/规格类 markdown 文档），尽可能用可执行的代码、类型、lint 和测试来替换它们。然后用实验证明：哪些文字真正值得占用上下文窗口。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1. 盘点：列出每一个文档、规则和 skill 文件及其字节数，并把其中每条主张归入以下类别：</span></span>
<span class="line"><span>   - 复述代码或类型（删除）</span></span>
<span class="line"><span>   - 可机械强制（转成 lint、编译器检查、类型化 API 或测试，然后删除对应文字）</span></span>
<span class="line"><span>   - 不可化简的判断（候选保留，且仅在足够简洁时保留）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2. 精简与强制：先把可强制的规则移入 CI、lint 和测试，再删除已失效的文字，并把根目录指令缩减到只剩自动检查无法覆盖的内容。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3. 在保留任何剩余指令或 skill 之前，先做盲测消融评测：</span></span>
<span class="line"><span>   - 从本仓库挑 1 到 2 个有代表性的真实任务，配有客观评分标准和压力测试。</span></span>
<span class="line"><span>   - 在运行之前预先注册剪枝规则（例如：除非较大文本集的中位数比较小文本集高出至少 2 分，否则删除较大的文本集）。</span></span>
<span class="line"><span>   - 每个条件在干净的提交上运行 3 次全新、相互隔离的重复实验，各提交之间只有被测文字不同：</span></span>
<span class="line"><span>     - A：完整的现有指令和 skills</span></span>
<span class="line"><span>     - B：仅领域相关指令</span></span>
<span class="line"><span>     - C：仅最精简的根指令（0 个 skill，无额外文档）</span></span>
<span class="line"><span>   - 审计运行记录是否泄露：核实哪些文件被实际打开过，哪些只是放在系统提示里。</span></span>
<span class="line"><span>   - 只用盲化后的 diff 和构建产物打分（去掉分支名、SHA 和备注），由独立的评审模型加自动探针测试完成。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4. 汇报成绩单：哪些文档和 skills 从未被打开、额外文字在哪里造成了损害或帮助。删除所有未通过预先注册剪枝规则的内容。把反复出现的失败模式变成测试或 lint，而不是新的文字说明。</span></span></code></pre></div><p><a href="https://x.com/poteto/status/2128595523787431957?a=lCZ7lgkD2eYkuBz7Tx0&amp;s=20" target="_blank" rel="noreferrer">https://x.com/poteto/status/2128595523787431957?a=lCZ7lgkD2eYkuBz7Tx0&amp;s=20</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("ai/提示词/上下文瘦身与验证.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ________ as default
};
