var bm=Object.defineProperty;var wm=(n,t,e)=>t in n?bm(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var ft=(n,t,e)=>wm(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Em="modulepreload",Tm=function(n){return"/electronic-anniversary-celeration/birthday-2026/"+n},Jh={},od=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=o(e.map(c=>{if(c=Tm(c),c in Jh)return;Jh[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Em,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((d,g)=>{f.addEventListener("load",d),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Am="/electronic-anniversary-celeration/birthday-2026/assets/bag-Btj_tbKE.jpg",Pe={bagImage:Am,bagRemoveBackground:!0,clawPhysics:!0,intro:{est:"EST. 1995",title:"ANGIE",age:"31"},script:{win:"抓到了！！！🎉",winOverlay:{kicker:"CONGRATULATIONS",title:"抓到了",sub:"來拆禮物吧"},untieHint:"輕點，拉開緞帶",openHint:"輕點，打開禮盒",peekHint:"輕點包包，看看裡面",closeCard:"再看一次包包"},card:{to:"親愛的寶寶",body:[`希望你過去這一年都過的十分開心，今年也會超級開心 XD
就算有任何不高興的事情，我也都會在你身邊陪著你
我會當你一輩子最好的朋友及家人`,`雖然現在有 AI，但是當設計創意總監還是花了我不少時間 ˊ__>ˋ
希望這個奇怪的小遊戲可以讓你滿意
不過你跟我說你想去現場看看的時候我是有點尷尬
因為頭已經洗下去了🥴`,"生日快樂~"],from:"永遠愛你的大貓 ❤️"}};/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ih(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const ye={},gs=[],Qn=()=>{},ad=()=>!1,Na=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Fa=n=>n.startsWith("onUpdate:"),Le=Object.assign,sh=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},Cm=Object.prototype.hasOwnProperty,ne=(n,t)=>Cm.call(n,t),Ht=Array.isArray,ki=n=>vr(n)==="[object Map]",Ma=n=>vr(n)==="[object Set]",Qh=n=>vr(n)==="[object Date]",Gt=n=>typeof n=="function",Ae=n=>typeof n=="string",ei=n=>typeof n=="symbol",ue=n=>n!==null&&typeof n=="object",ld=n=>(ue(n)||Gt(n))&&Gt(n.then)&&Gt(n.catch),cd=Object.prototype.toString,vr=n=>cd.call(n),Rm=n=>vr(n).slice(8,-1),hd=n=>vr(n)==="[object Object]",rh=n=>Ae(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Vr=ih(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Pm=1e4,Oa=n=>{let t=Object.create(null),e=0;return(i=>{const s=t[i];return s!==void 0?s:(++e>Pm&&(t=Object.create(null),e=1),t[i]=n(i))})},Lm=/-\w/g,Bn=Oa(n=>n.replace(Lm,t=>t.slice(1).toUpperCase())),Im=/\B([A-Z])/g,Rs=Oa(n=>n.replace(Im,"-$1").toLowerCase()),ud=Oa(n=>n.charAt(0).toUpperCase()+n.slice(1)),sl=Oa(n=>n?`on${ud(n)}`:""),$n=(n,t)=>!Object.is(n,t),rl=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},fd=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},Dm=n=>{const t=parseFloat(n);return isNaN(t)?n:t},Um=n=>{const t=Ae(n)?Number(n):NaN;return isNaN(t)?n:t};let tu;const za=()=>tu||(tu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function yo(n){if(Ht(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=Ae(i)?zm(i):yo(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(Ae(n)||ue(n))return n}const Nm=/;(?![^(]*\))/g,Fm=/:([^]+)/,Om=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function zm(n){const t={};return n.replace(Om,e=>e.startsWith("/*")?"":e).split(Nm).forEach(e=>{if(e){const i=e.split(Fm);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function Vi(n){let t="";if(Ae(n))t=n;else if(Ht(n))for(let e=0;e<n.length;e++){const i=Vi(n[e]);i&&(t+=i+" ")}else if(ue(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const Bm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Hm=ih(Bm);function dd(n){return!!n||n===""}function km(n,t,e){if(n.length!==t.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Ba(n[s],t[s],e);return i}function eu(n,t,e){if(n.size!==t.size)return!1;const i=Array.from(t),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&Ba(r,i[a],e)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function Vm(n,t,e){let i=ki(n),s=ki(t);if(i||s||(i=Ma(n),s=Ma(t),i||s))return i&&s?eu(n,t,e):!1;const r=Object.keys(n).length,o=Object.keys(t).length;if(r!==o)return!1;for(const a in n){const l=ne(n,a),c=ne(t,a);if(l&&!c||!l&&c||!Ba(n[a],t[a],e))return!1}return iu(n)===iu(t)}function nu(n,t,e,i){e||(e=[new Map,new Map]);const[s,r]=e;if(s.has(n)||r.has(t))return s.get(n)===t&&r.get(t)===n;s.set(n,t),r.set(t,n);const o=i(n,t,e);return s.delete(n),r.delete(t),o}function Ba(n,t,e){if(n===t)return!0;let i=Qh(n),s=Qh(t);return i||s?i&&s?n.getTime()===t.getTime():!1:(i=ei(n),s=ei(t),i||s?n===t:(i=Ht(n),s=Ht(t),i||s?i&&s?nu(n,t,e,km):!1:(i=ue(n),s=ue(t),i||s?!i||!s?!1:nu(n,t,e,Vm):String(n)===String(t))))}function iu(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?vr(n):String(n)}const pd=n=>!!(n&&n.__v_isRef===!0),wn=n=>Ae(n)?n:n==null?"":Ht(n)||ue(n)&&(n.toString===cd||!Gt(n.toString))?pd(n)?wn(n.value):JSON.stringify(n,md,2):String(n),md=(n,t)=>pd(t)?md(n,t.value):ki(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[ol(i,r)+" =>"]=s,e),{})}:Ma(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>ol(e))}:ei(t)?ol(t):ue(t)&&!Ht(t)&&!hd(t)?String(t):t,ol=(n,t="")=>{var e;return ei(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let We;class Gm{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&We&&(We.active?(this.parent=We,this.index=(We.scopes||(We.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const i=this.scopes.slice();for(t=0,e=i.length;t<e;t++)i[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const i=this.effects.slice();for(t=0,e=i.length;t<e;t++)i[t].resume()}}run(t){if(this._active){const e=We;try{return We=this,t()}finally{We=e}}}on(){++this._on===1&&(this.prevScope=We,We=this)}off(){if(this._on>0&&--this._on===0){if(We===this)We=this.prevScope;else{let t=We;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,i=s.length;e<i;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Wm(){return We}let Me;const al=new WeakSet;class gd{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,We&&(We.active?We.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,al.has(this)&&(al.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||vd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,su(this),xd(this);const t=Me,e=Hn;Me=this,Hn=!0;try{return this.fn()}finally{Md(this),Me=t,Hn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)lh(t);this.deps=this.depsTail=void 0,su(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?al.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ql(this)&&this.run()}get dirty(){return Ql(this)}}let _d=0,Gr,Wr;function vd(n,t=!1){if(n.flags|=8,t){n.next=Wr,Wr=n;return}n.next=Gr,Gr=n}function oh(){_d++}function ah(){if(--_d>0)return;if(Wr){let t=Wr;for(Wr=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;Gr;){let t=Gr;for(Gr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function xd(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Md(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),lh(i),Xm(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function Ql(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(yd(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function yd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===Qr)||(n.globalVersion=Qr,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Ql(n))))return;n.flags|=2;const t=n.dep,e=Me,i=Hn;Me=n,Hn=!0;try{xd(n);const s=n.fn(n._value);(t.version===0||$n(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{Me=e,Hn=i,Md(n),n.flags&=-3}}function lh(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)lh(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function Xm(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Hn=!0;const Sd=[];function ni(){Sd.push(Hn),Hn=!1}function ii(){const n=Sd.pop();Hn=n===void 0?!0:n}function su(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=Me;Me=void 0;try{t()}finally{Me=e}}}let Qr=0;class qm{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ch{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Me||!Hn||Me===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==Me)e=this.activeLink=new qm(Me,this),Me.deps?(e.prevDep=Me.depsTail,Me.depsTail.nextDep=e,Me.depsTail=e):Me.deps=Me.depsTail=e,bd(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=Me.depsTail,e.nextDep=void 0,Me.depsTail.nextDep=e,Me.depsTail=e,Me.deps===e&&(Me.deps=i)}return e}trigger(t){this.version++,Qr++,this.notify(t)}notify(t){oh();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{ah()}}}function bd(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)bd(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const tc=new WeakMap,Ms=Symbol(""),ec=Symbol(""),to=Symbol("");function $e(n,t,e){if(Hn&&Me){let i=tc.get(n);i||tc.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new ch),s.map=i,s.key=e),s.track()}}function Mi(n,t,e,i,s,r){const o=tc.get(n);if(!o){Qr++;return}const a=l=>{l&&l.trigger()};if(oh(),t==="clear")o.forEach(a);else{const l=Ht(n),c=l&&rh(e);if(l&&e==="length"){const h=Number(i);o.forEach((u,f)=>{(f==="length"||f===to||!ei(f)&&f>=h)&&a(u)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),c&&a(o.get(to)),t){case"add":l?c&&a(o.get("length")):(a(o.get(Ms)),ki(n)&&a(o.get(ec)));break;case"delete":l||(a(o.get(Ms)),ki(n)&&a(o.get(ec)));break;case"set":ki(n)&&a(o.get(Ms));break}}ah()}function Ds(n){const t=le(n);return t===n||($e(t,"iterate",to),Tn(n))?t:si(n)?Gi(n)?t.map(e=>Yi(An(e))):t.map(Yi):t.map(An)}function Ha(n){return $e(n=le(n),"iterate",to),n}function Wn(n,t){return si(n)?Yi(Gi(n)?An(t):t):An(t)}const Ym={__proto__:null,[Symbol.iterator](){return ll(this,Symbol.iterator,n=>Wn(this,n))},concat(...n){return Ds(this).concat(...n.map(t=>Ht(t)?Ds(t):t))},entries(){return ll(this,"entries",n=>(n[1]=Wn(this,n[1]),n))},every(n,t){return ci(this,"every",n,t,void 0,arguments)},filter(n,t){return ci(this,"filter",n,t,e=>e.map(i=>Wn(this,i)),arguments)},find(n,t){return ci(this,"find",n,t,e=>Wn(this,e),arguments)},findIndex(n,t){return ci(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return ci(this,"findLast",n,t,e=>Wn(this,e),arguments)},findLastIndex(n,t){return ci(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return ci(this,"forEach",n,t,void 0,arguments)},includes(...n){return cl(this,"includes",n)},indexOf(...n){return cl(this,"indexOf",n)},join(n){return Ds(this).join(n)},lastIndexOf(...n){return cl(this,"lastIndexOf",n)},map(n,t){return ci(this,"map",n,t,void 0,arguments)},pop(){return Tr(this,"pop")},push(...n){return Tr(this,"push",n)},reduce(n,...t){return ou(this,"reduce",n,t)},reduceRight(n,...t){return ou(this,"reduceRight",n,t)},shift(){return Tr(this,"shift")},some(n,t){return ci(this,"some",n,t,void 0,arguments)},splice(...n){return Tr(this,"splice",n)},toReversed(){return Ds(this).toReversed()},toSorted(n){return Ds(this).toSorted(n)},toSpliced(...n){return Ds(this).toSpliced(...n)},unshift(...n){return Tr(this,"unshift",n)},values(){return ll(this,"values",n=>Wn(this,n))}};function ll(n,t,e){const i=Ha(n),s=i[t],r=s.call(i);if(i!==n&&!Tn(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>ru(r.next(),e),s!==wd[t]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>ru(r._next(),e)}return r}function ru(n,t){return n.done||(n.value=t(n.value)),n}const wd=Array.prototype;function ci(n,t,e,i,s,r){const o=Ha(n),a=o!==n&&!Tn(n),l=o[t];if(l!==wd[t]){const u=l.apply(n,r);return a?An(u):u}let c=e;o!==n&&(a?c=function(u,f){return e.call(this,Wn(n,u),f,n)}:e.length>2&&(c=function(u,f){return e.call(this,u,f,n)}));const h=l.call(o,c,i);return a&&s?s(h):h}function ou(n,t,e,i){const s=Ha(n),r=s!==n&&!Tn(n);let o=e,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,h,u){return a&&(a=!1,c=Wn(n,c)),e.call(this,c,Wn(n,h),u,n)}):e.length>3&&(o=function(c,h,u){return e.call(this,c,h,u,n)}));const l=s[t](o,...i);return a?Wn(n,l):l}function cl(n,t,e){const i=le(n);$e(i,"iterate",to);const s=i[t](...e);return(s===-1||s===!1)&&dh(e[0])?(e[0]=le(e[0]),i[t](...e)):s}function Tr(n,t,e=[]){ni(),oh();const i=le(n)[t].apply(n,e);return ah(),ii(),i}const $m=ih("__proto__,__v_isRef,__isVue"),Ed=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ei));function jm(n){ei(n)||(n=String(n));const t=le(this);return $e(t,"has",n),t.hasOwnProperty(n)}class Td{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?r0:Pd:r?Rd:Cd).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=Ht(t);if(!s){let l;if(o&&(l=Ym[e]))return l;if(e==="hasOwnProperty")return jm}const a=Reflect.get(t,e,Ze(t)?t:i);if((ei(e)?Ed.has(e):$m(e))||(s||$e(t,"get",e),r))return a;if(Ze(a)){const l=o&&rh(e)?a:a.value;return s&&ue(l)?ic(l):l}return ue(a)?s?ic(a):uh(a):a}}class Ad extends Td{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=Ht(t)&&rh(e);if(!this._isShallow){const c=si(r);if(!Tn(i)&&!si(i)&&(r=le(r),i=le(i)),!o&&Ze(r)&&!Ze(i))return c||(r.value=i),!0}const a=o?Number(e)<t.length:ne(t,e),l=Reflect.set(t,e,i,Ze(t)?t:s);return t===le(s)&&l&&(a?$n(i,r)&&Mi(t,"set",e,i):Mi(t,"add",e,i)),l}deleteProperty(t,e){const i=ne(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&Mi(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!ei(e)||!Ed.has(e))&&$e(t,"has",e),i}ownKeys(t){return $e(t,"iterate",Ht(t)?"length":Ms),Reflect.ownKeys(t)}}class Zm extends Td{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const Km=new Ad,Jm=new Zm,Qm=new Ad(!0);const nc=n=>n,Ro=n=>Reflect.getPrototypeOf(n);function t0(n,t,e){return function(...i){const s=this.__v_raw,r=le(s),o=ki(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),h=e?nc:t?Yi:An;return!t&&$e(r,"iterate",l?ec:Ms),Le(Object.create(c),{next(){const{value:u,done:f}=c.next();return f?{value:u,done:f}:{value:a?[h(u[0]),h(u[1])]:h(u),done:f}}})}}function Po(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function e0(n,t){const e={get(s){const r=this.__v_raw,o=le(r),a=le(s);n||($n(s,a)&&$e(o,"get",s),$e(o,"get",a));const{has:l}=Ro(o),c=t?nc:n?Yi:An;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&$e(le(s),"iterate",Ms),s.size},has(s){const r=this.__v_raw,o=le(r),a=le(s);return n||($n(s,a)&&$e(o,"has",s),$e(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=le(a),c=t?nc:n?Yi:An;return!n&&$e(l,"iterate",Ms),a.forEach((h,u)=>s.call(r,c(h),c(u),o))}};return Le(e,n?{add:Po("add"),set:Po("set"),delete:Po("delete"),clear:Po("clear")}:{add(s){const r=le(this),o=Ro(r),a=le(s),l=!t&&!Tn(s)&&!si(s)?a:s;return o.has.call(r,l)||$n(s,l)&&o.has.call(r,s)||$n(a,l)&&o.has.call(r,a)||(r.add(l),Mi(r,"add",l,l)),this},set(s,r){!t&&!Tn(r)&&!si(r)&&(r=le(r));const o=le(this),{has:a,get:l}=Ro(o);let c=a.call(o,s);c||(s=le(s),c=a.call(o,s));const h=l.call(o,s);return o.set(s,r),c?$n(r,h)&&Mi(o,"set",s,r):Mi(o,"add",s,r),this},delete(s){const r=le(this),{has:o,get:a}=Ro(r);let l=o.call(r,s);l||(s=le(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&Mi(r,"delete",s,void 0),c},clear(){const s=le(this),r=s.size!==0,o=s.clear();return r&&Mi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=t0(s,n,t)}),e}function hh(n,t){const e=e0(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?i:Reflect.get(ne(e,s)&&s in i?e:i,s,r)}const n0={get:hh(!1,!1)},i0={get:hh(!1,!0)},s0={get:hh(!0,!1)};const Cd=new WeakMap,Rd=new WeakMap,Pd=new WeakMap,r0=new WeakMap;function o0(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function uh(n){return si(n)?n:fh(n,!1,Km,n0,Cd)}function a0(n){return fh(n,!1,Qm,i0,Rd)}function ic(n){return fh(n,!0,Jm,s0,Pd)}function fh(n,t,e,i,s){if(!ue(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=o0(Rm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function Gi(n){return si(n)?Gi(n.__v_raw):!!(n&&n.__v_isReactive)}function si(n){return!!(n&&n.__v_isReadonly)}function Tn(n){return!!(n&&n.__v_isShallow)}function dh(n){return n?!!n.__v_raw:!1}function le(n){const t=n&&n.__v_raw;return t?le(t):n}function l0(n){return!ne(n,"__v_skip")&&Object.isExtensible(n)&&fd(n,"__v_skip",!0),n}const An=n=>ue(n)?uh(n):n,Yi=n=>ue(n)?ic(n):n;function Ze(n){return n?n.__v_isRef===!0:!1}function un(n){return c0(n,!1)}function c0(n,t){return Ze(n)?n:new h0(n,t)}class h0{constructor(t,e){this.dep=new ch,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:le(t),this._value=e?t:An(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||Tn(t)||si(t);t=i?t:le(t),$n(t,e)&&(this._rawValue=t,this._value=i?t:An(t),this.dep.trigger())}}function bi(n){return Ze(n)?n.value:n}const u0={get:(n,t,e)=>t==="__v_raw"?n:bi(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return Ze(s)&&!Ze(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function Ld(n){return Gi(n)?n:new Proxy(n,u0)}class f0{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new ch(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Qr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Me!==this)return vd(this,!0),!0}get value(){const t=this.dep.track();return yd(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function d0(n,t,e=!1){let i,s;return Gt(n)?i=n:(i=n.get,s=n.set),new f0(i,s,e)}const Lo={},ya=new WeakMap;let hs;function p0(n,t=!1,e=hs){if(e){let i=ya.get(e);i||ya.set(e,i=[]),i.push(n)}}function m0(n,t,e=ye){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=e,c=v=>s?v:Tn(v)||s===!1||s===0?Bi(v,1):Bi(v);let h,u,f,d,g=!1,_=!1;if(Ze(n)?(u=()=>n.value,g=Tn(n)):Gi(n)?(u=()=>c(n),g=!0):Ht(n)?(_=!0,g=n.some(v=>Gi(v)||Tn(v)),u=()=>n.map(v=>{if(Ze(v))return v.value;if(Gi(v))return c(v);if(Gt(v))return l?l(v,2):v()})):Gt(n)?t?u=l?()=>l(n,2):n:u=()=>{if(f){ni();try{f()}finally{ii()}}const v=hs;hs=h;try{return l?l(n,3,[d]):n(d)}finally{hs=v}}:u=Qn,t&&s){const v=u,U=s===!0?1/0:s;u=()=>Bi(v(),U)}const m=Wm(),p=()=>{h.stop(),m&&m.active&&sh(m.effects,h)};if(r&&t){const v=t;t=(...U)=>{try{return v(...U)}finally{p()}}}let b=_?new Array(n.length).fill(Lo):Lo;const y=v=>{if(!(!(h.flags&1)||!h.dirty&&!v))if(t){const U=h.run();if(v||s||g||(_?U.some((P,L)=>$n(P,b[L])):$n(U,b))){const P=hs;ni();try{f&&f(),hs=h;const L=[U,b===Lo?void 0:_&&b[0]===Lo?[]:b,d];b=U,l?l(t,3,L):t(...L)}finally{hs=P,ii()}}}else h.run()};return a&&a(y),h=new gd(u),h.scheduler=o?()=>o(y,!1):y,d=v=>p0(v,!1,h),f=h.onStop=()=>{const v=ya.get(h);if(v){if(l)l(v,4);else for(const U of v)U();ya.delete(h)}},t?i?y(!0):b=h.run():o?o(y.bind(null,!0),!0):h.run(),p.pause=h.pause.bind(h),p.resume=h.resume.bind(h),p.stop=p,p}function Bi(n,t=1/0,e){if(t<=0||!ue(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,Ze(n))Bi(n.value,t,e);else if(Ht(n))for(let i=0;i<n.length;i++)Bi(n[i],t,e);else if(Ma(n)||ki(n))n.forEach(i=>{Bi(i,t,e)});else if(hd(n)){for(const i in n)Bi(n[i],t,e);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Bi(n[i],t,e)}return n}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function So(n,t,e,i){try{return i?n(...i):n()}catch(s){ka(s,t,e)}}function Cn(n,t,e,i){if(Gt(n)){const s=So(n,t,e,i);return s&&ld(s)&&s.catch(r=>{ka(r,t,e,void 0,!0)}),s}if(Ht(n)){const s=[];for(let r=0;r<n.length;r++)s.push(Cn(n[r],t,e,i));return s}}function ka(n,t,e,i=!0,s=!1){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||ye;if(t){let l=t.parent;const c=t.proxy,h=`https://vuejs.org/error-reference/#runtime-${e}`;for(;l;){const u=l.ec;if(u&&!l.isUnmounted&&(!s||l.scope.active)){for(let f=0;f<u.length;f++)if(u[f](n,c,h)===!1)return}l=l.parent}if(o){ni(),So(o,null,10,[n,c,h]),ii();return}}g0(n,e,r,i,a)}function g0(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const rn=[];let Nn=-1;const Xn=[];let zi=null,Qs=0;const Id=Promise.resolve();let Sa=null;function _0(n){const t=Sa||Id;return n?t.then(this?n.bind(this):n):t}function v0(n){let t=Nn+1,e=rn.length;for(;t<e;){const i=t+e>>>1,s=rn[i],r=eo(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function Va(n){if(!(n.flags&1)){const t=eo(n),e=rn[rn.length-1];!e||!(n.flags&2)&&t>=eo(e)?rn.push(n):rn.splice(v0(t),0,n),n.flags|=1,Dd()}}function Dd(){Sa||(Sa=Id.then(Fd))}function x0(n){if(!Ht(n))zi&&n.id===-1?zi.splice(Qs+1,0,n):n.flags&1||(Xn.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)Xn.push(n[t]);Dd()}function Ud(n,t,e,i=Nn+1){for(;i<rn.length;i++){const s=rn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;rn.splice(i,1),i=n?i-1:Nn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Nd(n,t,e=0){if(Xn.length){let i=Xn,s=0;if(t){i=[];for(let o=0;o<Xn.length;o++){const a=Xn[o];(a.i!==void 0?!a.i||a.i.uid<e:t.has(a))?Xn[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>eo(o)-eo(a));if(Xn.length=s,zi){for(let o=0;o<r.length;o++)zi.push(r[o]);return}for(zi=r,Qs=0;Qs<zi.length;Qs++){const o=zi[Qs];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}zi=null,Qs=0}}let hl=!1;function M0(n,t){if(hl){n();return}const e=t===void 0?void 0:new Set(Xn);n(),hl=!0;try{Ud(void 0,t),Nd(void 0,e,t)}finally{hl=!1}}const eo=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Fd(n){try{for(Nn=0;Nn<rn.length;Nn++){const t=rn[Nn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),So(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Nn<rn.length;Nn++){const t=rn[Nn];t&&(t.flags&=-2)}Nn=-1,rn.length=0,Nd(),Sa=null,(rn.length||Xn.length)&&Fd()}}let Zn=null,Od=null;function ba(n){const t=Zn;return Zn=n,Od=n&&n.type.__scopeId||null,t}function hr(n,t=Zn,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&Aa(-1);const r=ba(t),o=Ss.length;let a;try{a=n(...s)}finally{for(let l=Ss.length;l>o;l--)cp();ba(r),i._d&&Aa(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function ts(n,t,e,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Le({},l,{oldValue:void 0}));let c=l.dir[i];c&&(ni(),Cn(c,e,8,[n.el,l,s,t]),ii())}}function y0(n,t){if(ln){let e=ln.provides;const i=ln.parent&&ln.parent.provides;i===e&&(e=ln.provides=Object.create(i)),e[n]=t}}function ua(n,t,e=!1){const i=dp();if(i||ir){let s=ir?ir._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&Gt(t)?t.call(i&&i.proxy):t}}const S0=Symbol.for("v-scx"),b0=()=>ua(S0);function ul(n,t,e){return zd(n,t,e)}function zd(n,t,e=ye){const{immediate:i,deep:s,flush:r,once:o}=e,a=Le({},e),l=t&&i||!t&&r!=="post";let c;if(lo){if(r==="sync"){const d=b0();c=d.__watcherHandles||(d.__watcherHandles=[])}else if(!l){const d=()=>{};return d.stop=Qn,d.resume=Qn,d.pause=Qn,d}}const h=ln;a.call=(d,g,_)=>Cn(d,h,g,_);let u=!1;r==="post"?a.scheduler=d=>{d.i=h,nn(d,h&&h.suspense)}:r!=="sync"&&(u=!0,a.scheduler=(d,g)=>{g?d():Va(d)}),a.augmentJob=d=>{t&&(d.flags|=4),u&&(d.flags|=2,h&&(d.id=h.uid,d.i=h))};const f=m0(n,t,a);return lo&&(c?c.push(f):l&&f()),f}function w0(n,t,e){const i=this.proxy,s=Ae(n)?n.includes(".")?Bd(i,n):()=>i[n]:n.bind(i,i);let r;Gt(t)?r=t:(r=t.handler,e=t);const o=wo(this),a=zd(s,r.bind(i),e);return o(),a}function Bd(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const E0=Symbol("_vte"),Ga=n=>n.__isTeleport,mn=Symbol("_leaveCb"),Ar=Symbol("_enterCb");function T0(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Xa(()=>{n.isMounted=!0}),qa(()=>{n.isUnmounting=!0}),n}const yn=[Function,Array],Hd={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:yn,onEnter:yn,onAfterEnter:yn,onEnterCancelled:yn,onBeforeLeave:yn,onLeave:yn,onAfterLeave:yn,onLeaveCancelled:yn,onBeforeAppear:yn,onAppear:yn,onAfterAppear:yn,onAppearCancelled:yn},A0={name:"BaseTransition",props:Hd,setup(n,{slots:t}){const e=dp(),i=T0();return()=>{const s=t.default&&Gd(t.default(),!0),r=s&&s.length?kd(s):e.subTree?oo():void 0;if(!r)return;const o=le(n),{mode:a}=o;if(i.isLeaving)return fl(r);const l=wa(r);if(!l)return fl(r);const c=sc(l,o,i,e);l.type!==je&&ys(l,c);let h=e.subTree&&wa(e.subTree);if(h&&h.type!==je&&!ds(h,l)&&no(e.subTree)){let u=sc(h,o,i,e);if(ys(h,u),a==="out-in"&&l.type!==je)return i.isLeaving=!0,u.afterLeave=()=>{if(i.isLeaving=!1,!(e.job.flags&8))if(e.effect.flags&2){const f=()=>{e.job.flags&8||e.update()};f.i=e,Va(f)}else e.update();delete u.afterLeave,h=void 0},fl(r);a==="in-out"&&l.type!==je?u.delayLeave=(f,d,g)=>{const _=Vd(i,h);_[String(h.key)]=h,f[mn]=()=>{d(),f[mn]=void 0,delete c.delayedLeave,h=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,h=void 0}}:h=void 0}else h&&(h=void 0);return r}}};function kd(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==je){t=e;break}}return t}const C0=A0;function Vd(n,t){const{leavingVNodes:e}=n;let i=e.get(t.type);return i||(i=Object.create(null),e.set(t.type,i)),i}function sc(n,t,e,i){const{appear:s,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:h,onBeforeLeave:u,onLeave:f,onAfterLeave:d,onLeaveCancelled:g,onBeforeAppear:_,onAppear:m,onAfterAppear:p,onAppearCancelled:b}=t,y=String(n.key),v=Vd(e,n),U=(A,S)=>{A&&Cn(A,i,9,S)},P=(A,S)=>{const M=S[1];U(A,S),Ht(A)?A.every(T=>T.length<=1)&&M():A.length<=1&&M()},L={mode:r,persisted:o,beforeEnter(A){let S=a;if(!e.isMounted)if(s)S=_||a;else return;A[mn]&&A[mn](!0);const M=v[y];if(M&&ds(n,M)){let T=M.el[mn];if(!T){const N=no(M);T=N&&N.el[mn]}T&&T()}U(S,[A])},enter(A){if(A[mn]){L.delayedLeave&&L.delayedLeave();return}let S=l,M=c,T=h;if(!e.isMounted)if(s)S=m||l,M=p||c,T=b||h;else return;let N=!1;A[Ar]=V=>{N||(N=!0,V?U(T,[A]):U(M,[A]),L.delayedLeave&&L.delayedLeave(),A[Ar]=void 0)};const k=A[Ar].bind(null,!1);S?P(S,[A,k]):k()},leave(A,S){const M=String(n.key);if(A[Ar]&&A[Ar](!0),e.isUnmounting)return S();U(u,[A]);let T=!1;A[mn]=k=>{T||(T=!0,S(),k?U(g,[A]):U(d,[A]),A[mn]=void 0,v[M]===n&&delete v[M])};const N=A[mn].bind(null,!1);v[M]=n,f?P(f,[A,N]):N()},clone(A){const S=sc(A,t,e,i);return S.afterLeave=()=>{L.afterLeave&&L.afterLeave()},S.delayLeave=(M,T,N)=>{L.delayLeave?L.delayLeave(M,T,N):N()},S.delayedLeave=()=>{L.delayedLeave&&L.delayedLeave()},S}};return L}function fl(n){if(Wa(n))return n=$i(n),n.children=null,n}function wa(n){if(!Wa(n))return Ga(n.type)&&n.children?kd(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&Gt(e.default))return e.default()}}function ys(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;ys(Ga(e.type)&&wa(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const i=e.isHydrating?e.pendingBranch:e.activeBranch;i&&ys(i,t.clone(i))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===gn&&Ht(n.children)){const e=Zd(n.children,!1);e&&ys(e,t)}}function Gd(n,t=!1,e){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=e==null?o.key:String(e)+String(o.key!=null?o.key:r);o.type===gn?(o.patchFlag&128&&s++,i=i.concat(Gd(o.children,t,a))):(t||o.type!==je)&&i.push(a!=null?$i(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function no(n){if(n.component)return no(n.component.subTree);if(n.type===gn){const t=Ht(n.children)&&Zd(n.children,!1);return t?no(t):void 0}if(n.type!==je)return n}function bo(n,t){return Gt(n)?Le({name:n.name},t,{setup:n}):n}function Wd(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function au(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const Ea=new WeakMap;function Xr(n,t,e,i,s=!1){if(Ht(n)){n.forEach((_,m)=>Xr(_,t&&(Ht(t)?t[m]:t),e,i,s));return}if(qr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Xr(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?gh(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=t&&t.r,h=a.refs===ye?a.refs={}:a.refs,u=a.setupState,f=le(u),d=u===ye?ad:_=>au(h,_)?!1:ne(f,_),g=(_,m)=>!(m&&au(h,m));if(c!=null&&c!==l){if(lu(t),Ae(c))h[c]=null,d(c)&&(u[c]=null);else if(Ze(c)){const _=t;g(c,_.k)&&(c.value=null),_.k&&(h[_.k]=null)}}if(Gt(l))So(l,a,12,[o,h]);else{const _=Ae(l),m=Ze(l);if(_||m){const p=()=>{if(n.f){const b=_?d(l)?u[l]:h[l]:g()||!n.k?l.value:h[n.k];if(s)Ht(b)&&sh(b,r);else if(Ht(b))b.includes(r)||b.push(r);else if(_)h[l]=[r],d(l)&&(u[l]=h[l]);else{const y=[r];g(l,n.k)&&(l.value=y),n.k&&(h[n.k]=y)}}else _?(h[l]=o,d(l)&&(u[l]=o)):m&&(g(l,n.k)&&(l.value=o),n.k&&(h[n.k]=o))};if(o){const b=()=>{p(),Ea.delete(n)};b.id=-1,Ea.set(n,b),nn(b,e)}else lu(n),p()}}}function lu(n){const t=Ea.get(n);t&&(t.flags|=8,Ea.delete(n))}za().requestIdleCallback;za().cancelIdleCallback;const qr=n=>!!n.type.__asyncLoader,Wa=n=>n.type.__isKeepAlive;function R0(n,t){Xd(n,"a",t)}function P0(n,t){Xd(n,"da",t)}function Xd(n,t,e=ln){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(io(t,i,e),e){let s=e.parent;for(;s&&s.parent;)Wa(s.parent.vnode)&&L0(i,t,e,s),s=s.parent}}function L0(n,t,e,i){const s=io(t,n,i,!0),r=io("um",()=>sh(i[t],s),e);r.flags=16}function io(n,t,e=ln,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{ni();const a=wo(e),l=Cn(t,e,n,o);return a(),ii(),l});return i?s.unshift(r):s.push(r),r}}const Ti=n=>(t,e=ln)=>{(!lo||n==="sp")&&io(n,(...i)=>t(...i),e)},I0=Ti("bm"),Xa=Ti("m"),D0=Ti("bu"),U0=Ti("u"),qa=Ti("bum"),N0=Ti("um"),F0=Ti("sp"),O0=Ti("rtg"),z0=Ti("rtc");function B0(n,t=ln){io("ec",n,t)}const H0=Symbol.for("v-ndc");function k0(n,t,e,i){let s;const r=e,o=Ht(n);if(o||Ae(n)){const a=o&&Gi(n);let l=!1,c=!1;a&&(l=!Tn(n),c=si(n),n=Ha(n)),s=new Array(n.length);for(let h=0,u=n.length;h<u;h++)s[h]=t(l?c?Yi(An(n[h])):An(n[h]):n[h],h,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(ue(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const h=a[l];s[l]=t(n[h],h,l,r)}}else s=[];return s}const rc=n=>n?pp(n)?gh(n):rc(n.parent):null,Yr=Le(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>rc(n.parent),$root:n=>rc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Yd(n),$forceUpdate:n=>n.f||(n.f=()=>{Va(n.update)}),$nextTick:n=>n.n||(n.n=_0.bind(n.proxy)),$watch:n=>w0.bind(n)}),dl=(n,t)=>n!==ye&&!n.__isScriptSetup&&ne(n,t),V0={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const f=o[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(dl(i,t))return o[t]=1,i[t];if(s!==ye&&ne(s,t))return o[t]=2,s[t];if(ne(r,t))return o[t]=3,r[t];if(e!==ye&&ne(e,t))return o[t]=4,e[t];oc&&(o[t]=0)}}const c=Yr[t];let h,u;if(c)return t==="$attrs"&&$e(n.attrs,"get",""),c(n);if((h=a.__cssModules)&&(h=h[t]))return h;if(e!==ye&&ne(e,t))return o[t]=4,e[t];if(u=l.config.globalProperties,ne(u,t))return u[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return dl(s,t)?(s[t]=e,!0):i!==ye&&ne(i,t)?(i[t]=e,!0):ne(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==ye&&a[0]!=="$"&&ne(n,a)||dl(t,a)||ne(r,a)||ne(i,a)||ne(Yr,a)||ne(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:ne(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function cu(n){return Ht(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let oc=!0;function G0(n){const t=Yd(n),e=n.proxy,i=n.ctx;oc=!1,t.beforeCreate&&hu(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:h,beforeMount:u,mounted:f,beforeUpdate:d,updated:g,activated:_,deactivated:m,beforeDestroy:p,beforeUnmount:b,destroyed:y,unmounted:v,render:U,renderTracked:P,renderTriggered:L,errorCaptured:A,serverPrefetch:S,expose:M,inheritAttrs:T,components:N,directives:k,filters:V}=t;if(c&&W0(c,i,null),o)for(const rt in o){const G=o[rt];Gt(G)&&(i[rt]=G.bind(e))}if(s){const rt=s.call(e,e);ue(rt)&&(n.data=uh(rt))}if(oc=!0,r)for(const rt in r){const G=r[rt],ht=Gt(G)?G.bind(e,e):Gt(G.get)?G.get.bind(e,e):Qn,dt=!Gt(G)&&Gt(G.set)?G.set.bind(e):Qn,gt=_p({get:ht,set:dt});Object.defineProperty(i,rt,{enumerable:!0,configurable:!0,get:()=>gt.value,set:St=>gt.value=St})}if(a)for(const rt in a)qd(a[rt],i,e,rt);if(l){const rt=Gt(l)?l.call(e):l;Reflect.ownKeys(rt).forEach(G=>{y0(G,rt[G])})}h&&hu(h,n,"c");function q(rt,G){Ht(G)?G.forEach(ht=>rt(ht.bind(e))):G&&rt(G.bind(e))}if(q(I0,u),q(Xa,f),q(D0,d),q(U0,g),q(R0,_),q(P0,m),q(B0,A),q(z0,P),q(O0,L),q(qa,b),q(N0,v),q(F0,S),Ht(M))if(M.length){const rt=n.exposed||(n.exposed={});M.forEach(G=>{Object.defineProperty(rt,G,{get:()=>e[G],set:ht=>e[G]=ht,enumerable:!0})})}else n.exposed||(n.exposed={});U&&n.render===Qn&&(n.render=U),T!=null&&(n.inheritAttrs=T),N&&(n.components=N),k&&(n.directives=k),S&&Wd(n)}function W0(n,t,e=Qn){Ht(n)&&(n=ac(n));for(const i in n){const s=n[i];let r;ue(s)?"default"in s?r=ua(s.from||i,s.default,!0):r=ua(s.from||i):r=ua(s),Ze(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function hu(n,t,e){Cn(Ht(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function qd(n,t,e,i){let s=i.includes(".")?Bd(e,i):()=>e[i];if(Ae(n)){const r=t[n];Gt(r)&&ul(s,r)}else if(Gt(n))ul(s,n.bind(e));else if(ue(n))if(Ht(n))n.forEach(r=>qd(r,t,e,i));else{const r=Gt(n.handler)?n.handler.bind(e):t[n.handler];Gt(r)&&ul(s,r,n)}}function Yd(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(c=>Ta(l,c,o,!0)),Ta(l,t,o)),ue(t)&&r.set(t,l),l}function Ta(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&Ta(n,r,e,!0),s&&s.forEach(o=>Ta(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=X0[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const X0={data:uu,props:fu,emits:fu,methods:Or,computed:Or,beforeCreate:tn,created:tn,beforeMount:tn,mounted:tn,beforeUpdate:tn,updated:tn,beforeDestroy:tn,beforeUnmount:tn,destroyed:tn,unmounted:tn,activated:tn,deactivated:tn,errorCaptured:tn,serverPrefetch:tn,components:Or,directives:Or,watch:Y0,provide:uu,inject:q0};function uu(n,t){return t?n?function(){return Le(Gt(n)?n.call(this,this):n,Gt(t)?t.call(this,this):t)}:t:n}function q0(n,t){return Or(ac(n),ac(t))}function ac(n){if(Ht(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function tn(n,t){return n?[...new Set([].concat(n,t))]:t}function Or(n,t){return n?Le(Object.create(null),n,t):t}function fu(n,t){return n?Ht(n)&&Ht(t)?[...new Set([...n,...t])]:Le(Object.create(null),cu(n),cu(t??{})):t}function Y0(n,t){if(!n)return t;if(!t)return n;const e=Le(Object.create(null),n);for(const i in t)e[i]=tn(n[i],t[i]);return e}function $d(){return{app:null,config:{isNativeTag:ad,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let $0=0;function j0(n,t){return function(i,s=null){Gt(i)||(i=Le({},i)),s!=null&&!ue(s)&&(s=null);const r=$d(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:$0++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Ag,get config(){return r.config},set config(h){},use(h,...u){return o.has(h)||(h&&Gt(h.install)?(o.add(h),h.install(c,...u)):Gt(h)&&(o.add(h),h(c,...u))),c},mixin(h){return r.mixins.includes(h)||r.mixins.push(h),c},component(h,u){return u?(r.components[h]=u,c):r.components[h]},directive(h,u){return u?(r.directives[h]=u,c):r.directives[h]},mount(h,u,f){if(!l){const d=c._ceVNode||Oe(i,s);return d.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(d,h,f),l=!0,c._container=h,h.__vue_app__=c,gh(d.component)}},onUnmount(h){a.push(h)},unmount(){l&&(Cn(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(h,u){return r.provides[h]=u,c},runWithContext(h){const u=ir;ir=c;try{return h()}finally{ir=u}}};return c}}let ir=null;const Z0=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${Bn(t)}Modifiers`]||n[`${Rs(t)}Modifiers`];function K0(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||ye;let s=e;const r=t.startsWith("update:"),o=r&&Z0(i,t.slice(7));o&&(o.trim&&(s=e.map(h=>Ae(h)?h.trim():h)),o.number&&(s=s.map(Dm)));let a,l=i[a=sl(t)]||i[a=sl(Bn(t))];!l&&r&&(l=i[a=sl(Rs(t))]),l&&Cn(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Cn(c,n,6,s)}}const J0=new WeakMap;function jd(n,t,e=!1){const i=e?J0:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!Gt(n)){const l=c=>{const h=jd(c,t,!0);h&&(a=!0,Le(o,h))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(ue(n)&&i.set(n,null),null):(Ht(r)?r.forEach(l=>o[l]=null):Le(o,r),ue(n)&&i.set(n,o),o)}function Ya(n,t){return!n||!Na(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),ne(n,t[0].toLowerCase()+t.slice(1))||ne(n,Rs(t))||ne(n,t))}function du(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:h,props:u,data:f,setupState:d,ctx:g,inheritAttrs:_}=n,m=ba(n);let p,b;try{if(e.shapeFlag&4){const v=s||i,U=v;p=qn(c.call(U,v,h,u,d,f,g)),b=a}else{const v=t;p=qn(v.length>1?v(u,{attrs:a,slots:o,emit:l}):v(u,null)),b=t.props?a:Q0(a)}}catch(v){Ss.length=0,ka(v,n,1),p=Oe(je)}let y=p;if(b&&_!==!1){const v=Object.keys(b),{shapeFlag:U}=y;v.length&&U&7&&(r&&v.some(Fa)&&(b=tg(b,r)),y=$i(y,b,!1,!0))}if(e.dirs&&(y=$i(y,null,!1,!0),y.dirs=y.dirs?y.dirs.concat(e.dirs):e.dirs),e.transition){const v=Ga(y.type)&&wa(y)||y;ys(v,e.transition)}return p=y,ba(m),p}function Zd(n,t=!0){let e;for(let i=0;i<n.length;i++){const s=n[i];if(ro(s)){if(s.type!==je||s.children==="v-if"){if(e)return;e=s}}else return}return e}const Q0=n=>{let t;for(const e in n)(e==="class"||e==="style"||Na(e))&&((t||(t={}))[e]=n[e]);return t},tg=(n,t)=>{const e={};for(const i in n)(!Fa(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function eg(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?pu(i,o,c):!!o;if(l&8){const h=t.dynamicProps;for(let u=0;u<h.length;u++){const f=h[u];if(Kd(o,i,f)&&!Ya(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?pu(i,o,c):!0:!!o;return!1}function pu(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!ne(n,r)||Kd(t,n,r)&&!Ya(e,r))return!0}return!1}function Kd(n,t,e){const i=n[e],s=t[e];return e==="style"&&ue(i)&&ue(s)?!Ba(i,s):i!==s}function ng({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const Jd={},Qd=()=>Object.create(Jd),tp=n=>Object.getPrototypeOf(n)===Jd;function ig(n,t,e,i=!1){const s={},r=Qd();n.propsDefaults=Object.create(null),ep(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:a0(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function sg(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=le(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const h=n.vnode.dynamicProps;for(let u=0;u<h.length;u++){let f=h[u];if(Ya(n.emitsOptions,f))continue;const d=t[f];if(l)if(ne(r,f))d!==r[f]&&(r[f]=d,c=!0);else{const g=Bn(f);s[g]=lc(l,a,g,d,n,!1)}else d!==r[f]&&(r[f]=d,c=!0)}}}else{ep(n,t,s,r)&&(c=!0);let h;for(const u in a)(!t||!ne(t,u)&&((h=Rs(u))===u||!ne(t,h)))&&(l?e&&(e[u]!==void 0||e[h]!==void 0)&&(s[u]=lc(l,a,u,void 0,n,!0)):delete s[u]);if(r!==a)for(const u in r)(!t||!ne(t,u))&&(delete r[u],c=!0)}c&&Mi(n.attrs,"set","")}function ep(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(Vr(l))continue;const c=t[l];let h;s&&ne(s,h=Bn(l))?!r||!r.includes(h)?e[h]=c:(a||(a={}))[h]=c:Ya(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=le(e),c=a||ye;for(let h=0;h<r.length;h++){const u=r[h];e[u]=lc(s,l,u,c[u],n,!ne(c,u))}}return o}function lc(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=ne(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Gt(l)){const{propsDefaults:c}=s;if(e in c)i=c[e];else{const h=wo(s);i=c[e]=l.call(null,t),h()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Rs(e))&&(i=!0))}return i}const rg=new WeakMap;function np(n,t,e=!1){const i=e?rg:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!Gt(n)){const h=u=>{l=!0;const[f,d]=np(u,t,!0);Le(o,f),d&&a.push(...d)};!e&&t.mixins.length&&t.mixins.forEach(h),n.extends&&h(n.extends),n.mixins&&n.mixins.forEach(h)}if(!r&&!l)return ue(n)&&i.set(n,gs),gs;if(Ht(r))for(let h=0;h<r.length;h++){const u=Bn(r[h]);mu(u)&&(o[u]=ye)}else if(r)for(const h in r){const u=Bn(h);if(mu(u)){const f=r[h],d=o[u]=Ht(f)||Gt(f)?{type:f}:Le({},f),g=d.type;let _=!1,m=!0;if(Ht(g))for(let p=0;p<g.length;++p){const b=g[p],y=Gt(b)&&b.name;if(y==="Boolean"){_=!0;break}else y==="String"&&(m=!1)}else _=Gt(g)&&g.name==="Boolean";d[0]=_,d[1]=m,(_||ne(d,"default"))&&a.push(u)}}const c=[o,a];return ue(n)&&i.set(n,c),c}function mu(n){return n[0]!=="$"&&!Vr(n)}const ph=n=>n==="_"||n==="_ctx"||n==="$stable",mh=n=>Ht(n)?n.map(qn):[qn(n)],og=(n,t,e)=>{if(t._n)return t;const i=hr((...s)=>mh(t(...s)),e);return i._c=!1,i},ip=(n,t,e)=>{const i=n._ctx;for(const s in n){if(ph(s))continue;const r=n[s];if(Gt(r))t[s]=og(s,r,i);else if(r!=null){const o=mh(r);t[s]=()=>o}}},sp=(n,t)=>{const e=mh(t);n.slots.default=()=>e},rp=(n,t,e)=>{for(const i in t)(e||!ph(i))&&(n[i]=t[i])},ag=(n,t,e)=>{const i=n.slots=Qd();if(n.vnode.shapeFlag&32){const s=t._;s?(rp(i,t,e),e&&fd(i,"_",s,!0)):ip(t,i)}else t&&sp(n,t)},lg=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=ye;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:rp(s,t,e):(r=!t.$stable,ip(t,s)),o=t}else t&&(sp(n,t),o={default:1});if(r)for(const a in s)!ph(a)&&o[a]==null&&delete s[a]},nn=pg;function cg(n){return hg(n)}function hg(n,t){const e=za();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:h,parentNode:u,nextSibling:f,setScopeId:d=Qn,insertStaticContent:g}=n,_=(I,R,O,E=null,Z=null,H=null,J=void 0,K=null,tt=!!R.dynamicChildren)=>{if(I===R)return;I&&!ds(I,R)&&(E=pt(I),St(I,Z,H,!0),I=null),R.patchFlag===-2&&(tt=!1,R.dynamicChildren=null),R.dynamicChildren&&I&&I.dynamicChildren&&I.dynamicChildren.hasOnce&&(R.dynamicChildren===gs&&(R.dynamicChildren=[]),R.dynamicChildren.hasOnce=!0);const{type:X,ref:w,shapeFlag:x}=R;switch(X){case $a:m(I,R,O,E);break;case je:p(I,R,O,E);break;case ml:I==null&&b(R,O,E,J);break;case gn:N(I,R,O,E,Z,H,J,K,tt);break;default:x&1?U(I,R,O,E,Z,H,J,K,tt):x&6?k(I,R,O,E,Z,H,J,K,tt):(x&64||x&128)&&X.process(I,R,O,E,Z,H,J,K,tt,Ot)}w!=null&&Z?Xr(w,I&&I.ref,H,R||I,!R):w==null&&I&&I.ref!=null&&Xr(I.ref,null,H,I,!0)},m=(I,R,O,E)=>{if(I==null)i(R.el=a(R.children),O,E);else{const Z=R.el=I.el;R.children!==I.children&&c(Z,R.children)}},p=(I,R,O,E)=>{I==null?i(R.el=l(R.children||""),O,E):R.el=I.el},b=(I,R,O,E)=>{[I.el,I.anchor]=g(I.children,R,O,E,I.el,I.anchor)},y=({el:I,anchor:R},O,E)=>{let Z;for(;I&&I!==R;)Z=f(I),i(I,O,E),I=Z;i(R,O,E)},v=({el:I,anchor:R})=>{let O;for(;I&&I!==R;)O=f(I),s(I),I=O;s(R)},U=(I,R,O,E,Z,H,J,K,tt)=>{if(R.type==="svg"?J="svg":R.type==="math"&&(J="mathml"),I==null)P(R,O,E,Z,H,J,K,tt);else{const X=I.el&&I.el._isVueCE?I.el:null;try{X&&X._beginPatch(),S(I,R,Z,H,J,K,tt)}finally{X&&X._endPatch()}}},P=(I,R,O,E,Z,H,J,K)=>{let tt,X;const{props:w,shapeFlag:x,transition:z,dirs:F}=I;if(tt=I.el=o(I.type,H,w&&w.is,w),x&8?h(tt,I.children):x&16&&A(I.children,tt,null,E,Z,pl(I,H),J,K),F&&ts(I,null,E,"created"),L(tt,I,I.scopeId,J,E),w){for(const Y in w)Y!=="value"&&!Vr(Y)&&r(tt,Y,null,w[Y],H,E);"value"in w&&r(tt,"value",null,w.value,H),(X=w.onVnodeBeforeMount)&&Gn(X,E,I)}F&&ts(I,null,E,"beforeMount");const B=ug(Z,z);B?z.beforeEnter(tt):z&&!z.persisted&&(tt[dg]=!0),i(tt,R,O),((X=w&&w.onVnodeMounted)||B||F)&&nn(()=>{try{X&&Gn(X,E,I),B&&z.enter(tt),F&&ts(I,null,E,"mounted")}finally{}},Z)},L=(I,R,O,E,Z)=>{if(O&&d(I,O),E)for(let H=0;H<E.length;H++)d(I,E[H]);if(Z){let H=Z.subTree;if(R===H||lp(H.type)&&(H.ssContent===R||H.ssFallback===R)){const J=Z.vnode;L(I,J,J.scopeId,J.slotScopeIds,Z.parent)}}},A=(I,R,O,E,Z,H,J,K,tt=0)=>{for(let X=tt;X<I.length;X++){const w=I[X]=K?xi(I[X]):qn(I[X]);_(null,w,R,O,E,Z,H,J,K)}},S=(I,R,O,E,Z,H,J)=>{const K=R.el=I.el;let{patchFlag:tt,dynamicChildren:X,dirs:w}=R;tt|=I.patchFlag&16;const x=I.props||ye,z=R.props||ye;let F;if(O&&es(O,!1),(F=z.onVnodeBeforeUpdate)&&Gn(F,O,R,I),w&&ts(R,I,O,"beforeUpdate"),O&&es(O,!0),X&&(!I.dynamicChildren||I.dynamicChildren.length!==X.length)&&(tt=0,J=!1,X=null),(x.innerHTML&&z.innerHTML==null||x.textContent&&z.textContent==null)&&h(K,""),X?M(I.dynamicChildren,X,K,O,E,pl(R,Z),H):J||G(I,R,K,null,O,E,pl(R,Z),H,!1),tt>0){if(tt&16)T(K,x,z,O,Z);else if(tt&2&&x.class!==z.class&&r(K,"class",null,z.class,Z),tt&4&&r(K,"style",x.style,z.style,Z),tt&8){const B=R.dynamicProps;for(let Y=0;Y<B.length;Y++){const lt=B[Y],at=x[lt],ct=z[lt];(ct!==at||lt==="value")&&r(K,lt,at,ct,Z,O)}}tt&1&&I.children!==R.children&&h(K,R.children)}else!J&&X==null&&T(K,x,z,O,Z);((F=z.onVnodeUpdated)||w)&&nn(()=>{F&&Gn(F,O,R,I),w&&ts(R,I,O,"updated")},E)},M=(I,R,O,E,Z,H,J)=>{for(let K=0;K<R.length;K++){const tt=I[K],X=R[K],w=tt.el||$r(tt),x=w&&(tt.type===gn||!ds(tt,X)||tt.shapeFlag&198)?u(w):O;_(tt,X,x,null,E,Z,H,J,!0)}},T=(I,R,O,E,Z)=>{if(R!==O){if(R!==ye)for(const H in R)!Vr(H)&&!(H in O)&&r(I,H,R[H],null,Z,E);for(const H in O){if(Vr(H))continue;const J=O[H],K=R[H];J!==K&&H!=="value"&&r(I,H,K,J,Z,E)}"value"in O&&r(I,"value",R.value,O.value,Z)}},N=(I,R,O,E,Z,H,J,K,tt)=>{const X=R.el=I?I.el:a(""),w=R.anchor=I?I.anchor:a("");let{patchFlag:x,dynamicChildren:z,slotScopeIds:F}=R;F&&(K=K?K.concat(F):F),I==null?(i(X,O,E),i(w,O,E),A(R.children||[],O,w,Z,H,J,K,tt)):x>0&&x&64&&z&&I.dynamicChildren&&I.dynamicChildren.length===z.length?(M(I.dynamicChildren,z,O,Z,H,J,K),(R.key!=null||Z&&R===Z.subTree)&&op(I,R,!0)):G(I,R,O,w,Z,H,J,K,tt)},k=(I,R,O,E,Z,H,J,K,tt)=>{R.slotScopeIds=K,I==null?R.shapeFlag&512?Z.ctx.activate(R,O,E,J,tt):V(R,O,E,Z,H,J,tt):Q(I,R,tt)},V=(I,R,O,E,Z,H,J)=>{const K=I.component=Mg(I,E,Z);if(Wa(I)&&(K.ctx.renderer=Ot),yg(K,!1,J),K.asyncDep){if(Z&&Z.registerDep(K,q,J,H),!I.el){const tt=K.subTree=Oe(je);p(null,tt,R,O),I.placeholder=tt.el}}else q(K,I,R,O,Z,H,J)},Q=(I,R,O)=>{const E=R.component=I.component;if(eg(I,R,O))if(E.asyncDep&&!E.asyncResolved){R.el=I.el,R.placeholder=I.placeholder,rt(E,R,O);return}else E.next=R,E.update();else R.el=I.el,R.placeholder=I.placeholder,E.vnode=R},q=(I,R,O,E,Z,H,J)=>{const K=()=>{if(I.isMounted){let{next:x,bu:z,u:F,parent:B,vnode:Y}=I;{const ot=ap(I);if(ot){x&&(x.el=Y.el,rt(I,x,J)),ot.asyncDep.then(()=>{const _t=()=>{I.job.flags&8||(Z&&Z.pendingBranch?nn(_t,Z):X())};_t.flags=48,nn(_t,Z)});return}}let lt=x,at;es(I,!1),x?(x.el=Y.el,rt(I,x,J)):x=Y,z&&rl(z),(at=x.props&&x.props.onVnodeBeforeUpdate)&&Gn(at,B,x,Y),es(I,!0);const ct=du(I),bt=I.subTree;I.subTree=ct,_(bt,ct,u(bt.el||$r(bt)),pt(bt),I,Z,H),x.el=ct.el,lt===null&&ng(I,ct.el),F&&nn(F,Z),(at=x.props&&x.props.onVnodeUpdated)&&nn(()=>Gn(at,B,x,Y),Z)}else{let x;const{el:z,props:F}=R,{bm:B,m:Y,parent:lt,root:at,type:ct}=I,bt=qr(R);es(I,!1),B&&rl(B),!bt&&(x=F&&F.onVnodeBeforeMount)&&Gn(x,lt,R),es(I,!0);{at.ce&&at.ce._hasShadowRoot()&&at.ce._injectChildStyle(ct,I.parent?I.parent.type:void 0);const ot=I.subTree=du(I);_(null,ot,O,E,I,Z,H),R.el=ot.el}if(Y&&nn(Y,Z),!bt&&(x=F&&F.onVnodeMounted)){const ot=R;nn(()=>Gn(x,lt,ot),Z)}(R.shapeFlag&256||lt&&qr(lt.vnode)&&lt.vnode.shapeFlag&256)&&I.a&&nn(I.a,Z),I.isMounted=!0,R=O=E=null}};I.scope.on();const tt=I.effect=new gd(K);I.scope.off();const X=I.update=tt.run.bind(tt),w=I.job=tt.runIfDirty.bind(tt);w.i=I,w.id=I.uid,tt.scheduler=()=>Va(w),es(I,!0),X()},rt=(I,R,O)=>{R.component=I;const E=I.vnode.props;I.vnode=R,I.next=null,sg(I,R.props,E,O),lg(I,R.children,O),ni(),Ud(I),ii()},G=(I,R,O,E,Z,H,J,K,tt=!1)=>{const X=I&&I.children,w=I?I.shapeFlag:0,x=R.children,{patchFlag:z,shapeFlag:F}=R;if(z>0){if(z&128){dt(X,x,O,E,Z,H,J,K,tt);return}else if(z&256){ht(X,x,O,E,Z,H,J,K,tt);return}}F&8?(w&16&&Tt(X,Z,H),x!==X&&h(O,x)):w&16?F&16?dt(X,x,O,E,Z,H,J,K,tt):Tt(X,Z,H,!0):(w&8&&h(O,""),F&16&&A(x,O,E,Z,H,J,K,tt))},ht=(I,R,O,E,Z,H,J,K,tt)=>{I=I||gs,R=R||gs;const X=I.length,w=R.length,x=Math.min(X,w);let z;for(z=0;z<x;z++){const F=R[z]=tt?xi(R[z]):qn(R[z]);_(I[z],F,O,null,Z,H,J,K,tt)}X>w?Tt(I,Z,H,!0,!1,x):A(R,O,E,Z,H,J,K,tt,x)},dt=(I,R,O,E,Z,H,J,K,tt)=>{let X=0;const w=R.length;let x=I.length-1,z=w-1;for(;X<=x&&X<=z;){const F=I[X],B=R[X]=tt?xi(R[X]):qn(R[X]);if(ds(F,B))_(F,B,O,null,Z,H,J,K,tt);else break;X++}for(;X<=x&&X<=z;){const F=I[x],B=R[z]=tt?xi(R[z]):qn(R[z]);if(ds(F,B))_(F,B,O,null,Z,H,J,K,tt);else break;x--,z--}if(X>x){if(X<=z){const F=z+1,B=F<w?R[F].el:E;for(;X<=z;)_(null,R[X]=tt?xi(R[X]):qn(R[X]),O,B,Z,H,J,K,tt),X++}}else if(X>z)for(;X<=x;)St(I[X],Z,H,!0),X++;else{const F=X,B=X,Y=new Map;for(X=B;X<=z;X++){const It=R[X]=tt?xi(R[X]):qn(R[X]);It.key!=null&&Y.set(It.key,X)}let lt,at=0;const ct=z-B+1;let bt=!1,ot=0;const _t=new Array(ct);for(X=0;X<ct;X++)_t[X]=0;for(X=F;X<=x;X++){const It=I[X];if(at>=ct){St(It,Z,H,!0);continue}let wt;if(It.key!=null)wt=Y.get(It.key);else for(lt=B;lt<=z;lt++)if(_t[lt-B]===0&&ds(It,R[lt])){wt=lt;break}wt===void 0?St(It,Z,H,!0):(_t[wt-B]=X+1,wt>=ot?ot=wt:bt=!0,_(It,R[wt],O,null,Z,H,J,K,tt),at++)}const Pt=bt?fg(_t):gs;for(lt=Pt.length-1,X=ct-1;X>=0;X--){const It=B+X,wt=R[It],jt=R[It+1],Vt=It+1<w?jt.el||$r(jt):E;_t[X]===0?_(null,wt,O,Vt,Z,H,J,K,tt):bt&&(lt<0||X!==Pt[lt]?gt(wt,O,Vt,2):lt--)}}},gt=(I,R,O,E,Z=null)=>{const{el:H,type:J,transition:K,children:tt,shapeFlag:X}=I;if(X&6){gt(I.component.subTree,R,O,E);return}if(X&128){I.suspense.move(R,O,E);return}if(X&64){J.move(I,R,O,Ot);return}if(J===gn){i(H,R,O);for(let x=0;x<tt.length;x++)gt(tt[x],R,O,E);i(I.anchor,R,O);return}if(J===ml){y(I,R,O);return}if(E!==2&&X&1&&K)if(E===0)K.persisted&&!H[mn]?i(H,R,O):(K.beforeEnter(H),i(H,R,O),nn(()=>K.enter(H),Z));else{const{leave:x,delayLeave:z,afterLeave:F}=K,B=()=>{I.ctx.isUnmounted?s(H):i(H,R,O)},Y=()=>{const lt=H._isLeaving||!!H[mn];H._isLeaving&&H[mn](!0),K.persisted&&!lt?B():x(H,()=>{B(),F&&F()})};z?z(H,B,Y):Y()}else i(H,R,O)},St=(I,R,O,E=!1,Z=!1)=>{const{type:H,props:J,ref:K,children:tt,dynamicChildren:X,shapeFlag:w,patchFlag:x,dirs:z,cacheIndex:F,memo:B}=I;if((x===-2||X&&X.hasOnce)&&(Z=!1),K!=null&&(ni(),Xr(K,null,O,I,!0),ii()),F!=null&&(!I.ctx||I.ctx===R)&&(R.renderCache[F]=void 0),w&256&&R.ctx.deactivate(I))return;const Y=w&1&&z,lt=!qr(I);let at;if(lt&&(at=J&&J.onVnodeBeforeUnmount)&&Gn(at,R,I),w&6)mt(I.component,O,E);else{if(w&128){I.suspense.unmount(O,E);return}Y&&ts(I,null,R,"beforeUnmount"),w&64?I.type.remove(I,R,O,Ot,E):X&&!X.hasOnce&&(H!==gn||x>0&&x&64)?Tt(X,R,O,!1,!0):(H===gn&&x&384||!Z&&w&16)&&Tt(tt,R,O),E&&Bt(I)}const ct=B!=null&&F==null;(lt&&(at=J&&J.onVnodeUnmounted)||Y||ct)&&nn(()=>{at&&Gn(at,R,I),Y&&ts(I,null,R,"unmounted"),ct&&(I.el=null)},O)},Bt=I=>{const{type:R,el:O,anchor:E,transition:Z}=I,H=R===gn;if(H&&!Z){it(O,E);return}if(R===ml){v(I),Z&&!Z.persisted&&Z.afterLeave&&Z.afterLeave();return}const J=H?no(I):I,K=()=>{H?u(O)&&it(O,E):s(O),Z&&!Z.persisted&&Z.afterLeave&&Z.afterLeave()};if(J&&J.shapeFlag&1&&Z&&!Z.persisted){const{leave:tt,delayLeave:X}=Z,w=J.el,x=()=>tt(w,K);X?X(w,K,x):x()}else K()},it=(I,R)=>{let O;for(;I!==R;)O=f(I),s(I),I=O;s(R)},mt=(I,R,O)=>{const{bum:E,scope:Z,job:H,subTree:J,um:K,m:tt,a:X}=I;gu(tt),gu(X),E&&rl(E),Z.stop(),H?(H.flags|=8,St(J,I,R,O)):J&&(J.transition=I.vnode.transition,St(J,I,R,O)),K&&nn(K,R);const w=()=>{I.isUnmounted=!0};w.flags=16,nn(w,R)},Tt=(I,R,O,E=!1,Z=!1,H=0)=>{for(let J=H;J<I.length;J++)St(I[J],R,O,E,Z)},pt=I=>{if(I.shapeFlag&6)return pt(I.component.subTree);if(I.shapeFlag&128)return I.suspense.next();const R=f(I.anchor||I.el),O=R&&R[E0];return O?f(O):R},Lt=(I,R,O)=>{const E=I&&R._vnode?void 0:I&&I.component?I.component.uid:xg();M0(()=>{I==null?R._vnode&&St(R._vnode,null,null,!0):_(R._vnode||null,I,R,null,null,null,O),R._vnode=I},E)},Ot={p:_,um:St,m:gt,r:Bt,mt:V,mc:A,pc:G,pbc:M,n:pt,o:n};return{render:Lt,hydrate:void 0,createApp:j0(Lt)}}function pl({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function es({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function ug(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function op(n,t,e=!1){const i=n.children,s=t.children;if(Ht(i)&&Ht(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=xi(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&op(o,a)),a.type===$a&&(a.patchFlag===-1&&(a=s[r]=xi(a)),a.el=o.el),a.type===je&&!a.el&&(a.el=o.el)}}function fg(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=e[e.length-1],n[s]<c){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<c?r=a+1:o=a;c<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function ap(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:ap(t)}function gu(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function $r(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return $r(t.subTree);const e=n.suspense;return e&&e.activeBranch?$r(e.activeBranch):null}const lp=n=>n.__isSuspense,dg=Symbol("_deferredEnter");function pg(n,t){t&&t.pendingBranch?Ht(n)?t.effects.push(...n):t.effects.push(n):x0(n)}const gn=Symbol.for("v-fgt"),$a=Symbol.for("v-txt"),je=Symbol.for("v-cmt"),ml=Symbol.for("v-stc"),Ss=[];let vn=null;function an(n=!1){Ss.push(vn=n?null:[])}function cp(){Ss.pop(),vn=Ss[Ss.length-1]||null}let so=1;function Aa(n,t=!1){so+=n,n<0&&vn&&t&&(vn.hasOnce=!0)}function hp(n){return n.dynamicChildren=so>0?vn||gs:null,cp(),so>0&&vn&&vn.push(n),n}function jn(n,t,e,i,s,r){return hp(ee(n,t,e,i,s,r,!0))}function zr(n,t,e,i,s){return hp(Oe(n,t,e,i,s,!0))}function ro(n){return n?n.__v_isVNode===!0:!1}function ds(n,t){return n.type===t.type&&n.key===t.key}const up=({key:n})=>n??null,fa=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?Ae(n)||Ze(n)||Gt(n)?{i:Zn,r:n,k:t,f:!!e}:n:null);function ee(n,t=null,e=null,i=0,s=null,r=n===gn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&up(t),ref:t&&fa(t),scopeId:Od,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Zn};return a?(Ca(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=Ae(e)?8:16),so>0&&!o&&vn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&vn.push(l),l}const Oe=mg;function mg(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===H0)&&(n=je),ro(n)){const a=$i(n,t,!0);return e&&Ca(a,e),so>0&&!r&&vn&&(a.shapeFlag&6?vn[vn.indexOf(n)]=a:vn.push(a)),a.patchFlag=-2,a}if(Eg(n)&&(n=n.__vccOpts),t){t=gg(t);let{class:a,style:l}=t;a&&!Ae(a)&&(t.class=Vi(a)),ue(l)&&(dh(l)&&!Ht(l)&&(l=Le({},l)),t.style=yo(l))}const o=Ae(n)?1:lp(n)?128:Ga(n)?64:ue(n)?4:Gt(n)?2:0;return ee(n,t,e,i,s,o,r,!0)}function gg(n){return n?dh(n)?Le({},n):tp(n)?Le({},n[gp]||n):n:null}function $i(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=t?_g(s||{},t):s,h={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&up(c),ref:t&&t.ref?e&&r?Ht(r)?r.concat(fa(t)):[r,fa(t)]:fa(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==gn?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&$i(n.ssContent),ssFallback:n.ssFallback&&$i(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&ys(h,l.clone(h)),h}function cc(n=" ",t=0){return Oe($a,null,n,t)}function oo(n="",t=!1){return t?(an(),zr(je,null,n)):Oe(je,null,n)}function qn(n){return n==null||typeof n=="boolean"?Oe(je):Ht(n)?Oe(gn,null,n.slice()):ro(n)?xi(n):Oe($a,null,String(n))}function xi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:$i(n)}function Ca(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(Ht(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),Ca(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!tp(t)?t._ctx=Zn:s===3&&Zn&&(Zn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(Gt(t)){if(i&65){Ca(n,{default:t});return}t={default:t,_ctx:Zn},e=32}else t=String(t),i&64?(e=16,t=[cc(t)]):e=8;n.children=t,n.shapeFlag|=e}function _g(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=Vi([t.class,i.class]));else if(s==="style")t.style=yo([t.style,i.style]);else if(Na(s)){const r=t[s],o=i[s];o&&r!==o&&!(Ht(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!Fa(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function Gn(n,t,e,i=null){Cn(n,t,7,[e,i])}const vg=$d();let fp=0;function xg(){return fp}function Mg(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||vg,r={uid:fp++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Gm(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:np(i,s),emitsOptions:jd(i,s),emit:null,emitted:null,propsDefaults:ye,inheritAttrs:i.inheritAttrs,ctx:ye,data:ye,props:ye,attrs:ye,slots:ye,refs:ye,setupState:ye,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=K0.bind(null,r),n.ce&&n.ce(r),r}let ln=null;const dp=()=>ln||Zn;let Ra,ao;{const n=za(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Ra=t("__VUE_INSTANCE_SETTERS__",e=>ln=e),ao=t("__VUE_SSR_SETTERS__",e=>lo=e)}const wo=n=>{const t=ln;return Ra(n),n.scope.on(),()=>{n.scope.off(),Ra(t)}},_u=()=>{ln&&ln.scope.off(),Ra(null)};function pp(n){return n.vnode.shapeFlag&4}let lo=!1;function yg(n,t=!1,e=!1){t&&ao(t);const{props:i,children:s}=n.vnode,r=pp(n);ig(n,i,r,t),ag(n,s,e||t);const o=r?Sg(n,t):void 0;return t&&ao(!1),o}function Sg(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,V0);const{setup:i}=e;if(i){ni();const s=n.setupContext=i.length>1?wg(n):null,r=wo(n),o=So(i,n,0,[n.props,s]),a=ld(o);if(ii(),r(),(a||n.sp)&&!qr(n)&&Wd(n),a){if(o.then(_u,_u),t)return o.then(l=>{ao(!0);try{vu(n,l,t)}finally{ao(!1)}}).catch(l=>{ka(l,n,0,void 0,!0),n.ssrRender=(c,h)=>h("<!---->")});n.asyncDep=o}else vu(n,o)}else mp(n)}function vu(n,t,e){Gt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:ue(t)&&(n.setupState=Ld(t)),mp(n)}function mp(n,t,e){const i=n.type;n.render||(n.render=i.render||Qn);{const s=wo(n);ni();try{G0(n)}finally{ii(),s()}}}const gp=Symbol(),bg={get(n,t){return $e(n,"get",""),t===gp?n:n[t]}};function wg(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,bg),slots:n.slots,emit:n.emit,expose:t}}function gh(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Ld(l0(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in Yr)return Yr[e](n)},has(t,e){return e in t||e in Yr}})):n.proxy}function Eg(n){return Gt(n)&&"__vccOpts"in n}const _p=(n,t)=>d0(n,t,lo);function Tg(n,t,e){try{Aa(-1);const i=arguments.length;return i===2?ue(t)&&!Ht(t)?ro(t)?Oe(n,null,[t]):Oe(n,t):Oe(n,null,t):(i>3?e=Array.prototype.slice.call(arguments,2):i===3&&ro(e)&&(e=[e]),Oe(n,t,e))}finally{Aa(1)}}const Ag="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let hc;const xu=typeof window<"u"&&window.trustedTypes;if(xu)try{hc=xu.createPolicy("vue",{createHTML:n=>n})}catch{}const vp=hc?n=>hc.createHTML(n):n=>n,Cg="http://www.w3.org/2000/svg",Rg="http://www.w3.org/1998/Math/MathML",vi=typeof document<"u"?document:null,Mu=vi&&vi.createElement("template"),Pg={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?vi.createElementNS(Cg,n):t==="mathml"?vi.createElementNS(Rg,n):e?vi.createElement(n,{is:e}):vi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>vi.createTextNode(n),createComment:n=>vi.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>vi.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{Mu.innerHTML=vp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Mu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Ri="transition",Cr="animation",co=Symbol("_vtc"),xp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Lg=Le({},Hd,xp),Ig=n=>(n.displayName="Transition",n.props=Lg,n),ho=Ig((n,{slots:t})=>Tg(C0,Dg(n),t)),ns=(n,t=[])=>{Ht(n)?n.forEach(e=>e(...t)):n&&n(...t)},yu=n=>n?Ht(n)?n.some(t=>t.length>1):n.length>1:!1;function Dg(n){const t={};for(const N in n)N in xp||(t[N]=n[N]);if(n.css===!1)return t;const{name:e="v",type:i,duration:s,enterFromClass:r=`${e}-enter-from`,enterActiveClass:o=`${e}-enter-active`,enterToClass:a=`${e}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:h=a,leaveFromClass:u=`${e}-leave-from`,leaveActiveClass:f=`${e}-leave-active`,leaveToClass:d=`${e}-leave-to`}=n,g=Ug(s),_=g&&g[0],m=g&&g[1],{onBeforeEnter:p,onEnter:b,onEnterCancelled:y,onLeave:v,onLeaveCancelled:U,onBeforeAppear:P=p,onAppear:L=b,onAppearCancelled:A=y}=t,S=(N,k,V,Q)=>{N._enterResolve=void 0,N._enterCancelled=Q,is(N,k?h:a),is(N,k?c:o),V&&V()},M=(N,k)=>{N._leaveResolve=void 0,N._isLeaving=!1,is(N,u),is(N,d),is(N,f),k&&k()},T=N=>(k,V)=>{const Q=N?L:b,q=()=>{k._enterResolve===q&&S(k,N,V)};k._enterResolve=q,ns(Q,[k,q]),Su(()=>{is(k,N?l:r),k._enterResolve===q&&(hi(k,N?h:a),yu(Q)||bu(k,i,_,q))})};return Le(t,{onBeforeEnter(N){ns(p,[N]),hi(N,r),hi(N,o)},onBeforeAppear(N){ns(P,[N]),hi(N,l),hi(N,c)},onEnter:T(!1),onAppear:T(!0),onLeave(N,k){N._isLeaving=!0;const V=()=>{N._leaveResolve===V&&M(N,k)};N._leaveResolve=V,hi(N,u),N._enterCancelled?(hi(N,f),Tu(N)):(Tu(N),hi(N,f)),Su(()=>{N._leaveResolve===V&&(is(N,u),hi(N,d),yu(v)||bu(N,i,m,V))}),ns(v,[N,V])},onEnterCancelled(N){S(N,!1,void 0,!0),ns(y,[N])},onAppearCancelled(N){S(N,!0,void 0,!0),ns(A,[N])},onLeaveCancelled(N){M(N),ns(U,[N])}})}function Ug(n){if(n==null)return null;if(ue(n))return[gl(n.enter),gl(n.leave)];{const t=gl(n);return[t,t]}}function gl(n){return Um(n)}function hi(n,t){t.split(/\s+/).forEach(e=>e&&n.classList.add(e)),(n[co]||(n[co]=new Set)).add(t)}function is(n,t){t.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const e=n[co];e&&(e.delete(t),e.size||(n[co]=void 0))}function Su(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let Ng=0;function bu(n,t,e,i){const s=n._endId=++Ng,r=()=>{s===n._endId&&i()};if(e!=null)return setTimeout(r,e);const{type:o,timeout:a,propCount:l}=Fg(n,t);if(!o)return i();const c=o+"end";let h=0;const u=()=>{n.removeEventListener(c,f),r()},f=d=>{d.target===n&&++h>=l&&u()};setTimeout(()=>{h<l&&u()},a+1),n.addEventListener(c,f)}function Fg(n,t){const e=window.getComputedStyle(n),i=g=>(e[g]||"").split(", "),s=i(`${Ri}Delay`),r=i(`${Ri}Duration`),o=wu(s,r),a=i(`${Cr}Delay`),l=i(`${Cr}Duration`),c=wu(a,l);let h=null,u=0,f=0;t===Ri?o>0&&(h=Ri,u=o,f=r.length):t===Cr?c>0&&(h=Cr,u=c,f=l.length):(u=Math.max(o,c),h=u>0?o>c?Ri:Cr:null,f=h?h===Ri?r.length:l.length:0);const d=h===Ri&&/\b(?:transform|all)(?:,|$)/.test(i(`${Ri}Property`).toString());return{type:h,timeout:u,propCount:f,hasTransform:d}}function wu(n,t){for(;n.length<t.length;)n=n.concat(n);return Math.max(...t.map((e,i)=>Eu(e)+Eu(n[i])))}function Eu(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Tu(n){return(n?n.ownerDocument:document).body.offsetHeight}function Og(n,t,e){const i=n[co];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const Au=Symbol("_vod"),zg=Symbol("_vsh"),Bg=Symbol(""),Hg=/(?:^|;)\s*display\s*:/;function kg(n,t,e){const i=n.style,s=Ae(e);let r=!1;if(e&&!s){if(t)if(Ae(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&Br(i,a,"")}else for(const o in t)e[o]==null&&Br(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?Gg(n,o,!Ae(t)&&t?t[o]:void 0,a)||Br(i,o,a):Br(i,o,"")}}else if(s){if(t!==e){const o=i[Bg];o&&(e+=";"+o),i.cssText=e,r=Hg.test(e)}}else t&&n.removeAttribute("style");Au in n&&((!s||t!==e)&&(n[Au]=r?i.display:""),n[zg]&&(i.display="none"))}const Io=/\s*!important$/;function Br(n,t,e){if(Ht(e))e.forEach(i=>Br(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))Io.test(e)?n.setProperty(t,e.replace(Io,""),"important"):n.setProperty(t,e);else{const i=Vg(n,t);Io.test(e)?n.setProperty(Rs(i),e.replace(Io,""),"important"):n[i]=e}}const Cu=["Webkit","Moz","ms"],_l={};function Vg(n,t){const e=_l[t];if(e)return e;let i=Bn(t);if(i!=="filter"&&i in n)return _l[t]=i;i=ud(i);for(let s=0;s<Cu.length;s++){const r=Cu[s]+i;if(r in n)return _l[t]=r}return t}function Gg(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ae(i)&&e===i}const Ru="http://www.w3.org/1999/xlink";function Pu(n,t,e,i,s,r=Hm(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(Ru,t.slice(6,t.length)):n.setAttributeNS(Ru,t,e):e==null||r&&!dd(e)?n.removeAttribute(t):n.setAttribute(t,r?"":ei(e)?String(e):e)}function Lu(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?vp(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=dd(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function Wg(n,t,e,i){n.addEventListener(t,e,i)}function Xg(n,t,e,i){n.removeEventListener(t,e,i)}const Iu=Symbol("_vei");function qg(n,t,e,i,s=null){const r=n[Iu]||(n[Iu]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=jg(t);if(i){const c=r[t]=Jg(i,s);Wg(n,a,c,l)}else o&&(Xg(n,a,o,l),r[t]=void 0)}}const Yg=/(Once|Passive|Capture)$/,$g=/^on:?(?:Once|Passive|Capture)$/;function jg(n){let t,e;for(;(e=n.match(Yg))&&!$g.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Rs(n.slice(2)),t]}let vl=0;const Zg=Promise.resolve(),Kg=()=>vl||(Zg.then(()=>vl=0),vl=Date.now());function Jg(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(Ht(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Cn(c,t,5,a)}}else Cn(s,t,5,[i])};return e.value=n,e.attached=Kg(),e}const Du=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Qg=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?Og(n,i,o):t==="style"?kg(n,e,i):Na(t)?Fa(t)||qg(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):t_(n,t,i,o))?(Lu(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Pu(n,t,i,o,r,t!=="value")):n._isVueCE&&(e_(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ae(i)))?Lu(n,Bn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),Pu(n,t,i,o))};function t_(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&Du(t)&&Gt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Du(t)&&Ae(e)?!1:t in n}function e_(n,t){const e=n._def.props;if(!e)return!1;const i=Bn(t);return Array.isArray(e)?e.some(s=>Bn(s)===i):Object.keys(e).some(s=>Bn(s)===i)}const n_=["ctrl","shift","alt","meta"],i_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,t)=>n_.some(e=>n[`${e}Key`]&&!t.includes(e))},uc=(n,t)=>{if(!n)return n;const e=n._withMods||(n._withMods={}),i=t.join(".");return e[i]||(e[i]=((s,...r)=>{for(let o=0;o<t.length;o++){const a=i_[t[o]];if(a&&a(s,t))return}return n(s,...r)}))},s_=Le({patchProp:Qg},Pg);let Uu;function r_(){return Uu||(Uu=cg(s_))}const o_=((...n)=>{const t=r_().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=l_(i);if(!s)return;const r=t._component;!Gt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,a_(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function a_(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function l_(n){return Ae(n)?document.querySelector(n):n}let Ne=null;function sr(){try{if(!Ne){const n=window.AudioContext||window.webkitAudioContext;Ne=new n}Ne.state==="suspended"&&Ne.resume()}catch{Ne=null}}function Nu(n,{freq:t=2500,q:e=.8,vol:i=.12,delay:s=0}={}){if(!Ne)return;const r=Ne.currentTime+s,o=Math.ceil(Ne.sampleRate*n),a=Ne.createBuffer(1,o,Ne.sampleRate),l=a.getChannelData(0);for(let f=0;f<o;f++)l[f]=Math.random()*2-1;const c=Ne.createBufferSource();c.buffer=a;const h=Ne.createBiquadFilter();h.type="bandpass",h.frequency.value=t,h.Q.value=e;const u=Ne.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(i,r+n*.3),u.gain.exponentialRampToValueAtTime(1e-4,r+n),c.connect(h).connect(u).connect(Ne.destination),c.start(r),c.stop(r+n+.02)}function He(n,t,{type:e="square",vol:i=.06,delay:s=0,slideTo:r}={}){if(!Ne)return;const o=Ne.currentTime+s,a=Ne.createOscillator(),l=Ne.createGain();a.type=e,a.frequency.setValueAtTime(n,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.01),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l).connect(Ne.destination),a.start(o),a.stop(o+t+.02)}const re={coin(){He(988,.08),He(1319,.35,{delay:.08})},click(){He(660,.04,{type:"triangle",vol:.04})},drop(){He(520,.6,{type:"sine",slideTo:220,vol:.06})},clamp(){He(160,.09,{type:"square",vol:.07}),He(120,.09,{type:"square",vol:.05,delay:.06})},slip(){He(420,.4,{type:"sawtooth",slideTo:110,vol:.04})},fail(){[392,370,349,311].forEach((n,t)=>He(n,t===3?.55:.22,{type:"triangle",delay:t*.22,vol:.07}))},win(){[523,659,784,1047].forEach((n,t)=>He(n,.16,{delay:t*.1,vol:.05})),He(1047,.7,{type:"triangle",delay:.42,vol:.08}),He(1568,.7,{type:"sine",delay:.42,vol:.04})},jolt(){He(220,.06,{type:"square",vol:.05}),He(150,.08,{type:"triangle",vol:.06,delay:.03})},thud(){He(110,.15,{type:"sine",slideTo:60,vol:.12})},untie(){He(700,.3,{type:"sine",slideTo:1400,vol:.05})},pull(){He(260,.7,{type:"sine",slideTo:900,vol:.05}),He(520,.5,{type:"triangle",slideTo:1500,vol:.02,delay:.15})},paper(){Nu(.28,{freq:3200,q:.7,vol:.1}),Nu(.18,{freq:1800,q:1.2,vol:.06,delay:.12})},sparkle(){[1568,2093,2637,3136].forEach((n,t)=>He(n,.25,{type:"sine",delay:t*.07,vol:.035}))}};let Us=null;function bs(){try{if(typeof navigator.vibrate=="function"){navigator.vibrate(12);return}if(!Us){const n=document.createElement("input");n.type="checkbox",n.setAttribute("switch",""),n.id="__haptic_switch",n.style.display="none",Us=document.createElement("label"),Us.htmlFor=n.id,Us.style.display="none",document.body.append(n,Us)}Us.click()}catch{}}const Mp="/electronic-anniversary-celeration/birthday-2026/assets/horse-carriage-BJOckeEo.png",c_=180/414,h_=bo({__name:"HorseCarriage",props:{size:{}},setup(n){const t=n;return(e,i)=>(an(),jn("span",{class:"emblem","aria-hidden":"true",style:yo({width:`${t.size??80}px`,height:`${(t.size??80)*c_}px`,"--emblem":`url(${bi(Mp)})`})},null,4))}}),ja=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},yp=ja(h_,[["__scopeId","data-v-a4478dea"]]),u_={class:"intro leather-bg"},f_={class:"est"},d_={class:"hang"},p_={class:"tag"},m_={class:"tag-title wordmark"},g_={class:"tag-age wordmark brass-text"},__={class:"slot-wrap"},v_={class:"coin-clip"},x_=["disabled"],Fu=1e3,M_=bo({__name:"IntroView",emits:["start"],setup(n,{emit:t}){const e=t,i=un(!1),s=un(!1);function r(){i.value||(sr(),bs(),i.value=!0,setTimeout(()=>{re.coin(),bs(),s.value=!0},Fu*.9),setTimeout(()=>e("start"),Fu+550))}return(o,a)=>(an(),jn("main",u_,[ee("p",f_,wn(bi(Pe).intro.est),1),ee("div",d_,[a[1]||(a[1]=ee("div",{class:"chain"},null,-1)),ee("div",p_,[a[0]||(a[0]=ee("span",{class:"grommet"},null,-1)),ee("span",m_,wn(bi(Pe).intro.title),1),ee("span",g_,wn(bi(Pe).intro.age),1)])]),ee("div",__,[ee("div",v_,[ee("div",{class:Vi(["coin-float",{paused:i.value}])},[ee("button",{class:Vi(["coin",{in:i.value}]),disabled:i.value,"aria-label":"投幣開始",onClick:r},[Oe(yp,{size:50})],10,x_)],2)]),ee("div",{class:Vi(["slot",{hit:s.value}])},[...a[2]||(a[2]=[ee("div",{class:"slot-hole"},null,-1)])],2)])]))}}),y_=ja(M_,[["__scopeId","data-v-bf951cdd"]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _h="170",S_=0,Ou=1,b_=2,Sp=1,vh=2,_i=3,ji=0,Ge=1,_n=2,Wi=0,rr=1,fc=2,zu=3,Bu=4,w_=5,ps=100,E_=101,T_=102,A_=103,C_=104,R_=200,P_=201,L_=202,I_=203,dc=204,pc=205,D_=206,U_=207,N_=208,F_=209,O_=210,z_=211,B_=212,H_=213,k_=214,mc=0,gc=1,_c=2,ur=3,vc=4,xc=5,Mc=6,yc=7,bp=0,V_=1,G_=2,Xi=0,W_=1,X_=2,q_=3,xh=4,Y_=5,$_=6,j_=7,wp=300,fr=301,dr=302,Sc=303,bc=304,Za=306,ws=1e3,_s=1001,wc=1002,kn=1003,Z_=1004,Do=1005,Kn=1006,xl=1007,vs=1008,Ei=1009,Ep=1010,Tp=1011,uo=1012,Mh=1013,Es=1014,yi=1015,Eo=1016,yh=1017,Sh=1018,pr=1020,Ap=35902,Cp=1021,Rp=1022,On=1023,Pp=1024,Lp=1025,or=1026,mr=1027,Ip=1028,bh=1029,Dp=1030,wh=1031,Eh=1033,da=33776,pa=33777,ma=33778,ga=33779,Ec=35840,Tc=35841,Ac=35842,Cc=35843,Rc=36196,Pc=37492,Lc=37496,Ic=37808,Dc=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,zc=37814,Bc=37815,Hc=37816,kc=37817,Vc=37818,Gc=37819,Wc=37820,Xc=37821,_a=36492,qc=36494,Yc=36495,Up=36283,$c=36284,jc=36285,Zc=36286,K_=3200,J_=3201,Np=0,Q_=1,Hi="",Se="srgb",xr="srgb-linear",Ka="linear",pe="srgb",Ns=7680,Hu=519,tv=512,ev=513,nv=514,Fp=515,iv=516,sv=517,rv=518,ov=519,ku=35044,Vu="300 es",Si=2e3,Pa=2001;class Mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gu=1234567;const jr=Math.PI/180,gr=180/Math.PI;function Ps(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Ve(n,t,e){return Math.max(t,Math.min(e,n))}function Th(n,t){return(n%t+t)%t}function av(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lv(n,t,e){return n!==t?(e-n)/(t-n):0}function Zr(n,t,e){return(1-e)*n+e*t}function cv(n,t,e,i){return Zr(n,t,1-Math.exp(-e*i))}function hv(n,t=1){return t-Math.abs(Th(n,t*2)-t)}function uv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function fv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pv(n,t){return n+Math.random()*(t-n)}function mv(n){return n*(.5-Math.random())}function gv(n){n!==void 0&&(Gu=n);let t=Gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _v(n){return n*jr}function vv(n){return n*gr}function xv(n){return(n&n-1)===0&&n!==0}function Mv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sv(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Jn={DEG2RAD:jr,RAD2DEG:gr,generateUUID:Ps,clamp:Ve,euclideanModulo:Th,mapLinear:av,inverseLerp:lv,lerp:Zr,damp:cv,pingpong:hv,smoothstep:uv,smootherstep:fv,randInt:dv,randFloat:pv,randFloatSpread:mv,seededRandom:gv,degToRad:_v,radToDeg:vv,isPowerOfTwo:xv,ceilPowerOfTwo:Mv,floorPowerOfTwo:yv,setQuaternionFromProperEuler:Sv,normalize:en,denormalize:tr};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,i,s,r,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],y=s[4],v=s[7],U=s[2],P=s[5],L=s[8];return r[0]=o*_+a*b+l*U,r[3]=o*m+a*y+l*P,r[6]=o*p+a*v+l*L,r[1]=c*_+h*b+u*U,r[4]=c*m+h*y+u*P,r[7]=c*p+h*v+u*L,r[2]=f*_+d*b+g*U,r[5]=f*m+d*y+g*P,r[8]=f*p+d*v+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ml=new qt;function Op(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bv(){const n=fo("canvas");return n.style.display="block",n}const Wu={};function Hr(n){n in Wu||(Wu[n]=!0,console.warn(n))}function wv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ev(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=wi(n.r),n.g=wi(n.g),n.b=wi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=ar(n.r),n.g=ar(n.g),n.b=ar(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Hi?Ka:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Xu=[.64,.33,.3,.6,.15,.06],qu=[.2126,.7152,.0722],Yu=[.3127,.329],$u=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[xr]:{primaries:Xu,whitePoint:Yu,transfer:Ka,toXYZ:$u,fromXYZ:ju,luminanceCoefficients:qu,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:Xu,whitePoint:Yu,transfer:pe,toXYZ:$u,fromXYZ:ju,luminanceCoefficients:qu,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});let Fs;class Av{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=fo("canvas")),Fs.width=t.width,Fs.height=t.height;const i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wi(e[i]/255)*255):e[i]=wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cv=0;class zp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Av.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rv=0;class Ke extends Mr{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,i=_s,s=_s,r=Kn,o=vs,a=On,l=Ei,c=Ke.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Ps(),this.name="",this.source=new zp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=wp;Ke.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,i=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(d+1)/2,U=(p+1)/2,P=(h+f)/4,L=(u+_)/4,A=(g+m)/4;return y>v&&y>U?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=P/i,r=L/i):v>U?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=A/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=L/r,s=A/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pv extends Mr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ts extends Pv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Bp extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lv extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*_,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const U=Math.sqrt(y),P=Math.atan2(U,p*b);m=Math.sin(m*P)/U,a=Math.sin(a*P)/U}const v=a*b;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sl=new D,Zu=new ti;class yr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),No.subVectors(this.max,Rr),Os.subVectors(t.a,Rr),zs.subVectors(t.b,Rr),Bs.subVectors(t.c,Rr),Pi.subVectors(zs,Os),Li.subVectors(Bs,zs),ss.subVectors(Os,Bs);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-ss.z,ss.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,ss.z,0,-ss.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-ss.y,ss.x,0];return!bl(e,Os,zs,Bs,No)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,Os,zs,Bs,No))?!1:(Fo.crossVectors(Pi,Li),e=[Fo.x,Fo.y,Fo.z],bl(e,Os,zs,Bs,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ui=[new D,new D,new D,new D,new D,new D,new D,new D],Ln=new D,Uo=new yr,Os=new D,zs=new D,Bs=new D,Pi=new D,Li=new D,ss=new D,Rr=new D,No=new D,Fo=new D,rs=new D;function bl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){rs.fromArray(n,r);const a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Iv=new yr,Pr=new D,wl=new D;class Ja{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Iv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);const e=Pr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(wl)),this.expandByPoint(Pr.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new D,El=new D,Oo=new D,Ii=new D,Tl=new D,zo=new D,Al=new D;class Ah{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){El.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(El);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Oo),a=Ii.dot(this.direction),l=-Ii.dot(Oo),c=Ii.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(El).addScaledVector(Oo,f),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){Tl.subVectors(e,t),zo.subVectors(i,t),Al.crossVectors(Tl,zo);let o=this.direction.dot(Al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);const l=a*this.direction.dot(zo.crossVectors(Ii,zo));if(l<0)return null;const c=a*this.direction.dot(Tl.cross(Ii));if(c<0||l+c>o)return null;const h=-a*Ii.dot(Al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dv,t,Uv)}lookAt(t,e,i){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Di.crossVectors(i,dn),Di.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Di.crossVectors(i,dn)),Di.normalize(),Bo.crossVectors(dn,Di),s[0]=Di.x,s[4]=Bo.x,s[8]=dn.x,s[1]=Di.y,s[5]=Bo.y,s[9]=dn.y,s[2]=Di.z,s[6]=Bo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],y=i[7],v=i[11],U=i[15],P=s[0],L=s[4],A=s[8],S=s[12],M=s[1],T=s[5],N=s[9],k=s[13],V=s[2],Q=s[6],q=s[10],rt=s[14],G=s[3],ht=s[7],dt=s[11],gt=s[15];return r[0]=o*P+a*M+l*V+c*G,r[4]=o*L+a*T+l*Q+c*ht,r[8]=o*A+a*N+l*q+c*dt,r[12]=o*S+a*k+l*rt+c*gt,r[1]=h*P+u*M+f*V+d*G,r[5]=h*L+u*T+f*Q+d*ht,r[9]=h*A+u*N+f*q+d*dt,r[13]=h*S+u*k+f*rt+d*gt,r[2]=g*P+_*M+m*V+p*G,r[6]=g*L+_*T+m*Q+p*ht,r[10]=g*A+_*N+m*q+p*dt,r[14]=g*S+_*k+m*rt+p*gt,r[3]=b*P+y*M+v*V+U*G,r[7]=b*L+y*T+v*Q+U*ht,r[11]=b*A+y*N+v*q+U*dt,r[15]=b*S+y*k+v*rt+U*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,y=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,U=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,P=e*b+i*y+s*v+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=b*L,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*L,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*L,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*L,t[4]=y*L,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*L,t[8]=v*L,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*L,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*L,t[12]=U*L,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*L,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*L,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*L,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=l*c,y=l*h,v=l*u,U=i.x,P=i.y,L=i.z;return s[0]=(1-(_+p))*U,s[1]=(d+v)*U,s[2]=(g-y)*U,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+p))*P,s[6]=(m+b)*P,s[7]=0,s[8]=(g+y)*L,s[9]=(m-b)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Hs.set(s[0],s[1],s[2]).length();const o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/r,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Si){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(a===Si)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Pa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h;let g,_;if(a===Si)g=(o+r)*u,_=-2*u;else if(a===Pa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Hs=new D,In=new ge,Dv=new D(0,0,0),Uv=new D(1,1,1),Di=new D,Bo=new D,dn=new D,Ku=new ge,Ju=new ti;class xn{constructor(t=0,e=0,i=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nv=0;const Qu=new D,ks=new ti,di=new ge,Ho=new D,Lr=new D,Fv=new D,Ov=new ti,tf=new D(1,0,0),ef=new D(0,1,0),nf=new D(0,0,1),sf={type:"added"},zv={type:"removed"},Vs={type:"childadded",child:null},Cl={type:"childremoved",child:null};class Ue extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new D,e=new xn,i=new ti,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new qt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ho.copy(t):Ho.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Lr,Ho,this.up):di.lookAt(Ho,Lr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(di),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zv),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Fv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Ov,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new D(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new D,pi=new D,Rl=new D,mi=new D,Gs=new D,Ws=new D,rf=new D,Pl=new D,Ll=new D,Il=new D,Dl=new me,Ul=new me,Nl=new me;class Fn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),pi.subVectors(i,e),Rl.subVectors(t,e);const o=Dn.dot(Dn),a=Dn.dot(pi),l=Dn.dot(Rl),c=pi.dot(pi),h=pi.dot(Rl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Dl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,i),Nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),pi.subVectors(t,e),Dn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Dn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Gs.subVectors(s,i),Ws.subVectors(r,i),Pl.subVectors(t,i);const l=Gs.dot(Pl),c=Ws.dot(Pl);if(l<=0&&c<=0)return e.copy(i);Ll.subVectors(t,s);const h=Gs.dot(Ll),u=Ws.dot(Ll);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Gs,o);Il.subVectors(t,r);const d=Gs.dot(Il),g=Ws.dot(Il);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ws,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return rf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(rf,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Th(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fl(o,r,t+1/3),this.g=Fl(o,r,t),this.b=Fl(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const i=Hp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ie.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ve(Ye.r*255,0,255))*65536+Math.round(Ve(Ye.g*255,0,255))*256+Math.round(Ve(Ye.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ye.copy(this),e);const i=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Se){ie.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,s=Ye.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ko);const i=Zr(Ui.h,ko.h,e),s=Zr(Ui.s,ko.s,e),r=Zr(Ui.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Jt;Jt.NAMES=Hp;let Bv=0;class Sr extends Mr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Ps(),this.name="",this.blending=rr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dc&&(i.blendSrc=this.blendSrc),this.blendDst!==pc&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class En extends Sr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new D,Vo=new vt;class Je{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=tr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ku&&(t.usage=this.usage),t}}class kp extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Vp extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Qt extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Hv=0;const Sn=new ge,Ol=new Ue,Xs=new D,pn=new yr,Ir=new yr,ke=new D;class Ie extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?Vp:kp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ja);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(pn.min,Ir.min),pn.expandByPoint(ke),ke.addVectors(pn.max,Ir.max),pn.expandByPoint(ke)):(pn.expandByPoint(Ir.min),pn.expandByPoint(Ir.max))}pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ke.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),ke.add(Xs)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;const c=new D,h=new D,u=new D,f=new vt,d=new vt,g=new vt,_=new D,m=new D;function p(A,S,M){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[A].add(_),a[S].add(_),a[M].add(_),l[A].add(m),l[S].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,S=b.length;A<S;++A){const M=b[A],T=M.start,N=M.count;for(let k=T,V=T+N;k<V;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new D,v=new D,U=new D,P=new D;function L(A){U.fromBufferAttribute(s,A),P.copy(U);const S=a[A];y.copy(S),y.sub(U.multiplyScalar(U.dot(S))).normalize(),v.crossVectors(P,S);const T=v.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,T)}for(let A=0,S=b.length;A<S;++A){const M=b[A],T=M.start,N=M.count;for(let k=T,V=T+N;k<V;k+=3)L(t.getX(k+0)),L(t.getX(k+1)),L(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Je(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const of=new ge,os=new Ah,Go=new Ja,af=new D,Wo=new D,Xo=new D,qo=new D,zl=new D,Yo=new D,lf=new D,$o=new D;class yt extends Ue{constructor(t=new Ie,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(zl.fromBufferAttribute(u,t),o?Yo.addScaledVector(zl,h):Yo.addScaledVector(zl.sub(e),h))}e.add(Yo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Go.containsPoint(os.origin)===!1&&(os.intersectSphere(Go,af)===null||os.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(of.copy(r).invert(),os.copy(t.ray).applyMatrix4(of),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,U=y;v<U;v+=3){const P=a.getX(v),L=a.getX(v+1),A=a.getX(v+2);s=jo(this,p,t,i,c,h,u,P,L,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=jo(this,o,t,i,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,U=y;v<U;v+=3){const P=v,L=v+1,A=v+2;s=jo(this,p,t,i,c,h,u,P,L,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,y=m+1,v=m+2;s=jo(this,o,t,i,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function kv(n,t,e,i,s,r,o,a){let l;if(t.side===Ge?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ji,a),l===null)return null;$o.copy(a),$o.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:n}}function jo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Wo),n.getVertexPosition(l,Xo),n.getVertexPosition(c,qo);const h=kv(n,t,e,i,Wo,Xo,qo,lf);if(h){const u=new D;Fn.getBarycoord(lf,Wo,Xo,qo,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,l,c,u,new vt)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};Fn.getNormal(Wo,Xo,qo,f.normal),h.face=f,h.barycoord=u}return h}class te extends Ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(_,m,p,b,y,v,U,P,L,A,S){const M=v/L,T=U/A,N=v/2,k=U/2,V=P/2,Q=L+1,q=A+1;let rt=0,G=0;const ht=new D;for(let dt=0;dt<q;dt++){const gt=dt*T-k;for(let St=0;St<Q;St++){const Bt=St*M-N;ht[_]=Bt*b,ht[m]=gt*y,ht[p]=V,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[p]=P>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(St/L),u.push(1-dt/A),rt+=1}}for(let dt=0;dt<A;dt++)for(let gt=0;gt<L;gt++){const St=f+gt+Q*dt,Bt=f+gt+Q*(dt+1),it=f+(gt+1)+Q*(dt+1),mt=f+(gt+1)+Q*dt;l.push(St,Bt,mt),l.push(Bt,it,mt),G+=6}a.addGroup(d,G,S),d+=G,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _r(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){const t={};for(let e=0;e<n.length;e++){const i=_r(n[e]);for(const s in i)t[s]=i[s]}return t}function Vv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Gv={clone:_r,merge:sn};var Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends Sr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wp extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new D,cf=new vt,hf=new vt;class on extends Wp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qs=-90,Ys=1;class qv extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(qs,Ys,t,e);s.layers=this.layers,this.add(s);const r=new on(qs,Ys,t,e);r.layers=this.layers,this.add(r);const o=new on(qs,Ys,t,e);o.layers=this.layers,this.add(o);const a=new on(qs,Ys,t,e);a.layers=this.layers,this.add(a);const l=new on(qs,Ys,t,e);l.layers=this.layers,this.add(l);const c=new on(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xp extends Ke{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:fr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yv extends Ts{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new te(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:Wi});r.uniforms.tEquirect.value=e;const o=new yt(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=Kn),new qv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Bl=new D,$v=new D,jv=new qt;class us{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Bl.subVectors(i,e).cross($v.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||jv.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new Ja,Zo=new D;class Rh{constructor(t=new us,e=new us,i=new us,s=new us,r=new us,o=new us){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-d,v-p).normalize(),i[1].setComponents(l+r,f+c,m+d,v+p).normalize(),i[2].setComponents(l+o,f+h,m+g,v+b).normalize(),i[3].setComponents(l-o,f-h,m-g,v-b).normalize(),i[4].setComponents(l-a,f-u,m-_,v-y).normalize(),e===Si)i[5].setComponents(l+a,f+u,m+_,v+y).normalize();else if(e===Pa)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zv(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Fe extends Ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*f-o;for(let y=0;y<c;y++){const v=y*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const y=b+c*p,v=b+c*(p+1),U=b+1+c*(p+1),P=b+1+c*p;d.push(y,v,P),d.push(v,U,P)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}var Kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ux=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Gx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,oM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,MM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,TM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,DM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,UM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,NM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,FM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,HM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,WM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,XM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ZM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ry=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,py=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,my=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_y=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,by=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ry=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Kv,alphahash_pars_fragment:Jv,alphamap_fragment:Qv,alphamap_pars_fragment:tx,alphatest_fragment:ex,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:sx,batching_pars_vertex:rx,batching_vertex:ox,begin_vertex:ax,beginnormal_vertex:lx,bsdfs:cx,iridescence_fragment:hx,bumpmap_pars_fragment:ux,clipping_planes_fragment:fx,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:px,clipping_planes_vertex:mx,color_fragment:gx,color_pars_fragment:_x,color_pars_vertex:vx,color_vertex:xx,common:Mx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:bx,displacementmap_vertex:wx,emissivemap_fragment:Ex,emissivemap_pars_fragment:Tx,colorspace_fragment:Ax,colorspace_pars_fragment:Cx,envmap_fragment:Rx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Ux,fog_pars_vertex:Nx,fog_fragment:Fx,fog_pars_fragment:Ox,gradientmap_pars_fragment:zx,lightmap_pars_fragment:Bx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:kx,lights_pars_begin:Vx,lights_toon_fragment:Wx,lights_toon_pars_fragment:Xx,lights_phong_fragment:qx,lights_phong_pars_fragment:Yx,lights_physical_fragment:$x,lights_physical_pars_fragment:jx,lights_fragment_begin:Zx,lights_fragment_maps:Kx,lights_fragment_end:Jx,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:tM,logdepthbuf_pars_vertex:eM,logdepthbuf_vertex:nM,map_fragment:iM,map_pars_fragment:sM,map_particle_fragment:rM,map_particle_pars_fragment:oM,metalnessmap_fragment:aM,metalnessmap_pars_fragment:lM,morphinstance_vertex:cM,morphcolor_vertex:hM,morphnormal_vertex:uM,morphtarget_pars_vertex:fM,morphtarget_vertex:dM,normal_fragment_begin:pM,normal_fragment_maps:mM,normal_pars_fragment:gM,normal_pars_vertex:_M,normal_vertex:vM,normalmap_pars_fragment:xM,clearcoat_normal_fragment_begin:MM,clearcoat_normal_fragment_maps:yM,clearcoat_pars_fragment:SM,iridescence_pars_fragment:bM,opaque_fragment:wM,packing:EM,premultiplied_alpha_fragment:TM,project_vertex:AM,dithering_fragment:CM,dithering_pars_fragment:RM,roughnessmap_fragment:PM,roughnessmap_pars_fragment:LM,shadowmap_pars_fragment:IM,shadowmap_pars_vertex:DM,shadowmap_vertex:UM,shadowmask_pars_fragment:NM,skinbase_vertex:FM,skinning_pars_vertex:OM,skinning_vertex:zM,skinnormal_vertex:BM,specularmap_fragment:HM,specularmap_pars_fragment:kM,tonemapping_fragment:VM,tonemapping_pars_fragment:GM,transmission_fragment:WM,transmission_pars_fragment:XM,uv_pars_fragment:qM,uv_pars_vertex:YM,uv_vertex:$M,worldpos_vertex:jM,background_vert:ZM,background_frag:KM,backgroundCube_vert:JM,backgroundCube_frag:QM,cube_vert:ty,cube_frag:ey,depth_vert:ny,depth_frag:iy,distanceRGBA_vert:sy,distanceRGBA_frag:ry,equirect_vert:oy,equirect_frag:ay,linedashed_vert:ly,linedashed_frag:cy,meshbasic_vert:hy,meshbasic_frag:uy,meshlambert_vert:fy,meshlambert_frag:dy,meshmatcap_vert:py,meshmatcap_frag:my,meshnormal_vert:gy,meshnormal_frag:_y,meshphong_vert:vy,meshphong_frag:xy,meshphysical_vert:My,meshphysical_frag:yy,meshtoon_vert:Sy,meshtoon_frag:by,points_vert:wy,points_frag:Ey,shadow_vert:Ty,shadow_frag:Ay,sprite_vert:Cy,sprite_frag:Ry},Mt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Yn={basic:{uniforms:sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:sn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:sn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:sn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:sn([Mt.points,Mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:sn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:sn([Mt.common,Mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:sn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:sn([Mt.sprite,Mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:sn([Mt.common,Mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:sn([Mt.lights,Mt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Yn.physical={uniforms:sn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Ko={r:0,b:0,g:0},ls=new xn,Py=new ge;function Ly(n,t,e,i,s,r,o){const a=new Jt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function _(b){let y=!1;const v=g(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===Za)?(h===void 0&&(h=new yt(new te(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:_r(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(y.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(ls)),h.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new yt(new Fe(2,2),new Zi({name:"BackgroundMaterial",uniforms:_r(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Ko,Gp(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m}}function Iy(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,T,N,k,V){let Q=!1;const q=u(k,N,T);r!==q&&(r=q,c(r.object)),Q=d(M,k,N,V),Q&&g(M,k,N,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(M,T,N,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,T,N){const k=N.wireframe===!0;let V=i[M.id];V===void 0&&(V={},i[M.id]=V);let Q=V[T.id];Q===void 0&&(Q={},V[T.id]=Q);let q=Q[k];return q===void 0&&(q=f(l()),Q[k]=q),q}function f(M){const T=[],N=[],k=[];for(let V=0;V<e;V++)T[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,T,N,k){const V=r.attributes,Q=T.attributes;let q=0;const rt=N.getAttributes();for(const G in rt)if(rt[G].location>=0){const dt=V[G];let gt=Q[G];if(gt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),dt===void 0||dt.attribute!==gt||gt&&dt.data!==gt.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function g(M,T,N,k){const V={},Q=T.attributes;let q=0;const rt=N.getAttributes();for(const G in rt)if(rt[G].location>=0){let dt=Q[G];dt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));const gt={};gt.attribute=dt,dt&&dt.data&&(gt.data=dt.data),V[G]=gt,q++}r.attributes=V,r.attributesNum=q,r.index=k}function _(){const M=r.newAttributes;for(let T=0,N=M.length;T<N;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){const N=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;N[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),V[M]!==T&&(n.vertexAttribDivisor(M,T),V[M]=T)}function b(){const M=r.newAttributes,T=r.enabledAttributes;for(let N=0,k=T.length;N<k;N++)T[N]!==M[N]&&(n.disableVertexAttribArray(N),T[N]=0)}function y(M,T,N,k,V,Q,q){q===!0?n.vertexAttribIPointer(M,T,N,V,Q):n.vertexAttribPointer(M,T,N,k,V,Q)}function v(M,T,N,k){_();const V=k.attributes,Q=N.getAttributes(),q=T.defaultAttributeValues;for(const rt in Q){const G=Q[rt];if(G.location>=0){let ht=V[rt];if(ht===void 0&&(rt==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),rt==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){const dt=ht.normalized,gt=ht.itemSize,St=t.get(ht);if(St===void 0)continue;const Bt=St.buffer,it=St.type,mt=St.bytesPerElement,Tt=it===n.INT||it===n.UNSIGNED_INT||ht.gpuType===Mh;if(ht.isInterleavedBufferAttribute){const pt=ht.data,Lt=pt.stride,Ot=ht.offset;if(pt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<G.locationSize;Dt++)p(G.location+Dt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Dt=0;Dt<G.locationSize;Dt++)m(G.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let Dt=0;Dt<G.locationSize;Dt++)y(G.location+Dt,gt/G.locationSize,it,dt,Lt*mt,(Ot+gt/G.locationSize*Dt)*mt,Tt)}else{if(ht.isInstancedBufferAttribute){for(let pt=0;pt<G.locationSize;pt++)p(G.location+pt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let pt=0;pt<G.locationSize;pt++)m(G.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let pt=0;pt<G.locationSize;pt++)y(G.location+pt,gt/G.locationSize,it,dt,gt*mt,gt/G.locationSize*pt*mt,Tt)}}else if(q!==void 0){const dt=q[rt];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(G.location,dt);break;case 3:n.vertexAttrib3fv(G.location,dt);break;case 4:n.vertexAttrib4fv(G.location,dt);break;default:n.vertexAttrib1fv(G.location,dt)}}}}b()}function U(){A();for(const M in i){const T=i[M];for(const N in T){const k=T[N];for(const V in k)h(k[V].object),delete k[V];delete T[N]}delete i[M]}}function P(M){if(i[M.id]===void 0)return;const T=i[M.id];for(const N in T){const k=T[N];for(const V in k)h(k[V].object),delete k[V];delete T[N]}delete i[M.id]}function L(M){for(const T in i){const N=i[T];if(N[M.id]===void 0)continue;const k=N[M.id];for(const V in k)h(k[V].object),delete k[V];delete N[M.id]}}function A(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Dy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Uy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==On&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const A=L===Eo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ei&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==yi&&!A)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:U,maxSamples:P}}function Ny(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new us,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:i,y=b*4;let v=p.clippingState||null;l.value=v,v=h(g,f,y,d);for(let U=0;U!==y;++U)v[U]=e[U];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Fy(n){let t=new WeakMap;function e(o,a){return a===Sc?o.mapping=fr:a===bc&&(o.mapping=dr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sc||a===bc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Yv(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Yp extends Wp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const er=4,uf=[.125,.215,.35,.446,.526,.582],ms=20,Hl=new Yp,ff=new Jt;let kl=null,Vl=0,Gl=0,Wl=!1;const fs=(1+Math.sqrt(5))/2,$s=1/fs,df=[new D(-fs,$s,0),new D(fs,$s,0),new D(-$s,0,fs),new D($s,0,fs),new D(0,fs,-$s),new D(0,fs,$s),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class La{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,Vl,Gl),this._renderer.xr.enabled=Wl,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fr||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Eo,format:On,colorSpace:xr,depthBuffer:!1},s=pf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oy(r)),this._blurMaterial=zy(r,t,e)}return s}_compileMaterial(t){const e=new yt(this._lodPlanes[0],t);this._renderer.compile(e,Hl)}_sceneToCubeUV(t,e,i,s){const a=new on(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ff),h.toneMapping=Xi,h.autoClear=!1;const d=new En({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new yt(new te,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(ff),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;Jo(s,b*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===fr||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Jo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=df[(s-r-1)%df.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new yt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ms-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ms;m>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);const p=[];let b=0;for(let L=0;L<ms;++L){const A=L/_,S=Math.exp(-A*A/2);p.push(S),L===0?b+=S:L<m&&(b+=2*S)}for(let L=0;L<p.length;L++)p[L]=p[L]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const v=this._sizeLods[s],U=3*v*(s>y-er?s-y+er:0),P=4*(this._cubeSize-v);Jo(e,U,P,3*v,2*v),l.setRenderTarget(e),l.render(u,Hl)}}function Oy(n){const t=[],e=[],i=[];let s=n;const r=n-er+1+uf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-er?l=uf[o-n+er-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let P=0;P<d;P++){const L=P%3*2/3-1,A=P>2?0:-1,S=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];b.set(S,_*g*P),y.set(f,m*g*P);const M=[P,P,P,P,P,P];v.set(M,p*g*P)}const U=new Ie;U.setAttribute("position",new Je(b,_)),U.setAttribute("uv",new Je(y,m)),U.setAttribute("faceIndex",new Je(v,p)),t.push(U),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function pf(n,t,e){const i=new Ts(n,t,e);return i.texture.mapping=Za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function zy(n,t,e){const i=new Float32Array(ms),s=new D(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function mf(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function gf(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function By(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sc||l===bc,h=l===fr||l===dr;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new La(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new La(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Hy(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ky(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let y=0,v=b.length;y<v;y+=3){const U=b[y+0],P=b[y+1],L=b[y+2];f.push(U,P,P,L,L,U)}}else if(g!==void 0){const b=g.array;_=g.version;for(let y=0,v=b.length/3-1;y<v;y+=3){const U=y+0,P=y+1,L=y+2;f.push(U,P,P,L,L,U)}}else return;const m=new(Op(f)?Vp:kp)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vy(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gy(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wy(n,t,e){const i=new WeakMap,s=new me;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let S=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,U=1;v>t.maxTextureSize&&(U=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const P=new Float32Array(v*U*4*u),L=new Bp(P,v,U,u);L.type=yi,L.needsUpdate=!0;const A=y*4;for(let M=0;M<u;M++){const T=m[M],N=p[M],k=b[M],V=v*U*4*M;for(let Q=0;Q<T.count;Q++){const q=Q*A;d===!0&&(s.fromBufferAttribute(T,Q),P[V+q+0]=s.x,P[V+q+1]=s.y,P[V+q+2]=s.z,P[V+q+3]=0),g===!0&&(s.fromBufferAttribute(N,Q),P[V+q+4]=s.x,P[V+q+5]=s.y,P[V+q+6]=s.z,P[V+q+7]=0),_===!0&&(s.fromBufferAttribute(k,Q),P[V+q+8]=s.x,P[V+q+9]=s.y,P[V+q+10]=s.z,P[V+q+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new vt(v,U)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Xy(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class $p extends Ke{constructor(t,e,i,s,r,o,a,l,c,h=or){if(h!==or&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===or&&(i=Es),i===void 0&&h===mr&&(i=pr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jp=new Ke,_f=new $p(1,1),Zp=new Bp,Kp=new Lv,Jp=new Xp,vf=[],xf=[],Mf=new Float32Array(16),yf=new Float32Array(9),Sf=new Float32Array(4);function br(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qa(n,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function $y(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function jy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function Zy(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;Sf.set(i),n.uniformMatrix2fv(this.addr,!1,Sf),Be(e,i)}}function Ky(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;yf.set(i),n.uniformMatrix3fv(this.addr,!1,yf),Be(e,i)}}function Jy(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),Be(e,i)}}function Qy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function eS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function nS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function iS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function rS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function oS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function aS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_f.compareFunction=Fp,r=_f):r=jp,e.setTexture2D(t||r,s)}function lS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kp,s)}function cS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Jp,s)}function hS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zp,s)}function uS(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return $y;case 35666:return jy;case 35674:return Zy;case 35675:return Ky;case 35676:return Jy;case 5124:case 35670:return Qy;case 35667:case 35671:return tS;case 35668:case 35672:return eS;case 35669:case 35673:return nS;case 5125:return iS;case 36294:return sS;case 36295:return rS;case 36296:return oS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return lS;case 35680:case 36300:case 36308:case 36293:return cS;case 36289:case 36303:case 36311:case 36292:return hS}}function fS(n,t){n.uniform1fv(this.addr,t)}function dS(n,t){const e=br(t,this.size,2);n.uniform2fv(this.addr,e)}function pS(n,t){const e=br(t,this.size,3);n.uniform3fv(this.addr,e)}function mS(n,t){const e=br(t,this.size,4);n.uniform4fv(this.addr,e)}function gS(n,t){const e=br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _S(n,t){const e=br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vS(n,t){const e=br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xS(n,t){n.uniform1iv(this.addr,t)}function MS(n,t){n.uniform2iv(this.addr,t)}function yS(n,t){n.uniform3iv(this.addr,t)}function SS(n,t){n.uniform4iv(this.addr,t)}function bS(n,t){n.uniform1uiv(this.addr,t)}function wS(n,t){n.uniform2uiv(this.addr,t)}function ES(n,t){n.uniform3uiv(this.addr,t)}function TS(n,t){n.uniform4uiv(this.addr,t)}function AS(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jp,r[o])}function CS(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kp,r[o])}function RS(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jp,r[o])}function PS(n,t,e){const i=this.cache,s=t.length,r=Qa(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zp,r[o])}function LS(n){switch(n){case 5126:return fS;case 35664:return dS;case 35665:return pS;case 35666:return mS;case 35674:return gS;case 35675:return _S;case 35676:return vS;case 5124:case 35670:return xS;case 35667:case 35671:return MS;case 35668:case 35672:return yS;case 35669:case 35673:return SS;case 5125:return bS;case 36294:return wS;case 36295:return ES;case 36296:return TS;case 35678:case 36198:case 36298:case 36306:case 35682:return AS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return PS}}class IS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uS(e.type)}}class DS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=LS(e.type)}}class US{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Xl=/(\w+)(\])?(\[|\.)?/g;function bf(n,t){n.seq.push(t),n.map[t.id]=t}function NS(n,t,e){const i=n.name,s=i.length;for(Xl.lastIndex=0;;){const r=Xl.exec(i),o=Xl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bf(e,c===void 0?new IS(a,n,t):new DS(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new US(a),bf(e,u)),e=u}}}class va{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);NS(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function wf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const FS=37297;let OS=0;function zS(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Ef=new qt;function BS(n){ie._getMatrix(Ef,ie.workingColorSpace,n);const t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Ka:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zS(n.getShaderSource(t),o)}else return s}function HS(n,t){const e=BS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kS(n,t){let e;switch(t){case W_:e="Linear";break;case X_:e="Reinhard";break;case q_:e="Cineon";break;case xh:e="ACESFilmic";break;case $_:e="AgX";break;case j_:e="Neutral";break;case Y_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qo=new D;function VS(){ie.getLuminanceCoefficients(Qo);const n=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function WS(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function XS(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function kr(n){return n!==""}function Af(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(qS,$S)}const YS=new Map;function $S(n,t){let e=Yt[t];if(e===void 0){const i=YS.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}const jS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(n){return n.replace(jS,ZS)}function ZS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function KS(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===vh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function JS(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case dr:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function QS(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case dr:t="ENVMAP_MODE_REFRACTION";break}return t}function tb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bp:t="ENVMAP_BLENDING_MULTIPLY";break;case V_:t="ENVMAP_BLENDING_MIX";break;case G_:t="ENVMAP_BLENDING_ADD";break}return t}function eb(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function nb(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=KS(e),c=JS(e),h=QS(e),u=tb(e),f=eb(e),d=GS(e),g=WS(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Xi?kS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,HS("linearToOutputTexel",e.outputColorSpace),VS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=Kc(o),o=Af(o,e),o=Cf(o,e),a=Kc(a),a=Af(a,e),a=Cf(a,e),o=Rf(o),a=Rf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=b+m+o,v=b+p+a,U=wf(s,s.VERTEX_SHADER,y),P=wf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,U),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(T){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(U).trim(),V=s.getShaderInfoLog(P).trim();let Q=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,U,P);else{const rt=Tf(s,U,"vertex"),G=Tf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+rt+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||V==="")&&(q=!1);q&&(T.diagnostics={runnable:Q,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(U),s.deleteShader(P),A=new va(s,_),S=XS(s,_)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,FS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=OS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=P,this}let ib=0;class sb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new rb(t),e.set(t,i)),i}}class rb{constructor(t){this.id=ib++,this.code=t,this.usedTimes=0}}function ob(n,t,e,i,s,r,o){const a=new Ch,l=new sb,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,T,N,k){const V=N.fog,Q=k.geometry,q=S.isMeshStandardMaterial?N.environment:null,rt=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),G=rt&&rt.mapping===Za?rt.image.height:null,ht=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gt=dt!==void 0?dt.length:0;let St=0;Q.morphAttributes.position!==void 0&&(St=1),Q.morphAttributes.normal!==void 0&&(St=2),Q.morphAttributes.color!==void 0&&(St=3);let Bt,it,mt,Tt;if(ht){const fe=Yn[ht];Bt=fe.vertexShader,it=fe.fragmentShader}else Bt=S.vertexShader,it=S.fragmentShader,l.update(S),mt=l.getVertexShaderID(S),Tt=l.getFragmentShaderID(S);const pt=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),Ot=k.isInstancedMesh===!0,Dt=k.isBatchedMesh===!0,I=!!S.map,R=!!S.matcap,O=!!rt,E=!!S.aoMap,Z=!!S.lightMap,H=!!S.bumpMap,J=!!S.normalMap,K=!!S.displacementMap,tt=!!S.emissiveMap,X=!!S.metalnessMap,w=!!S.roughnessMap,x=S.anisotropy>0,z=S.clearcoat>0,F=S.dispersion>0,B=S.iridescence>0,Y=S.sheen>0,lt=S.transmission>0,at=x&&!!S.anisotropyMap,ct=z&&!!S.clearcoatMap,bt=z&&!!S.clearcoatNormalMap,ot=z&&!!S.clearcoatRoughnessMap,_t=B&&!!S.iridescenceMap,Pt=B&&!!S.iridescenceThicknessMap,It=Y&&!!S.sheenColorMap,wt=Y&&!!S.sheenRoughnessMap,jt=!!S.specularMap,Vt=!!S.specularColorMap,ve=!!S.specularIntensityMap,W=lt&&!!S.transmissionMap,Et=lt&&!!S.thicknessMap,st=!!S.gradientMap,ut=!!S.alphaMap,Rt=S.alphaTest>0,At=!!S.alphaHash,Wt=!!S.extensions;let Ce=Xi;S.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ce=n.toneMapping);const Xe={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:it,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&k._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&k.instanceColor!==null,instancingMorph:Ot&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:xr,alphaToCoverage:!!S.alphaToCoverage,map:I,matcap:R,envMap:O,envMapMode:O&&rt.mapping,envMapCubeUVHeight:G,aoMap:E,lightMap:Z,bumpMap:H,normalMap:J,displacementMap:f&&K,emissiveMap:tt,normalMapObjectSpace:J&&S.normalMapType===Q_,normalMapTangentSpace:J&&S.normalMapType===Np,metalnessMap:X,roughnessMap:w,anisotropy:x,anisotropyMap:at,clearcoat:z,clearcoatMap:ct,clearcoatNormalMap:bt,clearcoatRoughnessMap:ot,dispersion:F,iridescence:B,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:Y,sheenColorMap:It,sheenRoughnessMap:wt,specularMap:jt,specularColorMap:Vt,specularIntensityMap:ve,transmission:lt,transmissionMap:W,thicknessMap:Et,gradientMap:st,opaque:S.transparent===!1&&S.blending===rr&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:Rt,alphaHash:At,combine:S.combine,mapUv:I&&_(S.map.channel),aoMapUv:E&&_(S.aoMap.channel),lightMapUv:Z&&_(S.lightMap.channel),bumpMapUv:H&&_(S.bumpMap.channel),normalMapUv:J&&_(S.normalMap.channel),displacementMapUv:K&&_(S.displacementMap.channel),emissiveMapUv:tt&&_(S.emissiveMap.channel),metalnessMapUv:X&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:at&&_(S.anisotropyMap.channel),clearcoatMapUv:ct&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:bt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(S.sheenRoughnessMap.channel),specularMapUv:jt&&_(S.specularMap.channel),specularColorMapUv:Vt&&_(S.specularColorMap.channel),specularIntensityMapUv:ve&&_(S.specularIntensityMap.channel),transmissionMapUv:W&&_(S.transmissionMap.channel),thicknessMapUv:Et&&_(S.thicknessMap.channel),alphaMapUv:ut&&_(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(J||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Q.attributes.uv&&(I||ut),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:k.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:St,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:I&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_n,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)M.push(T),M.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(b(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=g[S.type];let T;if(M){const N=Yn[M];T=Gv.clone(N.uniforms)}else T=S.uniforms;return T}function U(S,M){let T;for(let N=0,k=h.length;N<k;N++){const V=h[N];if(V.cacheKey===M){T=V,++T.usedTimes;break}}return T===void 0&&(T=new nb(n,M,S,r),h.push(T)),T}function P(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function L(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:U,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:A}}function ab(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Lf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function If(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||lb),i.length>1&&i.sort(f||Lf),s.length>1&&s.sort(f||Lf)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function cb(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new If,n.set(i,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function hb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Jt};break;case"SpotLight":e={position:new D,direction:new D,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function ub(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let fb=0;function db(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pb(n){const t=new hb,e=ub(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new ge,o=new ge;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,y=0,v=0,U=0,P=0,L=0;c.sort(db);for(let S=0,M=c.length;S<M;S++){const T=c[S],N=T.color,k=T.intensity,V=T.distance,Q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(T.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(T.sh.coefficients[q],k);L++}else if(T.isDirectionalLight){const q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const rt=T.shadow,G=e.get(T);G.shadowIntensity=rt.intensity,G.shadowBias=rt.bias,G.shadowNormalBias=rt.normalBias,G.shadowRadius=rt.radius,G.shadowMapSize=rt.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=T.shadow.matrix,b++}i.directional[d]=q,d++}else if(T.isSpotLight){const q=t.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(N).multiplyScalar(k),q.distance=V,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,i.spot[_]=q;const rt=T.shadow;if(T.map&&(i.spotLightMap[U]=T.map,U++,rt.updateMatrices(T),T.castShadow&&P++),i.spotLightMatrix[_]=rt.matrix,T.castShadow){const G=e.get(T);G.shadowIntensity=rt.intensity,G.shadowBias=rt.bias,G.shadowNormalBias=rt.normalBias,G.shadowRadius=rt.radius,G.shadowMapSize=rt.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Q,v++}_++}else if(T.isRectAreaLight){const q=t.get(T);q.color.copy(N).multiplyScalar(k),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=q,m++}else if(T.isPointLight){const q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),q.distance=T.distance,q.decay=T.decay,T.castShadow){const rt=T.shadow,G=e.get(T);G.shadowIntensity=rt.intensity,G.shadowBias=rt.bias,G.shadowNormalBias=rt.normalBias,G.shadowRadius=rt.radius,G.shadowMapSize=rt.mapSize,G.shadowCameraNear=rt.camera.near,G.shadowCameraFar=rt.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=T.shadow.matrix,y++}i.point[g]=q,g++}else if(T.isHemisphereLight){const q=t.get(T);q.skyColor.copy(T.color).multiplyScalar(k),q.groundColor.copy(T.groundColor).multiplyScalar(k),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==U||A.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=L,A.directionalLength=d,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=U,A.numLightProbes=L,i.version=fb++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const y=c[p];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Df(n){const t=new pb(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function mb(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Df(n),t.set(s,[a])):r>=o.length?(a=new Df(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class gb extends Sr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=K_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _b extends Sr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Mb(n,t,e){let i=new Rh;const s=new vt,r=new vt,o=new me,a=new gb({depthPacking:J_}),l=new _b,c={},h=e.maxTextureSize,u={[ji]:Ge,[Ge]:ji,[_n]:_n},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:vb,fragmentShader:xb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sp;let p=this.type;this.render=function(P,L,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Wi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==_i&&this.type===_i,V=p===_i&&this.type!==_i;for(let Q=0,q=P.length;Q<q;Q++){const rt=P[Q],G=rt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ht=G.getFrameExtents();if(s.multiply(ht),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,G.mapSize.y=r.y)),G.map===null||k===!0||V===!0){const gt=this.type!==_i?{minFilter:kn,magFilter:kn}:{};G.map!==null&&G.map.dispose(),G.map=new Ts(s.x,s.y,gt),G.map.texture.name=rt.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const dt=G.getViewportCount();for(let gt=0;gt<dt;gt++){const St=G.getViewport(gt);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),N.viewport(o),G.updateMatrices(rt,gt),i=G.getFrustum(),v(L,A,G.camera,rt,this.type)}G.isPointLightShadow!==!0&&this.type===_i&&b(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,T)};function b(P,L){const A=t.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ts(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(L,null,A,f,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(L,null,A,d,_,null)}function y(P,L,A,S){let M=null;const T=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)M=T;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const N=M.uuid,k=L.uuid;let V=c[N];V===void 0&&(V={},c[N]=V);let Q=V[k];Q===void 0&&(Q=M.clone(),V[k]=Q,L.addEventListener("dispose",U)),M=Q}if(M.visible=L.visible,M.wireframe=L.wireframe,S===_i?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:u[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=n.properties.get(M);N.light=A}return M}function v(P,L,A,S,M){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===_i)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);const k=t.update(P),V=P.material;if(Array.isArray(V)){const Q=k.groups;for(let q=0,rt=Q.length;q<rt;q++){const G=Q[q],ht=V[G.materialIndex];if(ht&&ht.visible){const dt=y(P,ht,S,M);P.onBeforeShadow(n,P,L,A,k,dt,G),n.renderBufferDirect(A,null,k,dt,P,G),P.onAfterShadow(n,P,L,A,k,dt,G)}}}else if(V.visible){const Q=y(P,V,S,M);P.onBeforeShadow(n,P,L,A,k,Q,null),n.renderBufferDirect(A,null,k,Q,P,null),P.onAfterShadow(n,P,L,A,k,Q,null)}}const N=P.children;for(let k=0,V=N.length;k<V;k++)v(N[k],L,A,S,M)}function U(P){P.target.removeEventListener("dispose",U);for(const A in c){const S=c[A],M=P.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const yb={[mc]:gc,[_c]:Mc,[vc]:yc,[ur]:xc,[gc]:mc,[Mc]:_c,[yc]:vc,[xc]:ur};function Sb(n,t){function e(){let W=!1;const Et=new me;let st=null;const ut=new me(0,0,0,0);return{setMask:function(Rt){st!==Rt&&!W&&(n.colorMask(Rt,Rt,Rt,Rt),st=Rt)},setLocked:function(Rt){W=Rt},setClear:function(Rt,At,Wt,Ce,Xe){Xe===!0&&(Rt*=Ce,At*=Ce,Wt*=Ce),Et.set(Rt,At,Wt,Ce),ut.equals(Et)===!1&&(n.clearColor(Rt,At,Wt,Ce),ut.copy(Et))},reset:function(){W=!1,st=null,ut.set(-1,0,0,0)}}}function i(){let W=!1,Et=!1,st=null,ut=null,Rt=null;return{setReversed:function(At){if(Et!==At){const Wt=t.get("EXT_clip_control");Et?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const Ce=Rt;Rt=null,this.setClear(Ce)}Et=At},getReversed:function(){return Et},setTest:function(At){At?pt(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(At){st!==At&&!W&&(n.depthMask(At),st=At)},setFunc:function(At){if(Et&&(At=yb[At]),ut!==At){switch(At){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case xc:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=At}},setLocked:function(At){W=At},setClear:function(At){Rt!==At&&(Et&&(At=1-At),n.clearDepth(At),Rt=At)},reset:function(){W=!1,st=null,ut=null,Rt=null,Et=!1}}}function s(){let W=!1,Et=null,st=null,ut=null,Rt=null,At=null,Wt=null,Ce=null,Xe=null;return{setTest:function(fe){W||(fe?pt(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(fe){Et!==fe&&!W&&(n.stencilMask(fe),Et=fe)},setFunc:function(fe,Rn,ai){(st!==fe||ut!==Rn||Rt!==ai)&&(n.stencilFunc(fe,Rn,ai),st=fe,ut=Rn,Rt=ai)},setOp:function(fe,Rn,ai){(At!==fe||Wt!==Rn||Ce!==ai)&&(n.stencilOp(fe,Rn,ai),At=fe,Wt=Rn,Ce=ai)},setLocked:function(fe){W=fe},setClear:function(fe){Xe!==fe&&(n.clearStencil(fe),Xe=fe)},reset:function(){W=!1,Et=null,st=null,ut=null,Rt=null,At=null,Wt=null,Ce=null,Xe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,y=null,v=null,U=null,P=null,L=new Jt(0,0,0),A=0,S=!1,M=null,T=null,N=null,k=null,V=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,rt=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=rt>=1):G.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=rt>=2);let ht=null,dt={};const gt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Bt=new me().fromArray(gt),it=new me().fromArray(St);function mt(W,Et,st,ut){const Rt=new Uint8Array(4),At=n.createTexture();n.bindTexture(W,At),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<st;Wt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(Et+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return At}const Tt={};Tt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(ur),H(!1),J(Ou),pt(n.CULL_FACE),E(Wi);function pt(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function Lt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Ot(W,Et){return u[W]!==Et?(n.bindFramebuffer(W,Et),u[W]=Et,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Et),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function Dt(W,Et){let st=d,ut=!1;if(W){st=f.get(Et),st===void 0&&(st=[],f.set(Et,st));const Rt=W.textures;if(st.length!==Rt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Wt=Rt.length;At<Wt;At++)st[At]=n.COLOR_ATTACHMENT0+At;st.length=Rt.length,ut=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ut=!0);ut&&n.drawBuffers(st)}function I(W){return g!==W?(n.useProgram(W),g=W,!0):!1}const R={[ps]:n.FUNC_ADD,[E_]:n.FUNC_SUBTRACT,[T_]:n.FUNC_REVERSE_SUBTRACT};R[A_]=n.MIN,R[C_]=n.MAX;const O={[R_]:n.ZERO,[P_]:n.ONE,[L_]:n.SRC_COLOR,[dc]:n.SRC_ALPHA,[O_]:n.SRC_ALPHA_SATURATE,[N_]:n.DST_COLOR,[D_]:n.DST_ALPHA,[I_]:n.ONE_MINUS_SRC_COLOR,[pc]:n.ONE_MINUS_SRC_ALPHA,[F_]:n.ONE_MINUS_DST_COLOR,[U_]:n.ONE_MINUS_DST_ALPHA,[z_]:n.CONSTANT_COLOR,[B_]:n.ONE_MINUS_CONSTANT_COLOR,[H_]:n.CONSTANT_ALPHA,[k_]:n.ONE_MINUS_CONSTANT_ALPHA};function E(W,Et,st,ut,Rt,At,Wt,Ce,Xe,fe){if(W===Wi){_===!0&&(Lt(n.BLEND),_=!1);return}if(_===!1&&(pt(n.BLEND),_=!0),W!==w_){if(W!==m||fe!==S){if((p!==ps||v!==ps)&&(n.blendEquation(n.FUNC_ADD),p=ps,v=ps),fe)switch(W){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.ONE,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,y=null,U=null,P=null,L.set(0,0,0),A=0,m=W,S=fe}return}Rt=Rt||Et,At=At||st,Wt=Wt||ut,(Et!==p||Rt!==v)&&(n.blendEquationSeparate(R[Et],R[Rt]),p=Et,v=Rt),(st!==b||ut!==y||At!==U||Wt!==P)&&(n.blendFuncSeparate(O[st],O[ut],O[At],O[Wt]),b=st,y=ut,U=At,P=Wt),(Ce.equals(L)===!1||Xe!==A)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Xe),L.copy(Ce),A=Xe),m=W,S=!1}function Z(W,Et){W.side===_n?Lt(n.CULL_FACE):pt(n.CULL_FACE);let st=W.side===Ge;Et&&(st=!st),H(st),W.blending===rr&&W.transparent===!1?E(Wi):E(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const ut=W.stencilWrite;a.setTest(ut),ut&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),tt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function J(W){W!==S_?(pt(n.CULL_FACE),W!==T&&(W===Ou?n.cullFace(n.BACK):W===b_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),T=W}function K(W){W!==N&&(q&&n.lineWidth(W),N=W)}function tt(W,Et,st){W?(pt(n.POLYGON_OFFSET_FILL),(k!==Et||V!==st)&&(n.polygonOffset(Et,st),k=Et,V=st)):Lt(n.POLYGON_OFFSET_FILL)}function X(W){W?pt(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function w(W){W===void 0&&(W=n.TEXTURE0+Q-1),ht!==W&&(n.activeTexture(W),ht=W)}function x(W,Et,st){st===void 0&&(ht===null?st=n.TEXTURE0+Q-1:st=ht);let ut=dt[st];ut===void 0&&(ut={type:void 0,texture:void 0},dt[st]=ut),(ut.type!==W||ut.texture!==Et)&&(ht!==st&&(n.activeTexture(st),ht=st),n.bindTexture(W,Et||Tt[W]),ut.type=W,ut.texture=Et)}function z(){const W=dt[ht];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function F(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function B(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(W){Bt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Bt.copy(W))}function wt(W){it.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),it.copy(W))}function jt(W,Et){let st=c.get(Et);st===void 0&&(st=new WeakMap,c.set(Et,st));let ut=st.get(W);ut===void 0&&(ut=n.getUniformBlockIndex(Et,W.name),st.set(W,ut))}function Vt(W,Et){const ut=c.get(Et).get(W);l.get(Et)!==ut&&(n.uniformBlockBinding(Et,ut,W.__bindingPointIndex),l.set(Et,ut))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,dt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,y=null,v=null,U=null,P=null,L=new Jt(0,0,0),A=0,S=!1,M=null,T=null,N=null,k=null,V=null,Bt.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Lt,bindFramebuffer:Ot,drawBuffers:Dt,useProgram:I,setBlending:E,setMaterial:Z,setFlipSided:H,setCullFace:J,setLineWidth:K,setPolygonOffset:tt,setScissorTest:X,activeTexture:w,bindTexture:x,unbindTexture:z,compressedTexImage2D:F,compressedTexImage3D:B,texImage2D:_t,texImage3D:Pt,updateUBOMapping:jt,uniformBlockBinding:Vt,texStorage2D:bt,texStorage3D:ot,texSubImage2D:Y,texSubImage3D:lt,compressedTexSubImage2D:at,compressedTexSubImage3D:ct,scissor:It,viewport:wt,reset:ve}}function Uf(n,t,e,i){const s=bb(i);switch(e){case Cp:return n*t;case Pp:return n*t;case Lp:return n*t*2;case Ip:return n*t/s.components*s.byteLength;case bh:return n*t/s.components*s.byteLength;case Dp:return n*t*2/s.components*s.byteLength;case wh:return n*t*2/s.components*s.byteLength;case Rp:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case Eh:return n*t*4/s.components*s.byteLength;case da:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Cc:return Math.max(n,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(n,8)*Math.max(t,8)/2;case Rc:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _a:case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Up:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jc:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bb(n){switch(n){case Ei:case Ep:return{byteLength:1,components:1};case uo:case Tp:case Eo:return{byteLength:2,components:1};case yh:case Sh:return{byteLength:2,components:4};case Es:case Mh:case yi:return{byteLength:4,components:1};case Ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function wb(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return d?new OffscreenCanvas(w,x):fo("canvas")}function _(w,x,z){let F=1;const B=X(w);if((B.width>z||B.height>z)&&(F=z/Math.max(B.width,B.height)),F<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Y=Math.floor(F*B.width),lt=Math.floor(F*B.height);u===void 0&&(u=g(Y,lt));const at=x?g(Y,lt):u;return at.width=Y,at.height=lt,at.getContext("2d").drawImage(w,0,0,Y,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Y+"x"+lt+")."),at}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,x,z,F,B=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=x;if(x===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),x===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),x===n.RGBA){const lt=B?Ka:ie.getTransfer(F);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=lt===pe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(w,x){let z;return w?x===null||x===Es||x===pr?z=n.DEPTH24_STENCIL8:x===yi?z=n.DEPTH32F_STENCIL8:x===uo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Es||x===pr?z=n.DEPTH_COMPONENT24:x===yi?z=n.DEPTH_COMPONENT32F:x===uo&&(z=n.DEPTH_COMPONENT16),z}function U(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==kn&&w.minFilter!==Kn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function P(w){const x=w.target;x.removeEventListener("dispose",P),A(x),x.isVideoTexture&&h.delete(x)}function L(w){const x=w.target;x.removeEventListener("dispose",L),M(x)}function A(w){const x=i.get(w);if(x.__webglInit===void 0)return;const z=w.source,F=f.get(z);if(F){const B=F[x.__cacheKey];B.usedTimes--,B.usedTimes===0&&S(w),Object.keys(F).length===0&&f.delete(z)}i.remove(w)}function S(w){const x=i.get(w);n.deleteTexture(x.__webglTexture);const z=w.source,F=f.get(z);delete F[x.__cacheKey],o.memory.textures--}function M(w){const x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(x.__webglFramebuffer[F]))for(let B=0;B<x.__webglFramebuffer[F].length;B++)n.deleteFramebuffer(x.__webglFramebuffer[F][B]);else n.deleteFramebuffer(x.__webglFramebuffer[F]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[F])}else{if(Array.isArray(x.__webglFramebuffer))for(let F=0;F<x.__webglFramebuffer.length;F++)n.deleteFramebuffer(x.__webglFramebuffer[F]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let F=0;F<x.__webglColorRenderbuffer.length;F++)x.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[F]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=w.textures;for(let F=0,B=z.length;F<B;F++){const Y=i.get(z[F]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(z[F])}i.remove(w)}let T=0;function N(){T=0}function k(){const w=T;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),T+=1,w}function V(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Q(w,x){const z=i.get(w);if(w.isVideoTexture&&K(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const F=w.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(z,w,x);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function q(w,x){const z=i.get(w);if(w.version>0&&z.__version!==w.version){it(z,w,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function rt(w,x){const z=i.get(w);if(w.version>0&&z.__version!==w.version){it(z,w,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function G(w,x){const z=i.get(w);if(w.version>0&&z.__version!==w.version){mt(z,w,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}const ht={[ws]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},dt={[kn]:n.NEAREST,[Z_]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},gt={[tv]:n.NEVER,[ov]:n.ALWAYS,[ev]:n.LESS,[Fp]:n.LEQUAL,[nv]:n.EQUAL,[rv]:n.GEQUAL,[iv]:n.GREATER,[sv]:n.NOTEQUAL};function St(w,x){if(x.type===yi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Kn||x.magFilter===xl||x.magFilter===Do||x.magFilter===vs||x.minFilter===Kn||x.minFilter===xl||x.minFilter===Do||x.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ht[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ht[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ht[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,dt[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,gt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===kn||x.minFilter!==Do&&x.minFilter!==vs||x.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Bt(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",P));const F=x.source;let B=f.get(F);B===void 0&&(B={},f.set(F,B));const Y=V(x);if(Y!==w.__cacheKey){B[Y]===void 0&&(B[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),B[Y].usedTimes++;const lt=B[w.__cacheKey];lt!==void 0&&(B[w.__cacheKey].usedTimes--,lt.usedTimes===0&&S(x)),w.__cacheKey=Y,w.__webglTexture=B[Y].texture}return z}function it(w,x,z){let F=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(F=n.TEXTURE_3D);const B=Bt(w,x),Y=x.source;e.bindTexture(F,w.__webglTexture,n.TEXTURE0+z);const lt=i.get(Y);if(Y.version!==lt.__version||B===!0){e.activeTexture(n.TEXTURE0+z);const at=ie.getPrimaries(ie.workingColorSpace),ct=x.colorSpace===Hi?null:ie.getPrimaries(x.colorSpace),bt=x.colorSpace===Hi||at===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ot=_(x.image,!1,s.maxTextureSize);ot=tt(x,ot);const _t=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type);let It=y(x.internalFormat,_t,Pt,x.colorSpace,x.isVideoTexture);St(F,x);let wt;const jt=x.mipmaps,Vt=x.isVideoTexture!==!0,ve=lt.__version===void 0||B===!0,W=Y.dataReady,Et=U(x,ot);if(x.isDepthTexture)It=v(x.format===mr,x.type),ve&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,It,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,It,ot.width,ot.height,0,_t,Pt,null));else if(x.isDataTexture)if(jt.length>0){Vt&&ve&&e.texStorage2D(n.TEXTURE_2D,Et,It,jt[0].width,jt[0].height);for(let st=0,ut=jt.length;st<ut;st++)wt=jt[st],Vt?W&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,wt.width,wt.height,_t,Pt,wt.data):e.texImage2D(n.TEXTURE_2D,st,It,wt.width,wt.height,0,_t,Pt,wt.data);x.generateMipmaps=!1}else Vt?(ve&&e.texStorage2D(n.TEXTURE_2D,Et,It,ot.width,ot.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,_t,Pt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,It,ot.width,ot.height,0,_t,Pt,ot.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Vt&&ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,It,jt[0].width,jt[0].height,ot.depth);for(let st=0,ut=jt.length;st<ut;st++)if(wt=jt[st],x.format!==On)if(_t!==null)if(Vt){if(W)if(x.layerUpdates.size>0){const Rt=Uf(wt.width,wt.height,x.format,x.type);for(const At of x.layerUpdates){const Wt=wt.data.subarray(At*Rt/wt.data.BYTES_PER_ELEMENT,(At+1)*Rt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,At,wt.width,wt.height,1,_t,Wt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,wt.width,wt.height,ot.depth,_t,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,It,wt.width,wt.height,ot.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,wt.width,wt.height,ot.depth,_t,Pt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,It,wt.width,wt.height,ot.depth,0,_t,Pt,wt.data)}else{Vt&&ve&&e.texStorage2D(n.TEXTURE_2D,Et,It,jt[0].width,jt[0].height);for(let st=0,ut=jt.length;st<ut;st++)wt=jt[st],x.format!==On?_t!==null?Vt?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,wt.width,wt.height,_t,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,It,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?W&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,wt.width,wt.height,_t,Pt,wt.data):e.texImage2D(n.TEXTURE_2D,st,It,wt.width,wt.height,0,_t,Pt,wt.data)}else if(x.isDataArrayTexture)if(Vt){if(ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,It,ot.width,ot.height,ot.depth),W)if(x.layerUpdates.size>0){const st=Uf(ot.width,ot.height,x.format,x.type);for(const ut of x.layerUpdates){const Rt=ot.data.subarray(ut*st/ot.data.BYTES_PER_ELEMENT,(ut+1)*st/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,ot.width,ot.height,1,_t,Pt,Rt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,_t,Pt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,ot.width,ot.height,ot.depth,0,_t,Pt,ot.data);else if(x.isData3DTexture)Vt?(ve&&e.texStorage3D(n.TEXTURE_3D,Et,It,ot.width,ot.height,ot.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,_t,Pt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,It,ot.width,ot.height,ot.depth,0,_t,Pt,ot.data);else if(x.isFramebufferTexture){if(ve)if(Vt)e.texStorage2D(n.TEXTURE_2D,Et,It,ot.width,ot.height);else{let st=ot.width,ut=ot.height;for(let Rt=0;Rt<Et;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,It,st,ut,0,_t,Pt,null),st>>=1,ut>>=1}}else if(jt.length>0){if(Vt&&ve){const st=X(jt[0]);e.texStorage2D(n.TEXTURE_2D,Et,It,st.width,st.height)}for(let st=0,ut=jt.length;st<ut;st++)wt=jt[st],Vt?W&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,_t,Pt,wt):e.texImage2D(n.TEXTURE_2D,st,It,_t,Pt,wt);x.generateMipmaps=!1}else if(Vt){if(ve){const st=X(ot);e.texStorage2D(n.TEXTURE_2D,Et,It,st.width,st.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Pt,ot)}else e.texImage2D(n.TEXTURE_2D,0,It,_t,Pt,ot);m(x)&&p(F),lt.__version=Y.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function mt(w,x,z){if(x.image.length!==6)return;const F=Bt(w,x),B=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+z);const Y=i.get(B);if(B.version!==Y.__version||F===!0){e.activeTexture(n.TEXTURE0+z);const lt=ie.getPrimaries(ie.workingColorSpace),at=x.colorSpace===Hi?null:ie.getPrimaries(x.colorSpace),ct=x.colorSpace===Hi||lt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const bt=x.isCompressedTexture||x.image[0].isCompressedTexture,ot=x.image[0]&&x.image[0].isDataTexture,_t=[];for(let ut=0;ut<6;ut++)!bt&&!ot?_t[ut]=_(x.image[ut],!0,s.maxCubemapSize):_t[ut]=ot?x.image[ut].image:x.image[ut],_t[ut]=tt(x,_t[ut]);const Pt=_t[0],It=r.convert(x.format,x.colorSpace),wt=r.convert(x.type),jt=y(x.internalFormat,It,wt,x.colorSpace),Vt=x.isVideoTexture!==!0,ve=Y.__version===void 0||F===!0,W=B.dataReady;let Et=U(x,Pt);St(n.TEXTURE_CUBE_MAP,x);let st;if(bt){Vt&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,jt,Pt.width,Pt.height);for(let ut=0;ut<6;ut++){st=_t[ut].mipmaps;for(let Rt=0;Rt<st.length;Rt++){const At=st[Rt];x.format!==On?It!==null?Vt?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,At.width,At.height,It,At.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,jt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,At.width,At.height,It,wt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,jt,At.width,At.height,0,It,wt,At.data)}}}else{if(st=x.mipmaps,Vt&&ve){st.length>0&&Et++;const ut=X(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,jt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(ot){Vt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,_t[ut].width,_t[ut].height,It,wt,_t[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,jt,_t[ut].width,_t[ut].height,0,It,wt,_t[ut].data);for(let Rt=0;Rt<st.length;Rt++){const Wt=st[Rt].image[ut].image;Vt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Wt.width,Wt.height,It,wt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,jt,Wt.width,Wt.height,0,It,wt,Wt.data)}}else{Vt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,It,wt,_t[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,jt,It,wt,_t[ut]);for(let Rt=0;Rt<st.length;Rt++){const At=st[Rt];Vt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,It,wt,At.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,jt,It,wt,At.image[ut])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),Y.__version=B.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Tt(w,x,z,F,B,Y){const lt=r.convert(z.format,z.colorSpace),at=r.convert(z.type),ct=y(z.internalFormat,lt,at,z.colorSpace),bt=i.get(x),ot=i.get(z);if(ot.__renderTarget=x,!bt.__hasExternalTextures){const _t=Math.max(1,x.width>>Y),Pt=Math.max(1,x.height>>Y);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?e.texImage3D(B,Y,ct,_t,Pt,x.depth,0,lt,at,null):e.texImage2D(B,Y,ct,_t,Pt,0,lt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),J(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,B,ot.__webglTexture,0,H(x)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,B,ot.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(w,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){const F=x.depthTexture,B=F&&F.isDepthTexture?F.type:null,Y=v(x.stencilBuffer,B),lt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=H(x);J(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,Y,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,w)}else{const F=x.textures;for(let B=0;B<F.length;B++){const Y=F[B],lt=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),ct=y(Y.internalFormat,lt,at,Y.colorSpace),bt=H(x);z&&J(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,ct,x.width,x.height):J(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,ct,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ct,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const F=i.get(x.depthTexture);F.__renderTarget=x,(!F.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);const B=F.__webglTexture,Y=H(x);if(x.depthTexture.format===or)J(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0);else if(x.depthTexture.format===mr)J(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Ot(w){const x=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const F=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),F){const B=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,F.removeEventListener("dispose",B)};F.addEventListener("dispose",B),x.__depthDisposeCallback=B}x.__boundDepthTexture=F}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Lt(x.__webglFramebuffer,w)}else if(z){x.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[F]),x.__webglDepthbuffer[F]===void 0)x.__webglDepthbuffer[F]=n.createRenderbuffer(),pt(x.__webglDepthbuffer[F],w,!1);else{const B=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),pt(x.__webglDepthbuffer,w,!1);else{const F=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,B),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,B)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(w,x,z){const F=i.get(w);x!==void 0&&Tt(F.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ot(w)}function I(w){const x=w.texture,z=i.get(w),F=i.get(x);w.addEventListener("dispose",L);const B=w.textures,Y=w.isWebGLCubeRenderTarget===!0,lt=B.length>1;if(lt||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=x.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let ct=0;ct<x.mipmaps.length;ct++)z.__webglFramebuffer[at][ct]=n.createFramebuffer()}else z.__webglFramebuffer[at]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<x.mipmaps.length;at++)z.__webglFramebuffer[at]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(lt)for(let at=0,ct=B.length;at<ct;at++){const bt=i.get(B[at]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&J(w)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<B.length;at++){const ct=B[at];z.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[at]);const bt=r.convert(ct.format,ct.colorSpace),ot=r.convert(ct.type),_t=y(ct.internalFormat,bt,ot,ct.colorSpace,w.isXRRenderTarget===!0),Pt=H(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,_t,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,z.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),St(n.TEXTURE_CUBE_MAP,x);for(let at=0;at<6;at++)if(x.mipmaps&&x.mipmaps.length>0)for(let ct=0;ct<x.mipmaps.length;ct++)Tt(z.__webglFramebuffer[at][ct],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else Tt(z.__webglFramebuffer[at],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let at=0,ct=B.length;at<ct;at++){const bt=B[at],ot=i.get(bt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),St(n.TEXTURE_2D,bt),Tt(z.__webglFramebuffer,w,bt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),m(bt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(at=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,F.__webglTexture),St(at,x),x.mipmaps&&x.mipmaps.length>0)for(let ct=0;ct<x.mipmaps.length;ct++)Tt(z.__webglFramebuffer[ct],w,x,n.COLOR_ATTACHMENT0,at,ct);else Tt(z.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,at,0);m(x)&&p(at),e.unbindTexture()}w.depthBuffer&&Ot(w)}function R(w){const x=w.textures;for(let z=0,F=x.length;z<F;z++){const B=x[z];if(m(B)){const Y=b(w),lt=i.get(B).__webglTexture;e.bindTexture(Y,lt),p(Y),e.unbindTexture()}}}const O=[],E=[];function Z(w){if(w.samples>0){if(J(w)===!1){const x=w.textures,z=w.width,F=w.height;let B=n.COLOR_BUFFER_BIT;const Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(w),at=x.length>1;if(at)for(let ct=0;ct<x.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ct=0;ct<x.length;ct++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);const bt=i.get(x[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,z,F,0,0,z,F,B,n.NEAREST),l===!0&&(O.length=0,E.length=0,O.push(n.COLOR_ATTACHMENT0+ct),w.depthBuffer&&w.resolveDepthBuffer===!1&&(O.push(Y),E.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,E)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let ct=0;ct<x.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);const bt=i.get(x[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function H(w){return Math.min(s.maxSamples,w.samples)}function J(w){const x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function K(w){const x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function tt(w,x){const z=w.colorSpace,F=w.format,B=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==xr&&z!==Hi&&(ie.getTransfer(z)===pe?(F!==On||B!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function X(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=rt,this.setTextureCube=G,this.rebindTextures=Dt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=J}function Eb(n,t){function e(i,s=Hi){let r;const o=ie.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ap)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ep)return n.BYTE;if(i===Tp)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===Mh)return n.INT;if(i===Es)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Eo)return n.HALF_FLOAT;if(i===Cp)return n.ALPHA;if(i===Rp)return n.RGB;if(i===On)return n.RGBA;if(i===Pp)return n.LUMINANCE;if(i===Lp)return n.LUMINANCE_ALPHA;if(i===or)return n.DEPTH_COMPONENT;if(i===mr)return n.DEPTH_STENCIL;if(i===Ip)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Dp)return n.RG;if(i===wh)return n.RG_INTEGER;if(i===Eh)return n.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Tc||i===Ac||i===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rc||i===Pc||i===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rc||i===Pc)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ic||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===zc||i===Bc||i===Hc||i===kc||i===Vc||i===Gc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_a||i===qc||i===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_a)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Up||i===$c||i===jc||i===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Tb extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ee extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ab={type:"move"};class ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ab)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Cb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Pb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Zi({vertexShader:Cb,fragmentShader:Rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yt(new Fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lb extends Mr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=new Pb,m=e.getContextAttributes();let p=null,b=null;const y=[],v=[],U=new vt;let P=null;const L=new on;L.viewport=new me;const A=new on;A.viewport=new me;const S=[L,A],M=new Tb;let T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let mt=y[it];return mt===void 0&&(mt=new ql,y[it]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(it){let mt=y[it];return mt===void 0&&(mt=new ql,y[it]=mt),mt.getGripSpace()},this.getHand=function(it){let mt=y[it];return mt===void 0&&(mt=new ql,y[it]=mt),mt.getHandSpace()};function k(it){const mt=v.indexOf(it.inputSource);if(mt===-1)return;const Tt=y[mt];Tt!==void 0&&(Tt.update(it.inputSource,it.frame,c||o),Tt.dispatchEvent({type:it.type,data:it.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let it=0;it<y.length;it++){const mt=v[it];mt!==null&&(v[it]=null,y[it].disconnect(mt))}T=null,N=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ts(d.framebufferWidth,d.framebufferHeight,{format:On,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Tt=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?mr:or,Tt=m.stencil?pr:Es);const Lt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ts(f.textureWidth,f.textureHeight,{format:On,type:Ei,depthTexture:new $p(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(it){for(let mt=0;mt<it.removed.length;mt++){const Tt=it.removed[mt],pt=v.indexOf(Tt);pt>=0&&(v[pt]=null,y[pt].disconnect(Tt))}for(let mt=0;mt<it.added.length;mt++){const Tt=it.added[mt];let pt=v.indexOf(Tt);if(pt===-1){for(let Ot=0;Ot<y.length;Ot++)if(Ot>=v.length){v.push(Tt),pt=Ot;break}else if(v[Ot]===null){v[Ot]=Tt,pt=Ot;break}if(pt===-1)break}const Lt=y[pt];Lt&&Lt.connect(Tt)}}const q=new D,rt=new D;function G(it,mt,Tt){q.setFromMatrixPosition(mt.matrixWorld),rt.setFromMatrixPosition(Tt.matrixWorld);const pt=q.distanceTo(rt),Lt=mt.projectionMatrix.elements,Ot=Tt.projectionMatrix.elements,Dt=Lt[14]/(Lt[10]-1),I=Lt[14]/(Lt[10]+1),R=(Lt[9]+1)/Lt[5],O=(Lt[9]-1)/Lt[5],E=(Lt[8]-1)/Lt[0],Z=(Ot[8]+1)/Ot[0],H=Dt*E,J=Dt*Z,K=pt/(-E+Z),tt=K*-E;if(mt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(tt),it.translateZ(K),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Lt[10]===-1)it.projectionMatrix.copy(mt.projectionMatrix),it.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const X=Dt+K,w=I+K,x=H-tt,z=J+(pt-tt),F=R*I/w*X,B=O*I/w*X;it.projectionMatrix.makePerspective(x,z,F,B,X,w),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ht(it,mt){mt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(mt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let mt=it.near,Tt=it.far;_.texture!==null&&(_.depthNear>0&&(mt=_.depthNear),_.depthFar>0&&(Tt=_.depthFar)),M.near=A.near=L.near=mt,M.far=A.far=L.far=Tt,(T!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,N=M.far),L.layers.mask=it.layers.mask|2,A.layers.mask=it.layers.mask|4,M.layers.mask=L.layers.mask|A.layers.mask;const pt=it.parent,Lt=M.cameras;ht(M,pt);for(let Ot=0;Ot<Lt.length;Ot++)ht(Lt[Ot],pt);Lt.length===2?G(M,L,A):M.projectionMatrix.copy(L.projectionMatrix),dt(it,M,pt)};function dt(it,mt,Tt){Tt===null?it.matrix.copy(mt.matrixWorld):(it.matrix.copy(Tt.matrixWorld),it.matrix.invert(),it.matrix.multiply(mt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(mt.projectionMatrix),it.projectionMatrixInverse.copy(mt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=gr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let gt=null;function St(it,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){const Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let pt=!1;Tt.length!==M.cameras.length&&(M.cameras.length=0,pt=!0);for(let Ot=0;Ot<Tt.length;Ot++){const Dt=Tt[Ot];let I=null;if(d!==null)I=d.getViewport(Dt);else{const O=u.getViewSubImage(f,Dt);I=O.viewport,Ot===0&&(t.setRenderTargetTextures(b,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(b))}let R=S[Ot];R===void 0&&(R=new on,R.layers.enable(Ot),R.viewport=new me,S[Ot]=R),R.matrix.fromArray(Dt.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Dt.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(I.x,I.y,I.width,I.height),Ot===0&&(M.matrix.copy(R.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pt===!0&&M.cameras.push(R)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Ot=u.getDepthInformation(Tt[0]);Ot&&Ot.isValid&&Ot.texture&&_.init(t,Ot,s.renderState)}}for(let Tt=0;Tt<y.length;Tt++){const pt=v[Tt],Lt=y[Tt];pt!==null&&Lt!==void 0&&Lt.update(pt,mt,c||o)}gt&&gt(it,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}const Bt=new qp;Bt.setAnimationLoop(St),this.setAnimationLoop=function(it){gt=it},this.dispose=function(){}}}const cs=new xn,Ib=new ge;function Db(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,cs.copy(v),cs.x*=-1,cs.y*=-1,cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(cs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ub(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const v=y.program;i.uniformBlockBinding(b,v)}function c(b,y){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));const U=y.program;i.updateUBOMapping(b,U);const P=t.render.frame;r[b.id]!==P&&(f(b),r[b.id]=P)}function h(b){const y=u();b.__bindingPointIndex=y;const v=n.createBuffer(),U=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,U,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const y=s[b.id],v=b.uniforms,U=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let P=0,L=v.length;P<L;P++){const A=Array.isArray(v[P])?v[P]:[v[P]];for(let S=0,M=A.length;S<M;S++){const T=A[S];if(d(T,P,S,U)===!0){const N=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let V=0;for(let Q=0;Q<k.length;Q++){const q=k[Q],rt=_(q);typeof q=="number"||typeof q=="boolean"?(T.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,N+V,T.__data)):q.isMatrix3?(T.__data[0]=q.elements[0],T.__data[1]=q.elements[1],T.__data[2]=q.elements[2],T.__data[3]=0,T.__data[4]=q.elements[3],T.__data[5]=q.elements[4],T.__data[6]=q.elements[5],T.__data[7]=0,T.__data[8]=q.elements[6],T.__data[9]=q.elements[7],T.__data[10]=q.elements[8],T.__data[11]=0):(q.toArray(T.__data,V),V+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,y,v,U){const P=b.value,L=y+"_"+v;if(U[L]===void 0)return typeof P=="number"||typeof P=="boolean"?U[L]=P:U[L]=P.clone(),!0;{const A=U[L];if(typeof P=="number"||typeof P=="boolean"){if(A!==P)return U[L]=P,!0}else if(A.equals(P)===!1)return A.copy(P),!0}return!1}function g(b){const y=b.uniforms;let v=0;const U=16;for(let L=0,A=y.length;L<A;L++){const S=Array.isArray(y[L])?y[L]:[y[L]];for(let M=0,T=S.length;M<T;M++){const N=S[M],k=Array.isArray(N.value)?N.value:[N.value];for(let V=0,Q=k.length;V<Q;V++){const q=k[V],rt=_(q),G=v%U,ht=G%rt.boundary,dt=G+ht;v+=ht,dt!==0&&U-dt<rt.storage&&(v+=U-dt),N.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=rt.storage}}}const P=v%U;return P>0&&(v+=U-P),b.__size=v,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Qp{constructor(t={}){const{canvas:e=bv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Xi,this.toneMappingExposure=1;const v=this;let U=!1,P=0,L=0,A=null,S=-1,M=null;const T=new me,N=new me;let k=null;const V=new Jt(0);let Q=0,q=e.width,rt=e.height,G=1,ht=null,dt=null;const gt=new me(0,0,q,rt),St=new me(0,0,q,rt);let Bt=!1;const it=new Rh;let mt=!1,Tt=!1;const pt=new ge,Lt=new ge,Ot=new D,Dt=new me,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let R=!1;function O(){return A===null?G:1}let E=i;function Z(C,$){return e.getContext(C,$)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_h}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",At,!1),E===null){const $="webgl2";if(E=Z($,C),E===null)throw Z($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let H,J,K,tt,X,w,x,z,F,B,Y,lt,at,ct,bt,ot,_t,Pt,It,wt,jt,Vt,ve,W;function Et(){H=new Hy(E),H.init(),Vt=new Eb(E,H),J=new Uy(E,H,t,Vt),K=new Sb(E,H),J.reverseDepthBuffer&&f&&K.buffers.depth.setReversed(!0),tt=new Gy(E),X=new ab,w=new wb(E,H,K,X,J,Vt,tt),x=new Fy(v),z=new By(v),F=new Zv(E),ve=new Iy(E,F),B=new ky(E,F,tt,ve),Y=new Xy(E,B,F,tt),It=new Wy(E,J,w),ot=new Ny(X),lt=new ob(v,x,z,H,J,ve,ot),at=new Db(v,X),ct=new cb,bt=new mb(H),Pt=new Ly(v,x,z,K,Y,d,l),_t=new Mb(v,Y,J),W=new Ub(E,tt,J,K),wt=new Dy(E,H,tt),jt=new Vy(E,H,tt),tt.programs=lt.programs,v.capabilities=J,v.extensions=H,v.properties=X,v.renderLists=ct,v.shadowMap=_t,v.state=K,v.info=tt}Et();const st=new Lb(v,E);this.xr=st,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const C=H.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=H.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(q,rt,!1))},this.getSize=function(C){return C.set(q,rt)},this.setSize=function(C,$,et=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,rt=$,e.width=Math.floor(C*G),e.height=Math.floor($*G),et===!0&&(e.style.width=C+"px",e.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(q*G,rt*G).floor()},this.setDrawingBufferSize=function(C,$,et){q=C,rt=$,G=et,e.width=Math.floor(C*et),e.height=Math.floor($*et),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(gt)},this.setViewport=function(C,$,et,nt){C.isVector4?gt.set(C.x,C.y,C.z,C.w):gt.set(C,$,et,nt),K.viewport(T.copy(gt).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(St)},this.setScissor=function(C,$,et,nt){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,$,et,nt),K.scissor(N.copy(St).multiplyScalar(G).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(C){K.setScissorTest(Bt=C)},this.setOpaqueSort=function(C){ht=C},this.setTransparentSort=function(C){dt=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(C=!0,$=!0,et=!0){let nt=0;if(C){let j=!1;if(A!==null){const xt=A.texture.format;j=xt===Eh||xt===wh||xt===bh}if(j){const xt=A.texture.type,Ct=xt===Ei||xt===Es||xt===uo||xt===pr||xt===yh||xt===Sh,Ut=Pt.getClearColor(),Nt=Pt.getClearAlpha(),kt=Ut.r,Xt=Ut.g,Ft=Ut.b;Ct?(g[0]=kt,g[1]=Xt,g[2]=Ft,g[3]=Nt,E.clearBufferuiv(E.COLOR,0,g)):(_[0]=kt,_[1]=Xt,_[2]=Ft,_[3]=Nt,E.clearBufferiv(E.COLOR,0,_))}else nt|=E.COLOR_BUFFER_BIT}$&&(nt|=E.DEPTH_BUFFER_BIT),et&&(nt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ct.dispose(),bt.dispose(),X.dispose(),x.dispose(),z.dispose(),Y.dispose(),ve.dispose(),W.dispose(),lt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Wh),st.removeEventListener("sessionend",Xh),Qi.stop()};function ut(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const C=tt.autoReset,$=_t.enabled,et=_t.autoUpdate,nt=_t.needsUpdate,j=_t.type;Et(),tt.autoReset=C,_t.enabled=$,_t.autoUpdate=et,_t.needsUpdate=nt,_t.type=j}function At(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Wt(C){const $=C.target;$.removeEventListener("dispose",Wt),Ce($)}function Ce(C){Xe(C),X.remove(C)}function Xe(C){const $=X.get(C).programs;$!==void 0&&($.forEach(function(et){lt.releaseProgram(et)}),C.isShaderMaterial&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,et,nt,j,xt){$===null&&($=I);const Ct=j.isMesh&&j.matrixWorld.determinant()<0,Ut=Mm(C,$,et,nt,j);K.setMaterial(nt,Ct);let Nt=et.index,kt=1;if(nt.wireframe===!0){if(Nt=B.getWireframeAttribute(et),Nt===void 0)return;kt=2}const Xt=et.drawRange,Ft=et.attributes.position;let se=Xt.start*kt,xe=(Xt.start+Xt.count)*kt;xt!==null&&(se=Math.max(se,xt.start*kt),xe=Math.min(xe,(xt.start+xt.count)*kt)),Nt!==null?(se=Math.max(se,0),xe=Math.min(xe,Nt.count)):Ft!=null&&(se=Math.max(se,0),xe=Math.min(xe,Ft.count));const be=xe-se;if(be<0||be===1/0)return;ve.setup(j,nt,Ut,et,Nt);let hn,ce=wt;if(Nt!==null&&(hn=F.get(Nt),ce=jt,ce.setIndex(hn)),j.isMesh)nt.wireframe===!0?(K.setLineWidth(nt.wireframeLinewidth*O()),ce.setMode(E.LINES)):ce.setMode(E.TRIANGLES);else if(j.isLine){let zt=nt.linewidth;zt===void 0&&(zt=1),K.setLineWidth(zt*O()),j.isLineSegments?ce.setMode(E.LINES):j.isLineLoop?ce.setMode(E.LINE_LOOP):ce.setMode(E.LINE_STRIP)}else j.isPoints?ce.setMode(E.POINTS):j.isSprite&&ce.setMode(E.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ce.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))ce.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const zt=j._multiDrawStarts,li=j._multiDrawCounts,he=j._multiDrawCount,Pn=Nt?F.get(Nt).bytesPerElement:1,Is=X.get(nt).currentProgram.getUniforms();for(let fn=0;fn<he;fn++)Is.setValue(E,"_gl_DrawID",fn),ce.render(zt[fn]/Pn,li[fn])}else if(j.isInstancedMesh)ce.renderInstances(se,be,j.count);else if(et.isInstancedBufferGeometry){const zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,li=Math.min(et.instanceCount,zt);ce.renderInstances(se,be,li)}else ce.render(se,be)};function fe(C,$,et){C.transparent===!0&&C.side===_n&&C.forceSinglePass===!1?(C.side=Ge,C.needsUpdate=!0,Co(C,$,et),C.side=ji,C.needsUpdate=!0,Co(C,$,et),C.side=_n):Co(C,$,et)}this.compile=function(C,$,et=null){et===null&&(et=C),p=bt.get(et),p.init($),y.push(p),et.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),C!==et&&C.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const nt=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const xt=j.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){const Ut=xt[Ct];fe(Ut,et,j),nt.add(Ut)}else fe(xt,et,j),nt.add(xt)}),y.pop(),p=null,nt},this.compileAsync=function(C,$,et=null){const nt=this.compile(C,$,et);return new Promise(j=>{function xt(){if(nt.forEach(function(Ct){X.get(Ct).currentProgram.isReady()&&nt.delete(Ct)}),nt.size===0){j(C);return}setTimeout(xt,10)}H.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Rn=null;function ai(C){Rn&&Rn(C)}function Wh(){Qi.stop()}function Xh(){Qi.start()}const Qi=new qp;Qi.setAnimationLoop(ai),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(C){Rn=C,st.setAnimationLoop(C),C===null?Qi.stop():Qi.start()},st.addEventListener("sessionstart",Wh),st.addEventListener("sessionend",Xh),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera($),$=st.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,$,A),p=bt.get(C,y.length),p.init($),y.push(p),Lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),it.setFromProjectionMatrix(Lt),Tt=this.localClippingEnabled,mt=ot.init(this.clippingPlanes,Tt),m=ct.get(C,b.length),m.init(),b.push(m),st.enabled===!0&&st.isPresenting===!0){const xt=v.xr.getDepthSensingMesh();xt!==null&&il(xt,$,-1/0,v.sortObjects)}il(C,$,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,dt),R=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,R&&Pt.addToRenderList(m,C),this.info.render.frame++,mt===!0&&ot.beginShadows();const et=p.state.shadowsArray;_t.render(et,C,$),mt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=m.opaque,j=m.transmissive;if(p.setupLights(),$.isArrayCamera){const xt=$.cameras;if(j.length>0)for(let Ct=0,Ut=xt.length;Ct<Ut;Ct++){const Nt=xt[Ct];Yh(nt,j,C,Nt)}R&&Pt.render(C);for(let Ct=0,Ut=xt.length;Ct<Ut;Ct++){const Nt=xt[Ct];qh(m,C,Nt,Nt.viewport)}}else j.length>0&&Yh(nt,j,C,$),R&&Pt.render(C),qh(m,C,$);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,$),ve.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],mt===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function il(C,$,et,nt){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||it.intersectsSprite(C)){nt&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);const Ct=Y.update(C),Ut=C.material;Ut.visible&&m.push(C,Ct,Ut,et,Dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||it.intersectsObject(C))){const Ct=Y.update(C),Ut=C.material;if(nt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Dt.copy(Ct.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(Ut)){const Nt=Ct.groups;for(let kt=0,Xt=Nt.length;kt<Xt;kt++){const Ft=Nt[kt],se=Ut[Ft.materialIndex];se&&se.visible&&m.push(C,Ct,se,et,Dt.z,Ft)}}else Ut.visible&&m.push(C,Ct,Ut,et,Dt.z,null)}}const xt=C.children;for(let Ct=0,Ut=xt.length;Ct<Ut;Ct++)il(xt[Ct],$,et,nt)}function qh(C,$,et,nt){const j=C.opaque,xt=C.transmissive,Ct=C.transparent;p.setupLightsView(et),mt===!0&&ot.setGlobalState(v.clippingPlanes,et),nt&&K.viewport(T.copy(nt)),j.length>0&&Ao(j,$,et),xt.length>0&&Ao(xt,$,et),Ct.length>0&&Ao(Ct,$,et),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Yh(C,$,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Ts(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Eo:Ei,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const xt=p.state.transmissionRenderTarget[nt.id],Ct=nt.viewport||T;xt.setSize(Ct.z,Ct.w);const Ut=v.getRenderTarget();v.setRenderTarget(xt),v.getClearColor(V),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),R&&Pt.render(et);const Nt=v.toneMapping;v.toneMapping=Xi;const kt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),mt===!0&&ot.setGlobalState(v.clippingPlanes,nt),Ao(C,et,nt),w.updateMultisampleRenderTarget(xt),w.updateRenderTargetMipmap(xt),H.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ft=0,se=$.length;Ft<se;Ft++){const xe=$[Ft],be=xe.object,hn=xe.geometry,ce=xe.material,zt=xe.group;if(ce.side===_n&&be.layers.test(nt.layers)){const li=ce.side;ce.side=Ge,ce.needsUpdate=!0,$h(be,et,nt,hn,ce,zt),ce.side=li,ce.needsUpdate=!0,Xt=!0}}Xt===!0&&(w.updateMultisampleRenderTarget(xt),w.updateRenderTargetMipmap(xt))}v.setRenderTarget(Ut),v.setClearColor(V,Q),kt!==void 0&&(nt.viewport=kt),v.toneMapping=Nt}function Ao(C,$,et){const nt=$.isScene===!0?$.overrideMaterial:null;for(let j=0,xt=C.length;j<xt;j++){const Ct=C[j],Ut=Ct.object,Nt=Ct.geometry,kt=nt===null?Ct.material:nt,Xt=Ct.group;Ut.layers.test(et.layers)&&$h(Ut,$,et,Nt,kt,Xt)}}function $h(C,$,et,nt,j,xt){C.onBeforeRender(v,$,et,nt,j,xt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(v,$,et,nt,C,xt),j.transparent===!0&&j.side===_n&&j.forceSinglePass===!1?(j.side=Ge,j.needsUpdate=!0,v.renderBufferDirect(et,$,nt,j,C,xt),j.side=ji,j.needsUpdate=!0,v.renderBufferDirect(et,$,nt,j,C,xt),j.side=_n):v.renderBufferDirect(et,$,nt,j,C,xt),C.onAfterRender(v,$,et,nt,j,xt)}function Co(C,$,et){$.isScene!==!0&&($=I);const nt=X.get(C),j=p.state.lights,xt=p.state.shadowsArray,Ct=j.state.version,Ut=lt.getParameters(C,j.state,xt,$,et),Nt=lt.getProgramCacheKey(Ut);let kt=nt.programs;nt.environment=C.isMeshStandardMaterial?$.environment:null,nt.fog=$.fog,nt.envMap=(C.isMeshStandardMaterial?z:x).get(C.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",Wt),kt=new Map,nt.programs=kt);let Xt=kt.get(Nt);if(Xt!==void 0){if(nt.currentProgram===Xt&&nt.lightsStateVersion===Ct)return Zh(C,Ut),Xt}else Ut.uniforms=lt.getUniforms(C),C.onBeforeCompile(Ut,v),Xt=lt.acquireProgram(Ut,Nt),kt.set(Nt,Xt),nt.uniforms=Ut.uniforms;const Ft=nt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),Zh(C,Ut),nt.needsLights=Sm(C),nt.lightsStateVersion=Ct,nt.needsLights&&(Ft.ambientLightColor.value=j.state.ambient,Ft.lightProbe.value=j.state.probe,Ft.directionalLights.value=j.state.directional,Ft.directionalLightShadows.value=j.state.directionalShadow,Ft.spotLights.value=j.state.spot,Ft.spotLightShadows.value=j.state.spotShadow,Ft.rectAreaLights.value=j.state.rectArea,Ft.ltc_1.value=j.state.rectAreaLTC1,Ft.ltc_2.value=j.state.rectAreaLTC2,Ft.pointLights.value=j.state.point,Ft.pointLightShadows.value=j.state.pointShadow,Ft.hemisphereLights.value=j.state.hemi,Ft.directionalShadowMap.value=j.state.directionalShadowMap,Ft.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ft.spotShadowMap.value=j.state.spotShadowMap,Ft.spotLightMatrix.value=j.state.spotLightMatrix,Ft.spotLightMap.value=j.state.spotLightMap,Ft.pointShadowMap.value=j.state.pointShadowMap,Ft.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=Xt,nt.uniformsList=null,Xt}function jh(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=va.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Zh(C,$){const et=X.get(C);et.outputColorSpace=$.outputColorSpace,et.batching=$.batching,et.batchingColor=$.batchingColor,et.instancing=$.instancing,et.instancingColor=$.instancingColor,et.instancingMorph=$.instancingMorph,et.skinning=$.skinning,et.morphTargets=$.morphTargets,et.morphNormals=$.morphNormals,et.morphColors=$.morphColors,et.morphTargetsCount=$.morphTargetsCount,et.numClippingPlanes=$.numClippingPlanes,et.numIntersection=$.numClipIntersection,et.vertexAlphas=$.vertexAlphas,et.vertexTangents=$.vertexTangents,et.toneMapping=$.toneMapping}function Mm(C,$,et,nt,j){$.isScene!==!0&&($=I),w.resetTextureUnits();const xt=$.fog,Ct=nt.isMeshStandardMaterial?$.environment:null,Ut=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xr,Nt=(nt.isMeshStandardMaterial?z:x).get(nt.envMap||Ct),kt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Xt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ft=!!et.morphAttributes.position,se=!!et.morphAttributes.normal,xe=!!et.morphAttributes.color;let be=Xi;nt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(be=v.toneMapping);const hn=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ce=hn!==void 0?hn.length:0,zt=X.get(nt),li=p.state.lights;if(mt===!0&&(Tt===!0||C!==M)){const Mn=C===M&&nt.id===S;ot.setState(nt,C,Mn)}let he=!1;nt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==li.state.version||zt.outputColorSpace!==Ut||j.isBatchedMesh&&zt.batching===!1||!j.isBatchedMesh&&zt.batching===!0||j.isBatchedMesh&&zt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&zt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&zt.instancing===!1||!j.isInstancedMesh&&zt.instancing===!0||j.isSkinnedMesh&&zt.skinning===!1||!j.isSkinnedMesh&&zt.skinning===!0||j.isInstancedMesh&&zt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&zt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&zt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&zt.instancingMorph===!1&&j.morphTexture!==null||zt.envMap!==Nt||nt.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ot.numPlanes||zt.numIntersection!==ot.numIntersection)||zt.vertexAlphas!==kt||zt.vertexTangents!==Xt||zt.morphTargets!==Ft||zt.morphNormals!==se||zt.morphColors!==xe||zt.toneMapping!==be||zt.morphTargetsCount!==ce)&&(he=!0):(he=!0,zt.__version=nt.version);let Pn=zt.currentProgram;he===!0&&(Pn=Co(nt,$,j));let Is=!1,fn=!1,wr=!1;const we=Pn.getUniforms(),Vn=zt.uniforms;if(K.useProgram(Pn.program)&&(Is=!0,fn=!0,wr=!0),nt.id!==S&&(S=nt.id,fn=!0),Is||M!==C){K.buffers.depth.getReversed()?(pt.copy(C.projectionMatrix),Ev(pt),Tv(pt),we.setValue(E,"projectionMatrix",pt)):we.setValue(E,"projectionMatrix",C.projectionMatrix),we.setValue(E,"viewMatrix",C.matrixWorldInverse);const Ai=we.map.cameraPosition;Ai!==void 0&&Ai.setValue(E,Ot.setFromMatrixPosition(C.matrixWorld)),J.logarithmicDepthBuffer&&we.setValue(E,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&we.setValue(E,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,fn=!0,wr=!0)}if(j.isSkinnedMesh){we.setOptional(E,j,"bindMatrix"),we.setOptional(E,j,"bindMatrixInverse");const Mn=j.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),we.setValue(E,"boneTexture",Mn.boneTexture,w))}j.isBatchedMesh&&(we.setOptional(E,j,"batchingTexture"),we.setValue(E,"batchingTexture",j._matricesTexture,w),we.setOptional(E,j,"batchingIdTexture"),we.setValue(E,"batchingIdTexture",j._indirectTexture,w),we.setOptional(E,j,"batchingColorTexture"),j._colorsTexture!==null&&we.setValue(E,"batchingColorTexture",j._colorsTexture,w));const Er=et.morphAttributes;if((Er.position!==void 0||Er.normal!==void 0||Er.color!==void 0)&&It.update(j,et,Pn),(fn||zt.receiveShadow!==j.receiveShadow)&&(zt.receiveShadow=j.receiveShadow,we.setValue(E,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Vn.envMap.value=Nt,Vn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&$.environment!==null&&(Vn.envMapIntensity.value=$.environmentIntensity),fn&&(we.setValue(E,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&ym(Vn,wr),xt&&nt.fog===!0&&at.refreshFogUniforms(Vn,xt),at.refreshMaterialUniforms(Vn,nt,G,rt,p.state.transmissionRenderTarget[C.id]),va.upload(E,jh(zt),Vn,w)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(va.upload(E,jh(zt),Vn,w),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&we.setValue(E,"center",j.center),we.setValue(E,"modelViewMatrix",j.modelViewMatrix),we.setValue(E,"normalMatrix",j.normalMatrix),we.setValue(E,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const Mn=nt.uniformsGroups;for(let Ai=0,Ci=Mn.length;Ai<Ci;Ai++){const Kh=Mn[Ai];W.update(Kh,Pn),W.bind(Kh,Pn)}}return Pn}function ym(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Sm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,$,et){X.get(C.texture).__webglTexture=$,X.get(C.depthTexture).__webglTexture=et;const nt=X.get(C);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,$){const et=X.get(C);et.__webglFramebuffer=$,et.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,et=0){A=C,P=$,L=et;let nt=!0,j=null,xt=!1,Ct=!1;if(C){const Nt=X.get(C);if(Nt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(E.FRAMEBUFFER,null),nt=!1;else if(Nt.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(Nt.__hasExternalTextures)w.rebindTextures(C,X.get(C.texture).__webglTexture,X.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ft=C.depthTexture;if(Nt.__boundDepthTexture!==Ft){if(Ft!==null&&X.has(Ft)&&(C.width!==Ft.image.width||C.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}const kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ct=!0);const Xt=X.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[$])?j=Xt[$][et]:j=Xt[$],xt=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?j=X.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?j=Xt[et]:j=Xt,T.copy(C.viewport),N.copy(C.scissor),k=C.scissorTest}else T.copy(gt).multiplyScalar(G).floor(),N.copy(St).multiplyScalar(G).floor(),k=Bt;if(K.bindFramebuffer(E.FRAMEBUFFER,j)&&nt&&K.drawBuffers(C,j),K.viewport(T),K.scissor(N),K.setScissorTest(k),xt){const Nt=X.get(C.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+$,Nt.__webglTexture,et)}else if(Ct){const Nt=X.get(C.texture),kt=$||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Nt.__webglTexture,et||0,kt)}S=-1},this.readRenderTargetPixels=function(C,$,et,nt,j,xt,Ct){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){K.bindFramebuffer(E.FRAMEBUFFER,Ut);try{const Nt=C.texture,kt=Nt.format,Xt=Nt.type;if(!J.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-nt&&et>=0&&et<=C.height-j&&E.readPixels($,et,nt,j,Vt.convert(kt),Vt.convert(Xt),xt)}finally{const Nt=A!==null?X.get(A).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,$,et,nt,j,xt,Ct){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){const Nt=C.texture,kt=Nt.format,Xt=Nt.type;if(!J.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=C.width-nt&&et>=0&&et<=C.height-j){K.bindFramebuffer(E.FRAMEBUFFER,Ut);const Ft=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ft),E.bufferData(E.PIXEL_PACK_BUFFER,xt.byteLength,E.STREAM_READ),E.readPixels($,et,nt,j,Vt.convert(kt),Vt.convert(Xt),0);const se=A!==null?X.get(A).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,se);const xe=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await wv(E,xe,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ft),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,xt),E.deleteBuffer(Ft),E.deleteSync(xe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,$=null,et=0){C.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1]);const nt=Math.pow(2,-et),j=Math.floor(C.image.width*nt),xt=Math.floor(C.image.height*nt),Ct=$!==null?$.x:0,Ut=$!==null?$.y:0;w.setTexture2D(C,0),E.copyTexSubImage2D(E.TEXTURE_2D,et,0,0,Ct,Ut,j,xt),K.unbindTexture()},this.copyTextureToTexture=function(C,$,et=null,nt=null,j=0){C.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,C=arguments[1],$=arguments[2],j=arguments[3]||0,et=null);let xt,Ct,Ut,Nt,kt,Xt,Ft,se,xe;const be=C.isCompressedTexture?C.mipmaps[j]:C.image;et!==null?(xt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Ut=et.isBox3?et.max.z-et.min.z:1,Nt=et.min.x,kt=et.min.y,Xt=et.isBox3?et.min.z:0):(xt=be.width,Ct=be.height,Ut=be.depth||1,Nt=0,kt=0,Xt=0),nt!==null?(Ft=nt.x,se=nt.y,xe=nt.z):(Ft=0,se=0,xe=0);const hn=Vt.convert($.format),ce=Vt.convert($.type);let zt;$.isData3DTexture?(w.setTexture3D($,0),zt=E.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(w.setTexture2DArray($,0),zt=E.TEXTURE_2D_ARRAY):(w.setTexture2D($,0),zt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,$.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,$.unpackAlignment);const li=E.getParameter(E.UNPACK_ROW_LENGTH),he=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Pn=E.getParameter(E.UNPACK_SKIP_PIXELS),Is=E.getParameter(E.UNPACK_SKIP_ROWS),fn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,be.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,be.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Nt),E.pixelStorei(E.UNPACK_SKIP_ROWS,kt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Xt);const wr=C.isDataArrayTexture||C.isData3DTexture,we=$.isDataArrayTexture||$.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Vn=X.get(C),Er=X.get($),Mn=X.get(Vn.__renderTarget),Ai=X.get(Er.__renderTarget);K.bindFramebuffer(E.READ_FRAMEBUFFER,Mn.__webglFramebuffer),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ci=0;Ci<Ut;Ci++)wr&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,X.get(C).__webglTexture,j,Xt+Ci),C.isDepthTexture?(we&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,X.get($).__webglTexture,j,xe+Ci),E.blitFramebuffer(Nt,kt,xt,Ct,Ft,se,xt,Ct,E.DEPTH_BUFFER_BIT,E.NEAREST)):we?E.copyTexSubImage3D(zt,j,Ft,se,xe+Ci,Nt,kt,xt,Ct):E.copyTexSubImage2D(zt,j,Ft,se,xe+Ci,Nt,kt,xt,Ct);K.bindFramebuffer(E.READ_FRAMEBUFFER,null),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else we?C.isDataTexture||C.isData3DTexture?E.texSubImage3D(zt,j,Ft,se,xe,xt,Ct,Ut,hn,ce,be.data):$.isCompressedArrayTexture?E.compressedTexSubImage3D(zt,j,Ft,se,xe,xt,Ct,Ut,hn,be.data):E.texSubImage3D(zt,j,Ft,se,xe,xt,Ct,Ut,hn,ce,be):C.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,j,Ft,se,xt,Ct,hn,ce,be.data):C.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,j,Ft,se,be.width,be.height,hn,be.data):E.texSubImage2D(E.TEXTURE_2D,j,Ft,se,xt,Ct,hn,ce,be);E.pixelStorei(E.UNPACK_ROW_LENGTH,li),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,he),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Pn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Is),E.pixelStorei(E.UNPACK_SKIP_IMAGES,fn),j===0&&$.generateMipmaps&&E.generateMipmap(zt),K.unbindTexture()},this.copyTextureToTexture3D=function(C,$,et=null,nt=null,j=0){return C.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,C=arguments[2],$=arguments[3],j=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,et,nt,j)},this.initRenderTarget=function(C){X.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){P=0,L=0,A=null,K.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class Lh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=i}clone(){return new Lh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ih extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tm extends Sr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nf=new ge,Jc=new Ah,ta=new Ja,ea=new D;class Nb extends Ue{constructor(t=new Ie,e=new tm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Nf.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(Nf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);ea.fromBufferAttribute(u,m),Ff(ea,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)ea.fromBufferAttribute(u,g),Ff(ea,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ff(n,t,e,i,s,r,o){const a=Jc.distanceSqToPoint(n);if(a<e){const l=new D;Jc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class cn extends Ke{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new D,s=[],r=[],o=[],a=new D,l=new ge;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dh extends oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fb extends Dh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Uh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const na=new D,Yl=new Uh,$l=new Uh,jl=new Uh;class em extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),c=na);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Yl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),$l.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),jl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$l.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),jl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Yl.calc(l),$l.calc(l),jl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Of(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Ob(n,t){const e=1-n;return e*e*t}function zb(n,t){return 2*(1-n)*n*t}function Bb(n,t){return n*n*t}function Kr(n,t,e,i){return Ob(n,t)+zb(n,e)+Bb(n,i)}function Hb(n,t){const e=1-n;return e*e*e*t}function kb(n,t){const e=1-n;return 3*e*e*n*t}function Vb(n,t){return 3*(1-n)*n*n*t}function Gb(n,t){return n*n*n*t}function Jr(n,t,e,i,s){return Hb(n,t)+kb(n,e)+Vb(n,i)+Gb(n,s)}class nm extends oi{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wb extends oi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class im extends oi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xb extends oi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sm extends oi{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rm extends oi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class om extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Of(a,l.x,c.x,h.x,u.x),Of(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Ia=Object.freeze({__proto__:null,ArcCurve:Fb,CatmullRomCurve3:em,CubicBezierCurve:nm,CubicBezierCurve3:Wb,EllipseCurve:Dh,LineCurve:im,LineCurve3:Xb,QuadraticBezierCurve:sm,QuadraticBezierCurve3:rm,SplineCurve:om});class qb extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Ia[s.type]().fromJSON(s))}return this}}class Qc extends qb{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new im(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new sm(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new nm(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new om(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Dh(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nh extends Ie{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,f=new vt,d=new D,g=new D,_=new D;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=e;b++){const y=i+b*h*s,v=Math.sin(y),U=Math.cos(y);for(let P=0;P<=t.length-1;P++){u.x=t[P].x*v,u.y=t[P].y,u.z=t[P].x*U,o.push(u.x,u.y,u.z),f.x=b/e,f.y=P/(t.length-1),a.push(f.x,f.y);const L=l[3*P+0]*v,A=l[3*P+1],S=l[3*P+0]*U;c.push(L,A,S)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){const v=y+b*t.length,U=v,P=v+t.length,L=v+t.length+1,A=v+1;r.push(U,P,A),r.push(L,A,P)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nh(t.points,t.segments,t.phiStart,t.phiLength)}}class Fh extends Nh{constructor(t=1,e=1,i=4,s=8){const r=new Qc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Fh(t.radius,t.length,t.capSegments,t.radialSegments)}}class po extends Ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zn extends Ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function b(){const v=new D,U=new D;let P=0;const L=(e-t)/i;for(let A=0;A<=r;A++){const S=[],M=A/r,T=M*(e-t)+t;for(let N=0;N<=s;N++){const k=N/s,V=k*l+a,Q=Math.sin(V),q=Math.cos(V);U.x=T*Q,U.y=-M*i+m,U.z=T*q,u.push(U.x,U.y,U.z),v.set(Q,L,q).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-M),S.push(g++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const M=_[S][A],T=_[S+1][A],N=_[S+1][A+1],k=_[S][A+1];(t>0||S!==0)&&(h.push(M,T,k),P+=3),(e>0||S!==r-1)&&(h.push(T,N,k),P+=3)}c.addGroup(p,P,0),p+=P}function y(v){const U=g,P=new vt,L=new D;let A=0;const S=v===!0?t:e,M=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const T=g;for(let N=0;N<=s;N++){const V=N/s*l+a,Q=Math.cos(V),q=Math.sin(V);L.x=S*q,L.y=m*M,L.z=S*Q,u.push(L.x,L.y,L.z),f.push(0,M,0),P.x=Q*.5+.5,P.y=q*.5*M+.5,d.push(P.x,P.y),g++}for(let N=0;N<s;N++){const k=U+N,V=T+N;v===!0?h.push(V,V+1,k):h.push(V+1,V,k),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oh extends Ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const y=new D,v=new D,U=new D;for(let P=0;P<e.length;P+=3)d(e[P+0],y),d(e[P+1],v),d(e[P+2],U),l(y,v,U,b)}function l(b,y,v,U){const P=U+1,L=[];for(let A=0;A<=P;A++){L[A]=[];const S=b.clone().lerp(v,A/P),M=y.clone().lerp(v,A/P),T=P-A;for(let N=0;N<=T;N++)N===0&&A===P?L[A][N]=S:L[A][N]=S.clone().lerp(M,N/T)}for(let A=0;A<P;A++)for(let S=0;S<2*(P-A)-1;S++){const M=Math.floor(S/2);S%2===0?(f(L[A][M+1]),f(L[A+1][M]),f(L[A][M])):(f(L[A][M+1]),f(L[A+1][M+1]),f(L[A+1][M]))}}function c(b){const y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(b),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const b=new D;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];const v=m(b)/2/Math.PI+.5,U=p(b)/Math.PI+.5;o.push(v,1-U)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const y=o[b+0],v=o[b+2],U=o[b+4],P=Math.max(y,v,U),L=Math.min(y,v,U);P>.9&&L<.1&&(y<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),U<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){const v=b*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const b=new D,y=new D,v=new D,U=new D,P=new vt,L=new vt,A=new vt;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),P.set(o[M+0],o[M+1]),L.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),U.copy(b).add(y).add(v).divideScalar(3);const T=m(U);_(P,M+0,b,T),_(L,M+2,y,T),_(A,M+4,v,T)}}function _(b,y,v,U){U<0&&b.x===1&&(o[y]=b.x-1),v.x===0&&v.z===0&&(o[y]=U/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oh(t.vertices,t.indices,t.radius,t.details)}}class Ls extends Qc{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Qc().fromJSON(s))}return this}}const Yb={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=am(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=Jb(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return mo(r,o,e,a,l,d,0),o}};function am(n,t,e,i,s){let r,o;if(s===cw(n,t,e,i)>0)for(r=t;r<e;r+=i)o=zf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=zf(r,n[r],n[r+1],o);return o&&tl(o,o.next)&&(_o(o),o=o.next),o}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(tl(e,e.next)||Te(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&iw(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?jb(n,i,s,r):$b(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),_o(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Zb(As(n),t,e),mo(n,t,e,i,s,r,2)):o===2&&Kb(n,t,e,i,s,r):mo(As(n),t,e,i,s,r,1);break}}}function $b(n){const t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&nr(s,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jb(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=th(d,g,t,e,i),b=th(_,m,t,e,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&nr(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&nr(a,h,l,u,c,f,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&nr(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&nr(a,h,l,u,c,f,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Zb(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!tl(s,r)&&lm(s,i,i.next,r)&&go(s,r)&&go(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),_o(i),_o(i.next),i=n=r),i=i.next}while(i!==n);return As(i)}function Kb(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ow(o,a)){let l=cm(o,a);o=As(o,o.next),l=As(l,l.next),mo(o,t,e,i,s,r,0),mo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Jb(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=am(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(rw(c));for(s.sort(Qb),r=0;r<s.length;r++)e=tw(s[r],e);return e}function Qb(n,t){return n.x-t.x}function tw(n,t){const e=ew(n,t);if(!e)return t;const i=cm(e,n);return As(i,i.next),As(e,e.next)}function ew(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&nr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),go(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&nw(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function nw(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function iw(n,t,e,i){let s=n;do s.z===0&&(s.z=th(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sw(s)}function sw(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function th(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rw(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function nr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ow(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!aw(n,t)&&(go(n,t)&&go(t,n)&&lw(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||tl(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function tl(n,t){return n.x===t.x&&n.y===t.y}function lm(n,t,e,i){const s=sa(Te(n,t,e)),r=sa(Te(n,t,i)),o=sa(Te(e,i,n)),a=sa(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&ia(n,e,t)||r===0&&ia(n,i,t)||o===0&&ia(e,n,i)||a===0&&ia(e,t,i))}function ia(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sa(n){return n>0?1:n<0?-1:0}function aw(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function go(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function lw(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cm(n,t){const e=new eh(n.i,n.x,n.y),i=new eh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zf(n,t,e,i){const s=new eh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cw(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class qi{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return qi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Bf(t),Hf(i,t);let o=t.length;e.forEach(Bf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hf(i,e[l]);const a=Yb.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Bf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class vo extends Ie{constructor(t=new Ls([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:hw;let y,v=!1,U,P,L,A;p&&(y=p.getSpacedPoints(h),v=!0,f=!1,U=p.computeFrenetFrames(h,!1),P=new D,L=new D,A=new D),f||(m=0,d=0,g=0,_=0);const S=a.extractPoints(c);let M=S.shape;const T=S.holes;if(!qi.isClockWise(M)){M=M.reverse();for(let R=0,O=T.length;R<O;R++){const E=T[R];qi.isClockWise(E)&&(T[R]=E.reverse())}}const k=qi.triangulateShape(M,T),V=M;for(let R=0,O=T.length;R<O;R++){const E=T[R];M=M.concat(E)}function Q(R,O,E){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(O,E)}const q=M.length,rt=k.length;function G(R,O,E){let Z,H,J;const K=R.x-O.x,tt=R.y-O.y,X=E.x-R.x,w=E.y-R.y,x=K*K+tt*tt,z=K*w-tt*X;if(Math.abs(z)>Number.EPSILON){const F=Math.sqrt(x),B=Math.sqrt(X*X+w*w),Y=O.x-tt/F,lt=O.y+K/F,at=E.x-w/B,ct=E.y+X/B,bt=((at-Y)*w-(ct-lt)*X)/(K*w-tt*X);Z=Y+K*bt-R.x,H=lt+tt*bt-R.y;const ot=Z*Z+H*H;if(ot<=2)return new vt(Z,H);J=Math.sqrt(ot/2)}else{let F=!1;K>Number.EPSILON?X>Number.EPSILON&&(F=!0):K<-Number.EPSILON?X<-Number.EPSILON&&(F=!0):Math.sign(tt)===Math.sign(w)&&(F=!0),F?(Z=-tt,H=K,J=Math.sqrt(x)):(Z=K,H=tt,J=Math.sqrt(x/2))}return new vt(Z/J,H/J)}const ht=[];for(let R=0,O=V.length,E=O-1,Z=R+1;R<O;R++,E++,Z++)E===O&&(E=0),Z===O&&(Z=0),ht[R]=G(V[R],V[E],V[Z]);const dt=[];let gt,St=ht.concat();for(let R=0,O=T.length;R<O;R++){const E=T[R];gt=[];for(let Z=0,H=E.length,J=H-1,K=Z+1;Z<H;Z++,J++,K++)J===H&&(J=0),K===H&&(K=0),gt[Z]=G(E[Z],E[J],E[K]);dt.push(gt),St=St.concat(gt)}for(let R=0;R<m;R++){const O=R/m,E=d*Math.cos(O*Math.PI/2),Z=g*Math.sin(O*Math.PI/2)+_;for(let H=0,J=V.length;H<J;H++){const K=Q(V[H],ht[H],Z);pt(K.x,K.y,-E)}for(let H=0,J=T.length;H<J;H++){const K=T[H];gt=dt[H];for(let tt=0,X=K.length;tt<X;tt++){const w=Q(K[tt],gt[tt],Z);pt(w.x,w.y,-E)}}}const Bt=g+_;for(let R=0;R<q;R++){const O=f?Q(M[R],St[R],Bt):M[R];v?(L.copy(U.normals[0]).multiplyScalar(O.x),P.copy(U.binormals[0]).multiplyScalar(O.y),A.copy(y[0]).add(L).add(P),pt(A.x,A.y,A.z)):pt(O.x,O.y,0)}for(let R=1;R<=h;R++)for(let O=0;O<q;O++){const E=f?Q(M[O],St[O],Bt):M[O];v?(L.copy(U.normals[R]).multiplyScalar(E.x),P.copy(U.binormals[R]).multiplyScalar(E.y),A.copy(y[R]).add(L).add(P),pt(A.x,A.y,A.z)):pt(E.x,E.y,u/h*R)}for(let R=m-1;R>=0;R--){const O=R/m,E=d*Math.cos(O*Math.PI/2),Z=g*Math.sin(O*Math.PI/2)+_;for(let H=0,J=V.length;H<J;H++){const K=Q(V[H],ht[H],Z);pt(K.x,K.y,u+E)}for(let H=0,J=T.length;H<J;H++){const K=T[H];gt=dt[H];for(let tt=0,X=K.length;tt<X;tt++){const w=Q(K[tt],gt[tt],Z);v?pt(w.x,w.y+y[h-1].y,y[h-1].x+E):pt(w.x,w.y,u+E)}}}it(),mt();function it(){const R=s.length/3;if(f){let O=0,E=q*O;for(let Z=0;Z<rt;Z++){const H=k[Z];Lt(H[2]+E,H[1]+E,H[0]+E)}O=h+m*2,E=q*O;for(let Z=0;Z<rt;Z++){const H=k[Z];Lt(H[0]+E,H[1]+E,H[2]+E)}}else{for(let O=0;O<rt;O++){const E=k[O];Lt(E[2],E[1],E[0])}for(let O=0;O<rt;O++){const E=k[O];Lt(E[0]+q*h,E[1]+q*h,E[2]+q*h)}}i.addGroup(R,s.length/3-R,0)}function mt(){const R=s.length/3;let O=0;Tt(V,O),O+=V.length;for(let E=0,Z=T.length;E<Z;E++){const H=T[E];Tt(H,O),O+=H.length}i.addGroup(R,s.length/3-R,1)}function Tt(R,O){let E=R.length;for(;--E>=0;){const Z=E;let H=E-1;H<0&&(H=R.length-1);for(let J=0,K=h+m*2;J<K;J++){const tt=q*J,X=q*(J+1),w=O+Z+tt,x=O+H+tt,z=O+H+X,F=O+Z+X;Ot(w,x,z,F)}}}function pt(R,O,E){l.push(R),l.push(O),l.push(E)}function Lt(R,O,E){Dt(R),Dt(O),Dt(E);const Z=s.length/3,H=b.generateTopUV(i,s,Z-3,Z-2,Z-1);I(H[0]),I(H[1]),I(H[2])}function Ot(R,O,E,Z){Dt(R),Dt(O),Dt(Z),Dt(O),Dt(E),Dt(Z);const H=s.length/3,J=b.generateSideWallUV(i,s,H-6,H-3,H-2,H-1);I(J[0]),I(J[1]),I(J[3]),I(J[1]),I(J[2]),I(J[3])}function Dt(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function I(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return uw(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ia[s.type]().fromJSON(s)),new vo(i,t.options)}}const hw={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-u),new vt(f,1-g),new vt(_,1-p)]:[new vt(a,1-l),new vt(h,1-u),new vt(d,1-g),new vt(m,1-p)]}};function uw(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class zh extends Oh{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zh(t.radius,t.detail)}}class Da extends Ie{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new D,g=new vt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,y=b,v=b+i+1,U=b+i+2,P=b+1;a.push(y,v,P),a.push(v,U,P)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class el extends Ie{constructor(t=new Ls([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;qi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];qi.isClockWise(b)===!0&&(g[m]=b.reverse())}const _=qi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){const b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){const b=_[m],y=b[0]+u,v=b[1]+u,U=b[2]+u;i.push(y,v,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return fw(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new el(i,t.curveSegments)}}function fw(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class lr extends Ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],y=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let U=0;U<=e;U++){const P=U/e;u.x=-t*Math.cos(s+P*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+P*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(P+v,1-y),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const y=h[p][b+1],v=h[p][b],U=h[p+1][b],P=h[p+1][b+1];(p!==0||o>0)&&d.push(y,v,P),(p!==i-1||l<Math.PI)&&d.push(v,U,P)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cs extends Ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bh extends Ie{constructor(t=new rm(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new vt;let h=new D;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),p()}function m(y){h=t.getPointAt(y/e,h);const v=o.normals[y],U=o.binormals[y];for(let P=0;P<=s;P++){const L=P/s*Math.PI*2,A=Math.sin(L),S=-Math.cos(L);l.x=S*v.x+A*U.x,l.y=S*v.y+A*U.y,l.z=S*v.z+A*U.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const U=(s+1)*(y-1)+(v-1),P=(s+1)*y+(v-1),L=(s+1)*y+v,A=(s+1)*(y-1)+v;g.push(U,P,A),g.push(P,L,A)}}function b(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bh(new Ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class oe extends Sr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Np,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const kf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class dw{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const pw=new dw;class hm{constructor(t){this.manager=t!==void 0?t:pw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}hm.DEFAULT_MATERIAL_NAME="__DEFAULT";class mw extends hm{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=kf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=fo("img");function l(){h(),kf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class nl extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class um extends nl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zl=new ge,Vf=new D,Gf=new D;class Hh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rh,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gw extends Hh{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=gr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class _w extends nl{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gw}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Wf=new ge,Dr=new D,Kl=new D;class vw extends Hh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Dr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Dr),Kl.copy(i.position),Kl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Kl),i.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Wf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wf)}}class cr extends nl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vw}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xw extends Hh{constructor(){super(new Yp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fm extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new xw}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Xf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xf(){return performance.now()}const qf=new ge;class Mw{constructor(t,e,i=0,s=1/0){this.ray=new Ah(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ch,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qf),this}intersectObject(t,e=!0,i=[]){return nh(t,this,i,e),i.sort(Yf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)nh(t[s],this,i,e);return i.sort(Yf),i}}function Yf(n,t){return n.distance-t.distance}function nh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)nh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_h);class pm extends Ih{constructor(){super();const t=new te;t.deleteAttribute("uv");const e=new oe({side:Ge}),i=new oe,s=new cr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new yt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new yt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new yt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new yt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new yt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new yt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new yt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new yt(t,js(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new yt(t,js(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new yt(t,js(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new yt(t,js(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new yt(t,js(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new yt(t,js(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function js(n){const t=new En;return t.color.setScalar(n),t}const Zt={linear:n=>n,in:n=>n*n,out:n=>1-Math.pow(1-n,3),inOut:n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2,outBack:n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2)};class mm{constructor(){ft(this,"items",[])}tween(t,e,i=Zt.inOut){return new Promise(s=>{this.items.push({elapsed:0,duration:Math.max(t,1e-4),onUpdate:e,ease:i,resolve:s})})}wait(t){return this.tween(t,()=>{})}update(t){const e=[];for(const i of this.items){i.elapsed+=t;const s=Math.min(1,i.elapsed/i.duration);i.onUpdate(i.ease(s)),s>=1&&e.push(i)}e.length&&(this.items=this.items.filter(i=>!e.includes(i)),e.forEach(i=>i.resolve()))}}const $t=(n,t,e)=>n+(t-n)*e,Un=(n,t,e)=>Math.min(e,Math.max(t,n)),Kt={chocolate:"#3a1d12",brooklyn:"#4b2417",saddle:"#9b5c33",chalk:"#f2ebe0",brass:"#c9a35a",brassLight:"#ead193",black:"#1e1a17",blush:"#e4b3a8"},ri='"Bodoni Moda", "Didot", "Times New Roman", serif',xs='"Noto Serif TC", "Songti TC", serif',yw={bg:"#b7a07a",mark:"#86704f"};function $f(n,t,e,i,s,r){const o=i*.9,a=new Path2D;a.ellipse(t-o,e,i,s,0,0,Math.PI*2),a.moveTo(t+o+i,e),a.ellipse(t+o,e,i,s,0,0,Math.PI*2);const l=[-1,1].map(c=>{const h=new Path2D;return h.ellipse(t+c*o-c*i*.26,e-s*.05,i*.665,s*.7,0,0,Math.PI*2),h});n.save(),n.fillStyle=r.mark,n.fill(a,"nonzero"),n.clip(a,"nonzero"),n.globalCompositeOperation="destination-out",n.fillStyle="#000";for(const c of l)n.fill(c);if(n.globalCompositeOperation="source-over",r.bg){n.fillStyle=r.bg;for(const c of l)n.fill(c)}n.restore()}function kh(n,t,e,i){n.clearRect(0,0,t,e),i.bg&&(n.fillStyle=i.bg,n.fillRect(0,0,t,e));const s=t/2,r=e/2;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let l=0;l<2;l++)for(let c=0;c<2;c++){const h=a*t+l*s+s/2,u=o*e+c*r+r/2;(l+c)%2===0?$f(n,h,u,r*.5,r*.36,i):$f(n,h,u,r*.37,r*.5,i)}}const Vh=1.71;function jf(n,t){const e=document.createElement("canvas");return e.width=Math.round(n*Vh),e.height=n,kh(e.getContext("2d"),e.width,e.height,t),e.toDataURL("image/png")}function gm(n,t,e=yw){const i=document.createElement("canvas");i.width=820,i.height=480;const s=i.getContext("2d"),r=new cn(i);r.colorSpace=Se,r.wrapS=r.wrapT=ws,r.repeat.set(n,t),r.anisotropy=8;const o=new Float32Array(i.width*i.height).map(()=>(Math.random()-.5)*12);return Ji(()=>{kh(s,i.width,i.height,e);const a=s.getImageData(0,0,i.width,i.height);for(let l=0;l<o.length;l++)a.data[l*4]+=o[l],a.data[l*4+1]+=o[l],a.data[l*4+2]+=o[l];s.putImageData(a,0,0),r.needsUpdate=!0}),r}function To(n,t,e,i,s=1.45,r=1/0){const o=n.measureText(t).width,a=Math.min(s,r/o);n.save(),n.translate(e,i),n.scale(a,1),n.fillText(t,0,0),n.restore()}function Ua(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),i=e.createImageData(256,256);for(let r=0;r<i.data.length;r+=4){const o=128+(Math.random()-.5)*70;i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=255}e.putImageData(i,0,0),e.filter="blur(1.2px)",e.drawImage(t,0,0);const s=new cn(t);return s.wrapS=s.wrapT=ws,s.repeat.set(3,3),s}function xo(n,t,e=.5){return new oe({color:n,roughness:e,metalness:0,bumpMap:t,bumpScale:1.4})}function Ki(){return new oe({color:Kt.brass,roughness:.28,metalness:.9})}function Gh(n,t,e){return new oe({map:gm(n,t,e),roughness:.75})}function Ji(n,t=""){if(n(),"fonts"in document){const e="生日快樂"+t;Promise.all([document.fonts.load(`700 100px ${ri}`),document.fonts.load(`800 100px ${ri}`,"C"),document.fonts.load(`500 40px ${xs}`,e),document.fonts.load(`600 40px ${xs}`,e),document.fonts.load(`700 40px ${xs}`,e)]).catch(()=>{}).then(()=>n())}}class Jl{constructor(t,e,i,s,r,o=240,a){ft(this,"mesh");ft(this,"wrapLength");ft(this,"lead",new D);ft(this,"pts");ft(this,"nrms",[]);ft(this,"cum",[0]);ft(this,"samples");ft(this,"pos");ft(this,"nor");this.widthDir=i,this.width=s,this.segments=o,this.pts=[...t,...e.slice(1)],this.nrms=a??[];for(let d=1;d<this.pts.length;d++)this.cum.push(this.cum[d-1]+this.pts[d].distanceTo(this.pts[d-1]));this.wrapLength=this.cum[t.length-1],this.samples=Array.from({length:o+1},()=>new D);const l=o+1,c=new Ie;this.pos=new Je(new Float32Array(l*6),3),this.nor=new Je(new Float32Array(l*6),3);const h=new Float32Array(l*4),u=[],f=s*.6;for(let d=0;d<l;d++){const g=d/o*this.wrapLength/f;if(h.set([g,0,g,1],d*4),d<o){const _=d*2;u.push(_,_+1,_+2,_+1,_+3,_+2)}}c.setAttribute("position",this.pos),c.setAttribute("normal",this.nor),c.setAttribute("uv",new Je(h,2)),c.setIndex(u),this.mesh=new yt(c,r),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.setPull(0)}setPath(t,e,i){this.pts=t,this.nrms=i??[],this.cum=[0];for(let s=1;s<t.length;s++)this.cum.push(this.cum[s-1]+t[s].distanceTo(t[s-1]));this.wrapLength=e??this.cum[this.cum.length-1],this.setPull(0)}setPull(t){const e=this.wrapLength,i=this.samples,s=[];for(let l=0;l<=this.segments;l++)s.push(this.sample(t+e*l/this.segments,i[l]));const r=new D,o=new D,a=new D;for(let l=0;l<=this.segments;l++){o.subVectors(i[Math.min(l+1,this.segments)],i[Math.max(l-1,0)]).normalize();const c=s[l];c&&r.crossVectors(o,c),(!c||r.lengthSq()<1e-6)&&(r.copy(this.widthDir).addScaledVector(o,-this.widthDir.dot(o)),r.lengthSq()<1e-6&&r.copy(this.widthDir)),r.normalize(),a.crossVectors(r,o).normalize(),r.multiplyScalar(this.width/2),this.pos.setXYZ(l*2,i[l].x-r.x,i[l].y-r.y,i[l].z-r.z),this.pos.setXYZ(l*2+1,i[l].x+r.x,i[l].y+r.y,i[l].z+r.z),this.nor.setXYZ(l*2,a.x,a.y,a.z),this.nor.setXYZ(l*2+1,a.x,a.y,a.z)}this.pos.needsUpdate=!0,this.nor.needsUpdate=!0,this.lead.copy(i[this.segments])}sample(t,e){const{cum:i,pts:s,nrms:r}=this,o=s.length-1;if(t<=0)return e.copy(s[0]),r[0]??null;if(t>=i[o])return e.copy(s[o]),r[o]??null;let a=0,l=o;for(;l-a>1;){const f=a+l>>1;i[f]<=t?a=f:l=f}const c=(t-i[a])/(i[l]-i[a]||1);e.lerpVectors(s[a],s[l],c);const h=r[a],u=r[l];return!h||!u?null:h.clone().lerp(u,c).normalize()}}const Sw="#8a4d1c",bw="#a7814e",Zf="#3a3532";function ww(){const n=document.createElement("canvas");n.width=64,n.height=32;const t=n.getContext("2d");t.fillStyle=Sw,t.fillRect(0,0,64,32);for(let i=0;i<64;i+=4)t.fillStyle="rgba(255, 230, 190, 0.1)",t.fillRect(i,0,2,32),t.fillStyle="rgba(60, 25, 0, 0.16)",t.fillRect(i+2,0,2,32);t.fillStyle="rgba(255, 220, 160, 0.16)",t.fillRect(0,0,64,2),t.fillRect(0,30,64,2);const e=new cn(n);return e.colorSpace=Se,e.wrapS=e.wrapT=ws,e.anisotropy=4,e}function Ew(){const n=document.createElement("canvas");n.width=128,n.height=192;const t=n.getContext("2d"),e=new cn(n);return e.colorSpace=Se,Ji(()=>{Tw(t),e.needsUpdate=!0}),e}function Tw(n){n.fillStyle=Kt.brooklyn,n.fillRect(0,0,128,192),n.setLineDash([6,5]),n.strokeStyle="rgba(234, 209, 147, 0.55)",n.lineWidth=2,n.strokeRect(10,10,108,172),n.setLineDash([]),n.fillStyle=Kt.brass,n.beginPath(),n.arc(64,30,9,0,Math.PI*2),n.fill(),n.fillStyle=Kt.brassLight,n.textAlign="center",n.textBaseline="middle",n.font=`700 64px ${ri}`,To(n,"31",64,112,1.4,96)}function Kf(n=0){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle=bw,e.fillRect(0,0,512,512),n&&(e.fillStyle=`rgba(255, 245, 225, ${n})`,e.fillRect(0,0,512,512));for(let s=0;s<2600;s++){const r=Math.random()*512,o=Math.random()*512,a=Math.random()*Math.PI,l=2+Math.random()*7;e.strokeStyle=Math.random()<.5?"rgba(90, 60, 25, 0.12)":"rgba(255, 240, 210, 0.14)",e.lineWidth=.6+Math.random()*.8,e.beginPath(),e.moveTo(r,o),e.lineTo(r+Math.cos(a)*l,o+Math.sin(a)*l),e.stroke()}const i=new cn(t);return i.colorSpace=Se,i.wrapS=i.wrapT=ws,i.repeat.set(2,2),i.anisotropy=4,i}function Aw(n){const e=Math.round(1024*n),i=document.createElement("canvas");i.width=1024,i.height=e;const s=i.getContext("2d"),r=new cn(i);r.colorSpace=Se,r.anisotropy=8;const o=new Image,a=()=>{s.clearRect(0,0,1024,e),s.fillStyle=Zf,s.globalAlpha=.9;const l=1024/2,c=e*.5,h=Math.round(1024*.075);if(o.complete&&o.naturalWidth){const u=h*.95,f=u*o.naturalWidth/o.naturalHeight,d=document.createElement("canvas");d.width=Math.ceil(f),d.height=Math.ceil(u);const g=d.getContext("2d");g.drawImage(o,0,0,f,u),g.globalCompositeOperation="source-in",g.fillStyle=Zf,g.fillRect(0,0,f,u),s.drawImage(d,l-f/2+h*.5,c-h*1.75)}s.textAlign="center",s.textBaseline="middle",s.font=`600 ${h}px ${ri}`,To(s,"COACH",l,c,1.45,1024*.42),s.font=`500 ${Math.round(h*.26)}px ${ri}`,s.letterSpacing=`${Math.round(h*.08)}px`,s.fillText("NEW YORK",l+h*.04,c+h*.78),s.letterSpacing="0px",s.globalAlpha=1,r.needsUpdate=!0};return o.onload=()=>Ji(a),o.src=Mp,Ji(a),r}function _m(n=1,t={}){const e=new Ee,i=n,s=n*(t.depth??1),r=n*(t.baseH??.78),o=n*(t.lidH??.2),a=Math.min(i,s),l=r+o,c=Kf(),h=new oe({map:c,roughness:.85,side:_n}),u=new oe({map:Kf(.25),roughness:.9,side:_n}),f=new En({visible:!1}),d=new yt(new te(i,r,s),[h,h,f,u,h,h]);d.position.y=r/2,d.castShadow=!0,d.receiveShadow=!0,e.add(d);const g=new yt(new te(i-a*.03,r*.99,s-a*.03),[u,u,f,u,u,u]);g.position.y=r/2+.001,e.add(g);const _=new oe({map:ww(),roughness:.45,metalness:.08,side:_n}),m=a*.13,p=a*.03,b=i*.5,y=s*.5,v=b+p,U=y+p,P=new D(i*.27,l,s*.16),L=new D(0,1,0),A=new D(0,-1,0),S=new D(1,0,0),M=new D(-1,0,0),T=new D(0,0,-1),N=[],k=[],V=(O,E,Z,...H)=>{for(const J of H)N.push(new D(O,E,Z)),k.push(J)};let Q=a*.008;const q=P.z;V(P.x,l+Q,q,L),V(v+Q,l+Q,q,L,S),V(v+Q,r,q,S,A),V(b+Q,r,q,A,S),V(b+Q,-Q,q,S,A),V(-b-Q,-Q,q,A,M),V(-b-Q,r,q,M,A),V(-v-Q,r,q,A,M),V(-v-Q,l+Q,q,M,L),V(P.x,l+Q,q,L),Q=a*.014;const rt=i*.4,G=-s*.06;V(P.x,l+Q,q,L),V(rt,l+Q,-U-Q,L,T),V(rt,r,-U-Q,T,A),V(rt,r,-y-Q,A,T),V(rt,-Q,-y-Q,T,A),V(b+Q,-Q,G,A,S),V(b+Q,r,G,S,A),V(v+Q,r,G,A,S),V(v+Q,l+Q,G,S,L),V(P.x,l+Q,q,L);const ht=new D(.55,0,.83).normalize(),dt=new Jl(N,[N[N.length-1]],new D(ht.z,0,-ht.x),m,_,420,k);e.add(dt.mesh);const gt=new Ee;gt.position.y=r;const St=new yt(new te(v*2,o,U*2),h);St.position.y=o/2,St.castShadow=!0,St.receiveShadow=!0,gt.add(St);const Bt=new yt(new Fe(v*2,U*2),new oe({map:Aw(U/v),transparent:!0,roughness:.8,depthWrite:!1}));Bt.rotation.x=-Math.PI/2,Bt.position.set(-i*.13,o+.002,-s*.06),gt.add(Bt);const it=new Ee;it.position.set(P.x,o,P.z);const mt=[],Tt=[],pt=U-P.z+a*.01;for(const O of[-1,1]){const E=a*.32,Z=a*.16,H=.38,J=[];for(let B=0;B<=40;B++){const Y=B/40*Math.PI*2,lt=E/2*(1-Math.cos(Y)),at=Z/2*Math.sin(Y)*Math.pow((1-Math.cos(Y))/2,.35);J.push(new D(O*(lt*Math.cos(H)-at*Math.sin(H)),a*.045+lt*Math.sin(H)+at*Math.cos(H),-a*.05*Math.sin(Y/2)))}const K=new Jl(J,[J[J.length-1]],new D(0,0,1),m*.92,_,60);it.add(K.mesh),mt.push({strip:K,path:J});const tt=new D(O*.55,0,.83).normalize(),X=a*.62,w=pt/tt.z,x=[new D(0,a*.04,0),new D(tt.x*a*.1,a*.012,tt.z*a*.1)];w<X?(x.push(new D(tt.x*w,a*.006,tt.z*w)),x.push(new D(tt.x*(w+a*.02),-a*.03,tt.z*w+a*.012)),x.push(new D(tt.x*(w+a*.04),-(X-w),tt.z*w+a*.03))):x.push(new D(tt.x*X,a*.004,tt.z*X));const z=new D(tt.z,0,-tt.x);O<0&&z.negate();const F=new Jl(x,[x[x.length-1]],z,m*.9,_,40);it.add(F.mesh),Tt.push({strip:F,path:x})}const Lt=new yt(new Fh(a*.045,m*.7,6,12),_);Lt.rotation.x=Math.PI/2,Lt.scale.set(1,1,.8),Lt.position.y=a*.045,Lt.castShadow=!0,it.add(Lt);const Ot=new oe({map:Ew(),roughness:.5}),Dt=new Ee;Dt.position.set(-a*.12,a*.02,pt+a*.01),Dt.rotation.z=.12;const I=new yt(new zn(a*.006,a*.006,a*.12,6),Ki());I.position.y=-a*.06;const R=new yt(new te(a*.16,a*.24,a*.015),Ot);return R.position.set(0,-a*.24,a*.012),R.castShadow=!0,Dt.add(I,R),it.add(Dt),gt.add(it),e.add(gt),{group:e,base:d,lid:gt,bow:it,loops:mt,tails:Tt,knot:Lt,tag:Dt,main:dt,mainPath:N,mainNormals:k,ribbonMaterial:_,height:l,unit:a}}const Zs={hx:.245,hz:.085,bodyH:.4};let Ks=null,ra=null;function Cw(){if(Ks&&ra)return{bagGeo:Ks,strapGeo:ra};const n=new Ls;n.moveTo(-.2,0),n.lineTo(.2,0),n.quadraticCurveTo(.23,0,.225,.03),n.lineTo(.19,.3),n.quadraticCurveTo(.175,.37,.12,.38),n.quadraticCurveTo(.06,.27,0,.27),n.quadraticCurveTo(-.06,.27,-.12,.38),n.quadraticCurveTo(-.175,.37,-.19,.3),n.lineTo(-.225,.03),n.quadraticCurveTo(-.23,0,-.2,0),Ks=new vo(n,{depth:.11,bevelEnabled:!0,bevelThickness:.03,bevelSize:.018,bevelSegments:4,curveSegments:16}),Ks.translate(0,.018,-.055),Ks.computeVertexNormals();const t=new em([new D(.115,.37,0),new D(.15,.5,0),new D(.09,.64,0),new D(0,.68,0),new D(-.09,.64,0),new D(-.15,.5,0),new D(-.115,.37,0)]);return ra=new Bh(t,48,.017,8),{bagGeo:Ks,strapGeo:ra}}function Rw(n,t){const{bagGeo:e,strapGeo:i}=Cw(),s={chocolate:Kt.brooklyn,chalk:Kt.chalk,black:Kt.black,saddle:Kt.saddle,blush:Kt.blush},r=xo(n==="signature"?Kt.saddle:s[n],t,.45),o=n==="signature"?Gh(3,5.1):r,a=Ki(),l=new Ee,c=new yt(e,o),h=new yt(i,r);h.scale.z=.55,l.add(c,h);const u=new yt(new te(.08,.012,.004),a);u.position.set(0,.2,.087),l.add(u);for(let d=0;d<4;d++){const g=new yt(new lr(.008,6,4),a);g.position.set(.19+d*.008,.33-d*.025,.06),l.add(g)}const f=new yt(new te(.065,.1,.012),r);return f.position.set(.225,.2,.065),f.rotation.z=.18,l.add(f),l.traverse(d=>{d.castShadow=!0,d.receiveShadow=!0}),l}const Js={hx:.215,hz:.075,bodyH:.29};function Pw(n,t,e){const i=new Ls;return i.moveTo(-n/2+e,0),i.lineTo(n/2-e,0),i.quadraticCurveTo(n/2,0,n/2,e),i.lineTo(n/2,t-e),i.quadraticCurveTo(n/2,t,n/2-e,t),i.lineTo(-n/2+e,t),i.quadraticCurveTo(-n/2,t,-n/2,t-e),i.lineTo(-n/2,e),i.quadraticCurveTo(-n/2,0,-n/2+e,0),i}let oa=null;function Lw(){if(oa)return oa;const n=new vo(Pw(.39,.26,.05),{depth:.1,bevelEnabled:!0,bevelThickness:.025,bevelSize:.012,bevelSegments:4,curveSegments:10});n.translate(0,.012,-.05),n.computeVertexNormals();const t=new Ls,e=.41,i=.285,s=.1,r=.08;t.moveTo(-e/2,i),t.lineTo(e/2,i),t.lineTo(e/2,s+r),t.quadraticCurveTo(e/2,s,e/2-r,s),t.lineTo(-e/2+r,s),t.quadraticCurveTo(-e/2,s,-e/2,s+r),t.closePath();const o=new vo(t,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:10});o.translate(0,0,.078);const a=new Cs(.1,.016,8,28,Math.PI);return oa={body:n,flap:o,handle:a},oa}function Iw(n,t){const{body:e,flap:i,handle:s}=Lw(),r={chocolate:Kt.brooklyn,chalk:Kt.chalk,black:Kt.black,saddle:Kt.saddle,blush:Kt.blush},o=xo(n==="signature"?Kt.brooklyn:r[n],t,.42),a=n==="signature"?Gh(3,5.1):o,l=Ki(),c=new Ee;c.add(new yt(e,a)),c.add(new yt(i,o));const h=new yt(new te(.41,.014,.17),o);h.position.set(0,.286,0),c.add(h);const u=new yt(new te(.075,.035,.012),l);u.position.set(0,.125,.1),c.add(u);const f=new yt(new Cs(.016,.006,6,16),l);f.position.set(0,.125,.108),c.add(f);const d=new yt(s,o);d.position.set(0,.29,0),d.scale.z=.6,c.add(d);for(const g of[-1,1]){const _=new yt(new Cs(.014,.005,6,12),l);_.position.set(g*.1,.295,0),c.add(_)}return c.traverse(g=>{g.castShadow=!0,g.receiveShadow=!0}),c}const de=3.2,ae=2.6,Re=3.4,xa=Re-.12,aa=xa-.08,Fi=.5,Qe={x:-1.15,z:.85},la={minX:-1.35,maxX:1.35,minZ:-1,maxZ:1},_e={minX:-de/2,maxX:-.7,minZ:.4,maxZ:ae/2},Jf=1.15,Qf=9.8,ca=[0,1,2].map(n=>n*Math.PI*2/3+Math.PI/6),Oi=1.15,gi=.08,Dw=n=>.09+.3*Math.sin(n)+.2*Math.sin(n-.75);function td(n){let t=0,e=1.4;for(let i=0;i<24;i++){const s=(t+e)/2;Dw(s)<n?t=s:e=s}return(t+e)/2}const vm=3;function ed(n){return n>=6?99:n>=4?.9:n>=vm?.55:0}const nd={title:"ANGIE 31",subtitle:"EST. 1995  ·  LIMITED EDITION"},Ur=[{name:"FRONT",yaw:0,pitch:.4},{name:"SIDE",yaw:Math.PI/2,pitch:.35},{name:"TOP",yaw:0,pitch:1.42}],id=new D,Nr=new ti,ha=new xn;class Uw{constructor(t,e){ft(this,"renderer");ft(this,"scene",new Ih);ft(this,"camera",new on(42,1,.1,100));ft(this,"clock",new dm);ft(this,"tweener",new mm);ft(this,"raf",0);ft(this,"resizeObserver");ft(this,"disposed",!1);ft(this,"camTarget",new D(0,1.55,0));ft(this,"camDist",0);ft(this,"tanV",Math.tan(Jn.degToRad(21)));ft(this,"tanH",Math.tan(Jn.degToRad(21)));ft(this,"yaw",Ur[0].yaw);ft(this,"pitch",Ur[0].pitch);ft(this,"viewIndex",0);ft(this,"drag",null);ft(this,"roofParts",[]);ft(this,"x",Qe.x);ft(this,"z",Qe.z);ft(this,"moveX",0);ft(this,"moveZ",0);ft(this,"velX",0);ft(this,"velZ",0);ft(this,"cableLen",Fi);ft(this,"prongs",[gi,gi,gi]);ft(this,"carriage",new Ee);ft(this,"bridge");ft(this,"cable");ft(this,"head",new Ee);ft(this,"hinges",[]);ft(this,"prongSegments",[]);ft(this,"physics",null);ft(this,"giftInChute",!1);ft(this,"hub",new D);ft(this,"prevHub",new D);ft(this,"hubVel",new D);ft(this,"prevHubVel",new D);ft(this,"ring");ft(this,"laser");ft(this,"raycaster",new Mw);ft(this,"grain",Ua());ft(this,"prizes",[]);ft(this,"gift");ft(this,"marker");ft(this,"bulbs",[]);ft(this,"grip",null);ft(this,"falling",[]);ft(this,"settling",0);ft(this,"busy",!1);ft(this,"attempts",0);ft(this,"giftFails",0);ft(this,"elapsed",0);ft(this,"loop",()=>{var u;if(this.disposed)return;this.raf=requestAnimationFrame(this.loop);const t=Math.min(this.clock.getDelta(),.05);this.elapsed+=t;const e=!this.busy,i=Math.cos(this.yaw),s=Math.sin(this.yaw),r=this.moveX*i+this.moveZ*s,o=-this.moveX*s+this.moveZ*i,a=Math.hypot(r,o)||1,l=e?r/Math.max(a,1)*Jf:0,c=e?o/Math.max(a,1)*Jf:0;this.velX=$t(this.velX,l,.25),this.velZ=$t(this.velZ,c,.25),e&&(this.x=Un(this.x+this.velX*t,la.minX,la.maxX),this.z=Un(this.z+this.velZ*t,la.minZ,la.maxZ)),this.tweener.update(t),this.syncClaw(),this.physics&&(this.head.updateMatrixWorld(!0),this.physics.syncClaw(this.head),this.physics.step(t),!this.giftInChute&&this.gift.obj.position.y<-.45&&(this.giftInChute=!0,this.physics.remove(this.gift),this.gift.obj.visible=!1,this.busy||this.celebrate())),this.prevHubVel.copy(this.hubVel),t>0&&this.hubVel.copy(this.hub).sub(this.prevHub).divideScalar(t),this.prevHub.copy(this.hub),this.updateGrip(t),this.updateFalling(t),this.updateAimAid();const h=this.gift.obj;this.marker.visible=h.visible&&((u=this.grip)==null?void 0:u.prize)!==this.gift&&!this.isFalling(this.gift),this.marker.position.set(h.position.x,h.position.y+.95+Math.sin(this.elapsed*3)*.08,h.position.z),this.marker.rotation.y+=t*2,this.bulbs.forEach((f,d)=>{const g=(Math.floor(this.elapsed*6)+d)%3===0;f.material.emissiveIntensity=g?2.2:.25}),this.updateCamera(),this.renderer.render(this.scene,this.camera)});this.container=t,this.emit=e;const i=new Qp({antialias:!0});i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.type=vh,i.toneMapping=xh,i.toneMappingExposure=1.05,i.domElement.style.display="block",i.domElement.style.width="100%",i.domElement.style.height="100%",i.domElement.style.touchAction="none",t.appendChild(i.domElement),this.renderer=i;const s=new La(i);this.scene.environment=s.fromScene(new pm,.04).texture,this.scene.environmentIntensity=.55,s.dispose(),this.scene.background=new Jt("#1c110c"),this.buildLights(),this.buildMachine(),this.buildClaw(),this.buildAimAid(),this.buildPrizes(),Pe.clawPhysics&&this.setupPhysics(),this.bindDrag(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),this.resize(),this.loop()}setMove(t,e){this.moveX=t,this.moveZ=e}cycleView(){this.viewIndex=(this.viewIndex+1)%Ur.length;const t=Ur[this.viewIndex],e=this.yaw,i=this.pitch;let s=(t.yaw-e)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),this.tweener.tween(.6,r=>{this.yaw=e+s*r,this.pitch=$t(i,t.pitch,r)}),t.name}get viewName(){return Ur[this.viewIndex].name}async grab(){if(this.busy||this.disposed)return;if(this.physics)return this.grabPhysics();this.setBusy(!0),this.attempts++,this.emit({type:"attempt",count:this.attempts});const t=this.tweener;let e=this.findPrizeNear(this.x,this.z,.33);const i=Math.hypot(this.gift.obj.position.x-this.x,this.gift.obj.position.z-this.z);this.gift.obj.visible&&!this.isFalling(this.gift)&&i<ed(this.attempts)&&(e=this.gift);const s=e===this.gift,r=s&&this.attempts>=vm,o=e?r?"win":!s||this.giftFails===0?"slipRise":"slipTravel":null;re.drop(),await t.tween(.3,v=>this.setProngs($t(gi,Oi,v)));const a=this.x,l=this.z,c=e?e.obj.position.x:this.x,h=e?e.obj.position.z:this.z,u=e?e.restY+e.centerOffset+e.grabOffset:.62,f=aa-u;await t.tween(.5+(f-Fi)*.55,v=>{this.cableLen=$t(Fi,f,v),this.x=$t(a,c,v),this.z=$t(l,h,v)}),re.clamp();const d=e?this.holdAngles(e):ca.map(()=>gi);if(await t.tween(.35,v=>d.forEach((U,P)=>this.prongs[P]=$t(Oi,U,v))),e){const v=o==="win"?.04:o==="slipTravel"?.1:.2;this.grip=this.makeGrip(e,v)}await t.wait(.3);const g=new Set,_=(v,U,P)=>{U&&!g.has(v)&&(g.add(v),P())};await t.tween(1.15,v=>{this.cableLen=$t(f,Fi,v),o==="slipRise"&&(_("jolt1",v>.12,()=>this.jolt(.035,.9)),_("jolt2",v>.38,()=>{this.jolt(.04,1.4),this.loosen(.1,.35)}),_("drop",v>.6,()=>this.release())),o==="slipTravel"&&_("jolt1",v>.85,()=>this.jolt(.02,.5))});const m=this.x,p=this.z,b=Math.hypot(Qe.x-m,Qe.z-p);await t.tween(.5+b*.55,v=>{this.x=$t(m,Qe.x,v),this.z=$t(p,Qe.z,v),o==="slipTravel"&&(_("jolt2",v>.22,()=>{this.jolt(.035,1.2),this.loosen(.07,.3)}),_("jolt3",v>.4,()=>this.jolt(.03,1)),_("drop",v>.52,()=>this.release()))}),this.grip&&o!=="win"&&this.release();const y=[...this.prongs];if(await t.tween(.3,v=>y.forEach((U,P)=>this.prongs[P]=$t(U,Oi,v))),this.grip&&(this.release(!0),await t.wait(.6)),await t.tween(.3,v=>this.setProngs($t(Oi,gi,v))),r){re.win(),this.emit({type:"message",text:Pe.script.win,tone:"win"}),await t.wait(.6),this.emit({type:"won"});return}for(re.fail(),s&&this.giftFails++;(this.falling.length||this.settling)&&!this.disposed;)await t.wait(.1);this.setBusy(!1)}setupPhysics(){this.setBusy(!0),od(()=>import("./clawPhysics-Cwc1hmUD.js"),[]).then(async({ClawPhysics:t,initPhysics:e})=>{if(await e(),this.disposed)return;this.head.updateMatrixWorld(!0);const i=new t({w:de,d:ae,h:Re},_e,.35,this.head,this.prongSegments);for(const s of this.prizes)i.addPrize(s,{blockedByLid:!0});i.onLand=(s,r)=>{r>1.5&&re.thud()},this.physics=i,this.setBusy(!1)}).catch(()=>this.setBusy(!1))}async celebrate(){this.setBusy(!0),re.win(),this.emit({type:"message",text:Pe.script.win,tone:"win"}),await this.tweener.wait(.6),this.emit({type:"won"})}descentHubY(t,e){let i=0;const s=new yr;for(const r of this.prizes){if(!r.obj.visible)continue;s.setFromObject(r.obj);const o=.16;t>s.min.x-o&&t<s.max.x+o&&e>s.min.z-o&&e<s.max.z+o&&(i=Math.max(i,s.max.y))}return Math.max(.58,i+.1)}async grabPhysics(){const t=this.physics;this.setBusy(!0),this.attempts++,this.emit({type:"attempt",count:this.attempts});const e=this.tweener;let i=this.x,s=this.z;const r=this.gift.obj.visible?t.centerOf(this.gift):null;r&&Math.hypot(r.x-this.x,r.z-this.z)<ed(this.attempts)&&(i=r.x,s=r.z),re.drop(),await e.tween(.3,T=>this.setProngs($t(gi,Oi,T)));const o=this.descentHubY(i,s),a=aa-o,l=this.x,c=this.z;await e.tween(.5+(a-Fi)*.55,T=>{this.cableLen=$t(Fi,a,T),this.x=$t(l,i,T),this.z=$t(c,s,T)}),re.clamp();const h=[!1,!1,!1],u=[[],[],[]];await e.tween(.6,T=>{for(let N=0;N<3;N++){if(h[N])continue;const k=[...t.touching(N*2),...t.touching(N*2+1)];k.length?(h[N]=!0,u[N]=k):this.prongs[N]=$t(Oi,gi,T)}},Zt.linear);let f=null,d=1/0;for(const T of this.prizes){if(!T.obj.visible)continue;const N=t.centerOf(T);if(!N)continue;const k=u.filter(q=>q.includes(T)).length,V=Math.hypot(N.x-this.x,N.z-this.z);(k>=2&&V<Math.max(T.half.x,T.half.z)+.12||k>=1&&V<Math.min(T.half.x,T.half.z)+.08)&&V<d&&(d=V,f=T)}let g=!1;if(!f)for(const T of this.prizes){const N=T.obj.visible?t.centerOf(T):null;if(!N||!u.some(V=>V.includes(T)))continue;const k=Math.hypot(N.x-this.x,N.z-this.z);k<Math.max(T.half.x,T.half.z)+.15&&k<d&&(d=k,f=T,g=!0)}if(f){const T=[...this.prongs];await e.tween(.12,N=>T.forEach((k,V)=>this.prongs[V]=h[V]?k-.03*N:k)),t.attach(f)}await e.wait(.3);const _=f===this.gift,m=_&&this.giftFails>0,p=this.x,b=this.z,y=.6+Math.hypot(Qe.x-p,Qe.z-b)*.6,v=(T,N)=>T<_e.maxX+.75&&N>_e.minZ-.75;let U=1;for(let T=0;T<=1;T+=.01){const N=Zt.inOut(T);if(v($t(p,Qe.x,N),$t(b,Qe.z,N))){U=T;break}}const P=.6;let L=null;if(g&&f!==this.gift)L={phase:"rise",u:.12+Math.random()*.2};else if(f&&!m){const N=Math.min(_?.45:.75,U-P/y);L=N>.12&&Math.random()<.6?{phase:"travel",u:.12+Math.random()*(N-.12)}:{phase:"top",u:0}}let A=!1;const S=()=>{if(A||!t.holding)return;A=!0;const T=this.prongSegments[Math.floor(Math.random()*3)*2+1].localToWorld(new D(0,-.1,0));t.loosen(T),re.slip(),e.wait(.3+Math.random()*.2).then(()=>{t.holding&&t.detach()})};for(await e.tween(1.2,T=>{this.cableLen=$t(a,Fi,T),(L==null?void 0:L.phase)==="rise"&&T>L.u&&S()}),await e.tween(.4,T=>{this.cableLen=Fi+Math.sin(T*Math.PI*2)*.03*(1-T),(L==null?void 0:L.phase)==="top"&&T>.15&&S()},Zt.linear);A&&t.holding;)await e.wait(.05);await e.tween(y,T=>{const N=Zt.inOut(T);this.x=$t(p,Qe.x,N),this.z=$t(b,Qe.z,N),(L==null?void 0:L.phase)==="travel"&&T>L.u&&S(),!m&&v(this.x,this.z)&&S()},Zt.linear);const M=[...this.prongs];if(t.holding&&(m?t.dropIntoChute():t.detach()),await e.tween(.3,T=>M.forEach((N,k)=>this.prongs[k]=$t(N,Oi,T))),m)for(let T=0;T<30&&!this.giftInChute;T++)await e.wait(.1);if(await e.tween(.3,T=>this.setProngs($t(Oi,gi,T))),this.giftInChute)return this.celebrate();re.fail();for(let T=0;T<40&&!t.settled();T++)await e.wait(.1);_&&this.giftFails===0&&(this.giftFails++,t.setBlockedByLid(this.gift,!1)),this.setBusy(!1)}dispose(){var t,e;this.disposed=!0,(t=this.physics)==null||t.dispose(),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect(),this.scene.traverse(i=>{const s=i;s.geometry&&s.geometry.dispose();const r=s.material;(Array.isArray(r)?r:r?[r]:[]).forEach(a=>{var c,h,u;const l=a;(c=l.map)==null||c.dispose(),(h=l.emissiveMap)==null||h.dispose(),(u=l.bumpMap)==null||u.dispose(),a.dispose()})}),(e=this.scene.environment)==null||e.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}setBusy(t){this.busy=t,this.emit({type:"busy",busy:t})}setProngs(t){this.prongs.fill(t)}isFalling(t){return this.falling.some(e=>e.prize===t)}findPrizeNear(t,e,i){let s=null,r=i;for(const o of this.prizes){if(!o.obj.visible||this.isFalling(o))continue;const a=Math.hypot(o.obj.position.x-t,o.obj.position.z-e);a<r&&(s=o,r=a)}return s}holdAngles(t){if(t.shape==="sphere")return ca.map(()=>td(t.size*.82));const e=ha.setFromQuaternion(t.obj.quaternion,"YXZ").y;return ca.map(i=>{const s=Math.cos(i),r=-Math.sin(i),o=s*Math.cos(e)-r*Math.sin(e),a=s*Math.sin(e)+r*Math.cos(e),l=t.depth??t.size,c=1/Math.max(Math.abs(o)/t.size,Math.abs(a)/l);return td(c+.015)})}makeGrip(t,e){const i=Math.random()*Math.PI*2;return{prize:t,baseQuat:t.obj.quaternion.clone(),slip:0,slipTarget:0,tx:0,tz:0,vx:0,vz:0,bx:Math.cos(i)*e,bz:Math.sin(i)*e}}jolt(t,e){const i=this.grip;if(!i)return;i.slipTarget+=t;const s=Math.hypot(i.bx,i.bz)||1;i.vx+=i.bx/s*e,i.vz+=i.bz/s*e,i.bx*=1.35,i.bz*=1.35,re.jolt();const r=[...this.prongs];this.tweener.tween(.18,o=>r.forEach((a,l)=>this.prongs[l]=a+Math.sin(o*Math.PI)*.06),Zt.linear)}loosen(t,e){const i=[...this.prongs];this.tweener.tween(e,s=>i.forEach((r,o)=>this.prongs[o]=r+t*s))}release(t=!1){const e=this.grip;if(!e)return;this.grip=null;const i=e.prize.grabOffset+e.slip,s=this.hubVel.clone();s.x+=i*Math.cos(e.tz)*e.vz*.6,s.z+=-i*Math.cos(e.tx)*e.vx*.6;const r=new D(e.vx*.8+(Math.random()-.5)*2.5,(Math.random()-.5)*3,e.vz*.8+(Math.random()-.5)*2.5);if(t&&r.multiplyScalar(.3),this.falling.push({prize:e.prize,vel:s,spin:r,bounces:0,intoChute:t}),!t){re.slip();const o=[...this.prongs];this.tweener.tween(.2,a=>o.forEach((l,c)=>this.prongs[c]=l+.18*a),Zt.out)}}updateGrip(t){const e=this.grip;if(!e||t<=0)return;const i=e.prize.grabOffset+e.slip,s=Qf/i,r=Un((this.hubVel.x-this.prevHubVel.x)/t,-20,20),o=Un((this.hubVel.z-this.prevHubVel.z)/t,-20,20);e.vz+=(-s*(e.tz-e.bz)-2.2*e.vz-r*.6/i)*t,e.vx+=(-s*(e.tx-e.bx)-2.2*e.vx+o*.6/i)*t,e.tz=Un(e.tz+e.vz*t,-.55,.55),e.tx=Un(e.tx+e.vx*t,-.55,.55),e.slip=$t(e.slip,e.slipTarget,1-Math.exp(-t*18)),this.placeGripped()}placeGripped(){const t=this.grip;if(!t)return;const e=t.prize,i=e.grabOffset+t.slip;Nr.setFromEuler(ha.set(t.tx,0,t.tz));const s=id.set(0,-i,0).applyQuaternion(Nr).add(this.hub);e.obj.position.copy(s).add(new D(0,-e.centerOffset,0).applyQuaternion(Nr)),e.obj.quaternion.copy(Nr).multiply(t.baseQuat)}updateFalling(t){for(const e of[...this.falling]){const i=e.prize,s=i.obj.position;if(e.vel.y-=Qf*t,s.addScaledVector(e.vel,t),i.obj.quaternion.multiply(Nr.setFromEuler(ha.set(e.spin.x*t,e.spin.y*t,e.spin.z*t))),e.intoChute){s.y<-1.4&&(i.obj.visible=!1,this.falling.splice(this.falling.indexOf(e),1));continue}const r=i.radius;s.x<-de/2+r&&(s.x=-de/2+r,e.vel.x=Math.abs(e.vel.x)*.4),s.x>de/2-r&&(s.x=de/2-r,e.vel.x=-Math.abs(e.vel.x)*.4),s.z<-ae/2+r&&(s.z=-ae/2+r,e.vel.z=Math.abs(e.vel.z)*.4),s.z>ae/2-r&&(s.z=ae/2-r,e.vel.z=-Math.abs(e.vel.z)*.4),this.pushOutOfChute(s,e.vel),s.y<=i.restY&&(s.y=i.restY,e.vel.y<-1&&e.bounces<2?(e.vel.y*=-.3,e.vel.x*=.35,e.vel.z*=.35,e.spin.multiplyScalar(.45),e.bounces++,re.thud()):(this.falling.splice(this.falling.indexOf(e),1),this.settle(i,e.vel)))}}pushOutOfChute(t,e){const s=_e.maxX+.3,r=_e.minZ-.3;t.x<s&&t.z>r&&(s-t.x<t.z-r?(t.x=s,e&&(e.x=Math.abs(e.x)*.4)):(t.z=r,e&&(e.z=-Math.abs(e.z)*.4)))}settle(t,e){const i=t.obj.position,s=i.clone(),r=i.clone();r.x+=e.x*.08,r.z+=e.z*.08;for(let h=0;h<3;h++){for(const u of this.prizes){if(u===t||!u.obj.visible||this.isFalling(u))continue;const f=r.x-u.obj.position.x,d=r.z-u.obj.position.z,g=Math.hypot(f,d)||.001,_=(t.radius+u.radius)*.92;g<_&&(r.x+=f/g*(_-g),r.z+=d/g*(_-g))}r.x=Un(r.x,-de/2+t.radius,de/2-t.radius),r.z=Un(r.z,-ae/2+t.radius,ae/2-t.radius),this.pushOutOfChute(r)}const o=t.obj.quaternion.clone(),a=ha.setFromQuaternion(o,"YXZ").y,l=t.shape==="box"?Math.round(a/(Math.PI/2))*(Math.PI/2):a,c=new ti().setFromEuler(new xn(0,l,0));this.settling++,this.tweener.tween(.4,h=>{i.set($t(s.x,r.x,h),t.restY,$t(s.z,r.z,h)),t.obj.quaternion.slerpQuaternions(o,c,h)},Zt.out).then(()=>this.settling--)}buildLights(){this.scene.add(new um("#fff1e0","#3a2418",.75));const t=new fm("#fff3e2",2.4);t.position.set(.4,9,1.2),t.target.position.set(0,0,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-2.4,t.shadow.camera.right=2.4,t.shadow.camera.top=2.4,t.shadow.camera.bottom=-2.4,t.shadow.camera.near=1,t.shadow.camera.far=14,t.shadow.bias=-8e-4,t.shadow.radius=4,this.scene.add(t,t.target);const e=new cr("#ffb36b",16,12);e.position.set(-3.5,2.5,3);const i=new cr("#ffe3c4",10,12);i.position.set(3.5,3,2.5),this.scene.add(e,i)}buildMachine(){const t=this.grain,e=Gh(3.6,2.6),i=xo(Kt.chocolate,t,.42),s=xo("#c8b195",t,.8),r=Ki(),o=new oe({color:"#fff8ee",roughness:.05,metalness:0,transparent:!0,opacity:.08,side:_n,depthWrite:!1}),a=(A,S,M,T,N,k=!1)=>{const V=new yt(A,S);return V.position.set(M,T,N),V.receiveShadow=!0,V.castShadow=k,this.scene.add(V),V},l=a(new Fe(40,40),new oe({color:"#24160f",roughness:.85}),0,-1.7,0);l.rotation.x=-Math.PI/2,a(new te(de+.5,1.58,ae+.5),e,0,-.85,0),a(new te(de+.56,.12,ae+.56),i,0,-.07,0),a(new te(de+.6,.025,ae+.6),r,0,-.14,0),a(new te(de+.6,.14,ae+.6),i,0,-1.63,0),a(new te(de+.62,.025,ae+.62),r,0,-1.55,0),a(new te(.9,.6,.04),i,Qe.x,-.8,ae/2+.26),a(new te(.98,.04,.06),r,Qe.x,-.48,ae/2+.27),a(new te(.98,.04,.06),r,Qe.x,-1.12,ae/2+.27);const c=a(new Fe(de,ae),s,0,.002,0);c.rotation.x=-Math.PI/2;const h=_e.maxX-_e.minX,u=_e.maxZ-_e.minZ,f=a(new Fe(h,u),new En({color:"#0c0705"}),(_e.minX+_e.maxX)/2,.004,(_e.minZ+_e.maxZ)/2);f.rotation.x=-Math.PI/2;const d=new oe({color:"#ffffff",transparent:!0,opacity:.3,roughness:.1,depthWrite:!1});a(new te(.03,.35,u),d,_e.maxX,.175,(_e.minZ+_e.maxZ)/2),a(new te(h,.35,.03),d,(_e.minX+_e.maxX)/2,.175,_e.minZ),a(new te(.04,.03,u),r,_e.maxX,.35,(_e.minZ+_e.maxZ)/2),a(new te(h,.03,.04),r,(_e.minX+_e.maxX)/2,.35,_e.minZ);for(const A of[-1,1])for(const S of[-1,1])a(new zn(.06,.06,Re,16),r,A*(de/2+.08),Re/2,S*(ae/2+.08));const g=a(new Fe(de,Re),o,0,Re/2,-ae/2-.02),_=a(new Fe(ae,Re),o,-de/2-.02,Re/2,0);_.rotation.y=Math.PI/2;const m=a(new Fe(ae,Re),o,de/2+.02,Re/2,0);m.rotation.y=-Math.PI/2;const p=a(new Fe(de,Re),o.clone(),0,Re/2,ae/2+.02);p.material.opacity=.05;const b=new En({color:"#ffffff",transparent:!0,opacity:.1,depthWrite:!1});for(const[A,S]of[[.9,.22],[1.25,.07]]){const M=a(new Fe(S,Re*1.1),b,A,Re/2,ae/2+.03);M.rotation.z=.35,M.scale.y=.85}[g,_,m,p].forEach(A=>A.receiveShadow=!1),this.roofParts.push(a(new te(de+.5,.3,ae+.5),i,0,Re+.15,0)),this.roofParts.push(a(new te(de+.56,.035,ae+.56),r,0,Re+.01,0));const y=this.makeSignTexture(),v=new oe({map:y,emissive:"#ffffff",emissiveMap:y,emissiveIntensity:.35,roughness:.5}),U=a(new te(de+.5,.8,.16),[i,i,i,i,v,i],0,Re+.7,ae/2+.1);U.receiveShadow=!1,this.roofParts.push(U),this.roofParts.push(a(new te(de+.56,.03,.2),r,0,Re+1.11,ae/2+.1));const P=new lr(.04,12,8),L=14;for(let A=0;A<L;A++){const S=-de/2-.15+(de+.3)*A/(L-1);for(const M of[Re+.33,Re+1.07]){const T=a(P,new oe({color:"#fff0d0",emissive:"#ffc87a",emissiveIntensity:1}),S,M,ae/2+.2);T.receiveShadow=!1,this.bulbs.push(T),this.roofParts.push(T)}}for(const A of[-1,1])a(new te(.08,.08,ae),r,A*(de/2-.05),xa+.08,0)}makeSignTexture(){const t=document.createElement("canvas");t.width=1024,t.height=256;const e=t.getContext("2d"),i=new cn(t);i.colorSpace=Se,i.anisotropy=4;const s=e.createImageData(1024,256);for(let r=0;r<s.data.length;r+=4){const o=(Math.random()-.5)*16;s.data[r]=58+o,s.data[r+1]=29+o*.6,s.data[r+2]=18+o*.4,s.data[r+3]=255}return Ji(()=>{e.putImageData(s,0,0);const r=e.createRadialGradient(512,128,60,512,128,560);r.addColorStop(0,"rgba(255, 220, 170, 0.08)"),r.addColorStop(1,"rgba(0, 0, 0, 0.35)"),e.fillStyle=r,e.fillRect(0,0,1024,256),e.setLineDash([14,10]),e.strokeStyle="rgba(234, 209, 147, 0.6)",e.lineWidth=3,e.strokeRect(22,22,980,212),e.setLineDash([]);const o=e.createLinearGradient(0,50,0,170);o.addColorStop(0,Kt.brassLight),o.addColorStop(.55,Kt.brass),o.addColorStop(1,"#9c7a3c"),e.fillStyle=o,e.textAlign="center",e.textBaseline="middle",e.letterSpacing="4px",e.font=`700 92px ${ri}`,To(e,nd.title,514,108,1.45,900),e.letterSpacing="14px",e.font=`600 28px ${ri}`,e.fillStyle="rgba(234, 209, 147, 0.85)",e.fillText(nd.subtitle,518,192),i.needsUpdate=!0}),i}buildClaw(){const t=Ki(),e=new oe({color:Kt.chocolate,roughness:.3,metalness:.15});this.bridge=new yt(new te(de,.07,.1),t),this.bridge.position.y=xa+.08,this.bridge.castShadow=!0,this.scene.add(this.bridge);const i=new yt(new te(.28,.16,.28),e);i.castShadow=!0,this.carriage.add(i),this.scene.add(this.carriage),this.cable=new yt(new zn(.012,.012,1,8),new oe({color:"#4a3a2c",metalness:.7,roughness:.4})),this.cable.castShadow=!0,this.scene.add(this.cable);const s=new yt(new zn(.1,.13,.14,24),e);s.castShadow=!0,this.head.add(s);const r=new yt(new Cs(.115,.012,8,32),t);r.rotation.x=Math.PI/2,r.position.y=-.05,this.head.add(r);const o=new yt(new lr(.06,16,10),t);o.position.y=.08,this.head.add(o);for(const a of ca){const l=new Ee;l.rotation.y=a,this.head.add(l);const c=new Ee;c.position.set(.09,-.06,0),l.add(c);const h=new yt(new te(.035,.3,.06),t);h.position.y=-.15,h.castShadow=!0,c.add(h),this.prongSegments.push(h);const u=new Ee;u.position.y=-.3,u.rotation.z=-.75,c.add(u);const f=new yt(new lr(.03,10,8),t);u.add(f);const d=new yt(new te(.03,.2,.055),t);d.position.y=-.1,d.castShadow=!0,u.add(d),this.prongSegments.push(d),this.hinges.push(c)}this.scene.add(this.head)}buildAimAid(){const t=new En({color:Kt.chocolate,transparent:!0,opacity:.85,depthTest:!1}),e=new En({color:Kt.brassLight,transparent:!0,opacity:.95,depthTest:!1});this.ring=new Ee;const i=[[new Da(.141,.159,64),t,10],[new Da(.145,.155,64),e,11],[new po(.022,20),t,10],[new po(.016,20),e,11]];for(const[s,r,o]of i){const a=new yt(s,r);a.rotation.x=-Math.PI/2,a.renderOrder=o,this.ring.add(a)}this.scene.add(this.ring),this.laser=new yt(new zn(.007,.007,1,6),new En({color:Kt.brass,transparent:!0,opacity:.55,depthWrite:!1})),this.scene.add(this.laser)}buildPrizes(){const t=_m(.56);t.group.position.set(.55,0,-.3),t.group.traverse(r=>r.castShadow=!0),this.scene.add(t.group),this.gift={obj:t.group,restY:0,centerOffset:t.height/2,grabOffset:.56,shape:"box",size:.56*1.06/2,radius:.34,isGift:!0,half:new D(.56/2+.56*.03,t.height/2,.56/2+.56*.03)},this.prizes.push(this.gift),this.marker=new yt(new zh(.08),new oe({color:Kt.brass,metalness:.9,roughness:.2,emissive:"#7a5a20",emissiveIntensity:.5})),this.marker.scale.y=1.5,this.scene.add(this.marker);const e=["chocolate","signature","chalk","black","saddle","blush"],i=["signature","blush","chalk","saddle","black","chocolate"];let s=0;for(let r=-1;r<=1.001;r+=.5)for(let o=-1.32;o<=1.33;o+=.528){const a=o+(Math.random()-.5)*.06,l=r+(Math.random()-.5)*.06;if(a<_e.maxX+.2&&l>_e.minZ-.2||Math.hypot(a-.55,l+.3)<.58)continue;const c=s++;if(c%2===0){const h=Rw(e[c/2%e.length],this.grain);h.position.set(a,0,l),h.rotation.y=(Math.random()-.5)*.9+(Math.random()<.25?Math.PI:0),this.scene.add(h),this.prizes.push({obj:h,restY:0,centerOffset:Zs.bodyH/2,grabOffset:.6,shape:"box",size:Zs.hx,depth:Zs.hz,radius:.26,isGift:!1,half:new D(Zs.hx*.92,Zs.bodyH/2,Zs.hz)})}else{const h=Iw(i[(c-1)/2%i.length],this.grain);h.position.set(a,0,l),h.rotation.y=(Math.random()-.5)*.9+(Math.random()<.25?Math.PI:0),this.scene.add(h),this.prizes.push({obj:h,restY:0,centerOffset:Js.bodyH/2,grabOffset:.42,shape:"box",size:Js.hx,depth:Js.hz,radius:.24,isGift:!1,half:new D(Js.hx,Js.bodyH/2,Js.hz)})}}}bindDrag(){const t=this.renderer.domElement;t.addEventListener("pointerdown",i=>{this.drag={x:i.clientX,y:i.clientY,id:i.pointerId},t.setPointerCapture(i.pointerId)}),t.addEventListener("pointermove",i=>{!this.drag||this.drag.id!==i.pointerId||(this.yaw-=(i.clientX-this.drag.x)*.008,this.pitch=Un(this.pitch+(i.clientY-this.drag.y)*.005,.05,1.45),this.drag.x=i.clientX,this.drag.y=i.clientY)});const e=i=>{var s;((s=this.drag)==null?void 0:s.id)===i.pointerId&&(this.drag=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}resize(){const t=this.container.clientWidth,e=this.container.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.tanV=Math.tan(Jn.degToRad(this.camera.fov/2)),this.tanH=this.tanV*this.camera.aspect,this.camera.updateProjectionMatrix())}fitDistance(){const e=(Math.abs(Math.cos(this.yaw))*(de+.5)+Math.abs(Math.sin(this.yaw))*(ae+.5))/2+.6;return Math.max(3/this.tanV,e/this.tanH)+ae/2}updateCamera(){const t=this.camera;this.camDist=this.camDist?$t(this.camDist,this.fitDistance(),.12):this.fitDistance();const e=this.camDist;t.position.set(this.camTarget.x+Math.sin(this.yaw)*Math.cos(this.pitch)*e,this.camTarget.y+Math.sin(this.pitch)*e,this.camTarget.z+Math.cos(this.yaw)*Math.cos(this.pitch)*e),t.lookAt(this.camTarget);const i=this.pitch<.95;for(const s of this.roofParts)s.visible=i}syncClaw(){this.carriage.position.set(this.x,xa,this.z),this.bridge.position.z=this.z,this.cable.position.set(this.x,aa-this.cableLen/2,this.z),this.cable.scale.y=this.cableLen,this.hub.set(this.x,aa-this.cableLen,this.z),this.head.position.copy(this.hub);const t=this.grip?this.grip.tx*.45:0,e=this.grip?this.grip.tz*.45:0;this.head.rotation.z=$t(this.head.rotation.z,-this.velX*.12+e,.2),this.head.rotation.x=$t(this.head.rotation.x,this.velZ*.12+t,.2),this.hinges.forEach((i,s)=>i.rotation.z=this.prongs[s])}updateAimAid(){const t=!this.busy;if(this.ring.visible=t,this.laser.visible=t,!t)return;this.raycaster.set(id.set(this.x,Re,this.z),new D(0,-1,0));const e=this.prizes.filter(l=>l.obj.visible).map(l=>l.obj),i=this.raycaster.intersectObjects(e,!0)[0],s=i?i.point.y:0;this.ring.position.set(this.x,s+.01,this.z);const r=this.hub.y-.45,o=Math.max(r-s,.01);this.laser.position.set(this.x,s+o/2,this.z),this.laser.scale.y=o;const a=1+Math.sin(this.elapsed*6)*.08;this.ring.scale.setScalar(a)}}const Nw={class:"claw"},Fw={class:"hud"},Ow={class:"badge"},zw={class:"panel leather-panel"},Bw={class:"dpad"},Hw=["disabled","aria-label","onPointerdown","onPointerup","onPointercancel","onLostpointercapture"],kw=["disabled"],Vw={key:0,class:"win-overlay"},Gw={class:"win-est"},Ww={class:"win-title brass-text"},Xw=bo({__name:"ClawView",emits:["won"],setup(n,{emit:t}){const e=t,i=[{dir:"up",rotate:0},{dir:"left",rotate:-90},{dir:"right",rotate:90},{dir:"down",rotate:180}],s=un(),r=un(!1),o=un(!1),a=un(0),l=un(""),c=un("info"),h=un(0),u=un("FRONT"),f=new Set;let d=null;function g(A,S){l.value=A,c.value=S,h.value++}function _(A){switch(A.type){case"busy":r.value=A.busy;break;case"attempt":a.value=A.count;break;case"message":g(A.text,A.tone);break;case"won":o.value=!0,setTimeout(()=>e("won"),2200);break}}function m(){const A=(f.has("right")?1:0)-(f.has("left")?1:0),S=(f.has("down")?1:0)-(f.has("up")?1:0);d==null||d.setMove(A,S)}function p(A,S){var M,T;sr(),(T=(M=S.currentTarget).setPointerCapture)==null||T.call(M,S.pointerId),f.add(A),bs(),re.click(),m()}function b(A){f.delete(A),m()}function y(){r.value||o.value||(sr(),bs(),f.clear(),m(),l.value="",d==null||d.grab())}function v(){sr(),bs(),re.click(),d&&(u.value=d.cycleView())}const U={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};function P(A){const S=U[A.key];if(S){if(A.preventDefault(),r.value||A.repeat)return;f.add(S),m()}else(A.key===" "||A.key==="Enter")&&(A.preventDefault(),y())}function L(A){const S=U[A.key];S&&b(S)}return Xa(()=>{d=new Uw(s.value,_),window.addEventListener("keydown",P),window.addEventListener("keyup",L)}),qa(()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",L),d==null||d.dispose()}),(A,S)=>(an(),jn("main",Nw,[ee("div",{ref_key:"host",ref:s,class:"stage"},null,512),ee("header",Fw,[ee("span",Ow,[S[1]||(S[1]=ee("small",null,"TRY",-1)),cc(" "+wn(String(a.value).padStart(2,"0")),1)]),ee("button",{class:"badge view-btn",onClick:v},[S[2]||(S[2]=ee("svg",{viewBox:"0 0 24 24",width:"14",height:"14","aria-hidden":"true"},[ee("path",{d:"M3 8h3l2-3h8l2 3h3v11H3z",fill:"none",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"}),ee("circle",{cx:"12",cy:"13",r:"3.5",fill:"none",stroke:"currentColor","stroke-width":"1.6"})],-1)),cc(" "+wn(u.value),1)])]),Oe(ho,{name:"pop",mode:"out-in"},{default:hr(()=>[l.value?(an(),jn("div",{key:h.value,class:Vi(["toast",c.value])},wn(l.value),3)):oo("",!0)]),_:1}),ee("section",zw,[ee("div",Bw,[(an(),jn(gn,null,k0(i,M=>ee("button",{key:M.dir,class:Vi(["key",M.dir]),disabled:r.value,"aria-label":M.dir,onPointerdown:uc(T=>p(M.dir,T),["prevent"]),onPointerup:T=>b(M.dir),onPointercancel:T=>b(M.dir),onLostpointercapture:T=>b(M.dir),onContextmenu:S[0]||(S[0]=uc(()=>{},["prevent"]))},[(an(),jn("svg",{viewBox:"0 0 24 24",width:"20",height:"20",style:yo({transform:`rotate(${M.rotate}deg)`}),"aria-hidden":"true"},[...S[3]||(S[3]=[ee("path",{d:"M5 15l7-7 7 7",fill:"none",stroke:"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],4))],42,Hw)),64)),S[4]||(S[4]=ee("span",{class:"dpad-center"},null,-1))]),ee("button",{class:"grab",disabled:r.value,"aria-label":"grab",onClick:y},[Oe(yp,{size:86})],8,kw)]),Oe(ho,{name:"fade"},{default:hr(()=>[o.value?(an(),jn("div",Vw,[ee("p",Gw,wn(bi(Pe).script.winOverlay.kicker),1),ee("p",Ww,wn(bi(Pe).script.winOverlay.title),1),S[5]||(S[5]=ee("span",{class:"win-rule"},null,-1)),ee("small",null,wn(bi(Pe).script.winOverlay.sub),1)])):oo("",!0)]),_:1})]))}}),qw=ja(Xw,[["__scopeId","data-v-752b9e02"]]),bn={w:.56,h:.37},Mo={w:.5,panel:.31},xm=new D(0,-.012,.006);class Yw{constructor(){ft(this,"envelope",new Ee);ft(this,"flapHinge",new Ee);ft(this,"letter",new Ee);ft(this,"letterTop",new Ee);ft(this,"letterBottom",new Ee);this.buildEnvelope(),this.buildLetter(),this.envelope.add(this.letter),this.letter.position.copy(xm),this.setFlap(0),this.setFold(1,1)}setFlap(t){this.flapHinge.rotation.x=-t*(Math.PI+.08),this.flapHinge.position.z=Jn.lerp(.02,-.005,Math.min(1,t*1.6))}setFold(t,e){this.letterTop.rotation.x=t*(Math.PI-.02),this.letterBottom.rotation.x=-e*(Math.PI-.006)}buildEnvelope(){const{w:t,h:e}=bn,i=new oe({map:$w(),roughness:.85}),s=new oe({color:"#f6efe3",roughness:.85}),r=new oe({map:gm(3.6,4),roughness:.8}),o=e*.86,a=new yt(new Fe(t,o),i);a.position.set(0,-e/2+o/2,.018);const l=new yt(new Fe(t,e),s);l.rotation.y=Math.PI,l.position.z=-.004;const c=new yt(new Fe(t*.98,e*.98),r);c.position.z=-.003,this.envelope.add(a,l,c);const h=new Ls;h.moveTo(-t/2,0),h.lineTo(t/2,0),h.lineTo(.06,-e*.56),h.quadraticCurveTo(0,-e*.6,-.06,-e*.56),h.closePath();const u=new el(h),f=u.getAttribute("uv");for(let m=0;m<f.count;m++)f.setXY(m,f.getX(m)/t+.5,f.getY(m)/e+1);const d=new yt(u,new oe({color:"#f8f2e8",roughness:.85})),g=new yt(u,new oe({map:r.map,roughness:.8,side:Ge}));d.position.z=6e-4,g.position.z=-6e-4,this.flapHinge.position.set(0,e/2,.02),this.flapHinge.add(d,g);const _=new yt(new zn(.052,.052,.01,40),[new oe({color:Kt.brooklyn,roughness:.5}),new oe({map:jw(),roughness:.45}),new oe({color:Kt.brooklyn})]);_.rotation.x=Math.PI/2,_.position.set(0,-e*.5,.008),this.flapHinge.add(_),this.envelope.add(this.flapHinge),this.envelope.traverse(m=>m.castShadow=!0)}buildLetter(){const{w:t,panel:e}=Mo,i=Zw(),s=new oe({color:"#f9f4ea",roughness:.9,side:Ge}),r=new oe({map:i,roughness:.9}),o=h=>{const u=new Fe(t,e),f=u.getAttribute("uv");for(let g=0;g<f.count;g++)f.setY(g,(2-h+f.getY(g))/3);const d=new Ee;return d.add(new yt(u,r),new yt(u,s)),d},a=o(1),l=o(0);l.position.y=e/2,this.letterTop.position.set(0,e/2,.005),this.letterTop.add(l);const c=o(2);c.position.y=-e/2,this.letterBottom.position.set(0,-e/2,.001),this.letterBottom.add(c),this.letter.add(a,this.letterTop,this.letterBottom)}}function $w(){const n=document.createElement("canvas");n.width=512,n.height=290;const t=n.getContext("2d");t.fillStyle="#f8f2e8",t.fillRect(0,0,512,290),t.fillStyle="#efe6d6",t.beginPath(),t.moveTo(0,290),t.lineTo(256,120),t.lineTo(512,290),t.fill(),t.strokeStyle="rgba(120, 90, 60, 0.28)",t.lineWidth=2,t.beginPath(),t.moveTo(0,0),t.lineTo(256,150),t.lineTo(512,0),t.moveTo(0,290),t.lineTo(256,120),t.lineTo(512,290),t.stroke();const e=new cn(n);return e.colorSpace=Se,e}function jw(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=new cn(n);return e.colorSpace=Se,Ji(()=>{t.fillStyle=Kt.brooklyn,t.fillRect(0,0,128,128),t.strokeStyle="rgba(234, 209, 147, 0.6)",t.lineWidth=2,t.setLineDash([5,4]),t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.fillStyle=Kt.brassLight,t.textAlign="center",t.textBaseline="middle",t.font=`700 52px ${ri}`,t.save(),t.translate(64,64),t.rotate(-Math.PI/2),To(t,"31",0,4,1.35,80),t.restore(),e.needsUpdate=!0}),e}function Zw(){const t=Math.round(1024*Mo.panel*3/Mo.w),e=1.5,i=document.createElement("canvas");i.width=Math.round(1024*e),i.height=Math.round(t*e);const s=i.getContext("2d"),r=new cn(i);r.colorSpace=Se,r.anisotropy=8;const{to:o,body:a,from:l}=Pe.card;return Ji(()=>{s.setTransform(e,0,0,e,0,0),Kw(s,1024,t),r.needsUpdate=!0},o+a.join("")+l),r}function Kw(n,t,e){const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#ebe0cc"),i.addColorStop(1,"#dfd1b8"),n.fillStyle=i,n.fillRect(0,0,t,e);const s=document.createElement("canvas");s.height=104,s.width=Math.round(104*Vh),kh(s.getContext("2d"),s.width,s.height,{bg:null,mark:"rgba(92, 58, 30, 0.2)"}),n.fillStyle=n.createPattern(s,"repeat"),n.fillRect(0,0,t,e),n.strokeStyle=Kt.brass,n.lineWidth=3,n.strokeRect(30,30,t-60,e-60),n.setLineDash([12,9]),n.strokeStyle="rgba(58, 29, 18, 0.25)",n.lineWidth=2,n.strokeRect(46,46,t-92,e-92),n.setLineDash([]);const r=92,o=t-r*2,a=420,l=110;let c=54,h=0,u=0,f=[],d=0;for(;c>=30&&(h=c*1.7,u=c*.6,n.font=`600 ${c}px ${xs}`,f=Pe.card.body.map(y=>Jw(n,y,o)),d=f.reduce((y,v)=>y+v.length*h+u,0),!(a+d+l<=e-180));c-=2);const g=Math.max(90,(e-(a+d+l))/2),_=t/2;n.fillStyle=Kt.brooklyn,Qw(n,_-44,g,88,120,18),n.fill(),n.fillStyle=Kt.chalk,n.beginPath(),n.arc(_,g+22,8,0,Math.PI*2),n.fill(),n.fillStyle=Kt.brassLight,n.textAlign="center",n.textBaseline="middle",n.font=`700 40px ${ri}`,To(n,"31",_,g+78,1.4,70),n.fillStyle="#7a5d24",n.font=`600 22px ${ri}`,n.letterSpacing="10px",n.fillText("EST. 1995",_+5,g+160),n.letterSpacing="0px",n.fillStyle=Kt.chocolate,n.font=`700 52px ${xs}`,n.fillText(Pe.card.to,_,g+255),n.fillStyle=Kt.brass,n.fillRect(_-50,g+310,100,2),n.textAlign="left",n.textBaseline="alphabetic",n.fillStyle="#1e110a",n.font=`600 ${c}px ${xs}`;let m=g+a;for(const y of f){for(const v of y)n.fillText(v,r,m),m+=h;m+=u}n.textAlign="right",n.fillStyle="#3a1f12",n.font=`700 ${Math.round(c*1.05)}px ${xs}`;const p=Math.min(m+50,e-110);n.fillText(Pe.card.from,t-r,p);const b=n.measureText(Pe.card.from).width;n.fillStyle=Kt.brass,n.fillText("— ",t-r-b,p)}function Jw(n,t,e){const i=[],s=o=>n.measureText(o).width,r=o=>{const a=Array.from(o),l=s(o);if(l<=e){i.push(o);return}let c=-1,h=1/0;for(let d=1;d<a.length;d++){if(!/[，,、 ]/.test(a[d-1]))continue;const g=a.slice(0,d).join("").trimEnd(),_=a.slice(d).join("").trimStart();if(s(g)>e)break;const m=Math.abs(s(g)-l/2);s(_)<=e&&m<h&&(c=d,h=m)}if(c>0){i.push(a.slice(0,c).join("").trimEnd(),a.slice(c).join("").trimStart());return}const u=l/Math.ceil(l/e);let f="";for(const d of a)f&&(s(f+d)>e||s(f)>=u-1)?(i.push(f),f=d):f+=d;i.push(f)};return t.split(`
`).forEach(r),i}function Qw(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}const sd=120;function tE(n,t,e,i){const s=sd,r=Math.round(sd*i/e),o=e/s,a=document.createElement("canvas");a.width=s+1,a.height=r+1;const l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(n,0,0,s+1,r+1);const c=l.getImageData(0,0,s+1,r+1).data,h=(F,B)=>B*(s+1)+F,u=new Uint8Array((s+1)*(r+1));for(let F=0;F<=r;F++)for(let B=0;B<=s;B++)u[h(B,F)]=c[((r-F)*(s+1)+B)*4+3]>110?1:0;const f=new Float32Array(u.length).map((F,B)=>u[B]?1e6:0),d=(F,B,Y,lt,at)=>{const ct=F+Y,bt=B+lt;if(ct<0||bt<0||ct>s||bt>r){f[h(F,B)]=Math.min(f[h(F,B)],at);return}f[h(F,B)]=Math.min(f[h(F,B)],f[h(ct,bt)]+at)};for(let F=0;F<=r;F++)for(let B=0;B<=s;B++)u[h(B,F)]&&(d(B,F,-1,0,1),d(B,F,0,-1,1),d(B,F,-1,-1,1.414),d(B,F,1,-1,1.414));for(let F=r;F>=0;F--)for(let B=s;B>=0;B--)u[h(B,F)]&&(d(B,F,1,0,1),d(B,F,0,1,1),d(B,F,1,1,1.414),d(B,F,-1,1,1.414));const g=new Int32Array(s+1).fill(-1),_=Math.round(r*.2);for(let F=0;F<=s;F++){if(!u[h(F,_)])continue;let B=_;for(;B<=r&&u[h(F,B)];)B++;B<r*.75&&(g[F]=B-1)}let m=-1,p=-1;for(let F=0,B=-1;F<=s+1;F++){const Y=F<=s&&g[F]>=0;Y&&B<0&&(B=F),!Y&&B>=0&&(F-1-B>p-m&&([m,p]=[B,F-1]),B=-1)}const b=e*.125,y=b*2,v=F=>{if(F<m||F>p||p<=m)return 0;const B=(F-m)/(p-m);return b*.95*Math.pow(Math.sin(Math.PI*B),.55)},U=new Float32Array(u.length);for(let F=0;F<=r;F++)for(let B=0;B<=s;B++){const Y=f[h(B,F)]*o,lt=Math.min(Y/y,1);let at=Math.min(b*Math.sqrt(1-(1-lt)*(1-lt)),Y*.5);const ct=v(B);if(ct>0&&F<=g[B]+1){const bt=Math.max(0,g[B]-F)*o,ot=Math.min(1,bt/(y*1.6));at=Math.max(at,ct*(1-ot*ot*(3-2*ot)))}U[h(B,F)]=at}for(let F=0;F<3;F++){const B=U.slice();for(let Y=0;Y<=r;Y++)for(let lt=0;lt<=s;lt++){const at=h(lt,Y);if(u[at]||U[at]>0)continue;let ct=0;for(let bt=-1;bt<=1;bt++)for(let ot=-1;ot<=1;ot++){const _t=lt+ot,Pt=Y+bt;_t>=0&&Pt>=0&&_t<=s&&Pt<=r&&(ct=Math.max(ct,U[h(_t,Pt)]))}B[at]=ct}U.set(B)}const P=(F,B)=>{const Y=Jn.clamp(F/o+s/2,0,s),lt=Jn.clamp(B/o+r/2,0,r),at=Math.floor(Y),ct=Math.floor(lt),bt=Math.min(at+1,s),ot=Math.min(ct+1,r),_t=Y-at,Pt=lt-ct;return U[h(at,ct)]*(1-_t)*(1-Pt)+U[h(bt,ct)]*_t*(1-Pt)+U[h(at,ot)]*(1-_t)*Pt+U[h(bt,ot)]*_t*Pt},L=F=>{const B=new Float32Array(u.length*3),Y=new Float32Array(u.length*2);for(let ct=0;ct<=r;ct++)for(let bt=0;bt<=s;bt++){const ot=h(bt,ct);B.set([(bt-s/2)*o,(ct-r/2)*o,F*U[ot]],ot*3),Y.set([bt/s,ct/r],ot*2)}const lt=[];for(let ct=0;ct<r;ct++)for(let bt=0;bt<s;bt++){const ot=h(bt,ct),_t=h(bt+1,ct),Pt=h(bt+1,ct+1),It=h(bt,ct+1);(u[ot]||u[_t]||u[Pt]||u[It])&&(F>0?lt.push(ot,_t,Pt,ot,Pt,It):lt.push(ot,Pt,_t,ot,It,Pt))}const at=new Ie;return at.setAttribute("position",new Je(B,3)),at.setAttribute("uv",new Je(Y,2)),at.setIndex(lt),at.computeVertexNormals(),at},A=L(1),S=L(-1),M=document.createElement("canvas");M.width=n.width,M.height=n.height;const T=M.getContext("2d");T.fillStyle="#000",T.fillRect(0,0,n.width,n.height),T.globalCompositeOperation="lighter",T.filter="brightness(0) invert(1)",T.drawImage(n,0,0);const N=new cn(M),k=document.createElement("canvas");k.width=n.width,k.height=n.height;const V=k.getContext("2d");V.filter=`blur(${Math.round(n.width/60)}px)`,V.drawImage(n,0,0),V.filter="none",V.globalCompositeOperation="destination-in",V.drawImage(n,0,0);const Q=new cn(k);Q.colorSpace=Se;const q=new Ee,rt=new yt(A,new En({map:t,alphaTest:.5,toneMapped:!1})),G=new yt(S,new En({map:Q,alphaTest:.5,toneMapped:!1,color:"#d8d0cc"})),ht=new oe({color:"#4a2516",roughness:.75,bumpMap:Ua(),bumpScale:.8,alphaMap:N,alphaTest:.5,side:Ge}),dt=new yt(A,ht),gt=new yt(S,ht);q.add(rt,G,dt,gt);const St=Math.round((m+p)/2),Bt=(St-s/2)*o,it=(g[St]-r/2)*o,mt=new D(Bt,it,0),Tt=e*.4,pt=it-i*.1,Lt=i*.2,Ot=pt+i*.01;let Dt=-1/0;for(let F=-.5;F<=.5;F+=.125)for(let B=-.5;B<=.5;B+=.125)Dt=Math.max(Dt,-P(Bt+B*(bn.w+.04),Ot+F*(bn.h+.04)));const I=Dt+.012,R=I+.045,O=bn.w/2+.03,E=Ot-bn.h/2-.03,Z=(F,B,Y)=>{const lt=Jn.clamp((Y-F)/(B-F),0,1);return lt*lt*(3-2*lt)},H=(F,B)=>{const Y=-P(F,B)+.05,lt=(1-Z(O-.02,O+.06,Math.abs(F-Bt)))*Z(E-.06,E+.02,B);return Math.max(Y,Jn.lerp(Y,R,lt))},J=new oe({map:eE(),roughness:.7,bumpMap:Ua(),bumpScale:.8}),K=new Fe(Tt,Lt,24,14),tt=K.getAttribute("position");for(let F=0;F<tt.count;F++){const B=tt.getX(F)+Bt,Y=tt.getY(F)+pt-Lt/2;tt.setXYZ(F,B,Y,H(B,Y))}K.computeVertexNormals();const X=new yt(K,J);q.add(X);const w=new yt(nE(e*.07,i*.055),new oe({color:"#4a2516",roughness:.6}));w.position.set(Bt,pt-i*.012,H(Bt,pt)+.008),q.add(w);const x=new yt(new zn(e*.014,e*.014,.012,24),Ki());x.rotation.x=Math.PI/2,x.position.set(Bt,pt-i*.03,w.position.z+.008),q.add(x);for(const F of[1,-1]){const B=it-i*.035,Y=new yt(new zn(e*.018,e*.018,.01,24),Ki());Y.rotation.x=Math.PI/2,Y.position.set(Bt,B,F*(P(Bt,B)-.008)),q.add(Y)}const z=new Ee;return z.position.set(Bt,Ot,I),q.add(z),q.traverse(F=>F.castShadow=!0),{group:q,slot:z,mouth:mt,zAt:P}}function eE(){const n=document.createElement("canvas");n.width=512,n.height=256;const t=n.getContext("2d");t.fillStyle="#4f2a1a",t.fillRect(0,0,512,256),t.fillStyle="rgba(0, 0, 0, 0.18)",t.fillRect(0,0,512,22),t.strokeStyle="rgba(234, 209, 147, 0.55)",t.lineWidth=3,t.setLineDash([12,8]),t.strokeRect(14,32,484,210),t.beginPath(),t.moveTo(10,14),t.lineTo(502,14),t.stroke();const e=new cn(n);return e.colorSpace=Se,e}function nE(n,t){const e=new Ls;return e.moveTo(-n/2,t/2),e.lineTo(n/2,t/2),e.lineTo(n/2,-t/2+n/2),e.absarc(0,-t/2+n/2,n/2,0,-Math.PI,!0),e.lineTo(-n/2,t/2),new el(e,16)}const Fr=220,rd=.8,iE=n=>1+1.4*Math.pow(n-1,3)+.4*Math.pow(n-1,2);class sE{constructor(t,e,i,s){ft(this,"renderer");ft(this,"scene",new Ih);ft(this,"camera",new on(38,1,.1,100));ft(this,"clock",new dm);ft(this,"tweener",new mm);ft(this,"raf",0);ft(this,"resizeObserver");ft(this,"disposed",!1);ft(this,"elapsed",0);ft(this,"box");ft(this,"boxBaseY",.35);ft(this,"step","ribbon");ft(this,"animating",!1);ft(this,"camTarget",new D(0,1,0));ft(this,"camDist",7);ft(this,"camLift",0);ft(this,"tipK",0);ft(this,"freeBlend",0);ft(this,"freePos",new D);ft(this,"freeLook",new D);ft(this,"bagModel",null);ft(this,"kit",new Yw);ft(this,"peekLight",new cr("#ffe2bf",0,8,1.2));ft(this,"show",{env:new D,letter:new D,q:new ti,down:new D});ft(this,"glow");ft(this,"bag",null);ft(this,"halo",null);ft(this,"bagAspect",1);ft(this,"bagRevealed",!1);ft(this,"sparks");ft(this,"sparkVel");ft(this,"sparkLife");ft(this,"sparkActive",!1);ft(this,"loop",()=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.loop);const t=Math.min(this.clock.getDelta(),.05);if(this.elapsed+=t,this.tweener.update(t),this.step==="ribbon"||this.step==="lid"){const e=1+Math.sin(this.elapsed*3)*.015;this.box.group.scale.set(e,1/e,e)}if(this.bag&&(this.step==="revealed"||this.step==="peeking"||this.step==="letter")){const e=1-this.tipK;this.bag.rotation.set(this.tipK*rd,Math.sin(this.elapsed*.8)*.25*e,0),this.placeBag(1),this.bag.position.y+=Math.sin(this.elapsed*1.6)*.06*e}this.updateSparks(t),this.updateCamera(),this.renderer.render(this.scene,this.camera)});this.container=t,this.bagUrl=e,this.removeBackground=i,this.onStep=s;const r=new Qp({antialias:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.shadowMap.enabled=!0,r.shadowMap.type=vh,r.toneMapping=xh,r.toneMappingExposure=1.2,r.domElement.style.display="block",r.domElement.style.width="100%",r.domElement.style.height="100%",t.appendChild(r.domElement),this.renderer=r;const o=new La(r);this.scene.environment=o.fromScene(new pm,.04).texture,this.scene.environmentIntensity=.35,o.dispose(),this.scene.background=new Jt("#1a0f0a"),this.scene.fog=new Lh("#1a0f0a",9,18),this.scene.add(new um("#fff0e0","#2a1810",1.1));const a=new _w("#fff1e0",150,20,.5,.6,1.2);a.position.set(1.5,7,3),a.target.position.set(0,.5,0),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-5e-4,this.scene.add(a,a.target);const l=new fm("#ffe2c8",1.4);l.position.set(-1,2,6),this.scene.add(l);const c=new cr("#ffb877",8,10);c.position.set(-3,2.5,-2),this.scene.add(c),this.glow=new cr("#ffd27a",0,6),this.glow.position.set(0,this.boxBaseY+.9,0),this.scene.add(this.glow);const h=new yt(new zn(1.6,1.75,this.boxBaseY,64),xo(Kt.chalk,Ua(),.65)),u=new yt(new Cs(1.6,.022,8,96),Ki());u.rotation.x=Math.PI/2,u.position.y=this.boxBaseY,this.scene.add(u),h.position.y=this.boxBaseY/2,h.receiveShadow=!0,h.castShadow=!0,this.scene.add(h);const f=new yt(new po(30,48),new oe({color:"#22140d",roughness:1}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,this.scene.add(f),this.box=_m(2,{depth:.72,baseH:.36,lidH:.13}),this.box.group.position.y=this.boxBaseY,this.box.group.rotation.y=-.3,this.box.group.traverse(g=>{g.castShadow=!0,g.receiveShadow=!0}),this.scene.add(this.box.group);const d=new Ie;d.setAttribute("position",new Je(new Float32Array(Fr*3),3)),this.sparkVel=new Float32Array(Fr*3),this.sparkLife=new Float32Array(Fr),this.sparks=new Nb(d,new tm({map:this.makeSparkTexture(),color:"#ead193",size:.12,transparent:!0,depthWrite:!1,blending:fc})),this.sparks.visible=!1,this.scene.add(this.sparks),this.loadBag(),this.scene.add(this.peekLight),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),this.resize(),this.loop(),this.onStep(this.step)}async tap(){this.animating||this.disposed||(this.step==="ribbon"?(this.animating=!0,await this.untieRibbon(),this.animating=!1,this.setStep("lid")):this.step==="lid"?(this.animating=!0,this.setStep("opening"),await this.openLid(),this.animating=!1,this.setStep("revealed")):this.step==="revealed"&&(this.animating=!0,await this.peekInside(),this.animating=!1))}async backToBag(){if(this.step!=="letter"||this.animating||!this.bagModel)return;this.animating=!0;const t=this.tweener,{envelope:e,letter:i}=this.kit,{slot:s}=this.bagModel;re.paper(),e.visible=!0;const r=e.position.clone();t.tween(1,_=>e.position.lerpVectors(r,this.show.env,_),Zt.inOut),await t.tween(.5,_=>this.kit.setFold(0,_),Zt.inOut),re.paper(),await t.tween(.5,_=>this.kit.setFold(_,1),Zt.inOut);const o=new D(0,1,0).applyQuaternion(this.show.q),a=this.show.env.clone().addScaledVector(o,bn.h*.95),l=i.position.clone();await t.tween(.6,_=>i.position.lerpVectors(l,a,_),Zt.inOut),e.attach(i);const c=i.position.clone();await t.tween(.6,_=>i.position.lerpVectors(c,xm,_),Zt.inOut),re.paper(),await t.tween(.5,_=>this.kit.setFlap(1-_),Zt.inOut),s.attach(e);const h=e.position.clone(),u=e.quaternion.clone(),f=new D(0,bn.h*1.1,.04),d=new ti;await t.tween(1,_=>{e.position.lerpVectors(h,f,_),e.quaternion.slerpQuaternions(u,d,_)},Zt.inOut),re.paper(),await t.tween(.7,_=>e.position.lerpVectors(f,new D,_),Zt.inOut);const g=this.peekLight.intensity;await t.tween(1.2,_=>{this.tipK=1-_,this.freeBlend=1-_,this.peekLight.intensity=g*(1-_),this.glow.intensity=$t(2,14,_)},Zt.inOut),this.animating=!1,this.setStep("revealed")}dispose(){var t;this.disposed=!0,cancelAnimationFrame(this.raf),this.resizeObserver.disconnect(),this.scene.traverse(e=>{const i=e;i.geometry&&i.geometry.dispose();const s=i.material;(Array.isArray(s)?s:s?[s]:[]).forEach(o=>{var a;(a=o.map)==null||a.dispose(),o.dispose()})}),(t=this.scene.environment)==null||t.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}setStep(t){this.step=t,this.onStep(t)}async untieRibbon(){const t=this.tweener,{loops:e,tails:i,knot:s,tag:r,main:o,mainPath:a,mainNormals:l,group:c,bow:h,lid:u}=this.box,f=this.box.unit,[d,g]=e,[_,m]=i,p=h.position.clone().add(u.position),b=(G,ht,dt=G[0])=>G.map(gt=>gt.clone().sub(dt).multiplyScalar(Math.max(ht,.001)).add(dt)),y=new D(f*1.1,f*1,f*.15).add(p),v=13,U=[],P=[];{const G=m.path.map(dt=>dt.clone().add(p)),ht=[0];for(let dt=1;dt<G.length;dt++)ht.push(ht[dt-1]+G[dt].distanceTo(G[dt-1]));for(let dt=0;dt<v;dt++){const gt=ht[ht.length-1]*dt/(v-1);let St=1;for(;St<G.length-1&&ht[St]<gt;)St++;const Bt=(gt-ht[St-1])/(ht[St]-ht[St-1]||1),it=G[St-1].clone().lerp(G[St],Bt);U.push(it),P.push(it.y>p.y-f*.01?new D(0,1,0):new D(0,0,1))}}const L=c.worldToLocal(this.camera.position.clone()).sub(y).normalize(),A=G=>U.map((ht,dt)=>{const gt=dt/(v-1),St=U[0].clone().lerp(y,gt);return St.y-=Math.sin(gt*Math.PI)*f*.06*(1-G),ht.clone().lerp(St,G)}),S=G=>P.map(ht=>ht.clone().lerp(L,G).normalize()),M=G=>[...a,...A(G)],T=(G,ht=[])=>[...l,...S(G),...ht];m.strip.mesh.visible=!1,o.setPath(M(0),void 0,T(0)),re.untie(),await t.tween(.35,G=>{o.setPath(M(G*.15),void 0,T(G*.15)),g.strip.setPath(b(g.path,1-G*.15))},Zt.out),re.pull(),await t.tween(.9,G=>{const ht=Un(G/.55,0,1),dt=Un((G-.35)/.55,0,1);o.setPath(M(.15+.85*G),void 0,T(.15+.85*G)),g.strip.setPath(b(g.path,(1-ht)*.85)),d.strip.setPath(b(d.path,1-dt)),_.strip.setPath(b(_.path,1-dt)),s.scale.set(1-.7*dt,1-.7*dt,.8*(1-.7*dt))},Zt.inOut),g.strip.mesh.visible=!1,d.strip.mesh.visible=!1,_.strip.mesh.visible=!1,s.visible=!1,c.attach(r);const N=r.position.clone(),k=r.rotation.x;t.tween(.75,G=>{r.position.set(N.x,$t(N.y,.02,G),N.z+G*f*.06),r.rotation.x=$t(k,-Math.PI/2,G)},Zt.in).then(()=>re.thud());const V=M(1),Q=y.clone().sub(V[a.length]).normalize();V.push(y.clone().addScaledVector(Q,30));const q=o.wrapLength;o.setPath(V,q,T(1,[L]));const rt=q+f*2.5;re.slip(),await t.tween(2.2,G=>o.setPull(G*rt),Zt.inOut),o.mesh.visible=!1}async openLid(){const t=this.tweener,{lid:e,group:i}=this.box,s=i.rotation.z;await t.tween(.5,a=>i.rotation.z=s+Math.sin(a*Math.PI*4)*.03*(1-a),Zt.linear),re.sparkle();const r=e.position.y;t.tween(1.4,a=>{e.position.y=r+a*7,e.position.z=-a*5,e.position.x=a*2.5,e.rotation.x=-a*2.4,e.rotation.z=a*.9},Zt.in).then(()=>e.visible=!1),t.tween(1.2,a=>this.glow.intensity=a*14,Zt.out),this.burstSparks(),await t.wait(.5),this.bagRevealed=!0,this.bag&&(this.bag.visible=!0),this.halo&&(this.halo.visible=!0);const o=this.camLift;t.tween(2.2,a=>this.camLift=$t(o,1,a),Zt.inOut),await t.tween(2.2,a=>this.placeBag(a),Zt.outBack),re.win()}async peekInside(){const t=this.tweener;if(!this.bagModel)return;const{envelope:e,letter:i}=this.kit;this.setStep("peeking"),this.computeTipView(),re.thud(),t.tween(1.4,_=>this.freeBlend=_,Zt.inOut);const s=this.glow.intensity;t.tween(1.4,_=>{this.peekLight.intensity=_*.9,this.glow.intensity=$t(s,2,_)},Zt.inOut),await t.tween(1.4,_=>this.tipK=_,iE),await t.wait(.45),re.paper();const r=e.position.clone(),o=new D(0,bn.h*1.1,.04);await t.tween(.9,_=>e.position.lerpVectors(r,o,_),Zt.inOut),this.scene.attach(e);const a=e.position.clone(),l=e.quaternion.clone();await t.tween(1.1,_=>{e.position.lerpVectors(a,this.show.env,_),e.position.addScaledVector(this.show.down,-Math.sin(_*Math.PI)*.15),e.quaternion.slerpQuaternions(l,this.show.q,_)},Zt.inOut),await t.wait(.2),re.paper(),await t.tween(.65,_=>this.kit.setFlap(_),Zt.inOut),re.paper();const c=i.position.clone(),h=c.clone().add(new D(0,bn.h*.95,0));await t.tween(.85,_=>i.position.lerpVectors(c,h,_),Zt.inOut),this.scene.attach(i);const u=i.position.clone(),f=i.quaternion.clone(),d=e.position.clone(),g=d.clone().addScaledVector(this.show.down,1.6);await t.tween(1,_=>{i.position.lerpVectors(u,this.show.letter,_),i.quaternion.slerpQuaternions(f,this.show.q,_),e.position.lerpVectors(d,g,_)},Zt.inOut),e.visible=!1,re.paper(),await t.tween(.6,_=>this.kit.setFold(1-_,1),Zt.inOut),re.paper(),await t.tween(.6,_=>this.kit.setFold(0,1-_),Zt.inOut),await t.wait(.3),this.setStep("letter")}computeTipView(){const t=this.bagModel,e=new D(0,this.bagRestY(),0),i=new ti().setFromEuler(new xn(rd,0,0)),s=new ge().compose(e,i,new D(1,1,1)),r=t.slot.position.clone().add(new D(0,bn.h*.25,0)).applyMatrix4(s),o=new D(0,.8,.6).applyQuaternion(i).normalize(),a=this.bagHeight()*this.bagAspect,l=this.fitDistance(a*.46,a*.46);this.freeLook.copy(r),this.freePos.copy(r).addScaledVector(o,l),this.peekLight.position.copy(r).addScaledVector(o,1.6).add(new D(.6,.8,0));const c=new ge().lookAt(this.freePos,this.freeLook,new D(0,1,0));this.show.q.setFromRotationMatrix(c);const h=this.freeLook.clone().sub(this.freePos).normalize();this.show.down.set(0,-1,0).applyQuaternion(this.show.q),this.show.env.copy(this.freePos).addScaledVector(h,this.fitDistance(bn.w*.62,bn.h*1.3)),this.show.letter.copy(this.freePos).addScaledVector(h,this.fitDistance(Mo.w*.56,Mo.panel*1.5*1.06))}fitDistance(t,e){const i=Jn.degToRad(this.camera.fov/2),s=Math.atan(Math.tan(i)*this.camera.aspect);return Math.max(e/Math.tan(i),t/Math.tan(s))}placeBag(t){if(!this.bag)return;const e=this.bagHeight(),i=this.boxBaseY+e/2-.2,s=this.bagRestY();this.bag.position.y=$t(i,s,t),this.bag.scale.setScalar($t(.5,1,Math.min(t,1))),this.halo&&(this.halo.position.set(0,this.bag.position.y,-.25),this.halo.material.opacity=Math.min(1,Math.max(0,t))*(1-this.tipK))}bagRestY(){return this.boxBaseY+this.box.height+this.bagHeight()/2+.15}bagHeight(){return this.bagAspect>=1?2.6/this.bagAspect:2.6}loadBag(){new mw().load(this.bagUrl,t=>{if(this.disposed)return;const e=this.removeBackground?rE(t):aE(t),i=new Ke(e);i.colorSpace=Se,i.anisotropy=4,i.needsUpdate=!0,this.bagAspect=e.width/e.height||1;const s=this.bagHeight(),r=s*this.bagAspect;this.bagModel=tE(e,i,r,s),this.bagModel.slot.add(this.kit.envelope),this.bag=this.bagModel.group,this.bag.visible=this.bagRevealed,this.scene.add(this.bag),this.halo=new yt(new Fe(r*2.4,s*1.9),new En({map:oE(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0})),this.halo.visible=this.bagRevealed,this.scene.add(this.halo),this.placeBag(this.bagRevealed?1:0)})}burstSparks(){const t=this.sparks.geometry.getAttribute("position"),e=this.boxBaseY+this.box.height*.8;for(let i=0;i<Fr;i++){t.setXYZ(i,(Math.random()-.5)*.8,e,(Math.random()-.5)*.8);const s=Math.random()*Math.PI*2,r=.6+Math.random()*1.8;this.sparkVel[i*3]=Math.cos(s)*r*.6,this.sparkVel[i*3+1]=2+Math.random()*3.5,this.sparkVel[i*3+2]=Math.sin(s)*r*.6,this.sparkLife[i]=1.5+Math.random()*2.5}t.needsUpdate=!0,this.sparks.visible=!0,this.sparkActive=!0}updateSparks(t){if(!this.sparkActive)return;const e=this.sparks.geometry.getAttribute("position");let i=0;for(let s=0;s<Fr;s++)if(!(this.sparkLife[s]<=0)){if(this.sparkLife[s]-=t,this.sparkLife[s]<=0){e.setXYZ(s,0,-100,0);continue}i++,this.sparkVel[s*3+1]-=t*1.2,this.sparkVel[s*3+1]=Math.max(this.sparkVel[s*3+1],-.4),e.setXYZ(s,e.getX(s)+this.sparkVel[s*3]*t,e.getY(s)+this.sparkVel[s*3+1]*t,e.getZ(s)+this.sparkVel[s*3+2]*t)}e.needsUpdate=!0,this.sparks.material.opacity=.75+Math.sin(this.elapsed*8)*.25,i===0&&(this.sparks.visible=!1,this.sparkActive=!1)}makeSparkTexture(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.3,"rgba(255,230,160,0.8)"),i.addColorStop(1,"rgba(255,200,100,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const s=new cn(t);return s.colorSpace=Se,s}resize(){const t=this.container.clientWidth,e=this.container.clientHeight;if(!t||!e)return;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e;const i=Jn.degToRad(this.camera.fov/2),s=Math.atan(Math.tan(i)*this.camera.aspect);this.camDist=Math.max(2.4/Math.tan(i),2.1/Math.tan(s)),this.camera.updateProjectionMatrix()}updateCamera(){const t=Math.sin(this.elapsed*.4)*.15*(1-this.freeBlend),e=$t(1,2.6,this.camLift),i=$t(.58,.12,this.camLift);this.camTarget.set(0,e,0),this.camera.position.set(Math.sin(t)*this.camDist,e+Math.sin(i)*this.camDist,Math.cos(t)*Math.cos(i)*this.camDist),this.freeBlend>0&&(this.camera.position.lerp(this.freePos,this.freeBlend),this.camTarget.lerp(this.freeLook,this.freeBlend)),this.camera.lookAt(this.camTarget)}}function rE(n){const t=n.naturalWidth,e=n.naturalHeight,i=document.createElement("canvas");i.width=t,i.height=e;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);const r=s.getImageData(0,0,t,e),o=r.data,[a,l,c]=[o[0],o[1],o[2]];let h=t,u=e,f=0,d=0;for(let v=0;v<e;v++)for(let U=0;U<t;U++){const P=(v*t+U)*4,L=o[P],A=o[P+1],S=o[P+2],M=Math.max(Math.abs(L-a),Math.abs(A-l),Math.abs(S-c));let T=Math.min(1,Math.max(0,(M-6)/34));const N=.299*L+.587*A+.114*S,k=Math.max(L,A,S)-Math.min(L,A,S);N>140&&k<16&&(T=0),T>0&&T<1&&(o[P]=Math.min(255,Math.max(0,(L-(1-T)*a)/T)),o[P+1]=Math.min(255,Math.max(0,(A-(1-T)*l)/T)),o[P+2]=Math.min(255,Math.max(0,(S-(1-T)*c)/T))),o[P+3]=T*255,T>.5&&(U<h&&(h=U),U>f&&(f=U),v<u&&(u=v),v>d&&(d=v))}if(s.putImageData(r,0,0),f<=h||d<=u)return i;const g=8,_=Math.max(0,h-g),m=Math.max(0,u-g),p=Math.min(t,f+g)-_,b=Math.min(e,d+g)-m,y=document.createElement("canvas");return y.width=p,y.height=b,y.getContext("2d").drawImage(i,_,m,p,b,0,0,p,b),y}function oE(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255, 226, 180, 0.55)"),e.addColorStop(.45,"rgba(230, 180, 120, 0.22)"),e.addColorStop(1,"rgba(200, 150, 90, 0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const i=new cn(n);return i.colorSpace=Se,i}function aE(n){const t=document.createElement("canvas");return t.width=n.naturalWidth,t.height=n.naturalHeight,t.getContext("2d").drawImage(n,0,0),t}const lE=bo({__name:"GiftView",setup(n){const t=un(),e=un("ribbon"),i=un(!1);let s=null;const r=_p(()=>{switch(e.value){case"ribbon":return Pe.script.untieHint;case"lid":return Pe.script.openHint;case"revealed":return i.value?Pe.script.peekHint:"";default:return""}});function o(c){e.value=c,c==="revealed"?setTimeout(()=>i.value=e.value==="revealed",1200):i.value=!1}function a(){sr(),bs(),s==null||s.backToBag()}function l(){sr(),(e.value==="ribbon"||e.value==="lid"||e.value==="revealed")&&bs(),s==null||s.tap()}return Xa(()=>{s=new sE(t.value,Pe.bagImage,Pe.bagRemoveBackground,o)}),qa(()=>s==null?void 0:s.dispose()),(c,h)=>(an(),jn("main",{class:"gift",onClick:l},[ee("div",{ref_key:"host",ref:t,class:"stage"},null,512),Oe(ho,{name:"fade",mode:"out-in",type:"transition"},{default:hr(()=>[r.value?(an(),jn("p",{key:r.value,class:"hint"},wn(r.value),1)):oo("",!0)]),_:1}),Oe(ho,{name:"rise"},{default:hr(()=>[e.value==="letter"?(an(),jn("button",{key:0,class:"back-btn",onClick:uc(a,["stop"])},wn(bi(Pe).script.closeCard),1)):oo("",!0)]),_:1})]))}}),cE=ja(lE,[["__scopeId","data-v-13d7467a"]]),hE=bo({__name:"App",setup(n){const t=new URLSearchParams(location.search).get("stage"),e=un(t&&["intro","claw","gift"].includes(t)?t:"intro");return(i,s)=>(an(),zr(ho,{name:"fade",mode:"out-in"},{default:hr(()=>[e.value==="intro"?(an(),zr(y_,{key:0,onStart:s[0]||(s[0]=r=>e.value="claw")})):e.value==="claw"?(an(),zr(qw,{key:1,onWon:s[1]||(s[1]=r=>e.value="gift")})):(an(),zr(cE,{key:2}))]),_:1}))}});Ji(()=>{const n=document.documentElement.style;n.setProperty("--signature-dark",`url(${jf(240,{bg:null,mark:"rgba(234, 209, 147, 0.09)"})})`),n.setProperty("--signature-light",`url(${jf(240,{bg:null,mark:"rgba(58, 29, 18, 0.05)"})})`),n.setProperty("--signature-aspect",String(Vh))});document.addEventListener("gesturestart",n=>n.preventDefault());o_(hE).mount("#app");Pe.clawPhysics&&od(()=>import("./clawPhysics-Cwc1hmUD.js"),[]).then(n=>n.initPhysics());export{ti as Q,D as V};
