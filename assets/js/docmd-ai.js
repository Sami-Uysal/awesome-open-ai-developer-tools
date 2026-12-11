var DocmdAIAssistant=(()=>{(function(){if(typeof document>"u"||typeof window>"u")return;let u=document.currentScript,m="";u&&u.src&&(m=u.src.replace(/docmd-ai\.js(\?.*)?$/,"docmd-ai-core.js$1"));let d=null;function w(e){return String(e||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function _(){if(m)return m;let e=document.querySelectorAll('script[src*="docmd-ai.js"]'),n=e[e.length-1];return n&&n.src?n.src.replace(/docmd-ai\.js(\?.*)?$/,"docmd-ai-core.js$1"):`${window.DOCMD_ROOT||"./"}assets/js/docmd-ai-core.js`}function s(e){if(window.__docmd_ai_instance)return p(window.__docmd_ai_instance,e),Promise.resolve(window.__docmd_ai_instance);if(d)return d.then(t=>(p(t,e),t));let n=document.getElementById("docmd-ai-bar-input"),c=n?n.value:"",f=document.activeElement===n;return d=new Promise((t,a)=>{let i=document.createElement("script");i.src=_(),i.defer=!0,i.onload=()=>{let r=window.__docmd_ai_instance,o=document.getElementById("docmd-ai-bar-input");if(o&&c&&!e?.query&&(o.value=c),(f||e?.focusBar)&&!e?.openDrawer&&o){o.focus();let l=o.value.length;try{o.setSelectionRange(l,l)}catch{}}p(r,e),t(r)},i.onerror=r=>{d=null,a(r)},document.body.appendChild(i)}),d}function p(e,n){!e||!n||(n.query?e.openWithQuery?.(n.query):n.openDrawer&&e.openDrawerPublic?.())}function y(){if(document.getElementById("docmd-ai-plugin-root"))return;let e=window.__docmd_ai_config||window.__DOCMD_AI_CONFIG__;if(!e||e.enabled===!1||e.assistant===!1||e.chat===!1)return;let n=window.__DOCMD_AI_I18N__||{},c=e.position||"bottom-center",f=w(e.placeholder||n["ai.inputPlaceholder"]||"Ask AI Assistant..."),t=document.createElement("div");t.id="docmd-ai-plugin-root",t.className=`pos-${c}`,t.setAttribute("data-lazy-shell","true"),t.innerHTML=`
      <div class="docmd-ai-bar-wrap" id="docmd-ai-bar-wrap">
        <form class="docmd-ai-prompt-bar" id="docmd-ai-bar-form">
          <span class="docmd-ai-sparkle-icon">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          </span>
          <input type="text" class="docmd-ai-bar-input" id="docmd-ai-bar-input" placeholder="${f}" autocomplete="off" />
          <span class="docmd-ai-shortcut-badge">\u2318I</span>
          <button type="submit" class="docmd-ai-submit-btn" title="Send (Enter)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 10 4 15 9 20"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>
          </button>
        </form>
      </div>
    `,document.body.appendChild(t),t.addEventListener("pointerenter",()=>{s()},{once:!0});let a=t.querySelector("#docmd-ai-bar-input");a?.addEventListener("focus",()=>{s({focusBar:!0})},{once:!0}),t.querySelector("#docmd-ai-bar-form")?.addEventListener("submit",o=>{o.preventDefault();let l=a?.value.trim()||"";if(!l){s({openDrawer:!0});return}a&&(a.value=""),s({openDrawer:!0,query:l})});let r=o=>{if(window.__docmd_ai_instance){document.removeEventListener("keydown",r);return}(o.metaKey||o.ctrlKey)&&o.key.toLowerCase()==="i"&&(o.preventDefault(),document.removeEventListener("keydown",r),s({openDrawer:!0}))};document.addEventListener("keydown",r)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",y,{once:!0}):y()})();})();
/**
 * --------------------------------------------------------------------
 * docmd : the zero-config documentation engine.
 *
 * @package     @docmd/plugin-ai (lightweight lazy shell)
 * @license     MIT
 * --------------------------------------------------------------------
 *
 * Tiny (~1.5 KB) initial loader that renders the floating bottom prompt bar
 * immediately (zero layout shift) and dynamically loads the full 82 KB
 * `docmd-ai-core.js` engine only on first user intent (hover, focus, submit,
 * or Cmd/Ctrl+I shortcut).
 */
