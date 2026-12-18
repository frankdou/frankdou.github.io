import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"代码片段/集成部署.md","filePath":"代码片段/集成部署.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "代码片段/集成部署.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="项目集成发布-可以包含以下几个部分" tabindex="-1">项目集成发布，可以包含以下几个部分 <a class="header-anchor" href="#项目集成发布-可以包含以下几个部分" aria-label="Permalink to &quot;项目集成发布，可以包含以下几个部分&quot;">​</a></h5><h5 id="分支管理" tabindex="-1">分支管理 <a class="header-anchor" href="#分支管理" aria-label="Permalink to &quot;分支管理&quot;">​</a></h5><ul><li>master、dev</li><li>tag</li><li>merge request</li></ul><h5 id="各仓库配置-运行前提" tabindex="-1">各仓库配置：运行前提 <a class="header-anchor" href="#各仓库配置-运行前提" aria-label="Permalink to &quot;各仓库配置：运行前提&quot;">​</a></h5><ul><li>环境变量、依赖配置、etc</li></ul><h5 id="集成网关" tabindex="-1">集成网关 <a class="header-anchor" href="#集成网关" aria-label="Permalink to &quot;集成网关&quot;">​</a></h5><ul><li>api统一管理</li><li>第三方api代理</li><li>缺失api，mock</li><li>docs</li><li>api的快速替换、试错</li></ul><h5 id="issue-track" tabindex="-1">issue track <a class="header-anchor" href="#issue-track" aria-label="Permalink to &quot;issue track&quot;">​</a></h5><ul><li>目前版本中issue的跟踪（快速了解context）</li></ul><h5 id="变更记录" tabindex="-1">变更记录 <a class="header-anchor" href="#变更记录" aria-label="Permalink to &quot;变更记录&quot;">​</a></h5><ul><li>changelog</li></ul><h5 id="代码检查、测试集成" tabindex="-1">代码检查、测试集成 <a class="header-anchor" href="#代码检查、测试集成" aria-label="Permalink to &quot;代码检查、测试集成&quot;">​</a></h5><h5 id="运维准入" tabindex="-1">运维准入 <a class="header-anchor" href="#运维准入" aria-label="Permalink to &quot;运维准入&quot;">​</a></h5><h6 id="一键检查" tabindex="-1">一键检查 <a class="header-anchor" href="#一键检查" aria-label="Permalink to &quot;一键检查&quot;">​</a></h6><ul><li>api可用</li><li>返回数据类型符合预期</li></ul><h6 id="一键版本控制" tabindex="-1">一键版本控制 <a class="header-anchor" href="#一键版本控制" aria-label="Permalink to &quot;一键版本控制&quot;">​</a></h6><ul><li>不同仓库的tag，commit</li><li>不同仓库编译代码的集合镜像</li></ul><h6 id="一键部署" tabindex="-1">一键部署 <a class="header-anchor" href="#一键部署" aria-label="Permalink to &quot;一键部署&quot;">​</a></h6><ul><li>部署状态检查</li><li>运行状态检查</li></ul><p>refs:</p><ul><li><a href="https://docs.gitlab.com/ee/ci/multi_project_pipelines.html" target="_blank" rel="noreferrer">https://docs.gitlab.com/ee/ci/multi_project_pipelines.html</a></li><li><a href="http://www.mattruma.com/multiple-project-deployment-with-azure-devops/" target="_blank" rel="noreferrer">http://www.mattruma.com/multiple-project-deployment-with-azure-devops/</a></li><li><a href="https://hackernoon.com/continuous-integration-in-projects-using-monorepo-9b828d7a8dfa" target="_blank" rel="noreferrer">https://hackernoon.com/continuous-integration-in-projects-using-monorepo-9b828d7a8dfa</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("代码片段/集成部署.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
