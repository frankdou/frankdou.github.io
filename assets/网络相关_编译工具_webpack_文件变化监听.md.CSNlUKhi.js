import{_ as s,o as n,c as e,a2 as p}from"./chunks/framework.BjkiRu3Q.js";const u=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"网络相关/编译工具/webpack/文件变化监听.md","filePath":"网络相关/编译工具/webpack/文件变化监听.md","lastUpdated":1796094005000}'),t={name:"网络相关/编译工具/webpack/文件变化监听.md"};function l(o,a,i,d,c,r){return n(),e("div",null,[...a[0]||(a[0]=[p(`<h5 id="node-modules文件变化监听" tabindex="-1">node_modules文件变化监听 <a class="header-anchor" href="#node-modules文件变化监听" aria-label="Permalink to &quot;node_modules文件变化监听&quot;">​</a></h5><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>watchOptions: {</span></span>
<span class="line"><span>	ignored: [</span></span>
<span class="line"><span>		&#39;node_modules&#39;,</span></span>
<span class="line"><span>		&#39;!node_modules/模块名/**&#39;,</span></span>
<span class="line"><span>	],</span></span>
<span class="line"><span>}</span></span></code></pre></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>devServer: {</span></span>
<span class="line"><span>	watchFiles: [&#39;node_modules/模块名/**/*&#39;],</span></span>
<span class="line"><span>}</span></span></code></pre></div>`,3)])])}const h=s(t,[["render",l]]);export{u as __pageData,h as default};
