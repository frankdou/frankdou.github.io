import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"状态码.md","filePath":"状态码.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "状态码.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>信息响应 100 - 199</p><p>成功响应 200 - 299</p><p>重定向 300 - 399</p><p>客户端错误 400 - 499</p><p>服务器错误 500 - 599</p><ul><li>101 切换协议</li><li>200 成功</li><li>201 created （put、post请求的相应）</li><li>204 no content <ul><li>空的内容替换上次缓存的内容</li></ul></li><li>206 Partial Content（断点续传）</li><li>301 被请求的资源已永久移动到新位置</li><li>302 请求的资源临时从不同的 URI 响应</li><li>304 Not Modified <ul><li>不返回body表示浏览器可以继续使用本地缓存文件</li><li>304的响应头也可以同时更新缓存文档的过期时间</li></ul></li><li>400 Bad Request <ul><li>语义有误，当前请求无法被服务器理解</li><li>请求参数有误</li></ul></li><li>401 Unauthorized 当前请求需要用户验证</li><li>403 Forbidden 服务器已经理解请求，但是拒绝执行它</li><li>404 Not Found 请求失败，请求所希望得到的资源未被在服务器上发现</li><li>405 Method Not Allowed</li><li>408 Request Timeout</li><li>413 Payload Too Large 请求提交的实体数据大小超过了服务器愿意或者能够处理的范围</li><li>500 Internal Server Error</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("状态码.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
