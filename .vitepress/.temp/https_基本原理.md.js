import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"https/基本原理.md","filePath":"https/基本原理.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "https/基本原理.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>HTTPS还是通过HTTP来传输信息，但是通过TLS协议进行了加密</p><h4 id="要点" tabindex="-1">要点 <a class="header-anchor" href="#要点" aria-label="Permalink to &quot;要点&quot;">​</a></h4><p>加密通信 使用 SSL/TLS 协议建立安全通信通道,对 HTTP 通信内容加密,避免网络抓包监听。具体来说,客户端和服务器会首先协商出一个对称加密算法和密钥,然后使用该密钥对通信内容进行加密。</p><p>身份认证 使用数字证书验证服务器的身份,避免用户通信内容被中间人篡改或监听。数字证书由证书颁发机构签名发放,包含网站域名、公钥等信息。客户端可以验证证书的有效性和域名信息,确认用户访问的服务器身份是正确的。</p><h4 id="具体工作流程" tabindex="-1">具体工作流程 <a class="header-anchor" href="#具体工作流程" aria-label="Permalink to &quot;具体工作流程&quot;">​</a></h4><h5 id="客服端发请求" tabindex="-1">客服端发请求 <a class="header-anchor" href="#客服端发请求" aria-label="Permalink to &quot;客服端发请求&quot;">​</a></h5><p>携带基础信息</p><ul><li>支持的协议版本</li><li>支持的加密方法</li><li>支持的压缩方法</li><li>客户端生成的随机值</li></ul><h5 id="服务器响应" tabindex="-1">服务器响应 <a class="header-anchor" href="#服务器响应" aria-label="Permalink to &quot;服务器响应&quot;">​</a></h5><ul><li>确认协议版本</li><li>确认加密方法</li><li>发送证书</li><li>收到客户端的随机值，也产生一个随机值，发送至客户端</li></ul><h5 id="客户端回应" tabindex="-1">客户端回应 <a class="header-anchor" href="#客户端回应" aria-label="Permalink to &quot;客户端回应&quot;">​</a></h5><ul><li>CA（浏览器、系统内置）验证证书是否有效 <ul><li>对比摘要是否一致（域名等）</li><li>是否过期等</li></ul></li><li>证书验证通过 <ul><li>获得该服务的公钥</li><li>客户端生成一个随机的对称加密密钥,使用服务器公钥加密后发送给服务器</li></ul></li></ul><h5 id="服务器的最后回应" tabindex="-1">服务器的最后回应 <a class="header-anchor" href="#服务器的最后回应" aria-label="Permalink to &quot;服务器的最后回应&quot;">​</a></h5><ul><li>服务器使用私钥解密,获取到对称加密密钥</li><li>各自生成会话所用的会话密钥（通过三个随机数生成）</li><li>编码改变通知 <ul><li>后续使用商定好的对称加密方式、会话密钥进行通信</li></ul></li></ul><h4 id="tips" tabindex="-1">tips： <a class="header-anchor" href="#tips" aria-label="Permalink to &quot;tips：&quot;">​</a></h4><h4 id="ca认证机构" tabindex="-1">CA认证机构 <a class="header-anchor" href="#ca认证机构" aria-label="Permalink to &quot;CA认证机构&quot;">​</a></h4><p>浏览器、系统内置根证书，对网站证书进行验证</p><h5 id="握手阶段" tabindex="-1">握手阶段 <a class="header-anchor" href="#握手阶段" aria-label="Permalink to &quot;握手阶段&quot;">​</a></h5><p>两端使用<strong>非对称加密</strong>的方式来通信，但是因为非对称加密损耗的性能比对称加密大</p><h5 id="正式传输数据" tabindex="-1">正式传输数据 <a class="header-anchor" href="#正式传输数据" aria-label="Permalink to &quot;正式传输数据&quot;">​</a></h5><p>两端使用<strong>对称加密</strong>的方式通信</p><h5 id="为什么一定要用三个随机数-来生成密钥" tabindex="-1">为什么一定要用三个随机数，来生成密钥 <a class="header-anchor" href="#为什么一定要用三个随机数-来生成密钥" aria-label="Permalink to &quot;为什么一定要用三个随机数，来生成密钥&quot;">​</a></h5><p>由于SSL协议中证书是静态的，因此十分有必要引入一种随机因素来保证协商出来的密钥的随机性</p><h5 id="申请证书" tabindex="-1">申请证书 <a class="header-anchor" href="#申请证书" aria-label="Permalink to &quot;申请证书&quot;">​</a></h5><ul><li>生成服务器公钥、私钥</li><li>生成CSR文件（基本信息 + 公钥）</li><li>提交CSR文件至CA（根证书颁发机构），签发证书</li></ul><h5 id="金融类" tabindex="-1">金融类 <a class="header-anchor" href="#金融类" aria-label="Permalink to &quot;金融类&quot;">​</a></h5><p>使用U盾等客户端证书</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("https/基本原理.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
