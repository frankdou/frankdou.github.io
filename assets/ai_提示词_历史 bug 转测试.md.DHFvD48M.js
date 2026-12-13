import{_ as s,o as n,c as p,a2 as e}from"./chunks/framework.BjkiRu3Q.js";const d=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ai/提示词/历史 bug 转测试.md","filePath":"ai/提示词/历史 bug 转测试.md","lastUpdated":1797165078000}'),t={name:"ai/提示词/历史 bug 转测试.md"};function i(l,a,c,o,r,_){return n(),p("div",null,[...a[0]||(a[0]=[e(`<h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>把 git 历史当成一份没被利用的 bug 档案：逐个找出修过的 bug，分析根因和错误类型，补上回归测试，再用属性测试覆盖&quot;同一类错误&quot;。 目标是不只防止同一个 bug 复发，还能拦住相似的 bug。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>审查完整的 git 历史，找出以前修复过的每一个 bug。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>对每个 bug：</span></span>
<span class="line"><span>1. 弄清它最初的根本原因。</span></span>
<span class="line"><span>2. 识别它属于哪一类错误。</span></span>
<span class="line"><span>3. 判断为什么现有测试没能发现它。</span></span>
<span class="line"><span>4. 编写一个回归测试。</span></span>
<span class="line"><span>5. 在合适的情况下，编写基于属性的测试，以防止这一整类 bug。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>目标不只是防止同一个 bug 再次出现，而是防止类似的 bug。</span></span></code></pre></div>`,3)])])}const g=s(t,[["render",i]]);export{d as __pageData,g as default};
