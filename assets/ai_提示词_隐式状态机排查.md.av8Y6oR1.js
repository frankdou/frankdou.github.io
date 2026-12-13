import{_ as s,o as n,c as p,a2 as e}from"./chunks/framework.BjkiRu3Q.js";const h=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ai/提示词/隐式状态机排查.md","filePath":"ai/提示词/隐式状态机排查.md","lastUpdated":1797165078000}'),l={name:"ai/提示词/隐式状态机排查.md"};function t(i,a,c,o,r,_){return n(),p("div",null,[...a[0]||(a[0]=[e(`<h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>让 AI 把隐藏的状态关系挖出来，往往能发现很多潜在 Bug。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>找出应用中所有隐式状态机。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>识别那些行为取决于事件序列、状态转换或隐藏条件的组件。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>请记录：</span></span>
<span class="line"><span>1. 所有可能的状态。</span></span>
<span class="line"><span>2. 触发状态转换的事件。</span></span>
<span class="line"><span>3. 非法或不可达的状态。</span></span>
<span class="line"><span>4. 竞态条件和不一致的状态转换。</span></span>
<span class="line"><span>5. 哪些地方改成显式状态机会让代码更简单。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>暂时不要修改任何东西。先给出一份全面的报告。</span></span></code></pre></div>`,3)])])}const u=s(l,[["render",t]]);export{h as __pageData,u as default};
