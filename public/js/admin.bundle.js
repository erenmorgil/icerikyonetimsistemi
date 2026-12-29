var k={apiKey:"AIzaSyCHeBF8fWb0ES44GiLMyLQaG_3TEPBLZvY",appId:"1:126792652085:web:b11eba4e13e721bfe7e87c",authDomain:"smiling-crow-x3zd3.firebaseapp.com",messagingSenderId:"126792652085",projectId:"smiling-crow-x3zd3",projectNumber:"126792652085",storageBucket:"smiling-crow-x3zd3.firebasestorage.app",version:"2",firestoreDatabaseId:"aurenis-db"};var Ln=()=>{};var Un=function(t){let e=[],n=0;for(let i=0;i<t.length;i++){let r=t.charCodeAt(i);r<128?e[n++]=r:r<2048?(e[n++]=r>>6|192,e[n++]=r&63|128):(r&64512)===55296&&i+1<t.length&&(t.charCodeAt(i+1)&64512)===56320?(r=65536+((r&1023)<<10)+(t.charCodeAt(++i)&1023),e[n++]=r>>18|240,e[n++]=r>>12&63|128,e[n++]=r>>6&63|128,e[n++]=r&63|128):(e[n++]=r>>12|224,e[n++]=r>>6&63|128,e[n++]=r&63|128)}return e},vr=function(t){let e=[],n=0,i=0;for(;n<t.length;){let r=t[n++];if(r<128)e[i++]=String.fromCharCode(r);else if(r>191&&r<224){let a=t[n++];e[i++]=String.fromCharCode((r&31)<<6|a&63)}else if(r>239&&r<365){let a=t[n++],s=t[n++],o=t[n++],l=((r&7)<<18|(a&63)<<12|(s&63)<<6|o&63)-65536;e[i++]=String.fromCharCode(55296+(l>>10)),e[i++]=String.fromCharCode(56320+(l&1023))}else{let a=t[n++],s=t[n++];e[i++]=String.fromCharCode((r&15)<<12|(a&63)<<6|s&63)}}return e.join("")},$n={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let r=0;r<t.length;r+=3){let a=t[r],s=r+1<t.length,o=s?t[r+1]:0,l=r+2<t.length,u=l?t[r+2]:0,m=a>>2,v=(a&3)<<4|o>>4,f=(o&15)<<2|u>>6,h=u&63;l||(h=64,s||(f=64)),i.push(n[m],n[v],n[f],n[h])}return i.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Un(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):vr(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();let n=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let r=0;r<t.length;){let a=n[t.charAt(r++)],o=r<t.length?n[t.charAt(r)]:0;++r;let u=r<t.length?n[t.charAt(r)]:64;++r;let v=r<t.length?n[t.charAt(r)]:64;if(++r,a==null||o==null||u==null||v==null)throw new kt;let f=a<<2|o>>4;if(i.push(f),u!==64){let h=o<<4&240|u>>2;if(i.push(h),v!==64){let p=u<<6&192|v;i.push(p)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}},kt=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},yr=function(t){let e=Un(t);return $n.encodeByteArray(e,!0)},Pt=function(t){return yr(t).replace(/\./g,"")},Be=function(t){try{return $n.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function br(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var _r=()=>br().__FIREBASE_DEFAULTS__,Er=()=>{if(typeof process>"u"||typeof process.env>"u")return;let t=process.env.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Ir=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=t&&Be(t[1]);return e&&JSON.parse(e)},Ct=()=>{try{return Ln()||_r()||Er()||Ir()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Bn=t=>{var e,n;return(n=(e=Ct())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]};var Ot=()=>{var t;return(t=Ct())===null||t===void 0?void 0:t.config},Nt=t=>{var e;return(e=Ct())===null||e===void 0?void 0:e[`_${t}`]};var $e=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,i)=>{n?this.reject(n):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,i))}}};function ve(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Fn(t){return(await fetch(t,{credentials:"include"})).ok}var ge={};function Tr(){let t={prod:[],emulator:[]};for(let e of Object.keys(ge))ge[e]?t.emulator.push(e):t.prod.push(e);return t}function wr(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}var xn=!1;function Vn(t,e){if(typeof window>"u"||typeof document>"u"||!ve(window.location.host)||ge[t]===e||ge[t]||xn)return;ge[t]=e;function n(f){return`__firebase__banner__${f}`}let i="__firebase__banner",a=Tr().prod.length>0;function s(){let f=document.getElementById(i);f&&f.remove()}function o(f){f.style.display="flex",f.style.background="#7faaf0",f.style.position="fixed",f.style.bottom="5px",f.style.left="5px",f.style.padding=".5em",f.style.borderRadius="5px",f.style.alignItems="center"}function l(f,h){f.setAttribute("width","24"),f.setAttribute("id",h),f.setAttribute("height","24"),f.setAttribute("viewBox","0 0 24 24"),f.setAttribute("fill","none"),f.style.marginLeft="-6px"}function u(){let f=document.createElement("span");return f.style.cursor="pointer",f.style.marginLeft="16px",f.style.fontSize="24px",f.innerHTML=" &times;",f.onclick=()=>{xn=!0,s()},f}function m(f,h){f.setAttribute("id",h),f.innerText="Learn more",f.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",f.setAttribute("target","__blank"),f.style.paddingLeft="5px",f.style.textDecoration="underline"}function v(){let f=wr(i),h=n("text"),p=document.getElementById(h)||document.createElement("span"),_=n("learnmore"),ae=document.getElementById(_)||document.createElement("a"),me=n("preprendIcon"),Y=document.getElementById(me)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(f.created){let J=f.element;o(J),m(ae,_);let Ue=u();l(Y,me),J.append(Y,p,ae,Ue),document.body.appendChild(J)}a?(p.innerText="Preview backend disconnected.",Y.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(Y.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,p.innerText="Preview backend running in this workspace."),p.setAttribute("id",h)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",v):v()}function S(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function jn(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(S())}function Hn(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function zn(){let t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Wn(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function qn(){let t=S();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Gn(){try{return typeof indexedDB=="object"}catch{return!1}}function Kn(){return new Promise((t,e)=>{try{let n=!0,i="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(i);r.onsuccess=()=>{r.result.close(),n||self.indexedDB.deleteDatabase(i),t(!0)},r.onupgradeneeded=()=>{n=!1},r.onerror=()=>{var a;e(((a=r.error)===null||a===void 0?void 0:a.message)||"")}}catch(n){e(n)}})}var Sr="FirebaseError",P=class t extends Error{constructor(e,n,i){super(n),this.code=e,this.customData=i,this.name=Sr,Object.setPrototypeOf(this,t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,$.prototype.create)}},$=class{constructor(e,n,i){this.service=e,this.serviceName=n,this.errors=i}create(e,...n){let i=n[0]||{},r=`${this.service}/${e}`,a=this.errors[e],s=a?Ar(a,i):"Error",o=`${this.serviceName}: ${s} (${r}).`;return new P(r,o,i)}};function Ar(t,e){return t.replace(kr,(n,i)=>{let r=e[i];return r!=null?String(r):`<${i}?>`})}var kr=/\{\$([^}]+)}/g;function Yn(t){for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function j(t,e){if(t===e)return!0;let n=Object.keys(t),i=Object.keys(e);for(let r of n){if(!i.includes(r))return!1;let a=t[r],s=e[r];if(Mn(a)&&Mn(s)){if(!j(a,s))return!1}else if(a!==s)return!1}for(let r of i)if(!n.includes(r))return!1;return!0}function Mn(t){return t!==null&&typeof t=="object"}function se(t){let e=[];for(let[n,i]of Object.entries(t))Array.isArray(i)?i.forEach(r=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function oe(t){let e={};return t.replace(/^\?/,"").split("&").forEach(i=>{if(i){let[r,a]=i.split("=");e[decodeURIComponent(r)]=decodeURIComponent(a)}}),e}function le(t){let e=t.indexOf("?");if(!e)return"";let n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function Jn(t,e){let n=new Rt(t,e);return n.subscribe.bind(n)}var Rt=class{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,i){let r;if(e===void 0&&n===void 0&&i===void 0)throw new Error("Missing Observer.");Rr(e,["next","error","complete"])?r=e:r={next:e,error:n,complete:i},r.next===void 0&&(r.next=At),r.error===void 0&&(r.error=At),r.complete===void 0&&(r.complete=At);let a=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),a}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Rr(t,e){if(typeof t!="object"||t===null)return!1;for(let n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function At(){}var Wo=14400*1e3;function C(t){return t&&t._delegate?t._delegate:t}var D=class{constructor(e,n,i){this.name=e,this.instanceFactory=n,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var X="[DEFAULT]";var Dt=class{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){let i=new $e;if(this.instancesDeferred.set(n,i),this.isInitialized(n)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:n});r&&i.resolve(r)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;let i=this.normalizeInstanceIdentifier(e?.identifier),r=(n=e?.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(i)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:i})}catch(a){if(r)return null;throw a}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Cr(e))try{this.getOrInitializeService({instanceIdentifier:X})}catch{}for(let[n,i]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(n);try{let a=this.getOrInitializeService({instanceIdentifier:r});i.resolve(a)}catch{}}}}clearInstance(e=X){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=X){return this.instances.has(e)}getOptions(e=X){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:n={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:i,options:n});for(let[a,s]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(a);i===o&&s.resolve(r)}return r}onInit(e,n){var i;let r=this.normalizeInstanceIdentifier(n),a=(i=this.onInitCallbacks.get(r))!==null&&i!==void 0?i:new Set;a.add(e),this.onInitCallbacks.set(r,a);let s=this.instances.get(r);return s&&e(s,r),()=>{a.delete(e)}}invokeOnInitCallbacks(e,n){let i=this.onInitCallbacks.get(n);if(i)for(let r of i)try{r(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:Pr(e),options:n}),this.instances.set(e,i),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=X){return this.component?this.component.multipleInstances?e:X:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Pr(t){return t===X?void 0:t}function Cr(t){return t.instantiationMode==="EAGER"}var Fe=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let n=new Dt(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}};var Or=[],b;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(b||(b={}));var Nr={debug:b.DEBUG,verbose:b.VERBOSE,info:b.INFO,warn:b.WARN,error:b.ERROR,silent:b.SILENT},Dr=b.INFO,Lr={[b.DEBUG]:"log",[b.VERBOSE]:"log",[b.INFO]:"info",[b.WARN]:"warn",[b.ERROR]:"error"},xr=(t,e,...n)=>{if(e<t.logLevel)return;let i=new Date().toISOString(),r=Lr[e];if(r)console[r](`[${i}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},ce=class{constructor(e){this.name=e,this._logLevel=Dr,this._logHandler=xr,this._userLogHandler=null,Or.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in b))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Nr[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,b.DEBUG,...e),this._logHandler(this,b.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,b.VERBOSE,...e),this._logHandler(this,b.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,b.INFO,...e),this._logHandler(this,b.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,b.WARN,...e),this._logHandler(this,b.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,b.ERROR,...e),this._logHandler(this,b.ERROR,...e)}};var Mr=(t,e)=>e.some(n=>t instanceof n),Xn,Qn;function Ur(){return Xn||(Xn=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function $r(){return Qn||(Qn=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Zn=new WeakMap,xt=new WeakMap,ei=new WeakMap,Lt=new WeakMap,Ut=new WeakMap;function Br(t){let e=new Promise((n,i)=>{let r=()=>{t.removeEventListener("success",a),t.removeEventListener("error",s)},a=()=>{n(L(t.result)),r()},s=()=>{i(t.error),r()};t.addEventListener("success",a),t.addEventListener("error",s)});return e.then(n=>{n instanceof IDBCursor&&Zn.set(n,t)}).catch(()=>{}),Ut.set(e,t),e}function Fr(t){if(xt.has(t))return;let e=new Promise((n,i)=>{let r=()=>{t.removeEventListener("complete",a),t.removeEventListener("error",s),t.removeEventListener("abort",s)},a=()=>{n(),r()},s=()=>{i(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",a),t.addEventListener("error",s),t.addEventListener("abort",s)});xt.set(t,e)}var Mt={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return xt.get(t);if(e==="objectStoreNames")return t.objectStoreNames||ei.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return L(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function ti(t){Mt=t(Mt)}function Vr(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){let i=t.call(Ve(this),e,...n);return ei.set(i,e.sort?e.sort():[e]),L(i)}:$r().includes(t)?function(...e){return t.apply(Ve(this),e),L(Zn.get(this))}:function(...e){return L(t.apply(Ve(this),e))}}function jr(t){return typeof t=="function"?Vr(t):(t instanceof IDBTransaction&&Fr(t),Mr(t,Ur())?new Proxy(t,Mt):t)}function L(t){if(t instanceof IDBRequest)return Br(t);if(Lt.has(t))return Lt.get(t);let e=jr(t);return e!==t&&(Lt.set(t,e),Ut.set(e,t)),e}var Ve=t=>Ut.get(t);function ii(t,e,{blocked:n,upgrade:i,blocking:r,terminated:a}={}){let s=indexedDB.open(t,e),o=L(s);return i&&s.addEventListener("upgradeneeded",l=>{i(L(s.result),l.oldVersion,l.newVersion,L(s.transaction),l)}),n&&s.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),o.then(l=>{a&&l.addEventListener("close",()=>a()),r&&l.addEventListener("versionchange",u=>r(u.oldVersion,u.newVersion,u))}).catch(()=>{}),o}var Hr=["get","getKey","getAll","getAllKeys","count"],zr=["put","add","delete","clear"],$t=new Map;function ni(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if($t.get(e))return $t.get(e);let n=e.replace(/FromIndex$/,""),i=e!==n,r=zr.includes(n);if(!(n in(i?IDBIndex:IDBObjectStore).prototype)||!(r||Hr.includes(n)))return;let a=async function(s,...o){let l=this.transaction(s,r?"readwrite":"readonly"),u=l.store;return i&&(u=u.index(o.shift())),(await Promise.all([u[n](...o),r&&l.done]))[0]};return $t.set(e,a),a}ti(t=>({...t,get:(e,n,i)=>ni(e,n)||t.get(e,n,i),has:(e,n)=>!!ni(e,n)||t.has(e,n)}));var Ft=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Wr(n)){let i=n.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(n=>n).join(" ")}};function Wr(t){let e=t.getComponent();return e?.type==="VERSION"}var Vt="@firebase/app",ri="0.13.2";var B=new ce("@firebase/app"),qr="@firebase/app-compat",Gr="@firebase/analytics-compat",Kr="@firebase/analytics",Yr="@firebase/app-check-compat",Jr="@firebase/app-check",Xr="@firebase/auth",Qr="@firebase/auth-compat",Zr="@firebase/database",ea="@firebase/data-connect",ta="@firebase/database-compat",na="@firebase/functions",ia="@firebase/functions-compat",ra="@firebase/installations",aa="@firebase/installations-compat",sa="@firebase/messaging",oa="@firebase/messaging-compat",la="@firebase/performance",ca="@firebase/performance-compat",da="@firebase/remote-config",ua="@firebase/remote-config-compat",ha="@firebase/storage",fa="@firebase/storage-compat",pa="@firebase/firestore",ma="@firebase/ai",ga="@firebase/firestore-compat",va="firebase",ya="11.10.0";var jt="[DEFAULT]",ba={[Vt]:"fire-core",[qr]:"fire-core-compat",[Kr]:"fire-analytics",[Gr]:"fire-analytics-compat",[Jr]:"fire-app-check",[Yr]:"fire-app-check-compat",[Xr]:"fire-auth",[Qr]:"fire-auth-compat",[Zr]:"fire-rtdb",[ea]:"fire-data-connect",[ta]:"fire-rtdb-compat",[na]:"fire-fn",[ia]:"fire-fn-compat",[ra]:"fire-iid",[aa]:"fire-iid-compat",[sa]:"fire-fcm",[oa]:"fire-fcm-compat",[la]:"fire-perf",[ca]:"fire-perf-compat",[da]:"fire-rc",[ua]:"fire-rc-compat",[ha]:"fire-gcs",[fa]:"fire-gcs-compat",[pa]:"fire-fst",[ga]:"fire-fst-compat",[ma]:"fire-vertex","fire-js":"fire-js",[va]:"fire-js-all"};var je=new Map,_a=new Map,Ht=new Map;function ai(t,e){try{t.container.addComponent(e)}catch(n){B.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function de(t){let e=t.name;if(Ht.has(e))return B.debug(`There were multiple attempts to register component ${e}.`),!1;Ht.set(e,t);for(let n of je.values())ai(n,t);for(let n of _a.values())ai(n,t);return!0}function Gt(t,e){let n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function O(t){return t==null?!1:t.settings!==void 0}var Ea={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},H=new $("app","Firebase",Ea);var zt=class{constructor(e,n,i){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new D("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw H.create("app-deleted",{appName:this._name})}};var ue=ya;function Kt(t,e={}){let n=t;typeof e!="object"&&(e={name:e});let i=Object.assign({name:jt,automaticDataCollectionEnabled:!0},e),r=i.name;if(typeof r!="string"||!r)throw H.create("bad-app-name",{appName:String(r)});if(n||(n=Ot()),!n)throw H.create("no-options");let a=je.get(r);if(a){if(j(n,a.options)&&j(i,a.config))return a;throw H.create("duplicate-app",{appName:r})}let s=new Fe(r);for(let l of Ht.values())s.addComponent(l);let o=new zt(n,i,s);return je.set(r,o),o}function ci(t=jt){let e=je.get(t);if(!e&&t===jt&&Ot())return Kt();if(!e)throw H.create("no-app",{appName:t});return e}function z(t,e,n){var i;let r=(i=ba[t])!==null&&i!==void 0?i:t;n&&(r+=`-${n}`);let a=r.match(/\s|\//),s=e.match(/\s|\//);if(a||s){let o=[`Unable to register library "${r}" with version "${e}":`];a&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),a&&s&&o.push("and"),s&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),B.warn(o.join(" "));return}de(new D(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}var Ia="firebase-heartbeat-database",Ta=1,ye="firebase-heartbeat-store",Bt=null;function di(){return Bt||(Bt=ii(Ia,Ta,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ye)}catch(n){console.warn(n)}}}}).catch(t=>{throw H.create("idb-open",{originalErrorMessage:t.message})})),Bt}async function wa(t){try{let n=(await di()).transaction(ye),i=await n.objectStore(ye).get(ui(t));return await n.done,i}catch(e){if(e instanceof P)B.warn(e.message);else{let n=H.create("idb-get",{originalErrorMessage:e?.message});B.warn(n.message)}}}async function si(t,e){try{let i=(await di()).transaction(ye,"readwrite");await i.objectStore(ye).put(e,ui(t)),await i.done}catch(n){if(n instanceof P)B.warn(n.message);else{let i=H.create("idb-set",{originalErrorMessage:n?.message});B.warn(i.message)}}}function ui(t){return`${t.name}!${t.options.appId}`}var Sa=1024,Aa=30,Wt=class{constructor(e){this.container=e,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new qt(n),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){var e,n;try{let r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),a=oi();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===a||this._heartbeatsCache.heartbeats.some(s=>s.date===a))return;if(this._heartbeatsCache.heartbeats.push({date:a,agent:r}),this._heartbeatsCache.heartbeats.length>Aa){let s=Ra(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(i){B.warn(i)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let n=oi(),{heartbeatsToSend:i,unsentEntries:r}=ka(this._heartbeatsCache.heartbeats),a=Pt(JSON.stringify({version:2,heartbeats:i}));return this._heartbeatsCache.lastSentHeartbeatDate=n,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(n){return B.warn(n),""}}};function oi(){return new Date().toISOString().substring(0,10)}function ka(t,e=Sa){let n=[],i=t.slice();for(let r of t){let a=n.find(s=>s.agent===r.agent);if(a){if(a.dates.push(r.date),li(n)>e){a.dates.pop();break}}else if(n.push({agent:r.agent,dates:[r.date]}),li(n)>e){n.pop();break}i=i.slice(1)}return{heartbeatsToSend:n,unsentEntries:i}}var qt=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Gn()?Kn().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await wa(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){let r=await this.read();return si(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){let r=await this.read();return si(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function li(t){return Pt(JSON.stringify({version:2,heartbeats:t})).length}function Ra(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let i=1;i<t.length;i++)t[i].date<n&&(n=t[i].date,e=i);return e}function Pa(t){de(new D("platform-logger",e=>new Ft(e),"PRIVATE")),de(new D("heartbeat",e=>new Wt(e),"PRIVATE")),z(Vt,ri,t),z(Vt,ri,"esm2017"),z("fire-js","")}Pa("");var Ca="firebase",Oa="11.10.0";z(Ca,Oa,"app");function He(t,e){var n={};for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&e.indexOf(i)<0&&(n[i]=t[i]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,i=Object.getOwnPropertySymbols(t);r<i.length;r++)e.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(t,i[r])&&(n[i[r]]=t[i[r]]);return n}function Ci(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Oi=Ci,Ni=new $("auth","Firebase",Ci());var Je=new ce("@firebase/auth");function Na(t,...e){Je.logLevel<=b.WARN&&Je.warn(`Auth (${ue}): ${t}`,...e)}function We(t,...e){Je.logLevel<=b.ERROR&&Je.error(`Auth (${ue}): ${t}`,...e)}function N(t,...e){throw _n(t,...e)}function M(t,...e){return _n(t,...e)}function Di(t,e,n){let i=Object.assign(Object.assign({},Oi()),{[e]:n});return new $("auth","Firebase",i).create(e,{appName:t.name})}function G(t){return Di(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function _n(t,...e){if(typeof t!="string"){let n=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=t.name),t._errorFactory.create(n,...i)}return Ni.create(t,...e)}function g(t,e,...n){if(!t)throw _n(e,...n)}function x(t){let e="INTERNAL ASSERTION FAILED: "+t;throw We(e),new Error(e)}function V(t,e){t||x(e)}function en(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function Da(){return hi()==="http:"||hi()==="https:"}function hi(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}function La(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Da()||zn()||"connection"in navigator)?navigator.onLine:!0}function xa(){if(typeof navigator>"u")return null;let t=navigator;return t.languages&&t.languages[0]||t.language||null}var Q=class{constructor(e,n){this.shortDelay=e,this.longDelay=n,V(n>e,"Short delay should be less than long delay!"),this.isMobile=jn()||Wn()}get(){return La()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function En(t,e){V(t.emulator,"Emulator should always be set here");let{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}var Xe=class{static initialize(e,n,i){this.fetchImpl=e,n&&(this.headersImpl=n),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;x("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;x("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;x("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var Ma={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var Ua=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],$a=new Q(3e4,6e4);function T(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function A(t,e,n,i,r={}){return Li(t,r,async()=>{let a={},s={};i&&(e==="GET"?s=i:a={body:JSON.stringify(i)});let o=se(Object.assign({key:t.config.apiKey},s)).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);let u=Object.assign({method:e,headers:l},a);return Hn()||(u.referrerPolicy="no-referrer"),t.emulatorConfig&&ve(t.emulatorConfig.host)&&(u.credentials="include"),Xe.fetch()(await xi(t,t.config.apiHost,n,o),u)})}async function Li(t,e,n){t._canInitEmulator=!1;let i=Object.assign(Object.assign({},Ma),e);try{let r=new tn(t),a=await Promise.race([n(),r.promise]);r.clearNetworkTimeout();let s=await a.json();if("needConfirmation"in s)throw _e(t,"account-exists-with-different-credential",s);if(a.ok&&!("errorMessage"in s))return s;{let o=a.ok?s.errorMessage:s.error.message,[l,u]=o.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw _e(t,"credential-already-in-use",s);if(l==="EMAIL_EXISTS")throw _e(t,"email-already-in-use",s);if(l==="USER_DISABLED")throw _e(t,"user-disabled",s);let m=i[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw Di(t,m,u);N(t,m)}}catch(r){if(r instanceof P)throw r;N(t,"network-request-failed",{message:String(r)})}}async function re(t,e,n,i,r={}){let a=await A(t,e,n,i,r);return"mfaPendingCredential"in a&&N(t,"multi-factor-auth-required",{_serverResponse:a}),a}async function xi(t,e,n,i){let r=`${e}${n}?${i}`,a=t,s=a.config.emulator?En(t.config,r):`${t.config.apiScheme}://${r}`;return Ua.includes(n)&&(await a._persistenceManagerAvailable,a._getPersistenceType()==="COOKIE")?a._getPersistence()._getFinalTarget(s).toString():s}function Ba(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var tn=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,i)=>{this.timer=setTimeout(()=>i(M(this.auth,"network-request-failed")),$a.get())})}};function _e(t,e,n){let i={appName:t.name};n.email&&(i.email=n.email),n.phoneNumber&&(i.phoneNumber=n.phoneNumber);let r=M(t,e,i);return r.customData._tokenResponse=n,r}function fi(t){return t!==void 0&&t.enterprise!==void 0}var Qe=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return Ba(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Mi(t,e){return A(t,"GET","/v2/recaptchaConfig",T(t,e))}async function Fa(t,e){return A(t,"POST","/v1/accounts:delete",e)}async function Ze(t,e){return A(t,"POST","/v1/accounts:lookup",e)}function Ee(t){if(t)try{let e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ui(t,e=!1){let n=C(t),i=await n.getIdToken(e),r=In(i);g(r&&r.exp&&r.auth_time&&r.iat,n.auth,"internal-error");let a=typeof r.firebase=="object"?r.firebase:void 0,s=a?.sign_in_provider;return{claims:r,token:i,authTime:Ee(Yt(r.auth_time)),issuedAtTime:Ee(Yt(r.iat)),expirationTime:Ee(Yt(r.exp)),signInProvider:s||null,signInSecondFactor:a?.sign_in_second_factor||null}}function Yt(t){return Number(t)*1e3}function In(t){let[e,n,i]=t.split(".");if(e===void 0||n===void 0||i===void 0)return We("JWT malformed, contained fewer than 3 sections"),null;try{let r=Be(n);return r?JSON.parse(r):(We("Failed to decode base64 JWT payload"),null)}catch(r){return We("Caught error parsing JWT payload as JSON",r?.toString()),null}}function pi(t){let e=In(t);return g(e,"internal-error"),g(typeof e.exp<"u","internal-error"),g(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Se(t,e,n=!1){if(n)return e;try{return await e}catch(i){throw i instanceof P&&Va(i)&&t.auth.currentUser===t&&await t.auth.signOut(),i}}function Va({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}var nn=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){let i=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),i}else{this.errorBackoff=3e4;let r=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Ae=class{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ee(this.lastLoginAt),this.creationTime=Ee(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function et(t){var e;let n=t.auth,i=await t.getIdToken(),r=await Se(t,Ze(n,{idToken:i}));g(r?.users.length,n,"internal-error");let a=r.users[0];t._notifyReloadListener(a);let s=!((e=a.providerUserInfo)===null||e===void 0)&&e.length?Bi(a.providerUserInfo):[],o=ja(t.providerData,s),l=t.isAnonymous,u=!(t.email&&a.passwordHash)&&!o?.length,m=l?u:!1,v={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:o,metadata:new Ae(a.createdAt,a.lastLoginAt),isAnonymous:m};Object.assign(t,v)}async function $i(t){let e=C(t);await et(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function ja(t,e){return[...t.filter(i=>!e.some(r=>r.providerId===i.providerId)),...e]}function Bi(t){return t.map(e=>{var{providerId:n}=e,i=He(e,["providerId"]);return{providerId:n,uid:i.rawId||"",displayName:i.displayName||null,email:i.email||null,phoneNumber:i.phoneNumber||null,photoURL:i.photoUrl||null}})}async function Ha(t,e){let n=await Li(t,{},async()=>{let i=se({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:a}=t.config,s=await xi(t,r,"/v1/token",`key=${a}`),o=await t._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:o,body:i};return t.emulatorConfig&&ve(t.emulatorConfig.host)&&(l.credentials="include"),Xe.fetch()(s,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function za(t,e){return A(t,"POST","/v2/accounts:revokeToken",T(t,e))}var Ie=class t{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){g(e.idToken,"internal-error"),g(typeof e.idToken<"u","internal-error"),g(typeof e.refreshToken<"u","internal-error");let n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):pi(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){g(e.length!==0,"internal-error");let n=pi(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(g(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){let{accessToken:i,refreshToken:r,expiresIn:a}=await Ha(e,n);this.updateTokensAndExpiration(i,r,Number(a))}updateTokensAndExpiration(e,n,i){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,n){let{refreshToken:i,accessToken:r,expirationTime:a}=n,s=new t;return i&&(g(typeof i=="string","internal-error",{appName:e}),s.refreshToken=i),r&&(g(typeof r=="string","internal-error",{appName:e}),s.accessToken=r),a&&(g(typeof a=="number","internal-error",{appName:e}),s.expirationTime=a),s}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new t,this.toJSON())}_performRefresh(){return x("not implemented")}};function W(t,e){g(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}var q=class t{constructor(e){var{uid:n,auth:i,stsTokenManager:r}=e,a=He(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new nn(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=i,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=a.displayName||null,this.email=a.email||null,this.emailVerified=a.emailVerified||!1,this.phoneNumber=a.phoneNumber||null,this.photoURL=a.photoURL||null,this.isAnonymous=a.isAnonymous||!1,this.tenantId=a.tenantId||null,this.providerData=a.providerData?[...a.providerData]:[],this.metadata=new Ae(a.createdAt||void 0,a.lastLoginAt||void 0)}async getIdToken(e){let n=await Se(this,this.stsTokenManager.getToken(this.auth,e));return g(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Ui(this,e)}reload(){return $i(this)}_assign(e){this!==e&&(g(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let n=new t(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){g(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),n&&await et(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(O(this.auth.app))return Promise.reject(G(this.auth));let e=await this.getIdToken();return await Se(this,Fa(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var i,r,a,s,o,l,u,m;let v=(i=n.displayName)!==null&&i!==void 0?i:void 0,f=(r=n.email)!==null&&r!==void 0?r:void 0,h=(a=n.phoneNumber)!==null&&a!==void 0?a:void 0,p=(s=n.photoURL)!==null&&s!==void 0?s:void 0,_=(o=n.tenantId)!==null&&o!==void 0?o:void 0,ae=(l=n._redirectEventId)!==null&&l!==void 0?l:void 0,me=(u=n.createdAt)!==null&&u!==void 0?u:void 0,Y=(m=n.lastLoginAt)!==null&&m!==void 0?m:void 0,{uid:J,emailVerified:Ue,isAnonymous:Nn,providerData:wt,stsTokenManager:Dn}=n;g(J&&Dn,e,"internal-error");let pr=Ie.fromJSON(this.name,Dn);g(typeof J=="string",e,"internal-error"),W(v,e.name),W(f,e.name),g(typeof Ue=="boolean",e,"internal-error"),g(typeof Nn=="boolean",e,"internal-error"),W(h,e.name),W(p,e.name),W(_,e.name),W(ae,e.name),W(me,e.name),W(Y,e.name);let St=new t({uid:J,auth:e,email:f,emailVerified:Ue,displayName:v,isAnonymous:Nn,photoURL:p,phoneNumber:h,tenantId:_,stsTokenManager:pr,createdAt:me,lastLoginAt:Y});return wt&&Array.isArray(wt)&&(St.providerData=wt.map(mr=>Object.assign({},mr))),ae&&(St._redirectEventId=ae),St}static async _fromIdTokenResponse(e,n,i=!1){let r=new Ie;r.updateFromServerResponse(n);let a=new t({uid:n.localId,auth:e,stsTokenManager:r,isAnonymous:i});return await et(a),a}static async _fromGetAccountInfoResponse(e,n,i){let r=n.users[0];g(r.localId!==void 0,"internal-error");let a=r.providerUserInfo!==void 0?Bi(r.providerUserInfo):[],s=!(r.email&&r.passwordHash)&&!a?.length,o=new Ie;o.updateFromIdToken(i);let l=new t({uid:r.localId,auth:e,stsTokenManager:o,isAnonymous:s}),u={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new Ae(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!a?.length};return Object.assign(l,u),l}};var mi=new Map;function F(t){V(t instanceof Function,"Expected a class definition");let e=mi.get(t);return e?(V(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,mi.set(t,e),e)}var tt=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){let n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}};tt.type="NONE";var rn=tt;function qe(t,e,n){return`firebase:${t}:${e}:${n}`}var nt=class t{constructor(e,n,i){this.persistence=e,this.auth=n,this.userKey=i;let{config:r,name:a}=this.auth;this.fullUserKey=qe(this.userKey,r.apiKey,a),this.fullPersistenceKey=qe("persistence",r.apiKey,a),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let n=await Ze(this.auth,{idToken:e}).catch(()=>{});return n?q._fromGetAccountInfoResponse(this.auth,n,e):null}return q._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,i="authUser"){if(!n.length)return new t(F(rn),e,i);let r=(await Promise.all(n.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u),a=r[0]||F(rn),s=qe(i,e.config.apiKey,e.name),o=null;for(let u of n)try{let m=await u._get(s);if(m){let v;if(typeof m=="string"){let f=await Ze(e,{idToken:m}).catch(()=>{});if(!f)break;v=await q._fromGetAccountInfoResponse(e,f,m)}else v=q._fromJSON(e,m);u!==a&&(o=v),a=u;break}}catch{}let l=r.filter(u=>u._shouldAllowMigration);return!a._shouldAllowMigration||!l.length?new t(a,e,i):(a=l[0],o&&await a._set(s,o.toJSON()),await Promise.all(n.map(async u=>{if(u!==a)try{await u._remove(s)}catch{}})),new t(a,e,i))}};function gi(t){let e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Hi(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Fi(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Wi(e))return"Blackberry";if(qi(e))return"Webos";if(Vi(e))return"Safari";if((e.includes("chrome/")||ji(e))&&!e.includes("edge/"))return"Chrome";if(zi(e))return"Android";{let n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=t.match(n);if(i?.length===2)return i[1]}return"Other"}function Fi(t=S()){return/firefox\//i.test(t)}function Vi(t=S()){let e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ji(t=S()){return/crios\//i.test(t)}function Hi(t=S()){return/iemobile/i.test(t)}function zi(t=S()){return/android/i.test(t)}function Wi(t=S()){return/blackberry/i.test(t)}function qi(t=S()){return/webos/i.test(t)}function Tn(t=S()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Wa(t=S()){var e;return Tn(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function qa(){return qn()&&document.documentMode===10}function Gi(t=S()){return Tn(t)||zi(t)||qi(t)||Wi(t)||/windows phone/i.test(t)||Hi(t)}function Ki(t,e=[]){let n;switch(t){case"Browser":n=gi(S());break;case"Worker":n=`${gi(S())}-${t}`;break;default:n=t}let i=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ue}/${i}`}var an=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){let i=a=>new Promise((s,o)=>{try{let l=e(a);s(l)}catch(l){o(l)}});i.onAbort=n,this.queue.push(i);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let n=[];try{for(let i of this.queue)await i(e),i.onAbort&&n.push(i.onAbort)}catch(i){n.reverse();for(let r of n)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i?.message})}}};async function Ga(t,e={}){return A(t,"GET","/v2/passwordPolicy",T(t,e))}var Ka=6,sn=class{constructor(e){var n,i,r,a;let s=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=s.minPasswordLength)!==null&&n!==void 0?n:Ka,s.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=s.maxPasswordLength),s.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=s.containsLowercaseCharacter),s.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=s.containsUppercaseCharacter),s.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=s.containsNumericCharacter),s.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=s.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(i=e.allowedNonAlphanumericCharacters)===null||i===void 0?void 0:i.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(a=e.forceUpgradeOnSignin)!==null&&a!==void 0?a:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,i,r,a,s,o;let l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(n=l.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),l.isValid&&(l.isValid=(i=l.meetsMaxPasswordLength)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(r=l.containsLowercaseLetter)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(a=l.containsUppercaseLetter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(s=l.containsNumericCharacter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(o=l.containsNonAlphanumericCharacter)!==null&&o!==void 0?o:!0),l}validatePasswordLengthOptions(e,n){let i=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;i&&(n.meetsMinPasswordLength=e.length>=i),r&&(n.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let i;for(let r=0;r<e.length;r++)i=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(n,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,n,i,r,a){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=a))}};var on=class{constructor(e,n,i,r){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=i,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new it(this),this.idTokenSubscription=new it(this),this.beforeStateQueue=new an(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Ni,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(a=>this._resolvePersistenceManagerAvailable=a)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=F(n)),this._initializationPromise=this.queue(async()=>{var i,r,a;if(!this._deleted&&(this.persistenceManager=await nt.create(this,e),(i=this._resolvePersistenceManagerAvailable)===null||i===void 0||i.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((a=this.currentUser)===null||a===void 0?void 0:a.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let n=await Ze(this,{idToken:e}),i=await q._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(i)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(O(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(o,o))}):this.directlySetCurrentUser(null)}let i=await this.assertedPersistence.getCurrentUser(),r=i,a=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,o=r?._redirectEventId,l=await this.tryRedirectSignIn(e);(!s||s===o)&&l?.user&&(r=l.user,a=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(a)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=i,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return g(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await et(e)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=xa()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(O(this.app))return Promise.reject(G(this));let n=e?C(e):null;return n&&g(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&g(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return O(this.app)?Promise.reject(G(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return O(this.app)?Promise.reject(G(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(F(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Ga(this),n=new sn(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new $("auth","Firebase",e())}onAuthStateChanged(e,n,i){return this.registerStateListener(this.authStateSubscription,e,n,i)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,i){return this.registerStateListener(this.idTokenSubscription,e,n,i)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{let i=this.onAuthStateChanged(()=>{i(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){let n=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(i.tenantId=this.tenantId),await za(this,i)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){let i=await this.getOrInitRedirectPersistenceManager(n);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let n=e&&F(e)||this._popupRedirectResolver;g(n,this,"argument-error"),this.redirectPersistenceManager=await nt.create(this,[F(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,i;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((i=this.redirectUser)===null||i===void 0?void 0:i._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let i=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==i&&(this.lastNotifiedUid=i,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,i,r){if(this._deleted)return()=>{};let a=typeof n=="function"?n:n.next.bind(n),s=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(g(o,this,"internal-error"),o.then(()=>{s||a(this.currentUser)}),typeof n=="function"){let l=e.addObserver(n,i,r);return()=>{s=!0,l()}}else{let l=e.addObserver(n);return()=>{s=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return g(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Ki(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);let i=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());i&&(n["X-Firebase-Client"]=i);let r=await this._getAppCheckToken();return r&&(n["X-Firebase-AppCheck"]=r),n}async _getAppCheckToken(){var e;if(O(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n?.error&&Na(`Error while retrieving App Check token: ${n.error}`),n?.token}};function K(t){return C(t)}var it=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Jn(n=>this.observer=n)}get next(){return g(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Et={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Ya(t){Et=t}function Yi(t){return Et.loadJS(t)}function Ja(){return Et.recaptchaEnterpriseScript}function Xa(){return Et.gapiScript}function Ji(t){return`__${t}${Math.floor(Math.random()*1e6)}`}var ln=class{constructor(){this.enterprise=new cn}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}},cn=class{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}};var Qa="recaptcha-enterprise",Te="NO_RECAPTCHA",rt=class{constructor(e){this.type=Qa,this.auth=K(e)}async verify(e="verify",n=!1){async function i(a){if(!n){if(a.tenantId==null&&a._agentRecaptchaConfig!=null)return a._agentRecaptchaConfig.siteKey;if(a.tenantId!=null&&a._tenantRecaptchaConfigs[a.tenantId]!==void 0)return a._tenantRecaptchaConfigs[a.tenantId].siteKey}return new Promise(async(s,o)=>{Mi(a,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let u=new Qe(l);return a.tenantId==null?a._agentRecaptchaConfig=u:a._tenantRecaptchaConfigs[a.tenantId]=u,s(u.siteKey)}}).catch(l=>{o(l)})})}function r(a,s,o){let l=window.grecaptcha;fi(l)?l.enterprise.ready(()=>{l.enterprise.execute(a,{action:e}).then(u=>{s(u)}).catch(()=>{s(Te)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new ln().execute("siteKey",{action:"verify"}):new Promise((a,s)=>{i(this.auth).then(o=>{if(!n&&fi(window.grecaptcha))r(o,a,s);else{if(typeof window>"u"){s(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Ja();l.length!==0&&(l+=o),Yi(l).then(()=>{r(o,a,s)}).catch(u=>{s(u)})}}).catch(o=>{s(o)})})}};async function be(t,e,n,i=!1,r=!1){let a=new rt(t),s;if(r)s=Te;else try{s=await a.verify(n)}catch{s=await a.verify(n,!0)}let o=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let l=o.phoneEnrollmentInfo.phoneNumber,u=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:u,captchaResponse:s,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let l=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:s,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return i?Object.assign(o,{captchaResp:s}):Object.assign(o,{captchaResponse:s}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function we(t,e,n,i,r){var a,s;if(r==="EMAIL_PASSWORD_PROVIDER")if(!((a=t._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let o=await be(t,e,n,n==="getOobCode");return i(t,o)}else return i(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let l=await be(t,e,n,n==="getOobCode");return i(t,l)}else return Promise.reject(o)});else if(r==="PHONE_PROVIDER")if(!((s=t._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("PHONE_PROVIDER")){let o=await be(t,e,n);return i(t,o).catch(async l=>{var u;if(((u=t._getRecaptchaConfig())===null||u===void 0?void 0:u.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(l.code==="auth/missing-recaptcha-token"||l.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);let m=await be(t,e,n,!1,!0);return i(t,m)}return Promise.reject(l)})}else{let o=await be(t,e,n,!1,!0);return i(t,o)}else return Promise.reject(r+" provider is not supported.")}async function Za(t){let e=K(t),n=await Mi(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new Qe(n);e.tenantId==null?e._agentRecaptchaConfig=i:e._tenantRecaptchaConfigs[e.tenantId]=i,i.isAnyProviderEnabled()&&new rt(e).verify()}function Xi(t,e){let n=Gt(t,"auth");if(n.isInitialized()){let r=n.getImmediate(),a=n.getOptions();if(j(a,e??{}))return r;N(r,"already-initialized")}return n.initialize({options:e})}function es(t,e){let n=e?.persistence||[],i=(Array.isArray(n)?n:[n]).map(F);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(i,e?.popupRedirectResolver)}function Qi(t,e,n){let i=K(t);g(/^https?:\/\//.test(e),i,"invalid-emulator-scheme");let r=!!n?.disableWarnings,a=Zi(e),{host:s,port:o}=ts(e),l=o===null?"":`:${o}`,u={url:`${a}//${s}${l}/`},m=Object.freeze({host:s,port:o,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!i._canInitEmulator){g(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),g(j(u,i.config.emulator)&&j(m,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=u,i.emulatorConfig=m,i.settings.appVerificationDisabledForTesting=!0,ve(s)?(Fn(`${a}//${s}${l}`),Vn("Auth",!0)):r||ns()}function Zi(t){let e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function ts(t){let e=Zi(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};let i=n[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(i);if(r){let a=r[1];return{host:a,port:vi(i.substr(a.length+1))}}else{let[a,s]=i.split(":");return{host:a,port:vi(s)}}}function vi(t){if(!t)return null;let e=Number(t);return isNaN(e)?null:e}function ns(){function t(){let e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}var Z=class{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return x("not implemented")}_getIdTokenResponse(e){return x("not implemented")}_linkToIdToken(e,n){return x("not implemented")}_getReauthenticationResolver(e){return x("not implemented")}};async function is(t,e){return A(t,"POST","/v1/accounts:signUp",e)}async function rs(t,e){return re(t,"POST","/v1/accounts:signInWithPassword",T(t,e))}async function as(t,e){return re(t,"POST","/v1/accounts:signInWithEmailLink",T(t,e))}async function ss(t,e){return re(t,"POST","/v1/accounts:signInWithEmailLink",T(t,e))}var ke=class t extends Z{constructor(e,n,i,r=null){super("password",i),this._email=e,this._password=n,this._tenantId=r}static _fromEmailAndPassword(e,n){return new t(e,n,"password")}static _fromEmailAndCode(e,n,i=null){return new t(e,n,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let n=typeof e=="string"?JSON.parse(e):e;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return we(e,n,"signInWithPassword",rs,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return as(e,{email:this._email,oobCode:this._password});default:N(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":let i={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return we(e,i,"signUpPassword",is,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return ss(e,{idToken:n,email:this._email,oobCode:this._password});default:N(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function he(t,e){return re(t,"POST","/v1/accounts:signInWithIdp",T(t,e))}var os="http://localhost",ee=class t extends Z{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let n=new t(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):N("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let n=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:r}=n,a=He(n,["providerId","signInMethod"]);if(!i||!r)return null;let s=new t(i,r);return s.idToken=a.idToken||void 0,s.accessToken=a.accessToken||void 0,s.secret=a.secret,s.nonce=a.nonce,s.pendingToken=a.pendingToken||null,s}_getIdTokenResponse(e){let n=this.buildRequest();return he(e,n)}_linkToIdToken(e,n){let i=this.buildRequest();return i.idToken=n,he(e,i)}_getReauthenticationResolver(e){let n=this.buildRequest();return n.autoCreate=!1,he(e,n)}buildRequest(){let e={requestUri:os,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=se(n)}return e}};async function yi(t,e){return A(t,"POST","/v1/accounts:sendVerificationCode",T(t,e))}async function ls(t,e){return re(t,"POST","/v1/accounts:signInWithPhoneNumber",T(t,e))}async function cs(t,e){let n=await re(t,"POST","/v1/accounts:signInWithPhoneNumber",T(t,e));if(n.temporaryProof)throw _e(t,"account-exists-with-different-credential",n);return n}var ds={USER_NOT_FOUND:"user-not-found"};async function us(t,e){let n=Object.assign(Object.assign({},e),{operation:"REAUTH"});return re(t,"POST","/v1/accounts:signInWithPhoneNumber",T(t,n),ds)}var Re=class t extends Z{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,n){return new t({verificationId:e,verificationCode:n})}static _fromTokenResponse(e,n){return new t({phoneNumber:e,temporaryProof:n})}_getIdTokenResponse(e){return ls(e,this._makeVerificationRequest())}_linkToIdToken(e,n){return cs(e,Object.assign({idToken:n},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return us(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:n,verificationId:i,verificationCode:r}=this.params;return e&&n?{temporaryProof:e,phoneNumber:n}:{sessionInfo:i,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:n,verificationCode:i,phoneNumber:r,temporaryProof:a}=e;return!i&&!n&&!r&&!a?null:new t({verificationId:n,verificationCode:i,phoneNumber:r,temporaryProof:a})}};function hs(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function fs(t){let e=oe(le(t)).link,n=e?oe(le(e)).deep_link_id:null,i=oe(le(t)).deep_link_id;return(i?oe(le(i)).link:null)||i||n||e||t}var at=class t{constructor(e){var n,i,r,a,s,o;let l=oe(le(e)),u=(n=l.apiKey)!==null&&n!==void 0?n:null,m=(i=l.oobCode)!==null&&i!==void 0?i:null,v=hs((r=l.mode)!==null&&r!==void 0?r:null);g(u&&m&&v,"argument-error"),this.apiKey=u,this.operation=v,this.code=m,this.continueUrl=(a=l.continueUrl)!==null&&a!==void 0?a:null,this.languageCode=(s=l.lang)!==null&&s!==void 0?s:null,this.tenantId=(o=l.tenantId)!==null&&o!==void 0?o:null}static parseLink(e){let n=fs(e);try{return new t(n)}catch{return null}}};var te=class t{constructor(){this.providerId=t.PROVIDER_ID}static credential(e,n){return ke._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){let i=at.parseLink(n);return g(i,"argument-error"),ke._fromEmailAndCode(e,i.code,i.tenantId)}};te.PROVIDER_ID="password";te.EMAIL_PASSWORD_SIGN_IN_METHOD="password";te.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var st=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var ne=class extends st{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Pe=class t extends ne{constructor(){super("facebook.com")}static credential(e){return ee._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};Pe.FACEBOOK_SIGN_IN_METHOD="facebook.com";Pe.PROVIDER_ID="facebook.com";var Ce=class t extends ne{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return ee._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:n,oauthAccessToken:i}=e;if(!n&&!i)return null;try{return t.credential(n,i)}catch{return null}}};Ce.GOOGLE_SIGN_IN_METHOD="google.com";Ce.PROVIDER_ID="google.com";var Oe=class t extends ne{constructor(){super("github.com")}static credential(e){return ee._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return t.credential(e.oauthAccessToken)}catch{return null}}};Oe.GITHUB_SIGN_IN_METHOD="github.com";Oe.PROVIDER_ID="github.com";var Ne=class t extends ne{constructor(){super("twitter.com")}static credential(e,n){return ee._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return t.credentialFromTaggedObject(e)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:n,oauthTokenSecret:i}=e;if(!n||!i)return null;try{return t.credential(n,i)}catch{return null}}};Ne.TWITTER_SIGN_IN_METHOD="twitter.com";Ne.PROVIDER_ID="twitter.com";var De=class t{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,i,r=!1){let a=await q._fromIdTokenResponse(e,i,r),s=bi(i);return new t({user:a,providerId:s,_tokenResponse:i,operationType:n})}static async _forOperation(e,n,i){await e._updateTokensIfNecessary(i,!0);let r=bi(i);return new t({user:e,providerId:r,_tokenResponse:i,operationType:n})}};function bi(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}var dn=class t extends P{constructor(e,n,i,r){var a;super(n.code,n.message),this.operationType=i,this.user=r,Object.setPrototypeOf(this,t.prototype),this.customData={appName:e.name,tenantId:(a=e.tenantId)!==null&&a!==void 0?a:void 0,_serverResponse:n.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,n,i,r){return new t(e,n,i,r)}};function er(t,e,n,i){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(a=>{throw a.code==="auth/multi-factor-auth-required"?dn._fromErrorAndOperation(t,a,e,i):a})}async function ps(t,e,n=!1){let i=await Se(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return De._forOperation(t,"link",i)}async function ms(t,e,n=!1){let{auth:i}=t;if(O(i.app))return Promise.reject(G(i));let r="reauthenticate";try{let a=await Se(t,er(i,r,e,t),n);g(a.idToken,i,"internal-error");let s=In(a.idToken);g(s,i,"internal-error");let{sub:o}=s;return g(t.uid===o,i,"user-mismatch"),De._forOperation(t,r,a)}catch(a){throw a?.code==="auth/user-not-found"&&N(i,"user-mismatch"),a}}async function tr(t,e,n=!1){if(O(t.app))return Promise.reject(G(t));let i="signIn",r=await er(t,i,e),a=await De._fromIdTokenResponse(t,i,r);return n||await t._updateCurrentUser(a.user),a}async function nr(t,e){return tr(K(t),e)}async function gs(t){let e=K(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function wn(t,e,n){return O(t.app)?Promise.reject(G(t)):nr(C(t),te.credential(e,n)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&gs(t),i})}function ir(t,e,n,i){return C(t).onIdTokenChanged(e,n,i)}function rr(t,e,n){return C(t).beforeAuthStateChanged(e,n)}function Sn(t,e,n,i){return C(t).onAuthStateChanged(e,n,i)}function It(t){return C(t).signOut()}function _i(t,e){return A(t,"POST","/v2/accounts/mfaEnrollment:start",T(t,e))}function vs(t,e){return A(t,"POST","/v2/accounts/mfaEnrollment:finalize",T(t,e))}function ys(t,e){return A(t,"POST","/v2/accounts/mfaEnrollment:start",T(t,e))}function bs(t,e){return A(t,"POST","/v2/accounts/mfaEnrollment:finalize",T(t,e))}var ot="__sak";var lt=class{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(ot,"1"),this.storage.removeItem(ot),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){let n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var _s=1e3,Es=10,ct=class extends lt{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Gi(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let n of Object.keys(this.listeners)){let i=this.storage.getItem(n),r=this.localCache[n];i!==r&&e(n,r,i)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((s,o,l)=>{this.notifyListeners(s,l)});return}let i=e.key;n?this.detachListener():this.stopPolling();let r=()=>{let s=this.storage.getItem(i);!n&&this.localCache[i]===s||this.notifyListeners(i,s)},a=this.storage.getItem(i);qa()&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Es):r()}notifyListeners(e,n){this.localCache[e]=n;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:i}),!0)})},_s)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){let n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}};ct.type="LOCAL";var ar=ct;var Is=1e3;function Jt(t){var e,n;let i=t.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),r=RegExp(`${i}=([^;]+)`);return(n=(e=document.cookie.match(r))===null||e===void 0?void 0:e[1])!==null&&n!==void 0?n:null}function Xt(t){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${t.split(":")[3]}`}var un=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let n=new URL(`${window.location.origin}/__cookies__`);return n.searchParams.set("finalTarget",e),n}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,n){}async _get(e){if(!this._isAvailable())return null;let n=Xt(e);if(window.cookieStore){let i=await window.cookieStore.get(n);return i?.value}return Jt(n)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let i=Xt(e);document.cookie=`${i}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,n){if(!this._isAvailable())return;let i=Xt(e);if(window.cookieStore){let o=(u=>{let m=u.changed.find(f=>f.name===i);m&&n(m.value),u.deleted.find(f=>f.name===i)&&n(null)}),l=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(n,l),window.cookieStore.addEventListener("change",o)}let r=Jt(i),a=setInterval(()=>{let o=Jt(i);o!==r&&(n(o),r=o)},Is),s=()=>clearInterval(a);this.listenerUnsubscribes.set(n,s)}_removeListener(e,n){let i=this.listenerUnsubscribes.get(n);i&&(i(),this.listenerUnsubscribes.delete(n))}};un.type="COOKIE";var dt=class extends lt{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}};dt.type="SESSION";var An=dt;function Ts(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}var ut=class t{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let n=this.receivers.find(r=>r.isListeningto(e));if(n)return n;let i=new t(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let n=e,{eventId:i,eventType:r,data:a}=n.data,s=this.handlersMap[r];if(!s?.size)return;n.ports[0].postMessage({status:"ack",eventId:i,eventType:r});let o=Array.from(s).map(async u=>u(n.origin,a)),l=await Ts(o);n.ports[0].postMessage({status:"done",eventId:i,eventType:r,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};ut.receivers=[];function kn(t="",e=10){let n="";for(let i=0;i<e;i++)n+=Math.floor(Math.random()*10);return t+n}var hn=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,i=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let a,s;return new Promise((o,l)=>{let u=kn("",20);r.port1.start();let m=setTimeout(()=>{l(new Error("unsupported_event"))},i);s={messageChannel:r,onMessage(v){let f=v;if(f.data.eventId===u)switch(f.data.status){case"ack":clearTimeout(m),a=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(a),o(f.data.response);break;default:clearTimeout(m),clearTimeout(a),l(new Error("invalid_response"));break}}},this.handlers.add(s),r.port1.addEventListener("message",s.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[r.port2])}).finally(()=>{s&&this.removeMessageHandler(s)})}};function U(){return window}function ws(t){U().location.href=t}function sr(){return typeof U().WorkerGlobalScope<"u"&&typeof U().importScripts=="function"}async function Ss(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function As(){var t;return((t=navigator?.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function ks(){return sr()?self:null}var or="firebaseLocalStorageDb",Rs=1,ht="firebaseLocalStorage",lr="fbase_key",ie=class{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}};function Tt(t,e){return t.transaction([ht],e?"readwrite":"readonly").objectStore(ht)}function Ps(){let t=indexedDB.deleteDatabase(or);return new ie(t).toPromise()}function fn(){let t=indexedDB.open(or,Rs);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{let i=t.result;try{i.createObjectStore(ht,{keyPath:lr})}catch(r){n(r)}}),t.addEventListener("success",async()=>{let i=t.result;i.objectStoreNames.contains(ht)?e(i):(i.close(),await Ps(),e(await fn()))})})}async function Ei(t,e,n){let i=Tt(t,!0).put({[lr]:e,value:n});return new ie(i).toPromise()}async function Cs(t,e){let n=Tt(t,!1).get(e),i=await new ie(n).toPromise();return i===void 0?null:i.value}function Ii(t,e){let n=Tt(t,!0).delete(e);return new ie(n).toPromise()}var Os=800,Ns=3,ft=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await fn(),this.db)}async _withRetries(e){let n=0;for(;;)try{let i=await this._openDb();return await e(i)}catch(i){if(n++>Ns)throw i;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return sr()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ut._getInstance(ks()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await Ss(),!this.activeServiceWorker)return;this.sender=new hn(this.activeServiceWorker);let i=await this.sender._send("ping",{},800);i&&!((e=i[0])===null||e===void 0)&&e.fulfilled&&!((n=i[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||As()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await fn();return await Ei(e,ot,"1"),await Ii(e,ot),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(i=>Ei(i,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){let n=await this._withRetries(i=>Cs(i,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Ii(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let a=Tt(r,!1).getAll();return new ie(a).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let n=[],i=new Set;if(e.length!==0)for(let{fbase_key:r,value:a}of e)i.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(a)&&(this.notifyListeners(r,a),n.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!i.has(r)&&(this.notifyListeners(r,null),n.push(r));return n}notifyListeners(e,n){this.localCache[e]=n;let i=this.listeners[e];if(i)for(let r of Array.from(i))r(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Os)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};ft.type="LOCAL";var cr=ft;function Ti(t,e){return A(t,"POST","/v2/accounts/mfaSignIn:start",T(t,e))}function Ds(t,e){return A(t,"POST","/v2/accounts/mfaSignIn:finalize",T(t,e))}function Ls(t,e){return A(t,"POST","/v2/accounts/mfaSignIn:finalize",T(t,e))}var kl=Ji("rcb"),Rl=new Q(3e4,6e4);var Ge="recaptcha";async function xs(t,e,n){var i;if(!t._getRecaptchaConfig())try{await Za(t)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let a=r.session;if("phoneNumber"in r){g(a.type==="enroll",t,"internal-error");let s={idToken:a.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await we(t,s,"mfaSmsEnrollment",async(m,v)=>{if(v.phoneEnrollmentInfo.captchaResponse===Te){g(n?.type===Ge,m,"argument-error");let f=await Qt(m,v,n);return _i(m,f)}return _i(m,v)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneSessionInfo.sessionInfo}else{g(a.type==="signin",t,"internal-error");let s=((i=r.multiFactorHint)===null||i===void 0?void 0:i.uid)||r.multiFactorUid;g(s,t,"missing-multi-factor-info");let o={mfaPendingCredential:a.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await we(t,o,"mfaSmsSignIn",async(v,f)=>{if(f.phoneSignInInfo.captchaResponse===Te){g(n?.type===Ge,v,"argument-error");let h=await Qt(v,f,n);return Ti(v,h)}return Ti(v,f)},"PHONE_PROVIDER").catch(v=>Promise.reject(v))).phoneResponseInfo.sessionInfo}}else{let a={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await we(t,a,"sendVerificationCode",async(u,m)=>{if(m.captchaResponse===Te){g(n?.type===Ge,u,"argument-error");let v=await Qt(u,m,n);return yi(u,v)}return yi(u,m)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{n?._reset()}}async function Qt(t,e,n){g(n.type===Ge,t,"argument-error");let i=await n.verify();g(typeof i=="string",t,"argument-error");let r=Object.assign({},e);if("phoneEnrollmentInfo"in r){let a=r.phoneEnrollmentInfo.phoneNumber,s=r.phoneEnrollmentInfo.captchaResponse,o=r.phoneEnrollmentInfo.clientType,l=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:a,recaptchaToken:i,captchaResponse:s,clientType:o,recaptchaVersion:l}}),r}else if("phoneSignInInfo"in r){let a=r.phoneSignInInfo.captchaResponse,s=r.phoneSignInInfo.clientType,o=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:a,clientType:s,recaptchaVersion:o}}),r}else return Object.assign(r,{recaptchaToken:i}),r}var Le=class t{constructor(e){this.providerId=t.PROVIDER_ID,this.auth=K(e)}verifyPhoneNumber(e,n){return xs(this.auth,e,C(n))}static credential(e,n){return Re._fromVerification(e,n)}static credentialFromResult(e){let n=e;return t.credentialFromTaggedObject(n)}static credentialFromError(e){return t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:n,temporaryProof:i}=e;return n&&i?Re._fromTokenResponse(n,i):null}};Le.PROVIDER_ID="phone";Le.PHONE_SIGN_IN_METHOD="phone";function Ms(t,e){return e?F(e):(g(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}var xe=class extends Z{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return he(e,this._buildIdpRequest())}_linkToIdToken(e,n){return he(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return he(e,this._buildIdpRequest())}_buildIdpRequest(e){let n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}};function Us(t){return tr(t.auth,new xe(t),t.bypassAuthState)}function $s(t){let{auth:e,user:n}=t;return g(n,e,"internal-error"),ms(n,new xe(t),t.bypassAuthState)}async function Bs(t){let{auth:e,user:n}=t;return g(n,e,"internal-error"),ps(n,new xe(t),t.bypassAuthState)}var pt=class{constructor(e,n,i,r,a=!1){this.auth=e,this.resolver=i,this.user=r,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){let{urlResponse:n,sessionId:i,postBody:r,tenantId:a,error:s,type:o}=e;if(s){this.reject(s);return}let l={auth:this.auth,requestUri:n,sessionId:i,tenantId:a||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Us;case"linkViaPopup":case"linkViaRedirect":return Bs;case"reauthViaPopup":case"reauthViaRedirect":return $s;default:N(this.auth,"internal-error")}}resolve(e){V(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){V(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Fs=new Q(2e3,1e4);var pn=class t extends pt{constructor(e,n,i,r,a){super(e,n,r,a),this.provider=i,this.authWindow=null,this.pollId=null,t.currentPopupAction&&t.currentPopupAction.cancel(),t.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return g(e,this.auth,"internal-error"),e}async onExecution(){V(this.filter.length===1,"Popup operations only handle one event");let e=kn();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(M(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(M(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,t.currentPopupAction=null}pollUserCancellation(){let e=()=>{var n,i;if(!((i=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||i===void 0)&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(M(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Fs.get())};e()}};pn.currentPopupAction=null;var Vs="pendingRedirect",Ke=new Map,mn=class extends pt{constructor(e,n,i=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,i),this.eventId=null}async execute(){let e=Ke.get(this.auth._key());if(!e){try{let i=await js(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(i)}catch(n){e=()=>Promise.reject(n)}Ke.set(this.auth._key(),e)}return this.bypassAuthState||Ke.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function js(t,e){let n=Ws(e),i=zs(t);if(!await i._isAvailable())return!1;let r=await i._get(n)==="true";return await i._remove(n),r}function Hs(t,e){Ke.set(t._key(),e)}function zs(t){return F(t._redirectPersistence)}function Ws(t){return qe(Vs,t.config.apiKey,t.name)}async function qs(t,e,n=!1){if(O(t.app))return Promise.reject(G(t));let i=K(t),r=Ms(i,e),s=await new mn(i,r,n).execute();return s&&!n&&(delete s.user._redirectEventId,await i._persistUserIfCurrent(s.user),await i._setRedirectUser(null,e)),s}var Gs=600*1e3,gn=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(e,i)&&(n=!0,this.sendToConsumer(e,i),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Ks(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var i;if(e.error&&!dr(e)){let r=((i=e.error.code)===null||i===void 0?void 0:i.split("auth/")[1])||"internal-error";n.onError(M(this.auth,r))}else n.onAuthEvent(e)}isEventForConsumer(e,n){let i=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&i}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Gs&&this.cachedEventUids.clear(),this.cachedEventUids.has(wi(e))}saveEventToCache(e){this.cachedEventUids.add(wi(e)),this.lastProcessedEventTime=Date.now()}};function wi(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function dr({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function Ks(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return dr(t);default:return!1}}async function Ys(t,e={}){return A(t,"GET","/v1/projects",e)}var Js=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Xs=/^https?/;async function Qs(t){if(t.config.emulator)return;let{authorizedDomains:e}=await Ys(t);for(let n of e)try{if(Zs(n))return}catch{}N(t,"unauthorized-domain")}function Zs(t){let e=en(),{protocol:n,hostname:i}=new URL(e);if(t.startsWith("chrome-extension://")){let s=new URL(t);return s.hostname===""&&i===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&s.hostname===i}if(!Xs.test(n))return!1;if(Js.test(t))return i===t;let r=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(i)}var eo=new Q(3e4,6e4);function Si(){let t=U().___jsl;if(t?.H){for(let e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function to(t){return new Promise((e,n)=>{var i,r,a;function s(){Si(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Si(),n(M(t,"network-request-failed"))},timeout:eo.get()})}if(!((r=(i=U().gapi)===null||i===void 0?void 0:i.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((a=U().gapi)===null||a===void 0)&&a.load)s();else{let o=Ji("iframefcb");return U()[o]=()=>{gapi.load?s():n(M(t,"network-request-failed"))},Yi(`${Xa()}?onload=${o}`).catch(l=>n(l))}}).catch(e=>{throw Ye=null,e})}var Ye=null;function no(t){return Ye=Ye||to(t),Ye}var io=new Q(5e3,15e3),ro="__/auth/iframe",ao="emulator/auth/iframe",so={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},oo=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function lo(t){let e=t.config;g(e.authDomain,t,"auth-domain-config-required");let n=e.emulator?En(e,ao):`https://${t.config.authDomain}/${ro}`,i={apiKey:e.apiKey,appName:t.name,v:ue},r=oo.get(t.config.apiHost);r&&(i.eid=r);let a=t._getFrameworks();return a.length&&(i.fw=a.join(",")),`${n}?${se(i).slice(1)}`}async function co(t){let e=await no(t),n=U().gapi;return g(n,t,"internal-error"),e.open({where:document.body,url:lo(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:so,dontclear:!0},i=>new Promise(async(r,a)=>{await i.restyle({setHideOnLeave:!1});let s=M(t,"network-request-failed"),o=U().setTimeout(()=>{a(s)},io.get());function l(){U().clearTimeout(o),r(i)}i.ping(l).then(l,()=>{a(s)})}))}var uo={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ho=500,fo=600,po="_blank",mo="http://localhost",mt=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function go(t,e,n,i=ho,r=fo){let a=Math.max((window.screen.availHeight-r)/2,0).toString(),s=Math.max((window.screen.availWidth-i)/2,0).toString(),o="",l=Object.assign(Object.assign({},uo),{width:i.toString(),height:r.toString(),top:a,left:s}),u=S().toLowerCase();n&&(o=ji(u)?po:n),Fi(u)&&(e=e||mo,l.scrollbars="yes");let m=Object.entries(l).reduce((f,[h,p])=>`${f}${h}=${p},`,"");if(Wa(u)&&o!=="_self")return vo(e||"",o),new mt(null);let v=window.open(e||"",o,m);g(v,t,"popup-blocked");try{v.focus()}catch{}return new mt(v)}function vo(t,e){let n=document.createElement("a");n.href=t,n.target=e;let i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(i)}var yo="__/auth/handler",bo="emulator/auth/handler",_o=encodeURIComponent("fac");async function Ai(t,e,n,i,r,a){g(t.config.authDomain,t,"auth-domain-config-required"),g(t.config.apiKey,t,"invalid-api-key");let s={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:i,v:ue,eventId:r};if(e instanceof st){e.setDefaultLanguage(t.languageCode),s.providerId=e.providerId||"",Yn(e.getCustomParameters())||(s.customParameters=JSON.stringify(e.getCustomParameters()));for(let[m,v]of Object.entries(a||{}))s[m]=v}if(e instanceof ne){let m=e.getScopes().filter(v=>v!=="");m.length>0&&(s.scopes=m.join(","))}t.tenantId&&(s.tid=t.tenantId);let o=s;for(let m of Object.keys(o))o[m]===void 0&&delete o[m];let l=await t._getAppCheckToken(),u=l?`#${_o}=${encodeURIComponent(l)}`:"";return`${Eo(t)}?${se(o).slice(1)}${u}`}function Eo({config:t}){return t.emulator?En(t,bo):`https://${t.authDomain}/${yo}`}var Zt="webStorageSupport",vn=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=An,this._completeRedirectFn=qs,this._overrideRedirectResult=Hs}async _openPopup(e,n,i,r){var a;V((a=this.eventManagers[e._key()])===null||a===void 0?void 0:a.manager,"_initialize() not called before _openPopup()");let s=await Ai(e,n,i,en(),r);return go(e,s,kn())}async _openRedirect(e,n,i,r){await this._originValidation(e);let a=await Ai(e,n,i,en(),r);return ws(a),new Promise(()=>{})}_initialize(e){let n=e._key();if(this.eventManagers[n]){let{manager:r,promise:a}=this.eventManagers[n];return r?Promise.resolve(r):(V(a,"If manager is not set, promise should be"),a)}let i=this.initAndGetManager(e);return this.eventManagers[n]={promise:i},i.catch(()=>{delete this.eventManagers[n]}),i}async initAndGetManager(e){let n=await co(e),i=new gn(e);return n.register("authEvent",r=>(g(r?.authEvent,e,"invalid-auth-event"),{status:i.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:i},this.iframes[e._key()]=n,i}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Zt,{type:Zt},r=>{var a;let s=(a=r?.[0])===null||a===void 0?void 0:a[Zt];s!==void 0&&n(!!s),N(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Qs(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Gi()||Vi()||Tn()}},ur=vn,gt=class{constructor(e){this.factorId=e}_process(e,n,i){switch(n.type){case"enroll":return this._finalizeEnroll(e,n.credential,i);case"signin":return this._finalizeSignIn(e,n.credential);default:return x("unexpected MultiFactorSessionType")}}},yn=class t extends gt{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new t(e)}_finalizeEnroll(e,n,i){return vs(e,{idToken:n,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,n){return Ds(e,{mfaPendingCredential:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},vt=class{constructor(){}static assertion(e){return yn._fromCredential(e)}};vt.FACTOR_ID="phone";var yt=class{static assertionForEnrollment(e,n){return bt._fromSecret(e,n)}static assertionForSignIn(e,n){return bt._fromEnrollmentId(e,n)}static async generateSecret(e){var n;let i=e;g(typeof((n=i.user)===null||n===void 0?void 0:n.auth)<"u","internal-error");let r=await ys(i.user.auth,{idToken:i.credential,totpEnrollmentInfo:{}});return _t._fromStartTotpMfaEnrollmentResponse(r,i.user.auth)}};yt.FACTOR_ID="totp";var bt=class t extends gt{constructor(e,n,i){super("totp"),this.otp=e,this.enrollmentId=n,this.secret=i}static _fromSecret(e,n){return new t(n,void 0,e)}static _fromEnrollmentId(e,n){return new t(n,e)}async _finalizeEnroll(e,n,i){return g(typeof this.secret<"u",e,"argument-error"),bs(e,{idToken:n,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,n){g(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let i={verificationCode:this.otp};return Ls(e,{mfaPendingCredential:n,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},_t=class t{constructor(e,n,i,r,a,s,o){this.sessionInfo=s,this.auth=o,this.secretKey=e,this.hashingAlgorithm=n,this.codeLength=i,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=a}static _fromStartTotpMfaEnrollmentResponse(e,n){return new t(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,n)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,n){var i;let r=!1;return(ze(e)||ze(n))&&(r=!0),r&&(ze(e)&&(e=((i=this.auth.currentUser)===null||i===void 0?void 0:i.email)||"unknownuser"),ze(n)&&(n=this.auth.name)),`otpauth://totp/${n}:${e}?secret=${this.secretKey}&issuer=${n}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ze(t){return typeof t>"u"||t?.length===0}var ki="@firebase/auth",Ri="1.10.8";var bn=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let n=this.auth.onIdTokenChanged(i=>{e(i?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){g(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Io(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function To(t){de(new D("auth",(e,{options:n})=>{let i=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),{apiKey:s,authDomain:o}=i.options;g(s&&!s.includes(":"),"invalid-api-key",{appName:i.name});let l={apiKey:s,authDomain:o,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ki(t)},u=new on(i,r,a,l);return es(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,i)=>{e.getProvider("auth-internal").initialize()})),de(new D("auth-internal",e=>{let n=K(e.getProvider("auth").getImmediate());return(i=>new bn(i))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),z(ki,Ri,Io(t)),z(ki,Ri,"esm2017")}var wo=300,So=Nt("authIdTokenMaxAge")||wo,Pi=null,Ao=t=>async e=>{let n=e&&await e.getIdTokenResult(),i=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(i&&i>So)return;let r=n?.token;Pi!==r&&(Pi=r,await fetch(t,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function Rn(t=ci()){let e=Gt(t,"auth");if(e.isInitialized())return e.getImmediate();let n=Xi(t,{popupRedirectResolver:ur,persistence:[cr,ar,An]}),i=Nt("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){let a=new URL(i,location.origin);if(location.origin===a.origin){let s=Ao(a.toString());rr(n,s,()=>s(n.currentUser)),ir(n,o=>s(o))}}let r=Bn("auth");return r&&Qi(n,`http://${r}`),n}function ko(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}Ya({loadJS(t){return new Promise((e,n)=>{let i=document.createElement("script");i.setAttribute("src",t),i.onload=e,i.onerror=r=>{let a=M("internal-error");a.customData=r,n(a)},i.type="text/javascript",i.charset="UTF-8",ko().appendChild(i)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});To("Browser");var Ro=Kt(k),fe=Rn(Ro),Po=[{label:"Hero Kozmetik",url:"/img/hero-kozmetik.jpg"},{label:"Kurumsal Ofis",url:"/img/kurumsal-ofis.jpg"},{label:"Marka Stratejisi",url:"/img/marka-stratejisi.jpg"},{label:"Uluslararas\u0131 Fuar",url:"/img/uluslararasi-fuar.jpg"},{label:"Ar-Ge Laboratuvar\u0131",url:"/img/arge-laboratuvar.jpg"},{label:"Dijital Pazarlama",url:"/img/dijital-pazarlama.jpg"},{label:"Isparta G\xFCl Hasad\u0131",url:"/img/isparta-gul-hasadi.jpg"},{label:"\xDCretim Tesisi",url:"/img/uretim-tesisi.jpg"},{label:"Turquality Seminer",url:"/img/turquality-seminer.jpg"},{label:"Do\u011Fal \xDCr\xFCnler",url:"/img/dogal-urunler.jpg"},{label:"Dr. Selin Aky\xFCrek",url:"/img/ekip-selin-akyurek.jpg"},{label:"Murat Erdem",url:"/img/ekip-murat-erdem.jpg"},{label:"Ecem Y\u0131ld\u0131z",url:"/img/ekip-ecem-yildiz.jpg"},{label:"Video Kapa\u011F\u0131",url:"/img/video-kapak.jpg"}],hr={home:{tr:"Anasayfa",urlTr:"/",urlEn:"/en"},corporate:{tr:"Kurumsal",urlTr:"/kurumsal",urlEn:"/en/about"},services:{tr:"Hizmetler",urlTr:"/hizmetler",urlEn:"/en/services"},team:{tr:"Dan\u0131\u015Fmanlar\u0131m\u0131z",urlTr:"/danismanlarimiz",urlEn:"/en/consultants"},gallery:{tr:"Galeri",urlTr:"/galeri",urlEn:"/en/gallery"},articles:{tr:"Makaleler",urlTr:"/makaleler",urlEn:"/en/articles"},contact:{tr:"\u0130leti\u015Fim",urlTr:"/iletisim",urlEn:"/en/contact"}},d={user:null,tab:"dashboard",data:null,messages:[],editingPageId:null,editingArticle:null,editingGallery:null,editingService:null,editingTeam:null,langTab:"tr"},I=document.getElementById("adminRoot"),Pn=document.getElementById("adminToast");function c(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var fr=null;function E(t,e="ok"){Pn.textContent=t,Pn.className=`toast show ${e}`,clearTimeout(fr),fr=setTimeout(()=>{Pn.className="toast"},3400)}async function w(t,e={}){if(!fe.currentUser)throw new Error("Oturum bulunamad\u0131.");let n=await fe.currentUser.getIdToken(),i=await fetch(t,{...e,headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`,...e.headers||{}}}),r=await i.json().catch(()=>({}));if(!i.ok)throw new Error(r.error||`Hata (${i.status})`);return r}async function R(){let t=await w("/api/admin/content");d.data=t.site,d.messages=t.messages||[]}function On(t=""){I.innerHTML=`
  <div class="login-shell">
    <div class="login-card">
      <div class="login-brand">
        <img src="/img/logo-mark.svg" alt="Aurenis Logo">
        <div>
          <span>Aurenis CMS</span>
          <h1>Y\xF6netim Paneli</h1>
        </div>
      </div>
      <p style="color:var(--muted);margin-bottom:20px;font-size:0.9rem;">
        Sayfa, makale, galeri, hizmet ve ekip i\xE7eriklerini T\xFCrk\xE7e ve \u0130ngilizce olarak y\xF6netmek i\xE7in giri\u015F yap\u0131n.
      </p>
      ${t?`<div class="alert-box alert-err" role="alert">${c(t)}</div>`:""}
      <form id="loginForm">
        <div class="field">
          <label for="loginEmail">Y\xF6netici E-posta</label>
          <input id="loginEmail" name="email" type="email" required autocomplete="username" placeholder="yonetici@firma.com">
        </div>
        <div class="field">
          <label for="loginPass">Parola</label>
          <input id="loginPass" name="password" type="password" required autocomplete="current-password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022">
        </div>
        <button id="loginSubmit" class="btn btn-primary" type="submit" style="width:100%;margin-top:6px;">Panele Giri\u015F Yap</button>
      </form>
      <div style="margin-top:20px;text-align:center;">
        <a href="/">&larr; Canl\u0131 siteye d\xF6n</a>
      </div>
    </div>
  </div>`,document.getElementById("loginForm").addEventListener("submit",async n=>{n.preventDefault();let i=document.getElementById("loginEmail").value.trim(),r=document.getElementById("loginPass").value,a=document.getElementById("loginSubmit");a.disabled=!0,a.textContent="Giri\u015F yap\u0131l\u0131yor...";try{await wn(fe,i,r)}catch(s){let o="Giri\u015F ba\u015Far\u0131s\u0131z. E-posta veya parola hatal\u0131.";s?.code==="auth/too-many-requests"&&(o="\xC7ok fazla hatal\u0131 deneme yap\u0131ld\u0131. L\xFCtfen biraz sonra tekrar deneyin."),On(o)}})}function Me(t,e){let n=Po.map(i=>`<option value="${c(i.url)}" ${i.url===e?"selected":""}>${c(i.label)}</option>`).join("");return`
  <div class="media-picker-row">
    <img id="${t}_preview" class="media-preview" src="${c(e||"/img/hero-kozmetik.jpg")}" alt="\xD6nizleme">
    <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;">
      <input id="${t}" name="${t}" type="text" value="${c(e||"")}" placeholder="/img/... veya https://...">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <select data-media-select="${t}" style="width:auto;padding:6px 10px;font-size:0.82rem;">
          <option value="">K\xFCt\xFCphaneden se\xE7...</option>
          ${n}
        </select>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          Bilgisayardan Y\xFCkle
          <input type="file" accept="image/jpeg,image/png,image/webp" data-media-upload="${t}" style="display:none;">
        </label>
      </div>
    </div>
  </div>`}function Co(){I.querySelectorAll("[data-media-select]").forEach(t=>{let e=t.getAttribute("data-media-select");t.addEventListener("change",()=>{if(!t.value)return;let n=document.getElementById(e),i=document.getElementById(`${e}_preview`);n&&(n.value=t.value),i&&(i.src=t.value)})}),I.querySelectorAll("[data-media-upload]").forEach(t=>{let e=t.getAttribute("data-media-upload");t.addEventListener("change",async()=>{let n=t.files&&t.files[0];if(!n)return;if(n.size>480*1024){E("G\xF6rsel boyutu en fazla 480 KB olmal\u0131d\u0131r.","err");return}let i=new FileReader;i.onload=async()=>{try{let r=String(i.result||"").split(",")[1]||"",a=await w("/api/admin/media",{method:"POST",body:JSON.stringify({filename:n.name,mimeType:n.type,dataBase64:r})}),s=document.getElementById(e),o=document.getElementById(`${e}_preview`);s&&(s.value=a.url),o&&(o.src=a.url),E("G\xF6rsel y\xFCklendi.")}catch(r){E(r.message,"err")}},i.readAsDataURL(n)})})}function pe(t){return`
  <div class="rte-toolbar" data-rte-for="${t}">
    <button type="button" data-wrap="<h2>,</h2>">Alt Ba\u015Fl\u0131k (H2)</button>
    <button type="button" data-wrap="<p>,</p>">Paragraf</button>
    <button type="button" data-wrap="<strong>,</strong>">Kal\u0131n</button>
    <button type="button" data-wrap="<em>,</em>">\u0130talik</button>
    <button type="button" data-insert="<ul>
  <li>Madde 1</li>
  <li>Madde 2</li>
</ul>">S\u0131ras\u0131z Liste</button>
    <button type="button" data-insert="<ol>
  <li>Ad\u0131m 1</li>
  <li>Ad\u0131m 2</li>
</ol>">S\u0131ral\u0131 Liste</button>
  </div>`}function Oo(){I.querySelectorAll(".rte-toolbar").forEach(t=>{let e=t.getAttribute("data-rte-for");t.querySelectorAll("button").forEach(n=>{n.addEventListener("click",()=>{let i=document.getElementById(e);if(!i)return;let r=i.selectionStart||0,a=i.selectionEnd||0,s=i.value.slice(r,a),o="";if(n.dataset.wrap){let[l,u]=n.dataset.wrap.split(",");o=`${l}${s||"Metin"}${u}`}else n.dataset.insert&&(o=n.dataset.insert);i.value=i.value.slice(0,r)+o+i.value.slice(a),i.focus()})})})}function No(){let t=d.data,e=Object.keys(t.pages||{}).length,n=d.messages.filter(i=>i.status==="new").length;return`
  <div class="topbar">
    <div>
      <h1>\u0130\xE7erik Y\xF6netim \xD6zeti</h1>
      <p>Aurenis Dan\u0131\u015Fmanl\u0131k T\xFCrk\xE7e ve \u0130ngilizce web sitesinin t\xFCm i\xE7eriklerini buradan y\xF6netebilirsiniz.</p>
    </div>
    <div class="topbar-actions">
      <a class="btn btn-outline" href="/" target="_blank" rel="noopener">Canl\u0131 Siteyi A\xE7 (TR) &#8599;</a>
      <a class="btn btn-outline" href="/en" target="_blank" rel="noopener">Live Site (EN) &#8599;</a>
    </div>
  </div>

  <div class="stats-cards">
    <div class="stat-card" data-jump="pages"><div class="num">${e}</div><div class="lbl">Y\xF6netilebilir Sayfa (TR/EN)</div></div>
    <div class="stat-card" data-jump="articles"><div class="num">${t.articles.length}</div><div class="lbl">Makale</div></div>
    <div class="stat-card" data-jump="gallery"><div class="num">${t.gallery.length}</div><div class="lbl">Galeri \xD6\u011Fesi (Foto\u011Fraf & Video)</div></div>
    <div class="stat-card" data-jump="services"><div class="num">${t.services.length}</div><div class="lbl">Dan\u0131\u015Fmanl\u0131k Hizmeti</div></div>
    <div class="stat-card" data-jump="team"><div class="num">${t.team.length}</div><div class="lbl">Dan\u0131\u015Fman Profili</div></div>
    <div class="stat-card" data-jump="messages"><div class="num">${d.messages.length}</div><div class="lbl">\u0130leti\u015Fim Mesaj\u0131 (${n} yeni)</div></div>
  </div>

  <div class="panel-card">
    <h2>H\u0131zl\u0131 \u0130\u015Flemler</h2>
    <div style="display:flex;flex-wrap:wrap;gap:10px;">
      <button class="btn btn-primary" data-jump="pages">Sayfalar\u0131 D\xFCzenle</button>
      <button class="btn btn-gold" id="dashNewArticle">+ Yeni Makale Ekle</button>
      <button class="btn btn-outline" id="dashNewGallery">+ Galeriye Foto\u011Fraf / Video Ekle</button>
      <button class="btn btn-outline" data-jump="settings">Genel Site Ayarlar\u0131</button>
    </div>
  </div>

  <div class="panel-card">
    <h2>Son Makaleler</h2>
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Ba\u015Fl\u0131k (TR)</th><th>Ba\u015Fl\u0131k (EN)</th><th>Kategori</th><th>Tarih</th><th>Durum</th></tr></thead>
        <tbody>
          ${t.articles.map(i=>`
          <tr>
            <td><strong>${c(i.title?.tr)}</strong></td>
            <td>${c(i.title?.en)}</td>
            <td>${c(i.category?.tr)}</td>
            <td>${c(i.date)}</td>
            <td><span class="pill ${i.published!==!1?"pill-ok":"pill-muted"}">${i.published!==!1?"Yay\u0131nda":"Taslak"}</span></td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>`}function Do(){let t=Object.values(d.data.pages||{}).sort((e,n)=>(e.order||99)-(n.order||99));if(d.editingPageId){let e=d.data.pages[d.editingPageId],n=hr[d.editingPageId]||{tr:d.editingPageId,urlTr:"/",urlEn:"/en"};return`
    <div class="topbar">
      <div>
        <h1>Sayfa D\xFCzenle: ${c(n.tr)}</h1>
        <p>T\xFCrk\xE7e ve \u0130ngilizce i\xE7erikleri ayr\u0131 ayr\u0131 d\xFCzenleyip kaydedin. De\u011Fi\u015Fiklikler an\u0131nda canl\u0131 sitede yay\u0131nlan\u0131r.</p>
      </div>
      <div class="topbar-actions">
        <a class="btn btn-outline" href="${n.urlTr}" target="_blank" rel="noopener">TR \xD6nizle &#8599;</a>
        <a class="btn btn-outline" href="${n.urlEn}" target="_blank" rel="noopener">EN \xD6nizle &#8599;</a>
        <button class="btn btn-outline" id="cancelPageEdit">&larr; Listeye D\xF6n</button>
      </div>
    </div>

    <form id="pageForm" class="panel-card">
      <div class="lang-tabs">
        <button type="button" class="lang-tab ${d.langTab==="tr"?"active":""}" data-lang-tab="tr">T\xFCrk\xE7e \u0130\xE7erik (TR)</button>
        <button type="button" class="lang-tab ${d.langTab==="en"?"active":""}" data-lang-tab="en">English Content (EN)</button>
      </div>

      <div data-lang-panel="tr" style="${d.langTab==="tr"?"":"display:none;"}">
        <div class="form-grid-2">
          <div class="field">
            <label for="pMenuTr">Men\xFC Ba\u015Fl\u0131\u011F\u0131 (TR)</label>
            <input id="pMenuTr" name="menuTitle_tr" type="text" value="${c(e.menuTitle?.tr)}" required>
          </div>
          <div class="field">
            <label for="pTitleTr">Sayfa Ana Ba\u015Fl\u0131\u011F\u0131 (TR)</label>
            <input id="pTitleTr" name="title_tr" type="text" value="${c(e.title?.tr)}" required>
          </div>
        </div>
        <div class="field">
          <label for="pSubTr">Alt Ba\u015Fl\u0131k / \xD6zet (TR)</label>
          <textarea id="pSubTr" name="subtitle_tr" rows="2">${c(e.subtitle?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="pBodyTr">Sayfa \u0130\xE7eri\u011Fi (TR \xB7 HTML destekli)</label>
          ${pe("pBodyTr")}
          <textarea id="pBodyTr" name="body_tr" class="code-area">${c(e.body?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="pSeoTr">SEO Meta A\xE7\u0131klamas\u0131 (TR)</label>
          <input id="pSeoTr" name="seo_tr" type="text" value="${c(e.seoDescription?.tr)}">
        </div>
      </div>

      <div data-lang-panel="en" style="${d.langTab==="en"?"":"display:none;"}">
        <div class="form-grid-2">
          <div class="field">
            <label for="pMenuEn">Menu Label (EN)</label>
            <input id="pMenuEn" name="menuTitle_en" type="text" value="${c(e.menuTitle?.en)}" required>
          </div>
          <div class="field">
            <label for="pTitleEn">Page Heading (EN)</label>
            <input id="pTitleEn" name="title_en" type="text" value="${c(e.title?.en)}" required>
          </div>
        </div>
        <div class="field">
          <label for="pSubEn">Subtitle / Summary (EN)</label>
          <textarea id="pSubEn" name="subtitle_en" rows="2">${c(e.subtitle?.en)}</textarea>
        </div>
        <div class="field">
          <label for="pBodyEn">Page Body (EN \xB7 HTML supported)</label>
          ${pe("pBodyEn")}
          <textarea id="pBodyEn" name="body_en" class="code-area">${c(e.body?.en)}</textarea>
        </div>
        <div class="field">
          <label for="pSeoEn">SEO Meta Description (EN)</label>
          <input id="pSeoEn" name="seo_en" type="text" value="${c(e.seoDescription?.en)}">
        </div>
      </div>

      <div class="field" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line);">
        <label for="pImage">Kapak G\xF6rseli</label>
        ${Me("pImage",e.image)}
      </div>

      <div style="display:flex;gap:10px;margin-top:20px;">
        <button id="savePageBtn" class="btn btn-primary" type="submit">De\u011Fi\u015Fiklikleri Kaydet</button>
        <button class="btn btn-outline" type="button" id="cancelPageEdit2">\u0130ptal</button>
      </div>
    </form>`}return`
  <div class="topbar">
    <div>
      <h1>Sayfalar (TR / EN)</h1>
      <p>Sitedeki 7 temel sayfan\u0131n ba\u015Fl\u0131k, men\xFC etiketi, metin ve g\xF6rsellerini d\xFCzenleyin.</p>
    </div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>G\xF6rsel</th><th>Men\xFC (TR / EN)</th><th>Sayfa Ba\u015Fl\u0131\u011F\u0131 (TR)</th><th>URL</th><th>\u0130\u015Flem</th></tr></thead>
        <tbody>
          ${t.map(e=>{let n=hr[e.id]||{urlTr:"/",urlEn:"/en"};return`
          <tr>
            <td><img class="thumb" src="${c(e.image||"/img/hero-kozmetik.jpg")}" alt=""></td>
            <td><strong>${c(e.menuTitle?.tr)}</strong><br><span style="color:var(--muted);font-size:0.82rem;">${c(e.menuTitle?.en)}</span></td>
            <td>${c(e.title?.tr)}</td>
            <td style="font-size:0.82rem;"><code>${c(n.urlTr)}</code><br><code>${c(n.urlEn)}</code></td>
            <td>
              <button class="btn btn-primary btn-sm" data-edit-page="${c(e.id)}">D\xFCzenle</button>
              <a class="btn btn-outline btn-sm" href="${c(n.urlTr)}" target="_blank" rel="noopener">G\xF6r\xFCnt\xFCle</a>
            </td>
          </tr>`}).join("")}
        </tbody>
      </table>
    </div>
  </div>`}function Lo(){if(d.editingArticle){let t=d.editingArticle,e=!t.id;return`
    <div class="topbar">
      <div>
        <h1>${e?"Yeni Makale Olu\u015Ftur":"Makale D\xFCzenle"}</h1>
        <p>Her makalenin T\xFCrk\xE7e ve \u0130ngilizce ba\u015Fl\u0131k, kategori, etiket ve metinlerini ayr\u0131 ayr\u0131 girebilirsiniz.</p>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-outline" id="cancelArticleEdit">&larr; Makalelere D\xF6n</button>
      </div>
    </div>

    <form id="articleForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field">
          <label for="aAuthor">Yazar</label>
          <input id="aAuthor" name="author" type="text" value="${c(t.author||"Dr. Selin Aky\xFCrek")}" required>
        </div>
        <div class="field">
          <label for="aDate">Yay\u0131n Tarihi</label>
          <input id="aDate" name="date" type="date" value="${c(t.date||new Date().toISOString().slice(0,10))}" required>
        </div>
      </div>

      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="aPublished" type="checkbox" ${t.published!==!1?"checked":""} style="width:auto;">
          Makale sitede yay\u0131nda olsun
        </label>
      </div>

      <div class="lang-tabs">
        <button type="button" class="lang-tab ${d.langTab==="tr"?"active":""}" data-lang-tab="tr">T\xFCrk\xE7e (TR)</button>
        <button type="button" class="lang-tab ${d.langTab==="en"?"active":""}" data-lang-tab="en">English (EN)</button>
      </div>

      <div data-lang-panel="tr" style="${d.langTab==="tr"?"":"display:none;"}">
        <div class="form-grid-2">
          <div class="field">
            <label for="aTitleTr">Makale Ba\u015Fl\u0131\u011F\u0131 (TR)</label>
            <input id="aTitleTr" type="text" value="${c(t.title?.tr)}" required>
          </div>
          <div class="field">
            <label for="aSlugTr">URL K\u0131sa Ad\u0131 / Slug (TR)</label>
            <input id="aSlugTr" type="text" value="${c(t.slug?.tr)}" placeholder="otomatik olu\u015Fturulur">
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="aCatTr">Kategori (TR)</label>
            <input id="aCatTr" type="text" value="${c(t.category?.tr)}" required placeholder="\xD6rn. Turquality ve Devlet Destekleri">
          </div>
          <div class="field">
            <label for="aTagsTr">Etiketler (TR \xB7 virg\xFClle ay\u0131r\u0131n)</label>
            <input id="aTagsTr" type="text" value="${c((t.tags?.tr||[]).join(", "))}" placeholder="turquality, kozmetik, ihracat">
          </div>
        </div>
        <div class="field">
          <label for="aExcTr">K\u0131sa \xD6zet (TR)</label>
          <textarea id="aExcTr" rows="2" required>${c(t.excerpt?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="aBodyTr">Makale \u0130\xE7eri\u011Fi (TR)</label>
          ${pe("aBodyTr")}
          <textarea id="aBodyTr" class="code-area" required>${c(t.body?.tr)}</textarea>
        </div>
      </div>

      <div data-lang-panel="en" style="${d.langTab==="en"?"":"display:none;"}">
        <div class="form-grid-2">
          <div class="field">
            <label for="aTitleEn">Article Title (EN)</label>
            <input id="aTitleEn" type="text" value="${c(t.title?.en)}" required>
          </div>
          <div class="field">
            <label for="aSlugEn">URL Slug (EN)</label>
            <input id="aSlugEn" type="text" value="${c(t.slug?.en)}" placeholder="auto-generated">
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="aCatEn">Category (EN)</label>
            <input id="aCatEn" type="text" value="${c(t.category?.en)}" required placeholder="e.g. Turquality and Government Incentives">
          </div>
          <div class="field">
            <label for="aTagsEn">Tags (EN \xB7 comma-separated)</label>
            <input id="aTagsEn" type="text" value="${c((t.tags?.en||[]).join(", "))}" placeholder="turquality, cosmetics, export">
          </div>
        </div>
        <div class="field">
          <label for="aExcEn">Short Excerpt (EN)</label>
          <textarea id="aExcEn" rows="2" required>${c(t.excerpt?.en)}</textarea>
        </div>
        <div class="field">
          <label for="aBodyEn">Article Body (EN)</label>
          ${pe("aBodyEn")}
          <textarea id="aBodyEn" class="code-area" required>${c(t.body?.en)}</textarea>
        </div>
      </div>

      <div class="field" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line);">
        <label for="aImage">Kapak G\xF6rseli</label>
        ${Me("aImage",t.image||"/img/dogal-urunler.jpg")}
      </div>

      <div style="display:flex;gap:10px;margin-top:20px;">
        <button class="btn btn-primary" type="submit">${e?"Makaleyi Yay\u0131nla":"De\u011Fi\u015Fiklikleri Kaydet"}</button>
        <button class="btn btn-outline" type="button" id="cancelArticleEdit2">\u0130ptal</button>
      </div>
    </form>`}return`
  <div class="topbar">
    <div>
      <h1>Makaleler (Blog)</h1>
      <p>Kategori ve etiketli T\xFCrk\xE7e / \u0130ngilizce makalelerinizi ekleyin, d\xFCzenleyin veya kald\u0131r\u0131n.</p>
    </div>
    <div class="topbar-actions">
      <button id="newArticleBtn" class="btn btn-primary">+ Yeni Makale Ekle</button>
    </div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>G\xF6rsel</th><th>Ba\u015Fl\u0131k (TR / EN)</th><th>Kategori & Etiketler</th><th>Tarih</th><th>Durum</th><th>\u0130\u015Flem</th></tr></thead>
        <tbody>
          ${d.data.articles.map(t=>`
          <tr>
            <td><img class="thumb" src="${c(t.image)}" alt=""></td>
            <td><strong>${c(t.title?.tr)}</strong><br><span style="color:var(--muted);font-size:0.82rem;">${c(t.title?.en)}</span></td>
            <td>
              <span class="pill pill-new">${c(t.category?.tr)}</span>
              <div style="font-size:0.78rem;color:var(--muted);margin-top:4px;">${c((t.tags?.tr||[]).map(e=>`#${e}`).join(" "))}</div>
            </td>
            <td>${c(t.date)}</td>
            <td><span class="pill ${t.published!==!1?"pill-ok":"pill-muted"}">${t.published!==!1?"Yay\u0131nda":"Taslak"}</span></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-primary btn-sm" data-edit-article="${c(t.id)}">D\xFCzenle</button>
              <button class="btn btn-danger btn-sm" data-del-article="${c(t.id)}">Sil</button>
            </td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>`}function xo(){if(d.editingGallery){let t=d.editingGallery,e=!t.id;return`
    <div class="topbar">
      <div>
        <h1>${e?"Yeni Galeri \xD6\u011Fesi Ekle":"Galeri \xD6\u011Fesini D\xFCzenle"}</h1>
        <p>Foto\u011Fraf veya video ekleyip T\xFCrk\xE7e ve \u0130ngilizce ba\u015Fl\u0131k ile a\xE7\u0131klamalar\u0131n\u0131 girin.</p>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-outline" id="cancelGalleryEdit">&larr; Galeriye D\xF6n</button>
      </div>
    </div>

    <form id="galleryForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field">
          <label for="gType">T\xFCr</label>
          <select id="gType">
            <option value="image" ${t.type!=="video"?"selected":""}>Foto\u011Fraf</option>
            <option value="video" ${t.type==="video"?"selected":""}>Video (MP4)</option>
          </select>
        </div>
        <div class="field">
          <label for="gOrder">S\u0131ra Numaras\u0131</label>
          <input id="gOrder" type="number" min="1" max="999" value="${c(t.order||d.data.gallery.length+1)}">
        </div>
      </div>

      <div class="field">
        <label for="gSrc">Medya Dosyas\u0131 (URL veya Y\xFCkle)</label>
        ${Me("gSrc",t.src||"/img/dogal-urunler.jpg")}
      </div>

      <div class="field">
        <label for="gPoster">Video Kapak G\xF6rseli (yaln\u0131zca video i\xE7in)</label>
        <input id="gPoster" type="text" value="${c(t.poster||"")}" placeholder="/img/video-kapak.jpg">
      </div>

      <div class="form-grid-2">
        <div class="field">
          <label for="gTitleTr">Ba\u015Fl\u0131k (TR)</label>
          <input id="gTitleTr" type="text" value="${c(t.title?.tr)}" required>
        </div>
        <div class="field">
          <label for="gTitleEn">Title (EN)</label>
          <input id="gTitleEn" type="text" value="${c(t.title?.en)}" required>
        </div>
      </div>

      <div class="form-grid-2">
        <div class="field">
          <label for="gDescTr">A\xE7\u0131klama (TR)</label>
          <textarea id="gDescTr" rows="3" required>${c(t.description?.tr)}</textarea>
        </div>
        <div class="field">
          <label for="gDescEn">Description (EN)</label>
          <textarea id="gDescEn" rows="3" required>${c(t.description?.en)}</textarea>
        </div>
      </div>

      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="gPublished" type="checkbox" ${t.published!==!1?"checked":""} style="width:auto;">
          Galeride yay\u0131nda olsun
        </label>
      </div>

      <div style="display:flex;gap:10px;margin-top:16px;">
        <button class="btn btn-primary" type="submit">${e?"Galeriye Ekle":"Kaydet"}</button>
        <button class="btn btn-outline" type="button" id="cancelGalleryEdit2">\u0130ptal</button>
      </div>
    </form>`}return`
  <div class="topbar">
    <div>
      <h1>Galeri Y\xF6netimi</h1>
      <p>Toplam ${d.data.gallery.length} \xF6\u011Fe (foto\u011Fraf ve tan\u0131t\u0131m videosu). Ba\u015Fl\u0131k ve a\xE7\u0131klamalar\u0131 TR/EN d\xFCzenleyebilirsiniz.</p>
    </div>
    <div class="topbar-actions">
      <button id="newGalleryBtn" class="btn btn-primary">+ Yeni Foto\u011Fraf / Video</button>
    </div>
  </div>
  <div class="gallery-admin-grid">
    ${d.data.gallery.map(t=>`
    <div class="gallery-admin-card">
      ${t.type==="video"?`<video src="${c(t.src)}" poster="${c(t.poster||"/img/video-kapak.jpg")}" muted></video>`:`<img src="${c(t.src)}" alt="${c(t.title?.tr)}">`}
      <div class="gallery-admin-body">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="pill ${t.type==="video"?"pill-new":"pill-ok"}">${t.type==="video"?"Video":"Foto\u011Fraf"} #${c(t.order)}</span>
          <span style="font-size:0.75rem;color:var(--muted);">${t.published!==!1?"Yay\u0131nda":"Gizli"}</span>
        </div>
        <strong>${c(t.title?.tr)}</strong>
        <div style="font-size:0.8rem;color:var(--muted);">${c(t.description?.tr)}</div>
        <div class="gallery-admin-actions">
          <button class="btn btn-primary btn-sm" data-edit-gallery="${c(t.id)}">D\xFCzenle</button>
          <button class="btn btn-danger btn-sm" data-del-gallery="${c(t.id)}">Sil</button>
        </div>
      </div>
    </div>`).join("")}
  </div>`}function Mo(){if(d.editingService){let t=d.editingService;return`
    <div class="topbar">
      <div>
        <h1>${!t.id?"Yeni Hizmet Ekle":"Hizmet D\xFCzenle"}</h1>
        <p>Dan\u0131\u015Fmanl\u0131k hizmetinin T\xFCrk\xE7e ve \u0130ngilizce bilgilerini d\xFCzenleyin.</p>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-outline" id="cancelServiceEdit">&larr; Hizmetlere D\xF6n</button>
      </div>
    </div>
    <form id="serviceForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field">
          <label for="sOrder">S\u0131ra</label>
          <input id="sOrder" type="number" min="1" max="99" value="${c(t.order||d.data.services.length+1)}">
        </div>
        <div class="field" style="justify-content:center;">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-top:20px;">
            <input id="sPublished" type="checkbox" ${t.published!==!1?"checked":""} style="width:auto;"> Yay\u0131nda
          </label>
        </div>
      </div>
      <div class="field">
        <label for="sImage">Hizmet G\xF6rseli</label>
        ${Me("sImage",t.image||"/img/marka-stratejisi.jpg")}
      </div>
      <div class="lang-tabs">
        <button type="button" class="lang-tab ${d.langTab==="tr"?"active":""}" data-lang-tab="tr">T\xFCrk\xE7e (TR)</button>
        <button type="button" class="lang-tab ${d.langTab==="en"?"active":""}" data-lang-tab="en">English (EN)</button>
      </div>
      <div data-lang-panel="tr" style="${d.langTab==="tr"?"":"display:none;"}">
        <div class="field"><label for="sTitleTr">Hizmet Ad\u0131 (TR)</label><input id="sTitleTr" type="text" value="${c(t.title?.tr)}" required></div>
        <div class="field"><label for="sSumTr">K\u0131sa Tan\u0131t\u0131m (TR)</label><textarea id="sSumTr" rows="2" required>${c(t.summary?.tr)}</textarea></div>
        <div class="field"><label for="sBodyTr">Detayl\u0131 A\xE7\u0131klama (TR)</label>${pe("sBodyTr")}<textarea id="sBodyTr" class="code-area" required>${c(t.body?.tr)}</textarea></div>
      </div>
      <div data-lang-panel="en" style="${d.langTab==="en"?"":"display:none;"}">
        <div class="field"><label for="sTitleEn">Service Title (EN)</label><input id="sTitleEn" type="text" value="${c(t.title?.en)}" required></div>
        <div class="field"><label for="sSumEn">Short Summary (EN)</label><textarea id="sSumEn" rows="2" required>${c(t.summary?.en)}</textarea></div>
        <div class="field"><label for="sBodyEn">Detailed Description (EN)</label>${pe("sBodyEn")}<textarea id="sBodyEn" class="code-area" required>${c(t.body?.en)}</textarea></div>
      </div>
      <div style="display:flex;gap:10px;margin-top:16px;">
        <button class="btn btn-primary" type="submit">Kaydet</button>
        <button class="btn btn-outline" type="button" id="cancelServiceEdit2">\u0130ptal</button>
      </div>
    </form>`}return`
  <div class="topbar">
    <div>
      <h1>Dan\u0131\u015Fmanl\u0131k Hizmetleri</h1>
      <p>Anasayfa ve Hizmetler sayfas\u0131nda listelenen dan\u0131\u015Fmanl\u0131k alanlar\u0131.</p>
    </div>
    <div class="topbar-actions">
      <button id="newServiceBtn" class="btn btn-primary">+ Yeni Hizmet</button>
    </div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>S\u0131ra</th><th>G\xF6rsel</th><th>Hizmet (TR / EN)</th><th>Durum</th><th>\u0130\u015Flem</th></tr></thead>
        <tbody>
          ${d.data.services.map(t=>`
          <tr>
            <td>${c(t.order)}</td>
            <td><img class="thumb" src="${c(t.image)}" alt=""></td>
            <td><strong>${c(t.title?.tr)}</strong><br><span style="color:var(--muted);font-size:0.82rem;">${c(t.title?.en)}</span></td>
            <td><span class="pill ${t.published!==!1?"pill-ok":"pill-muted"}">${t.published!==!1?"Yay\u0131nda":"Taslak"}</span></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-primary btn-sm" data-edit-service="${c(t.id)}">D\xFCzenle</button>
              <button class="btn btn-danger btn-sm" data-del-service="${c(t.id)}">Sil</button>
            </td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>`}function Uo(){if(d.editingTeam){let t=d.editingTeam;return`
    <div class="topbar">
      <div>
        <h1>${!t.id?"Yeni Dan\u0131\u015Fman Ekle":"Dan\u0131\u015Fman D\xFCzenle"}</h1>
        <p>Dan\u0131\u015Fmanlar\u0131m\u0131z sayfas\u0131nda g\xF6r\xFCnen ekip \xFCyesi bilgilerini y\xF6netin.</p>
      </div>
      <div class="topbar-actions"><button class="btn btn-outline" id="cancelTeamEdit">&larr; Listeye D\xF6n</button></div>
    </div>
    <form id="teamForm" class="panel-card">
      <div class="form-grid-2">
        <div class="field"><label for="tName">Ad Soyad</label><input id="tName" type="text" value="${c(t.name)}" required></div>
        <div class="field"><label for="tOrder">S\u0131ra</label><input id="tOrder" type="number" min="1" max="99" value="${c(t.order||d.data.team.length+1)}"></div>
      </div>
      <div class="form-grid-2">
        <div class="field"><label for="tEmail">E-posta</label><input id="tEmail" type="email" value="${c(t.email)}"></div>
        <div class="field"><label for="tLinkedin">LinkedIn URL</label><input id="tLinkedin" type="url" value="${c(t.linkedin)}"></div>
      </div>
      <div class="field"><label for="tPhoto">Foto\u011Fraf</label>${Me("tPhoto",t.photo||"/img/ekip-selin-akyurek.jpg")}</div>
      <div class="form-grid-2">
        <div class="field"><label for="tRoleTr">Unvan (TR)</label><input id="tRoleTr" type="text" value="${c(t.role?.tr)}" required></div>
        <div class="field"><label for="tRoleEn">Role / Title (EN)</label><input id="tRoleEn" type="text" value="${c(t.role?.en)}" required></div>
      </div>
      <div class="form-grid-2">
        <div class="field"><label for="tBioTr">K\u0131sa \xD6zge\xE7mi\u015F (TR)</label><textarea id="tBioTr" rows="4" required>${c(t.bio?.tr)}</textarea></div>
        <div class="field"><label for="tBioEn">Short Bio (EN)</label><textarea id="tBioEn" rows="4" required>${c(t.bio?.en)}</textarea></div>
      </div>
      <div class="field">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
          <input id="tPublished" type="checkbox" ${t.published!==!1?"checked":""} style="width:auto;"> Sitede g\xF6r\xFCns\xFCn
        </label>
      </div>
      <div style="display:flex;gap:10px;margin-top:16px;">
        <button class="btn btn-primary" type="submit">Kaydet</button>
        <button class="btn btn-outline" type="button" id="cancelTeamEdit2">\u0130ptal</button>
      </div>
    </form>`}return`
  <div class="topbar">
    <div>
      <h1>Dan\u0131\u015Fmanlar\u0131m\u0131z (Ekip)</h1>
      <p>Ekip sayfas\u0131nda yer alan dan\u0131\u015Fman profillerini d\xFCzenleyin.</p>
    </div>
    <div class="topbar-actions"><button id="newTeamBtn" class="btn btn-primary">+ Yeni Dan\u0131\u015Fman</button></div>
  </div>
  <div class="panel-card">
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Foto\u011Fraf</th><th>Ad Soyad</th><th>Unvan (TR / EN)</th><th>\u0130\u015Flem</th></tr></thead>
        <tbody>
          ${d.data.team.map(t=>`
          <tr>
            <td><img class="thumb" style="width:46px;height:46px;border-radius:999px;" src="${c(t.photo)}" alt=""></td>
            <td><strong>${c(t.name)}</strong><br><span style="font-size:0.8rem;color:var(--muted);">${c(t.email)}</span></td>
            <td>${c(t.role?.tr)}<br><span style="color:var(--muted);font-size:0.82rem;">${c(t.role?.en)}</span></td>
            <td style="white-space:nowrap;">
              <button class="btn btn-primary btn-sm" data-edit-team="${c(t.id)}">D\xFCzenle</button>
              <button class="btn btn-danger btn-sm" data-del-team="${c(t.id)}">Sil</button>
            </td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>`}function $o(){let t=d.data.settings;return`
  <div class="topbar">
    <div>
      <h1>Genel Site Ayarlar\u0131</h1>
      <p>Marka ad\u0131, slogan, ileti\u015Fim bilgileri, tan\u0131t\u0131m videosu ve \xFCst verileri g\xFCncelleyin.</p>
    </div>
  </div>
  <form id="settingsForm" class="panel-card">
    <div class="form-grid-2">
      <div class="field"><label for="setSiteName">Firma / Site Ad\u0131</label><input id="setSiteName" type="text" value="${c(t.siteName)}" required></div>
      <div class="field"><label for="setWebsite">Web Sitesi</label><input id="setWebsite" type="text" value="${c(t.website)}"></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setSloganTr">Slogan (TR)</label><input id="setSloganTr" type="text" value="${c(t.slogan?.tr)}" required></div>
      <div class="field"><label for="setSloganEn">Slogan (EN)</label><input id="setSloganEn" type="text" value="${c(t.slogan?.en)}" required></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setPhone">Telefon</label><input id="setPhone" type="text" value="${c(t.phone)}" required></div>
      <div class="field"><label for="setEmail">E-posta</label><input id="setEmail" type="email" value="${c(t.email)}" required></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setAddrTr">Adres (TR)</label><textarea id="setAddrTr" rows="2">${c(t.address?.tr)}</textarea></div>
      <div class="field"><label for="setAddrEn">Address (EN)</label><textarea id="setAddrEn" rows="2">${c(t.address?.en)}</textarea></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setHoursTr">\xC7al\u0131\u015Fma Saatleri (TR)</label><textarea id="setHoursTr" rows="2">${c(t.workingHours?.tr)}</textarea></div>
      <div class="field"><label for="setHoursEn">Working Hours (EN)</label><textarea id="setHoursEn" rows="2">${c(t.workingHours?.en)}</textarea></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setVidTr">Tan\u0131t\u0131m Videosu Ba\u015Fl\u0131\u011F\u0131 (TR)</label><input id="setVidTr" type="text" value="${c(t.videoTitle?.tr)}"></div>
      <div class="field"><label for="setVidEn">Promo Video Title (EN)</label><input id="setVidEn" type="text" value="${c(t.videoTitle?.en)}"></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setVidTextTr">Video A\xE7\u0131klamas\u0131 (TR)</label><textarea id="setVidTextTr" rows="2">${c(t.videoText?.tr)}</textarea></div>
      <div class="field"><label for="setVidTextEn">Video Description (EN)</label><textarea id="setVidTextEn" rows="2">${c(t.videoText?.en)}</textarea></div>
    </div>
    <div class="form-grid-2">
      <div class="field"><label for="setFooterTr">Alt Bilgi Metni (TR)</label><input id="setFooterTr" type="text" value="${c(t.footerText?.tr)}"></div>
      <div class="field"><label for="setFooterEn">Footer Text (EN)</label><input id="setFooterEn" type="text" value="${c(t.footerText?.en)}"></div>
    </div>
    <button class="btn btn-primary" type="submit">Ayarlar\u0131 Kaydet</button>
  </form>`}function Bo(){return`
  <div class="topbar">
    <div>
      <h1>Gelen \u0130leti\u015Fim Mesajlar\u0131</h1>
      <p>\u0130leti\u015Fim sayfas\u0131ndaki form \xFCzerinden ziyaret\xE7ilerin g\xF6nderdi\u011Fi talepler.</p>
    </div>
  </div>
  <div class="panel-card">
    ${d.messages.length===0?'<p style="color:var(--muted);">Hen\xFCz ileti\u015Fim formu mesaj\u0131 bulunmuyor.</p>':`
    <div class="table-scroll">
      <table class="cms-table">
        <thead><tr><th>Tarih</th><th>G\xF6nderen</th><th>Konu & Mesaj</th><th>Durum</th><th>\u0130\u015Flem</th></tr></thead>
        <tbody>
          ${d.messages.map(t=>`
          <tr>
            <td style="white-space:nowrap;font-size:0.8rem;">${c(String(t.createdAt||"").slice(0,16).replace("T"," "))}</td>
            <td>
              <strong>${c(t.name)}</strong><br>
              <span style="font-size:0.82rem;color:var(--muted);">${c(t.email)}${t.company?` \xB7 ${c(t.company)}`:""}</span>
            </td>
            <td>
              <strong>${c(t.subject)}</strong>
              <div style="font-size:0.85rem;color:var(--muted);margin-top:4px;max-width:420px;">${c(t.message)}</div>
            </td>
            <td><span class="pill ${t.status==="new"?"pill-new":"pill-ok"}">${t.status==="new"?"Yeni":"Okundu"}</span></td>
            <td style="white-space:nowrap;">
              ${t.status==="new"?`<button class="btn btn-outline btn-sm" data-read-msg="${c(t.id)}">Okundu</button>`:""}
              <button class="btn btn-danger btn-sm" data-del-msg="${c(t.id)}">Sil</button>
            </td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>`}
  </div>`}function y(){if(!d.data){I.innerHTML='<div class="login-shell"><p>\u0130\xE7erikler y\xFCkleniyor...</p></div>';return}let t=[{id:"dashboard",label:"\xD6zet"},{id:"pages",label:"Sayfalar",count:Object.keys(d.data.pages||{}).length},{id:"articles",label:"Makaleler",count:d.data.articles.length},{id:"gallery",label:"Galeri",count:d.data.gallery.length},{id:"services",label:"Hizmetler",count:d.data.services.length},{id:"team",label:"Dan\u0131\u015Fmanlar",count:d.data.team.length},{id:"settings",label:"Genel Ayarlar"},{id:"messages",label:"Mesajlar",count:d.messages.length}],e="";d.tab==="dashboard"?e=No():d.tab==="pages"?e=Do():d.tab==="articles"?e=Lo():d.tab==="gallery"?e=xo():d.tab==="services"?e=Mo():d.tab==="team"?e=Uo():d.tab==="settings"?e=$o():d.tab==="messages"&&(e=Bo()),I.innerHTML=`
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-brand">
        <img src="/img/logo-mark.svg" alt="Aurenis">
        <div>
          <strong>AURENIS</strong>
          <small>\u0130\xE7erik Y\xF6netimi</small>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${t.map(n=>`
        <button type="button" class="side-btn ${d.tab===n.id?"active":""}" data-tab="${n.id}">
          <span>${n.label}</span>
          ${n.count!==void 0?`<span class="side-badge">${n.count}</span>`:""}
        </button>`).join("")}
      </nav>

      <div class="sidebar-footer">
        <div>Y\xF6netici Oturumu (Aktif)</div>
        <a href="/" target="_blank" rel="noopener" style="color:var(--gold-light);">Canl\u0131 Siteyi A\xE7 &#8599;</a>
        <button id="logoutBtn" class="btn btn-outline btn-sm" type="button" style="background:transparent;color:#f6efe6;border-color:rgba(223,192,137,0.35);">\xC7\u0131k\u0131\u015F Yap</button>
      </div>
    </aside>

    <main class="admin-main">
      ${e}
    </main>
  </div>`,Fo()}function Cn(){d.editingPageId=null,d.editingArticle=null,d.editingGallery=null,d.editingService=null,d.editingTeam=null,d.langTab="tr"}function Fo(){I.querySelectorAll("[data-tab], [data-jump]").forEach(h=>{h.addEventListener("click",()=>{Cn(),d.tab=h.getAttribute("data-tab")||h.getAttribute("data-jump"),y()})}),I.querySelectorAll("[data-lang-tab]").forEach(h=>{h.addEventListener("click",()=>{let p=h.getAttribute("data-lang-tab");d.langTab=p,I.querySelectorAll("[data-lang-tab]").forEach(_=>_.classList.toggle("active",_===h)),I.querySelectorAll("[data-lang-panel]").forEach(_=>{_.style.display=_.getAttribute("data-lang-panel")===p?"":"none"})})});let t=document.getElementById("logoutBtn");t&&t.addEventListener("click",async()=>{await It(fe)});let e=document.getElementById("dashNewArticle");e&&e.addEventListener("click",()=>{Cn(),d.tab="articles",d.editingArticle={published:!0,title:{},slug:{},category:{},tags:{tr:[],en:[]},excerpt:{},body:{}},y()});let n=document.getElementById("dashNewGallery");n&&n.addEventListener("click",()=>{Cn(),d.tab="gallery",d.editingGallery={published:!0,type:"image",title:{},description:{}},y()}),Co(),Oo(),I.querySelectorAll("[data-edit-page]").forEach(h=>{h.addEventListener("click",()=>{d.editingPageId=h.getAttribute("data-edit-page"),d.langTab="tr",y()})}),["cancelPageEdit","cancelPageEdit2"].forEach(h=>{let p=document.getElementById(h);p&&p.addEventListener("click",()=>{d.editingPageId=null,y()})});let i=document.getElementById("pageForm");i&&i.addEventListener("submit",async h=>{h.preventDefault();try{await w(`/api/admin/pages/${encodeURIComponent(d.editingPageId)}`,{method:"PUT",body:JSON.stringify({menuTitle:{tr:document.getElementById("pMenuTr").value,en:document.getElementById("pMenuEn").value},title:{tr:document.getElementById("pTitleTr").value,en:document.getElementById("pTitleEn").value},subtitle:{tr:document.getElementById("pSubTr").value,en:document.getElementById("pSubEn").value},body:{tr:document.getElementById("pBodyTr").value,en:document.getElementById("pBodyEn").value},seoDescription:{tr:document.getElementById("pSeoTr").value,en:document.getElementById("pSeoEn").value},image:document.getElementById("pImage").value})}),await R(),E("Sayfa ba\u015Far\u0131yla g\xFCncellendi ve canl\u0131 sitede yay\u0131nland\u0131."),d.editingPageId=null,y()}catch(p){E(p.message,"err")}});let r=document.getElementById("newArticleBtn");r&&r.addEventListener("click",()=>{d.editingArticle={published:!0,title:{},slug:{},category:{},tags:{tr:[],en:[]},excerpt:{},body:{}},d.langTab="tr",y()}),I.querySelectorAll("[data-edit-article]").forEach(h=>{h.addEventListener("click",()=>{let p=h.getAttribute("data-edit-article");d.editingArticle=d.data.articles.find(_=>_.id===p)||null,d.langTab="tr",y()})}),I.querySelectorAll("[data-del-article]").forEach(h=>{h.addEventListener("click",async()=>{if(confirm("Bu makaleyi silmek istedi\u011Finize emin misiniz?"))try{await w(`/api/admin/articles/${encodeURIComponent(h.getAttribute("data-del-article"))}`,{method:"DELETE"}),await R(),E("Makale silindi."),y()}catch(p){E(p.message,"err")}})}),["cancelArticleEdit","cancelArticleEdit2"].forEach(h=>{let p=document.getElementById(h);p&&p.addEventListener("click",()=>{d.editingArticle=null,y()})});let a=document.getElementById("articleForm");a&&a.addEventListener("submit",async h=>{h.preventDefault();let p={author:document.getElementById("aAuthor").value,date:document.getElementById("aDate").value,published:document.getElementById("aPublished").checked,image:document.getElementById("aImage").value,title:{tr:document.getElementById("aTitleTr").value,en:document.getElementById("aTitleEn").value},slug:{tr:document.getElementById("aSlugTr").value,en:document.getElementById("aSlugEn").value},category:{tr:document.getElementById("aCatTr").value,en:document.getElementById("aCatEn").value},tags:{tr:document.getElementById("aTagsTr").value,en:document.getElementById("aTagsEn").value},excerpt:{tr:document.getElementById("aExcTr").value,en:document.getElementById("aExcEn").value},body:{tr:document.getElementById("aBodyTr").value,en:document.getElementById("aBodyEn").value}};try{d.editingArticle.id?await w(`/api/admin/articles/${encodeURIComponent(d.editingArticle.id)}`,{method:"PUT",body:JSON.stringify(p)}):await w("/api/admin/articles",{method:"POST",body:JSON.stringify(p)}),await R(),E("Makale kaydedildi."),d.editingArticle=null,y()}catch(_){E(_.message,"err")}});let s=document.getElementById("newGalleryBtn");s&&s.addEventListener("click",()=>{d.editingGallery={published:!0,type:"image",title:{},description:{}},y()}),I.querySelectorAll("[data-edit-gallery]").forEach(h=>{h.addEventListener("click",()=>{let p=h.getAttribute("data-edit-gallery");d.editingGallery=d.data.gallery.find(_=>_.id===p)||null,y()})}),I.querySelectorAll("[data-del-gallery]").forEach(h=>{h.addEventListener("click",async()=>{if(confirm("Bu galeri \xF6\u011Fesini silmek istedi\u011Finize emin misiniz?"))try{await w(`/api/admin/gallery/${encodeURIComponent(h.getAttribute("data-del-gallery"))}`,{method:"DELETE"}),await R(),E("Galeri \xF6\u011Fesi silindi."),y()}catch(p){E(p.message,"err")}})}),["cancelGalleryEdit","cancelGalleryEdit2"].forEach(h=>{let p=document.getElementById(h);p&&p.addEventListener("click",()=>{d.editingGallery=null,y()})});let o=document.getElementById("galleryForm");o&&o.addEventListener("submit",async h=>{h.preventDefault();let p={type:document.getElementById("gType").value,order:Number(document.getElementById("gOrder").value)||1,src:document.getElementById("gSrc").value,poster:document.getElementById("gPoster").value,published:document.getElementById("gPublished").checked,title:{tr:document.getElementById("gTitleTr").value,en:document.getElementById("gTitleEn").value},description:{tr:document.getElementById("gDescTr").value,en:document.getElementById("gDescEn").value}};try{d.editingGallery.id?await w(`/api/admin/gallery/${encodeURIComponent(d.editingGallery.id)}`,{method:"PUT",body:JSON.stringify(p)}):await w("/api/admin/gallery",{method:"POST",body:JSON.stringify(p)}),await R(),E("Galeri \xF6\u011Fesi kaydedildi."),d.editingGallery=null,y()}catch(_){E(_.message,"err")}});let l=document.getElementById("newServiceBtn");l&&l.addEventListener("click",()=>{d.editingService={published:!0,title:{},summary:{},body:{}},d.langTab="tr",y()}),I.querySelectorAll("[data-edit-service]").forEach(h=>{h.addEventListener("click",()=>{let p=h.getAttribute("data-edit-service");d.editingService=d.data.services.find(_=>_.id===p)||null,d.langTab="tr",y()})}),I.querySelectorAll("[data-del-service]").forEach(h=>{h.addEventListener("click",async()=>{if(confirm("Bu hizmeti silmek istedi\u011Finize emin misiniz?"))try{await w(`/api/admin/services/${encodeURIComponent(h.getAttribute("data-del-service"))}`,{method:"DELETE"}),await R(),E("Hizmet silindi."),y()}catch(p){E(p.message,"err")}})}),["cancelServiceEdit","cancelServiceEdit2"].forEach(h=>{let p=document.getElementById(h);p&&p.addEventListener("click",()=>{d.editingService=null,y()})});let u=document.getElementById("serviceForm");u&&u.addEventListener("submit",async h=>{h.preventDefault();let p={order:Number(document.getElementById("sOrder").value)||1,published:document.getElementById("sPublished").checked,image:document.getElementById("sImage").value,title:{tr:document.getElementById("sTitleTr").value,en:document.getElementById("sTitleEn").value},summary:{tr:document.getElementById("sSumTr").value,en:document.getElementById("sSumEn").value},body:{tr:document.getElementById("sBodyTr").value,en:document.getElementById("sBodyEn").value}};try{d.editingService.id?await w(`/api/admin/services/${encodeURIComponent(d.editingService.id)}`,{method:"PUT",body:JSON.stringify(p)}):await w("/api/admin/services",{method:"POST",body:JSON.stringify(p)}),await R(),E("Hizmet kaydedildi."),d.editingService=null,y()}catch(_){E(_.message,"err")}});let m=document.getElementById("newTeamBtn");m&&m.addEventListener("click",()=>{d.editingTeam={published:!0,role:{},bio:{}},y()}),I.querySelectorAll("[data-edit-team]").forEach(h=>{h.addEventListener("click",()=>{let p=h.getAttribute("data-edit-team");d.editingTeam=d.data.team.find(_=>_.id===p)||null,y()})}),I.querySelectorAll("[data-del-team]").forEach(h=>{h.addEventListener("click",async()=>{if(confirm("Bu dan\u0131\u015Fman\u0131 silmek istedi\u011Finize emin misiniz?"))try{await w(`/api/admin/team/${encodeURIComponent(h.getAttribute("data-del-team"))}`,{method:"DELETE"}),await R(),E("Dan\u0131\u015Fman silindi."),y()}catch(p){E(p.message,"err")}})}),["cancelTeamEdit","cancelTeamEdit2"].forEach(h=>{let p=document.getElementById(h);p&&p.addEventListener("click",()=>{d.editingTeam=null,y()})});let v=document.getElementById("teamForm");v&&v.addEventListener("submit",async h=>{h.preventDefault();let p={name:document.getElementById("tName").value,order:Number(document.getElementById("tOrder").value)||1,email:document.getElementById("tEmail").value,linkedin:document.getElementById("tLinkedin").value,photo:document.getElementById("tPhoto").value,published:document.getElementById("tPublished").checked,role:{tr:document.getElementById("tRoleTr").value,en:document.getElementById("tRoleEn").value},bio:{tr:document.getElementById("tBioTr").value,en:document.getElementById("tBioEn").value}};try{d.editingTeam.id?await w(`/api/admin/team/${encodeURIComponent(d.editingTeam.id)}`,{method:"PUT",body:JSON.stringify(p)}):await w("/api/admin/team",{method:"POST",body:JSON.stringify(p)}),await R(),E("Dan\u0131\u015Fman profili kaydedildi."),d.editingTeam=null,y()}catch(_){E(_.message,"err")}});let f=document.getElementById("settingsForm");f&&f.addEventListener("submit",async h=>{h.preventDefault();try{await w("/api/admin/settings",{method:"PUT",body:JSON.stringify({siteName:document.getElementById("setSiteName").value,website:document.getElementById("setWebsite").value,phone:document.getElementById("setPhone").value,email:document.getElementById("setEmail").value,slogan:{tr:document.getElementById("setSloganTr").value,en:document.getElementById("setSloganEn").value},address:{tr:document.getElementById("setAddrTr").value,en:document.getElementById("setAddrEn").value},workingHours:{tr:document.getElementById("setHoursTr").value,en:document.getElementById("setHoursEn").value},videoTitle:{tr:document.getElementById("setVidTr").value,en:document.getElementById("setVidEn").value},videoText:{tr:document.getElementById("setVidTextTr").value,en:document.getElementById("setVidTextEn").value},footerText:{tr:document.getElementById("setFooterTr").value,en:document.getElementById("setFooterEn").value}})}),await R(),E("Genel ayarlar g\xFCncellendi."),y()}catch(p){E(p.message,"err")}}),I.querySelectorAll("[data-read-msg]").forEach(h=>{h.addEventListener("click",async()=>{try{await w(`/api/admin/messages/${encodeURIComponent(h.getAttribute("data-read-msg"))}`,{method:"PATCH",body:JSON.stringify({status:"read"})}),await R(),E("Mesaj okundu olarak i\u015Faretlendi."),y()}catch(p){E(p.message,"err")}})}),I.querySelectorAll("[data-del-msg]").forEach(h=>{h.addEventListener("click",async()=>{if(confirm("Bu mesaj\u0131 silmek istedi\u011Finize emin misiniz?"))try{await w(`/api/admin/messages/${encodeURIComponent(h.getAttribute("data-del-msg"))}`,{method:"DELETE"}),await R(),E("Mesaj silindi."),y()}catch(p){E(p.message,"err")}})})}Sn(fe,async t=>{if(d.user=t,!t){d.data=null,On();return}I.innerHTML='<div class="login-shell"><p>Y\xF6netim paneli y\xFCkleniyor...</p></div>';try{await R(),y()}catch(e){await It(fe),On(e.message||"Yetkisiz kullan\u0131c\u0131.")}});
/*! Bundled license information:

@firebase/util/dist/postinstall.mjs:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/logger/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
