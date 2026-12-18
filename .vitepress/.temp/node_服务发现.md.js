import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"node/服务发现.md","filePath":"node/服务发现.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "node/服务发现.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="三种方案" tabindex="-1">三种方案 <a class="header-anchor" href="#三种方案" aria-label="Permalink to &quot;三种方案&quot;">​</a></h5><ul><li><p>DNS（弱）</p></li><li><p>强一致性的kv存储（服务注册中心）</p><ul><li>Zookeeper</li><li>etcd</li><li>Consul</li><li>Registrator</li></ul></li><li><p>专门的服务发现</p><ul><li><p>nacos</p><ul><li>阿里、云原生</li><li><a href="https://github.com/alibaba/nacos" target="_blank" rel="noreferrer">https://github.com/alibaba/nacos</a></li></ul></li><li><p>eureka</p><ul><li>Netflix、aws</li><li><a href="https://github.com/Netflix/eureka" target="_blank" rel="noreferrer">https://github.com/Netflix/eureka</a></li></ul></li></ul></li></ul><h5 id="服务注册" tabindex="-1">服务注册 <a class="header-anchor" href="#服务注册" aria-label="Permalink to &quot;服务注册&quot;">​</a></h5><ul><li>自己注册 <ul><li>程序sdk</li><li>配置</li></ul></li><li>代理注册 <ul><li>Agent</li><li>Sidecar</li></ul></li></ul><h5 id="bff" tabindex="-1">BFF <a class="header-anchor" href="#bff" aria-label="Permalink to &quot;BFF&quot;">​</a></h5><ul><li>lb负载均衡（nginx） <ul><li>BFF（node） <ul><li>服务网关（Gateway） <ul><li>后端服务</li></ul></li></ul></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node/服务发现.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
