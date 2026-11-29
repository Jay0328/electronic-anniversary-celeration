var Tm=Object.defineProperty;var Am=(n,t,e)=>t in n?Tm(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var mt=(n,t,e)=>Am(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Cm="modulepreload",Rm=function(n){return"/electronic-anniversary-celeration/birthday-2026/"+n},Qh={},cd=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=o(e.map(c=>{if(c=Rm(c),c in Qh)return;Qh[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Cm,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((d,g)=>{f.addEventListener("load",d),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Pm="/electronic-anniversary-celeration/birthday-2026/assets/bag-Btj_tbKE.jpg",Lm="/electronic-anniversary-celeration/birthday-2026/assets/bag-back-DMpit1aK.jpg",Ie={bagImage:Pm,bagBackImage:Lm,bagRemoveBackground:!0,clawPhysics:!0,intro:{est:"EST. 1995",title:"ANGIE",age:"31"},script:{win:"抓到了！！！🎉",winOverlay:{kicker:"CONGRATULATIONS",title:"抓到了",sub:"來拆禮物吧"},untieHint:"輕點，拉開緞帶",openHint:"輕點，打開禮盒",peekHint:"滑動轉轉包包，輕點看看裡面",closeCard:"再看一次包包"},card:{to:"親愛的寶寶",body:[`希望你過去這一年都過的十分開心，今年也會超級開心 XD
就算有任何不高興的事情，我也都會在你身邊陪著你
我會當你一輩子最好的朋友及家人`,`雖然現在有 AI，但是當設計創意總監還是花了我不少時間 ˊ__>ˋ
希望這個奇怪的小遊戲可以讓你滿意
不過你跟我說你想去現場看看的時候我是有點尷尬
因為頭已經洗下去了🥴`,"生日快樂~"],from:"永遠愛你的大貓 ❤️"}};/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ah(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const Ae={},xs=[],ii=()=>{},hd=()=>!1,Ba=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),ka=n=>n.startsWith("onUpdate:"),Oe=Object.assign,lh=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},Im=Object.prototype.hasOwnProperty,oe=(n,t)=>Im.call(n,t),Wt=Array.isArray,Xi=n=>Sr(n)==="[object Map]",wa=n=>Sr(n)==="[object Set]",tu=n=>Sr(n)==="[object Date]",jt=n=>typeof n=="function",Ue=n=>typeof n=="string",ri=n=>typeof n=="symbol",_e=n=>n!==null&&typeof n=="object",ud=n=>(_e(n)||jt(n))&&jt(n.then)&&jt(n.catch),fd=Object.prototype.toString,Sr=n=>fd.call(n),Dm=n=>Sr(n).slice(8,-1),dd=n=>Sr(n)==="[object Object]",ch=n=>Ue(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,qr=ah(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Um=1e4,Ha=n=>{let t=Object.create(null),e=0;return(i=>{const s=t[i];return s!==void 0?s:(++e>Um&&(t=Object.create(null),e=1),t[i]=n(i))})},Nm=/-\w/g,Wn=Ha(n=>n.replace(Nm,t=>t.slice(1).toUpperCase())),Fm=/\B([A-Z])/g,Is=Ha(n=>n.replace(Fm,"-$1").toLowerCase()),pd=Ha(n=>n.charAt(0).toUpperCase()+n.slice(1)),al=Ha(n=>n?`on${pd(n)}`:""),Qn=(n,t)=>!Object.is(n,t),ll=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},md=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},Om=n=>{const t=parseFloat(n);return isNaN(t)?n:t},zm=n=>{const t=Ue(n)?Number(n):NaN;return isNaN(t)?n:t};let eu;const Va=()=>eu||(eu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Eo(n){if(Wt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=Ue(i)?Vm(i):Eo(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(Ue(n)||_e(n))return n}const Bm=/;(?![^(]*\))/g,km=/:([^]+)/,Hm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Vm(n){const t={};return n.replace(Hm,e=>e.startsWith("/*")?"":e).split(Bm).forEach(e=>{if(e){const i=e.split(km);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function qi(n){let t="";if(Ue(n))t=n;else if(Wt(n))for(let e=0;e<n.length;e++){const i=qi(n[e]);i&&(t+=i+" ")}else if(_e(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const Gm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Wm=ah(Gm);function gd(n){return!!n||n===""}function Xm(n,t,e){if(n.length!==t.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Ga(n[s],t[s],e);return i}function nu(n,t,e){if(n.size!==t.size)return!1;const i=Array.from(t),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&Ga(r,i[a],e)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function qm(n,t,e){let i=Xi(n),s=Xi(t);if(i||s||(i=wa(n),s=wa(t),i||s))return i&&s?nu(n,t,e):!1;const r=Object.keys(n).length,o=Object.keys(t).length;if(r!==o)return!1;for(const a in n){const l=oe(n,a),c=oe(t,a);if(l&&!c||!l&&c||!Ga(n[a],t[a],e))return!1}return su(n)===su(t)}function iu(n,t,e,i){e||(e=[new Map,new Map]);const[s,r]=e;if(s.has(n)||r.has(t))return s.get(n)===t&&r.get(t)===n;s.set(n,t),r.set(t,n);const o=i(n,t,e);return s.delete(n),r.delete(t),o}function Ga(n,t,e){if(n===t)return!0;let i=tu(n),s=tu(t);return i||s?i&&s?n.getTime()===t.getTime():!1:(i=ri(n),s=ri(t),i||s?n===t:(i=Wt(n),s=Wt(t),i||s?i&&s?iu(n,t,e,Xm):!1:(i=_e(n),s=_e(t),i||s?!i||!s?!1:iu(n,t,e,qm):String(n)===String(t))))}function su(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?Sr(n):String(n)}const _d=n=>!!(n&&n.__v_isRef===!0),Ln=n=>Ue(n)?n:n==null?"":Wt(n)||_e(n)&&(n.toString===fd||!jt(n.toString))?_d(n)?Ln(n.value):JSON.stringify(n,vd,2):String(n),vd=(n,t)=>_d(t)?vd(n,t.value):Xi(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[cl(i,r)+" =>"]=s,e),{})}:wa(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>cl(e))}:ri(t)?cl(t):_e(t)&&!Wt(t)&&!dd(t)?String(t):t,cl=(n,t="")=>{var e;return ri(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ze;class Ym{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Ze&&(Ze.active?(this.parent=Ze,this.index=(Ze.scopes||(Ze.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const i=this.scopes.slice();for(t=0,e=i.length;t<e;t++)i[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const i=this.effects.slice();for(t=0,e=i.length;t<e;t++)i[t].resume()}}run(t){if(this._active){const e=Ze;try{return Ze=this,t()}finally{Ze=e}}}on(){++this._on===1&&(this.prevScope=Ze,Ze=this)}off(){if(this._on>0&&--this._on===0){if(Ze===this)Ze=this.prevScope;else{let t=Ze;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,i=s.length;e<i;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function jm(){return Ze}let Te;const hl=new WeakSet;class xd{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ze&&(Ze.active?Ze.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,hl.has(this)&&(hl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||yd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,ru(this),Sd(this);const t=Te,e=Xn;Te=this,Xn=!0;try{return this.fn()}finally{bd(this),Te=t,Xn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)fh(t);this.deps=this.depsTail=void 0,ru(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?hl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ic(this)&&this.run()}get dirty(){return ic(this)}}let Md=0,Yr,jr;function yd(n,t=!1){if(n.flags|=8,t){n.next=jr,jr=n;return}n.next=Yr,Yr=n}function hh(){Md++}function uh(){if(--Md>0)return;if(jr){let t=jr;for(jr=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;Yr;){let t=Yr;for(Yr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function Sd(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function bd(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),fh(i),$m(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function ic(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(wd(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function wd(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===io)||(n.globalVersion=io,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!ic(n))))return;n.flags|=2;const t=n.dep,e=Te,i=Xn;Te=n,Xn=!0;try{Sd(n);const s=n.fn(n._value);(t.version===0||Qn(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{Te=e,Xn=i,bd(n),n.flags&=-3}}function fh(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)fh(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function $m(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Xn=!0;const Ed=[];function oi(){Ed.push(Xn),Xn=!1}function ai(){const n=Ed.pop();Xn=n===void 0?!0:n}function ru(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=Te;Te=void 0;try{t()}finally{Te=e}}}let io=0;class Zm{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class dh{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Te||!Xn||Te===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==Te)e=this.activeLink=new Zm(Te,this),Te.deps?(e.prevDep=Te.depsTail,Te.depsTail.nextDep=e,Te.depsTail=e):Te.deps=Te.depsTail=e,Td(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=Te.depsTail,e.nextDep=void 0,Te.depsTail.nextDep=e,Te.depsTail=e,Te.deps===e&&(Te.deps=i)}return e}trigger(t){this.version++,io++,this.notify(t)}notify(t){hh();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{uh()}}}function Td(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)Td(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const sc=new WeakMap,bs=Symbol(""),rc=Symbol(""),so=Symbol("");function Qe(n,t,e){if(Xn&&Te){let i=sc.get(n);i||sc.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new dh),s.map=i,s.key=e),s.track()}}function wi(n,t,e,i,s,r){const o=sc.get(n);if(!o){io++;return}const a=l=>{l&&l.trigger()};if(hh(),t==="clear")o.forEach(a);else{const l=Wt(n),c=l&&ch(e);if(l&&e==="length"){const h=Number(i);o.forEach((u,f)=>{(f==="length"||f===so||!ri(f)&&f>=h)&&a(u)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),c&&a(o.get(so)),t){case"add":l?c&&a(o.get("length")):(a(o.get(bs)),Xi(n)&&a(o.get(rc)));break;case"delete":l||(a(o.get(bs)),Xi(n)&&a(o.get(rc)));break;case"set":Xi(n)&&a(o.get(bs));break}}uh()}function Os(n){const t=pe(n);return t===n||(Qe(t,"iterate",so),In(n))?t:li(n)?Yi(n)?t.map(e=>Ki(Dn(e))):t.map(Ki):t.map(Dn)}function Wa(n){return Qe(n=pe(n),"iterate",so),n}function $n(n,t){return li(n)?Ki(Yi(n)?Dn(t):t):Dn(t)}const Km={__proto__:null,[Symbol.iterator](){return ul(this,Symbol.iterator,n=>$n(this,n))},concat(...n){return Os(this).concat(...n.map(t=>Wt(t)?Os(t):t))},entries(){return ul(this,"entries",n=>(n[1]=$n(this,n[1]),n))},every(n,t){return di(this,"every",n,t,void 0,arguments)},filter(n,t){return di(this,"filter",n,t,e=>e.map(i=>$n(this,i)),arguments)},find(n,t){return di(this,"find",n,t,e=>$n(this,e),arguments)},findIndex(n,t){return di(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return di(this,"findLast",n,t,e=>$n(this,e),arguments)},findLastIndex(n,t){return di(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return di(this,"forEach",n,t,void 0,arguments)},includes(...n){return fl(this,"includes",n)},indexOf(...n){return fl(this,"indexOf",n)},join(n){return Os(this).join(n)},lastIndexOf(...n){return fl(this,"lastIndexOf",n)},map(n,t){return di(this,"map",n,t,void 0,arguments)},pop(){return Pr(this,"pop")},push(...n){return Pr(this,"push",n)},reduce(n,...t){return au(this,"reduce",n,t)},reduceRight(n,...t){return au(this,"reduceRight",n,t)},shift(){return Pr(this,"shift")},some(n,t){return di(this,"some",n,t,void 0,arguments)},splice(...n){return Pr(this,"splice",n)},toReversed(){return Os(this).toReversed()},toSorted(n){return Os(this).toSorted(n)},toSpliced(...n){return Os(this).toSpliced(...n)},unshift(...n){return Pr(this,"unshift",n)},values(){return ul(this,"values",n=>$n(this,n))}};function ul(n,t,e){const i=Wa(n),s=i[t],r=s.call(i);if(i!==n&&!In(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>ou(r.next(),e),s!==Ad[t]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>ou(r._next(),e)}return r}function ou(n,t){return n.done||(n.value=t(n.value)),n}const Ad=Array.prototype;function di(n,t,e,i,s,r){const o=Wa(n),a=o!==n&&!In(n),l=o[t];if(l!==Ad[t]){const u=l.apply(n,r);return a?Dn(u):u}let c=e;o!==n&&(a?c=function(u,f){return e.call(this,$n(n,u),f,n)}:e.length>2&&(c=function(u,f){return e.call(this,u,f,n)}));const h=l.call(o,c,i);return a&&s?s(h):h}function au(n,t,e,i){const s=Wa(n),r=s!==n&&!In(n);let o=e,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,h,u){return a&&(a=!1,c=$n(n,c)),e.call(this,c,$n(n,h),u,n)}):e.length>3&&(o=function(c,h,u){return e.call(this,c,h,u,n)}));const l=s[t](o,...i);return a?$n(n,l):l}function fl(n,t,e){const i=pe(n);Qe(i,"iterate",so);const s=i[t](...e);return(s===-1||s===!1)&&_h(e[0])?(e[0]=pe(e[0]),i[t](...e)):s}function Pr(n,t,e=[]){oi(),hh();const i=pe(n)[t].apply(n,e);return uh(),ai(),i}const Jm=ah("__proto__,__v_isRef,__isVue"),Cd=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ri));function Qm(n){ri(n)||(n=String(n));const t=pe(this);return Qe(t,"has",n),t.hasOwnProperty(n)}class Rd{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?c0:Dd:r?Id:Ld).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=Wt(t);if(!s){let l;if(o&&(l=Km[e]))return l;if(e==="hasOwnProperty")return Qm}const a=Reflect.get(t,e,en(t)?t:i);if((ri(e)?Cd.has(e):Jm(e))||(s||Qe(t,"get",e),r))return a;if(en(a)){const l=o&&ch(e)?a:a.value;return s&&_e(l)?ac(l):l}return _e(a)?s?ac(a):mh(a):a}}class Pd extends Rd{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=Wt(t)&&ch(e);if(!this._isShallow){const c=li(r);if(!In(i)&&!li(i)&&(r=pe(r),i=pe(i)),!o&&en(r)&&!en(i))return c||(r.value=i),!0}const a=o?Number(e)<t.length:oe(t,e),l=Reflect.set(t,e,i,en(t)?t:s);return t===pe(s)&&l&&(a?Qn(i,r)&&wi(t,"set",e,i):wi(t,"add",e,i)),l}deleteProperty(t,e){const i=oe(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&wi(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!ri(e)||!Cd.has(e))&&Qe(t,"has",e),i}ownKeys(t){return Qe(t,"iterate",Wt(t)?"length":bs),Reflect.ownKeys(t)}}class t0 extends Rd{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const e0=new Pd,n0=new t0,i0=new Pd(!0);const oc=n=>n,Do=n=>Reflect.getPrototypeOf(n);function s0(n,t,e){return function(...i){const s=this.__v_raw,r=pe(s),o=Xi(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),h=e?oc:t?Ki:Dn;return!t&&Qe(r,"iterate",l?rc:bs),Oe(Object.create(c),{next(){const{value:u,done:f}=c.next();return f?{value:u,done:f}:{value:a?[h(u[0]),h(u[1])]:h(u),done:f}}})}}function Uo(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function r0(n,t){const e={get(s){const r=this.__v_raw,o=pe(r),a=pe(s);n||(Qn(s,a)&&Qe(o,"get",s),Qe(o,"get",a));const{has:l}=Do(o),c=t?oc:n?Ki:Dn;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&Qe(pe(s),"iterate",bs),s.size},has(s){const r=this.__v_raw,o=pe(r),a=pe(s);return n||(Qn(s,a)&&Qe(o,"has",s),Qe(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=pe(a),c=t?oc:n?Ki:Dn;return!n&&Qe(l,"iterate",bs),a.forEach((h,u)=>s.call(r,c(h),c(u),o))}};return Oe(e,n?{add:Uo("add"),set:Uo("set"),delete:Uo("delete"),clear:Uo("clear")}:{add(s){const r=pe(this),o=Do(r),a=pe(s),l=!t&&!In(s)&&!li(s)?a:s;return o.has.call(r,l)||Qn(s,l)&&o.has.call(r,s)||Qn(a,l)&&o.has.call(r,a)||(r.add(l),wi(r,"add",l,l)),this},set(s,r){!t&&!In(r)&&!li(r)&&(r=pe(r));const o=pe(this),{has:a,get:l}=Do(o);let c=a.call(o,s);c||(s=pe(s),c=a.call(o,s));const h=l.call(o,s);return o.set(s,r),c?Qn(r,h)&&wi(o,"set",s,r):wi(o,"add",s,r),this},delete(s){const r=pe(this),{has:o,get:a}=Do(r);let l=o.call(r,s);l||(s=pe(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&wi(r,"delete",s,void 0),c},clear(){const s=pe(this),r=s.size!==0,o=s.clear();return r&&wi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=s0(s,n,t)}),e}function ph(n,t){const e=r0(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?i:Reflect.get(oe(e,s)&&s in i?e:i,s,r)}const o0={get:ph(!1,!1)},a0={get:ph(!1,!0)},l0={get:ph(!0,!1)};const Ld=new WeakMap,Id=new WeakMap,Dd=new WeakMap,c0=new WeakMap;function h0(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function mh(n){return li(n)?n:gh(n,!1,e0,o0,Ld)}function u0(n){return gh(n,!1,i0,a0,Id)}function ac(n){return gh(n,!0,n0,l0,Dd)}function gh(n,t,e,i,s){if(!_e(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=h0(Dm(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function Yi(n){return li(n)?Yi(n.__v_raw):!!(n&&n.__v_isReactive)}function li(n){return!!(n&&n.__v_isReadonly)}function In(n){return!!(n&&n.__v_isShallow)}function _h(n){return n?!!n.__v_raw:!1}function pe(n){const t=n&&n.__v_raw;return t?pe(t):n}function f0(n){return!oe(n,"__v_skip")&&Object.isExtensible(n)&&md(n,"__v_skip",!0),n}const Dn=n=>_e(n)?mh(n):n,Ki=n=>_e(n)?ac(n):n;function en(n){return n?n.__v_isRef===!0:!1}function mn(n){return d0(n,!1)}function d0(n,t){return en(n)?n:new p0(n,t)}class p0{constructor(t,e){this.dep=new dh,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:pe(t),this._value=e?t:Dn(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||In(t)||li(t);t=i?t:pe(t),Qn(t,e)&&(this._rawValue=t,this._value=i?t:Dn(t),this.dep.trigger())}}function Ai(n){return en(n)?n.value:n}const m0={get:(n,t,e)=>t==="__v_raw"?n:Ai(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return en(s)&&!en(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function Ud(n){return Yi(n)?n:new Proxy(n,m0)}class g0{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new dh(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=io-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Te!==this)return yd(this,!0),!0}get value(){const t=this.dep.track();return wd(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function _0(n,t,e=!1){let i,s;return jt(n)?i=n:(i=n.get,s=n.set),new g0(i,s,e)}const No={},Ea=new WeakMap;let ds;function v0(n,t=!1,e=ds){if(e){let i=Ea.get(e);i||Ea.set(e,i=[]),i.push(n)}}function x0(n,t,e=Ae){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=e,c=v=>s?v:In(v)||s===!1||s===0?Gi(v,1):Gi(v);let h,u,f,d,g=!1,_=!1;if(en(n)?(u=()=>n.value,g=In(n)):Yi(n)?(u=()=>c(n),g=!0):Wt(n)?(_=!0,g=n.some(v=>Yi(v)||In(v)),u=()=>n.map(v=>{if(en(v))return v.value;if(Yi(v))return c(v);if(jt(v))return l?l(v,2):v()})):jt(n)?t?u=l?()=>l(n,2):n:u=()=>{if(f){oi();try{f()}finally{ai()}}const v=ds;ds=h;try{return l?l(n,3,[d]):n(d)}finally{ds=v}}:u=ii,t&&s){const v=u,N=s===!0?1/0:s;u=()=>Gi(v(),N)}const m=jm(),p=()=>{h.stop(),m&&m.active&&lh(m.effects,h)};if(r&&t){const v=t;t=(...N)=>{try{return v(...N)}finally{p()}}}let b=_?new Array(n.length).fill(No):No;const M=v=>{if(!(!(h.flags&1)||!h.dirty&&!v))if(t){const N=h.run();if(v||s||g||(_?N.some((P,L)=>Qn(P,b[L])):Qn(N,b))){const P=ds;oi();try{f&&f(),ds=h;const L=[N,b===No?void 0:_&&b[0]===No?[]:b,d];b=N,l?l(t,3,L):t(...L)}finally{ds=P,ai()}}}else h.run()};return a&&a(M),h=new xd(u),h.scheduler=o?()=>o(M,!1):M,d=v=>v0(v,!1,h),f=h.onStop=()=>{const v=Ea.get(h);if(v){if(l)l(v,4);else for(const N of v)N();Ea.delete(h)}},t?i?M(!0):b=h.run():o?o(M.bind(null,!0),!0):h.run(),p.pause=h.pause.bind(h),p.resume=h.resume.bind(h),p.stop=p,p}function Gi(n,t=1/0,e){if(t<=0||!_e(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,en(n))Gi(n.value,t,e);else if(Wt(n))for(let i=0;i<n.length;i++)Gi(n[i],t,e);else if(wa(n)||Xi(n))n.forEach(i=>{Gi(i,t,e)});else if(dd(n)){for(const i in n)Gi(n[i],t,e);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&Gi(n[i],t,e)}return n}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function To(n,t,e,i){try{return i?n(...i):n()}catch(s){Xa(s,t,e)}}function Un(n,t,e,i){if(jt(n)){const s=To(n,t,e,i);return s&&ud(s)&&s.catch(r=>{Xa(r,t,e,void 0,!0)}),s}if(Wt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(Un(n[r],t,e,i));return s}}function Xa(n,t,e,i=!0,s=!1){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||Ae;if(t){let l=t.parent;const c=t.proxy,h=`https://vuejs.org/error-reference/#runtime-${e}`;for(;l;){const u=l.ec;if(u&&!l.isUnmounted&&(!s||l.scope.active)){for(let f=0;f<u.length;f++)if(u[f](n,c,h)===!1)return}l=l.parent}if(o){oi(),To(o,null,10,[n,c,h]),ai();return}}M0(n,e,r,i,a)}function M0(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const cn=[];let kn=-1;const Zn=[];let Vi=null,ir=0;const Nd=Promise.resolve();let Ta=null;function y0(n){const t=Ta||Nd;return n?t.then(this?n.bind(this):n):t}function S0(n){let t=kn+1,e=cn.length;for(;t<e;){const i=t+e>>>1,s=cn[i],r=ro(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function qa(n){if(!(n.flags&1)){const t=ro(n),e=cn[cn.length-1];!e||!(n.flags&2)&&t>=ro(e)?cn.push(n):cn.splice(S0(t),0,n),n.flags|=1,Fd()}}function Fd(){Ta||(Ta=Nd.then(Bd))}function b0(n){if(!Wt(n))Vi&&n.id===-1?Vi.splice(ir+1,0,n):n.flags&1||(Zn.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)Zn.push(n[t]);Fd()}function Od(n,t,e,i=kn+1){for(;i<cn.length;i++){const s=cn[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;cn.splice(i,1),i=n?i-1:kn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function zd(n,t,e=0){if(Zn.length){let i=Zn,s=0;if(t){i=[];for(let o=0;o<Zn.length;o++){const a=Zn[o];(a.i!==void 0?!a.i||a.i.uid<e:t.has(a))?Zn[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>ro(o)-ro(a));if(Zn.length=s,Vi){for(let o=0;o<r.length;o++)Vi.push(r[o]);return}for(Vi=r,ir=0;ir<Vi.length;ir++){const o=Vi[ir];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Vi=null,ir=0}}let dl=!1;function w0(n,t){if(dl){n();return}const e=t===void 0?void 0:new Set(Zn);n(),dl=!0;try{Od(void 0,t),zd(void 0,e,t)}finally{dl=!1}}const ro=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Bd(n){try{for(kn=0;kn<cn.length;kn++){const t=cn[kn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),To(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;kn<cn.length;kn++){const t=cn[kn];t&&(t.flags&=-2)}kn=-1,cn.length=0,zd(),Ta=null,(cn.length||Zn.length)&&Bd()}}let ei=null,kd=null;function Aa(n){const t=ei;return ei=n,kd=n&&n.type.__scopeId||null,t}function pr(n,t=ei,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&La(-1);const r=Aa(t),o=Es.length;let a;try{a=n(...s)}finally{for(let l=Es.length;l>o;l--)fp();Aa(r),i._d&&La(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function is(n,t,e,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Oe({},l,{oldValue:void 0}));let c=l.dir[i];c&&(oi(),Un(c,e,8,[n.el,l,s,t]),ai())}}function E0(n,t){if(fn){let e=fn.provides;const i=fn.parent&&fn.parent.provides;i===e&&(e=fn.provides=Object.create(i)),e[n]=t}}function ma(n,t,e=!1){const i=gp();if(i||ar){let s=ar?ar._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&jt(t)?t.call(i&&i.proxy):t}}const T0=Symbol.for("v-scx"),A0=()=>ma(T0);function pl(n,t,e){return Hd(n,t,e)}function Hd(n,t,e=Ae){const{immediate:i,deep:s,flush:r,once:o}=e,a=Oe({},e),l=t&&i||!t&&r!=="post";let c;if(fo){if(r==="sync"){const d=A0();c=d.__watcherHandles||(d.__watcherHandles=[])}else if(!l){const d=()=>{};return d.stop=ii,d.resume=ii,d.pause=ii,d}}const h=fn;a.call=(d,g,_)=>Un(d,h,g,_);let u=!1;r==="post"?a.scheduler=d=>{d.i=h,an(d,h&&h.suspense)}:r!=="sync"&&(u=!0,a.scheduler=(d,g)=>{g?d():qa(d)}),a.augmentJob=d=>{t&&(d.flags|=4),u&&(d.flags|=2,h&&(d.id=h.uid,d.i=h))};const f=x0(n,t,a);return fo&&(c?c.push(f):l&&f()),f}function C0(n,t,e){const i=this.proxy,s=Ue(n)?n.includes(".")?Vd(i,n):()=>i[n]:n.bind(i,i);let r;jt(t)?r=t:(r=t.handler,e=t);const o=Co(this),a=Hd(s,r.bind(i),e);return o(),a}function Vd(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const R0=Symbol("_vte"),Ya=n=>n.__isTeleport,Mn=Symbol("_leaveCb"),Lr=Symbol("_enterCb");function P0(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return $a(()=>{n.isMounted=!0}),Za(()=>{n.isUnmounting=!0}),n}const An=[Function,Array],Gd={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:An,onEnter:An,onAfterEnter:An,onEnterCancelled:An,onBeforeLeave:An,onLeave:An,onAfterLeave:An,onLeaveCancelled:An,onBeforeAppear:An,onAppear:An,onAfterAppear:An,onAppearCancelled:An},L0={name:"BaseTransition",props:Gd,setup(n,{slots:t}){const e=gp(),i=P0();return()=>{const s=t.default&&qd(t.default(),!0),r=s&&s.length?Wd(s):e.subTree?ho():void 0;if(!r)return;const o=pe(n),{mode:a}=o;if(i.isLeaving)return ml(r);const l=Ca(r);if(!l)return ml(r);const c=lc(l,o,i,e);l.type!==tn&&ws(l,c);let h=e.subTree&&Ca(e.subTree);if(h&&h.type!==tn&&!gs(h,l)&&oo(e.subTree)){let u=lc(h,o,i,e);if(ws(h,u),a==="out-in"&&l.type!==tn)return i.isLeaving=!0,u.afterLeave=()=>{if(i.isLeaving=!1,!(e.job.flags&8))if(e.effect.flags&2){const f=()=>{e.job.flags&8||e.update()};f.i=e,qa(f)}else e.update();delete u.afterLeave,h=void 0},ml(r);a==="in-out"&&l.type!==tn?u.delayLeave=(f,d,g)=>{const _=Xd(i,h);_[String(h.key)]=h,f[Mn]=()=>{d(),f[Mn]=void 0,delete c.delayedLeave,h=void 0},c.delayedLeave=()=>{g(),delete c.delayedLeave,h=void 0}}:h=void 0}else h&&(h=void 0);return r}}};function Wd(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==tn){t=e;break}}return t}const I0=L0;function Xd(n,t){const{leavingVNodes:e}=n;let i=e.get(t.type);return i||(i=Object.create(null),e.set(t.type,i)),i}function lc(n,t,e,i){const{appear:s,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:h,onBeforeLeave:u,onLeave:f,onAfterLeave:d,onLeaveCancelled:g,onBeforeAppear:_,onAppear:m,onAfterAppear:p,onAppearCancelled:b}=t,M=String(n.key),v=Xd(e,n),N=(A,S)=>{A&&Un(A,i,9,S)},P=(A,S)=>{const y=S[1];N(A,S),Wt(A)?A.every(E=>E.length<=1)&&y():A.length<=1&&y()},L={mode:r,persisted:o,beforeEnter(A){let S=a;if(!e.isMounted)if(s)S=_||a;else return;A[Mn]&&A[Mn](!0);const y=v[M];if(y&&gs(n,y)){let E=y.el[Mn];if(!E){const U=oo(y);E=U&&U.el[Mn]}E&&E()}N(S,[A])},enter(A){if(A[Mn]){L.delayedLeave&&L.delayedLeave();return}let S=l,y=c,E=h;if(!e.isMounted)if(s)S=m||l,y=p||c,E=b||h;else return;let U=!1;A[Lr]=H=>{U||(U=!0,H?N(E,[A]):N(y,[A]),L.delayedLeave&&L.delayedLeave(),A[Lr]=void 0)};const B=A[Lr].bind(null,!1);S?P(S,[A,B]):B()},leave(A,S){const y=String(n.key);if(A[Lr]&&A[Lr](!0),e.isUnmounting)return S();N(u,[A]);let E=!1;A[Mn]=B=>{E||(E=!0,S(),B?N(g,[A]):N(d,[A]),A[Mn]=void 0,v[y]===n&&delete v[y])};const U=A[Mn].bind(null,!1);v[y]=n,f?P(f,[A,U]):U()},clone(A){const S=lc(A,t,e,i);return S.afterLeave=()=>{L.afterLeave&&L.afterLeave()},S.delayLeave=(y,E,U)=>{L.delayLeave?L.delayLeave(y,E,U):U()},S.delayedLeave=()=>{L.delayedLeave&&L.delayedLeave()},S}};return L}function ml(n){if(ja(n))return n=Ji(n),n.children=null,n}function Ca(n){if(!ja(n))return Ya(n.type)&&n.children?Wd(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&jt(e.default))return e.default()}}function ws(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;ws(Ya(e.type)&&Ca(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const i=e.isHydrating?e.pendingBranch:e.activeBranch;i&&ws(i,t.clone(i))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===yn&&Wt(n.children)){const e=Qd(n.children,!1);e&&ws(e,t)}}function qd(n,t=!1,e){let i=[],s=0;for(let r=0;r<n.length;r++){let o=n[r];const a=e==null?o.key:String(e)+String(o.key!=null?o.key:r);o.type===yn?(o.patchFlag&128&&s++,i=i.concat(qd(o.children,t,a))):(t||o.type!==tn)&&i.push(a!=null?Ji(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}function oo(n){if(n.component)return oo(n.component.subTree);if(n.type===yn){const t=Wt(n.children)&&Qd(n.children,!1);return t?oo(t):void 0}if(n.type!==tn)return n}function Ao(n,t){return jt(n)?Oe({name:n.name},t,{setup:n}):n}function Yd(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function lu(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const Ra=new WeakMap;function $r(n,t,e,i,s=!1){if(Wt(n)){n.forEach((_,m)=>$r(_,t&&(Wt(t)?t[m]:t),e,i,s));return}if(Zr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&$r(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?Mh(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=t&&t.r,h=a.refs===Ae?a.refs={}:a.refs,u=a.setupState,f=pe(u),d=u===Ae?hd:_=>lu(h,_)?!1:oe(f,_),g=(_,m)=>!(m&&lu(h,m));if(c!=null&&c!==l){if(cu(t),Ue(c))h[c]=null,d(c)&&(u[c]=null);else if(en(c)){const _=t;g(c,_.k)&&(c.value=null),_.k&&(h[_.k]=null)}}if(jt(l))To(l,a,12,[o,h]);else{const _=Ue(l),m=en(l);if(_||m){const p=()=>{if(n.f){const b=_?d(l)?u[l]:h[l]:g()||!n.k?l.value:h[n.k];if(s)Wt(b)&&lh(b,r);else if(Wt(b))b.includes(r)||b.push(r);else if(_)h[l]=[r],d(l)&&(u[l]=h[l]);else{const M=[r];g(l,n.k)&&(l.value=M),n.k&&(h[n.k]=M)}}else _?(h[l]=o,d(l)&&(u[l]=o)):m&&(g(l,n.k)&&(l.value=o),n.k&&(h[n.k]=o))};if(o){const b=()=>{p(),Ra.delete(n)};b.id=-1,Ra.set(n,b),an(b,e)}else cu(n),p()}}}function cu(n){const t=Ra.get(n);t&&(t.flags|=8,Ra.delete(n))}Va().requestIdleCallback;Va().cancelIdleCallback;const Zr=n=>!!n.type.__asyncLoader,ja=n=>n.type.__isKeepAlive;function D0(n,t){jd(n,"a",t)}function U0(n,t){jd(n,"da",t)}function jd(n,t,e=fn){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(ao(t,i,e),e){let s=e.parent;for(;s&&s.parent;)ja(s.parent.vnode)&&N0(i,t,e,s),s=s.parent}}function N0(n,t,e,i){const s=ao(t,n,i,!0),r=ao("um",()=>lh(i[t],s),e);r.flags=16}function ao(n,t,e=fn,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{oi();const a=Co(e),l=Un(t,e,n,o);return a(),ai(),l});return i?s.unshift(r):s.push(r),r}}const Pi=n=>(t,e=fn)=>{(!fo||n==="sp")&&ao(n,(...i)=>t(...i),e)},F0=Pi("bm"),$a=Pi("m"),O0=Pi("bu"),z0=Pi("u"),Za=Pi("bum"),B0=Pi("um"),k0=Pi("sp"),H0=Pi("rtg"),V0=Pi("rtc");function G0(n,t=fn){ao("ec",n,t)}const W0=Symbol.for("v-ndc");function X0(n,t,e,i){let s;const r=e,o=Wt(n);if(o||Ue(n)){const a=o&&Yi(n);let l=!1,c=!1;a&&(l=!In(n),c=li(n),n=Wa(n)),s=new Array(n.length);for(let h=0,u=n.length;h<u;h++)s[h]=t(l?c?Ki(Dn(n[h])):Dn(n[h]):n[h],h,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(_e(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const h=a[l];s[l]=t(n[h],h,l,r)}}else s=[];return s}const cc=n=>n?_p(n)?Mh(n):cc(n.parent):null,Kr=Oe(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>cc(n.parent),$root:n=>cc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Zd(n),$forceUpdate:n=>n.f||(n.f=()=>{qa(n.update)}),$nextTick:n=>n.n||(n.n=y0.bind(n.proxy)),$watch:n=>C0.bind(n)}),gl=(n,t)=>n!==Ae&&!n.__isScriptSetup&&oe(n,t),q0={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const f=o[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(gl(i,t))return o[t]=1,i[t];if(s!==Ae&&oe(s,t))return o[t]=2,s[t];if(oe(r,t))return o[t]=3,r[t];if(e!==Ae&&oe(e,t))return o[t]=4,e[t];hc&&(o[t]=0)}}const c=Kr[t];let h,u;if(c)return t==="$attrs"&&Qe(n.attrs,"get",""),c(n);if((h=a.__cssModules)&&(h=h[t]))return h;if(e!==Ae&&oe(e,t))return o[t]=4,e[t];if(u=l.config.globalProperties,oe(u,t))return u[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return gl(s,t)?(s[t]=e,!0):i!==Ae&&oe(i,t)?(i[t]=e,!0):oe(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==Ae&&a[0]!=="$"&&oe(n,a)||gl(t,a)||oe(r,a)||oe(i,a)||oe(Kr,a)||oe(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:oe(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function hu(n){return Wt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let hc=!0;function Y0(n){const t=Zd(n),e=n.proxy,i=n.ctx;hc=!1,t.beforeCreate&&uu(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:h,beforeMount:u,mounted:f,beforeUpdate:d,updated:g,activated:_,deactivated:m,beforeDestroy:p,beforeUnmount:b,destroyed:M,unmounted:v,render:N,renderTracked:P,renderTriggered:L,errorCaptured:A,serverPrefetch:S,expose:y,inheritAttrs:E,components:U,directives:B,filters:H}=t;if(c&&j0(c,i,null),o)for(const lt in o){const k=o[lt];jt(k)&&(i[lt]=k.bind(e))}if(s){const lt=s.call(e,e);_e(lt)&&(n.data=mh(lt))}if(hc=!0,r)for(const lt in r){const k=r[lt],ut=jt(k)?k.bind(e,e):jt(k.get)?k.get.bind(e,e):ii,K=!jt(k)&&jt(k.set)?k.set.bind(e):ii,ct=Mp({get:ut,set:K});Object.defineProperty(i,lt,{enumerable:!0,configurable:!0,get:()=>ct.value,set:ht=>ct.value=ht})}if(a)for(const lt in a)$d(a[lt],i,e,lt);if(l){const lt=jt(l)?l.call(e):l;Reflect.ownKeys(lt).forEach(k=>{E0(k,lt[k])})}h&&uu(h,n,"c");function q(lt,k){Wt(k)?k.forEach(ut=>lt(ut.bind(e))):k&&lt(k.bind(e))}if(q(F0,u),q($a,f),q(O0,d),q(z0,g),q(D0,_),q(U0,m),q(G0,A),q(V0,P),q(H0,L),q(Za,b),q(B0,v),q(k0,S),Wt(y))if(y.length){const lt=n.exposed||(n.exposed={});y.forEach(k=>{Object.defineProperty(lt,k,{get:()=>e[k],set:ut=>e[k]=ut,enumerable:!0})})}else n.exposed||(n.exposed={});N&&n.render===ii&&(n.render=N),E!=null&&(n.inheritAttrs=E),U&&(n.components=U),B&&(n.directives=B),S&&Yd(n)}function j0(n,t,e=ii){Wt(n)&&(n=uc(n));for(const i in n){const s=n[i];let r;_e(s)?"default"in s?r=ma(s.from||i,s.default,!0):r=ma(s.from||i):r=ma(s),en(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function uu(n,t,e){Un(Wt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function $d(n,t,e,i){let s=i.includes(".")?Vd(e,i):()=>e[i];if(Ue(n)){const r=t[n];jt(r)&&pl(s,r)}else if(jt(n))pl(s,n.bind(e));else if(_e(n))if(Wt(n))n.forEach(r=>$d(r,t,e,i));else{const r=jt(n.handler)?n.handler.bind(e):t[n.handler];jt(r)&&pl(s,r,n)}}function Zd(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(c=>Pa(l,c,o,!0)),Pa(l,t,o)),_e(t)&&r.set(t,l),l}function Pa(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&Pa(n,r,e,!0),s&&s.forEach(o=>Pa(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=$0[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const $0={data:fu,props:du,emits:du,methods:Hr,computed:Hr,beforeCreate:rn,created:rn,beforeMount:rn,mounted:rn,beforeUpdate:rn,updated:rn,beforeDestroy:rn,beforeUnmount:rn,destroyed:rn,unmounted:rn,activated:rn,deactivated:rn,errorCaptured:rn,serverPrefetch:rn,components:Hr,directives:Hr,watch:K0,provide:fu,inject:Z0};function fu(n,t){return t?n?function(){return Oe(jt(n)?n.call(this,this):n,jt(t)?t.call(this,this):t)}:t:n}function Z0(n,t){return Hr(uc(n),uc(t))}function uc(n){if(Wt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function rn(n,t){return n?[...new Set([].concat(n,t))]:t}function Hr(n,t){return n?Oe(Object.create(null),n,t):t}function du(n,t){return n?Wt(n)&&Wt(t)?[...new Set([...n,...t])]:Oe(Object.create(null),hu(n),hu(t??{})):t}function K0(n,t){if(!n)return t;if(!t)return n;const e=Oe(Object.create(null),n);for(const i in t)e[i]=rn(n[i],t[i]);return e}function Kd(){return{app:null,config:{isNativeTag:hd,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let J0=0;function Q0(n,t){return function(i,s=null){jt(i)||(i=Oe({},i)),s!=null&&!_e(s)&&(s=null);const r=Kd(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:J0++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Lg,get config(){return r.config},set config(h){},use(h,...u){return o.has(h)||(h&&jt(h.install)?(o.add(h),h.install(c,...u)):jt(h)&&(o.add(h),h(c,...u))),c},mixin(h){return r.mixins.includes(h)||r.mixins.push(h),c},component(h,u){return u?(r.components[h]=u,c):r.components[h]},directive(h,u){return u?(r.directives[h]=u,c):r.directives[h]},mount(h,u,f){if(!l){const d=c._ceVNode||Ve(i,s);return d.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(d,h,f),l=!0,c._container=h,h.__vue_app__=c,Mh(d.component)}},onUnmount(h){a.push(h)},unmount(){l&&(Un(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(h,u){return r.provides[h]=u,c},runWithContext(h){const u=ar;ar=c;try{return h()}finally{ar=u}}};return c}}let ar=null;const tg=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${Wn(t)}Modifiers`]||n[`${Is(t)}Modifiers`];function eg(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||Ae;let s=e;const r=t.startsWith("update:"),o=r&&tg(i,t.slice(7));o&&(o.trim&&(s=e.map(h=>Ue(h)?h.trim():h)),o.number&&(s=s.map(Om)));let a,l=i[a=al(t)]||i[a=al(Wn(t))];!l&&r&&(l=i[a=al(Is(t))]),l&&Un(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,Un(c,n,6,s)}}const ng=new WeakMap;function Jd(n,t,e=!1){const i=e?ng:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!jt(n)){const l=c=>{const h=Jd(c,t,!0);h&&(a=!0,Oe(o,h))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(_e(n)&&i.set(n,null),null):(Wt(r)?r.forEach(l=>o[l]=null):Oe(o,r),_e(n)&&i.set(n,o),o)}function Ka(n,t){return!n||!Ba(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),oe(n,t[0].toLowerCase()+t.slice(1))||oe(n,Is(t))||oe(n,t))}function pu(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:h,props:u,data:f,setupState:d,ctx:g,inheritAttrs:_}=n,m=Aa(n);let p,b;try{if(e.shapeFlag&4){const v=s||i,N=v;p=Kn(c.call(N,v,h,u,d,f,g)),b=a}else{const v=t;p=Kn(v.length>1?v(u,{attrs:a,slots:o,emit:l}):v(u,null)),b=t.props?a:ig(a)}}catch(v){Es.length=0,Xa(v,n,1),p=Ve(tn)}let M=p;if(b&&_!==!1){const v=Object.keys(b),{shapeFlag:N}=M;v.length&&N&7&&(r&&v.some(ka)&&(b=sg(b,r)),M=Ji(M,b,!1,!0))}if(e.dirs&&(M=Ji(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(e.dirs):e.dirs),e.transition){const v=Ya(M.type)&&Ca(M)||M;ws(v,e.transition)}return p=M,Aa(m),p}function Qd(n,t=!0){let e;for(let i=0;i<n.length;i++){const s=n[i];if(co(s)){if(s.type!==tn||s.children==="v-if"){if(e)return;e=s}}else return}return e}const ig=n=>{let t;for(const e in n)(e==="class"||e==="style"||Ba(e))&&((t||(t={}))[e]=n[e]);return t},sg=(n,t)=>{const e={};for(const i in n)(!ka(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function rg(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?mu(i,o,c):!!o;if(l&8){const h=t.dynamicProps;for(let u=0;u<h.length;u++){const f=h[u];if(tp(o,i,f)&&!Ka(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?mu(i,o,c):!0:!!o;return!1}function mu(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!oe(n,r)||tp(t,n,r)&&!Ka(e,r))return!0}return!1}function tp(n,t,e){const i=n[e],s=t[e];return e==="style"&&_e(i)&&_e(s)?!Ga(i,s):i!==s}function og({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const ep={},np=()=>Object.create(ep),ip=n=>Object.getPrototypeOf(n)===ep;function ag(n,t,e,i=!1){const s={},r=np();n.propsDefaults=Object.create(null),sp(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:u0(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function lg(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=pe(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const h=n.vnode.dynamicProps;for(let u=0;u<h.length;u++){let f=h[u];if(Ka(n.emitsOptions,f))continue;const d=t[f];if(l)if(oe(r,f))d!==r[f]&&(r[f]=d,c=!0);else{const g=Wn(f);s[g]=fc(l,a,g,d,n,!1)}else d!==r[f]&&(r[f]=d,c=!0)}}}else{sp(n,t,s,r)&&(c=!0);let h;for(const u in a)(!t||!oe(t,u)&&((h=Is(u))===u||!oe(t,h)))&&(l?e&&(e[u]!==void 0||e[h]!==void 0)&&(s[u]=fc(l,a,u,void 0,n,!0)):delete s[u]);if(r!==a)for(const u in r)(!t||!oe(t,u))&&(delete r[u],c=!0)}c&&wi(n.attrs,"set","")}function sp(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(qr(l))continue;const c=t[l];let h;s&&oe(s,h=Wn(l))?!r||!r.includes(h)?e[h]=c:(a||(a={}))[h]=c:Ka(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=pe(e),c=a||Ae;for(let h=0;h<r.length;h++){const u=r[h];e[u]=fc(s,l,u,c[u],n,!oe(c,u))}}return o}function fc(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=oe(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&jt(l)){const{propsDefaults:c}=s;if(e in c)i=c[e];else{const h=Co(s);i=c[e]=l.call(null,t),h()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Is(e))&&(i=!0))}return i}const cg=new WeakMap;function rp(n,t,e=!1){const i=e?cg:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!jt(n)){const h=u=>{l=!0;const[f,d]=rp(u,t,!0);Oe(o,f),d&&a.push(...d)};!e&&t.mixins.length&&t.mixins.forEach(h),n.extends&&h(n.extends),n.mixins&&n.mixins.forEach(h)}if(!r&&!l)return _e(n)&&i.set(n,xs),xs;if(Wt(r))for(let h=0;h<r.length;h++){const u=Wn(r[h]);gu(u)&&(o[u]=Ae)}else if(r)for(const h in r){const u=Wn(h);if(gu(u)){const f=r[h],d=o[u]=Wt(f)||jt(f)?{type:f}:Oe({},f),g=d.type;let _=!1,m=!0;if(Wt(g))for(let p=0;p<g.length;++p){const b=g[p],M=jt(b)&&b.name;if(M==="Boolean"){_=!0;break}else M==="String"&&(m=!1)}else _=jt(g)&&g.name==="Boolean";d[0]=_,d[1]=m,(_||oe(d,"default"))&&a.push(u)}}const c=[o,a];return _e(n)&&i.set(n,c),c}function gu(n){return n[0]!=="$"&&!qr(n)}const vh=n=>n==="_"||n==="_ctx"||n==="$stable",xh=n=>Wt(n)?n.map(Kn):[Kn(n)],hg=(n,t,e)=>{if(t._n)return t;const i=pr((...s)=>xh(t(...s)),e);return i._c=!1,i},op=(n,t,e)=>{const i=n._ctx;for(const s in n){if(vh(s))continue;const r=n[s];if(jt(r))t[s]=hg(s,r,i);else if(r!=null){const o=xh(r);t[s]=()=>o}}},ap=(n,t)=>{const e=xh(t);n.slots.default=()=>e},lp=(n,t,e)=>{for(const i in t)(e||!vh(i))&&(n[i]=t[i])},ug=(n,t,e)=>{const i=n.slots=np();if(n.vnode.shapeFlag&32){const s=t._;s?(lp(i,t,e),e&&md(i,"_",s,!0)):op(t,i)}else t&&ap(n,t)},fg=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=Ae;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:lp(s,t,e):(r=!t.$stable,op(t,s)),o=t}else t&&(ap(n,t),o={default:1});if(r)for(const a in s)!vh(a)&&o[a]==null&&delete s[a]},an=vg;function dg(n){return pg(n)}function pg(n,t){const e=Va();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:h,parentNode:u,nextSibling:f,setScopeId:d=ii,insertStaticContent:g}=n,_=(I,R,F,T=null,W=null,z=null,et=void 0,Z=null,it=!!R.dynamicChildren)=>{if(I===R)return;I&&!gs(I,R)&&(T=pt(I),ht(I,W,z,!0),I=null),R.patchFlag===-2&&(it=!1,R.dynamicChildren=null),R.dynamicChildren&&I&&I.dynamicChildren&&I.dynamicChildren.hasOnce&&(R.dynamicChildren===xs&&(R.dynamicChildren=[]),R.dynamicChildren.hasOnce=!0);const{type:X,ref:w,shapeFlag:x}=R;switch(X){case Ja:m(I,R,F,T);break;case tn:p(I,R,F,T);break;case vl:I==null&&b(R,F,T,et);break;case yn:U(I,R,F,T,W,z,et,Z,it);break;default:x&1?N(I,R,F,T,W,z,et,Z,it):x&6?B(I,R,F,T,W,z,et,Z,it):(x&64||x&128)&&X.process(I,R,F,T,W,z,et,Z,it,Pt)}w!=null&&W?$r(w,I&&I.ref,z,R||I,!R):w==null&&I&&I.ref!=null&&$r(I.ref,null,z,I,!0)},m=(I,R,F,T)=>{if(I==null)i(R.el=a(R.children),F,T);else{const W=R.el=I.el;R.children!==I.children&&c(W,R.children)}},p=(I,R,F,T)=>{I==null?i(R.el=l(R.children||""),F,T):R.el=I.el},b=(I,R,F,T)=>{[I.el,I.anchor]=g(I.children,R,F,T,I.el,I.anchor)},M=({el:I,anchor:R},F,T)=>{let W;for(;I&&I!==R;)W=f(I),i(I,F,T),I=W;i(R,F,T)},v=({el:I,anchor:R})=>{let F;for(;I&&I!==R;)F=f(I),s(I),I=F;s(R)},N=(I,R,F,T,W,z,et,Z,it)=>{if(R.type==="svg"?et="svg":R.type==="math"&&(et="mathml"),I==null)P(R,F,T,W,z,et,Z,it);else{const X=I.el&&I.el._isVueCE?I.el:null;try{X&&X._beginPatch(),S(I,R,W,z,et,Z,it)}finally{X&&X._endPatch()}}},P=(I,R,F,T,W,z,et,Z)=>{let it,X;const{props:w,shapeFlag:x,transition:O,dirs:$}=I;if(it=I.el=o(I.type,z,w&&w.is,w),x&8?h(it,I.children):x&16&&A(I.children,it,null,T,W,_l(I,z),et,Z),$&&is(I,null,T,"created"),L(it,I,I.scopeId,et,T),w){for(const nt in w)nt!=="value"&&!qr(nt)&&r(it,nt,null,w[nt],z,T);"value"in w&&r(it,"value",null,w.value,z),(X=w.onVnodeBeforeMount)&&jn(X,T,I)}$&&is(I,null,T,"beforeMount");const rt=mg(W,O);rt?O.beforeEnter(it):O&&!O.persisted&&(it[_g]=!0),i(it,R,F),((X=w&&w.onVnodeMounted)||rt||$)&&an(()=>{try{X&&jn(X,T,I),rt&&O.enter(it),$&&is(I,null,T,"mounted")}finally{}},W)},L=(I,R,F,T,W)=>{if(F&&d(I,F),T)for(let z=0;z<T.length;z++)d(I,T[z]);if(W){let z=W.subTree;if(R===z||up(z.type)&&(z.ssContent===R||z.ssFallback===R)){const et=W.vnode;L(I,et,et.scopeId,et.slotScopeIds,W.parent)}}},A=(I,R,F,T,W,z,et,Z,it=0)=>{for(let X=it;X<I.length;X++){const w=I[X]=Z?bi(I[X]):Kn(I[X]);_(null,w,R,F,T,W,z,et,Z)}},S=(I,R,F,T,W,z,et)=>{const Z=R.el=I.el;let{patchFlag:it,dynamicChildren:X,dirs:w}=R;it|=I.patchFlag&16;const x=I.props||Ae,O=R.props||Ae;let $;if(F&&ss(F,!1),($=O.onVnodeBeforeUpdate)&&jn($,F,R,I),w&&is(R,I,F,"beforeUpdate"),F&&ss(F,!0),X&&(!I.dynamicChildren||I.dynamicChildren.length!==X.length)&&(it=0,et=!1,X=null),(x.innerHTML&&O.innerHTML==null||x.textContent&&O.textContent==null)&&h(Z,""),X?y(I.dynamicChildren,X,Z,F,T,_l(R,W),z):et||k(I,R,Z,null,F,T,_l(R,W),z,!1),it>0){if(it&16)E(Z,x,O,F,W);else if(it&2&&x.class!==O.class&&r(Z,"class",null,O.class,W),it&4&&r(Z,"style",x.style,O.style,W),it&8){const rt=R.dynamicProps;for(let nt=0;nt<rt.length;nt++){const vt=rt[nt],_t=x[vt],yt=O[vt];(yt!==_t||vt==="value")&&r(Z,vt,_t,yt,W,F)}}it&1&&I.children!==R.children&&h(Z,R.children)}else!et&&X==null&&E(Z,x,O,F,W);(($=O.onVnodeUpdated)||w)&&an(()=>{$&&jn($,F,R,I),w&&is(R,I,F,"updated")},T)},y=(I,R,F,T,W,z,et)=>{for(let Z=0;Z<R.length;Z++){const it=I[Z],X=R[Z],w=it.el||Jr(it),x=w&&(it.type===yn||!gs(it,X)||it.shapeFlag&198)?u(w):F;_(it,X,x,null,T,W,z,et,!0)}},E=(I,R,F,T,W)=>{if(R!==F){if(R!==Ae)for(const z in R)!qr(z)&&!(z in F)&&r(I,z,R[z],null,W,T);for(const z in F){if(qr(z))continue;const et=F[z],Z=R[z];et!==Z&&z!=="value"&&r(I,z,Z,et,W,T)}"value"in F&&r(I,"value",R.value,F.value,W)}},U=(I,R,F,T,W,z,et,Z,it)=>{const X=R.el=I?I.el:a(""),w=R.anchor=I?I.anchor:a("");let{patchFlag:x,dynamicChildren:O,slotScopeIds:$}=R;$&&(Z=Z?Z.concat($):$),I==null?(i(X,F,T),i(w,F,T),A(R.children||[],F,w,W,z,et,Z,it)):x>0&&x&64&&O&&I.dynamicChildren&&I.dynamicChildren.length===O.length?(y(I.dynamicChildren,O,F,W,z,et,Z),(R.key!=null||W&&R===W.subTree)&&cp(I,R,!0)):k(I,R,F,w,W,z,et,Z,it)},B=(I,R,F,T,W,z,et,Z,it)=>{R.slotScopeIds=Z,I==null?R.shapeFlag&512?W.ctx.activate(R,F,T,et,it):H(R,F,T,W,z,et,it):Q(I,R,it)},H=(I,R,F,T,W,z,et)=>{const Z=I.component=wg(I,T,W);if(ja(I)&&(Z.ctx.renderer=Pt),Eg(Z,!1,et),Z.asyncDep){if(W&&W.registerDep(Z,q,et,z),!I.el){const it=Z.subTree=Ve(tn);p(null,it,R,F),I.placeholder=it.el}}else q(Z,I,R,F,W,z,et)},Q=(I,R,F)=>{const T=R.component=I.component;if(rg(I,R,F))if(T.asyncDep&&!T.asyncResolved){R.el=I.el,R.placeholder=I.placeholder,lt(T,R,F);return}else T.next=R,T.update();else R.el=I.el,R.placeholder=I.placeholder,T.vnode=R},q=(I,R,F,T,W,z,et)=>{const Z=()=>{if(I.isMounted){let{next:x,bu:O,u:$,parent:rt,vnode:nt}=I;{const gt=hp(I);if(gt){x&&(x.el=nt.el,lt(I,x,et)),gt.asyncDep.then(()=>{const Tt=()=>{I.job.flags&8||(W&&W.pendingBranch?an(Tt,W):X())};Tt.flags=48,an(Tt,W)});return}}let vt=x,_t;ss(I,!1),x?(x.el=nt.el,lt(I,x,et)):x=nt,O&&ll(O),(_t=x.props&&x.props.onVnodeBeforeUpdate)&&jn(_t,rt,x,nt),ss(I,!0);const yt=pu(I),Gt=I.subTree;I.subTree=yt,_(Gt,yt,u(Gt.el||Jr(Gt)),pt(Gt),I,W,z),x.el=yt.el,vt===null&&og(I,yt.el),$&&an($,W),(_t=x.props&&x.props.onVnodeUpdated)&&an(()=>jn(_t,rt,x,nt),W)}else{let x;const{el:O,props:$}=R,{bm:rt,m:nt,parent:vt,root:_t,type:yt}=I,Gt=Zr(R);ss(I,!1),rt&&ll(rt),!Gt&&(x=$&&$.onVnodeBeforeMount)&&jn(x,vt,R),ss(I,!0);{_t.ce&&_t.ce._hasShadowRoot()&&_t.ce._injectChildStyle(yt,I.parent?I.parent.type:void 0);const gt=I.subTree=pu(I);_(null,gt,F,T,I,W,z),R.el=gt.el}if(nt&&an(nt,W),!Gt&&(x=$&&$.onVnodeMounted)){const gt=R;an(()=>jn(x,vt,gt),W)}(R.shapeFlag&256||vt&&Zr(vt.vnode)&&vt.vnode.shapeFlag&256)&&I.a&&an(I.a,W),I.isMounted=!0,R=F=T=null}};I.scope.on();const it=I.effect=new xd(Z);I.scope.off();const X=I.update=it.run.bind(it),w=I.job=it.runIfDirty.bind(it);w.i=I,w.id=I.uid,it.scheduler=()=>qa(w),ss(I,!0),X()},lt=(I,R,F)=>{R.component=I;const T=I.vnode.props;I.vnode=R,I.next=null,lg(I,R.props,T,F),fg(I,R.children,F),oi(),Od(I),ai()},k=(I,R,F,T,W,z,et,Z,it=!1)=>{const X=I&&I.children,w=I?I.shapeFlag:0,x=R.children,{patchFlag:O,shapeFlag:$}=R;if(O>0){if(O&128){K(X,x,F,T,W,z,et,Z,it);return}else if(O&256){ut(X,x,F,T,W,z,et,Z,it);return}}$&8?(w&16&&bt(X,W,z),x!==X&&h(F,x)):w&16?$&16?K(X,x,F,T,W,z,et,Z,it):bt(X,W,z,!0):(w&8&&h(F,""),$&16&&A(x,F,T,W,z,et,Z,it))},ut=(I,R,F,T,W,z,et,Z,it)=>{I=I||xs,R=R||xs;const X=I.length,w=R.length,x=Math.min(X,w);let O;for(O=0;O<x;O++){const $=R[O]=it?bi(R[O]):Kn(R[O]);_(I[O],$,F,null,W,z,et,Z,it)}X>w?bt(I,W,z,!0,!1,x):A(R,F,T,W,z,et,Z,it,x)},K=(I,R,F,T,W,z,et,Z,it)=>{let X=0;const w=R.length;let x=I.length-1,O=w-1;for(;X<=x&&X<=O;){const $=I[X],rt=R[X]=it?bi(R[X]):Kn(R[X]);if(gs($,rt))_($,rt,F,null,W,z,et,Z,it);else break;X++}for(;X<=x&&X<=O;){const $=I[x],rt=R[O]=it?bi(R[O]):Kn(R[O]);if(gs($,rt))_($,rt,F,null,W,z,et,Z,it);else break;x--,O--}if(X>x){if(X<=O){const $=O+1,rt=$<w?R[$].el:T;for(;X<=O;)_(null,R[X]=it?bi(R[X]):Kn(R[X]),F,rt,W,z,et,Z,it),X++}}else if(X>O)for(;X<=x;)ht(I[X],W,z,!0),X++;else{const $=X,rt=X,nt=new Map;for(X=rt;X<=O;X++){const Dt=R[X]=it?bi(R[X]):Kn(R[X]);Dt.key!=null&&nt.set(Dt.key,X)}let vt,_t=0;const yt=O-rt+1;let Gt=!1,gt=0;const Tt=new Array(yt);for(X=0;X<yt;X++)Tt[X]=0;for(X=$;X<=x;X++){const Dt=I[X];if(_t>=yt){ht(Dt,W,z,!0);continue}let Et;if(Dt.key!=null)Et=nt.get(Dt.key);else for(vt=rt;vt<=O;vt++)if(Tt[vt-rt]===0&&gs(Dt,R[vt])){Et=vt;break}Et===void 0?ht(Dt,W,z,!0):(Tt[Et-rt]=X+1,Et>=gt?gt=Et:Gt=!0,_(Dt,R[Et],F,null,W,z,et,Z,it),_t++)}const kt=Gt?gg(Tt):xs;for(vt=kt.length-1,X=yt-1;X>=0;X--){const Dt=rt+X,Et=R[Dt],te=R[Dt+1],Xt=Dt+1<w?te.el||Jr(te):T;Tt[X]===0?_(null,Et,F,Xt,W,z,et,Z,it):Gt&&(vt<0||X!==kt[vt]?ct(Et,F,Xt,2):vt--)}}},ct=(I,R,F,T,W=null)=>{const{el:z,type:et,transition:Z,children:it,shapeFlag:X}=I;if(X&6){ct(I.component.subTree,R,F,T);return}if(X&128){I.suspense.move(R,F,T);return}if(X&64){et.move(I,R,F,Pt);return}if(et===yn){i(z,R,F);for(let x=0;x<it.length;x++)ct(it[x],R,F,T);i(I.anchor,R,F);return}if(et===vl){M(I,R,F);return}if(T!==2&&X&1&&Z)if(T===0)Z.persisted&&!z[Mn]?i(z,R,F):(Z.beforeEnter(z),i(z,R,F),an(()=>Z.enter(z),W));else{const{leave:x,delayLeave:O,afterLeave:$}=Z,rt=()=>{I.ctx.isUnmounted?s(z):i(z,R,F)},nt=()=>{const vt=z._isLeaving||!!z[Mn];z._isLeaving&&z[Mn](!0),Z.persisted&&!vt?rt():x(z,()=>{rt(),$&&$()})};O?O(z,rt,nt):nt()}else i(z,R,F)},ht=(I,R,F,T=!1,W=!1)=>{const{type:z,props:et,ref:Z,children:it,dynamicChildren:X,shapeFlag:w,patchFlag:x,dirs:O,cacheIndex:$,memo:rt}=I;if((x===-2||X&&X.hasOnce)&&(W=!1),Z!=null&&(oi(),$r(Z,null,F,I,!0),ai()),$!=null&&(!I.ctx||I.ctx===R)&&(R.renderCache[$]=void 0),w&256&&R.ctx.deactivate(I))return;const nt=w&1&&O,vt=!Zr(I);let _t;if(vt&&(_t=et&&et.onVnodeBeforeUnmount)&&jn(_t,R,I),w&6)ft(I.component,F,T);else{if(w&128){I.suspense.unmount(F,T);return}nt&&is(I,null,R,"beforeUnmount"),w&64?I.type.remove(I,R,F,Pt,T):X&&!X.hasOnce&&(z!==yn||x>0&&x&64)?bt(X,R,F,!1,!0):(z===yn&&x&384||!W&&w&16)&&bt(it,R,F),T&&It(I)}const yt=rt!=null&&$==null;(vt&&(_t=et&&et.onVnodeUnmounted)||nt||yt)&&an(()=>{_t&&jn(_t,R,I),nt&&is(I,null,R,"unmounted"),yt&&(I.el=null)},F)},It=I=>{const{type:R,el:F,anchor:T,transition:W}=I,z=R===yn;if(z&&!W){tt(F,T);return}if(R===vl){v(I),W&&!W.persisted&&W.afterLeave&&W.afterLeave();return}const et=z?oo(I):I,Z=()=>{z?u(F)&&tt(F,T):s(F),W&&!W.persisted&&W.afterLeave&&W.afterLeave()};if(et&&et.shapeFlag&1&&W&&!W.persisted){const{leave:it,delayLeave:X}=W,w=et.el,x=()=>it(w,Z);X?X(w,Z,x):x()}else Z()},tt=(I,R)=>{let F;for(;I!==R;)F=f(I),s(I),I=F;s(R)},ft=(I,R,F)=>{const{bum:T,scope:W,job:z,subTree:et,um:Z,m:it,a:X}=I;_u(it),_u(X),T&&ll(T),W.stop(),z?(z.flags|=8,ht(et,I,R,F)):et&&(et.transition=I.vnode.transition,ht(et,I,R,F)),Z&&an(Z,R);const w=()=>{I.isUnmounted=!0};w.flags=16,an(w,R)},bt=(I,R,F,T=!1,W=!1,z=0)=>{for(let et=z;et<I.length;et++)ht(I[et],R,F,T,W)},pt=I=>{if(I.shapeFlag&6)return pt(I.component.subTree);if(I.shapeFlag&128)return I.suspense.next();const R=f(I.anchor||I.el),F=R&&R[R0];return F?f(F):R},wt=(I,R,F)=>{const T=I&&R._vnode?void 0:I&&I.component?I.component.uid:bg();w0(()=>{I==null?R._vnode&&ht(R._vnode,null,null,!0):_(R._vnode||null,I,R,null,null,null,F),R._vnode=I},T)},Pt={p:_,um:ht,m:ct,r:It,mt:H,mc:A,pc:k,pbc:y,n:pt,o:n};return{render:wt,hydrate:void 0,createApp:Q0(wt)}}function _l({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function ss({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function mg(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function cp(n,t,e=!1){const i=n.children,s=t.children;if(Wt(i)&&Wt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=bi(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&cp(o,a)),a.type===Ja&&(a.patchFlag===-1&&(a=s[r]=bi(a)),a.el=o.el),a.type===tn&&!a.el&&(a.el=o.el)}}function gg(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=e[e.length-1],n[s]<c){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<c?r=a+1:o=a;c<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function hp(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:hp(t)}function _u(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Jr(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return Jr(t.subTree);const e=n.suspense;return e&&e.activeBranch?Jr(e.activeBranch):null}const up=n=>n.__isSuspense,_g=Symbol("_deferredEnter");function vg(n,t){t&&t.pendingBranch?Wt(n)?t.effects.push(...n):t.effects.push(n):b0(n)}const yn=Symbol.for("v-fgt"),Ja=Symbol.for("v-txt"),tn=Symbol.for("v-cmt"),vl=Symbol.for("v-stc"),Es=[];let wn=null;function un(n=!1){Es.push(wn=n?null:[])}function fp(){Es.pop(),wn=Es[Es.length-1]||null}let lo=1;function La(n,t=!1){lo+=n,n<0&&wn&&t&&(wn.hasOnce=!0)}function dp(n){return n.dynamicChildren=lo>0?wn||xs:null,fp(),lo>0&&wn&&wn.push(n),n}function ti(n,t,e,i,s,r){return dp(re(n,t,e,i,s,r,!0))}function Vr(n,t,e,i,s){return dp(Ve(n,t,e,i,s,!0))}function co(n){return n?n.__v_isVNode===!0:!1}function gs(n,t){return n.type===t.type&&n.key===t.key}const pp=({key:n})=>n??null,ga=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?Ue(n)||en(n)||jt(n)?{i:ei,r:n,k:t,f:!!e}:n:null);function re(n,t=null,e=null,i=0,s=null,r=n===yn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&pp(t),ref:t&&ga(t),scopeId:kd,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:ei};return a?(Ia(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=Ue(e)?8:16),lo>0&&!o&&wn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&wn.push(l),l}const Ve=xg;function xg(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===W0)&&(n=tn),co(n)){const a=Ji(n,t,!0);return e&&Ia(a,e),lo>0&&!r&&wn&&(a.shapeFlag&6?wn[wn.indexOf(n)]=a:wn.push(a)),a.patchFlag=-2,a}if(Rg(n)&&(n=n.__vccOpts),t){t=Mg(t);let{class:a,style:l}=t;a&&!Ue(a)&&(t.class=qi(a)),_e(l)&&(_h(l)&&!Wt(l)&&(l=Oe({},l)),t.style=Eo(l))}const o=Ue(n)?1:up(n)?128:Ya(n)?64:_e(n)?4:jt(n)?2:0;return re(n,t,e,i,s,o,r,!0)}function Mg(n){return n?_h(n)?Oe({},n):ip(n)?Oe({},n[xp]||n):n:null}function Ji(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=t?yg(s||{},t):s,h={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&pp(c),ref:t&&t.ref?e&&r?Wt(r)?r.concat(ga(t)):[r,ga(t)]:ga(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==yn?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Ji(n.ssContent),ssFallback:n.ssFallback&&Ji(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&ws(h,l.clone(h)),h}function dc(n=" ",t=0){return Ve(Ja,null,n,t)}function ho(n="",t=!1){return t?(un(),Vr(tn,null,n)):Ve(tn,null,n)}function Kn(n){return n==null||typeof n=="boolean"?Ve(tn):Wt(n)?Ve(yn,null,n.slice()):co(n)?bi(n):Ve(Ja,null,String(n))}function bi(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Ji(n)}function Ia(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(Wt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),Ia(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!ip(t)?t._ctx=ei:s===3&&ei&&(ei.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(jt(t)){if(i&65){Ia(n,{default:t});return}t={default:t,_ctx:ei},e=32}else t=String(t),i&64?(e=16,t=[dc(t)]):e=8;n.children=t,n.shapeFlag|=e}function yg(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=qi([t.class,i.class]));else if(s==="style")t.style=Eo([t.style,i.style]);else if(Ba(s)){const r=t[s],o=i[s];o&&r!==o&&!(Wt(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!ka(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function jn(n,t,e,i=null){Un(n,t,7,[e,i])}const Sg=Kd();let mp=0;function bg(){return mp}function wg(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||Sg,r={uid:mp++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ym(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:rp(i,s),emitsOptions:Jd(i,s),emit:null,emitted:null,propsDefaults:Ae,inheritAttrs:i.inheritAttrs,ctx:Ae,data:Ae,props:Ae,attrs:Ae,slots:Ae,refs:Ae,setupState:Ae,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=eg.bind(null,r),n.ce&&n.ce(r),r}let fn=null;const gp=()=>fn||ei;let Da,uo;{const n=Va(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Da=t("__VUE_INSTANCE_SETTERS__",e=>fn=e),uo=t("__VUE_SSR_SETTERS__",e=>fo=e)}const Co=n=>{const t=fn;return Da(n),n.scope.on(),()=>{n.scope.off(),Da(t)}},vu=()=>{fn&&fn.scope.off(),Da(null)};function _p(n){return n.vnode.shapeFlag&4}let fo=!1;function Eg(n,t=!1,e=!1){t&&uo(t);const{props:i,children:s}=n.vnode,r=_p(n);ag(n,i,r,t),ug(n,s,e||t);const o=r?Tg(n,t):void 0;return t&&uo(!1),o}function Tg(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,q0);const{setup:i}=e;if(i){oi();const s=n.setupContext=i.length>1?Cg(n):null,r=Co(n),o=To(i,n,0,[n.props,s]),a=ud(o);if(ai(),r(),(a||n.sp)&&!Zr(n)&&Yd(n),a){if(o.then(vu,vu),t)return o.then(l=>{uo(!0);try{xu(n,l,t)}finally{uo(!1)}}).catch(l=>{Xa(l,n,0,void 0,!0),n.ssrRender=(c,h)=>h("<!---->")});n.asyncDep=o}else xu(n,o)}else vp(n)}function xu(n,t,e){jt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:_e(t)&&(n.setupState=Ud(t)),vp(n)}function vp(n,t,e){const i=n.type;n.render||(n.render=i.render||ii);{const s=Co(n);oi();try{Y0(n)}finally{ai(),s()}}}const xp=Symbol(),Ag={get(n,t){return Qe(n,"get",""),t===xp?n:n[t]}};function Cg(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,Ag),slots:n.slots,emit:n.emit,expose:t}}function Mh(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Ud(f0(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in Kr)return Kr[e](n)},has(t,e){return e in t||e in Kr}})):n.proxy}function Rg(n){return jt(n)&&"__vccOpts"in n}const Mp=(n,t)=>_0(n,t,fo);function Pg(n,t,e){try{La(-1);const i=arguments.length;return i===2?_e(t)&&!Wt(t)?co(t)?Ve(n,null,[t]):Ve(n,t):Ve(n,null,t):(i>3?e=Array.prototype.slice.call(arguments,2):i===3&&co(e)&&(e=[e]),Ve(n,t,e))}finally{La(1)}}const Lg="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let pc;const Mu=typeof window<"u"&&window.trustedTypes;if(Mu)try{pc=Mu.createPolicy("vue",{createHTML:n=>n})}catch{}const yp=pc?n=>pc.createHTML(n):n=>n,Ig="http://www.w3.org/2000/svg",Dg="http://www.w3.org/1998/Math/MathML",Si=typeof document<"u"?document:null,yu=Si&&Si.createElement("template"),Ug={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?Si.createElementNS(Ig,n):t==="mathml"?Si.createElementNS(Dg,n):e?Si.createElement(n,{is:e}):Si.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>Si.createTextNode(n),createComment:n=>Si.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Si.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{yu.innerHTML=yp(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=yu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Di="transition",Ir="animation",po=Symbol("_vtc"),Sp={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Ng=Oe({},Gd,Sp),Fg=n=>(n.displayName="Transition",n.props=Ng,n),mo=Fg((n,{slots:t})=>Pg(I0,Og(n),t)),rs=(n,t=[])=>{Wt(n)?n.forEach(e=>e(...t)):n&&n(...t)},Su=n=>n?Wt(n)?n.some(t=>t.length>1):n.length>1:!1;function Og(n){const t={};for(const U in n)U in Sp||(t[U]=n[U]);if(n.css===!1)return t;const{name:e="v",type:i,duration:s,enterFromClass:r=`${e}-enter-from`,enterActiveClass:o=`${e}-enter-active`,enterToClass:a=`${e}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:h=a,leaveFromClass:u=`${e}-leave-from`,leaveActiveClass:f=`${e}-leave-active`,leaveToClass:d=`${e}-leave-to`}=n,g=zg(s),_=g&&g[0],m=g&&g[1],{onBeforeEnter:p,onEnter:b,onEnterCancelled:M,onLeave:v,onLeaveCancelled:N,onBeforeAppear:P=p,onAppear:L=b,onAppearCancelled:A=M}=t,S=(U,B,H,Q)=>{U._enterResolve=void 0,U._enterCancelled=Q,os(U,B?h:a),os(U,B?c:o),H&&H()},y=(U,B)=>{U._leaveResolve=void 0,U._isLeaving=!1,os(U,u),os(U,d),os(U,f),B&&B()},E=U=>(B,H)=>{const Q=U?L:b,q=()=>{B._enterResolve===q&&S(B,U,H)};B._enterResolve=q,rs(Q,[B,q]),bu(()=>{os(B,U?l:r),B._enterResolve===q&&(pi(B,U?h:a),Su(Q)||wu(B,i,_,q))})};return Oe(t,{onBeforeEnter(U){rs(p,[U]),pi(U,r),pi(U,o)},onBeforeAppear(U){rs(P,[U]),pi(U,l),pi(U,c)},onEnter:E(!1),onAppear:E(!0),onLeave(U,B){U._isLeaving=!0;const H=()=>{U._leaveResolve===H&&y(U,B)};U._leaveResolve=H,pi(U,u),U._enterCancelled?(pi(U,f),Au(U)):(Au(U),pi(U,f)),bu(()=>{U._leaveResolve===H&&(os(U,u),pi(U,d),Su(v)||wu(U,i,m,H))}),rs(v,[U,H])},onEnterCancelled(U){S(U,!1,void 0,!0),rs(M,[U])},onAppearCancelled(U){S(U,!0,void 0,!0),rs(A,[U])},onLeaveCancelled(U){y(U),rs(N,[U])}})}function zg(n){if(n==null)return null;if(_e(n))return[xl(n.enter),xl(n.leave)];{const t=xl(n);return[t,t]}}function xl(n){return zm(n)}function pi(n,t){t.split(/\s+/).forEach(e=>e&&n.classList.add(e)),(n[po]||(n[po]=new Set)).add(t)}function os(n,t){t.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const e=n[po];e&&(e.delete(t),e.size||(n[po]=void 0))}function bu(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let Bg=0;function wu(n,t,e,i){const s=n._endId=++Bg,r=()=>{s===n._endId&&i()};if(e!=null)return setTimeout(r,e);const{type:o,timeout:a,propCount:l}=kg(n,t);if(!o)return i();const c=o+"end";let h=0;const u=()=>{n.removeEventListener(c,f),r()},f=d=>{d.target===n&&++h>=l&&u()};setTimeout(()=>{h<l&&u()},a+1),n.addEventListener(c,f)}function kg(n,t){const e=window.getComputedStyle(n),i=g=>(e[g]||"").split(", "),s=i(`${Di}Delay`),r=i(`${Di}Duration`),o=Eu(s,r),a=i(`${Ir}Delay`),l=i(`${Ir}Duration`),c=Eu(a,l);let h=null,u=0,f=0;t===Di?o>0&&(h=Di,u=o,f=r.length):t===Ir?c>0&&(h=Ir,u=c,f=l.length):(u=Math.max(o,c),h=u>0?o>c?Di:Ir:null,f=h?h===Di?r.length:l.length:0);const d=h===Di&&/\b(?:transform|all)(?:,|$)/.test(i(`${Di}Property`).toString());return{type:h,timeout:u,propCount:f,hasTransform:d}}function Eu(n,t){for(;n.length<t.length;)n=n.concat(n);return Math.max(...t.map((e,i)=>Tu(e)+Tu(n[i])))}function Tu(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function Au(n){return(n?n.ownerDocument:document).body.offsetHeight}function Hg(n,t,e){const i=n[po];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const Cu=Symbol("_vod"),Vg=Symbol("_vsh"),Gg=Symbol(""),Wg=/(?:^|;)\s*display\s*:/;function Xg(n,t,e){const i=n.style,s=Ue(e);let r=!1;if(e&&!s){if(t)if(Ue(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&Gr(i,a,"")}else for(const o in t)e[o]==null&&Gr(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?Yg(n,o,!Ue(t)&&t?t[o]:void 0,a)||Gr(i,o,a):Gr(i,o,"")}}else if(s){if(t!==e){const o=i[Gg];o&&(e+=";"+o),i.cssText=e,r=Wg.test(e)}}else t&&n.removeAttribute("style");Cu in n&&((!s||t!==e)&&(n[Cu]=r?i.display:""),n[Vg]&&(i.display="none"))}const Fo=/\s*!important$/;function Gr(n,t,e){if(Wt(e))e.forEach(i=>Gr(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))Fo.test(e)?n.setProperty(t,e.replace(Fo,""),"important"):n.setProperty(t,e);else{const i=qg(n,t);Fo.test(e)?n.setProperty(Is(i),e.replace(Fo,""),"important"):n[i]=e}}const Ru=["Webkit","Moz","ms"],Ml={};function qg(n,t){const e=Ml[t];if(e)return e;let i=Wn(t);if(i!=="filter"&&i in n)return Ml[t]=i;i=pd(i);for(let s=0;s<Ru.length;s++){const r=Ru[s]+i;if(r in n)return Ml[t]=r}return t}function Yg(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ue(i)&&e===i}const Pu="http://www.w3.org/1999/xlink";function Lu(n,t,e,i,s,r=Wm(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(Pu,t.slice(6,t.length)):n.setAttributeNS(Pu,t,e):e==null||r&&!gd(e)?n.removeAttribute(t):n.setAttribute(t,r?"":ri(e)?String(e):e)}function Iu(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?yp(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=gd(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function jg(n,t,e,i){n.addEventListener(t,e,i)}function $g(n,t,e,i){n.removeEventListener(t,e,i)}const Du=Symbol("_vei");function Zg(n,t,e,i,s=null){const r=n[Du]||(n[Du]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=Qg(t);if(i){const c=r[t]=n_(i,s);jg(n,a,c,l)}else o&&($g(n,a,o,l),r[t]=void 0)}}const Kg=/(Once|Passive|Capture)$/,Jg=/^on:?(?:Once|Passive|Capture)$/;function Qg(n){let t,e;for(;(e=n.match(Kg))&&!Jg.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Is(n.slice(2)),t]}let yl=0;const t_=Promise.resolve(),e_=()=>yl||(t_.then(()=>yl=0),yl=Date.now());function n_(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(Wt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Un(c,t,5,a)}}else Un(s,t,5,[i])};return e.value=n,e.attached=e_(),e}const Uu=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,i_=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?Hg(n,i,o):t==="style"?Xg(n,e,i):Ba(t)?ka(t)||Zg(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):s_(n,t,i,o))?(Iu(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Lu(n,t,i,o,r,t!=="value")):n._isVueCE&&(r_(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ue(i)))?Iu(n,Wn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),Lu(n,t,i,o))};function s_(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&Uu(t)&&jt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Uu(t)&&Ue(e)?!1:t in n}function r_(n,t){const e=n._def.props;if(!e)return!1;const i=Wn(t);return Array.isArray(e)?e.some(s=>Wn(s)===i):Object.keys(e).some(s=>Wn(s)===i)}const o_=["ctrl","shift","alt","meta"],a_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,t)=>o_.some(e=>n[`${e}Key`]&&!t.includes(e))},mc=(n,t)=>{if(!n)return n;const e=n._withMods||(n._withMods={}),i=t.join(".");return e[i]||(e[i]=((s,...r)=>{for(let o=0;o<t.length;o++){const a=a_[t[o]];if(a&&a(s,t))return}return n(s,...r)}))},l_=Oe({patchProp:i_},Ug);let Nu;function c_(){return Nu||(Nu=dg(l_))}const h_=((...n)=>{const t=c_().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=f_(i);if(!s)return;const r=t._component;!jt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,u_(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function u_(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function f_(n){return Ue(n)?document.querySelector(n):n}let ke=null;function lr(){try{if(!ke){const n=window.AudioContext||window.webkitAudioContext;ke=new n}ke.state==="suspended"&&ke.resume()}catch{ke=null}}function Fu(n,{freq:t=2500,q:e=.8,vol:i=.12,delay:s=0}={}){if(!ke)return;const r=ke.currentTime+s,o=Math.ceil(ke.sampleRate*n),a=ke.createBuffer(1,o,ke.sampleRate),l=a.getChannelData(0);for(let f=0;f<o;f++)l[f]=Math.random()*2-1;const c=ke.createBufferSource();c.buffer=a;const h=ke.createBiquadFilter();h.type="bandpass",h.frequency.value=t,h.Q.value=e;const u=ke.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(i,r+n*.3),u.gain.exponentialRampToValueAtTime(1e-4,r+n),c.connect(h).connect(u).connect(ke.destination),c.start(r),c.stop(r+n+.02)}function Xe(n,t,{type:e="square",vol:i=.06,delay:s=0,slideTo:r}={}){if(!ke)return;const o=ke.currentTime+s,a=ke.createOscillator(),l=ke.createGain();a.type=e,a.frequency.setValueAtTime(n,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.01),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l).connect(ke.destination),a.start(o),a.stop(o+t+.02)}const ce={coin(){Xe(988,.08),Xe(1319,.35,{delay:.08})},click(){Xe(660,.04,{type:"triangle",vol:.04})},drop(){Xe(520,.6,{type:"sine",slideTo:220,vol:.06})},clamp(){Xe(160,.09,{type:"square",vol:.07}),Xe(120,.09,{type:"square",vol:.05,delay:.06})},slip(){Xe(420,.4,{type:"sawtooth",slideTo:110,vol:.04})},fail(){[392,370,349,311].forEach((n,t)=>Xe(n,t===3?.55:.22,{type:"triangle",delay:t*.22,vol:.07}))},win(){[523,659,784,1047].forEach((n,t)=>Xe(n,.16,{delay:t*.1,vol:.05})),Xe(1047,.7,{type:"triangle",delay:.42,vol:.08}),Xe(1568,.7,{type:"sine",delay:.42,vol:.04})},jolt(){Xe(220,.06,{type:"square",vol:.05}),Xe(150,.08,{type:"triangle",vol:.06,delay:.03})},thud(){Xe(110,.15,{type:"sine",slideTo:60,vol:.12})},untie(){Xe(700,.3,{type:"sine",slideTo:1400,vol:.05})},pull(){Xe(260,.7,{type:"sine",slideTo:900,vol:.05}),Xe(520,.5,{type:"triangle",slideTo:1500,vol:.02,delay:.15})},paper(){Fu(.28,{freq:3200,q:.7,vol:.1}),Fu(.18,{freq:1800,q:1.2,vol:.06,delay:.12})},sparkle(){[1568,2093,2637,3136].forEach((n,t)=>Xe(n,.25,{type:"sine",delay:t*.07,vol:.035}))}};let zs=null;function Ts(){try{if(typeof navigator.vibrate=="function"){navigator.vibrate(12);return}if(!zs){const n=document.createElement("input");n.type="checkbox",n.setAttribute("switch",""),n.id="__haptic_switch",n.style.display="none",zs=document.createElement("label"),zs.htmlFor=n.id,zs.style.display="none",document.body.append(n,zs)}zs.click()}catch{}}const bp="/electronic-anniversary-celeration/birthday-2026/assets/horse-carriage-BJOckeEo.png",d_=180/414,p_=Ao({__name:"HorseCarriage",props:{size:{}},setup(n){const t=n;return(e,i)=>(un(),ti("span",{class:"emblem","aria-hidden":"true",style:Eo({width:`${t.size??80}px`,height:`${(t.size??80)*d_}px`,"--emblem":`url(${Ai(bp)})`})},null,4))}}),Qa=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},wp=Qa(p_,[["__scopeId","data-v-a4478dea"]]),m_={class:"intro leather-bg"},g_={class:"est"},__={class:"hang"},v_={class:"tag"},x_={class:"tag-title wordmark"},M_={class:"tag-age wordmark brass-text"},y_={class:"slot-wrap"},S_={class:"coin-clip"},b_=["disabled"],Ou=1e3,w_=Ao({__name:"IntroView",emits:["start"],setup(n,{emit:t}){const e=t,i=mn(!1),s=mn(!1);function r(){i.value||(lr(),Ts(),i.value=!0,setTimeout(()=>{ce.coin(),Ts(),s.value=!0},Ou*.9),setTimeout(()=>e("start"),Ou+550))}return(o,a)=>(un(),ti("main",m_,[re("p",g_,Ln(Ai(Ie).intro.est),1),re("div",__,[a[1]||(a[1]=re("div",{class:"chain"},null,-1)),re("div",v_,[a[0]||(a[0]=re("span",{class:"grommet"},null,-1)),re("span",x_,Ln(Ai(Ie).intro.title),1),re("span",M_,Ln(Ai(Ie).intro.age),1)])]),re("div",y_,[re("div",S_,[re("div",{class:qi(["coin-float",{paused:i.value}])},[re("button",{class:qi(["coin",{in:i.value}]),disabled:i.value,"aria-label":"投幣開始",onClick:r},[Ve(wp,{size:50})],10,b_)],2)]),re("div",{class:qi(["slot",{hit:s.value}])},[...a[2]||(a[2]=[re("div",{class:"slot-hole"},null,-1)])],2)])]))}}),E_=Qa(w_,[["__scopeId","data-v-bf951cdd"]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yh="170",T_=0,zu=1,A_=2,Ep=1,Sh=2,yi=3,Qi=0,je=1,Sn=2,ji=0,cr=1,gc=2,Bu=3,ku=4,C_=5,_s=100,R_=101,P_=102,L_=103,I_=104,D_=200,U_=201,N_=202,F_=203,_c=204,vc=205,O_=206,z_=207,B_=208,k_=209,H_=210,V_=211,G_=212,W_=213,X_=214,xc=0,Mc=1,yc=2,mr=3,Sc=4,bc=5,wc=6,Ec=7,Tp=0,q_=1,Y_=2,$i=0,j_=1,$_=2,Z_=3,bh=4,K_=5,J_=6,Q_=7,Ap=300,gr=301,_r=302,Tc=303,Ac=304,tl=306,As=1e3,Ms=1001,Cc=1002,qn=1003,tv=1004,Oo=1005,ni=1006,Sl=1007,ys=1008,Ri=1009,Cp=1010,Rp=1011,go=1012,wh=1013,Cs=1014,Ei=1015,Ro=1016,Eh=1017,Th=1018,vr=1020,Pp=35902,Lp=1021,Ip=1022,Vn=1023,Dp=1024,Up=1025,hr=1026,xr=1027,Np=1028,Ah=1029,Fp=1030,Ch=1031,Rh=1033,_a=33776,va=33777,xa=33778,Ma=33779,Rc=35840,Pc=35841,Lc=35842,Ic=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,zc=37810,Bc=37811,kc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,jc=37820,$c=37821,ya=36492,Zc=36494,Kc=36495,Op=36283,Jc=36284,Qc=36285,th=36286,ev=3200,nv=3201,zp=0,iv=1,Wi="",we="srgb",br="srgb-linear",el="linear",Me="srgb",Bs=7680,Hu=519,sv=512,rv=513,ov=514,Bp=515,av=516,lv=517,cv=518,hv=519,Vu=35044,Gu="300 es",Ti=2e3,Ua=2001;class wr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wu=1234567;const Qr=Math.PI/180,Mr=180/Math.PI;function Ds(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function Ye(n,t,e){return Math.max(t,Math.min(e,n))}function Ph(n,t){return(n%t+t)%t}function uv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function fv(n,t,e){return n!==t?(e-n)/(t-n):0}function to(n,t,e){return(1-e)*n+e*t}function dv(n,t,e,i){return to(n,t,1-Math.exp(-e*i))}function pv(n,t=1){return t-Math.abs(Ph(n,t*2)-t)}function mv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function gv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _v(n,t){return n+Math.floor(Math.random()*(t-n+1))}function vv(n,t){return n+Math.random()*(t-n)}function xv(n){return n*(.5-Math.random())}function Mv(n){n!==void 0&&(Wu=n);let t=Wu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yv(n){return n*Qr}function Sv(n){return n*Mr}function bv(n){return(n&n-1)===0&&n!==0}function wv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ev(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tv(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const gn={DEG2RAD:Qr,RAD2DEG:Mr,generateUUID:Ds,clamp:Ye,euclideanModulo:Ph,mapLinear:uv,inverseLerp:fv,lerp:to,damp:dv,pingpong:pv,smoothstep:mv,smootherstep:gv,randInt:_v,randFloat:vv,randFloatSpread:xv,seededRandom:Mv,degToRad:yv,radToDeg:Sv,isPowerOfTwo:bv,ceilPowerOfTwo:wv,floorPowerOfTwo:Ev,setQuaternionFromProperEuler:Tv,normalize:on,denormalize:sr};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,i,s,r,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],M=s[4],v=s[7],N=s[2],P=s[5],L=s[8];return r[0]=o*_+a*b+l*N,r[3]=o*m+a*M+l*P,r[6]=o*p+a*v+l*L,r[1]=c*_+h*b+u*N,r[4]=c*m+h*M+u*P,r[7]=c*p+h*v+u*L,r[2]=f*_+d*b+g*N,r[5]=f*m+d*M+g*P,r[8]=f*p+d*v+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bl.makeScale(t,e)),this}rotate(t){return this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new Kt;function kp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Av(){const n=_o("canvas");return n.style.display="block",n}const Xu={};function Wr(n){n in Xu||(Xu[n]=!0,console.warn(n))}function Cv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Rv(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:br,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wi?el:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const qu=[.64,.33,.3,.6,.15,.06],Yu=[.2126,.7152,.0722],ju=[.3127,.329],$u=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[br]:{primaries:qu,whitePoint:ju,transfer:el,toXYZ:$u,fromXYZ:Zu,luminanceCoefficients:Yu,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:qu,whitePoint:ju,transfer:Me,toXYZ:$u,fromXYZ:Zu,luminanceCoefficients:Yu,outputColorSpaceConfig:{drawingBufferColorSpace:we}}});let ks;class Lv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ks===void 0&&(ks=_o("canvas")),ks.width=t.width,ks.height=t.height;const i=ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Iv=0;class Hp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dv=0;class nn extends wr{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,i=Ms,s=Ms,r=ni,o=ys,a=Vn,l=Ri,c=nn.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Ds(),this.name="",this.source=new Hp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ap)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Ap;nn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,i=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(d+1)/2,N=(p+1)/2,P=(h+f)/4,L=(u+_)/4,A=(g+m)/4;return M>v&&M>N?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=P/i,r=L/i):v>N?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=A/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=L/r,s=A/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uv extends wr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Hp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends Uv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Vp extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nv extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const N=Math.sqrt(M),P=Math.atan2(N,p*b);m=Math.sin(m*P)/N,a=Math.sin(a*P)/N}const v=a*b;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const El=new D,Ku=new si;class Er{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Bo.subVectors(this.max,Dr),Hs.subVectors(t.a,Dr),Vs.subVectors(t.b,Dr),Gs.subVectors(t.c,Dr),Ui.subVectors(Vs,Hs),Ni.subVectors(Gs,Vs),as.subVectors(Hs,Gs);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-as.z,as.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,as.z,0,-as.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-as.y,as.x,0];return!Tl(e,Hs,Vs,Gs,Bo)||(e=[1,0,0,0,1,0,0,0,1],!Tl(e,Hs,Vs,Gs,Bo))?!1:(ko.crossVectors(Ui,Ni),e=[ko.x,ko.y,ko.z],Tl(e,Hs,Vs,Gs,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mi=[new D,new D,new D,new D,new D,new D,new D,new D],On=new D,zo=new Er,Hs=new D,Vs=new D,Gs=new D,Ui=new D,Ni=new D,as=new D,Dr=new D,Bo=new D,ko=new D,ls=new D;function Tl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ls.fromArray(n,r);const a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fv=new Er,Ur=new D,Al=new D;class nl{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Fv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);const e=Ur.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Al)),this.expandByPoint(Ur.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new D,Cl=new D,Ho=new D,Fi=new D,Rl=new D,Vo=new D,Pl=new D;class Lh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cl.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Cl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=Fi.dot(this.direction),l=-Fi.dot(Ho),c=Fi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(Ho,f),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,r){Rl.subVectors(e,t),Vo.subVectors(i,t),Pl.crossVectors(Rl,Vo);let o=this.direction.dot(Pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);const l=a*this.direction.dot(Vo.crossVectors(Fi,Vo));if(l<0)return null;const c=a*this.direction.dot(Rl.cross(Fi));if(c<0||l+c>o)return null;const h=-a*Fi.dot(Pl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ov,t,zv)}lookAt(t,e,i){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Oi.crossVectors(i,vn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Oi.crossVectors(i,vn)),Oi.normalize(),Go.crossVectors(vn,Oi),s[0]=Oi.x,s[4]=Go.x,s[8]=vn.x,s[1]=Oi.y,s[5]=Go.y,s[9]=vn.y,s[2]=Oi.z,s[6]=Go.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],M=i[7],v=i[11],N=i[15],P=s[0],L=s[4],A=s[8],S=s[12],y=s[1],E=s[5],U=s[9],B=s[13],H=s[2],Q=s[6],q=s[10],lt=s[14],k=s[3],ut=s[7],K=s[11],ct=s[15];return r[0]=o*P+a*y+l*H+c*k,r[4]=o*L+a*E+l*Q+c*ut,r[8]=o*A+a*U+l*q+c*K,r[12]=o*S+a*B+l*lt+c*ct,r[1]=h*P+u*y+f*H+d*k,r[5]=h*L+u*E+f*Q+d*ut,r[9]=h*A+u*U+f*q+d*K,r[13]=h*S+u*B+f*lt+d*ct,r[2]=g*P+_*y+m*H+p*k,r[6]=g*L+_*E+m*Q+p*ut,r[10]=g*A+_*U+m*q+p*K,r[14]=g*S+_*B+m*lt+p*ct,r[3]=b*P+M*y+v*H+N*k,r[7]=b*L+M*E+v*Q+N*ut,r[11]=b*A+M*U+v*q+N*K,r[15]=b*S+M*B+v*lt+N*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,N=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,P=e*b+i*M+s*v+r*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=b*L,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*L,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*L,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*L,t[4]=M*L,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*L,t[8]=v*L,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*L,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*L,t[12]=N*L,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*L,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*L,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*L,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=l*c,M=l*h,v=l*u,N=i.x,P=i.y,L=i.z;return s[0]=(1-(_+p))*N,s[1]=(d+v)*N,s[2]=(g-M)*N,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+p))*P,s[6]=(m+b)*P,s[7]=0,s[8]=(g+M)*L,s[9]=(m-b)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ws.set(s[0],s[1],s[2]).length();const o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);const c=1/r,h=1/o,u=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ti){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(a===Ti)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ua)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ti){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h;let g,_;if(a===Ti)g=(o+r)*u,_=-2*u;else if(a===Ua)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ws=new D,zn=new Se,Ov=new D(0,0,0),zv=new D(1,1,1),Oi=new D,Go=new D,vn=new D,Ju=new Se,Qu=new si;class En{constructor(t=0,e=0,i=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Ih{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bv=0;const tf=new D,Xs=new si,_i=new Se,Wo=new D,Nr=new D,kv=new D,Hv=new si,ef=new D(1,0,0),nf=new D(0,1,0),sf=new D(0,0,1),rf={type:"added"},Vv={type:"removed"},qs={type:"childadded",child:null},Ll={type:"childremoved",child:null};class Be extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new D,e=new En,i=new si,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Kt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(ef,t)}rotateY(t){return this.rotateOnAxis(nf,t)}rotateZ(t){return this.rotateOnAxis(sf,t)}translateOnAxis(t,e){return tf.copy(t).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ef,t)}translateY(t){return this.translateOnAxis(nf,t)}translateZ(t){return this.translateOnAxis(sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wo.copy(t):Wo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Nr,Wo,this.up):_i.lookAt(Wo,Nr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(_i),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rf),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vv),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rf),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,kv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Hv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Be.DEFAULT_UP=new D(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new D,vi=new D,Il=new D,xi=new D,Ys=new D,js=new D,of=new D,Dl=new D,Ul=new D,Nl=new D,Fl=new ye,Ol=new ye,zl=new ye;class Hn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),vi.subVectors(i,e),Il.subVectors(t,e);const o=Bn.dot(Bn),a=Bn.dot(vi),l=Bn.dot(Il),c=vi.dot(vi),h=vi.dot(Il),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Fl.setScalar(0),Ol.setScalar(0),zl.setScalar(0),Fl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,i),zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),vi.subVectors(t,e),Bn.cross(vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Bn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ys.subVectors(s,i),js.subVectors(r,i),Dl.subVectors(t,i);const l=Ys.dot(Dl),c=js.dot(Dl);if(l<=0&&c<=0)return e.copy(i);Ul.subVectors(t,s);const h=Ys.dot(Ul),u=js.dot(Ul);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ys,o);Nl.subVectors(t,r);const d=Ys.dot(Nl),g=js.dot(Nl);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(js,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return of.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(of,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Ys,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Ph(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Bl(o,r,t+1/3),this.g=Bl(o,r,t),this.b=Bl(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const i=Gp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ae.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ye(Je.r*255,0,255))*65536+Math.round(Ye(Je.g*255,0,255))*256+Math.round(Ye(Je.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=we){ae.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==we?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Xo);const i=to(zi.h,Xo.h,e),s=to(zi.s,Xo.s,e),r=to(zi.l,Xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Jt;Jt.NAMES=Gp;let Gv=0;class Tr extends wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=Ds(),this.name="",this.blending=cr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_c&&(i.blendSrc=this.blendSrc),this.blendDst!==vc&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bn extends Tr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new D,qo=new Mt;class $e{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=sr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vu&&(t.usage=this.usage),t}}class Wp extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Xp extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ee extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Wv=0;const Cn=new Se,kl=new Be,$s=new D,xn=new Er,Fr=new Er,qe=new D;class Ne extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?Xp:Wp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(xn.min,Fr.min),xn.expandByPoint(qe),qe.addVectors(xn.max,Fr.max),xn.expandByPoint(qe)):(xn.expandByPoint(Fr.min),xn.expandByPoint(Fr.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),qe.add($s)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;const c=new D,h=new D,u=new D,f=new Mt,d=new Mt,g=new Mt,_=new D,m=new D;function p(A,S,y){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[A].add(_),a[S].add(_),a[y].add(_),l[A].add(m),l[S].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,S=b.length;A<S;++A){const y=b[A],E=y.start,U=y.count;for(let B=E,H=E+U;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new D,v=new D,N=new D,P=new D;function L(A){N.fromBufferAttribute(s,A),P.copy(N);const S=a[A];M.copy(S),M.sub(N.multiplyScalar(N.dot(S))).normalize(),v.crossVectors(P,S);const E=v.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,E)}for(let A=0,S=b.length;A<S;++A){const y=b[A],E=y.start,U=y.count;for(let B=E,H=E+U;B<H;B+=3)L(t.getX(B+0)),L(t.getX(B+1)),L(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const af=new Se,cs=new Lh,Yo=new nl,lf=new D,jo=new D,$o=new D,Zo=new D,Hl=new D,Ko=new D,cf=new D,Jo=new D;class Ct extends Be{constructor(t=new Ne,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Hl.fromBufferAttribute(u,t),o?Ko.addScaledVector(Hl,h):Ko.addScaledVector(Hl.sub(e),h))}e.add(Ko)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Yo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Yo,lf)===null||cs.origin.distanceToSquared(lf)>(t.far-t.near)**2))&&(af.copy(r).invert(),cs.copy(t.ray).applyMatrix4(af),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,N=M;v<N;v+=3){const P=a.getX(v),L=a.getX(v+1),A=a.getX(v+2);s=Qo(this,p,t,i,c,h,u,P,L,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Qo(this,o,t,i,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,N=M;v<N;v+=3){const P=v,L=v+1,A=v+2;s=Qo(this,p,t,i,c,h,u,P,L,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,M=m+1,v=m+2;s=Qo(this,o,t,i,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Xv(n,t,e,i,s,r,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:n}}function Qo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,jo),n.getVertexPosition(l,$o),n.getVertexPosition(c,Zo);const h=Xv(n,t,e,i,jo,$o,Zo,cf);if(h){const u=new D;Hn.getBarycoord(cf,jo,$o,Zo,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,a,l,c,u,new Mt)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,l,c,u,new Mt)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};Hn.getNormal(jo,$o,Zo,f.normal),h.face=f,h.barycoord=u}return h}class se extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(_,m,p,b,M,v,N,P,L,A,S){const y=v/L,E=N/A,U=v/2,B=N/2,H=P/2,Q=L+1,q=A+1;let lt=0,k=0;const ut=new D;for(let K=0;K<q;K++){const ct=K*E-B;for(let ht=0;ht<Q;ht++){const It=ht*y-U;ut[_]=It*b,ut[m]=ct*M,ut[p]=H,c.push(ut.x,ut.y,ut.z),ut[_]=0,ut[m]=0,ut[p]=P>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(ht/L),u.push(1-K/A),lt+=1}}for(let K=0;K<A;K++)for(let ct=0;ct<L;ct++){const ht=f+ct+Q*K,It=f+ct+Q*(K+1),tt=f+(ct+1)+Q*(K+1),ft=f+(ct+1)+Q*K;l.push(ht,It,ft),l.push(It,tt,ft),k+=6}a.addGroup(d,k,S),d+=k,f+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){const t={};for(let e=0;e<n.length;e++){const i=yr(n[e]);for(const s in i)t[s]=i[s]}return t}function qv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Yv={clone:yr,merge:ln};var jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends Tr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=qv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Yp extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new D,hf=new Mt,uf=new Mt;class hn extends Yp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,hf,uf),e.subVectors(uf,hf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zs=-90,Ks=1;class Zv extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(Zs,Ks,t,e);s.layers=this.layers,this.add(s);const r=new hn(Zs,Ks,t,e);r.layers=this.layers,this.add(r);const o=new hn(Zs,Ks,t,e);o.layers=this.layers,this.add(o);const a=new hn(Zs,Ks,t,e);a.layers=this.layers,this.add(a);const l=new hn(Zs,Ks,t,e);l.layers=this.layers,this.add(l);const c=new hn(Zs,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class jp extends nn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kv extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new ts({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ji});r.uniforms.tEquirect.value=e;const o=new Ct(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=ni),new Zv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Vl=new D,Jv=new D,Qv=new Kt;class ps{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Vl.subVectors(i,e).cross(Jv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Vl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Qv.getNormalMatrix(t),s=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new nl,ta=new D;class Dh{constructor(t=new ps,e=new ps,i=new ps,s=new ps,r=new ps,o=new ps){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-d,v-p).normalize(),i[1].setComponents(l+r,f+c,m+d,v+p).normalize(),i[2].setComponents(l+o,f+h,m+g,v+b).normalize(),i[3].setComponents(l-o,f-h,m-g,v-b).normalize(),i[4].setComponents(l-a,f-u,m-_,v-M).normalize(),e===Ti)i[5].setComponents(l+a,f+u,m+_,v+M).normalize();else if(e===Ua)i[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $p(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tx(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class He extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*f-o;for(let M=0;M<c;M++){const v=M*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const M=b+c*p,v=b+c*(p+1),N=b+1+c*(p+1),P=b+1+c*p;d.push(M,v,P),d.push(v,N,P)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,tM=`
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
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
#endif`,nM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hM=`#if defined( USE_POINTS_UV )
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
#endif`,uM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gM=`#ifdef USE_MORPHTARGETS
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
#endif`,_M=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bM=`#ifdef USE_NORMALMAP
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
#endif`,wM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BM=`float getShadowMask() {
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
}`,kM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HM=`#ifdef USE_SKINNING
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
#endif`,VM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GM=`#ifdef USE_SKINNING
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
#endif`,WM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jM=`#ifdef USE_TRANSMISSION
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
#endif`,$M=`#ifdef USE_TRANSMISSION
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
#endif`,ZM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`uniform float scale;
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#define LAMBERT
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
}`,_y=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,xy=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,yy=`#define NORMAL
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
}`,Sy=`#define PHONG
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
}`,by=`#define PHONG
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
}`,wy=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Ly=`uniform vec3 color;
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
}`,Iy=`uniform float rotation;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:fx,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:_x,clipping_planes_pars_vertex:vx,clipping_planes_vertex:xx,color_fragment:Mx,color_pars_fragment:yx,color_pars_vertex:Sx,color_vertex:bx,common:wx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Cx,emissivemap_fragment:Rx,emissivemap_pars_fragment:Px,colorspace_fragment:Lx,colorspace_pars_fragment:Ix,envmap_fragment:Dx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Nx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:Yx,envmap_vertex:Ox,fog_vertex:zx,fog_pars_vertex:Bx,fog_fragment:kx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:qx,lights_toon_fragment:jx,lights_toon_pars_fragment:$x,lights_phong_fragment:Zx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:tM,lights_fragment_maps:eM,lights_fragment_end:nM,logdepthbuf_fragment:iM,logdepthbuf_pars_fragment:sM,logdepthbuf_pars_vertex:rM,logdepthbuf_vertex:oM,map_fragment:aM,map_pars_fragment:lM,map_particle_fragment:cM,map_particle_pars_fragment:hM,metalnessmap_fragment:uM,metalnessmap_pars_fragment:fM,morphinstance_vertex:dM,morphcolor_vertex:pM,morphnormal_vertex:mM,morphtarget_pars_vertex:gM,morphtarget_vertex:_M,normal_fragment_begin:vM,normal_fragment_maps:xM,normal_pars_fragment:MM,normal_pars_vertex:yM,normal_vertex:SM,normalmap_pars_fragment:bM,clearcoat_normal_fragment_begin:wM,clearcoat_normal_fragment_maps:EM,clearcoat_pars_fragment:TM,iridescence_pars_fragment:AM,opaque_fragment:CM,packing:RM,premultiplied_alpha_fragment:PM,project_vertex:LM,dithering_fragment:IM,dithering_pars_fragment:DM,roughnessmap_fragment:UM,roughnessmap_pars_fragment:NM,shadowmap_pars_fragment:FM,shadowmap_pars_vertex:OM,shadowmap_vertex:zM,shadowmask_pars_fragment:BM,skinbase_vertex:kM,skinning_pars_vertex:HM,skinning_vertex:VM,skinnormal_vertex:GM,specularmap_fragment:WM,specularmap_pars_fragment:XM,tonemapping_fragment:qM,tonemapping_pars_fragment:YM,transmission_fragment:jM,transmission_pars_fragment:$M,uv_pars_fragment:ZM,uv_pars_vertex:KM,uv_vertex:JM,worldpos_vertex:QM,background_vert:ty,background_frag:ey,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:oy,depth_frag:ay,distanceRGBA_vert:ly,distanceRGBA_frag:cy,equirect_vert:hy,equirect_frag:uy,linedashed_vert:fy,linedashed_frag:dy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:_y,meshmatcap_vert:vy,meshmatcap_frag:xy,meshnormal_vert:My,meshnormal_frag:yy,meshphong_vert:Sy,meshphong_frag:by,meshphysical_vert:wy,meshphysical_frag:Ey,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Cy,points_frag:Ry,shadow_vert:Py,shadow_frag:Ly,sprite_vert:Iy,sprite_frag:Dy},Rt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Jn={basic:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ln([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ln([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ln([Rt.points,Rt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ln([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ln([Rt.common,Rt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ln([Rt.sprite,Rt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ln([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ln([Rt.lights,Rt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Jn.physical={uniforms:ln([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const ea={r:0,b:0,g:0},us=new En,Uy=new Se;function Ny(n,t,e,i,s,r,o){const a=new Jt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1;const v=g(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===tl)?(h===void 0&&(h=new Ct(new se(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:yr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(M.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(us)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==Me,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ct(new He(2,2),new ts({name:"BackgroundMaterial",uniforms:yr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(ea,qp(n)),i.buffers.color.setClear(ea.r,ea.g,ea.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m}}function Fy(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(y,E,U,B,H){let Q=!1;const q=u(B,U,E);r!==q&&(r=q,c(r.object)),Q=d(y,B,U,H),Q&&g(y,B,U,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(y,E,U,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,E,U){const B=U.wireframe===!0;let H=i[y.id];H===void 0&&(H={},i[y.id]=H);let Q=H[E.id];Q===void 0&&(Q={},H[E.id]=Q);let q=Q[B];return q===void 0&&(q=f(l()),Q[B]=q),q}function f(y){const E=[],U=[],B=[];for(let H=0;H<e;H++)E[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,E,U,B){const H=r.attributes,Q=E.attributes;let q=0;const lt=U.getAttributes();for(const k in lt)if(lt[k].location>=0){const K=H[k];let ct=Q[k];if(ct===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),K===void 0||K.attribute!==ct||ct&&K.data!==ct.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(y,E,U,B){const H={},Q=E.attributes;let q=0;const lt=U.getAttributes();for(const k in lt)if(lt[k].location>=0){let K=Q[k];K===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));const ct={};ct.attribute=K,K&&K.data&&(ct.data=K.data),H[k]=ct,q++}r.attributes=H,r.attributesNum=q,r.index=B}function _(){const y=r.newAttributes;for(let E=0,U=y.length;E<U;E++)y[E]=0}function m(y){p(y,0)}function p(y,E){const U=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;U[y]=1,B[y]===0&&(n.enableVertexAttribArray(y),B[y]=1),H[y]!==E&&(n.vertexAttribDivisor(y,E),H[y]=E)}function b(){const y=r.newAttributes,E=r.enabledAttributes;for(let U=0,B=E.length;U<B;U++)E[U]!==y[U]&&(n.disableVertexAttribArray(U),E[U]=0)}function M(y,E,U,B,H,Q,q){q===!0?n.vertexAttribIPointer(y,E,U,H,Q):n.vertexAttribPointer(y,E,U,B,H,Q)}function v(y,E,U,B){_();const H=B.attributes,Q=U.getAttributes(),q=E.defaultAttributeValues;for(const lt in Q){const k=Q[lt];if(k.location>=0){let ut=H[lt];if(ut===void 0&&(lt==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),lt==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),ut!==void 0){const K=ut.normalized,ct=ut.itemSize,ht=t.get(ut);if(ht===void 0)continue;const It=ht.buffer,tt=ht.type,ft=ht.bytesPerElement,bt=tt===n.INT||tt===n.UNSIGNED_INT||ut.gpuType===wh;if(ut.isInterleavedBufferAttribute){const pt=ut.data,wt=pt.stride,Pt=ut.offset;if(pt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<k.locationSize;Ut++)p(k.location+Ut,pt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<k.locationSize;Ut++)m(k.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,It);for(let Ut=0;Ut<k.locationSize;Ut++)M(k.location+Ut,ct/k.locationSize,tt,K,wt*ft,(Pt+ct/k.locationSize*Ut)*ft,bt)}else{if(ut.isInstancedBufferAttribute){for(let pt=0;pt<k.locationSize;pt++)p(k.location+pt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt);n.bindBuffer(n.ARRAY_BUFFER,It);for(let pt=0;pt<k.locationSize;pt++)M(k.location+pt,ct/k.locationSize,tt,K,ct*ft,ct/k.locationSize*pt*ft,bt)}}else if(q!==void 0){const K=q[lt];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(k.location,K);break;case 3:n.vertexAttrib3fv(k.location,K);break;case 4:n.vertexAttrib4fv(k.location,K);break;default:n.vertexAttrib1fv(k.location,K)}}}}b()}function N(){A();for(const y in i){const E=i[y];for(const U in E){const B=E[U];for(const H in B)h(B[H].object),delete B[H];delete E[U]}delete i[y]}}function P(y){if(i[y.id]===void 0)return;const E=i[y.id];for(const U in E){const B=E[U];for(const H in B)h(B[H].object),delete B[H];delete E[U]}delete i[y.id]}function L(y){for(const E in i){const U=i[E];if(U[y.id]===void 0)continue;const B=U[y.id];for(const H in B)h(B[H].object),delete B[H];delete U[y.id]}}function A(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Oy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Vn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const A=L===Ro&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ri&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ei&&!A)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:N,maxSamples:P}}function By(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ps,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:i,M=b*4;let v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let N=0;N!==M;++N)v[N]=e[N];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ky(n){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=gr:a===Ac&&(o.mapping=_r),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Kv(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Zp extends Yp{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const rr=4,ff=[.125,.215,.35,.446,.526,.582],vs=20,Gl=new Zp,df=new Jt;let Wl=null,Xl=0,ql=0,Yl=!1;const ms=(1+Math.sqrt(5))/2,Js=1/ms,pf=[new D(-ms,Js,0),new D(ms,Js,0),new D(-Js,0,ms),new D(Js,0,ms),new D(0,ms,-Js),new D(0,ms,Js),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Na{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=Yl,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Ro,format:Vn,colorSpace:br,depthBuffer:!1},s=mf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hy(r)),this._blurMaterial=Vy(r,t,e)}return s}_compileMaterial(t){const e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,Gl)}_sceneToCubeUV(t,e,i,s){const a=new hn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(df),h.toneMapping=$i,h.autoClear=!1;const d=new bn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Ct(new se,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(df),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;na(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===gr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;na(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Gl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pf[(s-r-1)%pf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);const p=[];let b=0;for(let L=0;L<vs;++L){const A=L/_,S=Math.exp(-A*A/2);p.push(S),L===0?b+=S:L<m&&(b+=2*S)}for(let L=0;L<p.length;L++)p[L]=p[L]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const v=this._sizeLods[s],N=3*v*(s>M-rr?s-M+rr:0),P=4*(this._cubeSize-v);na(e,N,P,3*v,2*v),l.setRenderTarget(e),l.render(u,Gl)}}function Hy(n){const t=[],e=[],i=[];let s=n;const r=n-rr+1+ff.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-rr?l=ff[o-n+rr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let P=0;P<d;P++){const L=P%3*2/3-1,A=P>2?0:-1,S=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];b.set(S,_*g*P),M.set(f,m*g*P);const y=[P,P,P,P,P,P];v.set(y,p*g*P)}const N=new Ne;N.setAttribute("position",new $e(b,_)),N.setAttribute("uv",new $e(M,m)),N.setAttribute("faceIndex",new $e(v,p)),t.push(N),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mf(n,t,e){const i=new Rs(n,t,e);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vy(n,t,e){const i=new Float32Array(vs),s=new D(0,1,0);return new ts({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function gf(){return new ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function _f(){return new ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function Gy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Tc||l===Ac,h=l===gr||l===_r;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Na(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Na(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Wy(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xy(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let M=0,v=b.length;M<v;M+=3){const N=b[M+0],P=b[M+1],L=b[M+2];f.push(N,P,P,L,L,N)}}else if(g!==void 0){const b=g.array;_=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){const N=M+0,P=M+1,L=M+2;f.push(N,P,P,L,L,N)}}else return;const m=new(kp(f)?Xp:Wp)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qy(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yy(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jy(n,t,e){const i=new WeakMap,s=new ye;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let S=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const P=new Float32Array(v*N*4*u),L=new Vp(P,v,N,u);L.type=Ei,L.needsUpdate=!0;const A=M*4;for(let y=0;y<u;y++){const E=m[y],U=p[y],B=b[y],H=v*N*4*y;for(let Q=0;Q<E.count;Q++){const q=Q*A;d===!0&&(s.fromBufferAttribute(E,Q),P[H+q+0]=s.x,P[H+q+1]=s.y,P[H+q+2]=s.z,P[H+q+3]=0),g===!0&&(s.fromBufferAttribute(U,Q),P[H+q+4]=s.x,P[H+q+5]=s.y,P[H+q+6]=s.z,P[H+q+7]=0),_===!0&&(s.fromBufferAttribute(B,Q),P[H+q+8]=s.x,P[H+q+9]=s.y,P[H+q+10]=s.z,P[H+q+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Mt(v,N)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function $y(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Kp extends nn{constructor(t,e,i,s,r,o,a,l,c,h=hr){if(h!==hr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===hr&&(i=Cs),i===void 0&&h===xr&&(i=vr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jp=new nn,vf=new Kp(1,1),Qp=new Vp,tm=new Nv,em=new jp,xf=[],Mf=[],yf=new Float32Array(16),Sf=new Float32Array(9),bf=new Float32Array(4);function Ar(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function il(n,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ky(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function Jy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function Qy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function tS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),We(e,i)}}function eS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Sf.set(i),n.uniformMatrix3fv(this.addr,!1,Sf),We(e,i)}}function nS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;yf.set(i),n.uniformMatrix4fv(this.addr,!1,yf),We(e,i)}}function iS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function rS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function oS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function aS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function lS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function cS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function hS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function uS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(vf.compareFunction=Bp,r=vf):r=Jp,e.setTexture2D(t||r,s)}function fS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tm,s)}function dS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||em,s)}function pS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qp,s)}function mS(n){switch(n){case 5126:return Zy;case 35664:return Ky;case 35665:return Jy;case 35666:return Qy;case 35674:return tS;case 35675:return eS;case 35676:return nS;case 5124:case 35670:return iS;case 35667:case 35671:return sS;case 35668:case 35672:return rS;case 35669:case 35673:return oS;case 5125:return aS;case 36294:return lS;case 36295:return cS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return uS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return dS;case 36289:case 36303:case 36311:case 36292:return pS}}function gS(n,t){n.uniform1fv(this.addr,t)}function _S(n,t){const e=Ar(t,this.size,2);n.uniform2fv(this.addr,e)}function vS(n,t){const e=Ar(t,this.size,3);n.uniform3fv(this.addr,e)}function xS(n,t){const e=Ar(t,this.size,4);n.uniform4fv(this.addr,e)}function MS(n,t){const e=Ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yS(n,t){const e=Ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function SS(n,t){const e=Ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function bS(n,t){n.uniform1iv(this.addr,t)}function wS(n,t){n.uniform2iv(this.addr,t)}function ES(n,t){n.uniform3iv(this.addr,t)}function TS(n,t){n.uniform4iv(this.addr,t)}function AS(n,t){n.uniform1uiv(this.addr,t)}function CS(n,t){n.uniform2uiv(this.addr,t)}function RS(n,t){n.uniform3uiv(this.addr,t)}function PS(n,t){n.uniform4uiv(this.addr,t)}function LS(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jp,r[o])}function IS(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tm,r[o])}function DS(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||em,r[o])}function US(n,t,e){const i=this.cache,s=t.length,r=il(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qp,r[o])}function NS(n){switch(n){case 5126:return gS;case 35664:return _S;case 35665:return vS;case 35666:return xS;case 35674:return MS;case 35675:return yS;case 35676:return SS;case 5124:case 35670:return bS;case 35667:case 35671:return wS;case 35668:case 35672:return ES;case 35669:case 35673:return TS;case 5125:return AS;case 36294:return CS;case 36295:return RS;case 36296:return PS;case 35678:case 36198:case 36298:case 36306:case 35682:return LS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return DS;case 36289:case 36303:case 36311:case 36292:return US}}class FS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mS(e.type)}}class OS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=NS(e.type)}}class zS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const jl=/(\w+)(\])?(\[|\.)?/g;function wf(n,t){n.seq.push(t),n.map[t.id]=t}function BS(n,t,e){const i=n.name,s=i.length;for(jl.lastIndex=0;;){const r=jl.exec(i),o=jl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wf(e,c===void 0?new FS(a,n,t):new OS(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new zS(a),wf(e,u)),e=u}}}class Sa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);BS(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Ef(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const kS=37297;let HS=0;function VS(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Tf=new Kt;function GS(n){ae._getMatrix(Tf,ae.workingColorSpace,n);const t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case el:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Af(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+VS(n.getShaderSource(t),o)}else return s}function WS(n,t){const e=GS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function XS(n,t){let e;switch(t){case j_:e="Linear";break;case $_:e="Reinhard";break;case Z_:e="Cineon";break;case bh:e="ACESFilmic";break;case J_:e="AgX";break;case Q_:e="Neutral";break;case K_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ia=new D;function qS(){ae.getLuminanceCoefficients(ia);const n=ia.x.toFixed(4),t=ia.y.toFixed(4),e=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function jS(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $S(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xr(n){return n!==""}function Cf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ZS=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(n){return n.replace(ZS,JS)}const KS=new Map;function JS(n,t){let e=Qt[t];if(e===void 0){const i=KS.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return eh(e)}const QS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(n){return n.replace(QS,tb)}function tb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function eb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ep?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function nb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gr:case _r:t="ENVMAP_TYPE_CUBE";break;case tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ib(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function sb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tp:t="ENVMAP_BLENDING_MULTIPLY";break;case q_:t="ENVMAP_BLENDING_MIX";break;case Y_:t="ENVMAP_BLENDING_ADD";break}return t}function rb(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ob(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=eb(e),c=nb(e),h=ib(e),u=sb(e),f=rb(e),d=YS(e),g=jS(r),_=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Qt.tonemapping_pars_fragment:"",e.toneMapping!==$i?XS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,WS("linearToOutputTexel",e.outputColorSpace),qS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=eh(o),o=Cf(o,e),o=Rf(o,e),a=eh(a),a=Cf(a,e),a=Rf(a,e),o=Pf(o),a=Pf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+m+o,v=b+p+a,N=Ef(s,s.VERTEX_SHADER,M),P=Ef(s,s.FRAGMENT_SHADER,v);s.attachShader(_,N),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(E){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(N).trim(),H=s.getShaderInfoLog(P).trim();let Q=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,N,P);else{const lt=Af(s,N,"vertex"),k=Af(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+lt+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||H==="")&&(q=!1);q&&(E.diagnostics={runnable:Q,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(N),s.deleteShader(P),A=new Sa(s,_),S=$S(s,_)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,kS)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=HS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=P,this}let ab=0;class lb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new cb(t),e.set(t,i)),i}}class cb{constructor(t){this.id=ab++,this.code=t,this.usedTimes=0}}function hb(n,t,e,i,s,r,o){const a=new Ih,l=new lb,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,E,U,B){const H=U.fog,Q=B.geometry,q=S.isMeshStandardMaterial?U.environment:null,lt=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),k=lt&&lt.mapping===tl?lt.image.height:null,ut=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const K=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ct=K!==void 0?K.length:0;let ht=0;Q.morphAttributes.position!==void 0&&(ht=1),Q.morphAttributes.normal!==void 0&&(ht=2),Q.morphAttributes.color!==void 0&&(ht=3);let It,tt,ft,bt;if(ut){const Vt=Jn[ut];It=Vt.vertexShader,tt=Vt.fragmentShader}else It=S.vertexShader,tt=S.fragmentShader,l.update(S),ft=l.getVertexShaderID(S),bt=l.getFragmentShaderID(S);const pt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Pt=B.isInstancedMesh===!0,Ut=B.isBatchedMesh===!0,I=!!S.map,R=!!S.matcap,F=!!lt,T=!!S.aoMap,W=!!S.lightMap,z=!!S.bumpMap,et=!!S.normalMap,Z=!!S.displacementMap,it=!!S.emissiveMap,X=!!S.metalnessMap,w=!!S.roughnessMap,x=S.anisotropy>0,O=S.clearcoat>0,$=S.dispersion>0,rt=S.iridescence>0,nt=S.sheen>0,vt=S.transmission>0,_t=x&&!!S.anisotropyMap,yt=O&&!!S.clearcoatMap,Gt=O&&!!S.clearcoatNormalMap,gt=O&&!!S.clearcoatRoughnessMap,Tt=rt&&!!S.iridescenceMap,kt=rt&&!!S.iridescenceThicknessMap,Dt=nt&&!!S.sheenColorMap,Et=nt&&!!S.sheenRoughnessMap,te=!!S.specularMap,Xt=!!S.specularColorMap,ue=!!S.specularIntensityMap,G=vt&&!!S.transmissionMap,At=vt&&!!S.thicknessMap,at=!!S.gradientMap,dt=!!S.alphaMap,V=S.alphaTest>0,J=!!S.alphaHash,xt=!!S.extensions;let Nt=$i;S.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Nt=n.toneMapping);const Ht={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:It,fragmentShader:tt,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&B._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&B.instanceColor!==null,instancingMorph:Pt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:br,alphaToCoverage:!!S.alphaToCoverage,map:I,matcap:R,envMap:F,envMapMode:F&&lt.mapping,envMapCubeUVHeight:k,aoMap:T,lightMap:W,bumpMap:z,normalMap:et,displacementMap:f&&Z,emissiveMap:it,normalMapObjectSpace:et&&S.normalMapType===iv,normalMapTangentSpace:et&&S.normalMapType===zp,metalnessMap:X,roughnessMap:w,anisotropy:x,anisotropyMap:_t,clearcoat:O,clearcoatMap:yt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:gt,dispersion:$,iridescence:rt,iridescenceMap:Tt,iridescenceThicknessMap:kt,sheen:nt,sheenColorMap:Dt,sheenRoughnessMap:Et,specularMap:te,specularColorMap:Xt,specularIntensityMap:ue,transmission:vt,transmissionMap:G,thicknessMap:At,gradientMap:at,opaque:S.transparent===!1&&S.blending===cr&&S.alphaToCoverage===!1,alphaMap:dt,alphaTest:V,alphaHash:J,combine:S.combine,mapUv:I&&_(S.map.channel),aoMapUv:T&&_(S.aoMap.channel),lightMapUv:W&&_(S.lightMap.channel),bumpMapUv:z&&_(S.bumpMap.channel),normalMapUv:et&&_(S.normalMap.channel),displacementMapUv:Z&&_(S.displacementMap.channel),emissiveMapUv:it&&_(S.emissiveMap.channel),metalnessMapUv:X&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:_t&&_(S.anisotropyMap.channel),clearcoatMapUv:yt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(S.sheenRoughnessMap.channel),specularMapUv:te&&_(S.specularMap.channel),specularColorMapUv:Xt&&_(S.specularColorMap.channel),specularIntensityMapUv:ue&&_(S.specularIntensityMap.channel),transmissionMapUv:G&&_(S.transmissionMap.channel),thicknessMapUv:At&&_(S.thicknessMap.channel),alphaMapUv:dt&&_(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(et||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(I||dt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ht,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:I&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===Me,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===Me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Sn,flipSided:S.side===je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&S.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)y.push(E),y.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(b(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=g[S.type];let E;if(y){const U=Jn[y];E=Yv.clone(U.uniforms)}else E=S.uniforms;return E}function N(S,y){let E;for(let U=0,B=h.length;U<B;U++){const H=h[U];if(H.cacheKey===y){E=H,++E.usedTimes;break}}return E===void 0&&(E=new ob(n,y,S,r),h.push(E)),E}function P(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function L(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:N,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:A}}function ub(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function fb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Df(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||fb),i.length>1&&i.sort(f||If),s.length>1&&s.sort(f||If)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function db(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Df,n.set(i,[o])):s>=r.length?(o=new Df,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function pb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Jt};break;case"SpotLight":e={position:new D,direction:new D,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function mb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let gb=0;function _b(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vb(n){const t=new pb,e=mb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new Se,o=new Se;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,M=0,v=0,N=0,P=0,L=0;c.sort(_b);for(let S=0,y=c.length;S<y;S++){const E=c[S],U=E.color,B=E.intensity,H=E.distance,Q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(E.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(E.sh.coefficients[q],B);L++}else if(E.isDirectionalLight){const q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const lt=E.shadow,k=e.get(E);k.shadowIntensity=lt.intensity,k.shadowBias=lt.bias,k.shadowNormalBias=lt.normalBias,k.shadowRadius=lt.radius,k.shadowMapSize=lt.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=E.shadow.matrix,b++}i.directional[d]=q,d++}else if(E.isSpotLight){const q=t.get(E);q.position.setFromMatrixPosition(E.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=H,q.coneCos=Math.cos(E.angle),q.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),q.decay=E.decay,i.spot[_]=q;const lt=E.shadow;if(E.map&&(i.spotLightMap[N]=E.map,N++,lt.updateMatrices(E),E.castShadow&&P++),i.spotLightMatrix[_]=lt.matrix,E.castShadow){const k=e.get(E);k.shadowIntensity=lt.intensity,k.shadowBias=lt.bias,k.shadowNormalBias=lt.normalBias,k.shadowRadius=lt.radius,k.shadowMapSize=lt.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=Q,v++}_++}else if(E.isRectAreaLight){const q=t.get(E);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(E.width*.5,0,0),q.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=q,m++}else if(E.isPointLight){const q=t.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),q.distance=E.distance,q.decay=E.decay,E.castShadow){const lt=E.shadow,k=e.get(E);k.shadowIntensity=lt.intensity,k.shadowBias=lt.bias,k.shadowNormalBias=lt.normalBias,k.shadowRadius=lt.radius,k.shadowMapSize=lt.mapSize,k.shadowCameraNear=lt.camera.near,k.shadowCameraFar=lt.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=E.shadow.matrix,M++}i.point[g]=q,g++}else if(E.isHemisphereLight){const q=t.get(E);q.skyColor.copy(E.color).multiplyScalar(B),q.groundColor.copy(E.groundColor).multiplyScalar(B),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==N||A.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+N-P,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=L,A.directionalLength=d,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=N,A.numLightProbes=L,i.version=gb++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const M=c[p];if(M.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Uf(n){const t=new vb(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xb(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Uf(n),t.set(s,[a])):r>=o.length?(a=new Uf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class Mb extends Tr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ev,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yb extends Tr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bb=`uniform sampler2D shadow_pass;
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
}`;function wb(n,t,e){let i=new Dh;const s=new Mt,r=new Mt,o=new ye,a=new Mb({depthPacking:nv}),l=new yb,c={},h=e.maxTextureSize,u={[Qi]:je,[je]:Qi,[Sn]:Sn},f=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Sb,fragmentShader:bb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ep;let p=this.type;this.render=function(P,L,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ji),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=p!==yi&&this.type===yi,H=p===yi&&this.type!==yi;for(let Q=0,q=P.length;Q<q;Q++){const lt=P[Q],k=lt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const ut=k.getFrameExtents();if(s.multiply(ut),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,k.mapSize.y=r.y)),k.map===null||B===!0||H===!0){const ct=this.type!==yi?{minFilter:qn,magFilter:qn}:{};k.map!==null&&k.map.dispose(),k.map=new Rs(s.x,s.y,ct),k.map.texture.name=lt.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const K=k.getViewportCount();for(let ct=0;ct<K;ct++){const ht=k.getViewport(ct);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),U.viewport(o),k.updateMatrices(lt,ct),i=k.getFrustum(),v(L,A,k.camera,lt,this.type)}k.isPointLightShadow!==!0&&this.type===yi&&b(k,A),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,E)};function b(P,L){const A=t.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Rs(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(L,null,A,f,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(L,null,A,d,_,null)}function M(P,L,A,S){let y=null;const E=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(E!==void 0)y=E;else if(y=A.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const U=y.uuid,B=L.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let Q=H[B];Q===void 0&&(Q=y.clone(),H[B]=Q,L.addEventListener("dispose",N)),y=Q}if(y.visible=L.visible,y.wireframe=L.wireframe,S===yi?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=A}return y}function v(P,L,A,S,y){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===yi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);const B=t.update(P),H=P.material;if(Array.isArray(H)){const Q=B.groups;for(let q=0,lt=Q.length;q<lt;q++){const k=Q[q],ut=H[k.materialIndex];if(ut&&ut.visible){const K=M(P,ut,S,y);P.onBeforeShadow(n,P,L,A,B,K,k),n.renderBufferDirect(A,null,B,K,P,k),P.onAfterShadow(n,P,L,A,B,K,k)}}}else if(H.visible){const Q=M(P,H,S,y);P.onBeforeShadow(n,P,L,A,B,Q,null),n.renderBufferDirect(A,null,B,Q,P,null),P.onAfterShadow(n,P,L,A,B,Q,null)}}const U=P.children;for(let B=0,H=U.length;B<H;B++)v(U[B],L,A,S,y)}function N(P){P.target.removeEventListener("dispose",N);for(const A in c){const S=c[A],y=P.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Eb={[xc]:Mc,[yc]:wc,[Sc]:Ec,[mr]:bc,[Mc]:xc,[wc]:yc,[Ec]:Sc,[bc]:mr};function Tb(n,t){function e(){let G=!1;const At=new ye;let at=null;const dt=new ye(0,0,0,0);return{setMask:function(V){at!==V&&!G&&(n.colorMask(V,V,V,V),at=V)},setLocked:function(V){G=V},setClear:function(V,J,xt,Nt,Ht){Ht===!0&&(V*=Nt,J*=Nt,xt*=Nt),At.set(V,J,xt,Nt),dt.equals(At)===!1&&(n.clearColor(V,J,xt,Nt),dt.copy(At))},reset:function(){G=!1,at=null,dt.set(-1,0,0,0)}}}function i(){let G=!1,At=!1,at=null,dt=null,V=null;return{setReversed:function(J){if(At!==J){const xt=t.get("EXT_clip_control");At?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT);const Nt=V;V=null,this.setClear(Nt)}At=J},getReversed:function(){return At},setTest:function(J){J?pt(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(J){at!==J&&!G&&(n.depthMask(J),at=J)},setFunc:function(J){if(At&&(J=Eb[J]),dt!==J){switch(J){case xc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Sc:n.depthFunc(n.EQUAL);break;case bc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=J}},setLocked:function(J){G=J},setClear:function(J){V!==J&&(At&&(J=1-J),n.clearDepth(J),V=J)},reset:function(){G=!1,at=null,dt=null,V=null,At=!1}}}function s(){let G=!1,At=null,at=null,dt=null,V=null,J=null,xt=null,Nt=null,Ht=null;return{setTest:function(Vt){G||(Vt?pt(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(Vt){At!==Vt&&!G&&(n.stencilMask(Vt),At=Vt)},setFunc:function(Vt,fe,qt){(at!==Vt||dt!==fe||V!==qt)&&(n.stencilFunc(Vt,fe,qt),at=Vt,dt=fe,V=qt)},setOp:function(Vt,fe,qt){(J!==Vt||xt!==fe||Nt!==qt)&&(n.stencilOp(Vt,fe,qt),J=Vt,xt=fe,Nt=qt)},setLocked:function(Vt){G=Vt},setClear:function(Vt){Ht!==Vt&&(n.clearStencil(Vt),Ht=Vt)},reset:function(){G=!1,At=null,at=null,dt=null,V=null,J=null,xt=null,Nt=null,Ht=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,v=null,N=null,P=null,L=new Jt(0,0,0),A=0,S=!1,y=null,E=null,U=null,B=null,H=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,lt=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(k)[1]),q=lt>=1):k.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),q=lt>=2);let ut=null,K={};const ct=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),It=new ye().fromArray(ct),tt=new ye().fromArray(ht);function ft(G,At,at,dt){const V=new Uint8Array(4),J=n.createTexture();n.bindTexture(G,J),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<at;xt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,V):n.texImage2D(At+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,V);return J}const bt={};bt[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(mr),z(!1),et(zu),pt(n.CULL_FACE),T(ji);function pt(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function wt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Pt(G,At){return u[G]!==At?(n.bindFramebuffer(G,At),u[G]=At,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=At),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=At),!0):!1}function Ut(G,At){let at=d,dt=!1;if(G){at=f.get(At),at===void 0&&(at=[],f.set(At,at));const V=G.textures;if(at.length!==V.length||at[0]!==n.COLOR_ATTACHMENT0){for(let J=0,xt=V.length;J<xt;J++)at[J]=n.COLOR_ATTACHMENT0+J;at.length=V.length,dt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,dt=!0);dt&&n.drawBuffers(at)}function I(G){return g!==G?(n.useProgram(G),g=G,!0):!1}const R={[_s]:n.FUNC_ADD,[R_]:n.FUNC_SUBTRACT,[P_]:n.FUNC_REVERSE_SUBTRACT};R[L_]=n.MIN,R[I_]=n.MAX;const F={[D_]:n.ZERO,[U_]:n.ONE,[N_]:n.SRC_COLOR,[_c]:n.SRC_ALPHA,[H_]:n.SRC_ALPHA_SATURATE,[B_]:n.DST_COLOR,[O_]:n.DST_ALPHA,[F_]:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,[k_]:n.ONE_MINUS_DST_COLOR,[z_]:n.ONE_MINUS_DST_ALPHA,[V_]:n.CONSTANT_COLOR,[G_]:n.ONE_MINUS_CONSTANT_COLOR,[W_]:n.CONSTANT_ALPHA,[X_]:n.ONE_MINUS_CONSTANT_ALPHA};function T(G,At,at,dt,V,J,xt,Nt,Ht,Vt){if(G===ji){_===!0&&(wt(n.BLEND),_=!1);return}if(_===!1&&(pt(n.BLEND),_=!0),G!==C_){if(G!==m||Vt!==S){if((p!==_s||v!==_s)&&(n.blendEquation(n.FUNC_ADD),p=_s,v=_s),Vt)switch(G){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gc:n.blendFunc(n.ONE,n.ONE);break;case Bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ku:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,M=null,N=null,P=null,L.set(0,0,0),A=0,m=G,S=Vt}return}V=V||At,J=J||at,xt=xt||dt,(At!==p||V!==v)&&(n.blendEquationSeparate(R[At],R[V]),p=At,v=V),(at!==b||dt!==M||J!==N||xt!==P)&&(n.blendFuncSeparate(F[at],F[dt],F[J],F[xt]),b=at,M=dt,N=J,P=xt),(Nt.equals(L)===!1||Ht!==A)&&(n.blendColor(Nt.r,Nt.g,Nt.b,Ht),L.copy(Nt),A=Ht),m=G,S=!1}function W(G,At){G.side===Sn?wt(n.CULL_FACE):pt(n.CULL_FACE);let at=G.side===je;At&&(at=!at),z(at),G.blending===cr&&G.transparent===!1?T(ji):T(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const dt=G.stencilWrite;a.setTest(dt),dt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),it(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function z(G){y!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),y=G)}function et(G){G!==T_?(pt(n.CULL_FACE),G!==E&&(G===zu?n.cullFace(n.BACK):G===A_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),E=G}function Z(G){G!==U&&(q&&n.lineWidth(G),U=G)}function it(G,At,at){G?(pt(n.POLYGON_OFFSET_FILL),(B!==At||H!==at)&&(n.polygonOffset(At,at),B=At,H=at)):wt(n.POLYGON_OFFSET_FILL)}function X(G){G?pt(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function w(G){G===void 0&&(G=n.TEXTURE0+Q-1),ut!==G&&(n.activeTexture(G),ut=G)}function x(G,At,at){at===void 0&&(ut===null?at=n.TEXTURE0+Q-1:at=ut);let dt=K[at];dt===void 0&&(dt={type:void 0,texture:void 0},K[at]=dt),(dt.type!==G||dt.texture!==At)&&(ut!==at&&(n.activeTexture(at),ut=at),n.bindTexture(G,At||bt[G]),dt.type=G,dt.texture=At)}function O(){const G=K[ut];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(G){It.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),It.copy(G))}function Et(G){tt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),tt.copy(G))}function te(G,At){let at=c.get(At);at===void 0&&(at=new WeakMap,c.set(At,at));let dt=at.get(G);dt===void 0&&(dt=n.getUniformBlockIndex(At,G.name),at.set(G,dt))}function Xt(G,At){const dt=c.get(At).get(G);l.get(At)!==dt&&(n.uniformBlockBinding(At,dt,G.__bindingPointIndex),l.set(At,dt))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ut=null,K={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,M=null,v=null,N=null,P=null,L=new Jt(0,0,0),A=0,S=!1,y=null,E=null,U=null,B=null,H=null,It.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:wt,bindFramebuffer:Pt,drawBuffers:Ut,useProgram:I,setBlending:T,setMaterial:W,setFlipSided:z,setCullFace:et,setLineWidth:Z,setPolygonOffset:it,setScissorTest:X,activeTexture:w,bindTexture:x,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:rt,texImage2D:Tt,texImage3D:kt,updateUBOMapping:te,uniformBlockBinding:Xt,texStorage2D:Gt,texStorage3D:gt,texSubImage2D:nt,texSubImage3D:vt,compressedTexSubImage2D:_t,compressedTexSubImage3D:yt,scissor:Dt,viewport:Et,reset:ue}}function Nf(n,t,e,i){const s=Ab(i);switch(e){case Lp:return n*t;case Dp:return n*t;case Up:return n*t*2;case Np:return n*t/s.components*s.byteLength;case Ah:return n*t/s.components*s.byteLength;case Fp:return n*t*2/s.components*s.byteLength;case Ch:return n*t*2/s.components*s.byteLength;case Ip:return n*t*3/s.components*s.byteLength;case Vn:return n*t*4/s.components*s.byteLength;case Rh:return n*t*4/s.components*s.byteLength;case _a:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xa:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Ic:return Math.max(n,16)*Math.max(t,8)/4;case Rc:case Lc:return Math.max(n,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ya:case Zc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Op:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Qc:case th:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ab(n){switch(n){case Ri:case Cp:return{byteLength:1,components:1};case go:case Rp:case Ro:return{byteLength:2,components:1};case Eh:case Th:return{byteLength:2,components:4};case Cs:case wh:case Ei:return{byteLength:4,components:1};case Pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Cb(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return d?new OffscreenCanvas(w,x):_o("canvas")}function _(w,x,O){let $=1;const rt=X(w);if((rt.width>O||rt.height>O)&&($=O/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const nt=Math.floor($*rt.width),vt=Math.floor($*rt.height);u===void 0&&(u=g(nt,vt));const _t=x?g(nt,vt):u;return _t.width=nt,_t.height=vt,_t.getContext("2d").drawImage(w,0,0,nt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+nt+"x"+vt+")."),_t}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,x,O,$,rt=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt=x;if(x===n.RED&&(O===n.FLOAT&&(nt=n.R32F),O===n.HALF_FLOAT&&(nt=n.R16F),O===n.UNSIGNED_BYTE&&(nt=n.R8)),x===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(nt=n.R8UI),O===n.UNSIGNED_SHORT&&(nt=n.R16UI),O===n.UNSIGNED_INT&&(nt=n.R32UI),O===n.BYTE&&(nt=n.R8I),O===n.SHORT&&(nt=n.R16I),O===n.INT&&(nt=n.R32I)),x===n.RG&&(O===n.FLOAT&&(nt=n.RG32F),O===n.HALF_FLOAT&&(nt=n.RG16F),O===n.UNSIGNED_BYTE&&(nt=n.RG8)),x===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(nt=n.RG8UI),O===n.UNSIGNED_SHORT&&(nt=n.RG16UI),O===n.UNSIGNED_INT&&(nt=n.RG32UI),O===n.BYTE&&(nt=n.RG8I),O===n.SHORT&&(nt=n.RG16I),O===n.INT&&(nt=n.RG32I)),x===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),O===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),O===n.UNSIGNED_INT&&(nt=n.RGB32UI),O===n.BYTE&&(nt=n.RGB8I),O===n.SHORT&&(nt=n.RGB16I),O===n.INT&&(nt=n.RGB32I)),x===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),O===n.UNSIGNED_INT&&(nt=n.RGBA32UI),O===n.BYTE&&(nt=n.RGBA8I),O===n.SHORT&&(nt=n.RGBA16I),O===n.INT&&(nt=n.RGBA32I)),x===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),x===n.RGBA){const vt=rt?el:ae.getTransfer($);O===n.FLOAT&&(nt=n.RGBA32F),O===n.HALF_FLOAT&&(nt=n.RGBA16F),O===n.UNSIGNED_BYTE&&(nt=vt===Me?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(w,x){let O;return w?x===null||x===Cs||x===vr?O=n.DEPTH24_STENCIL8:x===Ei?O=n.DEPTH32F_STENCIL8:x===go&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Cs||x===vr?O=n.DEPTH_COMPONENT24:x===Ei?O=n.DEPTH_COMPONENT32F:x===go&&(O=n.DEPTH_COMPONENT16),O}function N(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==qn&&w.minFilter!==ni?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function P(w){const x=w.target;x.removeEventListener("dispose",P),A(x),x.isVideoTexture&&h.delete(x)}function L(w){const x=w.target;x.removeEventListener("dispose",L),y(x)}function A(w){const x=i.get(w);if(x.__webglInit===void 0)return;const O=w.source,$=f.get(O);if($){const rt=$[x.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(w),Object.keys($).length===0&&f.delete(O)}i.remove(w)}function S(w){const x=i.get(w);n.deleteTexture(x.__webglTexture);const O=w.source,$=f.get(O);delete $[x.__cacheKey],o.memory.textures--}function y(w){const x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let rt=0;rt<x.__webglFramebuffer[$].length;rt++)n.deleteFramebuffer(x.__webglFramebuffer[$][rt]);else n.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)n.deleteFramebuffer(x.__webglFramebuffer[$]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=w.textures;for(let $=0,rt=O.length;$<rt;$++){const nt=i.get(O[$]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(O[$])}i.remove(w)}let E=0;function U(){E=0}function B(){const w=E;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),E+=1,w}function H(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Q(w,x){const O=i.get(w);if(w.isVideoTexture&&Z(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(O,w,x);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+x)}function q(w,x){const O=i.get(w);if(w.version>0&&O.__version!==w.version){tt(O,w,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+x)}function lt(w,x){const O=i.get(w);if(w.version>0&&O.__version!==w.version){tt(O,w,x);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+x)}function k(w,x){const O=i.get(w);if(w.version>0&&O.__version!==w.version){ft(O,w,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+x)}const ut={[As]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Cc]:n.MIRRORED_REPEAT},K={[qn]:n.NEAREST,[tv]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},ct={[sv]:n.NEVER,[hv]:n.ALWAYS,[rv]:n.LESS,[Bp]:n.LEQUAL,[ov]:n.EQUAL,[cv]:n.GEQUAL,[av]:n.GREATER,[lv]:n.NOTEQUAL};function ht(w,x){if(x.type===Ei&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ni||x.magFilter===Sl||x.magFilter===Oo||x.magFilter===ys||x.minFilter===ni||x.minFilter===Sl||x.minFilter===Oo||x.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ut[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ut[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ut[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,K[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,K[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ct[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qn||x.minFilter!==Oo&&x.minFilter!==ys||x.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function It(w,x){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",P));const $=x.source;let rt=f.get($);rt===void 0&&(rt={},f.set($,rt));const nt=H(x);if(nt!==w.__cacheKey){rt[nt]===void 0&&(rt[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),rt[nt].usedTimes++;const vt=rt[w.__cacheKey];vt!==void 0&&(rt[w.__cacheKey].usedTimes--,vt.usedTimes===0&&S(x)),w.__cacheKey=nt,w.__webglTexture=rt[nt].texture}return O}function tt(w,x,O){let $=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=n.TEXTURE_3D);const rt=It(w,x),nt=x.source;e.bindTexture($,w.__webglTexture,n.TEXTURE0+O);const vt=i.get(nt);if(nt.version!==vt.__version||rt===!0){e.activeTexture(n.TEXTURE0+O);const _t=ae.getPrimaries(ae.workingColorSpace),yt=x.colorSpace===Wi?null:ae.getPrimaries(x.colorSpace),Gt=x.colorSpace===Wi||_t===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let gt=_(x.image,!1,s.maxTextureSize);gt=it(x,gt);const Tt=r.convert(x.format,x.colorSpace),kt=r.convert(x.type);let Dt=M(x.internalFormat,Tt,kt,x.colorSpace,x.isVideoTexture);ht($,x);let Et;const te=x.mipmaps,Xt=x.isVideoTexture!==!0,ue=vt.__version===void 0||rt===!0,G=nt.dataReady,At=N(x,gt);if(x.isDepthTexture)Dt=v(x.format===xr,x.type),ue&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Dt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,gt.width,gt.height,0,Tt,kt,null));else if(x.isDataTexture)if(te.length>0){Xt&&ue&&e.texStorage2D(n.TEXTURE_2D,At,Dt,te[0].width,te[0].height);for(let at=0,dt=te.length;at<dt;at++)Et=te[at],Xt?G&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Et.width,Et.height,Tt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,at,Dt,Et.width,Et.height,0,Tt,kt,Et.data);x.generateMipmaps=!1}else Xt?(ue&&e.texStorage2D(n.TEXTURE_2D,At,Dt,gt.width,gt.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt.width,gt.height,Tt,kt,gt.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,gt.width,gt.height,0,Tt,kt,gt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Xt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Dt,te[0].width,te[0].height,gt.depth);for(let at=0,dt=te.length;at<dt;at++)if(Et=te[at],x.format!==Vn)if(Tt!==null)if(Xt){if(G)if(x.layerUpdates.size>0){const V=Nf(Et.width,Et.height,x.format,x.type);for(const J of x.layerUpdates){const xt=Et.data.subarray(J*V/Et.data.BYTES_PER_ELEMENT,(J+1)*V/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,J,Et.width,Et.height,1,Tt,xt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Et.width,Et.height,gt.depth,Tt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Dt,Et.width,Et.height,gt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Et.width,Et.height,gt.depth,Tt,kt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Dt,Et.width,Et.height,gt.depth,0,Tt,kt,Et.data)}else{Xt&&ue&&e.texStorage2D(n.TEXTURE_2D,At,Dt,te[0].width,te[0].height);for(let at=0,dt=te.length;at<dt;at++)Et=te[at],x.format!==Vn?Tt!==null?Xt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Et.width,Et.height,Tt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Dt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?G&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Et.width,Et.height,Tt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,at,Dt,Et.width,Et.height,0,Tt,kt,Et.data)}else if(x.isDataArrayTexture)if(Xt){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Dt,gt.width,gt.height,gt.depth),G)if(x.layerUpdates.size>0){const at=Nf(gt.width,gt.height,x.format,x.type);for(const dt of x.layerUpdates){const V=gt.data.subarray(dt*at/gt.data.BYTES_PER_ELEMENT,(dt+1)*at/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,gt.width,gt.height,1,Tt,kt,V)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Tt,kt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,gt.width,gt.height,gt.depth,0,Tt,kt,gt.data);else if(x.isData3DTexture)Xt?(ue&&e.texStorage3D(n.TEXTURE_3D,At,Dt,gt.width,gt.height,gt.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Tt,kt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,gt.width,gt.height,gt.depth,0,Tt,kt,gt.data);else if(x.isFramebufferTexture){if(ue)if(Xt)e.texStorage2D(n.TEXTURE_2D,At,Dt,gt.width,gt.height);else{let at=gt.width,dt=gt.height;for(let V=0;V<At;V++)e.texImage2D(n.TEXTURE_2D,V,Dt,at,dt,0,Tt,kt,null),at>>=1,dt>>=1}}else if(te.length>0){if(Xt&&ue){const at=X(te[0]);e.texStorage2D(n.TEXTURE_2D,At,Dt,at.width,at.height)}for(let at=0,dt=te.length;at<dt;at++)Et=te[at],Xt?G&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Tt,kt,Et):e.texImage2D(n.TEXTURE_2D,at,Dt,Tt,kt,Et);x.generateMipmaps=!1}else if(Xt){if(ue){const at=X(gt);e.texStorage2D(n.TEXTURE_2D,At,Dt,at.width,at.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,kt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Dt,Tt,kt,gt);m(x)&&p($),vt.__version=nt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ft(w,x,O){if(x.image.length!==6)return;const $=It(w,x),rt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);const nt=i.get(rt);if(rt.version!==nt.__version||$===!0){e.activeTexture(n.TEXTURE0+O);const vt=ae.getPrimaries(ae.workingColorSpace),_t=x.colorSpace===Wi?null:ae.getPrimaries(x.colorSpace),yt=x.colorSpace===Wi||vt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Gt=x.isCompressedTexture||x.image[0].isCompressedTexture,gt=x.image[0]&&x.image[0].isDataTexture,Tt=[];for(let dt=0;dt<6;dt++)!Gt&&!gt?Tt[dt]=_(x.image[dt],!0,s.maxCubemapSize):Tt[dt]=gt?x.image[dt].image:x.image[dt],Tt[dt]=it(x,Tt[dt]);const kt=Tt[0],Dt=r.convert(x.format,x.colorSpace),Et=r.convert(x.type),te=M(x.internalFormat,Dt,Et,x.colorSpace),Xt=x.isVideoTexture!==!0,ue=nt.__version===void 0||$===!0,G=rt.dataReady;let At=N(x,kt);ht(n.TEXTURE_CUBE_MAP,x);let at;if(Gt){Xt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,te,kt.width,kt.height);for(let dt=0;dt<6;dt++){at=Tt[dt].mipmaps;for(let V=0;V<at.length;V++){const J=at[V];x.format!==Vn?Dt!==null?Xt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V,0,0,J.width,J.height,Dt,J.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V,te,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V,0,0,J.width,J.height,Dt,Et,J.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V,te,J.width,J.height,0,Dt,Et,J.data)}}}else{if(at=x.mipmaps,Xt&&ue){at.length>0&&At++;const dt=X(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,te,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(gt){Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Tt[dt].width,Tt[dt].height,Dt,Et,Tt[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,te,Tt[dt].width,Tt[dt].height,0,Dt,Et,Tt[dt].data);for(let V=0;V<at.length;V++){const xt=at[V].image[dt].image;Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V+1,0,0,xt.width,xt.height,Dt,Et,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V+1,te,xt.width,xt.height,0,Dt,Et,xt.data)}}else{Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Dt,Et,Tt[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,te,Dt,Et,Tt[dt]);for(let V=0;V<at.length;V++){const J=at[V];Xt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V+1,0,0,Dt,Et,J.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,V+1,te,Dt,Et,J.image[dt])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),nt.__version=rt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function bt(w,x,O,$,rt,nt){const vt=r.convert(O.format,O.colorSpace),_t=r.convert(O.type),yt=M(O.internalFormat,vt,_t,O.colorSpace),Gt=i.get(x),gt=i.get(O);if(gt.__renderTarget=x,!Gt.__hasExternalTextures){const Tt=Math.max(1,x.width>>nt),kt=Math.max(1,x.height>>nt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,nt,yt,Tt,kt,x.depth,0,vt,_t,null):e.texImage2D(rt,nt,yt,Tt,kt,0,vt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),et(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,rt,gt.__webglTexture,0,z(x)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,rt,gt.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(w,x,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){const $=x.depthTexture,rt=$&&$.isDepthTexture?$.type:null,nt=v(x.stencilBuffer,rt),vt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=z(x);et(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,nt,x.width,x.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,nt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,nt,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,w)}else{const $=x.textures;for(let rt=0;rt<$.length;rt++){const nt=$[rt],vt=r.convert(nt.format,nt.colorSpace),_t=r.convert(nt.type),yt=M(nt.internalFormat,vt,_t,nt.colorSpace),Gt=z(x);O&&et(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,yt,x.width,x.height):et(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt,yt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,yt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);const rt=$.__webglTexture,nt=z(x);if(x.depthTexture.format===hr)et(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(x.depthTexture.format===xr)et(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Pt(w){const x=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const $=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const rt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),x.__depthDisposeCallback=rt}x.__boundDepthTexture=$}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");wt(x.__webglFramebuffer,w)}else if(O){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=n.createRenderbuffer(),pt(x.__webglDepthbuffer[$],w,!1);else{const rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),pt(x.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(w,x,O){const $=i.get(w);x!==void 0&&bt($.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Pt(w)}function I(w){const x=w.texture,O=i.get(w),$=i.get(x);w.addEventListener("dispose",L);const rt=w.textures,nt=w.isWebGLCubeRenderTarget===!0,vt=rt.length>1;if(vt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=x.version,o.memory.textures++),nt){O.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[_t]=[];for(let yt=0;yt<x.mipmaps.length;yt++)O.__webglFramebuffer[_t][yt]=n.createFramebuffer()}else O.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let _t=0;_t<x.mipmaps.length;_t++)O.__webglFramebuffer[_t]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(vt)for(let _t=0,yt=rt.length;_t<yt;_t++){const Gt=i.get(rt[_t]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&et(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let _t=0;_t<rt.length;_t++){const yt=rt[_t];O.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[_t]);const Gt=r.convert(yt.format,yt.colorSpace),gt=r.convert(yt.type),Tt=M(yt.internalFormat,Gt,gt,yt.colorSpace,w.isXRRenderTarget===!0),kt=z(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Tt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,O.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ht(n.TEXTURE_CUBE_MAP,x);for(let _t=0;_t<6;_t++)if(x.mipmaps&&x.mipmaps.length>0)for(let yt=0;yt<x.mipmaps.length;yt++)bt(O.__webglFramebuffer[_t][yt],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else bt(O.__webglFramebuffer[_t],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let _t=0,yt=rt.length;_t<yt;_t++){const Gt=rt[_t],gt=i.get(Gt);e.bindTexture(n.TEXTURE_2D,gt.__webglTexture),ht(n.TEXTURE_2D,Gt),bt(O.__webglFramebuffer,w,Gt,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),m(Gt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_t=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,$.__webglTexture),ht(_t,x),x.mipmaps&&x.mipmaps.length>0)for(let yt=0;yt<x.mipmaps.length;yt++)bt(O.__webglFramebuffer[yt],w,x,n.COLOR_ATTACHMENT0,_t,yt);else bt(O.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,_t,0);m(x)&&p(_t),e.unbindTexture()}w.depthBuffer&&Pt(w)}function R(w){const x=w.textures;for(let O=0,$=x.length;O<$;O++){const rt=x[O];if(m(rt)){const nt=b(w),vt=i.get(rt).__webglTexture;e.bindTexture(nt,vt),p(nt),e.unbindTexture()}}}const F=[],T=[];function W(w){if(w.samples>0){if(et(w)===!1){const x=w.textures,O=w.width,$=w.height;let rt=n.COLOR_BUFFER_BIT;const nt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(w),_t=x.length>1;if(_t)for(let yt=0;yt<x.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let yt=0;yt<x.length;yt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);const Gt=i.get(x[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,O,$,0,0,O,$,rt,n.NEAREST),l===!0&&(F.length=0,T.length=0,F.push(n.COLOR_ATTACHMENT0+yt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(F.push(nt),T.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let yt=0;yt<x.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);const Gt=i.get(x[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function z(w){return Math.min(s.maxSamples,w.samples)}function et(w){const x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Z(w){const x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function it(w,x){const O=w.colorSpace,$=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==br&&O!==Wi&&(ae.getTransfer(O)===Me?($!==Vn||rt!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function X(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=lt,this.setTextureCube=k,this.rebindTextures=Ut,this.setupRenderTarget=I,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=et}function Rb(n,t){function e(i,s=Wi){let r;const o=ae.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===Eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cp)return n.BYTE;if(i===Rp)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===wh)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Ro)return n.HALF_FLOAT;if(i===Lp)return n.ALPHA;if(i===Ip)return n.RGB;if(i===Vn)return n.RGBA;if(i===Dp)return n.LUMINANCE;if(i===Up)return n.LUMINANCE_ALPHA;if(i===hr)return n.DEPTH_COMPONENT;if(i===xr)return n.DEPTH_STENCIL;if(i===Np)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===Fp)return n.RG;if(i===Ch)return n.RG_INTEGER;if(i===Rh)return n.RGBA_INTEGER;if(i===_a||i===va||i===xa||i===Ma)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Pc||i===Lc||i===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dc||i===Uc||i===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dc||i===Uc)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fc||i===Oc||i===zc||i===Bc||i===kc||i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===jc||i===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$c)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ya||i===Zc||i===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ya)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Op||i===Jc||i===Qc||i===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Pb extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Le extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lb={type:"move"};class $l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Db=`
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

}`;class Ub{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ts({vertexShader:Ib,fragmentShader:Db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new He(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nb extends wr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=new Ub,m=e.getContextAttributes();let p=null,b=null;const M=[],v=[],N=new Mt;let P=null;const L=new hn;L.viewport=new ye;const A=new hn;A.viewport=new ye;const S=[L,A],y=new Pb;let E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ft=M[tt];return ft===void 0&&(ft=new $l,M[tt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(tt){let ft=M[tt];return ft===void 0&&(ft=new $l,M[tt]=ft),ft.getGripSpace()},this.getHand=function(tt){let ft=M[tt];return ft===void 0&&(ft=new $l,M[tt]=ft),ft.getHandSpace()};function B(tt){const ft=v.indexOf(tt.inputSource);if(ft===-1)return;const bt=M[ft];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,c||o),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let tt=0;tt<M.length;tt++){const ft=v[tt];ft!==null&&(v[tt]=null,M[tt].disconnect(ft))}E=null,U=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Rs(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ft=null,bt=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?xr:hr,bt=m.stencil?vr:Cs);const wt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Rs(f.textureWidth,f.textureHeight,{format:Vn,type:Ri,depthTexture:new Kp(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(tt){for(let ft=0;ft<tt.removed.length;ft++){const bt=tt.removed[ft],pt=v.indexOf(bt);pt>=0&&(v[pt]=null,M[pt].disconnect(bt))}for(let ft=0;ft<tt.added.length;ft++){const bt=tt.added[ft];let pt=v.indexOf(bt);if(pt===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=v.length){v.push(bt),pt=Pt;break}else if(v[Pt]===null){v[Pt]=bt,pt=Pt;break}if(pt===-1)break}const wt=M[pt];wt&&wt.connect(bt)}}const q=new D,lt=new D;function k(tt,ft,bt){q.setFromMatrixPosition(ft.matrixWorld),lt.setFromMatrixPosition(bt.matrixWorld);const pt=q.distanceTo(lt),wt=ft.projectionMatrix.elements,Pt=bt.projectionMatrix.elements,Ut=wt[14]/(wt[10]-1),I=wt[14]/(wt[10]+1),R=(wt[9]+1)/wt[5],F=(wt[9]-1)/wt[5],T=(wt[8]-1)/wt[0],W=(Pt[8]+1)/Pt[0],z=Ut*T,et=Ut*W,Z=pt/(-T+W),it=Z*-T;if(ft.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(it),tt.translateZ(Z),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),wt[10]===-1)tt.projectionMatrix.copy(ft.projectionMatrix),tt.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const X=Ut+Z,w=I+Z,x=z-it,O=et+(pt-it),$=R*I/w*X,rt=F*I/w*X;tt.projectionMatrix.makePerspective(x,O,$,rt,X,w),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ut(tt,ft){ft===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ft.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ft=tt.near,bt=tt.far;_.texture!==null&&(_.depthNear>0&&(ft=_.depthNear),_.depthFar>0&&(bt=_.depthFar)),y.near=A.near=L.near=ft,y.far=A.far=L.far=bt,(E!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,U=y.far),L.layers.mask=tt.layers.mask|2,A.layers.mask=tt.layers.mask|4,y.layers.mask=L.layers.mask|A.layers.mask;const pt=tt.parent,wt=y.cameras;ut(y,pt);for(let Pt=0;Pt<wt.length;Pt++)ut(wt[Pt],pt);wt.length===2?k(y,L,A):y.projectionMatrix.copy(L.projectionMatrix),K(tt,y,pt)};function K(tt,ft,bt){bt===null?tt.matrix.copy(ft.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ft.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ft.projectionMatrix),tt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Mr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ct=null;function ht(tt,ft){if(h=ft.getViewerPose(c||o),g=ft,h!==null){const bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let pt=!1;bt.length!==y.cameras.length&&(y.cameras.length=0,pt=!0);for(let Pt=0;Pt<bt.length;Pt++){const Ut=bt[Pt];let I=null;if(d!==null)I=d.getViewport(Ut);else{const F=u.getViewSubImage(f,Ut);I=F.viewport,Pt===0&&(t.setRenderTargetTextures(b,F.colorTexture,f.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(b))}let R=S[Pt];R===void 0&&(R=new hn,R.layers.enable(Pt),R.viewport=new ye,S[Pt]=R),R.matrix.fromArray(Ut.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Ut.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(I.x,I.y,I.width,I.height),Pt===0&&(y.matrix.copy(R.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),pt===!0&&y.cameras.push(R)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Pt=u.getDepthInformation(bt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let bt=0;bt<M.length;bt++){const pt=v[bt],wt=M[bt];pt!==null&&wt!==void 0&&wt.update(pt,ft,c||o)}ct&&ct(tt,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),g=null}const It=new $p;It.setAnimationLoop(ht),this.setAnimationLoop=function(tt){ct=tt},this.dispose=function(){}}}const fs=new En,Fb=new Se;function Ob(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,qp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,fs.copy(v),fs.x*=-1,fs.y*=-1,fs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(fs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zb(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const v=M.program;i.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));const N=M.program;i.updateUBOMapping(b,N);const P=t.render.frame;r[b.id]!==P&&(f(b),r[b.id]=P)}function h(b){const M=u();b.__bindingPointIndex=M;const v=n.createBuffer(),N=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,N,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=s[b.id],v=b.uniforms,N=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let P=0,L=v.length;P<L;P++){const A=Array.isArray(v[P])?v[P]:[v[P]];for(let S=0,y=A.length;S<y;S++){const E=A[S];if(d(E,P,S,N)===!0){const U=E.__offset,B=Array.isArray(E.value)?E.value:[E.value];let H=0;for(let Q=0;Q<B.length;Q++){const q=B[Q],lt=_(q);typeof q=="number"||typeof q=="boolean"?(E.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,U+H,E.__data)):q.isMatrix3?(E.__data[0]=q.elements[0],E.__data[1]=q.elements[1],E.__data[2]=q.elements[2],E.__data[3]=0,E.__data[4]=q.elements[3],E.__data[5]=q.elements[4],E.__data[6]=q.elements[5],E.__data[7]=0,E.__data[8]=q.elements[6],E.__data[9]=q.elements[7],E.__data[10]=q.elements[8],E.__data[11]=0):(q.toArray(E.__data,H),H+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,v,N){const P=b.value,L=M+"_"+v;if(N[L]===void 0)return typeof P=="number"||typeof P=="boolean"?N[L]=P:N[L]=P.clone(),!0;{const A=N[L];if(typeof P=="number"||typeof P=="boolean"){if(A!==P)return N[L]=P,!0}else if(A.equals(P)===!1)return A.copy(P),!0}return!1}function g(b){const M=b.uniforms;let v=0;const N=16;for(let L=0,A=M.length;L<A;L++){const S=Array.isArray(M[L])?M[L]:[M[L]];for(let y=0,E=S.length;y<E;y++){const U=S[y],B=Array.isArray(U.value)?U.value:[U.value];for(let H=0,Q=B.length;H<Q;H++){const q=B[H],lt=_(q),k=v%N,ut=k%lt.boundary,K=k+ut;v+=ut,K!==0&&N-K<lt.storage&&(v+=N-K),U.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=lt.storage}}}const P=v%N;return P>0&&(v+=N-P),b.__size=v,b.__cache={},this}function _(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class nm{constructor(t={}){const{canvas:e=Av(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=$i,this.toneMappingExposure=1;const v=this;let N=!1,P=0,L=0,A=null,S=-1,y=null;const E=new ye,U=new ye;let B=null;const H=new Jt(0);let Q=0,q=e.width,lt=e.height,k=1,ut=null,K=null;const ct=new ye(0,0,q,lt),ht=new ye(0,0,q,lt);let It=!1;const tt=new Dh;let ft=!1,bt=!1;const pt=new Se,wt=new Se,Pt=new D,Ut=new ye,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let R=!1;function F(){return A===null?k:1}let T=i;function W(C,Y){return e.getContext(C,Y)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yh}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",J,!1),T===null){const Y="webgl2";if(T=W(Y,C),T===null)throw W(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let z,et,Z,it,X,w,x,O,$,rt,nt,vt,_t,yt,Gt,gt,Tt,kt,Dt,Et,te,Xt,ue,G;function At(){z=new Wy(T),z.init(),Xt=new Rb(T,z),et=new zy(T,z,t,Xt),Z=new Tb(T,z),et.reverseDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),it=new Yy(T),X=new ub,w=new Cb(T,z,Z,X,et,Xt,it),x=new ky(v),O=new Gy(v),$=new tx(T),ue=new Fy(T,$),rt=new Xy(T,$,it,ue),nt=new $y(T,rt,$,it),Dt=new jy(T,et,w),gt=new By(X),vt=new hb(v,x,O,z,et,ue,gt),_t=new Ob(v,X),yt=new db,Gt=new xb(z),kt=new Ny(v,x,O,Z,nt,d,l),Tt=new wb(v,nt,et),G=new zb(T,it,et,Z),Et=new Oy(T,z,it),te=new qy(T,z,it),it.programs=vt.programs,v.capabilities=et,v.extensions=z,v.properties=X,v.renderLists=yt,v.shadowMap=Tt,v.state=Z,v.info=it}At();const at=new Nb(v,T);this.xr=at,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const C=z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(q,lt,!1))},this.getSize=function(C){return C.set(q,lt)},this.setSize=function(C,Y,st=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,lt=Y,e.width=Math.floor(C*k),e.height=Math.floor(Y*k),st===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(q*k,lt*k).floor()},this.setDrawingBufferSize=function(C,Y,st){q=C,lt=Y,k=st,e.width=Math.floor(C*st),e.height=Math.floor(Y*st),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(ct)},this.setViewport=function(C,Y,st,ot){C.isVector4?ct.set(C.x,C.y,C.z,C.w):ct.set(C,Y,st,ot),Z.viewport(E.copy(ct).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(ht)},this.setScissor=function(C,Y,st,ot){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,Y,st,ot),Z.scissor(U.copy(ht).multiplyScalar(k).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(C){Z.setScissorTest(It=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(C=!0,Y=!0,st=!0){let ot=0;if(C){let j=!1;if(A!==null){const St=A.texture.format;j=St===Rh||St===Ch||St===Ah}if(j){const St=A.texture.type,Lt=St===Ri||St===Cs||St===go||St===vr||St===Eh||St===Th,Ft=kt.getClearColor(),Ot=kt.getClearAlpha(),Yt=Ft.r,$t=Ft.g,zt=Ft.b;Lt?(g[0]=Yt,g[1]=$t,g[2]=zt,g[3]=Ot,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Yt,_[1]=$t,_[2]=zt,_[3]=Ot,T.clearBufferiv(T.COLOR,0,_))}else ot|=T.COLOR_BUFFER_BIT}Y&&(ot|=T.DEPTH_BUFFER_BIT),st&&(ot|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",J,!1),yt.dispose(),Gt.dispose(),X.dispose(),x.dispose(),O.dispose(),nt.dispose(),ue.dispose(),G.dispose(),vt.dispose(),at.dispose(),at.removeEventListener("sessionstart",ve),at.removeEventListener("sessionend",Ce),Nn.stop()};function dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const C=it.autoReset,Y=Tt.enabled,st=Tt.autoUpdate,ot=Tt.needsUpdate,j=Tt.type;At(),it.autoReset=C,Tt.enabled=Y,Tt.autoUpdate=st,Tt.needsUpdate=ot,Tt.type=j}function J(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xt(C){const Y=C.target;Y.removeEventListener("dispose",xt),Nt(Y)}function Nt(C){Ht(C),X.remove(C)}function Ht(C){const Y=X.get(C).programs;Y!==void 0&&(Y.forEach(function(st){vt.releaseProgram(st)}),C.isShaderMaterial&&vt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,st,ot,j,St){Y===null&&(Y=I);const Lt=j.isMesh&&j.matrixWorld.determinant()<0,Ft=bm(C,Y,st,ot,j);Z.setMaterial(ot,Lt);let Ot=st.index,Yt=1;if(ot.wireframe===!0){if(Ot=rt.getWireframeAttribute(st),Ot===void 0)return;Yt=2}const $t=st.drawRange,zt=st.attributes.position;let le=$t.start*Yt,Ee=($t.start+$t.count)*Yt;St!==null&&(le=Math.max(le,St.start*Yt),Ee=Math.min(Ee,(St.start+St.count)*Yt)),Ot!==null?(le=Math.max(le,0),Ee=Math.min(Ee,Ot.count)):zt!=null&&(le=Math.max(le,0),Ee=Math.min(Ee,zt.count));const Re=Ee-le;if(Re<0||Re===1/0)return;ue.setup(j,ot,Ft,st,Ot);let pn,me=Et;if(Ot!==null&&(pn=$.get(Ot),me=te,me.setIndex(pn)),j.isMesh)ot.wireframe===!0?(Z.setLineWidth(ot.wireframeLinewidth*F()),me.setMode(T.LINES)):me.setMode(T.TRIANGLES);else if(j.isLine){let Bt=ot.linewidth;Bt===void 0&&(Bt=1),Z.setLineWidth(Bt*F()),j.isLineSegments?me.setMode(T.LINES):j.isLineLoop?me.setMode(T.LINE_LOOP):me.setMode(T.LINE_STRIP)}else j.isPoints?me.setMode(T.POINTS):j.isSprite&&me.setMode(T.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)me.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))me.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Bt=j._multiDrawStarts,fi=j._multiDrawCounts,ge=j._multiDrawCount,Fn=Ot?$.get(Ot).bytesPerElement:1,Fs=X.get(ot).currentProgram.getUniforms();for(let _n=0;_n<ge;_n++)Fs.setValue(T,"_gl_DrawID",_n),me.render(Bt[_n]/Fn,fi[_n])}else if(j.isInstancedMesh)me.renderInstances(le,Re,j.count);else if(st.isInstancedBufferGeometry){const Bt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,fi=Math.min(st.instanceCount,Bt);me.renderInstances(le,Re,fi)}else me.render(le,Re)};function Vt(C,Y,st){C.transparent===!0&&C.side===Sn&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,Io(C,Y,st),C.side=Qi,C.needsUpdate=!0,Io(C,Y,st),C.side=Sn):Io(C,Y,st)}this.compile=function(C,Y,st=null){st===null&&(st=C),p=Gt.get(st),p.init(Y),M.push(p),st.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),C!==st&&C.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const ot=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const St=j.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){const Ft=St[Lt];Vt(Ft,st,j),ot.add(Ft)}else Vt(St,st,j),ot.add(St)}),M.pop(),p=null,ot},this.compileAsync=function(C,Y,st=null){const ot=this.compile(C,Y,st);return new Promise(j=>{function St(){if(ot.forEach(function(Lt){X.get(Lt).currentProgram.isReady()&&ot.delete(Lt)}),ot.size===0){j(C);return}setTimeout(St,10)}z.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let fe=null;function qt(C){fe&&fe(C)}function ve(){Nn.stop()}function Ce(){Nn.start()}const Nn=new $p;Nn.setAnimationLoop(qt),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(C){fe=C,at.setAnimationLoop(C),C===null?Nn.stop():Nn.start()},at.addEventListener("sessionstart",ve),at.addEventListener("sessionend",Ce),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(Y),Y=at.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,Y,A),p=Gt.get(C,M.length),p.init(Y),M.push(p),wt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),tt.setFromProjectionMatrix(wt),bt=this.localClippingEnabled,ft=gt.init(this.clippingPlanes,bt),m=yt.get(C,b.length),m.init(),b.push(m),at.enabled===!0&&at.isPresenting===!0){const St=v.xr.getDepthSensingMesh();St!==null&&ui(St,Y,-1/0,v.sortObjects)}ui(C,Y,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ut,K),R=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,R&&kt.addToRenderList(m,C),this.info.render.frame++,ft===!0&&gt.beginShadows();const st=p.state.shadowsArray;Tt.render(st,C,Y),ft===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=m.opaque,j=m.transmissive;if(p.setupLights(),Y.isArrayCamera){const St=Y.cameras;if(j.length>0)for(let Lt=0,Ft=St.length;Lt<Ft;Lt++){const Ot=St[Lt];jh(ot,j,C,Ot)}R&&kt.render(C);for(let Lt=0,Ft=St.length;Lt<Ft;Lt++){const Ot=St[Lt];Ns(m,C,Ot,Ot.viewport)}}else j.length>0&&jh(ot,j,C,Y),R&&kt.render(C),Ns(m,C,Y);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,Y),ue.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],ft===!0&&gt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ui(C,Y,st,ot){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)st=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||tt.intersectsSprite(C)){ot&&Ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);const Lt=nt.update(C),Ft=C.material;Ft.visible&&m.push(C,Lt,Ft,st,Ut.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||tt.intersectsObject(C))){const Lt=nt.update(C),Ft=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ut.copy(C.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ut.copy(Lt.boundingSphere.center)),Ut.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(Ft)){const Ot=Lt.groups;for(let Yt=0,$t=Ot.length;Yt<$t;Yt++){const zt=Ot[Yt],le=Ft[zt.materialIndex];le&&le.visible&&m.push(C,Lt,le,st,Ut.z,zt)}}else Ft.visible&&m.push(C,Lt,Ft,st,Ut.z,null)}}const St=C.children;for(let Lt=0,Ft=St.length;Lt<Ft;Lt++)ui(St[Lt],Y,st,ot)}function Ns(C,Y,st,ot){const j=C.opaque,St=C.transmissive,Lt=C.transparent;p.setupLightsView(st),ft===!0&&gt.setGlobalState(v.clippingPlanes,st),ot&&Z.viewport(E.copy(ot)),j.length>0&&Lo(j,Y,st),St.length>0&&Lo(St,Y,st),Lt.length>0&&Lo(Lt,Y,st),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function jh(C,Y,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new Rs(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?Ro:Ri,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const St=p.state.transmissionRenderTarget[ot.id],Lt=ot.viewport||E;St.setSize(Lt.z,Lt.w);const Ft=v.getRenderTarget();v.setRenderTarget(St),v.getClearColor(H),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),R&&kt.render(st);const Ot=v.toneMapping;v.toneMapping=$i;const Yt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),ft===!0&&gt.setGlobalState(v.clippingPlanes,ot),Lo(C,st,ot),w.updateMultisampleRenderTarget(St),w.updateRenderTargetMipmap(St),z.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let zt=0,le=Y.length;zt<le;zt++){const Ee=Y[zt],Re=Ee.object,pn=Ee.geometry,me=Ee.material,Bt=Ee.group;if(me.side===Sn&&Re.layers.test(ot.layers)){const fi=me.side;me.side=je,me.needsUpdate=!0,$h(Re,st,ot,pn,me,Bt),me.side=fi,me.needsUpdate=!0,$t=!0}}$t===!0&&(w.updateMultisampleRenderTarget(St),w.updateRenderTargetMipmap(St))}v.setRenderTarget(Ft),v.setClearColor(H,Q),Yt!==void 0&&(ot.viewport=Yt),v.toneMapping=Ot}function Lo(C,Y,st){const ot=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,St=C.length;j<St;j++){const Lt=C[j],Ft=Lt.object,Ot=Lt.geometry,Yt=ot===null?Lt.material:ot,$t=Lt.group;Ft.layers.test(st.layers)&&$h(Ft,Y,st,Ot,Yt,$t)}}function $h(C,Y,st,ot,j,St){C.onBeforeRender(v,Y,st,ot,j,St),C.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(v,Y,st,ot,C,St),j.transparent===!0&&j.side===Sn&&j.forceSinglePass===!1?(j.side=je,j.needsUpdate=!0,v.renderBufferDirect(st,Y,ot,j,C,St),j.side=Qi,j.needsUpdate=!0,v.renderBufferDirect(st,Y,ot,j,C,St),j.side=Sn):v.renderBufferDirect(st,Y,ot,j,C,St),C.onAfterRender(v,Y,st,ot,j,St)}function Io(C,Y,st){Y.isScene!==!0&&(Y=I);const ot=X.get(C),j=p.state.lights,St=p.state.shadowsArray,Lt=j.state.version,Ft=vt.getParameters(C,j.state,St,Y,st),Ot=vt.getProgramCacheKey(Ft);let Yt=ot.programs;ot.environment=C.isMeshStandardMaterial?Y.environment:null,ot.fog=Y.fog,ot.envMap=(C.isMeshStandardMaterial?O:x).get(C.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",xt),Yt=new Map,ot.programs=Yt);let $t=Yt.get(Ot);if($t!==void 0){if(ot.currentProgram===$t&&ot.lightsStateVersion===Lt)return Kh(C,Ft),$t}else Ft.uniforms=vt.getUniforms(C),C.onBeforeCompile(Ft,v),$t=vt.acquireProgram(Ft,Ot),Yt.set(Ot,$t),ot.uniforms=Ft.uniforms;const zt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=gt.uniform),Kh(C,Ft),ot.needsLights=Em(C),ot.lightsStateVersion=Lt,ot.needsLights&&(zt.ambientLightColor.value=j.state.ambient,zt.lightProbe.value=j.state.probe,zt.directionalLights.value=j.state.directional,zt.directionalLightShadows.value=j.state.directionalShadow,zt.spotLights.value=j.state.spot,zt.spotLightShadows.value=j.state.spotShadow,zt.rectAreaLights.value=j.state.rectArea,zt.ltc_1.value=j.state.rectAreaLTC1,zt.ltc_2.value=j.state.rectAreaLTC2,zt.pointLights.value=j.state.point,zt.pointLightShadows.value=j.state.pointShadow,zt.hemisphereLights.value=j.state.hemi,zt.directionalShadowMap.value=j.state.directionalShadowMap,zt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,zt.spotShadowMap.value=j.state.spotShadowMap,zt.spotLightMatrix.value=j.state.spotLightMatrix,zt.spotLightMap.value=j.state.spotLightMap,zt.pointShadowMap.value=j.state.pointShadowMap,zt.pointShadowMatrix.value=j.state.pointShadowMatrix),ot.currentProgram=$t,ot.uniformsList=null,$t}function Zh(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Sa.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Kh(C,Y){const st=X.get(C);st.outputColorSpace=Y.outputColorSpace,st.batching=Y.batching,st.batchingColor=Y.batchingColor,st.instancing=Y.instancing,st.instancingColor=Y.instancingColor,st.instancingMorph=Y.instancingMorph,st.skinning=Y.skinning,st.morphTargets=Y.morphTargets,st.morphNormals=Y.morphNormals,st.morphColors=Y.morphColors,st.morphTargetsCount=Y.morphTargetsCount,st.numClippingPlanes=Y.numClippingPlanes,st.numIntersection=Y.numClipIntersection,st.vertexAlphas=Y.vertexAlphas,st.vertexTangents=Y.vertexTangents,st.toneMapping=Y.toneMapping}function bm(C,Y,st,ot,j){Y.isScene!==!0&&(Y=I),w.resetTextureUnits();const St=Y.fog,Lt=ot.isMeshStandardMaterial?Y.environment:null,Ft=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:br,Ot=(ot.isMeshStandardMaterial?O:x).get(ot.envMap||Lt),Yt=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,$t=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),zt=!!st.morphAttributes.position,le=!!st.morphAttributes.normal,Ee=!!st.morphAttributes.color;let Re=$i;ot.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=v.toneMapping);const pn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,me=pn!==void 0?pn.length:0,Bt=X.get(ot),fi=p.state.lights;if(ft===!0&&(bt===!0||C!==y)){const Tn=C===y&&ot.id===S;gt.setState(ot,C,Tn)}let ge=!1;ot.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==fi.state.version||Bt.outputColorSpace!==Ft||j.isBatchedMesh&&Bt.batching===!1||!j.isBatchedMesh&&Bt.batching===!0||j.isBatchedMesh&&Bt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Bt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Bt.instancing===!1||!j.isInstancedMesh&&Bt.instancing===!0||j.isSkinnedMesh&&Bt.skinning===!1||!j.isSkinnedMesh&&Bt.skinning===!0||j.isInstancedMesh&&Bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Bt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Bt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Bt.instancingMorph===!1&&j.morphTexture!==null||Bt.envMap!==Ot||ot.fog===!0&&Bt.fog!==St||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==gt.numPlanes||Bt.numIntersection!==gt.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==$t||Bt.morphTargets!==zt||Bt.morphNormals!==le||Bt.morphColors!==Ee||Bt.toneMapping!==Re||Bt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Bt.__version=ot.version);let Fn=Bt.currentProgram;ge===!0&&(Fn=Io(ot,Y,j));let Fs=!1,_n=!1,Cr=!1;const Pe=Fn.getUniforms(),Yn=Bt.uniforms;if(Z.useProgram(Fn.program)&&(Fs=!0,_n=!0,Cr=!0),ot.id!==S&&(S=ot.id,_n=!0),Fs||y!==C){Z.buffers.depth.getReversed()?(pt.copy(C.projectionMatrix),Rv(pt),Pv(pt),Pe.setValue(T,"projectionMatrix",pt)):Pe.setValue(T,"projectionMatrix",C.projectionMatrix),Pe.setValue(T,"viewMatrix",C.matrixWorldInverse);const Li=Pe.map.cameraPosition;Li!==void 0&&Li.setValue(T,Pt.setFromMatrixPosition(C.matrixWorld)),et.logarithmicDepthBuffer&&Pe.setValue(T,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Pe.setValue(T,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,_n=!0,Cr=!0)}if(j.isSkinnedMesh){Pe.setOptional(T,j,"bindMatrix"),Pe.setOptional(T,j,"bindMatrixInverse");const Tn=j.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Pe.setValue(T,"boneTexture",Tn.boneTexture,w))}j.isBatchedMesh&&(Pe.setOptional(T,j,"batchingTexture"),Pe.setValue(T,"batchingTexture",j._matricesTexture,w),Pe.setOptional(T,j,"batchingIdTexture"),Pe.setValue(T,"batchingIdTexture",j._indirectTexture,w),Pe.setOptional(T,j,"batchingColorTexture"),j._colorsTexture!==null&&Pe.setValue(T,"batchingColorTexture",j._colorsTexture,w));const Rr=st.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&Dt.update(j,st,Fn),(_n||Bt.receiveShadow!==j.receiveShadow)&&(Bt.receiveShadow=j.receiveShadow,Pe.setValue(T,"receiveShadow",j.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Yn.envMap.value=Ot,Yn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Y.environment!==null&&(Yn.envMapIntensity.value=Y.environmentIntensity),_n&&(Pe.setValue(T,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&wm(Yn,Cr),St&&ot.fog===!0&&_t.refreshFogUniforms(Yn,St),_t.refreshMaterialUniforms(Yn,ot,k,lt,p.state.transmissionRenderTarget[C.id]),Sa.upload(T,Zh(Bt),Yn,w)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Sa.upload(T,Zh(Bt),Yn,w),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Pe.setValue(T,"center",j.center),Pe.setValue(T,"modelViewMatrix",j.modelViewMatrix),Pe.setValue(T,"normalMatrix",j.normalMatrix),Pe.setValue(T,"modelMatrix",j.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Tn=ot.uniformsGroups;for(let Li=0,Ii=Tn.length;Li<Ii;Li++){const Jh=Tn[Li];G.update(Jh,Fn),G.bind(Jh,Fn)}}return Fn}function wm(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Em(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,Y,st){X.get(C.texture).__webglTexture=Y,X.get(C.depthTexture).__webglTexture=st;const ot=X.get(C);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=st===void 0,ot.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){const st=X.get(C);st.__webglFramebuffer=Y,st.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,st=0){A=C,P=Y,L=st;let ot=!0,j=null,St=!1,Lt=!1;if(C){const Ot=X.get(C);if(Ot.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(T.FRAMEBUFFER,null),ot=!1;else if(Ot.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(Ot.__hasExternalTextures)w.rebindTextures(C,X.get(C.texture).__webglTexture,X.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const zt=C.depthTexture;if(Ot.__boundDepthTexture!==zt){if(zt!==null&&X.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}const Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Lt=!0);const $t=X.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[Y])?j=$t[Y][st]:j=$t[Y],St=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?j=X.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?j=$t[st]:j=$t,E.copy(C.viewport),U.copy(C.scissor),B=C.scissorTest}else E.copy(ct).multiplyScalar(k).floor(),U.copy(ht).multiplyScalar(k).floor(),B=It;if(Z.bindFramebuffer(T.FRAMEBUFFER,j)&&ot&&Z.drawBuffers(C,j),Z.viewport(E),Z.scissor(U),Z.setScissorTest(B),St){const Ot=X.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ot.__webglTexture,st)}else if(Lt){const Ot=X.get(C.texture),Yt=Y||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ot.__webglTexture,st||0,Yt)}S=-1},this.readRenderTargetPixels=function(C,Y,st,ot,j,St,Lt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){Z.bindFramebuffer(T.FRAMEBUFFER,Ft);try{const Ot=C.texture,Yt=Ot.format,$t=Ot.type;if(!et.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ot&&st>=0&&st<=C.height-j&&T.readPixels(Y,st,ot,j,Xt.convert(Yt),Xt.convert($t),St)}finally{const Ot=A!==null?X.get(A).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,Y,st,ot,j,St,Lt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){const Ot=C.texture,Yt=Ot.format,$t=Ot.type;if(!et.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-ot&&st>=0&&st<=C.height-j){Z.bindFramebuffer(T.FRAMEBUFFER,Ft);const zt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,zt),T.bufferData(T.PIXEL_PACK_BUFFER,St.byteLength,T.STREAM_READ),T.readPixels(Y,st,ot,j,Xt.convert(Yt),Xt.convert($t),0);const le=A!==null?X.get(A).__webglFramebuffer:null;Z.bindFramebuffer(T.FRAMEBUFFER,le);const Ee=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Cv(T,Ee,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,zt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,St),T.deleteBuffer(zt),T.deleteSync(Ee),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,st=0){C.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);const ot=Math.pow(2,-st),j=Math.floor(C.image.width*ot),St=Math.floor(C.image.height*ot),Lt=Y!==null?Y.x:0,Ft=Y!==null?Y.y:0;w.setTexture2D(C,0),T.copyTexSubImage2D(T.TEXTURE_2D,st,0,0,Lt,Ft,j,St),Z.unbindTexture()},this.copyTextureToTexture=function(C,Y,st=null,ot=null,j=0){C.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,C=arguments[1],Y=arguments[2],j=arguments[3]||0,st=null);let St,Lt,Ft,Ot,Yt,$t,zt,le,Ee;const Re=C.isCompressedTexture?C.mipmaps[j]:C.image;st!==null?(St=st.max.x-st.min.x,Lt=st.max.y-st.min.y,Ft=st.isBox3?st.max.z-st.min.z:1,Ot=st.min.x,Yt=st.min.y,$t=st.isBox3?st.min.z:0):(St=Re.width,Lt=Re.height,Ft=Re.depth||1,Ot=0,Yt=0,$t=0),ot!==null?(zt=ot.x,le=ot.y,Ee=ot.z):(zt=0,le=0,Ee=0);const pn=Xt.convert(Y.format),me=Xt.convert(Y.type);let Bt;Y.isData3DTexture?(w.setTexture3D(Y,0),Bt=T.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(w.setTexture2DArray(Y,0),Bt=T.TEXTURE_2D_ARRAY):(w.setTexture2D(Y,0),Bt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Y.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Y.unpackAlignment);const fi=T.getParameter(T.UNPACK_ROW_LENGTH),ge=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Fn=T.getParameter(T.UNPACK_SKIP_PIXELS),Fs=T.getParameter(T.UNPACK_SKIP_ROWS),_n=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Re.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Re.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ot),T.pixelStorei(T.UNPACK_SKIP_ROWS,Yt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,$t);const Cr=C.isDataArrayTexture||C.isData3DTexture,Pe=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Yn=X.get(C),Rr=X.get(Y),Tn=X.get(Yn.__renderTarget),Li=X.get(Rr.__renderTarget);Z.bindFramebuffer(T.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Ii=0;Ii<Ft;Ii++)Cr&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,X.get(C).__webglTexture,j,$t+Ii),C.isDepthTexture?(Pe&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,X.get(Y).__webglTexture,j,Ee+Ii),T.blitFramebuffer(Ot,Yt,St,Lt,zt,le,St,Lt,T.DEPTH_BUFFER_BIT,T.NEAREST)):Pe?T.copyTexSubImage3D(Bt,j,zt,le,Ee+Ii,Ot,Yt,St,Lt):T.copyTexSubImage2D(Bt,j,zt,le,Ee+Ii,Ot,Yt,St,Lt);Z.bindFramebuffer(T.READ_FRAMEBUFFER,null),Z.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Pe?C.isDataTexture||C.isData3DTexture?T.texSubImage3D(Bt,j,zt,le,Ee,St,Lt,Ft,pn,me,Re.data):Y.isCompressedArrayTexture?T.compressedTexSubImage3D(Bt,j,zt,le,Ee,St,Lt,Ft,pn,Re.data):T.texSubImage3D(Bt,j,zt,le,Ee,St,Lt,Ft,pn,me,Re):C.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,j,zt,le,St,Lt,pn,me,Re.data):C.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,j,zt,le,Re.width,Re.height,pn,Re.data):T.texSubImage2D(T.TEXTURE_2D,j,zt,le,St,Lt,pn,me,Re);T.pixelStorei(T.UNPACK_ROW_LENGTH,fi),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ge),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Fn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Fs),T.pixelStorei(T.UNPACK_SKIP_IMAGES,_n),j===0&&Y.generateMipmaps&&T.generateMipmap(Bt),Z.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,st=null,ot=null,j=0){return C.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,ot=arguments[1]||null,C=arguments[2],Y=arguments[3],j=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,st,ot,j)},this.initRenderTarget=function(C){X.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){P=0,L=0,A=null,Z.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Nh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=i}clone(){return new Nh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fh extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class im extends Tr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ff=new Se,nh=new Lh,sa=new nl,ra=new D;class Bb extends Be{constructor(t=new Ne,e=new im){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Ff.copy(s).invert(),nh.copy(t.ray).applyMatrix4(Ff);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);ra.fromBufferAttribute(u,m),Of(ra,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)ra.fromBufferAttribute(u,g),Of(ra,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Of(n,t,e,i,s,r,o){const a=nh.distanceSqToPoint(n);if(a<e){const l=new D;nh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class dn extends nn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new D,s=[],r=[],o=[],a=new D,l=new Se;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oh extends hi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kb extends Oh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function zh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const oa=new D,Zl=new zh,Kl=new zh,Jl=new zh;class sm extends hi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(oa.subVectors(s[0],s[1]).add(s[0]),c=oa);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Zl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Kl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Jl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Kl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Zl.calc(l),Kl.calc(l),Jl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Hb(n,t){const e=1-n;return e*e*t}function Vb(n,t){return 2*(1-n)*n*t}function Gb(n,t){return n*n*t}function eo(n,t,e,i){return Hb(n,t)+Vb(n,e)+Gb(n,i)}function Wb(n,t){const e=1-n;return e*e*e*t}function Xb(n,t){const e=1-n;return 3*e*e*n*t}function qb(n,t){return 3*(1-n)*n*n*t}function Yb(n,t){return n*n*n*t}function no(n,t,e,i,s){return Wb(n,t)+Xb(n,e)+qb(n,i)+Yb(n,s)}class rm extends hi{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jb extends hi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y),no(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class om extends hi{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $b extends hi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class am extends hi{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lm extends hi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y),eo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cm extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(zf(a,l.x,c.x,h.x,u.x),zf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}}var Fa=Object.freeze({__proto__:null,ArcCurve:kb,CatmullRomCurve3:sm,CubicBezierCurve:rm,CubicBezierCurve3:jb,EllipseCurve:Oh,LineCurve:om,LineCurve3:$b,QuadraticBezierCurve:am,QuadraticBezierCurve3:lm,SplineCurve:cm});class Zb extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fa[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Fa[s.type]().fromJSON(s))}return this}}class ih extends Zb{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new om(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new am(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new rm(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new cm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Oh(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bh extends Ne{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ye(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,f=new Mt,d=new D,g=new D,_=new D;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=e;b++){const M=i+b*h*s,v=Math.sin(M),N=Math.cos(M);for(let P=0;P<=t.length-1;P++){u.x=t[P].x*v,u.y=t[P].y,u.z=t[P].x*N,o.push(u.x,u.y,u.z),f.x=b/e,f.y=P/(t.length-1),a.push(f.x,f.y);const L=l[3*P+0]*v,A=l[3*P+1],S=l[3*P+0]*N;c.push(L,A,S)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){const v=M+b*t.length,N=v,P=v+t.length,L=v+t.length+1,A=v+1;r.push(N,P,A),r.push(L,A,P)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bh(t.points,t.segments,t.phiStart,t.phiLength)}}class kh extends Bh{constructor(t=1,e=1,i=4,s=8){const r=new ih;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new kh(t.radius,t.length,t.capSegments,t.radialSegments)}}class vo extends Ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gn extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function b(){const v=new D,N=new D;let P=0;const L=(e-t)/i;for(let A=0;A<=r;A++){const S=[],y=A/r,E=y*(e-t)+t;for(let U=0;U<=s;U++){const B=U/s,H=B*l+a,Q=Math.sin(H),q=Math.cos(H);N.x=E*Q,N.y=-y*i+m,N.z=E*q,u.push(N.x,N.y,N.z),v.set(Q,L,q).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-y),S.push(g++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const y=_[S][A],E=_[S+1][A],U=_[S+1][A+1],B=_[S][A+1];(t>0||S!==0)&&(h.push(y,E,B),P+=3),(e>0||S!==r-1)&&(h.push(E,U,B),P+=3)}c.addGroup(p,P,0),p+=P}function M(v){const N=g,P=new Mt,L=new D;let A=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const E=g;for(let U=0;U<=s;U++){const H=U/s*l+a,Q=Math.cos(H),q=Math.sin(H);L.x=S*q,L.y=m*y,L.z=S*Q,u.push(L.x,L.y,L.z),f.push(0,y,0),P.x=Q*.5+.5,P.y=q*.5*y+.5,d.push(P.x,P.y),g++}for(let U=0;U<s;U++){const B=N+U,H=E+U;v===!0?h.push(H,H+1,B):h.push(H+1,H,B),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hh extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const M=new D,v=new D,N=new D;for(let P=0;P<e.length;P+=3)d(e[P+0],M),d(e[P+1],v),d(e[P+2],N),l(M,v,N,b)}function l(b,M,v,N){const P=N+1,L=[];for(let A=0;A<=P;A++){L[A]=[];const S=b.clone().lerp(v,A/P),y=M.clone().lerp(v,A/P),E=P-A;for(let U=0;U<=E;U++)U===0&&A===P?L[A][U]=S:L[A][U]=S.clone().lerp(y,U/E)}for(let A=0;A<P;A++)for(let S=0;S<2*(P-A)-1;S++){const y=Math.floor(S/2);S%2===0?(f(L[A][y+1]),f(L[A+1][y]),f(L[A][y])):(f(L[A][y+1]),f(L[A+1][y+1]),f(L[A+1][y]))}}function c(b){const M=new D;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const b=new D;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const v=m(b)/2/Math.PI+.5,N=p(b)/Math.PI+.5;o.push(v,1-N)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const M=o[b+0],v=o[b+2],N=o[b+4],P=Math.max(M,v,N),L=Math.min(M,v,N);P>.9&&L<.1&&(M<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),N<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){const v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const b=new D,M=new D,v=new D,N=new D,P=new Mt,L=new Mt,A=new Mt;for(let S=0,y=0;S<r.length;S+=9,y+=6){b.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),P.set(o[y+0],o[y+1]),L.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),N.copy(b).add(M).add(v).divideScalar(3);const E=m(N);_(P,y+0,b,E),_(L,y+2,M,E),_(A,y+4,v,E)}}function _(b,M,v,N){N<0&&b.x===1&&(o[M]=b.x-1),v.x===0&&v.z===0&&(o[M]=N/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hh(t.vertices,t.indices,t.radius,t.details)}}class Us extends ih{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new ih().fromJSON(s))}return this}}const Kb={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=hm(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=nw(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return xo(r,o,e,a,l,d,0),o}};function hm(n,t,e,i,s){let r,o;if(s===dw(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Bf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Bf(r,n[r],n[r+1],o);return o&&sl(o,o.next)&&(yo(o),o=o.next),o}function Ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(sl(e,e.next)||De(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&aw(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Qb(n,i,s,r):Jb(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),yo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=tw(Ps(n),t,e),xo(n,t,e,i,s,r,2)):o===2&&ew(n,t,e,i,s,r):xo(Ps(n),t,e,i,s,r,1);break}}}function Jb(n){const t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&or(s,a,r,l,o,c,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qb(n,t,e,i){const s=n.prev,r=n,o=n.next;if(De(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=sh(d,g,t,e,i),b=sh(_,m,t,e,i);let M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&or(a,h,l,u,c,f,v.x,v.y)&&De(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&or(a,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&or(a,h,l,u,c,f,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function tw(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!sl(s,r)&&um(s,i,i.next,r)&&Mo(s,r)&&Mo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),yo(i),yo(i.next),i=n=r),i=i.next}while(i!==n);return Ps(i)}function ew(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hw(o,a)){let l=fm(o,a);o=Ps(o,o.next),l=Ps(l,l.next),xo(o,t,e,i,s,r,0),xo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function nw(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=hm(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(cw(c));for(s.sort(iw),r=0;r<s.length;r++)e=sw(s[r],e);return e}function iw(n,t){return n.x-t.x}function sw(n,t){const e=rw(n,t);if(!e)return t;const i=fm(e,n);return Ps(i,i.next),Ps(e,e.next)}function rw(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&or(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Mo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ow(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ow(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function aw(n,t,e,i){let s=n;do s.z===0&&(s.z=sh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lw(s)}function lw(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function sh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cw(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function or(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function hw(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!uw(n,t)&&(Mo(n,t)&&Mo(t,n)&&fw(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||sl(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function sl(n,t){return n.x===t.x&&n.y===t.y}function um(n,t,e,i){const s=la(De(n,t,e)),r=la(De(n,t,i)),o=la(De(e,i,n)),a=la(De(e,i,t));return!!(s!==r&&o!==a||s===0&&aa(n,e,t)||r===0&&aa(n,i,t)||o===0&&aa(e,n,i)||a===0&&aa(e,t,i))}function aa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function la(n){return n>0?1:n<0?-1:0}function uw(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&um(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Mo(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function fw(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fm(n,t){const e=new rh(n.i,n.x,n.y),i=new rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bf(n,t,e,i){const s=new rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dw(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Zi{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Zi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];kf(t),Hf(i,t);let o=t.length;e.forEach(kf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hf(i,e[l]);const a=Kb.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function kf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class So extends Ne{constructor(t=new Us([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:pw;let M,v=!1,N,P,L,A;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,N=p.computeFrenetFrames(h,!1),P=new D,L=new D,A=new D),f||(m=0,d=0,g=0,_=0);const S=a.extractPoints(c);let y=S.shape;const E=S.holes;if(!Zi.isClockWise(y)){y=y.reverse();for(let R=0,F=E.length;R<F;R++){const T=E[R];Zi.isClockWise(T)&&(E[R]=T.reverse())}}const B=Zi.triangulateShape(y,E),H=y;for(let R=0,F=E.length;R<F;R++){const T=E[R];y=y.concat(T)}function Q(R,F,T){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(F,T)}const q=y.length,lt=B.length;function k(R,F,T){let W,z,et;const Z=R.x-F.x,it=R.y-F.y,X=T.x-R.x,w=T.y-R.y,x=Z*Z+it*it,O=Z*w-it*X;if(Math.abs(O)>Number.EPSILON){const $=Math.sqrt(x),rt=Math.sqrt(X*X+w*w),nt=F.x-it/$,vt=F.y+Z/$,_t=T.x-w/rt,yt=T.y+X/rt,Gt=((_t-nt)*w-(yt-vt)*X)/(Z*w-it*X);W=nt+Z*Gt-R.x,z=vt+it*Gt-R.y;const gt=W*W+z*z;if(gt<=2)return new Mt(W,z);et=Math.sqrt(gt/2)}else{let $=!1;Z>Number.EPSILON?X>Number.EPSILON&&($=!0):Z<-Number.EPSILON?X<-Number.EPSILON&&($=!0):Math.sign(it)===Math.sign(w)&&($=!0),$?(W=-it,z=Z,et=Math.sqrt(x)):(W=Z,z=it,et=Math.sqrt(x/2))}return new Mt(W/et,z/et)}const ut=[];for(let R=0,F=H.length,T=F-1,W=R+1;R<F;R++,T++,W++)T===F&&(T=0),W===F&&(W=0),ut[R]=k(H[R],H[T],H[W]);const K=[];let ct,ht=ut.concat();for(let R=0,F=E.length;R<F;R++){const T=E[R];ct=[];for(let W=0,z=T.length,et=z-1,Z=W+1;W<z;W++,et++,Z++)et===z&&(et=0),Z===z&&(Z=0),ct[W]=k(T[W],T[et],T[Z]);K.push(ct),ht=ht.concat(ct)}for(let R=0;R<m;R++){const F=R/m,T=d*Math.cos(F*Math.PI/2),W=g*Math.sin(F*Math.PI/2)+_;for(let z=0,et=H.length;z<et;z++){const Z=Q(H[z],ut[z],W);pt(Z.x,Z.y,-T)}for(let z=0,et=E.length;z<et;z++){const Z=E[z];ct=K[z];for(let it=0,X=Z.length;it<X;it++){const w=Q(Z[it],ct[it],W);pt(w.x,w.y,-T)}}}const It=g+_;for(let R=0;R<q;R++){const F=f?Q(y[R],ht[R],It):y[R];v?(L.copy(N.normals[0]).multiplyScalar(F.x),P.copy(N.binormals[0]).multiplyScalar(F.y),A.copy(M[0]).add(L).add(P),pt(A.x,A.y,A.z)):pt(F.x,F.y,0)}for(let R=1;R<=h;R++)for(let F=0;F<q;F++){const T=f?Q(y[F],ht[F],It):y[F];v?(L.copy(N.normals[R]).multiplyScalar(T.x),P.copy(N.binormals[R]).multiplyScalar(T.y),A.copy(M[R]).add(L).add(P),pt(A.x,A.y,A.z)):pt(T.x,T.y,u/h*R)}for(let R=m-1;R>=0;R--){const F=R/m,T=d*Math.cos(F*Math.PI/2),W=g*Math.sin(F*Math.PI/2)+_;for(let z=0,et=H.length;z<et;z++){const Z=Q(H[z],ut[z],W);pt(Z.x,Z.y,u+T)}for(let z=0,et=E.length;z<et;z++){const Z=E[z];ct=K[z];for(let it=0,X=Z.length;it<X;it++){const w=Q(Z[it],ct[it],W);v?pt(w.x,w.y+M[h-1].y,M[h-1].x+T):pt(w.x,w.y,u+T)}}}tt(),ft();function tt(){const R=s.length/3;if(f){let F=0,T=q*F;for(let W=0;W<lt;W++){const z=B[W];wt(z[2]+T,z[1]+T,z[0]+T)}F=h+m*2,T=q*F;for(let W=0;W<lt;W++){const z=B[W];wt(z[0]+T,z[1]+T,z[2]+T)}}else{for(let F=0;F<lt;F++){const T=B[F];wt(T[2],T[1],T[0])}for(let F=0;F<lt;F++){const T=B[F];wt(T[0]+q*h,T[1]+q*h,T[2]+q*h)}}i.addGroup(R,s.length/3-R,0)}function ft(){const R=s.length/3;let F=0;bt(H,F),F+=H.length;for(let T=0,W=E.length;T<W;T++){const z=E[T];bt(z,F),F+=z.length}i.addGroup(R,s.length/3-R,1)}function bt(R,F){let T=R.length;for(;--T>=0;){const W=T;let z=T-1;z<0&&(z=R.length-1);for(let et=0,Z=h+m*2;et<Z;et++){const it=q*et,X=q*(et+1),w=F+W+it,x=F+z+it,O=F+z+X,$=F+W+X;Pt(w,x,O,$)}}}function pt(R,F,T){l.push(R),l.push(F),l.push(T)}function wt(R,F,T){Ut(R),Ut(F),Ut(T);const W=s.length/3,z=b.generateTopUV(i,s,W-3,W-2,W-1);I(z[0]),I(z[1]),I(z[2])}function Pt(R,F,T,W){Ut(R),Ut(F),Ut(W),Ut(F),Ut(T),Ut(W);const z=s.length/3,et=b.generateSideWallUV(i,s,z-6,z-3,z-2,z-1);I(et[0]),I(et[1]),I(et[3]),I(et[1]),I(et[2]),I(et[3])}function Ut(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function I(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mw(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fa[s.type]().fromJSON(s)),new So(i,t.options)}}const pw={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-u),new Mt(f,1-g),new Mt(_,1-p)]:[new Mt(a,1-l),new Mt(h,1-u),new Mt(d,1-g),new Mt(m,1-p)]}};function mw(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Vh extends Hh{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vh(t.radius,t.detail)}}class Oa extends Ne{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new D,g=new Mt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,M=b,v=b+i+1,N=b+i+2,P=b+1;a.push(M,v,P),a.push(v,N,P)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rl extends Ne{constructor(t=new Us([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Zi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];Zi.isClockWise(b)===!0&&(g[m]=b.reverse())}const _=Zi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){const b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){const b=_[m],M=b[0]+u,v=b[1]+u,N=b[2]+u;i.push(M,v,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return gw(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new rl(i,t.curveSegments)}}function gw(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class fr extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],M=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let N=0;N<=e;N++){const P=N/e;u.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(P+v,1-M),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const M=h[p][b+1],v=h[p][b],N=h[p+1][b],P=h[p+1][b+1];(p!==0||o>0)&&d.push(M,v,P),(p!==i-1||l<Math.PI)&&d.push(v,N,P)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ls extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Gh extends Ne{constructor(t=new lm(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new Mt;let h=new D;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),p()}function m(M){h=t.getPointAt(M/e,h);const v=o.normals[M],N=o.binormals[M];for(let P=0;P<=s;P++){const L=P/s*Math.PI*2,A=Math.sin(L),S=-Math.cos(L);l.x=S*v.x+A*N.x,l.y=S*v.y+A*N.y,l.z=S*v.z+A*N.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const N=(s+1)*(M-1)+(v-1),P=(s+1)*M+(v-1),L=(s+1)*M+v,A=(s+1)*(M-1)+v;g.push(N,P,A),g.push(P,L,A)}}function b(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Gh(new Fa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class he extends Tr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zp,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Vf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class _w{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const vw=new _w;class dm{constructor(t){this.manager=t!==void 0?t:vw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}dm.DEFAULT_MATERIAL_NAME="__DEFAULT";class xw extends dm{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Vf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=_o("img");function l(){h(),Vf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class ol extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pm extends ol{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ql=new Se,Gf=new D,Wf=new D;class Wh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dh,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Mw extends Wh{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=Mr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class yw extends ol{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mw}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xf=new Se,Or=new D,tc=new D;class Sw extends Wh{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),i.position.copy(Or),tc.copy(i.position),tc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(tc),i.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),Xf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf)}}class dr extends ol{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sw}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bw extends Wh{constructor(){super(new Zp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mm extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new bw}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=qf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function qf(){return performance.now()}const Yf=new Se;class ww{constructor(t,e,i=0,s=1/0){this.ray=new Lh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ih,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(t,e=!0,i=[]){return oh(t,this,i,e),i.sort(jf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)oh(t[s],this,i,e);return i.sort(jf),i}}function jf(n,t){return n.distance-t.distance}function oh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);class _m extends Fh{constructor(){super();const t=new se;t.deleteAttribute("uv");const e=new he({side:je}),i=new he,s=new dr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ct(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Ct(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Ct(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Ct(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Ct(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Ct(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Ct(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Ct(t,Qs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new Ct(t,Qs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Ct(t,Qs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Ct(t,Qs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new Ct(t,Qs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Ct(t,Qs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Qs(n){const t=new bn;return t.color.setScalar(n),t}const ne={linear:n=>n,in:n=>n*n,out:n=>1-Math.pow(1-n,3),inOut:n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2,outBack:n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2)};class vm{constructor(){mt(this,"items",[])}tween(t,e,i=ne.inOut){return new Promise(s=>{this.items.push({elapsed:0,duration:Math.max(t,1e-4),onUpdate:e,ease:i,resolve:s})})}wait(t){return this.tween(t,()=>{})}update(t){const e=[];for(const i of this.items){i.elapsed+=t;const s=Math.min(1,i.elapsed/i.duration);i.onUpdate(i.ease(s)),s>=1&&e.push(i)}e.length&&(this.items=this.items.filter(i=>!e.includes(i)),e.forEach(i=>i.resolve()))}}const Zt=(n,t,e)=>n+(t-n)*e,Rn=(n,t,e)=>Math.min(e,Math.max(t,n)),ie={chocolate:"#3a1d12",brooklyn:"#4b2417",saddle:"#9b5c33",chalk:"#f2ebe0",brass:"#c9a35a",brassLight:"#ead193",black:"#1e1a17",blush:"#e4b3a8"},ci='"Bodoni Moda", "Didot", "Times New Roman", serif',Ss='"Noto Serif TC", "Songti TC", serif',Ew={bg:"#b7a07a",mark:"#86704f"};function $f(n,t,e,i,s,r){const o=i*.9,a=new Path2D;a.ellipse(t-o,e,i,s,0,0,Math.PI*2),a.moveTo(t+o+i,e),a.ellipse(t+o,e,i,s,0,0,Math.PI*2);const l=[-1,1].map(c=>{const h=new Path2D;return h.ellipse(t+c*o-c*i*.26,e-s*.05,i*.665,s*.7,0,0,Math.PI*2),h});n.save(),n.fillStyle=r.mark,n.fill(a,"nonzero"),n.clip(a,"nonzero"),n.globalCompositeOperation="destination-out",n.fillStyle="#000";for(const c of l)n.fill(c);if(n.globalCompositeOperation="source-over",r.bg){n.fillStyle=r.bg;for(const c of l)n.fill(c)}n.restore()}function Xh(n,t,e,i){n.clearRect(0,0,t,e),i.bg&&(n.fillStyle=i.bg,n.fillRect(0,0,t,e));const s=t/2,r=e/2;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let l=0;l<2;l++)for(let c=0;c<2;c++){const h=a*t+l*s+s/2,u=o*e+c*r+r/2;(l+c)%2===0?$f(n,h,u,r*.5,r*.36,i):$f(n,h,u,r*.37,r*.5,i)}}const qh=1.71;function Zf(n,t){const e=document.createElement("canvas");return e.width=Math.round(n*qh),e.height=n,Xh(e.getContext("2d"),e.width,e.height,t),e.toDataURL("image/png")}function xm(n,t,e=Ew){const i=document.createElement("canvas");i.width=820,i.height=480;const s=i.getContext("2d"),r=new dn(i);r.colorSpace=we,r.wrapS=r.wrapT=As,r.repeat.set(n,t),r.anisotropy=8;const o=new Float32Array(i.width*i.height).map(()=>(Math.random()-.5)*12);return ns(()=>{Xh(s,i.width,i.height,e);const a=s.getImageData(0,0,i.width,i.height);for(let l=0;l<o.length;l++)a.data[l*4]+=o[l],a.data[l*4+1]+=o[l],a.data[l*4+2]+=o[l];s.putImageData(a,0,0),r.needsUpdate=!0}),r}function Po(n,t,e,i,s=1.45,r=1/0){const o=n.measureText(t).width,a=Math.min(s,r/o);n.save(),n.translate(e,i),n.scale(a,1),n.fillText(t,0,0),n.restore()}function za(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),i=e.createImageData(256,256);for(let r=0;r<i.data.length;r+=4){const o=128+(Math.random()-.5)*70;i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=255}e.putImageData(i,0,0),e.filter="blur(1.2px)",e.drawImage(t,0,0);const s=new dn(t);return s.wrapS=s.wrapT=As,s.repeat.set(3,3),s}function bo(n,t,e=.5){return new he({color:n,roughness:e,metalness:0,bumpMap:t,bumpScale:1.4})}function es(){return new he({color:ie.brass,roughness:.28,metalness:.9})}function Yh(n,t,e){return new he({map:xm(n,t,e),roughness:.75})}function ns(n,t=""){if(n(),"fonts"in document){const e="生日快樂"+t;Promise.all([document.fonts.load(`700 100px ${ci}`),document.fonts.load(`800 100px ${ci}`,"C"),document.fonts.load(`500 40px ${Ss}`,e),document.fonts.load(`600 40px ${Ss}`,e),document.fonts.load(`700 40px ${Ss}`,e)]).catch(()=>{}).then(()=>n())}}class ec{constructor(t,e,i,s,r,o=240,a){mt(this,"mesh");mt(this,"wrapLength");mt(this,"lead",new D);mt(this,"pts");mt(this,"nrms",[]);mt(this,"cum",[0]);mt(this,"samples");mt(this,"pos");mt(this,"nor");this.widthDir=i,this.width=s,this.segments=o,this.pts=[...t,...e.slice(1)],this.nrms=a??[];for(let d=1;d<this.pts.length;d++)this.cum.push(this.cum[d-1]+this.pts[d].distanceTo(this.pts[d-1]));this.wrapLength=this.cum[t.length-1],this.samples=Array.from({length:o+1},()=>new D);const l=o+1,c=new Ne;this.pos=new $e(new Float32Array(l*6),3),this.nor=new $e(new Float32Array(l*6),3);const h=new Float32Array(l*4),u=[],f=s*.6;for(let d=0;d<l;d++){const g=d/o*this.wrapLength/f;if(h.set([g,0,g,1],d*4),d<o){const _=d*2;u.push(_,_+1,_+2,_+1,_+3,_+2)}}c.setAttribute("position",this.pos),c.setAttribute("normal",this.nor),c.setAttribute("uv",new $e(h,2)),c.setIndex(u),this.mesh=new Ct(c,r),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.setPull(0)}setPath(t,e,i){this.pts=t,this.nrms=i??[],this.cum=[0];for(let s=1;s<t.length;s++)this.cum.push(this.cum[s-1]+t[s].distanceTo(t[s-1]));this.wrapLength=e??this.cum[this.cum.length-1],this.setPull(0)}setPull(t){const e=this.wrapLength,i=this.samples,s=[];for(let l=0;l<=this.segments;l++)s.push(this.sample(t+e*l/this.segments,i[l]));const r=new D,o=new D,a=new D;for(let l=0;l<=this.segments;l++){o.subVectors(i[Math.min(l+1,this.segments)],i[Math.max(l-1,0)]).normalize();const c=s[l];c&&r.crossVectors(o,c),(!c||r.lengthSq()<1e-6)&&(r.copy(this.widthDir).addScaledVector(o,-this.widthDir.dot(o)),r.lengthSq()<1e-6&&r.copy(this.widthDir)),r.normalize(),a.crossVectors(r,o).normalize(),r.multiplyScalar(this.width/2),this.pos.setXYZ(l*2,i[l].x-r.x,i[l].y-r.y,i[l].z-r.z),this.pos.setXYZ(l*2+1,i[l].x+r.x,i[l].y+r.y,i[l].z+r.z),this.nor.setXYZ(l*2,a.x,a.y,a.z),this.nor.setXYZ(l*2+1,a.x,a.y,a.z)}this.pos.needsUpdate=!0,this.nor.needsUpdate=!0,this.lead.copy(i[this.segments])}sample(t,e){const{cum:i,pts:s,nrms:r}=this,o=s.length-1;if(t<=0)return e.copy(s[0]),r[0]??null;if(t>=i[o])return e.copy(s[o]),r[o]??null;let a=0,l=o;for(;l-a>1;){const f=a+l>>1;i[f]<=t?a=f:l=f}const c=(t-i[a])/(i[l]-i[a]||1);e.lerpVectors(s[a],s[l],c);const h=r[a],u=r[l];return!h||!u?null:h.clone().lerp(u,c).normalize()}}const Tw="#8a4d1c",Aw="#a7814e",Kf="#3a3532";function Cw(){const n=document.createElement("canvas");n.width=64,n.height=32;const t=n.getContext("2d");t.fillStyle=Tw,t.fillRect(0,0,64,32);for(let i=0;i<64;i+=4)t.fillStyle="rgba(255, 230, 190, 0.1)",t.fillRect(i,0,2,32),t.fillStyle="rgba(60, 25, 0, 0.16)",t.fillRect(i+2,0,2,32);t.fillStyle="rgba(255, 220, 160, 0.16)",t.fillRect(0,0,64,2),t.fillRect(0,30,64,2);const e=new dn(n);return e.colorSpace=we,e.wrapS=e.wrapT=As,e.anisotropy=4,e}function Rw(){const n=document.createElement("canvas");n.width=128,n.height=192;const t=n.getContext("2d"),e=new dn(n);return e.colorSpace=we,ns(()=>{Pw(t),e.needsUpdate=!0}),e}function Pw(n){n.fillStyle=ie.brooklyn,n.fillRect(0,0,128,192),n.setLineDash([6,5]),n.strokeStyle="rgba(234, 209, 147, 0.55)",n.lineWidth=2,n.strokeRect(10,10,108,172),n.setLineDash([]),n.fillStyle=ie.brass,n.beginPath(),n.arc(64,30,9,0,Math.PI*2),n.fill(),n.fillStyle=ie.brassLight,n.textAlign="center",n.textBaseline="middle",n.font=`700 64px ${ci}`,Po(n,"31",64,112,1.4,96)}function Jf(n=0){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle=Aw,e.fillRect(0,0,512,512),n&&(e.fillStyle=`rgba(255, 245, 225, ${n})`,e.fillRect(0,0,512,512));for(let s=0;s<2600;s++){const r=Math.random()*512,o=Math.random()*512,a=Math.random()*Math.PI,l=2+Math.random()*7;e.strokeStyle=Math.random()<.5?"rgba(90, 60, 25, 0.12)":"rgba(255, 240, 210, 0.14)",e.lineWidth=.6+Math.random()*.8,e.beginPath(),e.moveTo(r,o),e.lineTo(r+Math.cos(a)*l,o+Math.sin(a)*l),e.stroke()}const i=new dn(t);return i.colorSpace=we,i.wrapS=i.wrapT=As,i.repeat.set(2,2),i.anisotropy=4,i}function Lw(n){const e=Math.round(1024*n),i=document.createElement("canvas");i.width=1024,i.height=e;const s=i.getContext("2d"),r=new dn(i);r.colorSpace=we,r.anisotropy=8;const o=new Image,a=()=>{s.clearRect(0,0,1024,e),s.fillStyle=Kf,s.globalAlpha=.9;const l=1024/2,c=e*.5,h=Math.round(1024*.075);if(o.complete&&o.naturalWidth){const u=h*.95,f=u*o.naturalWidth/o.naturalHeight,d=document.createElement("canvas");d.width=Math.ceil(f),d.height=Math.ceil(u);const g=d.getContext("2d");g.drawImage(o,0,0,f,u),g.globalCompositeOperation="source-in",g.fillStyle=Kf,g.fillRect(0,0,f,u),s.drawImage(d,l-f/2+h*.5,c-h*1.75)}s.textAlign="center",s.textBaseline="middle",s.font=`600 ${h}px ${ci}`,Po(s,"COACH",l,c,1.45,1024*.42),s.font=`500 ${Math.round(h*.26)}px ${ci}`,s.letterSpacing=`${Math.round(h*.08)}px`,s.fillText("NEW YORK",l+h*.04,c+h*.78),s.letterSpacing="0px",s.globalAlpha=1,r.needsUpdate=!0};return o.onload=()=>ns(a),o.src=bp,ns(a),r}function Mm(n=1,t={}){const e=new Le,i=n,s=n*(t.depth??1),r=n*(t.baseH??.78),o=n*(t.lidH??.2),a=Math.min(i,s),l=r+o,c=Jf(),h=new he({map:c,roughness:.85,side:Sn}),u=new he({map:Jf(.25),roughness:.9,side:Sn}),f=new bn({visible:!1}),d=new Ct(new se(i,r,s),[h,h,f,u,h,h]);d.position.y=r/2,d.castShadow=!0,d.receiveShadow=!0,e.add(d);const g=new Ct(new se(i-a*.03,r*.99,s-a*.03),[u,u,f,u,u,u]);g.position.y=r/2+.001,e.add(g);const _=new he({map:Cw(),roughness:.45,metalness:.08,side:Sn}),m=a*.13,p=a*.03,b=i*.5,M=s*.5,v=b+p,N=M+p,P=new D(i*.27,l,s*.16),L=new D(0,1,0),A=new D(0,-1,0),S=new D(1,0,0),y=new D(-1,0,0),E=new D(0,0,-1),U=[],B=[],H=(F,T,W,...z)=>{for(const et of z)U.push(new D(F,T,W)),B.push(et)};let Q=a*.008;const q=P.z;H(P.x,l+Q,q,L),H(v+Q,l+Q,q,L,S),H(v+Q,r,q,S,A),H(b+Q,r,q,A,S),H(b+Q,-Q,q,S,A),H(-b-Q,-Q,q,A,y),H(-b-Q,r,q,y,A),H(-v-Q,r,q,A,y),H(-v-Q,l+Q,q,y,L),H(P.x,l+Q,q,L),Q=a*.014;const lt=i*.4,k=-s*.06;H(P.x,l+Q,q,L),H(lt,l+Q,-N-Q,L,E),H(lt,r,-N-Q,E,A),H(lt,r,-M-Q,A,E),H(lt,-Q,-M-Q,E,A),H(b+Q,-Q,k,A,S),H(b+Q,r,k,S,A),H(v+Q,r,k,A,S),H(v+Q,l+Q,k,S,L),H(P.x,l+Q,q,L);const ut=new D(.55,0,.83).normalize(),K=new ec(U,[U[U.length-1]],new D(ut.z,0,-ut.x),m,_,420,B);e.add(K.mesh);const ct=new Le;ct.position.y=r;const ht=new Ct(new se(v*2,o,N*2),h);ht.position.y=o/2,ht.castShadow=!0,ht.receiveShadow=!0,ct.add(ht);const It=new Ct(new He(v*2,N*2),new he({map:Lw(N/v),transparent:!0,roughness:.8,depthWrite:!1}));It.rotation.x=-Math.PI/2,It.position.set(-i*.13,o+.002,-s*.06),ct.add(It);const tt=new Le;tt.position.set(P.x,o,P.z);const ft=[],bt=[],pt=N-P.z+a*.01;for(const F of[-1,1]){const T=a*.32,W=a*.16,z=.38,et=[];for(let rt=0;rt<=40;rt++){const nt=rt/40*Math.PI*2,vt=T/2*(1-Math.cos(nt)),_t=W/2*Math.sin(nt)*Math.pow((1-Math.cos(nt))/2,.35);et.push(new D(F*(vt*Math.cos(z)-_t*Math.sin(z)),a*.045+vt*Math.sin(z)+_t*Math.cos(z),-a*.05*Math.sin(nt/2)))}const Z=new ec(et,[et[et.length-1]],new D(0,0,1),m*.92,_,60);tt.add(Z.mesh),ft.push({strip:Z,path:et});const it=new D(F*.55,0,.83).normalize(),X=a*.62,w=pt/it.z,x=[new D(0,a*.04,0),new D(it.x*a*.1,a*.012,it.z*a*.1)];w<X?(x.push(new D(it.x*w,a*.006,it.z*w)),x.push(new D(it.x*(w+a*.02),-a*.03,it.z*w+a*.012)),x.push(new D(it.x*(w+a*.04),-(X-w),it.z*w+a*.03))):x.push(new D(it.x*X,a*.004,it.z*X));const O=new D(it.z,0,-it.x);F<0&&O.negate();const $=new ec(x,[x[x.length-1]],O,m*.9,_,40);tt.add($.mesh),bt.push({strip:$,path:x})}const wt=new Ct(new kh(a*.045,m*.7,6,12),_);wt.rotation.x=Math.PI/2,wt.scale.set(1,1,.8),wt.position.y=a*.045,wt.castShadow=!0,tt.add(wt);const Pt=new he({map:Rw(),roughness:.5}),Ut=new Le;Ut.position.set(-a*.12,a*.02,pt+a*.01),Ut.rotation.z=.12;const I=new Ct(new Gn(a*.006,a*.006,a*.12,6),es());I.position.y=-a*.06;const R=new Ct(new se(a*.16,a*.24,a*.015),Pt);return R.position.set(0,-a*.24,a*.012),R.castShadow=!0,Ut.add(I,R),tt.add(Ut),ct.add(tt),e.add(ct),{group:e,base:d,lid:ct,bow:tt,loops:ft,tails:bt,knot:wt,tag:Ut,main:K,mainPath:U,mainNormals:B,ribbonMaterial:_,height:l,unit:a}}const tr={hx:.245,hz:.085,bodyH:.4};let er=null,ca=null;function Iw(){if(er&&ca)return{bagGeo:er,strapGeo:ca};const n=new Us;n.moveTo(-.2,0),n.lineTo(.2,0),n.quadraticCurveTo(.23,0,.225,.03),n.lineTo(.19,.3),n.quadraticCurveTo(.175,.37,.12,.38),n.quadraticCurveTo(.06,.27,0,.27),n.quadraticCurveTo(-.06,.27,-.12,.38),n.quadraticCurveTo(-.175,.37,-.19,.3),n.lineTo(-.225,.03),n.quadraticCurveTo(-.23,0,-.2,0),er=new So(n,{depth:.11,bevelEnabled:!0,bevelThickness:.03,bevelSize:.018,bevelSegments:4,curveSegments:16}),er.translate(0,.018,-.055),er.computeVertexNormals();const t=new sm([new D(.115,.37,0),new D(.15,.5,0),new D(.09,.64,0),new D(0,.68,0),new D(-.09,.64,0),new D(-.15,.5,0),new D(-.115,.37,0)]);return ca=new Gh(t,48,.017,8),{bagGeo:er,strapGeo:ca}}function Dw(n,t){const{bagGeo:e,strapGeo:i}=Iw(),s={chocolate:ie.brooklyn,chalk:ie.chalk,black:ie.black,saddle:ie.saddle,blush:ie.blush},r=bo(n==="signature"?ie.saddle:s[n],t,.45),o=n==="signature"?Yh(3,5.1):r,a=es(),l=new Le,c=new Ct(e,o),h=new Ct(i,r);h.scale.z=.55,l.add(c,h);const u=new Ct(new se(.08,.012,.004),a);u.position.set(0,.2,.087),l.add(u);for(let d=0;d<4;d++){const g=new Ct(new fr(.008,6,4),a);g.position.set(.19+d*.008,.33-d*.025,.06),l.add(g)}const f=new Ct(new se(.065,.1,.012),r);return f.position.set(.225,.2,.065),f.rotation.z=.18,l.add(f),l.traverse(d=>{d.castShadow=!0,d.receiveShadow=!0}),l}const nr={hx:.215,hz:.075,bodyH:.29};function Uw(n,t,e){const i=new Us;return i.moveTo(-n/2+e,0),i.lineTo(n/2-e,0),i.quadraticCurveTo(n/2,0,n/2,e),i.lineTo(n/2,t-e),i.quadraticCurveTo(n/2,t,n/2-e,t),i.lineTo(-n/2+e,t),i.quadraticCurveTo(-n/2,t,-n/2,t-e),i.lineTo(-n/2,e),i.quadraticCurveTo(-n/2,0,-n/2+e,0),i}let ha=null;function Nw(){if(ha)return ha;const n=new So(Uw(.39,.26,.05),{depth:.1,bevelEnabled:!0,bevelThickness:.025,bevelSize:.012,bevelSegments:4,curveSegments:10});n.translate(0,.012,-.05),n.computeVertexNormals();const t=new Us,e=.41,i=.285,s=.1,r=.08;t.moveTo(-e/2,i),t.lineTo(e/2,i),t.lineTo(e/2,s+r),t.quadraticCurveTo(e/2,s,e/2-r,s),t.lineTo(-e/2+r,s),t.quadraticCurveTo(-e/2,s,-e/2,s+r),t.closePath();const o=new So(t,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:10});o.translate(0,0,.078);const a=new Ls(.1,.016,8,28,Math.PI);return ha={body:n,flap:o,handle:a},ha}function Fw(n,t){const{body:e,flap:i,handle:s}=Nw(),r={chocolate:ie.brooklyn,chalk:ie.chalk,black:ie.black,saddle:ie.saddle,blush:ie.blush},o=bo(n==="signature"?ie.brooklyn:r[n],t,.42),a=n==="signature"?Yh(3,5.1):o,l=es(),c=new Le;c.add(new Ct(e,a)),c.add(new Ct(i,o));const h=new Ct(new se(.41,.014,.17),o);h.position.set(0,.286,0),c.add(h);const u=new Ct(new se(.075,.035,.012),l);u.position.set(0,.125,.1),c.add(u);const f=new Ct(new Ls(.016,.006,6,16),l);f.position.set(0,.125,.108),c.add(f);const d=new Ct(s,o);d.position.set(0,.29,0),d.scale.z=.6,c.add(d);for(const g of[-1,1]){const _=new Ct(new Ls(.014,.005,6,12),l);_.position.set(g*.1,.295,0),c.add(_)}return c.traverse(g=>{g.castShadow=!0,g.receiveShadow=!0}),c}const xe=3.2,de=2.6,Fe=3.4,ba=Fe-.12,ua=ba-.08,ki=.5,sn={x:-1.15,z:.85},fa={minX:-1.35,maxX:1.35,minZ:-1,maxZ:1},be={minX:-xe/2,maxX:-.7,minZ:.4,maxZ:de/2},Qf=1.15,td=9.8,da=[0,1,2].map(n=>n*Math.PI*2/3+Math.PI/6),Hi=1.15,Mi=.08,Ow=n=>.09+.3*Math.sin(n)+.2*Math.sin(n-.75);function ed(n){let t=0,e=1.4;for(let i=0;i<24;i++){const s=(t+e)/2;Ow(s)<n?t=s:e=s}return(t+e)/2}const ym=3;function nd(n){return n>=6?99:n>=4?.9:n>=ym?.55:0}const id={title:"ANGIE 31",subtitle:"EST. 1995  ·  LIMITED EDITION"},zr=[{name:"FRONT",yaw:0,pitch:.4},{name:"SIDE",yaw:Math.PI/2,pitch:.35},{name:"TOP",yaw:0,pitch:1.42}],sd=new D,Br=new si,pa=new En;class zw{constructor(t,e){mt(this,"renderer");mt(this,"scene",new Fh);mt(this,"camera",new hn(42,1,.1,100));mt(this,"clock",new gm);mt(this,"tweener",new vm);mt(this,"raf",0);mt(this,"resizeObserver");mt(this,"disposed",!1);mt(this,"camTarget",new D(0,1.55,0));mt(this,"camDist",0);mt(this,"tanV",Math.tan(gn.degToRad(21)));mt(this,"tanH",Math.tan(gn.degToRad(21)));mt(this,"yaw",zr[0].yaw);mt(this,"pitch",zr[0].pitch);mt(this,"viewIndex",0);mt(this,"drag",null);mt(this,"roofParts",[]);mt(this,"x",sn.x);mt(this,"z",sn.z);mt(this,"moveX",0);mt(this,"moveZ",0);mt(this,"velX",0);mt(this,"velZ",0);mt(this,"cableLen",ki);mt(this,"prongs",[Mi,Mi,Mi]);mt(this,"carriage",new Le);mt(this,"bridge");mt(this,"cable");mt(this,"head",new Le);mt(this,"hinges",[]);mt(this,"prongSegments",[]);mt(this,"physics",null);mt(this,"giftInChute",!1);mt(this,"hub",new D);mt(this,"prevHub",new D);mt(this,"hubVel",new D);mt(this,"prevHubVel",new D);mt(this,"ring");mt(this,"laser");mt(this,"raycaster",new ww);mt(this,"grain",za());mt(this,"prizes",[]);mt(this,"gift");mt(this,"marker");mt(this,"bulbs",[]);mt(this,"grip",null);mt(this,"falling",[]);mt(this,"settling",0);mt(this,"busy",!1);mt(this,"attempts",0);mt(this,"giftFails",0);mt(this,"elapsed",0);mt(this,"loop",()=>{var u;if(this.disposed)return;this.raf=requestAnimationFrame(this.loop);const t=Math.min(this.clock.getDelta(),.05);this.elapsed+=t;const e=!this.busy,i=Math.cos(this.yaw),s=Math.sin(this.yaw),r=this.moveX*i+this.moveZ*s,o=-this.moveX*s+this.moveZ*i,a=Math.hypot(r,o)||1,l=e?r/Math.max(a,1)*Qf:0,c=e?o/Math.max(a,1)*Qf:0;this.velX=Zt(this.velX,l,.25),this.velZ=Zt(this.velZ,c,.25),e&&(this.x=Rn(this.x+this.velX*t,fa.minX,fa.maxX),this.z=Rn(this.z+this.velZ*t,fa.minZ,fa.maxZ)),this.tweener.update(t),this.syncClaw(),this.physics&&(this.head.updateMatrixWorld(!0),this.physics.syncClaw(this.head),this.physics.step(t),!this.giftInChute&&this.gift.obj.position.y<-.45&&(this.giftInChute=!0,this.physics.remove(this.gift),this.gift.obj.visible=!1,this.busy||this.celebrate())),this.prevHubVel.copy(this.hubVel),t>0&&this.hubVel.copy(this.hub).sub(this.prevHub).divideScalar(t),this.prevHub.copy(this.hub),this.updateGrip(t),this.updateFalling(t),this.updateAimAid();const h=this.gift.obj;this.marker.visible=h.visible&&((u=this.grip)==null?void 0:u.prize)!==this.gift&&!this.isFalling(this.gift),this.marker.position.set(h.position.x,h.position.y+.95+Math.sin(this.elapsed*3)*.08,h.position.z),this.marker.rotation.y+=t*2,this.bulbs.forEach((f,d)=>{const g=(Math.floor(this.elapsed*6)+d)%3===0;f.material.emissiveIntensity=g?2.2:.25}),this.updateCamera(),this.renderer.render(this.scene,this.camera)});this.container=t,this.emit=e;const i=new nm({antialias:!0});i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.type=Sh,i.toneMapping=bh,i.toneMappingExposure=1.05,i.domElement.style.display="block",i.domElement.style.width="100%",i.domElement.style.height="100%",i.domElement.style.touchAction="none",t.appendChild(i.domElement),this.renderer=i;const s=new Na(i);this.scene.environment=s.fromScene(new _m,.04).texture,this.scene.environmentIntensity=.55,s.dispose(),this.scene.background=new Jt("#1c110c"),this.buildLights(),this.buildMachine(),this.buildClaw(),this.buildAimAid(),this.buildPrizes(),Ie.clawPhysics&&this.setupPhysics(),this.bindDrag(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),this.resize(),this.loop()}setMove(t,e){this.moveX=t,this.moveZ=e}cycleView(){this.viewIndex=(this.viewIndex+1)%zr.length;const t=zr[this.viewIndex],e=this.yaw,i=this.pitch;let s=(t.yaw-e)%(Math.PI*2);return s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2),this.tweener.tween(.6,r=>{this.yaw=e+s*r,this.pitch=Zt(i,t.pitch,r)}),t.name}get viewName(){return zr[this.viewIndex].name}async grab(){if(this.busy||this.disposed)return;if(this.physics)return this.grabPhysics();this.setBusy(!0),this.attempts++,this.emit({type:"attempt",count:this.attempts});const t=this.tweener;let e=this.findPrizeNear(this.x,this.z,.33);const i=Math.hypot(this.gift.obj.position.x-this.x,this.gift.obj.position.z-this.z);this.gift.obj.visible&&!this.isFalling(this.gift)&&i<nd(this.attempts)&&(e=this.gift);const s=e===this.gift,r=s&&this.attempts>=ym,o=e?r?"win":!s||this.giftFails===0?"slipRise":"slipTravel":null;ce.drop(),await t.tween(.3,v=>this.setProngs(Zt(Mi,Hi,v)));const a=this.x,l=this.z,c=e?e.obj.position.x:this.x,h=e?e.obj.position.z:this.z,u=e?e.restY+e.centerOffset+e.grabOffset:.62,f=ua-u;await t.tween(.5+(f-ki)*.55,v=>{this.cableLen=Zt(ki,f,v),this.x=Zt(a,c,v),this.z=Zt(l,h,v)}),ce.clamp();const d=e?this.holdAngles(e):da.map(()=>Mi);if(await t.tween(.35,v=>d.forEach((N,P)=>this.prongs[P]=Zt(Hi,N,v))),e){const v=o==="win"?.04:o==="slipTravel"?.1:.2;this.grip=this.makeGrip(e,v)}await t.wait(.3);const g=new Set,_=(v,N,P)=>{N&&!g.has(v)&&(g.add(v),P())};await t.tween(1.15,v=>{this.cableLen=Zt(f,ki,v),o==="slipRise"&&(_("jolt1",v>.12,()=>this.jolt(.035,.9)),_("jolt2",v>.38,()=>{this.jolt(.04,1.4),this.loosen(.1,.35)}),_("drop",v>.6,()=>this.release())),o==="slipTravel"&&_("jolt1",v>.85,()=>this.jolt(.02,.5))});const m=this.x,p=this.z,b=Math.hypot(sn.x-m,sn.z-p);await t.tween(.5+b*.55,v=>{this.x=Zt(m,sn.x,v),this.z=Zt(p,sn.z,v),o==="slipTravel"&&(_("jolt2",v>.22,()=>{this.jolt(.035,1.2),this.loosen(.07,.3)}),_("jolt3",v>.4,()=>this.jolt(.03,1)),_("drop",v>.52,()=>this.release()))}),this.grip&&o!=="win"&&this.release();const M=[...this.prongs];if(await t.tween(.3,v=>M.forEach((N,P)=>this.prongs[P]=Zt(N,Hi,v))),this.grip&&(this.release(!0),await t.wait(.6)),await t.tween(.3,v=>this.setProngs(Zt(Hi,Mi,v))),r){ce.win(),this.emit({type:"message",text:Ie.script.win,tone:"win"}),await t.wait(.6),this.emit({type:"won"});return}for(ce.fail(),s&&this.giftFails++;(this.falling.length||this.settling)&&!this.disposed;)await t.wait(.1);this.setBusy(!1)}setupPhysics(){this.setBusy(!0),cd(()=>import("./clawPhysics-_5PPFlkA.js"),[]).then(async({ClawPhysics:t,initPhysics:e})=>{if(await e(),this.disposed)return;this.head.updateMatrixWorld(!0);const i=new t({w:xe,d:de,h:Fe},be,.35,this.head,this.prongSegments);for(const s of this.prizes)i.addPrize(s,{blockedByLid:!0});i.onLand=(s,r)=>{r>1.5&&ce.thud()},this.physics=i,this.setBusy(!1)}).catch(()=>this.setBusy(!1))}async celebrate(){this.setBusy(!0),ce.win(),this.emit({type:"message",text:Ie.script.win,tone:"win"}),await this.tweener.wait(.6),this.emit({type:"won"})}descentHubY(t,e){let i=0;const s=new Er;for(const r of this.prizes){if(!r.obj.visible)continue;s.setFromObject(r.obj);const o=.16;t>s.min.x-o&&t<s.max.x+o&&e>s.min.z-o&&e<s.max.z+o&&(i=Math.max(i,s.max.y))}return Math.max(.58,i+.1)}async grabPhysics(){const t=this.physics;this.setBusy(!0),this.attempts++,this.emit({type:"attempt",count:this.attempts});const e=this.tweener;let i=this.x,s=this.z;const r=this.gift.obj.visible?t.centerOf(this.gift):null;r&&Math.hypot(r.x-this.x,r.z-this.z)<nd(this.attempts)&&(i=r.x,s=r.z),ce.drop(),await e.tween(.3,E=>this.setProngs(Zt(Mi,Hi,E)));const o=this.descentHubY(i,s),a=ua-o,l=this.x,c=this.z;await e.tween(.5+(a-ki)*.55,E=>{this.cableLen=Zt(ki,a,E),this.x=Zt(l,i,E),this.z=Zt(c,s,E)}),ce.clamp();const h=[!1,!1,!1],u=[[],[],[]];await e.tween(.6,E=>{for(let U=0;U<3;U++){if(h[U])continue;const B=[...t.touching(U*2),...t.touching(U*2+1)];B.length?(h[U]=!0,u[U]=B):this.prongs[U]=Zt(Hi,Mi,E)}},ne.linear);let f=null,d=1/0;for(const E of this.prizes){if(!E.obj.visible)continue;const U=t.centerOf(E);if(!U)continue;const B=u.filter(q=>q.includes(E)).length,H=Math.hypot(U.x-this.x,U.z-this.z);(B>=2&&H<Math.max(E.half.x,E.half.z)+.12||B>=1&&H<Math.min(E.half.x,E.half.z)+.08)&&H<d&&(d=H,f=E)}let g=!1;if(!f)for(const E of this.prizes){const U=E.obj.visible?t.centerOf(E):null;if(!U||!u.some(H=>H.includes(E)))continue;const B=Math.hypot(U.x-this.x,U.z-this.z);B<Math.max(E.half.x,E.half.z)+.15&&B<d&&(d=B,f=E,g=!0)}if(f){const E=[...this.prongs];await e.tween(.12,U=>E.forEach((B,H)=>this.prongs[H]=h[H]?B-.03*U:B)),t.attach(f)}await e.wait(.3);const _=f===this.gift,m=_&&this.giftFails>0,p=this.x,b=this.z,M=.6+Math.hypot(sn.x-p,sn.z-b)*.6,v=(E,U)=>E<be.maxX+.75&&U>be.minZ-.75;let N=1;for(let E=0;E<=1;E+=.01){const U=ne.inOut(E);if(v(Zt(p,sn.x,U),Zt(b,sn.z,U))){N=E;break}}const P=.6;let L=null;if(g&&f!==this.gift)L={phase:"rise",u:.12+Math.random()*.2};else if(f&&!m){const U=Math.min(_?.45:.75,N-P/M);L=U>.12&&Math.random()<.6?{phase:"travel",u:.12+Math.random()*(U-.12)}:{phase:"top",u:0}}let A=!1;const S=()=>{if(A||!t.holding)return;A=!0;const E=this.prongSegments[Math.floor(Math.random()*3)*2+1].localToWorld(new D(0,-.1,0));t.loosen(E),ce.slip(),e.wait(.3+Math.random()*.2).then(()=>{t.holding&&t.detach()})};for(await e.tween(1.2,E=>{this.cableLen=Zt(a,ki,E),(L==null?void 0:L.phase)==="rise"&&E>L.u&&S()}),await e.tween(.4,E=>{this.cableLen=ki+Math.sin(E*Math.PI*2)*.03*(1-E),(L==null?void 0:L.phase)==="top"&&E>.15&&S()},ne.linear);A&&t.holding;)await e.wait(.05);await e.tween(M,E=>{const U=ne.inOut(E);this.x=Zt(p,sn.x,U),this.z=Zt(b,sn.z,U),(L==null?void 0:L.phase)==="travel"&&E>L.u&&S(),!m&&v(this.x,this.z)&&S()},ne.linear);const y=[...this.prongs];if(t.holding&&(m?t.dropIntoChute():t.detach()),await e.tween(.3,E=>y.forEach((U,B)=>this.prongs[B]=Zt(U,Hi,E))),m)for(let E=0;E<30&&!this.giftInChute;E++)await e.wait(.1);if(await e.tween(.3,E=>this.setProngs(Zt(Hi,Mi,E))),this.giftInChute)return this.celebrate();ce.fail();for(let E=0;E<40&&!t.settled();E++)await e.wait(.1);_&&this.giftFails===0&&(this.giftFails++,t.setBlockedByLid(this.gift,!1)),this.setBusy(!1)}dispose(){var t,e;this.disposed=!0,(t=this.physics)==null||t.dispose(),cancelAnimationFrame(this.raf),this.resizeObserver.disconnect(),this.scene.traverse(i=>{const s=i;s.geometry&&s.geometry.dispose();const r=s.material;(Array.isArray(r)?r:r?[r]:[]).forEach(a=>{var c,h,u;const l=a;(c=l.map)==null||c.dispose(),(h=l.emissiveMap)==null||h.dispose(),(u=l.bumpMap)==null||u.dispose(),a.dispose()})}),(e=this.scene.environment)==null||e.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}setBusy(t){this.busy=t,this.emit({type:"busy",busy:t})}setProngs(t){this.prongs.fill(t)}isFalling(t){return this.falling.some(e=>e.prize===t)}findPrizeNear(t,e,i){let s=null,r=i;for(const o of this.prizes){if(!o.obj.visible||this.isFalling(o))continue;const a=Math.hypot(o.obj.position.x-t,o.obj.position.z-e);a<r&&(s=o,r=a)}return s}holdAngles(t){if(t.shape==="sphere")return da.map(()=>ed(t.size*.82));const e=pa.setFromQuaternion(t.obj.quaternion,"YXZ").y;return da.map(i=>{const s=Math.cos(i),r=-Math.sin(i),o=s*Math.cos(e)-r*Math.sin(e),a=s*Math.sin(e)+r*Math.cos(e),l=t.depth??t.size,c=1/Math.max(Math.abs(o)/t.size,Math.abs(a)/l);return ed(c+.015)})}makeGrip(t,e){const i=Math.random()*Math.PI*2;return{prize:t,baseQuat:t.obj.quaternion.clone(),slip:0,slipTarget:0,tx:0,tz:0,vx:0,vz:0,bx:Math.cos(i)*e,bz:Math.sin(i)*e}}jolt(t,e){const i=this.grip;if(!i)return;i.slipTarget+=t;const s=Math.hypot(i.bx,i.bz)||1;i.vx+=i.bx/s*e,i.vz+=i.bz/s*e,i.bx*=1.35,i.bz*=1.35,ce.jolt();const r=[...this.prongs];this.tweener.tween(.18,o=>r.forEach((a,l)=>this.prongs[l]=a+Math.sin(o*Math.PI)*.06),ne.linear)}loosen(t,e){const i=[...this.prongs];this.tweener.tween(e,s=>i.forEach((r,o)=>this.prongs[o]=r+t*s))}release(t=!1){const e=this.grip;if(!e)return;this.grip=null;const i=e.prize.grabOffset+e.slip,s=this.hubVel.clone();s.x+=i*Math.cos(e.tz)*e.vz*.6,s.z+=-i*Math.cos(e.tx)*e.vx*.6;const r=new D(e.vx*.8+(Math.random()-.5)*2.5,(Math.random()-.5)*3,e.vz*.8+(Math.random()-.5)*2.5);if(t&&r.multiplyScalar(.3),this.falling.push({prize:e.prize,vel:s,spin:r,bounces:0,intoChute:t}),!t){ce.slip();const o=[...this.prongs];this.tweener.tween(.2,a=>o.forEach((l,c)=>this.prongs[c]=l+.18*a),ne.out)}}updateGrip(t){const e=this.grip;if(!e||t<=0)return;const i=e.prize.grabOffset+e.slip,s=td/i,r=Rn((this.hubVel.x-this.prevHubVel.x)/t,-20,20),o=Rn((this.hubVel.z-this.prevHubVel.z)/t,-20,20);e.vz+=(-s*(e.tz-e.bz)-2.2*e.vz-r*.6/i)*t,e.vx+=(-s*(e.tx-e.bx)-2.2*e.vx+o*.6/i)*t,e.tz=Rn(e.tz+e.vz*t,-.55,.55),e.tx=Rn(e.tx+e.vx*t,-.55,.55),e.slip=Zt(e.slip,e.slipTarget,1-Math.exp(-t*18)),this.placeGripped()}placeGripped(){const t=this.grip;if(!t)return;const e=t.prize,i=e.grabOffset+t.slip;Br.setFromEuler(pa.set(t.tx,0,t.tz));const s=sd.set(0,-i,0).applyQuaternion(Br).add(this.hub);e.obj.position.copy(s).add(new D(0,-e.centerOffset,0).applyQuaternion(Br)),e.obj.quaternion.copy(Br).multiply(t.baseQuat)}updateFalling(t){for(const e of[...this.falling]){const i=e.prize,s=i.obj.position;if(e.vel.y-=td*t,s.addScaledVector(e.vel,t),i.obj.quaternion.multiply(Br.setFromEuler(pa.set(e.spin.x*t,e.spin.y*t,e.spin.z*t))),e.intoChute){s.y<-1.4&&(i.obj.visible=!1,this.falling.splice(this.falling.indexOf(e),1));continue}const r=i.radius;s.x<-xe/2+r&&(s.x=-xe/2+r,e.vel.x=Math.abs(e.vel.x)*.4),s.x>xe/2-r&&(s.x=xe/2-r,e.vel.x=-Math.abs(e.vel.x)*.4),s.z<-de/2+r&&(s.z=-de/2+r,e.vel.z=Math.abs(e.vel.z)*.4),s.z>de/2-r&&(s.z=de/2-r,e.vel.z=-Math.abs(e.vel.z)*.4),this.pushOutOfChute(s,e.vel),s.y<=i.restY&&(s.y=i.restY,e.vel.y<-1&&e.bounces<2?(e.vel.y*=-.3,e.vel.x*=.35,e.vel.z*=.35,e.spin.multiplyScalar(.45),e.bounces++,ce.thud()):(this.falling.splice(this.falling.indexOf(e),1),this.settle(i,e.vel)))}}pushOutOfChute(t,e){const s=be.maxX+.3,r=be.minZ-.3;t.x<s&&t.z>r&&(s-t.x<t.z-r?(t.x=s,e&&(e.x=Math.abs(e.x)*.4)):(t.z=r,e&&(e.z=-Math.abs(e.z)*.4)))}settle(t,e){const i=t.obj.position,s=i.clone(),r=i.clone();r.x+=e.x*.08,r.z+=e.z*.08;for(let h=0;h<3;h++){for(const u of this.prizes){if(u===t||!u.obj.visible||this.isFalling(u))continue;const f=r.x-u.obj.position.x,d=r.z-u.obj.position.z,g=Math.hypot(f,d)||.001,_=(t.radius+u.radius)*.92;g<_&&(r.x+=f/g*(_-g),r.z+=d/g*(_-g))}r.x=Rn(r.x,-xe/2+t.radius,xe/2-t.radius),r.z=Rn(r.z,-de/2+t.radius,de/2-t.radius),this.pushOutOfChute(r)}const o=t.obj.quaternion.clone(),a=pa.setFromQuaternion(o,"YXZ").y,l=t.shape==="box"?Math.round(a/(Math.PI/2))*(Math.PI/2):a,c=new si().setFromEuler(new En(0,l,0));this.settling++,this.tweener.tween(.4,h=>{i.set(Zt(s.x,r.x,h),t.restY,Zt(s.z,r.z,h)),t.obj.quaternion.slerpQuaternions(o,c,h)},ne.out).then(()=>this.settling--)}buildLights(){this.scene.add(new pm("#fff1e0","#3a2418",.75));const t=new mm("#fff3e2",2.4);t.position.set(.4,9,1.2),t.target.position.set(0,0,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-2.4,t.shadow.camera.right=2.4,t.shadow.camera.top=2.4,t.shadow.camera.bottom=-2.4,t.shadow.camera.near=1,t.shadow.camera.far=14,t.shadow.bias=-8e-4,t.shadow.radius=4,this.scene.add(t,t.target);const e=new dr("#ffb36b",16,12);e.position.set(-3.5,2.5,3);const i=new dr("#ffe3c4",10,12);i.position.set(3.5,3,2.5),this.scene.add(e,i)}buildMachine(){const t=this.grain,e=Yh(3.6,2.6),i=bo(ie.chocolate,t,.42),s=bo("#c8b195",t,.8),r=es(),o=new he({color:"#fff8ee",roughness:.05,metalness:0,transparent:!0,opacity:.08,side:Sn,depthWrite:!1}),a=(A,S,y,E,U,B=!1)=>{const H=new Ct(A,S);return H.position.set(y,E,U),H.receiveShadow=!0,H.castShadow=B,this.scene.add(H),H},l=a(new He(40,40),new he({color:"#24160f",roughness:.85}),0,-1.7,0);l.rotation.x=-Math.PI/2,a(new se(xe+.5,1.58,de+.5),e,0,-.85,0),a(new se(xe+.56,.12,de+.56),i,0,-.07,0),a(new se(xe+.6,.025,de+.6),r,0,-.14,0),a(new se(xe+.6,.14,de+.6),i,0,-1.63,0),a(new se(xe+.62,.025,de+.62),r,0,-1.55,0),a(new se(.9,.6,.04),i,sn.x,-.8,de/2+.26),a(new se(.98,.04,.06),r,sn.x,-.48,de/2+.27),a(new se(.98,.04,.06),r,sn.x,-1.12,de/2+.27);const c=a(new He(xe,de),s,0,.002,0);c.rotation.x=-Math.PI/2;const h=be.maxX-be.minX,u=be.maxZ-be.minZ,f=a(new He(h,u),new bn({color:"#0c0705"}),(be.minX+be.maxX)/2,.004,(be.minZ+be.maxZ)/2);f.rotation.x=-Math.PI/2;const d=new he({color:"#ffffff",transparent:!0,opacity:.3,roughness:.1,depthWrite:!1});a(new se(.03,.35,u),d,be.maxX,.175,(be.minZ+be.maxZ)/2),a(new se(h,.35,.03),d,(be.minX+be.maxX)/2,.175,be.minZ),a(new se(.04,.03,u),r,be.maxX,.35,(be.minZ+be.maxZ)/2),a(new se(h,.03,.04),r,(be.minX+be.maxX)/2,.35,be.minZ);for(const A of[-1,1])for(const S of[-1,1])a(new Gn(.06,.06,Fe,16),r,A*(xe/2+.08),Fe/2,S*(de/2+.08));const g=a(new He(xe,Fe),o,0,Fe/2,-de/2-.02),_=a(new He(de,Fe),o,-xe/2-.02,Fe/2,0);_.rotation.y=Math.PI/2;const m=a(new He(de,Fe),o,xe/2+.02,Fe/2,0);m.rotation.y=-Math.PI/2;const p=a(new He(xe,Fe),o.clone(),0,Fe/2,de/2+.02);p.material.opacity=.05;const b=new bn({color:"#ffffff",transparent:!0,opacity:.1,depthWrite:!1});for(const[A,S]of[[.9,.22],[1.25,.07]]){const y=a(new He(S,Fe*1.1),b,A,Fe/2,de/2+.03);y.rotation.z=.35,y.scale.y=.85}[g,_,m,p].forEach(A=>A.receiveShadow=!1),this.roofParts.push(a(new se(xe+.5,.3,de+.5),i,0,Fe+.15,0)),this.roofParts.push(a(new se(xe+.56,.035,de+.56),r,0,Fe+.01,0));const M=this.makeSignTexture(),v=new he({map:M,emissive:"#ffffff",emissiveMap:M,emissiveIntensity:.35,roughness:.5}),N=a(new se(xe+.5,.8,.16),[i,i,i,i,v,i],0,Fe+.7,de/2+.1);N.receiveShadow=!1,this.roofParts.push(N),this.roofParts.push(a(new se(xe+.56,.03,.2),r,0,Fe+1.11,de/2+.1));const P=new fr(.04,12,8),L=14;for(let A=0;A<L;A++){const S=-xe/2-.15+(xe+.3)*A/(L-1);for(const y of[Fe+.33,Fe+1.07]){const E=a(P,new he({color:"#fff0d0",emissive:"#ffc87a",emissiveIntensity:1}),S,y,de/2+.2);E.receiveShadow=!1,this.bulbs.push(E),this.roofParts.push(E)}}for(const A of[-1,1])a(new se(.08,.08,de),r,A*(xe/2-.05),ba+.08,0)}makeSignTexture(){const t=document.createElement("canvas");t.width=1024,t.height=256;const e=t.getContext("2d"),i=new dn(t);i.colorSpace=we,i.anisotropy=4;const s=e.createImageData(1024,256);for(let r=0;r<s.data.length;r+=4){const o=(Math.random()-.5)*16;s.data[r]=58+o,s.data[r+1]=29+o*.6,s.data[r+2]=18+o*.4,s.data[r+3]=255}return ns(()=>{e.putImageData(s,0,0);const r=e.createRadialGradient(512,128,60,512,128,560);r.addColorStop(0,"rgba(255, 220, 170, 0.08)"),r.addColorStop(1,"rgba(0, 0, 0, 0.35)"),e.fillStyle=r,e.fillRect(0,0,1024,256),e.setLineDash([14,10]),e.strokeStyle="rgba(234, 209, 147, 0.6)",e.lineWidth=3,e.strokeRect(22,22,980,212),e.setLineDash([]);const o=e.createLinearGradient(0,50,0,170);o.addColorStop(0,ie.brassLight),o.addColorStop(.55,ie.brass),o.addColorStop(1,"#9c7a3c"),e.fillStyle=o,e.textAlign="center",e.textBaseline="middle",e.letterSpacing="4px",e.font=`700 92px ${ci}`,Po(e,id.title,514,108,1.45,900),e.letterSpacing="14px",e.font=`600 28px ${ci}`,e.fillStyle="rgba(234, 209, 147, 0.85)",e.fillText(id.subtitle,518,192),i.needsUpdate=!0}),i}buildClaw(){const t=es(),e=new he({color:ie.chocolate,roughness:.3,metalness:.15});this.bridge=new Ct(new se(xe,.07,.1),t),this.bridge.position.y=ba+.08,this.bridge.castShadow=!0,this.scene.add(this.bridge);const i=new Ct(new se(.28,.16,.28),e);i.castShadow=!0,this.carriage.add(i),this.scene.add(this.carriage),this.cable=new Ct(new Gn(.012,.012,1,8),new he({color:"#4a3a2c",metalness:.7,roughness:.4})),this.cable.castShadow=!0,this.scene.add(this.cable);const s=new Ct(new Gn(.1,.13,.14,24),e);s.castShadow=!0,this.head.add(s);const r=new Ct(new Ls(.115,.012,8,32),t);r.rotation.x=Math.PI/2,r.position.y=-.05,this.head.add(r);const o=new Ct(new fr(.06,16,10),t);o.position.y=.08,this.head.add(o);for(const a of da){const l=new Le;l.rotation.y=a,this.head.add(l);const c=new Le;c.position.set(.09,-.06,0),l.add(c);const h=new Ct(new se(.035,.3,.06),t);h.position.y=-.15,h.castShadow=!0,c.add(h),this.prongSegments.push(h);const u=new Le;u.position.y=-.3,u.rotation.z=-.75,c.add(u);const f=new Ct(new fr(.03,10,8),t);u.add(f);const d=new Ct(new se(.03,.2,.055),t);d.position.y=-.1,d.castShadow=!0,u.add(d),this.prongSegments.push(d),this.hinges.push(c)}this.scene.add(this.head)}buildAimAid(){const t=new bn({color:ie.chocolate,transparent:!0,opacity:.85,depthTest:!1}),e=new bn({color:ie.brassLight,transparent:!0,opacity:.95,depthTest:!1});this.ring=new Le;const i=[[new Oa(.141,.159,64),t,10],[new Oa(.145,.155,64),e,11],[new vo(.022,20),t,10],[new vo(.016,20),e,11]];for(const[s,r,o]of i){const a=new Ct(s,r);a.rotation.x=-Math.PI/2,a.renderOrder=o,this.ring.add(a)}this.scene.add(this.ring),this.laser=new Ct(new Gn(.007,.007,1,6),new bn({color:ie.brass,transparent:!0,opacity:.55,depthWrite:!1})),this.scene.add(this.laser)}buildPrizes(){const t=Mm(.56);t.group.position.set(.55,0,-.3),t.group.traverse(r=>r.castShadow=!0),this.scene.add(t.group),this.gift={obj:t.group,restY:0,centerOffset:t.height/2,grabOffset:.56,shape:"box",size:.56*1.06/2,radius:.34,isGift:!0,half:new D(.56/2+.56*.03,t.height/2,.56/2+.56*.03)},this.prizes.push(this.gift),this.marker=new Ct(new Vh(.08),new he({color:ie.brass,metalness:.9,roughness:.2,emissive:"#7a5a20",emissiveIntensity:.5})),this.marker.scale.y=1.5,this.scene.add(this.marker);const e=["chocolate","signature","chalk","black","saddle","blush"],i=["signature","blush","chalk","saddle","black","chocolate"];let s=0;for(let r=-1;r<=1.001;r+=.5)for(let o=-1.32;o<=1.33;o+=.528){const a=o+(Math.random()-.5)*.06,l=r+(Math.random()-.5)*.06;if(a<be.maxX+.2&&l>be.minZ-.2||Math.hypot(a-.55,l+.3)<.58)continue;const c=s++;if(c%2===0){const h=Dw(e[c/2%e.length],this.grain);h.position.set(a,0,l),h.rotation.y=(Math.random()-.5)*.9+(Math.random()<.25?Math.PI:0),this.scene.add(h),this.prizes.push({obj:h,restY:0,centerOffset:tr.bodyH/2,grabOffset:.6,shape:"box",size:tr.hx,depth:tr.hz,radius:.26,isGift:!1,half:new D(tr.hx*.92,tr.bodyH/2,tr.hz)})}else{const h=Fw(i[(c-1)/2%i.length],this.grain);h.position.set(a,0,l),h.rotation.y=(Math.random()-.5)*.9+(Math.random()<.25?Math.PI:0),this.scene.add(h),this.prizes.push({obj:h,restY:0,centerOffset:nr.bodyH/2,grabOffset:.42,shape:"box",size:nr.hx,depth:nr.hz,radius:.24,isGift:!1,half:new D(nr.hx,nr.bodyH/2,nr.hz)})}}}bindDrag(){const t=this.renderer.domElement;t.addEventListener("pointerdown",i=>{this.drag={x:i.clientX,y:i.clientY,id:i.pointerId},t.setPointerCapture(i.pointerId)}),t.addEventListener("pointermove",i=>{!this.drag||this.drag.id!==i.pointerId||(this.yaw-=(i.clientX-this.drag.x)*.008,this.pitch=Rn(this.pitch+(i.clientY-this.drag.y)*.005,.05,1.45),this.drag.x=i.clientX,this.drag.y=i.clientY)});const e=i=>{var s;((s=this.drag)==null?void 0:s.id)===i.pointerId&&(this.drag=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}resize(){const t=this.container.clientWidth,e=this.container.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.tanV=Math.tan(gn.degToRad(this.camera.fov/2)),this.tanH=this.tanV*this.camera.aspect,this.camera.updateProjectionMatrix())}fitDistance(){const e=(Math.abs(Math.cos(this.yaw))*(xe+.5)+Math.abs(Math.sin(this.yaw))*(de+.5))/2+.6;return Math.max(3/this.tanV,e/this.tanH)+de/2}updateCamera(){const t=this.camera;this.camDist=this.camDist?Zt(this.camDist,this.fitDistance(),.12):this.fitDistance();const e=this.camDist;t.position.set(this.camTarget.x+Math.sin(this.yaw)*Math.cos(this.pitch)*e,this.camTarget.y+Math.sin(this.pitch)*e,this.camTarget.z+Math.cos(this.yaw)*Math.cos(this.pitch)*e),t.lookAt(this.camTarget);const i=this.pitch<.95;for(const s of this.roofParts)s.visible=i}syncClaw(){this.carriage.position.set(this.x,ba,this.z),this.bridge.position.z=this.z,this.cable.position.set(this.x,ua-this.cableLen/2,this.z),this.cable.scale.y=this.cableLen,this.hub.set(this.x,ua-this.cableLen,this.z),this.head.position.copy(this.hub);const t=this.grip?this.grip.tx*.45:0,e=this.grip?this.grip.tz*.45:0;this.head.rotation.z=Zt(this.head.rotation.z,-this.velX*.12+e,.2),this.head.rotation.x=Zt(this.head.rotation.x,this.velZ*.12+t,.2),this.hinges.forEach((i,s)=>i.rotation.z=this.prongs[s])}updateAimAid(){const t=!this.busy;if(this.ring.visible=t,this.laser.visible=t,!t)return;this.raycaster.set(sd.set(this.x,Fe,this.z),new D(0,-1,0));const e=this.prizes.filter(l=>l.obj.visible).map(l=>l.obj),i=this.raycaster.intersectObjects(e,!0)[0],s=i?i.point.y:0;this.ring.position.set(this.x,s+.01,this.z);const r=this.hub.y-.45,o=Math.max(r-s,.01);this.laser.position.set(this.x,s+o/2,this.z),this.laser.scale.y=o;const a=1+Math.sin(this.elapsed*6)*.08;this.ring.scale.setScalar(a)}}const Bw={class:"claw"},kw={class:"hud"},Hw={class:"badge"},Vw={class:"panel leather-panel"},Gw={class:"dpad"},Ww=["disabled","aria-label","onPointerdown","onPointerup","onPointercancel","onLostpointercapture"],Xw=["disabled"],qw={key:0,class:"win-overlay"},Yw={class:"win-est"},jw={class:"win-title brass-text"},$w=Ao({__name:"ClawView",emits:["won"],setup(n,{emit:t}){const e=t,i=[{dir:"up",rotate:0},{dir:"left",rotate:-90},{dir:"right",rotate:90},{dir:"down",rotate:180}],s=mn(),r=mn(!1),o=mn(!1),a=mn(0),l=mn(""),c=mn("info"),h=mn(0),u=mn("FRONT"),f=new Set;let d=null;function g(A,S){l.value=A,c.value=S,h.value++}function _(A){switch(A.type){case"busy":r.value=A.busy;break;case"attempt":a.value=A.count;break;case"message":g(A.text,A.tone);break;case"won":o.value=!0,setTimeout(()=>e("won"),2200);break}}function m(){const A=(f.has("right")?1:0)-(f.has("left")?1:0),S=(f.has("down")?1:0)-(f.has("up")?1:0);d==null||d.setMove(A,S)}function p(A,S){var y,E;lr(),(E=(y=S.currentTarget).setPointerCapture)==null||E.call(y,S.pointerId),f.add(A),Ts(),ce.click(),m()}function b(A){f.delete(A),m()}function M(){r.value||o.value||(lr(),Ts(),f.clear(),m(),l.value="",d==null||d.grab())}function v(){lr(),Ts(),ce.click(),d&&(u.value=d.cycleView())}const N={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};function P(A){const S=N[A.key];if(S){if(A.preventDefault(),r.value||A.repeat)return;f.add(S),m()}else(A.key===" "||A.key==="Enter")&&(A.preventDefault(),M())}function L(A){const S=N[A.key];S&&b(S)}return $a(()=>{d=new zw(s.value,_),window.addEventListener("keydown",P),window.addEventListener("keyup",L)}),Za(()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",L),d==null||d.dispose()}),(A,S)=>(un(),ti("main",Bw,[re("div",{ref_key:"host",ref:s,class:"stage"},null,512),re("header",kw,[re("span",Hw,[S[1]||(S[1]=re("small",null,"TRY",-1)),dc(" "+Ln(String(a.value).padStart(2,"0")),1)]),re("button",{class:"badge view-btn",onClick:v},[S[2]||(S[2]=re("svg",{viewBox:"0 0 24 24",width:"14",height:"14","aria-hidden":"true"},[re("path",{d:"M3 8h3l2-3h8l2 3h3v11H3z",fill:"none",stroke:"currentColor","stroke-width":"1.6","stroke-linejoin":"round"}),re("circle",{cx:"12",cy:"13",r:"3.5",fill:"none",stroke:"currentColor","stroke-width":"1.6"})],-1)),dc(" "+Ln(u.value),1)])]),Ve(mo,{name:"pop",mode:"out-in"},{default:pr(()=>[l.value?(un(),ti("div",{key:h.value,class:qi(["toast",c.value])},Ln(l.value),3)):ho("",!0)]),_:1}),re("section",Vw,[re("div",Gw,[(un(),ti(yn,null,X0(i,y=>re("button",{key:y.dir,class:qi(["key",y.dir]),disabled:r.value,"aria-label":y.dir,onPointerdown:mc(E=>p(y.dir,E),["prevent"]),onPointerup:E=>b(y.dir),onPointercancel:E=>b(y.dir),onLostpointercapture:E=>b(y.dir),onContextmenu:S[0]||(S[0]=mc(()=>{},["prevent"]))},[(un(),ti("svg",{viewBox:"0 0 24 24",width:"20",height:"20",style:Eo({transform:`rotate(${y.rotate}deg)`}),"aria-hidden":"true"},[...S[3]||(S[3]=[re("path",{d:"M5 15l7-7 7 7",fill:"none",stroke:"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])],4))],42,Ww)),64)),S[4]||(S[4]=re("span",{class:"dpad-center"},null,-1))]),re("button",{class:"grab",disabled:r.value,"aria-label":"grab",onClick:M},[Ve(wp,{size:86})],8,Xw)]),Ve(mo,{name:"fade"},{default:pr(()=>[o.value?(un(),ti("div",qw,[re("p",Yw,Ln(Ai(Ie).script.winOverlay.kicker),1),re("p",jw,Ln(Ai(Ie).script.winOverlay.title),1),S[5]||(S[5]=re("span",{class:"win-rule"},null,-1)),re("small",null,Ln(Ai(Ie).script.winOverlay.sub),1)])):ho("",!0)]),_:1})]))}}),Zw=Qa($w,[["__scopeId","data-v-752b9e02"]]),Pn={w:.56,h:.37},wo={w:.5,panel:.31},Sm=new D(0,-.012,.006);class Kw{constructor(){mt(this,"envelope",new Le);mt(this,"flapHinge",new Le);mt(this,"letter",new Le);mt(this,"letterTop",new Le);mt(this,"letterBottom",new Le);this.buildEnvelope(),this.buildLetter(),this.envelope.add(this.letter),this.letter.position.copy(Sm),this.setFlap(0),this.setFold(1,1)}setFlap(t){this.flapHinge.rotation.x=-t*(Math.PI+.08),this.flapHinge.position.z=gn.lerp(.02,-.005,Math.min(1,t*1.6))}setFold(t,e){this.letterTop.rotation.x=t*(Math.PI-.02),this.letterBottom.rotation.x=-e*(Math.PI-.006)}buildEnvelope(){const{w:t,h:e}=Pn,i=new he({map:Jw(),roughness:.85}),s=new he({color:"#f6efe3",roughness:.85}),r=new he({map:xm(3.6,4),roughness:.8}),o=e*.86,a=new Ct(new He(t,o),i);a.position.set(0,-e/2+o/2,.018);const l=new Ct(new He(t,e),s);l.rotation.y=Math.PI,l.position.z=-.004;const c=new Ct(new He(t*.98,e*.98),r);c.position.z=-.003,this.envelope.add(a,l,c);const h=new Us;h.moveTo(-t/2,0),h.lineTo(t/2,0),h.lineTo(.06,-e*.56),h.quadraticCurveTo(0,-e*.6,-.06,-e*.56),h.closePath();const u=new rl(h),f=u.getAttribute("uv");for(let m=0;m<f.count;m++)f.setXY(m,f.getX(m)/t+.5,f.getY(m)/e+1);const d=new Ct(u,new he({color:"#f8f2e8",roughness:.85})),g=new Ct(u,new he({map:r.map,roughness:.8,side:je}));d.position.z=6e-4,g.position.z=-6e-4,this.flapHinge.position.set(0,e/2,.02),this.flapHinge.add(d,g);const _=new Ct(new Gn(.052,.052,.01,40),[new he({color:ie.brooklyn,roughness:.5}),new he({map:Qw(),roughness:.45}),new he({color:ie.brooklyn})]);_.rotation.x=Math.PI/2,_.position.set(0,-e*.5,.008),this.flapHinge.add(_),this.envelope.add(this.flapHinge),this.envelope.traverse(m=>m.castShadow=!0)}buildLetter(){const{w:t,panel:e}=wo,i=t1(),s=new he({color:"#f9f4ea",roughness:.9,side:je}),r=new he({map:i,roughness:.9}),o=h=>{const u=new He(t,e),f=u.getAttribute("uv");for(let g=0;g<f.count;g++)f.setY(g,(2-h+f.getY(g))/3);const d=new Le;return d.add(new Ct(u,r),new Ct(u,s)),d},a=o(1),l=o(0);l.position.y=e/2,this.letterTop.position.set(0,e/2,.005),this.letterTop.add(l);const c=o(2);c.position.y=-e/2,this.letterBottom.position.set(0,-e/2,.001),this.letterBottom.add(c),this.letter.add(a,this.letterTop,this.letterBottom)}}function Jw(){const n=document.createElement("canvas");n.width=512,n.height=290;const t=n.getContext("2d");t.fillStyle="#f8f2e8",t.fillRect(0,0,512,290),t.fillStyle="#efe6d6",t.beginPath(),t.moveTo(0,290),t.lineTo(256,120),t.lineTo(512,290),t.fill(),t.strokeStyle="rgba(120, 90, 60, 0.28)",t.lineWidth=2,t.beginPath(),t.moveTo(0,0),t.lineTo(256,150),t.lineTo(512,0),t.moveTo(0,290),t.lineTo(256,120),t.lineTo(512,290),t.stroke();const e=new dn(n);return e.colorSpace=we,e}function Qw(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=new dn(n);return e.colorSpace=we,ns(()=>{t.fillStyle=ie.brooklyn,t.fillRect(0,0,128,128),t.strokeStyle="rgba(234, 209, 147, 0.6)",t.lineWidth=2,t.setLineDash([5,4]),t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.fillStyle=ie.brassLight,t.textAlign="center",t.textBaseline="middle",t.font=`700 52px ${ci}`,t.save(),t.translate(64,64),t.rotate(-Math.PI/2),Po(t,"31",0,4,1.35,80),t.restore(),e.needsUpdate=!0}),e}function t1(){const t=Math.round(1024*wo.panel*3/wo.w),e=1.5,i=document.createElement("canvas");i.width=Math.round(1024*e),i.height=Math.round(t*e);const s=i.getContext("2d"),r=new dn(i);r.colorSpace=we,r.anisotropy=8;const{to:o,body:a,from:l}=Ie.card;return ns(()=>{s.setTransform(e,0,0,e,0,0),e1(s,1024,t),r.needsUpdate=!0},o+a.join("")+l),r}function e1(n,t,e){const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#ebe0cc"),i.addColorStop(1,"#dfd1b8"),n.fillStyle=i,n.fillRect(0,0,t,e);const s=document.createElement("canvas");s.height=104,s.width=Math.round(104*qh),Xh(s.getContext("2d"),s.width,s.height,{bg:null,mark:"rgba(92, 58, 30, 0.2)"}),n.fillStyle=n.createPattern(s,"repeat"),n.fillRect(0,0,t,e),n.strokeStyle=ie.brass,n.lineWidth=3,n.strokeRect(30,30,t-60,e-60),n.setLineDash([12,9]),n.strokeStyle="rgba(58, 29, 18, 0.25)",n.lineWidth=2,n.strokeRect(46,46,t-92,e-92),n.setLineDash([]);const r=92,o=t-r*2,a=420,l=110;let c=54,h=0,u=0,f=[],d=0;for(;c>=30&&(h=c*1.7,u=c*.6,n.font=`600 ${c}px ${Ss}`,f=Ie.card.body.map(M=>n1(n,M,o)),d=f.reduce((M,v)=>M+v.length*h+u,0),!(a+d+l<=e-180));c-=2);const g=Math.max(90,(e-(a+d+l))/2),_=t/2;n.fillStyle=ie.brooklyn,i1(n,_-44,g,88,120,18),n.fill(),n.fillStyle=ie.chalk,n.beginPath(),n.arc(_,g+22,8,0,Math.PI*2),n.fill(),n.fillStyle=ie.brassLight,n.textAlign="center",n.textBaseline="middle",n.font=`700 40px ${ci}`,Po(n,"31",_,g+78,1.4,70),n.fillStyle="#7a5d24",n.font=`600 22px ${ci}`,n.letterSpacing="10px",n.fillText("EST. 1995",_+5,g+160),n.letterSpacing="0px",n.fillStyle=ie.chocolate,n.font=`700 52px ${Ss}`,n.fillText(Ie.card.to,_,g+255),n.fillStyle=ie.brass,n.fillRect(_-50,g+310,100,2),n.textAlign="left",n.textBaseline="alphabetic",n.fillStyle="#1e110a",n.font=`600 ${c}px ${Ss}`;let m=g+a;for(const M of f){for(const v of M)n.fillText(v,r,m),m+=h;m+=u}n.textAlign="right",n.fillStyle="#3a1f12",n.font=`700 ${Math.round(c*1.05)}px ${Ss}`;const p=Math.min(m+50,e-110);n.fillText(Ie.card.from,t-r,p);const b=n.measureText(Ie.card.from).width;n.fillStyle=ie.brass,n.fillText("— ",t-r-b,p)}function n1(n,t,e){const i=[],s=o=>n.measureText(o).width,r=o=>{const a=Array.from(o),l=s(o);if(l<=e){i.push(o);return}let c=-1,h=1/0;for(let d=1;d<a.length;d++){if(!/[，,、 ]/.test(a[d-1]))continue;const g=a.slice(0,d).join("").trimEnd(),_=a.slice(d).join("").trimStart();if(s(g)>e)break;const m=Math.abs(s(g)-l/2);s(_)<=e&&m<h&&(c=d,h=m)}if(c>0){i.push(a.slice(0,c).join("").trimEnd(),a.slice(c).join("").trimStart());return}const u=l/Math.ceil(l/e);let f="";for(const d of a)f&&(s(f+d)>e||s(f)>=u-1)?(i.push(f),f=d):f+=d;i.push(f)};return t.split(`
`).forEach(r),i}function i1(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}const rd=180;function s1(n,t,e,i,s=null){const r=rd,o=Math.round(rd*i/e),a=e/r,l=4,c=r*l+1,h=o*l+1,u=document.createElement("canvas");u.width=c,u.height=h;const f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(n,0,0,c,h);const d=f.getImageData(0,0,c,h).data,g=(V,J)=>J*c+V,_=new Uint8Array(c*h);for(let V=0;V<h;V++)for(let J=0;J<c;J++)_[g(J,V)]=d[((h-1-V)*c+J)*4+3]>=128?1:0;const m=(V,J)=>J*(r+1)+V,p=new Uint8Array((r+1)*(o+1));for(let V=0;V<=o;V++)for(let J=0;J<=r;J++)p[m(J,V)]=_[g(J*l,V*l)];const b=new Float32Array(c*h).map((V,J)=>_[J]?1e6:0),M=(V,J,xt,Nt,Ht)=>{const Vt=V+xt,fe=J+Nt,qt=g(V,J);if(Vt<0||fe<0||Vt>=c||fe>=h){b[qt]=Math.min(b[qt],Ht);return}b[qt]=Math.min(b[qt],b[g(Vt,fe)]+Ht)};for(let V=0;V<h;V++)for(let J=0;J<c;J++)_[g(J,V)]&&(M(J,V,-1,0,1),M(J,V,0,-1,1),M(J,V,-1,-1,1.414),M(J,V,1,-1,1.414));for(let V=h-1;V>=0;V--)for(let J=c-1;J>=0;J--)_[g(J,V)]&&(M(J,V,1,0,1),M(J,V,0,1,1),M(J,V,1,1,1.414),M(J,V,-1,1,1.414));const v=new Float32Array(p.length);for(let V=0;V<=o;V++)for(let J=0;J<=r;J++)v[m(J,V)]=Math.max(0,b[g(J*l,V*l)]-.5)/l;const N=new Int32Array(r+1).fill(-1),P=Math.round(o*.2);for(let V=0;V<=r;V++){if(!p[m(V,P)])continue;let J=P;for(;J<=o&&p[m(V,J)];)J++;let xt=J;for(;xt<=o&&!p[m(V,xt)];)xt++;J<o*.75&&xt<=o&&(N[V]=J-1)}let L=-1,A=-1;for(let V=0,J=-1;V<=r+1;V++){const xt=V<=r&&N[V]>=0;xt&&J<0&&(J=V),!xt&&J>=0&&(V-1-J>A-L&&([L,A]=[J,V-1]),J=-1)}const S=e*.125,y=e*.012;let E=o;for(let V=0;V<p.length;V++)p[V]&&(E=Math.min(E,Math.floor(V/(r+1))));const U=new Int32Array(o+1);for(let V=0;V<p.length;V++)p[V]&&U[Math.floor(V/(r+1))]++;const B=Math.max(...U);let H=E;for(let V=E;V<=o;V++)if(U[V]>B*.2)H=V;else if(V>E+o*.3)break;const Q=V=>{const J=(V-E)/Math.max(1,H-E);if(J<=1)return S*gn.lerp(1,.45,J*J);const xt=Math.min(1,(J-1)/.35);return gn.lerp(S*.45,y,xt*xt*(3-2*xt))},q=V=>{if(V<L||V>A||A<=L)return 0;const J=(V-L)/(A-L),xt=Math.min(1,Math.min(J,1-J)/.3);return S*.95*Math.pow(Math.sin(Math.PI*J),.55)*xt*xt*(3-2*xt)},lt=S*2,k=a*.8,ut=new Float32Array(p.length);for(let V=0;V<=o;V++){const J=Q(V),xt=J*.9;for(let Nt=0;Nt<=r;Nt++){const Ht=Math.max(0,v[m(Nt,V)]*a-k),Vt=Math.min(Ht/xt,1);let fe=Ht>0?J*(1-(1-Vt)*(1-Vt)):0;const qt=q(Nt);if(qt>0&&V<=N[Nt]+1){const ve=Math.max(0,N[Nt]-V)*a,Ce=Math.min(1,ve/(lt*1.6));fe=Math.max(fe,qt*(1-Ce*Ce*(3-2*Ce)))}ut[m(Nt,V)]=fe}}for(let V=0;V<3;V++){const J=ut.slice();for(let xt=0;xt<=o;xt++)for(let Nt=0;Nt<=r;Nt++){const Ht=m(Nt,xt);if(p[Ht]||ut[Ht]>0||Nt<L||Nt>A||N[Nt]<0||xt<=N[Nt])continue;let Vt=0;for(let fe=-1;fe<=1;fe++)for(let qt=-1;qt<=1;qt++){const ve=Nt+qt,Ce=xt+fe;ve>=0&&Ce>=0&&ve<=r&&Ce<=o&&(Vt=Math.max(Vt,ut[m(ve,Ce)]))}J[Ht]=Vt}ut.set(J)}const K=(V,J)=>{const xt=gn.clamp(V/a+r/2,0,r),Nt=gn.clamp(J/a+o/2,0,o),Ht=Math.floor(xt),Vt=Math.floor(Nt),fe=Math.min(Ht+1,r),qt=Math.min(Vt+1,o),ve=xt-Ht,Ce=Nt-Vt;return ut[m(Ht,Vt)]*(1-ve)*(1-Ce)+ut[m(fe,Vt)]*ve*(1-Ce)+ut[m(Ht,qt)]*(1-ve)*Ce+ut[m(fe,qt)]*ve*Ce},ct=Math.round((L+A)/2);let ht=null;if(A>L&&N[ct]>=0){let V=N[ct]+1;for(;V<=o&&!p[m(ct,V)];)V++;V<=o&&(ht=l1(d,c,h,ct*l,(N[ct]+1+V)/2*l))}const tt=ht?c1(ht,V=>new Mt((V.x/l-r/2)*a,(V.y/l-o/2)*a),l,a,e,o*a,(V,J)=>{const xt=Q(V),Nt=Math.max(0,J-k),Ht=Math.min(Nt/(xt*.9),1);return xt*(1-(1-Ht)*(1-Ht))}):null,ft=V=>{const J=new Float32Array(p.length*3),xt=new Float32Array(p.length*2);for(let qt=0;qt<=o;qt++)for(let ve=0;ve<=r;ve++){const Ce=m(ve,qt);J.set([(ve-r/2)*a,(qt-o/2)*a,V*ut[Ce]],Ce*3),xt.set([ve/r,qt/o],Ce*2)}const Nt=[];for(let qt=0;qt<o;qt++)for(let ve=0;ve<r;ve++){const Ce=m(ve,qt),Nn=m(ve+1,qt),ui=m(ve+1,qt+1),Ns=m(ve,qt+1);(p[Ce]||p[Nn]||p[ui]||p[Ns])&&(V>0?Nt.push(Ce,Nn,ui,Ce,ui,Ns):Nt.push(Ce,ui,Nn,Ce,Ns,ui))}const Ht=new Ne;Ht.setAttribute("position",new $e(J,3)),Ht.setAttribute("uv",new $e(xt,2)),Ht.setIndex(Nt),Ht.computeVertexNormals();const Vt=Ht.getAttribute("normal"),fe=new Float32Array(Vt.count);for(let qt=0;qt<Vt.count;qt++)fe[qt]=1-Math.abs(Vt.getZ(qt));return Ht.setAttribute("aSide",new $e(fe,1)),Ht},bt=ft(1),pt=ft(-1),wt=document.createElement("canvas");wt.width=n.width,wt.height=n.height;const Pt=wt.getContext("2d");if(Pt.fillStyle="#000",Pt.fillRect(0,0,n.width,n.height),Pt.globalCompositeOperation="lighter",Pt.filter="brightness(0) invert(1)",Pt.drawImage(n,0,0),Pt.filter="none",Pt.globalCompositeOperation="source-over",ht){const V=Ht=>Ht.x*n.width/(c-1),J=Ht=>(1-Ht.y/(h-1))*n.height,xt=Ht=>ht.pts.slice(ht.cut0,ht.cut1+1).map((Vt,fe)=>{const qt=fe+ht.cut0,ve=Math.min(qt-ht.cut0,ht.cut1-qt);return Vt.clone().addScaledVector(ht.nrm[qt],Ht*(ht.hw[qt]+1.5*Math.min(1,ve/12)))}),Nt=[...xt(1),...xt(-1).reverse()];Pt.fillStyle="#000",Pt.beginPath(),Nt.forEach((Ht,Vt)=>Vt?Pt.lineTo(V(Ht),J(Ht)):Pt.moveTo(V(Ht),J(Ht))),Pt.closePath(),Pt.fill()}const Ut=new dn(wt),I=document.createElement("canvas");I.width=n.width,I.height=n.height;const R=I.getContext("2d");R.filter=`blur(${Math.round(n.width/60)}px)`,R.drawImage(n,0,0),R.filter="none",s&&R.drawImage(s,0,0),R.globalCompositeOperation="destination-in",R.drawImage(n,0,0);const F=new dn(I);F.colorSpace=we;const T=a1(n),W=new Le,z=new Ct(bt,nc(new bn({map:t,alphaMap:Ut,alphaTest:.5,toneMapped:!1}),T)),et=new Ct(pt,nc(new bn({map:F,alphaMap:Ut,alphaTest:.5,toneMapped:!1,color:s?"#ffffff":"#d8d0cc"}),T)),Z=new he({color:"#4a2516",roughness:.75,bumpMap:za(),bumpScale:.8,alphaMap:Ut,alphaTest:.5,side:je}),it=new Ct(bt,Z),X=new Ct(pt,Z);W.add(z,et,it,X),tt&&W.add(new Ct(tt,nc(new bn({map:t,toneMapped:!1}),new Jt("#1e1512"))));const w=ct,x=(w-r/2)*a,O=(N[w]-o/2)*a,$=new D(x,O,0),rt=e*.4,nt=O-i*.1,vt=i*.2,_t=nt+i*.01;let yt=-1/0;for(let V=-.5;V<=.5;V+=.125)for(let J=-.5;J<=.5;J+=.125)yt=Math.max(yt,-K(x+J*(Pn.w+.04),_t+V*(Pn.h+.04)));const Gt=yt+.012,gt=Gt+.045,Tt=Pn.w/2+.03,kt=_t-Pn.h/2-.03,Dt=(V,J,xt)=>{const Nt=gn.clamp((xt-V)/(J-V),0,1);return Nt*Nt*(3-2*Nt)},Et=(V,J)=>{const xt=-K(V,J)+.05,Nt=(1-Dt(Tt-.02,Tt+.06,Math.abs(V-x)))*Dt(kt-.06,kt+.02,J);return Math.max(xt,gn.lerp(xt,gt,Nt))},te=new he({map:r1(),roughness:.7,bumpMap:za(),bumpScale:.8}),Xt=new He(rt,vt,24,14),ue=Xt.getAttribute("position");for(let V=0;V<ue.count;V++){const J=ue.getX(V)+x,xt=ue.getY(V)+nt-vt/2;ue.setXYZ(V,J,xt,Et(J,xt))}Xt.computeVertexNormals();const G=new Ct(Xt,te);W.add(G);const At=new Ct(o1(e*.07,i*.055),new he({color:"#4a2516",roughness:.6}));At.position.set(x,nt-i*.012,Et(x,nt)+.008),W.add(At);const at=new Ct(new Gn(e*.014,e*.014,.012,24),es());at.rotation.x=Math.PI/2,at.position.set(x,nt-i*.03,At.position.z+.008),W.add(at);for(const V of[1,-1]){const J=O-i*.035,xt=new Ct(new Gn(e*.018,e*.018,.01,24),es());xt.rotation.x=Math.PI/2,xt.position.set(x,J,V*(K(x,J)-.008)),W.add(xt)}const dt=new Le;return dt.position.set(x,_t,Gt),W.add(dt),W.traverse(V=>V.castShadow=!0),{group:W,slot:dt,mouth:$,zAt:K,lining:Z}}function r1(){const n=document.createElement("canvas");n.width=512,n.height=256;const t=n.getContext("2d");t.fillStyle="#4f2a1a",t.fillRect(0,0,512,256),t.fillStyle="rgba(0, 0, 0, 0.18)",t.fillRect(0,0,512,22),t.strokeStyle="rgba(234, 209, 147, 0.55)",t.lineWidth=3,t.setLineDash([12,8]),t.strokeRect(14,32,484,210),t.beginPath(),t.moveTo(10,14),t.lineTo(502,14),t.stroke();const e=new dn(n);return e.colorSpace=we,e}function o1(n,t){const e=new Us;return e.moveTo(-n/2,t/2),e.lineTo(n/2,t/2),e.lineTo(n/2,-t/2+n/2),e.absarc(0,-t/2+n/2,n/2,0,-Math.PI,!0),e.lineTo(-n/2,t/2),new rl(e,16)}function a1(n){const e=document.createElement("canvas");e.width=e.height=32;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,n.width*.25,n.height*.55,n.width*.5,n.height*.35,0,0,32,32);const s=i.getImageData(0,0,32,32).data;let r=0,o=0,a=0,l=0;for(let c=0;c<s.length;c+=4)s[c+3]<200||(r+=s[c],o+=s[c+1],a+=s[c+2],l++);return l?new Jt().setRGB(r/l/255,o/l/255,a/l/255,we):new Jt("#4a2a1c")}function nc(n,t){return n.onBeforeCompile=e=>{e.uniforms.uSideColor={value:t},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aSide;
varying float vSide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSide = aSide;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSideColor;
varying float vSide;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          float k = smoothstep(0.3, 0.7, vSide);
          diffuseColor.rgb = mix(diffuseColor.rgb, uSideColor, k);
          diffuseColor.rgb *= 1.0 - 0.4 * smoothstep(0.2, 1.0, vSide);
        }`)},n}function l1(n,t,e,i,s){const r=(K,ct)=>n[((e-1-ct)*t+K)*4+3],o=(K,ct)=>K>=0&&ct>=0&&K<=t-1&&ct<=e-1,a=(K,ct)=>{const ht=Math.min(Math.floor(K),t-2),It=Math.min(Math.floor(ct),e-2),tt=K-ht,ft=ct-It,bt=r(ht,It)*(1-tt)+r(ht+1,It)*tt,pt=r(ht,It+1)*(1-tt)+r(ht+1,It+1)*tt;return bt*(1-ft)+pt*ft},l=(K,ct,ht,It,tt,ft)=>{let pt=a(K,ct);for(let wt=.25;wt<=ft;wt+=.25){const Pt=K+ht*wt,Ut=ct+It*wt;if(!o(Pt,Ut))return-1;const I=a(Pt,Ut);if(I>=128===tt)return wt-.25+.25*(128-pt)/(I-pt||1);pt=I}return-1},c=K=>{const ct=[];for(let ht=0;ht<=170;ht++){const It=Math.PI/2-K*ht*Math.PI/180,tt=Math.cos(It),ft=Math.sin(It),bt=l(i,s,tt,ft,!0,t+e);if(bt<0)break;const pt=l(i+tt*(bt+.5),s+ft*(bt+.5),tt,ft,!1,t+e);if(pt<0)break;const wt=bt+.5+pt/2;ct.push(new Mt(i+tt*wt,s+ft*wt))}return ct},h=c(-1),u=c(1);if(h.length<10||u.length<10)return null;const f=[...h.slice(1).reverse(),...u],d=h.length-1,g=f.length,_=f.map((K,ct)=>{const ht=f[Math.min(g-1,ct+2)].clone().sub(f[Math.max(0,ct-2)]).normalize(),It=new Mt(-ht.y,ht.x),tt=l(K.x,K.y,It.x,It.y,!1,80),ft=l(K.x,K.y,-It.x,-It.y,!1,80);return tt<0||ft<0?null:{c:K.clone().addScaledVector(It,(tt-ft)/2),hw:(tt+ft)/2}}),m=K=>{const ct=[];let ht=d;const It=tt=>{const ft=_[tt];if(!ft)return!1;if(ct.length<5)return!0;const bt=ct.slice(-5).sort((wt,Pt)=>wt-Pt),pt=bt[Math.floor(bt.length/2)];return ft.hw<pt*1.35&&ft.hw>pt*.45};for(;ht+K>=0&&ht+K<g;)if(It(ht+K))ct.push(_[ht+K].hw),ht+=K;else if(ht+2*K>=0&&ht+2*K<g&&It(ht+2*K))ct.push(_[ht+2*K].hw),ht+=2*K;else break;return ht};if(!_[d])return null;const p=m(-1),b=m(1),M=_.slice(p,b+1).filter(K=>K).map(K=>K);if(M.length<10)return null;const v=1.5,N=[M[0].c.clone()],P=[M[0].hw];let L=0;for(let K=1;K<M.length;K++){const ct=M[K-1].c,ht=M[K].c,It=ct.distanceTo(ht);let tt=v-L;for(;tt<=It;){const ft=tt/It;N.push(ct.clone().lerp(ht,ft)),P.push(M[K-1].hw+(M[K].hw-M[K-1].hw)*ft),tt+=v}L=It-(tt-v)}const A=(K,ct,ht)=>K.map((It,tt)=>ht(K.slice(Math.max(0,tt-ct),Math.min(K.length,tt+ct+1)))),S=A(N,4,K=>K.reduce((ct,ht)=>ct.add(ht),new Mt).divideScalar(K.length)),y=A(P,8,K=>K.reduce((ct,ht)=>ct+ht,0)/K.length),E=S.length,U=S[0].clone().sub(S[4]).normalize(),B=S[E-1].clone().sub(S[E-5]).normalize(),H=Math.ceil(y[0]*3/v),Q=[],q=[];for(let K=H;K>=1;K--)Q.push(S[0].clone().addScaledVector(U,K*v));for(let K=1;K<=H;K++)q.push(S[E-1].clone().addScaledVector(B,K*v));const lt=[...Q,...S,...q],k=[...Q.map(()=>y[0]),...y,...q.map(()=>y[E-1])],ut=lt.map((K,ct)=>{const ht=lt[Math.min(lt.length-1,ct+1)].clone().sub(lt[Math.max(0,ct-1)]).normalize();return new Mt(-ht.y,ht.x)});return{pts:lt,nrm:ut,hw:k,cut0:Q.length,cut1:Q.length+E-1}}function c1(n,t,e,i,s,r,o){const l=[],c=[],h=n.pts.length;for(let _=0;_<h;_++){const m=t(n.pts[_]),p=n.nrm[_],b=n.hw[_]/e*i,M=n.pts[_].y/e,v=_<n.cut0?n.cut0-_:_>n.cut1?_-n.cut1:0,N=1-.6*Math.min(1,v/Math.max(1,n.cut0)),P=Math.max(b*.45,o(M,b)*1.08)*N,L=b*(.4+.6*N);for(let A=0;A<20;A++){const S=A/20*Math.PI*2,y=Math.cos(S),E=Math.sin(S),U=L*Math.sign(y)*Math.pow(Math.abs(y),.5),B=P*Math.sign(E)*Math.pow(Math.abs(E),.5);l.push(m.x+p.x*U,m.y+p.y*U,B),c.push((m.x+p.x*U*.75)/s+.5,(m.y+p.y*U*.75)/r+.5)}}const u=[];for(let _=0;_<h-1;_++)for(let m=0;m<20;m++){const p=_*20+m,b=_*20+(m+1)%20,M=(_+1)*20+(m+1)%20,v=(_+1)*20+m;u.push(p,b,v,b,M,v)}const f=new Ne;f.setAttribute("position",new ee(l,3)),f.setAttribute("uv",new ee(c,2)),f.setIndex(u),f.computeVertexNormals();const d=f.getAttribute("normal"),g=new Float32Array(d.count);for(let _=0;_<d.count;_++)g[_]=1-Math.abs(d.getZ(_));return f.setAttribute("aSide",new $e(g,1)),f}const h1=new Jt("#4a2516"),u1=new Jt("#24110a"),kr=220,od=.8,f1=n=>1+1.4*Math.pow(n-1,3)+.4*Math.pow(n-1,2);class d1{constructor(t,e,i,s){mt(this,"renderer");mt(this,"scene",new Fh);mt(this,"camera",new hn(38,1,.1,100));mt(this,"clock",new gm);mt(this,"tweener",new vm);mt(this,"raf",0);mt(this,"resizeObserver");mt(this,"disposed",!1);mt(this,"elapsed",0);mt(this,"box");mt(this,"boxBaseY",.35);mt(this,"step","ribbon");mt(this,"animating",!1);mt(this,"camTarget",new D(0,1,0));mt(this,"camDist",7);mt(this,"camLift",0);mt(this,"tipK",0);mt(this,"freeBlend",0);mt(this,"spin",{yaw:0,pitch:0,vYaw:0,dragging:!1,lastT:0});mt(this,"freePos",new D);mt(this,"freeLook",new D);mt(this,"bagModel",null);mt(this,"kit",new Kw);mt(this,"peekLight",new dr("#ffe2bf",0,8,1.2));mt(this,"show",{env:new D,letter:new D,q:new si,down:new D});mt(this,"glow");mt(this,"bag",null);mt(this,"halo",null);mt(this,"bagAspect",1);mt(this,"bagRevealed",!1);mt(this,"sparks");mt(this,"sparkVel");mt(this,"sparkLife");mt(this,"sparkActive",!1);mt(this,"loop",()=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.loop);const t=Math.min(this.clock.getDelta(),.05);if(this.elapsed+=t,this.tweener.update(t),this.step==="ribbon"||this.step==="lid"){const e=1+Math.sin(this.elapsed*3)*.015;this.box.group.scale.set(e,1/e,e)}if(this.bag&&(this.step==="revealed"||this.step==="peeking"||this.step==="letter")){const e=1-this.tipK;!this.spin.dragging&&this.spin.vYaw&&(this.spin.yaw+=this.spin.vYaw*t,this.spin.vYaw*=Math.exp(-2.2*t),Math.abs(this.spin.vYaw)<.05&&(this.spin.vYaw=0));const i=Math.sin(this.elapsed*.8)*.25*e*(this.spin.dragging||this.spin.vYaw?0:1);this.bag.rotation.set(this.tipK*od+this.spin.pitch,this.spin.yaw+i,0),this.placeBag(1),this.bag.position.y+=Math.sin(this.elapsed*1.6)*.06*e}if(this.bagModel){const e=Rn((this.glow.intensity-2)/12,0,1);this.bagModel.lining.color.lerpColors(h1,u1,e)}this.updateSparks(t),this.updateCamera(),this.renderer.render(this.scene,this.camera)});this.container=t,this.bagUrl=e,this.removeBackground=i,this.onStep=s;const r=new nm({antialias:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.shadowMap.enabled=!0,r.shadowMap.type=Sh,r.toneMapping=bh,r.toneMappingExposure=1.2,r.domElement.style.display="block",r.domElement.style.width="100%",r.domElement.style.height="100%",t.appendChild(r.domElement),this.renderer=r;const o=new Na(r);this.scene.environment=o.fromScene(new _m,.04).texture,this.scene.environmentIntensity=.35,o.dispose(),this.scene.background=new Jt("#1a0f0a"),this.scene.fog=new Nh("#1a0f0a",9,18),this.scene.add(new pm("#fff0e0","#2a1810",1.1));const a=new yw("#fff1e0",150,20,.5,.6,1.2);a.position.set(1.5,7,3),a.target.position.set(0,.5,0),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-5e-4,this.scene.add(a,a.target);const l=new mm("#ffe2c8",1.4);l.position.set(-1,2,6),this.scene.add(l);const c=new dr("#ffb877",8,10);c.position.set(-3,2.5,-2),this.scene.add(c),this.glow=new dr("#ffd27a",0,6),this.glow.position.set(0,this.boxBaseY+.9,0),this.scene.add(this.glow);const h=new Ct(new Gn(1.6,1.75,this.boxBaseY,64),bo(ie.chalk,za(),.65)),u=new Ct(new Ls(1.6,.022,8,96),es());u.rotation.x=Math.PI/2,u.position.y=this.boxBaseY,this.scene.add(u),h.position.y=this.boxBaseY/2,h.receiveShadow=!0,h.castShadow=!0,this.scene.add(h);const f=new Ct(new vo(30,48),new he({color:"#22140d",roughness:1}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,this.scene.add(f),this.box=Mm(2,{depth:.72,baseH:.36,lidH:.13}),this.box.group.position.y=this.boxBaseY,this.box.group.rotation.y=-.3,this.box.group.traverse(g=>{g.castShadow=!0,g.receiveShadow=!0}),this.scene.add(this.box.group);const d=new Ne;d.setAttribute("position",new $e(new Float32Array(kr*3),3)),this.sparkVel=new Float32Array(kr*3),this.sparkLife=new Float32Array(kr),this.sparks=new Bb(d,new im({map:this.makeSparkTexture(),color:"#ead193",size:.12,transparent:!0,depthWrite:!1,blending:gc})),this.sparks.visible=!1,this.scene.add(this.sparks),this.loadBag(),this.scene.add(this.peekLight),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),this.resize(),this.loop(),this.onStep(this.step)}drag(t,e){if(this.step!=="revealed"||this.animating||!this.bag)return;const i=performance.now(),s=Math.max((i-this.spin.lastT)/1e3,1/120),r=t*.012;this.spin.yaw+=r,this.spin.pitch=gn.clamp(this.spin.pitch+e*.008,-.9,.9),this.spin.vYaw=this.spin.dragging?Zt(this.spin.vYaw,r/Math.min(s,.1),.5):0,this.spin.dragging=!0,this.spin.lastT=i}release(){this.spin.dragging&&(this.spin.dragging=!1,performance.now()-this.spin.lastT>80&&(this.spin.vYaw=0),this.spin.vYaw=gn.clamp(this.spin.vYaw,-12,12))}async tap(){this.animating||this.disposed||(this.step==="ribbon"?(this.animating=!0,await this.untieRibbon(),this.animating=!1,this.setStep("lid")):this.step==="lid"?(this.animating=!0,this.setStep("opening"),await this.openLid(),this.animating=!1,this.setStep("revealed")):this.step==="revealed"&&(this.animating=!0,await this.peekInside(),this.animating=!1))}async backToBag(){if(this.step!=="letter"||this.animating||!this.bagModel)return;this.animating=!0;const t=this.tweener,{envelope:e,letter:i}=this.kit,{slot:s}=this.bagModel;ce.paper(),e.visible=!0;const r=e.position.clone();t.tween(1,_=>e.position.lerpVectors(r,this.show.env,_),ne.inOut),await t.tween(.5,_=>this.kit.setFold(0,_),ne.inOut),ce.paper(),await t.tween(.5,_=>this.kit.setFold(_,1),ne.inOut);const o=new D(0,1,0).applyQuaternion(this.show.q),a=this.show.env.clone().addScaledVector(o,Pn.h*.95),l=i.position.clone();await t.tween(.6,_=>i.position.lerpVectors(l,a,_),ne.inOut),e.attach(i);const c=i.position.clone();await t.tween(.6,_=>i.position.lerpVectors(c,Sm,_),ne.inOut),ce.paper(),await t.tween(.5,_=>this.kit.setFlap(1-_),ne.inOut),s.attach(e);const h=e.position.clone(),u=e.quaternion.clone(),f=new D(0,Pn.h*1.1,.04),d=new si;await t.tween(1,_=>{e.position.lerpVectors(h,f,_),e.quaternion.slerpQuaternions(u,d,_)},ne.inOut),ce.paper(),await t.tween(.7,_=>e.position.lerpVectors(f,new D,_),ne.inOut);const g=this.peekLight.intensity;await t.tween(1.2,_=>{this.tipK=1-_,this.freeBlend=1-_,this.peekLight.intensity=g*(1-_),this.glow.intensity=Zt(2,14,_)},ne.inOut),this.animating=!1,this.setStep("revealed")}dispose(){var t;this.disposed=!0,cancelAnimationFrame(this.raf),this.resizeObserver.disconnect(),this.scene.traverse(e=>{const i=e;i.geometry&&i.geometry.dispose();const s=i.material;(Array.isArray(s)?s:s?[s]:[]).forEach(o=>{var a;(a=o.map)==null||a.dispose(),o.dispose()})}),(t=this.scene.environment)==null||t.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}setStep(t){this.step=t,this.onStep(t)}async untieRibbon(){const t=this.tweener,{loops:e,tails:i,knot:s,tag:r,main:o,mainPath:a,mainNormals:l,group:c,bow:h,lid:u}=this.box,f=this.box.unit,[d,g]=e,[_,m]=i,p=h.position.clone().add(u.position),b=(k,ut,K=k[0])=>k.map(ct=>ct.clone().sub(K).multiplyScalar(Math.max(ut,.001)).add(K)),M=new D(f*1.1,f*1,f*.15).add(p),v=13,N=[],P=[];{const k=m.path.map(K=>K.clone().add(p)),ut=[0];for(let K=1;K<k.length;K++)ut.push(ut[K-1]+k[K].distanceTo(k[K-1]));for(let K=0;K<v;K++){const ct=ut[ut.length-1]*K/(v-1);let ht=1;for(;ht<k.length-1&&ut[ht]<ct;)ht++;const It=(ct-ut[ht-1])/(ut[ht]-ut[ht-1]||1),tt=k[ht-1].clone().lerp(k[ht],It);N.push(tt),P.push(tt.y>p.y-f*.01?new D(0,1,0):new D(0,0,1))}}const L=c.worldToLocal(this.camera.position.clone()).sub(M).normalize(),A=k=>N.map((ut,K)=>{const ct=K/(v-1),ht=N[0].clone().lerp(M,ct);return ht.y-=Math.sin(ct*Math.PI)*f*.06*(1-k),ut.clone().lerp(ht,k)}),S=k=>P.map(ut=>ut.clone().lerp(L,k).normalize()),y=k=>[...a,...A(k)],E=(k,ut=[])=>[...l,...S(k),...ut];m.strip.mesh.visible=!1,o.setPath(y(0),void 0,E(0)),ce.untie(),await t.tween(.35,k=>{o.setPath(y(k*.15),void 0,E(k*.15)),g.strip.setPath(b(g.path,1-k*.15))},ne.out),ce.pull(),await t.tween(.9,k=>{const ut=Rn(k/.55,0,1),K=Rn((k-.35)/.55,0,1);o.setPath(y(.15+.85*k),void 0,E(.15+.85*k)),g.strip.setPath(b(g.path,(1-ut)*.85)),d.strip.setPath(b(d.path,1-K)),_.strip.setPath(b(_.path,1-K)),s.scale.set(1-.7*K,1-.7*K,.8*(1-.7*K))},ne.inOut),g.strip.mesh.visible=!1,d.strip.mesh.visible=!1,_.strip.mesh.visible=!1,s.visible=!1,c.attach(r);const U=r.position.clone(),B=r.rotation.x;t.tween(.75,k=>{r.position.set(U.x,Zt(U.y,.02,k),U.z+k*f*.06),r.rotation.x=Zt(B,-Math.PI/2,k)},ne.in).then(()=>ce.thud());const H=y(1),Q=M.clone().sub(H[a.length]).normalize();H.push(M.clone().addScaledVector(Q,30));const q=o.wrapLength;o.setPath(H,q,E(1,[L]));const lt=q+f*2.5;ce.slip(),await t.tween(2.2,k=>o.setPull(k*lt),ne.inOut),o.mesh.visible=!1}async openLid(){const t=this.tweener,{lid:e,group:i}=this.box,s=i.rotation.z;await t.tween(.5,a=>i.rotation.z=s+Math.sin(a*Math.PI*4)*.03*(1-a),ne.linear),ce.sparkle();const r=e.position.y;t.tween(1.4,a=>{e.position.y=r+a*7,e.position.z=-a*5,e.position.x=a*2.5,e.rotation.x=-a*2.4,e.rotation.z=a*.9},ne.in).then(()=>e.visible=!1),t.tween(1.2,a=>this.glow.intensity=a*14,ne.out),this.burstSparks(),await t.wait(.5),this.bagRevealed=!0,this.bag&&(this.bag.visible=!0),this.halo&&(this.halo.visible=!0);const o=this.camLift;t.tween(2.2,a=>this.camLift=Zt(o,1,a),ne.inOut),await t.tween(2.2,a=>this.placeBag(a),ne.outBack),ce.win()}async peekInside(){const t=this.tweener;if(!this.bagModel)return;const{envelope:e,letter:i}=this.kit;this.setStep("peeking"),this.spin.vYaw=0,this.spin.dragging=!1;const s=Math.atan2(Math.sin(this.spin.yaw),Math.cos(this.spin.yaw)),r=this.spin.pitch;(Math.abs(s)>.02||Math.abs(r)>.02)&&await t.tween(.35+Math.max(Math.abs(s),Math.abs(r))*.2,p=>{this.spin.yaw=s*(1-p),this.spin.pitch=r*(1-p)}),this.spin.yaw=0,this.spin.pitch=0,this.computeTipView(),ce.thud(),t.tween(1.4,p=>this.freeBlend=p,ne.inOut);const o=this.glow.intensity;t.tween(1.4,p=>{this.peekLight.intensity=p*.9,this.glow.intensity=Zt(o,2,p)},ne.inOut),await t.tween(1.4,p=>this.tipK=p,f1),await t.wait(.45),ce.paper();const a=e.position.clone(),l=new D(0,Pn.h*1.1,.04);await t.tween(.9,p=>e.position.lerpVectors(a,l,p),ne.inOut),this.scene.attach(e);const c=e.position.clone(),h=e.quaternion.clone();await t.tween(1.1,p=>{e.position.lerpVectors(c,this.show.env,p),e.position.addScaledVector(this.show.down,-Math.sin(p*Math.PI)*.15),e.quaternion.slerpQuaternions(h,this.show.q,p)},ne.inOut),await t.wait(.2),ce.paper(),await t.tween(.65,p=>this.kit.setFlap(p),ne.inOut),ce.paper();const u=i.position.clone(),f=u.clone().add(new D(0,Pn.h*.95,0));await t.tween(.85,p=>i.position.lerpVectors(u,f,p),ne.inOut),this.scene.attach(i);const d=i.position.clone(),g=i.quaternion.clone(),_=e.position.clone(),m=_.clone().addScaledVector(this.show.down,1.6);await t.tween(1,p=>{i.position.lerpVectors(d,this.show.letter,p),i.quaternion.slerpQuaternions(g,this.show.q,p),e.position.lerpVectors(_,m,p)},ne.inOut),e.visible=!1,ce.paper(),await t.tween(.6,p=>this.kit.setFold(1-p,1),ne.inOut),ce.paper(),await t.tween(.6,p=>this.kit.setFold(0,1-p),ne.inOut),await t.wait(.3),this.setStep("letter")}computeTipView(){const t=this.bagModel,e=new D(0,this.bagRestY(),0),i=new si().setFromEuler(new En(od,0,0)),s=new Se().compose(e,i,new D(1,1,1)),r=t.slot.position.clone().add(new D(0,Pn.h*.25,0)).applyMatrix4(s),o=new D(0,.8,.6).applyQuaternion(i).normalize(),a=this.bagHeight()*this.bagAspect,l=this.fitDistance(a*.46,a*.46);this.freeLook.copy(r),this.freePos.copy(r).addScaledVector(o,l),this.peekLight.position.copy(r).addScaledVector(o,1.6).add(new D(.6,.8,0));const c=new Se().lookAt(this.freePos,this.freeLook,new D(0,1,0));this.show.q.setFromRotationMatrix(c);const h=this.freeLook.clone().sub(this.freePos).normalize();this.show.down.set(0,-1,0).applyQuaternion(this.show.q),this.show.env.copy(this.freePos).addScaledVector(h,this.fitDistance(Pn.w*.62,Pn.h*1.3)),this.show.letter.copy(this.freePos).addScaledVector(h,this.fitDistance(wo.w*.56,wo.panel*1.5*1.06))}fitDistance(t,e){const i=gn.degToRad(this.camera.fov/2),s=Math.atan(Math.tan(i)*this.camera.aspect);return Math.max(e/Math.tan(i),t/Math.tan(s))}placeBag(t){if(!this.bag)return;const e=this.bagHeight(),i=this.boxBaseY+e/2-.2,s=this.bagRestY();this.bag.position.y=Zt(i,s,t),this.bag.scale.setScalar(Zt(.5,1,Math.min(t,1))),this.halo&&(this.halo.position.set(0,this.bag.position.y,-1.6),this.halo.material.opacity=Math.min(1,Math.max(0,t))*(1-this.tipK))}bagRestY(){return this.boxBaseY+this.box.height+this.bagHeight()/2+.15}bagHeight(){return this.bagAspect>=1?2.6/this.bagAspect:2.6}loadBag(){const t=new xw,e=i=>new Promise(s=>t.load(i,s,void 0,()=>s(null)));Promise.all([e(this.bagUrl),Ie.bagBackImage?e(Ie.bagBackImage):Promise.resolve(null)]).then(([i,s])=>{if(this.disposed||!i)return;const r=this.removeBackground?ad(i):ld(i);let o=null;if(s){const h=this.removeBackground?ad(s):ld(s);o=document.createElement("canvas"),o.width=r.width,o.height=r.height;const u=o.getContext("2d");u.translate(r.width,0),u.scale(-1,1),u.drawImage(h,0,0,r.width,r.height)}const a=new nn(r);a.colorSpace=we,a.anisotropy=4,a.needsUpdate=!0,this.bagAspect=r.width/r.height||1;const l=this.bagHeight(),c=l*this.bagAspect;this.bagModel=s1(r,a,c,l,o),this.bagModel.slot.add(this.kit.envelope),this.bag=this.bagModel.group,this.bag.visible=this.bagRevealed,this.scene.add(this.bag),this.halo=new Ct(new He(c*2.8,l*2.2),new bn({map:p1(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0})),this.halo.visible=this.bagRevealed,this.scene.add(this.halo),this.placeBag(this.bagRevealed?1:0)})}burstSparks(){const t=this.sparks.geometry.getAttribute("position"),e=this.boxBaseY+this.box.height*.8;for(let i=0;i<kr;i++){t.setXYZ(i,(Math.random()-.5)*.8,e,(Math.random()-.5)*.8);const s=Math.random()*Math.PI*2,r=.6+Math.random()*1.8;this.sparkVel[i*3]=Math.cos(s)*r*.6,this.sparkVel[i*3+1]=2+Math.random()*3.5,this.sparkVel[i*3+2]=Math.sin(s)*r*.6,this.sparkLife[i]=1.5+Math.random()*2.5}t.needsUpdate=!0,this.sparks.visible=!0,this.sparkActive=!0}updateSparks(t){if(!this.sparkActive)return;const e=this.sparks.geometry.getAttribute("position");let i=0;for(let s=0;s<kr;s++)if(!(this.sparkLife[s]<=0)){if(this.sparkLife[s]-=t,this.sparkLife[s]<=0){e.setXYZ(s,0,-100,0);continue}i++,this.sparkVel[s*3+1]-=t*1.2,this.sparkVel[s*3+1]=Math.max(this.sparkVel[s*3+1],-.4),e.setXYZ(s,e.getX(s)+this.sparkVel[s*3]*t,e.getY(s)+this.sparkVel[s*3+1]*t,e.getZ(s)+this.sparkVel[s*3+2]*t)}e.needsUpdate=!0,this.sparks.material.opacity=.75+Math.sin(this.elapsed*8)*.25,i===0&&(this.sparks.visible=!1,this.sparkActive=!1)}makeSparkTexture(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.3,"rgba(255,230,160,0.8)"),i.addColorStop(1,"rgba(255,200,100,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const s=new dn(t);return s.colorSpace=we,s}resize(){const t=this.container.clientWidth,e=this.container.clientHeight;if(!t||!e)return;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e;const i=gn.degToRad(this.camera.fov/2),s=Math.atan(Math.tan(i)*this.camera.aspect);this.camDist=Math.max(2.4/Math.tan(i),2.1/Math.tan(s)),this.camera.updateProjectionMatrix()}updateCamera(){const t=Math.sin(this.elapsed*.4)*.15*(1-this.freeBlend),e=Zt(1,2.6,this.camLift),i=Zt(.58,.12,this.camLift);this.camTarget.set(0,e,0),this.camera.position.set(Math.sin(t)*this.camDist,e+Math.sin(i)*this.camDist,Math.cos(t)*Math.cos(i)*this.camDist),this.freeBlend>0&&(this.camera.position.lerp(this.freePos,this.freeBlend),this.camTarget.lerp(this.freeLook,this.freeBlend)),this.camera.lookAt(this.camTarget)}}function ad(n){const t=n.naturalWidth,e=n.naturalHeight,i=document.createElement("canvas");i.width=t,i.height=e;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);const r=s.getImageData(0,0,t,e),o=r.data,[a,l,c]=[o[0],o[1],o[2]];let h=t,u=e,f=0,d=0;for(let v=0;v<e;v++)for(let N=0;N<t;N++){const P=(v*t+N)*4,L=o[P],A=o[P+1],S=o[P+2],y=Math.max(Math.abs(L-a),Math.abs(A-l),Math.abs(S-c));let E=Math.min(1,Math.max(0,(y-6)/34));const U=.299*L+.587*A+.114*S,B=Math.max(L,A,S)-Math.min(L,A,S);U>140&&B<16&&(E=0),E>0&&E<1&&(o[P]=Math.min(255,Math.max(0,(L-(1-E)*a)/E)),o[P+1]=Math.min(255,Math.max(0,(A-(1-E)*l)/E)),o[P+2]=Math.min(255,Math.max(0,(S-(1-E)*c)/E))),o[P+3]=E*255,E>.5&&(N<h&&(h=N),N>f&&(f=N),v<u&&(u=v),v>d&&(d=v))}if(s.putImageData(r,0,0),f<=h||d<=u)return i;const g=8,_=Math.max(0,h-g),m=Math.max(0,u-g),p=Math.min(t,f+g)-_,b=Math.min(e,d+g)-m,M=document.createElement("canvas");return M.width=p,M.height=b,M.getContext("2d").drawImage(i,_,m,p,b,0,0,p,b),M}function p1(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255, 226, 180, 0.55)"),e.addColorStop(.45,"rgba(230, 180, 120, 0.22)"),e.addColorStop(1,"rgba(200, 150, 90, 0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const i=new dn(n);return i.colorSpace=we,i}function ld(n){const t=document.createElement("canvas");return t.width=n.naturalWidth,t.height=n.naturalHeight,t.getContext("2d").drawImage(n,0,0),t}const m1=Ao({__name:"GiftView",setup(n){const t=mn(),e=mn("ribbon"),i=mn(!1);let s=null;const r=Mp(()=>{switch(e.value){case"ribbon":return Ie.script.untieHint;case"lid":return Ie.script.openHint;case"revealed":return i.value?Ie.script.peekHint:"";default:return""}});function o(g){e.value=g,g==="revealed"?setTimeout(()=>i.value=e.value==="revealed",1200):i.value=!1}function a(){lr(),Ts(),s==null||s.backToBag()}let l=null,c=!1;function h(g){l={x:g.clientX,y:g.clientY,lastX:g.clientX,lastY:g.clientY},c=!1}function u(g){l&&(!c&&Math.hypot(g.clientX-l.x,g.clientY-l.y)>8&&(c=!0),c&&(s==null||s.drag(g.clientX-l.lastX,g.clientY-l.lastY)),l.lastX=g.clientX,l.lastY=g.clientY)}function f(){l=null,s==null||s.release()}function d(){if(c){c=!1;return}lr(),(e.value==="ribbon"||e.value==="lid"||e.value==="revealed")&&Ts(),s==null||s.tap()}return $a(()=>{s=new d1(t.value,Ie.bagImage,Ie.bagRemoveBackground,o)}),Za(()=>s==null?void 0:s.dispose()),(g,_)=>(un(),ti("main",{class:"gift",onClick:d,onPointerdown:h,onPointermove:u,onPointerup:f,onPointercancel:f},[re("div",{ref_key:"host",ref:t,class:"stage"},null,512),Ve(mo,{name:"fade",mode:"out-in",type:"transition"},{default:pr(()=>[r.value?(un(),ti("p",{key:r.value,class:"hint"},Ln(r.value),1)):ho("",!0)]),_:1}),Ve(mo,{name:"rise"},{default:pr(()=>[e.value==="letter"?(un(),ti("button",{key:0,class:"back-btn",onClick:mc(a,["stop"])},Ln(Ai(Ie).script.closeCard),1)):ho("",!0)]),_:1})],32))}}),g1=Qa(m1,[["__scopeId","data-v-e2d012f0"]]),_1=Ao({__name:"App",setup(n){const t=new URLSearchParams(location.search).get("stage"),e=mn(t&&["intro","claw","gift"].includes(t)?t:"intro");return(i,s)=>(un(),Vr(mo,{name:"fade",mode:"out-in"},{default:pr(()=>[e.value==="intro"?(un(),Vr(E_,{key:0,onStart:s[0]||(s[0]=r=>e.value="claw")})):e.value==="claw"?(un(),Vr(Zw,{key:1,onWon:s[1]||(s[1]=r=>e.value="gift")})):(un(),Vr(g1,{key:2}))]),_:1}))}});ns(()=>{const n=document.documentElement.style;n.setProperty("--signature-dark",`url(${Zf(240,{bg:null,mark:"rgba(234, 209, 147, 0.09)"})})`),n.setProperty("--signature-light",`url(${Zf(240,{bg:null,mark:"rgba(58, 29, 18, 0.05)"})})`),n.setProperty("--signature-aspect",String(qh))});document.addEventListener("gesturestart",n=>n.preventDefault());h_(_1).mount("#app");Ie.clawPhysics&&cd(()=>import("./clawPhysics-_5PPFlkA.js"),[]).then(n=>n.initPhysics());export{si as Q,D as V};
