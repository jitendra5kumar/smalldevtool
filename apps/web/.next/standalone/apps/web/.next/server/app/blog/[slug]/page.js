(()=>{var e={};e.id=308,e.ids=[308],e.modules={2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},4476:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>a.a,__next_app__:()=>m,originalPathname:()=>p,pages:()=>c,routeModule:()=>u,tree:()=>d}),r(2949),r(6562),r(2102),r(7824);var o=r(3282),s=r(5736),l=r(3906),a=r.n(l),n=r(6880),i={};for(let e in n)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(i[e]=()=>n[e]);r.d(t,i);let d=["",{children:["blog",{children:["[slug]",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,2949)),"C:\\Users\\jiten\\Desktop\\jkproject\\aitool\\apps\\web\\app\\blog\\[slug]\\page.tsx"]}]},{}]},{}]},{layout:[()=>Promise.resolve().then(r.bind(r,6562)),"C:\\Users\\jiten\\Desktop\\jkproject\\aitool\\apps\\web\\app\\layout.tsx"],loading:[()=>Promise.resolve().then(r.bind(r,2102)),"C:\\Users\\jiten\\Desktop\\jkproject\\aitool\\apps\\web\\app\\loading.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,7824,23)),"next/dist/client/components/not-found-error"]}],c=["C:\\Users\\jiten\\Desktop\\jkproject\\aitool\\apps\\web\\app\\blog\\[slug]\\page.tsx"],p="/blog/[slug]/page",m={require:r,loadChunk:()=>Promise.resolve()},u=new o.AppPageRouteModule({definition:{kind:s.x.APP_PAGE,page:"/blog/[slug]/page",pathname:"/blog/[slug]",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:d}})},9471:(e,t,r)=>{Promise.resolve().then(r.bind(r,1046)),Promise.resolve().then(r.bind(r,5481)),Promise.resolve().then(r.bind(r,1625)),Promise.resolve().then(r.t.bind(r,6568,23))},1046:(e,t,r)=>{"use strict";r.d(t,{default:()=>c});var o=r(3227),s=r(9384),l=r(7139),a=r(931),n=r(3965),i=r(3677);function d({html:e}){let[t,r]=(0,i.useState)("");return o.jsx("div",{className:"prose-html",dangerouslySetInnerHTML:{__html:t}})}function c({post:e}){let[t,r]=(0,i.useState)(!1);return(0,o.jsxs)("article",{className:"mx-auto max-w-8xl space-y-8 sm:space-y-12",children:[(0,o.jsxs)("header",{className:"space-y-6 pb-8 sm:pb-12",children:[(0,o.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,o.jsxs)("span",{className:"inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary",children:[o.jsx(s.Z,{className:"h-3 w-3"}),e.category]}),(0,o.jsxs)("span",{className:"inline-flex items-center gap-1 text-xs font-medium text-slate-500",children:[o.jsx(l.Z,{className:"h-3.5 w-3.5"}),e.readTime]})]}),o.jsx("h1",{className:"text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl",children:e.title}),o.jsx("p",{className:"text-lg text-slate-600 leading-relaxed",children:e.description}),(0,o.jsxs)("div",{className:"flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:gap-6",children:[(0,o.jsxs)("div",{className:"space-y-1",children:[(0,o.jsxs)("p",{className:"text-sm font-semibold text-slate-900",children:["By ",e.author]}),o.jsx("p",{className:"text-sm text-slate-500",children:new Date(e.date).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})})]}),o.jsx("button",{onClick:()=>{let t=`https://smalldevtool.com/blog/${e.slug}`;navigator.clipboard.writeText(t),r(!0),setTimeout(()=>r(!1),2e3)},className:"inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200",title:"Copy article link",children:t?(0,o.jsxs)(o.Fragment,{children:[o.jsx(a.Z,{className:"h-4 w-4"}),"Copied!"]}):(0,o.jsxs)(o.Fragment,{children:[o.jsx(n.Z,{className:"h-4 w-4"}),"Share"]})})]})]}),o.jsx("div",{className:"relative overflow-hidden rounded-2xl bg-slate-200 shadow-lg",children:o.jsx("img",{src:e.image,alt:e.title,className:"h-auto w-full object-cover"})}),(0,o.jsxs)("div",{className:"prose prose-lg max-w-none dark:prose-invert",children:[o.jsx("style",{children:`
          .prose {
            --tw-prose-body: #475569;
            --tw-prose-headings: #1e293b;
            --tw-prose-lead: #75818a;
            --tw-prose-links: #6366f1;
            --tw-prose-bold: #1e293b;
            --tw-prose-counters: #64748b;
            --tw-prose-bullets: #cbd5e1;
            --tw-prose-hr: #e2e8f0;
            --tw-prose-quotes: #6b7280;
            --tw-prose-quote-borders: #e5e7eb;
            --tw-prose-captions: #6b7280;
            --tw-prose-code: #d41159;
            --tw-prose-pre-code: #e2e8f0;
            --tw-prose-pre-bg: #1e293b;
            --tw-prose-th-borders: #d1d5db;
            --tw-prose-td-borders: #e5e7eb;
          }

          .prose-raw {
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: inherit;
            line-height: 1.8;
            color: #475569;
          }

          .prose-raw > div {
            margin-top: 1.5em;
            margin-bottom: 1.5em;
          }

          .prose-raw > div:first-child {
            margin-top: 0;
          }

          .prose-html {
            color: #475569;
            line-height: 1.8;
          }

          .prose-html h1 {
            font-size: 2.25rem;
            font-weight: bold;
            margin-top: 2rem;
            margin-bottom: 1rem;
            color: #1e293b;
          }

          .prose-html h2 {
            font-size: 1.875rem;
            font-weight: bold;
            margin-top: 1.5rem;
            margin-bottom: 1rem;
            color: #1e293b;
          }

          .prose-html h3 {
            font-size: 1.5rem;
            font-weight: bold;
            margin-top: 1.25rem;
            margin-bottom: 0.75rem;
            color: #1e293b;
          }

          .prose-html p {
            margin-top: 1.25rem;
            margin-bottom: 1.25rem;
          }

          .prose-html strong, .prose-html b {
            font-weight: bold;
            color: #1e293b;
          }

          .prose-html em, .prose-html i {
            font-style: italic;
          }

          .prose-html ul, .prose-html ol {
            margin-top: 1.25rem;
            margin-bottom: 1.25rem;
            padding-left: 1.75rem;
          }

          .prose-html li {
            margin-top: 0.5rem;
            margin-bottom: 0.5rem;
          }

          .prose-html blockquote {
            border-left: 4px solid #e2e8f0;
            padding-left: 1rem;
            margin: 1.5rem 0;
            color: #6b7280;
            font-style: italic;
          }

          .prose-html code {
            background-color: #f1f5f9;
            color: #d41159;
            padding: 0.125rem 0.375rem;
            border-radius: 0.25rem;
            font-family: monospace;
            font-size: 0.875em;
          }

          .prose-html pre {
            background-color: #1e293b;
            color: #e2e8f0;
            padding: 1rem;
            border-radius: 0.5rem;
            overflow-x: auto;
            margin: 1.5rem 0;
          }

          .prose-html pre code {
            background-color: transparent;
            color: inherit;
            padding: 0;
          }

          .prose-html a {
            color: #6366f1;
            text-decoration: underline;
            transition: color 0.2s;
          }

          .prose-html a:hover {
            color: #4f46e5;
          }

          .prose-html img {
            max-width: 100%;
            height: auto;
            border-radius: 0.5rem;
            margin: 1.5rem 0;
          }

          .prose-html table {
            width: 100%;
            border-collapse: collapse;
            margin: 1.5rem 0;
          }

          .prose-html th, .prose-html td {
            border: 1px solid #d1d5db;
            padding: 0.75rem;
            text-align: left;
          }

          .prose-html th {
            background-color: #f3f4f6;
            font-weight: bold;
            color: #1e293b;
          }

          .prose-html hr {
            border: none;
            border-top: 1px solid #e2e8f0;
            margin: 2rem 0;
          }
        `}),o.jsx(d,{html:e.content})]}),e.keywords.length>0&&(0,o.jsxs)("div",{className:"border-t border-slate-200 pt-8 sm:pt-12",children:[o.jsx("h3",{className:"mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500",children:"\uD83D\uDCCC Related Keywords"}),o.jsx("div",{className:"flex flex-wrap gap-2",children:e.keywords.map(e=>o.jsx("span",{className:"rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200",children:e},e))})]})]})}},5481:(e,t,r)=>{"use strict";r.d(t,{default:()=>l});var o=r(3227),s=r(649);function l({relatedPosts:e,currentPost:t}){return(0,o.jsxs)("aside",{className:"space-y-6",children:[e.length>0&&(0,o.jsxs)("div",{className:"rounded-2xl border border-slate-200 bg-white p-6 shadow-md",children:[o.jsx("h3",{className:"mb-4 flex items-center gap-2 text-lg font-bold text-slate-900",children:"\uD83D\uDCD6 Related Posts"}),o.jsx("div",{className:"space-y-3",children:e.map(e=>(0,o.jsxs)(s.default,{href:`/blog/${e.slug}`,className:"group block rounded-lg border border-transparent bg-slate-50 p-3 transition hover:border-primary hover:bg-primary/5",children:[o.jsx("p",{className:"text-xs font-semibold text-slate-500",children:e.category}),o.jsx("h4",{className:"mt-1 line-clamp-2 text-sm font-semibold text-slate-900 transition group-hover:text-primary",children:e.title}),o.jsx("p",{className:"mt-2 text-xs text-slate-500",children:e.readTime})]},e.slug))})]}),(0,o.jsxs)("div",{className:"rounded-2xl border border-slate-200 bg-white p-6 shadow-md",children:[o.jsx("h3",{className:"mb-4 text-lg font-bold text-slate-900",children:"\uD83D\uDCCC Article Keywords"}),o.jsx("div",{className:"flex flex-wrap gap-2",children:t.keywords.slice(0,5).map(e=>o.jsx("span",{className:"rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary",children:e},e))})]}),(0,o.jsxs)("div",{className:"rounded-2xl border border-slate-200 bg-gradient-to-br from-primary/10 to-secondary/10 p-6 shadow-md",children:[o.jsx("h3",{className:"mb-3 font-bold text-slate-900",children:"\uD83D\uDCA1 Pro Tip"}),o.jsx("p",{className:"mb-4 text-sm text-slate-700",children:"Explore our free online tools mentioned in this article to put these tips into practice."}),o.jsx(s.default,{href:"/",className:"inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110",children:"View All Tools →"})]}),(0,o.jsxs)("div",{className:"rounded-2xl border border-slate-200 bg-white p-6 shadow-md",children:[o.jsx("h3",{className:"mb-4 text-lg font-bold text-slate-900",children:"✨ Share This"}),(0,o.jsxs)("div",{className:"space-y-2",children:[o.jsx("button",{onClick:()=>{let e=`https://smalldevtool.com/blog/${t.slug}`;window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(e)}&text=${encodeURIComponent(t.title)}`,"_blank")},className:"w-full rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200",children:"Share on Twitter"}),o.jsx("button",{onClick:()=>{let e=`https://smalldevtool.com/blog/${t.slug}`;window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(e)}`,"_blank")},className:"w-full rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200",children:"Share on LinkedIn"}),o.jsx("button",{onClick:()=>{let e=`https://smalldevtool.com/blog/${t.slug}`;window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e)}`,"_blank")},className:"w-full rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200",children:"Share on Facebook"})]})]})]})}},931:(e,t,r)=>{"use strict";r.d(t,{Z:()=>o});let o=(0,r(4630).Z)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]])},3965:(e,t,r)=>{"use strict";r.d(t,{Z:()=>o});let o=(0,r(4630).Z)("share-2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]])},2949:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>x,generateMetadata:()=>m,generateStaticParams:()=>u});var o=r(9013),s=r(9011),l=r(6787);let a=(0,r(1745).Z)("arrow-left",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);var n=r(1082),i=r(3189);let d=(0,i.createProxy)(String.raw`C:\Users\jiten\Desktop\jkproject\aitool\apps\web\components\BlogPostContent.tsx#default`),c=(0,i.createProxy)(String.raw`C:\Users\jiten\Desktop\jkproject\aitool\apps\web\components\BlogSidebar.tsx#default`);var p=r(9152);async function m({params:e}){let t=await (0,p.eB)(e.slug);return t?{title:t.seoTitle,description:t.seoDescription,keywords:t.keywords,authors:[{name:t.author}],openGraph:{title:t.title,description:t.description,type:"article",url:`https://smalldevtool.com/blog/${t.slug}`,images:[{url:t.image,width:1200,height:630,alt:t.title}],publishedTime:t.date,authors:[t.author]},twitter:{card:"summary_large_image",title:t.title,description:t.description,images:[t.image]}}:{title:"Post Not Found",description:"The blog post you're looking for doesn't exist."}}async function u(){return(await (0,p.u3)()).map(e=>({slug:e.slug}))}async function x({params:e}){let t=await (0,p.eB)(e.slug);t||(0,s.notFound)();let r=await (0,p.Dw)(e.slug,3),i=await (0,p.u3)(),m=i.findIndex(t=>t.slug===e.slug);return m>0&&i[m-1],m<i.length-1&&i[m+1],(0,o.jsxs)("main",{className:"space-y-12 pb-12 sm:space-y-16",children:[(0,o.jsxs)("div",{className:"mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",children:[(0,o.jsxs)(l.default,{href:"/blog",className:"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3 hover:text-indigo-700",children:[o.jsx(a,{className:"h-4 w-4"}),"Back to Blog"]}),(0,o.jsxs)("div",{className:"mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-[1fr_320px]",children:[o.jsx("div",{children:o.jsx(d,{post:t})}),o.jsx("aside",{className:"hidden h-fit lg:block",children:o.jsx("div",{className:"sticky top-24",children:o.jsx(c,{relatedPosts:r,currentPost:t})})})]})]}),(0,o.jsxs)("section",{className:"relative overflow-hidden border-t border-slate-200 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-4 py-16 sm:px-6 sm:py-20 lg:px-8",children:[o.jsx("div",{className:"absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl"}),o.jsx("div",{className:"absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-secondary/20 blur-3xl"}),(0,o.jsxs)("div",{className:"relative mx-auto max-w-4xl text-center",children:[o.jsx("p",{className:"text-xs font-semibold uppercase tracking-wider text-primary",children:"Next Step"}),o.jsx("h2",{className:"mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl",children:"Ready to use these tools?"}),o.jsx("p",{className:"mx-auto mt-4 max-w-2xl text-lg text-slate-600",children:"Explore our collection of free online tools mentioned in this article and start being more productive today."}),(0,o.jsxs)(l.default,{href:"/",className:"mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 sm:px-8 sm:py-4",children:["Explore All Tools",o.jsx(n.Z,{className:"h-4 w-4"})]})]})]}),o.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting",headline:t.title,description:t.description,image:t.image,datePublished:t.date,author:{"@type":"Person",name:t.author},keywords:t.keywords.join(", "),articleBody:t.content})}})]})}},9011:(e,t,r)=>{"use strict";var o=r(2349);r.o(o,"notFound")&&r.d(t,{notFound:function(){return o.notFound}})},2349:(e,t,r)=>{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{ReadonlyURLSearchParams:function(){return a},RedirectType:function(){return o.RedirectType},notFound:function(){return s.notFound},permanentRedirect:function(){return o.permanentRedirect},redirect:function(){return o.redirect}});let o=r(9520),s=r(8433);class l extends Error{constructor(){super("Method unavailable on `ReadonlyURLSearchParams`. Read more: https://nextjs.org/docs/app/api-reference/functions/use-search-params#updating-searchparams")}}class a extends URLSearchParams{append(){throw new l}delete(){throw new l}set(){throw new l}sort(){throw new l}}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},8433:(e,t)=>{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{isNotFoundError:function(){return s},notFound:function(){return o}});let r="NEXT_NOT_FOUND";function o(){let e=Error(r);throw e.digest=r,e}function s(e){return"object"==typeof e&&null!==e&&"digest"in e&&e.digest===r}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},8218:(e,t)=>{"use strict";var r;Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"RedirectStatusCode",{enumerable:!0,get:function(){return r}}),function(e){e[e.SeeOther=303]="SeeOther",e[e.TemporaryRedirect=307]="TemporaryRedirect",e[e.PermanentRedirect=308]="PermanentRedirect"}(r||(r={})),("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},9520:(e,t,r)=>{"use strict";var o;Object.defineProperty(t,"__esModule",{value:!0}),function(e,t){for(var r in t)Object.defineProperty(e,r,{enumerable:!0,get:t[r]})}(t,{RedirectType:function(){return o},getRedirectError:function(){return i},getRedirectStatusCodeFromError:function(){return x},getRedirectTypeFromError:function(){return u},getURLFromRedirectError:function(){return m},isRedirectError:function(){return p},permanentRedirect:function(){return c},redirect:function(){return d}});let s=r(4580),l=r(2934),a=r(8218),n="NEXT_REDIRECT";function i(e,t,r){void 0===r&&(r=a.RedirectStatusCode.TemporaryRedirect);let o=Error(n);o.digest=n+";"+t+";"+e+";"+r+";";let l=s.requestAsyncStorage.getStore();return l&&(o.mutableCookies=l.mutableCookies),o}function d(e,t){void 0===t&&(t="replace");let r=l.actionAsyncStorage.getStore();throw i(e,t,(null==r?void 0:r.isAction)?a.RedirectStatusCode.SeeOther:a.RedirectStatusCode.TemporaryRedirect)}function c(e,t){void 0===t&&(t="replace");let r=l.actionAsyncStorage.getStore();throw i(e,t,(null==r?void 0:r.isAction)?a.RedirectStatusCode.SeeOther:a.RedirectStatusCode.PermanentRedirect)}function p(e){if("object"!=typeof e||null===e||!("digest"in e)||"string"!=typeof e.digest)return!1;let[t,r,o,s]=e.digest.split(";",4),l=Number(s);return t===n&&("replace"===r||"push"===r)&&"string"==typeof o&&!isNaN(l)&&l in a.RedirectStatusCode}function m(e){return p(e)?e.digest.split(";",3)[2]:null}function u(e){if(!p(e))throw Error("Not a redirect error");return e.digest.split(";",2)[1]}function x(e){if(!p(e))throw Error("Not a redirect error");return Number(e.digest.split(";",4)[3])}(function(e){e.push="push",e.replace="replace"})(o||(o={})),("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)}};var t=require("../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),o=t.X(0,[522,877,995,284],()=>r(4476));module.exports=o})();