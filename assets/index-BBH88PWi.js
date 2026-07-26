var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function ee(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function E(e,t){return ee(e.type,t,e.props)}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function O(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var k=/\/+/g;function te(e,t){return typeof e==`object`&&e&&e.key!=null?O(``+e.key):t.toString(36)}function A(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function j(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,j(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+te(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(k,`$&/`)+`/`),j(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=E(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(k,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+te(a,u),c+=j(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+te(a,u++),c+=j(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return j(A(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function M(e,t,n){if(e==null)return e;var r=[],i=0;return j(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ne(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var N=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},P={map:M,forEach:function(e,t,n){M(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return M(e,function(){t++}),t},toArray:function(e){return M(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=P,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ee(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return ee(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ne}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,N)}catch(e){N(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.8`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,D());else{var t=n(l);t!==null&&te(x,t.startTime-e)}}var S=!1,C=-1,w=5,T=-1;function ee(){return g?!0:!(e.unstable_now()-T<w)}function E(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ee());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&te(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?D():S=!1}}}var D;if(typeof y==`function`)D=function(){y(E)};else if(typeof MessageChannel<`u`){var O=new MessageChannel,k=O.port2;O.port1.onmessage=E,D=function(){k.postMessage(null)}}else D=function(){_(E,0)};function te(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,te(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,D()))),r},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),T=Symbol.for(`react.suspense`),ee=Symbol.for(`react.suspense_list`),E=Symbol.for(`react.memo`),D=Symbol.for(`react.lazy`),O=Symbol.for(`react.activity`),k=Symbol.for(`react.memo_cache_sentinel`),te=Symbol.iterator;function A(e){return typeof e!=`object`||!e?null:(e=te&&e[te]||e[`@@iterator`],typeof e==`function`?e:null)}var j=Symbol.for(`react.client.reference`);function M(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===j?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case T:return`Suspense`;case ee:return`SuspenseList`;case O:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case E:return t=e.displayName||null,t===null?M(e.type)||`Memo`:t;case D:t=e._payload,e=e._init;try{return M(e(t))}catch{}}return null}var ne=Array.isArray,N=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},ie=[],ae=-1;function oe(e){return{current:e}}function se(e){0>ae||(e.current=ie[ae],ie[ae]=null,ae--)}function F(e,t){ae++,ie[ae]=e.current,e.current=t}var ce=oe(null),le=oe(null),ue=oe(null),de=oe(null);function fe(e,t){switch(F(ue,t),F(le,e),F(ce,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}se(ce),F(ce,e)}function pe(){se(ce),se(le),se(ue)}function me(e){e.memoizedState!==null&&F(de,e);var t=ce.current,n=Hd(t,e.type);t!==n&&(F(le,e),F(ce,n))}function he(e){le.current===e&&(se(ce),se(le)),de.current===e&&(se(de),Qf._currentValue=re)}var ge,_e;function ve(e){if(ge===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ge=t&&t[1]||``,_e=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ge+e+_e}var I=!1;function ye(e,t){if(!e||I)return``;I=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{I=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ve(n):``}function be(e,t){switch(e.tag){case 26:case 27:case 5:return ve(e.type);case 16:return ve(`Lazy`);case 13:return e.child!==t&&t!==null?ve(`Suspense Fallback`):ve(`Suspense`);case 19:return ve(`SuspenseList`);case 0:case 15:return ye(e.type,!1);case 11:return ye(e.type.render,!1);case 1:return ye(e.type,!0);case 31:return ve(`Activity`);default:return``}}function xe(e){try{var t=``,n=null;do t+=be(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Se=Object.prototype.hasOwnProperty,Ce=t.unstable_scheduleCallback,we=t.unstable_cancelCallback,Te=t.unstable_shouldYield,Ee=t.unstable_requestPaint,De=t.unstable_now,Oe=t.unstable_getCurrentPriorityLevel,ke=t.unstable_ImmediatePriority,Ae=t.unstable_UserBlockingPriority,je=t.unstable_NormalPriority,Me=t.unstable_LowPriority,Ne=t.unstable_IdlePriority,Pe=t.log,Fe=t.unstable_setDisableYieldValue,Ie=null,Le=null;function Re(e){if(typeof Pe==`function`&&Fe(e),Le&&typeof Le.setStrictMode==`function`)try{Le.setStrictMode(Ie,e)}catch{}}var L=Math.clz32?Math.clz32:Ve,ze=Math.log,Be=Math.LN2;function Ve(e){return e>>>=0,e===0?32:31-(ze(e)/Be|0)|0}var He=256,Ue=262144,We=4194304;function Ge(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ke(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Ge(n))):i=Ge(o):i=Ge(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Ge(n))):i=Ge(o)):i=Ge(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function qe(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Je(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ye(){var e=We;return We<<=1,!(We&62914560)&&(We=4194304),e}function Xe(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ze(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Qe(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-L(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&$e(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function $e(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-L(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function et(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-L(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function tt(e,t){var n=t&-t;return n=n&42?1:nt(n),(n&(e.suspendedLanes|t))===0?n:0}function nt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function rt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function it(){var e=P.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function at(e,t){var n=P.p;try{return P.p=e,t()}finally{P.p=n}}var ot=Math.random().toString(36).slice(2),st=`__reactFiber$`+ot,ct=`__reactProps$`+ot,lt=`__reactContainer$`+ot,ut=`__reactEvents$`+ot,dt=`__reactListeners$`+ot,ft=`__reactHandles$`+ot,pt=`__reactResources$`+ot,mt=`__reactMarker$`+ot;function ht(e){delete e[st],delete e[ct],delete e[ut],delete e[dt],delete e[ft]}function gt(e){var t=e[st];if(t)return t;for(var n=e.parentNode;n;){if(t=n[lt]||n[st]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[st])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function _t(e){if(e=e[st]||e[lt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function vt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function yt(e){var t=e[pt];return t||=e[pt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function bt(e){e[mt]=!0}var xt=new Set,St={};function Ct(e,t){wt(e,t),wt(e+`Capture`,t)}function wt(e,t){for(St[e]=t,e=0;e<t.length;e++)xt.add(t[e])}var Tt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Et={},Dt={};function Ot(e){return Se.call(Dt,e)?!0:Se.call(Et,e)?!1:Tt.test(e)?Dt[e]=!0:(Et[e]=!0,!1)}function kt(e,t,n){if(Ot(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function At(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function jt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Mt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Nt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Pt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ft(e){if(!e._valueTracker){var t=Nt(e)?`checked`:`value`;e._valueTracker=Pt(e,t,``+e[t])}}function It(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Nt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Lt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Rt=/[\n"\\]/g;function zt(e){return e.replace(Rt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Bt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Mt(t)):e.value!==``+Mt(t)&&(e.value=``+Mt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Ht(e,o,Mt(n)):Ht(e,o,Mt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Mt(s):e.removeAttribute(`name`)}function Vt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ft(e);return}n=n==null?``:``+Mt(n),t=t==null?n:``+Mt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ft(e)}function Ht(e,t,n){t===`number`&&Lt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Ut(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Mt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Wt(e,t,n){if(t!=null&&(t=``+Mt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Mt(n)}function Gt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ne(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Mt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ft(e)}function Kt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var qt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Jt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||qt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Yt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Jt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Jt(e,o,t[o])}function Xt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Zt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Qt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $t(e){return Qt.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function en(){}var R=null;function tn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var nn=null,rn=null;function an(e){var t=_t(e);if(t&&(e=t.stateNode)){var n=e[ct]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Bt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+zt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[ct]||null;if(!a)throw Error(i(90));Bt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&It(r)}break a;case`textarea`:Wt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Ut(e,!!n.multiple,t,!1)}}}var on=!1;function sn(e,t,n){if(on)return e(t,n);on=!0;try{return e(t)}finally{if(on=!1,(nn!==null||rn!==null)&&(bu(),nn&&(t=nn,e=rn,rn=nn=null,an(t),e)))for(t=0;t<e.length;t++)an(e[t])}}function cn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ct]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var ln=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),un=!1;if(ln)try{var dn={};Object.defineProperty(dn,"passive",{get:function(){un=!0}}),window.addEventListener(`test`,dn,dn),window.removeEventListener(`test`,dn,dn)}catch{un=!1}var fn=null,pn=null,mn=null;function hn(){if(mn)return mn;var e,t=pn,n=t.length,r,i=`value`in fn?fn.value:fn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return mn=i.slice(e,1<r?1-r:void 0)}function gn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function z(){return!0}function _n(){return!1}function vn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?z:_n,this.isPropagationStopped=_n,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=z)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=z)},persist:function(){},isPersistent:z}),t}var B={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yn=vn(B),bn=h({},B,{view:0,detail:0}),xn=vn(bn),V,Sn,Cn,wn=h({},bn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Cn&&(Cn&&e.type===`mousemove`?(V=e.screenX-Cn.screenX,Sn=e.screenY-Cn.screenY):Sn=V=0,Cn=e),V)},movementY:function(e){return`movementY`in e?e.movementY:Sn}}),Tn=vn(wn),En=vn(h({},wn,{dataTransfer:0})),Dn=vn(h({},bn,{relatedTarget:0})),On=vn(h({},B,{animationName:0,elapsedTime:0,pseudoElement:0})),kn=vn(h({},B,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),An=vn(h({},B,{data:0})),jn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Mn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Nn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Pn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Nn[e])?!!t[e]:!1}function Fn(){return Pn}var In=vn(h({},bn,{key:function(e){if(e.key){var t=jn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=gn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Mn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fn,charCode:function(e){return e.type===`keypress`?gn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?gn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Ln=vn(h({},wn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Rn=vn(h({},bn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fn})),zn=vn(h({},B,{propertyName:0,elapsedTime:0,pseudoElement:0})),Bn=vn(h({},wn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Vn=vn(h({},B,{newState:0,oldState:0})),Hn=[9,13,27,32],Un=ln&&`CompositionEvent`in window,Wn=null;ln&&`documentMode`in document&&(Wn=document.documentMode);var Gn=ln&&`TextEvent`in window&&!Wn,Kn=ln&&(!Un||Wn&&8<Wn&&11>=Wn),qn=` `,Jn=!1;function Yn(e,t){switch(e){case`keyup`:return Hn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Xn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Zn=!1;function Qn(e,t){switch(e){case`compositionend`:return Xn(t);case`keypress`:return t.which===32?(Jn=!0,qn):null;case`textInput`:return e=t.data,e===qn&&Jn?null:e;default:return null}}function $n(e,t){if(Zn)return e===`compositionend`||!Un&&Yn(e,t)?(e=hn(),mn=pn=fn=null,Zn=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Kn&&t.locale!==`ko`?null:t.data;default:return null}}var er={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!er[e.type]:t===`textarea`}function nr(e,t,n,r){nn?rn?rn.push(r):rn=[r]:nn=r,t=Ed(t,`onChange`),0<t.length&&(n=new yn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var rr=null,ir=null;function ar(e){yd(e,0)}function or(e){if(It(vt(e)))return e}function sr(e,t){if(e===`change`)return t}var cr=!1;if(ln){var lr;if(ln){var ur=`oninput`in document;if(!ur){var dr=document.createElement(`div`);dr.setAttribute(`oninput`,`return;`),ur=typeof dr.oninput==`function`}lr=ur}else lr=!1;cr=lr&&(!document.documentMode||9<document.documentMode)}function fr(){rr&&(rr.detachEvent(`onpropertychange`,pr),ir=rr=null)}function pr(e){if(e.propertyName===`value`&&or(ir)){var t=[];nr(t,ir,e,tn(e)),sn(ar,t)}}function mr(e,t,n){e===`focusin`?(fr(),rr=t,ir=n,rr.attachEvent(`onpropertychange`,pr)):e===`focusout`&&fr()}function hr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return or(ir)}function gr(e,t){if(e===`click`)return or(t)}function _r(e,t){if(e===`input`||e===`change`)return or(t)}function vr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var yr=typeof Object.is==`function`?Object.is:vr;function br(e,t){if(yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Se.call(t,i)||!yr(e[i],t[i]))return!1}return!0}function xr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sr(e,t){var n=xr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=xr(n)}}function Cr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function wr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Lt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Lt(e.document)}return t}function Tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Er=ln&&`documentMode`in document&&11>=document.documentMode,Dr=null,Or=null,kr=null,Ar=!1;function jr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ar||Dr==null||Dr!==Lt(r)||(r=Dr,`selectionStart`in r&&Tr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),kr&&br(kr,r)||(kr=r,r=Ed(Or,`onSelect`),0<r.length&&(t=new yn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Dr)))}function Mr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Nr={animationend:Mr(`Animation`,`AnimationEnd`),animationiteration:Mr(`Animation`,`AnimationIteration`),animationstart:Mr(`Animation`,`AnimationStart`),transitionrun:Mr(`Transition`,`TransitionRun`),transitionstart:Mr(`Transition`,`TransitionStart`),transitioncancel:Mr(`Transition`,`TransitionCancel`),transitionend:Mr(`Transition`,`TransitionEnd`)},Pr={},Fr={};ln&&(Fr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Nr.animationend.animation,delete Nr.animationiteration.animation,delete Nr.animationstart.animation),`TransitionEvent`in window||delete Nr.transitionend.transition);function Ir(e){if(Pr[e])return Pr[e];if(!Nr[e])return e;var t=Nr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Fr)return Pr[e]=t[n];return e}var Lr=Ir(`animationend`),Rr=Ir(`animationiteration`),zr=Ir(`animationstart`),Br=Ir(`transitionrun`),Vr=Ir(`transitionstart`),Hr=Ir(`transitioncancel`),Ur=Ir(`transitionend`),Wr=new Map,Gr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Gr.push(`scrollEnd`);function Kr(e,t){Wr.set(e,t),Ct(t,[e])}var qr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Jr=[],Yr=0,Xr=0;function Zr(){for(var e=Yr,t=Xr=Yr=0;t<e;){var n=Jr[t];Jr[t++]=null;var r=Jr[t];Jr[t++]=null;var i=Jr[t];Jr[t++]=null;var a=Jr[t];if(Jr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ti(n,i,a)}}function Qr(e,t,n,r){Jr[Yr++]=e,Jr[Yr++]=t,Jr[Yr++]=n,Jr[Yr++]=r,Xr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function $r(e,t,n,r){return Qr(e,t,n,r),ni(e)}function ei(e,t){return Qr(e,null,null,t),ni(e)}function ti(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-L(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ni(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ri={};function ii(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(e,t,n,r){return new ii(e,t,n,r)}function oi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function si(e,t){var n=e.alternate;return n===null?(n=ai(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ci(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function li(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)oi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,ce.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case O:return e=ai(31,n,t,a),e.elementType=O,e.lanes=o,e;case y:return ui(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=ai(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case T:return e=ai(13,n,t,a),e.elementType=T,e.lanes=o,e;case ee:return e=ai(19,n,t,a),e.elementType=ee,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case E:s=14;break a;case D:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ai(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ui(e,t,n,r){return e=ai(7,e,r,t),e.lanes=n,e}function di(e,t,n){return e=ai(6,e,null,t),e.lanes=n,e}function fi(e){var t=ai(18,null,null,0);return t.stateNode=e,t}function pi(e,t,n){return t=ai(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var mi=new WeakMap;function hi(e,t){if(typeof e==`object`&&e){var n=mi.get(e);return n===void 0?(t={value:e,source:t,stack:xe(t)},mi.set(e,t),t):n}return{value:e,source:t,stack:xe(t)}}var gi=[],_i=0,vi=null,yi=0,bi=[],xi=0,Si=null,Ci=1,wi=``;function Ti(e,t){gi[_i++]=yi,gi[_i++]=vi,vi=e,yi=t}function Ei(e,t,n){bi[xi++]=Ci,bi[xi++]=wi,bi[xi++]=Si,Si=e;var r=Ci;e=wi;var i=32-L(r)-1;r&=~(1<<i),n+=1;var a=32-L(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ci=1<<32-L(t)+i|n<<i|r,wi=a+e}else Ci=1<<a|n<<i|r,wi=e}function Di(e){e.return!==null&&(Ti(e,1),Ei(e,1,0))}function Oi(e){for(;e===vi;)vi=gi[--_i],gi[_i]=null,yi=gi[--_i],gi[_i]=null;for(;e===Si;)Si=bi[--xi],bi[xi]=null,wi=bi[--xi],bi[xi]=null,Ci=bi[--xi],bi[xi]=null}function ki(e,t){bi[xi++]=Ci,bi[xi++]=wi,bi[xi++]=Si,Ci=t.id,wi=t.overflow,Si=e}var Ai=null,H=null,U=!1,ji=null,Mi=!1,Ni=Error(i(519));function Pi(e){throw Bi(hi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ni}function Fi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[st]=e,t[ct]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Vt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Gt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=en),t=!0):t=!1,t||Pi(e,!0)}function Ii(e){for(Ai=e.return;Ai;)switch(Ai.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:Ai=Ai.return}}function Li(e){if(e!==Ai)return!1;if(!U)return Ii(e),U=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&H&&Pi(e),Ii(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));H=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));H=uf(e)}else t===27?(t=H,Zd(e.type)?(e=lf,lf=null,H=e):H=t):H=Ai?cf(e.stateNode.nextSibling):null;return!0}function Ri(){H=Ai=null,U=!1}function zi(){var e=ji;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),ji=null),e}function Bi(e){ji===null?ji=[e]:ji.push(e)}var Vi=oe(null),Hi=null,Ui=null;function Wi(e,t,n){F(Vi,t._currentValue),t._currentValue=n}function Gi(e){e._currentValue=Vi.current,se(Vi)}function Ki(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function qi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ki(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ki(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ji(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;yr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===de.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&qi(t,e,n,r),t.flags|=262144}function Yi(e){for(e=e.firstContext;e!==null;){if(!yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xi(e){Hi=e,Ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Zi(e){return $i(Hi,e)}function Qi(e,t){return Hi===null&&Xi(e),$i(e,t)}function $i(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ui===null){if(e===null)throw Error(i(308));Ui=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ui=Ui.next=t;return n}var ea=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ta=t.unstable_scheduleCallback,na=t.unstable_NormalPriority,ra={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ia(){return{controller:new ea,data:new Map,refCount:0}}function aa(e){e.refCount--,e.refCount===0&&ta(na,function(){e.controller.abort()})}var oa=null,sa=0,ca=0,la=null;function ua(e,t){if(oa===null){var n=oa=[];sa=0,ca=dd(),la={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return sa++,t.then(da,da),t}function da(){if(--sa===0&&oa!==null){la!==null&&(la.status=`fulfilled`);var e=oa;oa=null,ca=0,la=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function fa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var pa=N.S;N.S=function(e,t){eu=De(),typeof t==`object`&&t&&typeof t.then==`function`&&ua(e,t),pa!==null&&pa(e,t)};var ma=oe(null);function ha(){var e=ma.current;return e===null?q.pooledCache:e}function ga(e,t){t===null?F(ma,ma.current):F(ma,t.pool)}function _a(){var e=ha();return e===null?null:{parent:ra._currentValue,pool:e}}var va=Error(i(460)),ya=Error(i(474)),ba=Error(i(542)),xa={then:function(){}};function Sa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ca(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(en,en),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Da(e),e;default:if(typeof t.status==`string`)t.then(en,en);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Da(e),e}throw Ta=t,va}}function wa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ta=e,va):e}}var Ta=null;function Ea(){if(Ta===null)throw Error(i(459));var e=Ta;return Ta=null,e}function Da(e){if(e===va||e===ba)throw Error(i(483))}var Oa=null,ka=0;function Aa(e){var t=ka;return ka+=1,Oa===null&&(Oa=[]),Ca(Oa,e,t)}function ja(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ma(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Na(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=si(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=di(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===D&&wa(i)===t.type)?(t=a(t,n.props),ja(t,n),t.return=e,t):(t=li(n.type,n.key,n.props,null,e.mode,r),ja(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=pi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=ui(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=di(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=li(t.type,t.key,t.props,null,e.mode,n),ja(n,t),n.return=e,n;case v:return t=pi(t,e.mode,n),t.return=e,t;case D:return t=wa(t),f(e,t,n)}if(ne(t)||A(t))return t=ui(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Aa(t),n);if(t.$$typeof===C)return f(e,Qi(e,t),n);Ma(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case D:return n=wa(n),p(e,t,n,r)}if(ne(n)||A(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Aa(n),r);if(n.$$typeof===C)return p(e,t,Qi(e,n),r);Ma(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case D:return r=wa(r),m(e,t,n,r,i)}if(ne(r)||A(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Aa(r),i);if(r.$$typeof===C)return m(e,t,n,Qi(t,r),i);Ma(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),U&&Ti(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return U&&Ti(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),U&&Ti(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),U&&Ti(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return U&&Ti(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),U&&Ti(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===D&&wa(l)===r.type){n(e,r.sibling),c=a(r,o.props),ja(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=ui(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=li(o.type,o.key,o.props,null,e.mode,c),ja(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=pi(o,e.mode,c),c.return=e,e=c}return s(e);case D:return o=wa(o),b(e,r,o,c)}if(ne(o))return h(e,r,o,c);if(A(o)){if(l=A(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Aa(o),c);if(o.$$typeof===C)return b(e,r,Qi(e,o),c);Ma(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=di(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{ka=0;var i=b(e,t,n,r);return Oa=null,i}catch(t){if(t===va||t===ba)throw t;var a=ai(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Pa=Na(!0),Fa=Na(!1),Ia=!1;function La(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ra(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ba(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ni(e),ti(e,null,n),t}return Qr(e,r,t,n),ni(e)}function Va(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,et(e,n)}}function Ha(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ua=!1;function Wa(){if(Ua){var e=la;if(e!==null)throw e}}function Ga(e,t,n,r){Ua=!1;var i=e.updateQueue;Ia=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===ca&&(Ua=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ia=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Ka(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function qa(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ka(n[e],t)}var Ja=oe(null),Ya=oe(0);function Xa(e,t){e=Ul,F(Ya,e),F(Ja,t),Ul=e|t.baseLanes}function Za(){F(Ya,Ul),F(Ja,Ja.current)}function Qa(){Ul=Ya.current,se(Ja),se(Ya)}var $a=oe(null),eo=null;function to(e){var t=e.alternate;F(oo,oo.current&1),F($a,e),eo===null&&(t===null||Ja.current!==null||t.memoizedState!==null)&&(eo=e)}function no(e){F(oo,oo.current),F($a,e),eo===null&&(eo=e)}function ro(e){e.tag===22?(F(oo,oo.current),F($a,e),eo===null&&(eo=e)):io(e)}function io(){F(oo,oo.current),F($a,$a.current)}function ao(e){se($a),eo===e&&(eo=null),se(oo)}var oo=oe(0);function so(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var co=0,W=null,G=null,lo=null,uo=!1,fo=!1,po=!1,mo=0,ho=0,go=null,_o=0;function vo(){throw Error(i(321))}function yo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yr(e[n],t[n]))return!1;return!0}function bo(e,t,n,r,i,a){return co=a,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,N.H=e===null||e.memoizedState===null?Ls:Rs,po=!1,a=n(r,i),po=!1,fo&&(a=So(t,n,r,i)),xo(e),a}function xo(e){N.H=Is;var t=G!==null&&G.next!==null;if(co=0,lo=G=W=null,uo=!1,ho=0,go=null,t)throw Error(i(300));e===null||tc||(e=e.dependencies,e!==null&&Yi(e)&&(tc=!0))}function So(e,t,n,r){W=e;var a=0;do{if(fo&&(go=null),ho=0,fo=!1,25<=a)throw Error(i(301));if(a+=1,lo=G=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}N.H=zs,o=t(n,r)}while(fo);return o}function Co(){var e=N.H,t=e.useState()[0];return t=typeof t.then==`function`?Ao(t):t,e=e.useState()[0],(G===null?null:G.memoizedState)!==e&&(W.flags|=1024),t}function wo(){var e=mo!==0;return mo=0,e}function To(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Eo(e){if(uo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}uo=!1}co=0,lo=G=W=null,fo=!1,ho=mo=0,go=null}function Do(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return lo===null?W.memoizedState=lo=e:lo=lo.next=e,lo}function Oo(){if(G===null){var e=W.alternate;e=e===null?null:e.memoizedState}else e=G.next;var t=lo===null?W.memoizedState:lo.next;if(t!==null)lo=t,G=e;else{if(e===null)throw W.alternate===null?Error(i(467)):Error(i(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},lo===null?W.memoizedState=lo=e:lo=lo.next=e}return lo}function ko(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ao(e){var t=ho;return ho+=1,go===null&&(go=[]),e=Ca(go,e,t),t=W,(lo===null?t.memoizedState:lo.next)===null&&(t=t.alternate,N.H=t===null||t.memoizedState===null?Ls:Rs),e}function jo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Ao(e);if(e.$$typeof===C)return Zi(e)}throw Error(i(438,String(e)))}function Mo(e){var t=null,n=W.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=W.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ko(),W.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=k;return t.index++,n}function No(e,t){return typeof t==`function`?t(e):t}function Po(e){return Fo(Oo(),G,e)}function Fo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(co&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ca&&(d=!0);else if((co&p)===p){u=u.next,p===ca&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,W.lanes|=p,Gl|=p;f=u.action,po&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,W.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!yr(o,e.memoizedState)&&(tc=!0,d&&(n=la,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Io(e){var t=Oo(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);yr(o,t.memoizedState)||(tc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Lo(e,t,n){var r=W,a=Oo(),o=U;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!yr((G||a).memoizedState,n);if(s&&(a.memoizedState=n,tc=!0),a=a.queue,cs(Bo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||lo!==null&&lo.memoizedState.tag&1){if(r.flags|=2048,rs(9,{destroy:void 0},zo.bind(null,r,a,n,t),null),q===null)throw Error(i(349));o||co&127||Ro(r,t,n)}return n}function Ro(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=W.updateQueue,t===null?(t=ko(),W.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function zo(e,t,n,r){t.value=n,t.getSnapshot=r,Vo(t)&&Ho(e)}function Bo(e,t,n){return n(function(){Vo(t)&&Ho(e)})}function Vo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yr(e,n)}catch{return!0}}function Ho(e){var t=ei(e,2);t!==null&&hu(t,e,2)}function Uo(e){var t=Do();if(typeof e==`function`){var n=e;if(e=n(),po){Re(!0);try{n()}finally{Re(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:No,lastRenderedState:e},t}function Wo(e,t,n,r){return e.baseState=n,Fo(e,G,typeof r==`function`?r:No)}function Go(e,t,n,r,a){if(Ns(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};N.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ko(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ko(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=N.T,o={};N.T=o;try{var s=n(i,r),c=N.S;c!==null&&c(o,s),qo(e,t,s)}catch(n){Yo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),N.T=a}}else try{a=n(i,r),qo(e,t,a)}catch(n){Yo(e,t,n)}}function qo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Jo(e,t,n)},function(n){return Yo(e,t,n)}):Jo(e,t,n)}function Jo(e,t,n){t.status=`fulfilled`,t.value=n,Xo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ko(e,n)))}function Yo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Xo(t),t=t.next;while(t!==r)}e.action=null}function Xo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Zo(e,t){return t}function Qo(e,t){if(U){var n=q.formState;if(n!==null){a:{var r=W;if(U){if(H){b:{for(var i=H,a=Mi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){H=cf(i.nextSibling),r=i.data===`F!`;break a}}Pi(r)}r=!1}r&&(t=n[0])}}return n=Do(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zo,lastRenderedState:t},n.queue=r,n=As.bind(null,W,r),r.dispatch=n,r=Uo(!1),a=Ms.bind(null,W,!1,r.queue),r=Do(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Go.bind(null,W,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function $o(e){return es(Oo(),G,e)}function es(e,t,n){if(t=Fo(e,t,Zo)[0],e=Po(No)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Ao(t)}catch(e){throw e===va?ba:e}else r=t;t=Oo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(W.flags|=2048,rs(9,{destroy:void 0},ts.bind(null,i,n),null)),[r,a,e]}function ts(e,t){e.action=t}function ns(e){var t=Oo(),n=G;if(n!==null)return es(t,n,e);Oo(),t=t.memoizedState,n=Oo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=W.updateQueue,t===null&&(t=ko(),W.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function is(){return Oo().memoizedState}function as(e,t,n,r){var i=Do();W.flags|=e,i.memoizedState=rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function os(e,t,n,r){var i=Oo();r=r===void 0?null:r;var a=i.memoizedState.inst;G!==null&&r!==null&&yo(r,G.memoizedState.deps)?i.memoizedState=rs(t,a,n,r):(W.flags|=e,i.memoizedState=rs(1|t,a,n,r))}function ss(e,t){as(8390656,8,e,t)}function cs(e,t){os(2048,8,e,t)}function ls(e){W.flags|=4;var t=W.updateQueue;if(t===null)t=ko(),W.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function us(e){var t=Oo().memoizedState;return ls({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ds(e,t){return os(4,2,e,t)}function fs(e,t){return os(4,4,e,t)}function ps(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ms(e,t,n){n=n==null?null:n.concat([e]),os(4,4,ps.bind(null,t,e),n)}function hs(){}function gs(e,t){var n=Oo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&yo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function _s(e,t){var n=Oo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&yo(t,r[1]))return r[0];if(r=e(),po){Re(!0);try{e()}finally{Re(!1)}}return n.memoizedState=[r,t],r}function vs(e,t,n){return n===void 0||co&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),W.lanes|=e,Gl|=e,n)}function ys(e,t,n,r){return yr(n,t)?n:Ja.current===null?!(co&42)||co&1073741824&&!(Y&261930)?(tc=!0,e.memoizedState=n):(e=mu(),W.lanes|=e,Gl|=e,t):(e=vs(e,n,r),yr(e,t)||(tc=!0),e)}function bs(e,t,n,r,i){var a=P.p;P.p=a!==0&&8>a?a:8;var o=N.T,s={};N.T=s,Ms(e,!1,t,n);try{var c=i(),l=N.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?js(e,t,fa(c,r),pu(e)):js(e,t,r,pu(e))}catch(n){js(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{P.p=a,o!==null&&s.types!==null&&(o.types=s.types),N.T=o}}function xs(){}function Ss(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Cs(e).queue;bs(e,a,t,re,n===null?xs:function(){return ws(e),n(r)})}function Cs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:No,lastRenderedState:re},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:No,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ws(e){var t=Cs(e);t.next===null&&(t=e.alternate.memoizedState),js(e,t.next.queue,{},pu())}function Ts(){return Zi(Qf)}function Es(){return Oo().memoizedState}function Ds(){return Oo().memoizedState}function Os(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=za(n);var r=Ba(t,e,n);r!==null&&(hu(r,t,n),Va(r,t,n)),t={cache:ia()},e.payload=t;return}t=t.return}}function ks(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ns(e)?Ps(t,n):(n=$r(e,t,n,r),n!==null&&(hu(n,e,r),Fs(n,t,r)))}function As(e,t,n){js(e,t,n,pu())}function js(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ns(e))Ps(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,yr(s,o))return Qr(e,t,i,0),q===null&&Zr(),!1}catch{}if(n=$r(e,t,i,r),n!==null)return hu(n,e,r),Fs(n,t,r),!0}return!1}function Ms(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ns(e)){if(t)throw Error(i(479))}else t=$r(e,n,r,2),t!==null&&hu(t,e,2)}function Ns(e){var t=e.alternate;return e===W||t!==null&&t===W}function Ps(e,t){fo=uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Fs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,et(e,n)}}var Is={readContext:Zi,use:jo,useCallback:vo,useContext:vo,useEffect:vo,useImperativeHandle:vo,useLayoutEffect:vo,useInsertionEffect:vo,useMemo:vo,useReducer:vo,useRef:vo,useState:vo,useDebugValue:vo,useDeferredValue:vo,useTransition:vo,useSyncExternalStore:vo,useId:vo,useHostTransitionStatus:vo,useFormState:vo,useActionState:vo,useOptimistic:vo,useMemoCache:vo,useCacheRefresh:vo};Is.useEffectEvent=vo;var Ls={readContext:Zi,use:jo,useCallback:function(e,t){return Do().memoizedState=[e,t===void 0?null:t],e},useContext:Zi,useEffect:ss,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),as(4194308,4,ps.bind(null,t,e),n)},useLayoutEffect:function(e,t){return as(4194308,4,e,t)},useInsertionEffect:function(e,t){as(4,2,e,t)},useMemo:function(e,t){var n=Do();t=t===void 0?null:t;var r=e();if(po){Re(!0);try{e()}finally{Re(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Do();if(n!==void 0){var i=n(t);if(po){Re(!0);try{n(t)}finally{Re(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ks.bind(null,W,e),[r.memoizedState,e]},useRef:function(e){var t=Do();return e={current:e},t.memoizedState=e},useState:function(e){e=Uo(e);var t=e.queue,n=As.bind(null,W,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:hs,useDeferredValue:function(e,t){return vs(Do(),e,t)},useTransition:function(){var e=Uo(!1);return e=bs.bind(null,W,e.queue,!0,!1),Do().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=W,a=Do();if(U){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||Ro(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ss(Bo.bind(null,r,o,e),[e]),r.flags|=2048,rs(9,{destroy:void 0},zo.bind(null,r,o,n,t),null),n},useId:function(){var e=Do(),t=q.identifierPrefix;if(U){var n=wi,r=Ci;n=(r&~(1<<32-L(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=mo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=_o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ts,useFormState:Qo,useActionState:Qo,useOptimistic:function(e){var t=Do();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ms.bind(null,W,!0,n),n.dispatch=t,[e,t]},useMemoCache:Mo,useCacheRefresh:function(){return Do().memoizedState=Os.bind(null,W)},useEffectEvent:function(e){var t=Do(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Rs={readContext:Zi,use:jo,useCallback:gs,useContext:Zi,useEffect:cs,useImperativeHandle:ms,useInsertionEffect:ds,useLayoutEffect:fs,useMemo:_s,useReducer:Po,useRef:is,useState:function(){return Po(No)},useDebugValue:hs,useDeferredValue:function(e,t){return ys(Oo(),G.memoizedState,e,t)},useTransition:function(){var e=Po(No)[0],t=Oo().memoizedState;return[typeof e==`boolean`?e:Ao(e),t]},useSyncExternalStore:Lo,useId:Es,useHostTransitionStatus:Ts,useFormState:$o,useActionState:$o,useOptimistic:function(e,t){return Wo(Oo(),G,e,t)},useMemoCache:Mo,useCacheRefresh:Ds};Rs.useEffectEvent=us;var zs={readContext:Zi,use:jo,useCallback:gs,useContext:Zi,useEffect:cs,useImperativeHandle:ms,useInsertionEffect:ds,useLayoutEffect:fs,useMemo:_s,useReducer:Io,useRef:is,useState:function(){return Io(No)},useDebugValue:hs,useDeferredValue:function(e,t){var n=Oo();return G===null?vs(n,e,t):ys(n,G.memoizedState,e,t)},useTransition:function(){var e=Io(No)[0],t=Oo().memoizedState;return[typeof e==`boolean`?e:Ao(e),t]},useSyncExternalStore:Lo,useId:Es,useHostTransitionStatus:Ts,useFormState:ns,useActionState:ns,useOptimistic:function(e,t){var n=Oo();return G===null?(n.baseState=e,[e,n.queue.dispatch]):Wo(n,G,e,t)},useMemoCache:Mo,useCacheRefresh:Ds};zs.useEffectEvent=us;function Bs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Vs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=za(r);i.payload=t,n!=null&&(i.callback=n),t=Ba(e,i,r),t!==null&&(hu(t,e,r),Va(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=za(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ba(e,i,r),t!==null&&(hu(t,e,r),Va(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=za(n);r.tag=2,t!=null&&(r.callback=t),t=Ba(e,r,n),t!==null&&(hu(t,e,n),Va(t,e,n))}};function Hs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!br(n,r)||!br(i,a):!0}function Us(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Vs.enqueueReplaceState(t,t.state,null)}function Ws(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Gs(e){qr(e)}function Ks(e){console.error(e)}function qs(e){qr(e)}function Js(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ys(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Xs(e,t,n){return n=za(n),n.tag=3,n.payload={element:null},n.callback=function(){Js(e,t)},n}function Zs(e){return e=za(e),e.tag=3,e}function Qs(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ys(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ys(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function $s(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ji(t,n,a,!0),n=$a.current,n!==null){switch(n.tag){case 31:case 13:return eo===null?Du():n.alternate===null&&Wl===0&&(Wl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===xa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===xa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(U)return t=$a.current,t===null?(r!==Ni&&(t=Error(i(423),{cause:r}),Bi(hi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=hi(r,n),a=Xs(e.stateNode,r,a),Ha(e,a),Wl!==4&&(Wl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ni&&(e=Error(i(422),{cause:r}),Bi(hi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=hi(o,n),Xl===null?Xl=[o]:Xl.push(o),Wl!==4&&(Wl=2),t===null)return!0;r=hi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Xs(n.stateNode,r,e),Ha(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Zs(a),Qs(a,e,n,r),Ha(n,a),!1}n=n.return}while(n!==null);return!1}var ec=Error(i(461)),tc=!1;function nc(e,t,n,r){t.child=e===null?Fa(t,null,n,r):Pa(t,e.child,n,r)}function rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Xi(t),r=bo(e,t,n,o,a,i),s=wo(),e!==null&&!tc?(To(e,t,i),Dc(e,t,i)):(U&&s&&Di(t),t.flags|=1,nc(e,t,r,i),t.child)}function ic(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!oi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,ac(e,t,a,r,i)):(e=li(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Oc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?br:n,n(o,r)&&e.ref===t.ref)return Dc(e,t,i)}return t.flags|=1,e=si(a,r),e.ref=t.ref,e.return=t,t.child=e}function ac(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(br(a,r)&&e.ref===t.ref)if(tc=!1,t.pendingProps=r=a,Oc(e,i))e.flags&131072&&(tc=!0);else return t.lanes=e.lanes,Dc(e,t,i)}return pc(e,t,n,r,i)}function oc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return cc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ga(t,a===null?null:a.cachePool),a===null?Za():Xa(t,a),ro(t);else return r=t.lanes=536870912,cc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ga(t,null),Za(),io(t)):(ga(t,a.cachePool),Xa(t,a),io(t),t.memoizedState=null);return nc(e,t,i,n),t.child}function sc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function cc(e,t,n,r,i){var a=ha();return a=a===null?null:{parent:ra._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ga(t,null),Za(),ro(t),e!==null&&Ji(e,t,r,!0),t.childLanes=i,null}function lc(e,t){return t=Sc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function uc(e,t,n){return Pa(t,e.child,null,n),e=lc(t,t.pendingProps),e.flags|=2,ao(t),t.memoizedState=null,e}function dc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(U){if(r.mode===`hidden`)return e=lc(t,r),t.lanes=536870912,sc(null,e);if(no(t),(e=H)?(e=rf(e,Mi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Si===null?null:{id:Ci,overflow:wi},retryLane:536870912,hydrationErrors:null},n=fi(e),n.return=t,t.child=n,Ai=t,H=null)):e=null,e===null)throw Pi(t);return t.lanes=536870912,null}return lc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(no(t),a)if(t.flags&256)t.flags&=-257,t=uc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(tc||Ji(e,t,n,!1),a=(n&e.childLanes)!==0,tc||a){if(r=q,r!==null&&(s=tt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ei(e,s),hu(r,e,s),ec;Du(),t=uc(e,t,n)}else e=o.treeContext,H=cf(s.nextSibling),Ai=t,U=!0,ji=null,Mi=!1,e!==null&&ki(t,e),t=lc(t,r),t.flags|=4096;return t}return e=si(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function fc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function pc(e,t,n,r,i){return Xi(t),n=bo(e,t,n,r,void 0,i),r=wo(),e!==null&&!tc?(To(e,t,i),Dc(e,t,i)):(U&&r&&Di(t),t.flags|=1,nc(e,t,n,i),t.child)}function mc(e,t,n,r,i,a){return Xi(t),t.updateQueue=null,n=So(t,r,n,i),xo(e),r=wo(),e!==null&&!tc?(To(e,t,a),Dc(e,t,a)):(U&&r&&Di(t),t.flags|=1,nc(e,t,n,a),t.child)}function hc(e,t,n,r,i){if(Xi(t),t.stateNode===null){var a=ri,o=n.contextType;typeof o==`object`&&o&&(a=Zi(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Vs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},La(t),o=n.contextType,a.context=typeof o==`object`&&o?Zi(o):ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Bs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Vs.enqueueReplaceState(a,a.state,null),Ga(t,r,a,i),Wa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ws(n,s);a.props=c;var l=a.context,u=n.contextType;o=ri,typeof u==`object`&&u&&(o=Zi(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Us(t,a,r,o),Ia=!1;var f=t.memoizedState;a.state=f,Ga(t,r,a,i),Wa(),l=t.memoizedState,s||f!==l||Ia?(typeof d==`function`&&(Bs(t,n,d,r),l=t.memoizedState),(c=Ia||Hs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ra(e,t),o=t.memoizedProps,u=Ws(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ri,typeof l==`object`&&l&&(c=Zi(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Us(t,a,r,c),Ia=!1,f=t.memoizedState,a.state=f,Ga(t,r,a,i),Wa();var p=t.memoizedState;o!==d||f!==p||Ia||e!==null&&e.dependencies!==null&&Yi(e.dependencies)?(typeof s==`function`&&(Bs(t,n,s,r),p=t.memoizedState),(u=Ia||Hs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Yi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,fc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Pa(t,e.child,null,i),t.child=Pa(t,null,n,i)):nc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Dc(e,t,i),e}function gc(e,t,n,r){return Ri(),t.flags|=256,nc(e,t,n,r),t.child}var _c={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vc(e){return{baseLanes:e,cachePool:_a()}}function yc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function bc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(oo.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(U){if(a?to(t):io(t),(e=H)?(e=rf(e,Mi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Si===null?null:{id:Ci,overflow:wi},retryLane:536870912,hydrationErrors:null},n=fi(e),n.return=t,t.child=n,Ai=t,H=null)):e=null,e===null)throw Pi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(io(t),a=t.mode,c=Sc({mode:`hidden`,children:c},a),r=ui(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=vc(n),r.childLanes=yc(e,s,n),t.memoizedState=_c,sc(null,r)):(to(t),xc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(to(t),t.flags&=-257,t=Cc(e,t,n)):t.memoizedState===null?(io(t),c=r.fallback,a=t.mode,r=Sc({mode:`visible`,children:r.children},a),c=ui(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Pa(t,e.child,null,n),r=t.child,r.memoizedState=vc(n),r.childLanes=yc(e,s,n),t.memoizedState=_c,t=sc(null,r)):(io(t),t.child=e.child,t.flags|=128,t=null);else if(to(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Bi({value:r,source:null,stack:null}),t=Cc(e,t,n)}else if(tc||Ji(e,t,n,!1),s=(n&e.childLanes)!==0,tc||s){if(s=q,s!==null&&(r=tt(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ei(e,r),hu(s,e,r),ec;af(c)||Du(),t=Cc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,H=cf(c.nextSibling),Ai=t,U=!0,ji=null,Mi=!1,e!==null&&ki(t,e),t=xc(t,r.children),t.flags|=4096);return t}return a?(io(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=si(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=ui(c,a,n,null),c.flags|=2):c=si(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,sc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=vc(n):(a=c.cachePool,a===null?a=_a():(l=ra._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=yc(e,s,n),t.memoizedState=_c,sc(e.child,r)):(to(t),n=e.child,e=n.sibling,n=si(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function xc(e,t){return t=Sc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Sc(e,t){return e=ai(22,e,null,t),e.lanes=0,e}function Cc(e,t,n){return Pa(t,e.child,null,n),e=xc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function wc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ki(e.return,t,n)}function Tc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Ec(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=oo.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,F(oo,o),nc(e,t,r,n),r=U?yi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&wc(e,n,t);else if(e.tag===19)wc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&so(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Tc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&so(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Tc(t,!0,n,null,a,r);break;case`together`:Tc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Dc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ji(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=si(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=si(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Oc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&Yi(e))):!0}function kc(e,t,n){switch(t.tag){case 3:fe(t,t.stateNode.containerInfo),Wi(t,ra,e.memoizedState.cache),Ri();break;case 27:case 5:me(t);break;case 4:fe(t,t.stateNode.containerInfo);break;case 10:Wi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,no(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(to(t),e=Dc(e,t,n),e===null?null:e.sibling):bc(e,t,n):(to(t),t.flags|=128,null);to(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(Ji(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Ec(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),F(oo,oo.current),r)break;return null;case 22:return t.lanes=0,oc(e,t,n,t.pendingProps);case 24:Wi(t,ra,e.memoizedState.cache)}return Dc(e,t,n)}function Ac(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)tc=!0;else{if(!Oc(e,n)&&!(t.flags&128))return tc=!1,kc(e,t,n);tc=!!(e.flags&131072)}else tc=!1,U&&t.flags&1048576&&Ei(t,yi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=wa(t.elementType),t.type=e,typeof e==`function`)oi(e)?(r=Ws(e,r),t.tag=1,t=hc(null,t,e,r,n)):(t.tag=0,t=pc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=rc(null,t,e,r,n);break a}else if(a===E){t.tag=14,t=ic(null,t,e,r,n);break a}}throw t=M(e)||e,Error(i(306,t,``))}}return t;case 0:return pc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ws(r,t.pendingProps),hc(e,t,r,a,n);case 3:a:{if(fe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ra(e,t),Ga(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Wi(t,ra,r),r!==o.cache&&qi(t,[ra],n,!0),Wa(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=gc(e,t,r,n);break a}else if(r!==a){a=hi(Error(i(424)),t),Bi(a),t=gc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(H=cf(e.firstChild),Ai=t,U=!0,ji=null,Mi=!0,n=Fa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ri(),r===a){t=Dc(e,t,n);break a}nc(e,t,r,n)}t=t.child}return t;case 26:return fc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:U||(n=t.type,e=t.pendingProps,r=Bd(ue.current).createElement(n),r[st]=t,r[ct]=e,Pd(r,n,e),bt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return me(t),e===null&&U&&(r=t.stateNode=ff(t.type,t.pendingProps,ue.current),Ai=t,Mi=!0,a=H,Zd(t.type)?(lf=a,H=cf(r.firstChild)):H=a),nc(e,t,t.pendingProps.children,n),fc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&U&&((a=r=H)&&(r=tf(r,t.type,t.pendingProps,Mi),r===null?a=!1:(t.stateNode=r,Ai=t,H=cf(r.firstChild),Mi=!1,a=!0)),a||Pi(t)),me(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=bo(e,t,Co,null,null,n),Qf._currentValue=a),fc(e,t),nc(e,t,r,n),t.child;case 6:return e===null&&U&&((e=n=H)&&(n=nf(n,t.pendingProps,Mi),n===null?e=!1:(t.stateNode=n,Ai=t,H=null,e=!0)),e||Pi(t)),null;case 13:return bc(e,t,n);case 4:return fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Pa(t,null,r,n):nc(e,t,r,n),t.child;case 11:return rc(e,t,t.type,t.pendingProps,n);case 7:return nc(e,t,t.pendingProps,n),t.child;case 8:return nc(e,t,t.pendingProps.children,n),t.child;case 12:return nc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Wi(t,t.type,r.value),nc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,Xi(t),a=Zi(a),r=r(a),t.flags|=1,nc(e,t,r,n),t.child;case 14:return ic(e,t,t.type,t.pendingProps,n);case 15:return ac(e,t,t.type,t.pendingProps,n);case 19:return Ec(e,t,n);case 31:return dc(e,t,n);case 22:return oc(e,t,n,t.pendingProps);case 24:return Xi(t),r=Zi(ra),e===null?(a=ha(),a===null&&(a=q,o=ia(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},La(t),Wi(t,ra,a)):((e.lanes&n)!==0&&(Ra(e,t),Ga(t,null,null,n),Wa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Wi(t,ra,r),r!==a.cache&&qi(t,[ra],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Wi(t,ra,r))),nc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function jc(e){e.flags|=4}function Mc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Ta=xa,ya}else e.flags&=-16777217}function Nc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Ta=xa,ya}function Pc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:Ye(),e.lanes|=t,Yl|=t)}function Fc(e,t){if(!U)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ic(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Lc(e,t,n){var r=t.pendingProps;switch(Oi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ic(t),null;case 1:return Ic(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Gi(ra),pe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Li(t)?jc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,zi())),Ic(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(jc(t),o===null?(Ic(t),Mc(t,a,null,r,n)):(Ic(t),Nc(t,o))):o?o===e.memoizedState?(Ic(t),t.flags&=-16777217):(jc(t),Ic(t),Nc(t,o)):(e=e.memoizedProps,e!==r&&jc(t),Ic(t),Mc(t,a,e,r,n)),null;case 27:if(he(t),n=ue.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&jc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Ic(t),null}e=ce.current,Li(t)?Fi(t,e):(e=ff(a,r,n),t.stateNode=e,jc(t))}return Ic(t),null;case 5:if(he(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&jc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Ic(t),null}if(o=ce.current,Li(t))Fi(t,o);else{var s=Bd(ue.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[st]=t,o[ct]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&jc(t)}}return Ic(t),Mc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&jc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ue.current,Li(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Ai,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[st]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Pi(t,!0)}else e=Bd(e).createTextNode(r),e[st]=t,t.stateNode=e}return Ic(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Li(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[st]=t}else Ri(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ic(t),e=!1}else n=zi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ao(t),t):(ao(t),null);if(t.flags&128)throw Error(i(558))}return Ic(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Li(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[st]=t}else Ri(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ic(t),a=!1}else a=zi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ao(t),t):(ao(t),null)}return ao(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Pc(t,t.updateQueue),Ic(t),null);case 4:return pe(),e===null&&Sd(t.stateNode.containerInfo),Ic(t),null;case 10:return Gi(t.type),Ic(t),null;case 19:if(se(oo),r=t.memoizedState,r===null)return Ic(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Fc(r,!1);else{if(Wl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=so(e),o!==null){for(t.flags|=128,Fc(r,!1),e=o.updateQueue,t.updateQueue=e,Pc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ci(n,e),n=n.sibling;return F(oo,oo.current&1|2),U&&Ti(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&De()>tu&&(t.flags|=128,a=!0,Fc(r,!1),t.lanes=4194304)}else{if(!a)if(e=so(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Pc(t,e),Fc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!U)return Ic(t),null}else 2*De()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Fc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(Ic(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=De(),e.sibling=null,n=oo.current,F(oo,a?n&1|2:n&1),U&&Ti(t,r.treeForkCount),e);case 22:case 23:return ao(t),Qa(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Ic(t),t.subtreeFlags&6&&(t.flags|=8192)):Ic(t),n=t.updateQueue,n!==null&&Pc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&se(ma),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Gi(ra),Ic(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Rc(e,t){switch(Oi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gi(ra),pe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return he(t),null;case 31:if(t.memoizedState!==null){if(ao(t),t.alternate===null)throw Error(i(340));Ri()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ao(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ri()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return se(oo),null;case 4:return pe(),null;case 10:return Gi(t.type),null;case 22:case 23:return ao(t),Qa(),e!==null&&se(ma),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Gi(ra),null;case 25:return null;default:return null}}function zc(e,t){switch(Oi(t),t.tag){case 3:Gi(ra),pe();break;case 26:case 27:case 5:he(t);break;case 4:pe();break;case 31:t.memoizedState!==null&&ao(t);break;case 13:ao(t);break;case 19:se(oo);break;case 10:Gi(t.type);break;case 22:case 23:ao(t),Qa(),e!==null&&se(ma);break;case 24:Gi(ra)}}function Bc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Vc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Hc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{qa(t,n)}catch(t){Z(e,e.return,t)}}}function Uc(e,t,n){n.props=Ws(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Wc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Gc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Kc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function qc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[ct]=t}catch(t){Z(e,e.return,t)}}function Jc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Yc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Jc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=en));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Xc(e,t,n),e=e.sibling;e!==null;)Xc(e,t,n),e=e.sibling}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[st]=e,t[ct]=n}catch(t){Z(e,e.return,t)}}var $c=!1,el=!1,tl=!1,nl=typeof WeakSet==`function`?WeakSet:Set,rl=null;function il(e,t){if(e=e.containerInfo,Rd=sp,e=wr(e),Tr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,rl=t;rl!==null;)if(t=rl,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,rl=e;else for(;rl!==null;){switch(t=rl,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ws(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,rl=e;break}rl=t.return}}function al(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:bl(e,n),r&4&&Bc(5,n);break;case 1:if(bl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ws(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Hc(n),r&512&&Wc(n,n.return);break;case 3:if(bl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{qa(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Qc(n);case 26:case 5:bl(e,n),t===null&&r&4&&Kc(n),r&512&&Wc(n,n.return);break;case 12:bl(e,n);break;case 31:bl(e,n),r&4&&dl(e,n);break;case 13:bl(e,n),r&4&&fl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||$c,!r){t=t!==null&&t.memoizedState!==null||el,i=$c;var a=el;$c=r,(el=t)&&!a?Sl(e,n,(n.subtreeFlags&8772)!=0):bl(e,n),$c=i,el=a}break;case 30:break;default:bl(e,n)}}function ol(e){var t=e.alternate;t!==null&&(e.alternate=null,ol(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ht(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sl=null,cl=!1;function ll(e,t,n){for(n=n.child;n!==null;)ul(e,t,n),n=n.sibling}function ul(e,t,n){if(Le&&typeof Le.onCommitFiberUnmount==`function`)try{Le.onCommitFiberUnmount(Ie,n)}catch{}switch(n.tag){case 26:el||Gc(n,t),ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:el||Gc(n,t);var r=sl,i=cl;Zd(n.type)&&(sl=n.stateNode,cl=!1),ll(e,t,n),pf(n.stateNode),sl=r,cl=i;break;case 5:el||Gc(n,t);case 6:if(r=sl,i=cl,sl=null,ll(e,t,n),sl=r,cl=i,sl!==null)if(cl)try{(sl.nodeType===9?sl.body:sl.nodeName===`HTML`?sl.ownerDocument.body:sl).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{sl.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:sl!==null&&(cl?(e=sl,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(sl,n.stateNode));break;case 4:r=sl,i=cl,sl=n.stateNode.containerInfo,cl=!0,ll(e,t,n),sl=r,cl=i;break;case 0:case 11:case 14:case 15:Vc(2,n,t),el||Vc(4,n,t),ll(e,t,n);break;case 1:el||(Gc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Uc(n,t,r)),ll(e,t,n);break;case 21:ll(e,t,n);break;case 22:el=(r=el)||n.memoizedState!==null,ll(e,t,n),el=r;break;default:ll(e,t,n)}}function dl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function pl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new nl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new nl),t;default:throw Error(i(435,e.tag))}}function ml(e,t){var n=pl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function hl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){sl=c.stateNode,cl=!1;break a}break;case 5:sl=c.stateNode,cl=!1;break a;case 3:case 4:sl=c.stateNode.containerInfo,cl=!0;break a}c=c.return}if(sl===null)throw Error(i(160));ul(o,s,a),sl=null,cl=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_l(t,e),t=t.sibling}var gl=null;function _l(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:hl(t,e),vl(e),r&4&&(Vc(3,e,e.return),Bc(3,e),Vc(5,e,e.return));break;case 1:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&64&&$c&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=gl;if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[mt]||o[st]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[st]=e,bt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[st]=e,bt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&qc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),n!==null&&r&4&&qc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),e.flags&32){a=e.stateNode;try{Kt(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,qc(e,a,n===null?a:n.memoizedProps)),r&1024&&(tl=!0);break;case 6:if(hl(t,e),vl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=gl,gl=gf(t.containerInfo),hl(t,e),gl=a,vl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}tl&&(tl=!1,yl(e));break;case 4:r=gl,gl=gf(e.stateNode.containerInfo),hl(t,e),vl(e),gl=r;break;case 12:hl(t,e),vl(e);break;case 31:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 13:hl(t,e),vl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=De()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=$c,d=el;if($c=u||a,el=d||l,hl(t,e),el=d,$c=u,vl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||$c||el||xl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ml(e,n))));break;case 19:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 30:break;case 21:break;default:hl(t,e),vl(e)}}function vl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Jc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Zc(e,Yc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Kt(o,``),n.flags&=-33),Zc(e,Yc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Xc(e,Yc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)al(e,t.alternate,t),t=t.sibling}function xl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Vc(4,t,t.return),xl(t);break;case 1:Gc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Uc(t,t.return,n),xl(t);break;case 27:pf(t.stateNode);case 26:case 5:Gc(t,t.return),xl(t);break;case 22:t.memoizedState===null&&xl(t);break;case 30:xl(t);break;default:xl(t)}e=e.sibling}}function Sl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Sl(i,a,n),Bc(4,a);break;case 1:if(Sl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ka(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Hc(a),Wc(a,a.return);break;case 27:Qc(a);case 26:case 5:Sl(i,a,n),n&&r===null&&o&4&&Kc(a),Wc(a,a.return);break;case 12:Sl(i,a,n);break;case 31:Sl(i,a,n),n&&o&4&&dl(i,a);break;case 13:Sl(i,a,n),n&&o&4&&fl(i,a);break;case 22:a.memoizedState===null&&Sl(i,a,n),Wc(a,a.return);break;case 30:break;default:Sl(i,a,n)}t=t.sibling}}function Cl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&aa(n))}function wl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&aa(e))}function Tl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)El(e,t,n,r),t=t.sibling}function El(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Tl(e,t,n,r),i&2048&&Bc(9,t);break;case 1:Tl(e,t,n,r);break;case 3:Tl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&aa(e)));break;case 12:if(i&2048){Tl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Tl(e,t,n,r);break;case 31:Tl(e,t,n,r);break;case 13:Tl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Tl(e,t,n,r):(a._visibility|=2,Dl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Tl(e,t,n,r):Ol(e,t),i&2048&&Cl(o,t);break;case 24:Tl(e,t,n,r),i&2048&&wl(t.alternate,t);break;default:Tl(e,t,n,r)}}function Dl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Dl(a,o,s,c,i),Bc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Dl(a,o,s,c,i)):u._visibility&2?Dl(a,o,s,c,i):Ol(a,o),i&&l&2048&&Cl(o.alternate,o);break;case 24:Dl(a,o,s,c,i),i&&l&2048&&wl(o.alternate,o);break;default:Dl(a,o,s,c,i)}t=t.sibling}}function Ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ol(n,r),i&2048&&Cl(r.alternate,r);break;case 24:Ol(n,r),i&2048&&wl(r.alternate,r);break;default:Ol(n,r)}t=t.sibling}}var kl=8192;function Al(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)jl(e,t,n),e=e.sibling}function jl(e,t,n){switch(e.tag){case 26:Al(e,t,n),e.flags&kl&&e.memoizedState!==null&&Gf(n,gl,e.memoizedState,e.memoizedProps);break;case 5:Al(e,t,n);break;case 3:case 4:var r=gl;gl=gf(e.stateNode.containerInfo),Al(e,t,n),gl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=kl,kl=16777216,Al(e,t,n),kl=r):Al(e,t,n));break;default:Al(e,t,n)}}function Ml(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pl(e),e=e.sibling}function Pl(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Vc(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fl(e)):Nl(e);break;default:Nl(e)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vc(8,t,t.return),Fl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fl(t));break;default:Fl(t)}e=e.sibling}}function Il(e,t){for(;rl!==null;){var n=rl;switch(n.tag){case 0:case 11:case 15:Vc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:aa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,rl=r;else a:for(n=e;rl!==null;){r=rl;var i=r.sibling,a=r.return;if(ol(r),r===n){rl=null;break a}if(i!==null){i.return=a,rl=i;break a}rl=a}}}var Ll={getCacheForType:function(e){var t=Zi(ra),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Zi(ra).controller.signal}},Rl=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,zl=null,Bl=!1,Vl=!1,Hl=!1,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return K&2&&Y!==0?Y&-Y:N.T===null?it():dd()}function mu(){if(Jl===0)if(!(Y&536870912)||U){var e=Ue;Ue<<=1,!(Ue&3932160)&&(Ue=262144),Jl=e}else Jl=536870912;return e=$a.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,Y,Jl,!1)),Ze(e,n),(!(K&2)||e!==q)&&(e===q&&(!(K&2)&&(Kl|=n),Wl===4&&yu(e,Y,Jl,!1)),rd(e))}function gu(e,t,n){if(K&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||qe(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Vl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Hl&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Bl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-De(),10<a)){if(yu(r,t,Jl,!Bl),Ke(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:en},jl(t,a,d);var m=(a&62914560)===a?$l-De():(a&4194048)===a?eu-De():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-L(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&$e(e,n,t)}function bu(){return K&6?!0:(id(0,!1),!1)}function xu(){if(J!==null){if(X===0)var e=J.return;else e=J,Ui=Hi=null,Eo(e),Oa=null,ka=0,e=J;for(;e!==null;)zc(e.alternate,e),e=e.return;J=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),q=e,J=n=si(e.current,null),Y=t,X=0,zl=null,Bl=!1,Vl=qe(e,t),Hl=!1,Yl=Jl=ql=Kl=Gl=Wl=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-L(r),a=1<<i;t|=e[i],r&=~a}return Ul=t,Zr(),n}function Cu(e,t){W=null,N.H=Is,t===va||t===ba?(t=Ea(),X=3):t===ya?(t=Ea(),X=4):X=t===ec?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,zl=t,J===null&&(Wl=1,Js(e,hi(t,e.current)))}function wu(){var e=$a.current;return e===null?!0:(Y&4194048)===Y?eo===null:(Y&62914560)===Y||Y&536870912?e===eo:!1}function Tu(){var e=N.H;return N.H=Is,e===null?Is:e}function Eu(){var e=N.A;return N.A=Ll,e}function Du(){Wl=4,Bl||(Y&4194048)!==Y&&$a.current!==null||(Vl=!0),!(Gl&134217727)&&!(Kl&134217727)||q===null||yu(q,Y,Jl,!1)}function Ou(e,t,n){var r=K;K|=2;var i=Tu(),a=Eu();(q!==e||Y!==t)&&(nu=null,Su(e,t)),t=!1;var o=Wl;a:do try{if(X!==0&&J!==null){var s=J,c=zl;switch(X){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:$a.current===null&&(t=!0);var l=X;if(X=0,zl=null,Pu(e,s,c,l),n&&Vl){o=0;break a}break;default:l=X,X=0,zl=null,Pu(e,s,c,l)}}ku(),o=Wl;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Ui=Hi=null,K=r,N.H=i,N.A=a,J===null&&(q=null,Y=0,Zr()),o}function ku(){for(;J!==null;)Mu(J)}function Au(e,t){var n=K;K|=2;var r=Tu(),a=Eu();q!==e||Y!==t?(nu=null,tu=De()+500,Su(e,t)):Vl=qe(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=zl;b:switch(X){case 1:X=0,zl=null,Pu(e,t,o,1);break;case 2:case 9:if(Sa(o)){X=0,zl=null,Nu(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),rd(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Sa(o)?(X=0,zl=null,Nu(t)):(X=0,zl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Wf(s):c.stateNode.complete){X=0,zl=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,Fu(u))}break b}}X=0,zl=null,Pu(e,t,o,5);break;case 6:X=0,zl=null,Pu(e,t,o,6);break;case 8:xu(),Wl=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Ui=Hi=null,N.H=r,N.A=a,K=n,J===null?(q=null,Y=0,Zr(),Wl):0}function ju(){for(;J!==null&&!Te();)Mu(J)}function Mu(e){var t=Ac(e.alternate,e,Ul);e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=mc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=mc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:Eo(t);default:zc(n,t),t=J=ci(t,Ul),t=Ac(n,t,Ul)}e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Pu(e,t,n,r){Ui=Hi=null,Eo(t),Oa=null,ka=0;var i=t.return;try{if($s(e,i,t,n,Y)){Wl=1,Js(e,hi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;Wl=1,Js(e,hi(n,e.current)),J=null;return}t.flags&32768?(U||r===1?e=!0:Vl||Y&536870912?e=!1:(Bl=e=!0,(r===2||r===9||r===3||r===6)&&(r=$a.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Bl);return}e=t.return;var n=Lc(t.alternate,t,Ul);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Wl===0&&(Wl=5)}function Iu(e,t){do{var n=Rc(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);Wl=6,J=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=Xr,Qe(e,n,o,s,c,l),e===q&&(J=q=null,Y=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(je,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=N.T,N.T=null,a=P.p,P.p=2,s=K,K|=4;try{il(e,t,n)}finally{K=s,P.p=a,N.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=N.T,N.T=null;var r=P.p;P.p=2;var i=K;K|=4;try{_l(t,e);var a=zd,o=wr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Cr(s.ownerDocument.documentElement,s)){if(c!==null&&Tr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Sr(s,h),v=Sr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{K=i,P.p=r,N.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=N.T,N.T=null;var r=P.p;P.p=2;var i=K;K|=4;try{al(e,t.alternate,t)}finally{K=i,P.p=r,N.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Ee();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),rt(n),t=t.stateNode,Le&&typeof Le.onCommitFiberRoot==`function`)try{Le.onCommitFiberRoot(Ie,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=N.T,i=P.p,P.p=2,N.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{N.T=t,P.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,aa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=rt(su),r=N.T,a=P.p;try{P.p=32>n?32:n,N.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,K&6)throw Error(i(331));var c=K;if(K|=4,Pl(o.current),El(o,o.current,s,n),K=c,id(0,!1),Le&&typeof Le.onPostCommitFiberRoot==`function`)try{Le.onPostCommitFiberRoot(Ie,o)}catch{}return!0}finally{P.p=a,N.T=r,Vu(e,t)}}function Wu(e,t,n){t=hi(n,t),t=Xs(e.stateNode,t,2),e=Ba(e,t,2),e!==null&&(Ze(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=hi(n,e),n=Zs(2),r=Ba(t,n,2),r!==null&&(Qs(n,r,t,e),Ze(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Rl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Hl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(Wl===4||Wl===3&&(Y&62914560)===Y&&300>De()-$l?!(K&2)&&Su(e,0):ql|=n,Yl===Y&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=Ye()),e=ei(e,t),e!==null&&(Ze(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ce(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-L(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Y,a=Ke(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||qe(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=De(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-L(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Je(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=Ke(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&we(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||qe(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&we(r),rt(n)){case 2:case 8:n=Ae;break;case 32:n=je;break;case 268435456:n=Ne;break;default:n=je}return r=cd.bind(null,e),n=Ce(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&we(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=Y;return r=Ke(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,De()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){K&6?Ce(ke,ad):od()})}function dd(){if(nd===0){var e=ca;e===0&&(e=He,He<<=1,!(He&261888)&&(He=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:$t(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[ct]||null).action),o=r.submitter;o&&(t=(t=o[ct]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new yn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ss(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ss(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Gr.length;hd++){var gd=Gr[hd];Kr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}Kr(Lr,`onAnimationEnd`),Kr(Rr,`onAnimationIteration`),Kr(zr,`onAnimationStart`),Kr(`dblclick`,`onDoubleClick`),Kr(`focusin`,`onFocus`),Kr(`focusout`,`onBlur`),Kr(Br,`onTransitionRun`),Kr(Vr,`onTransitionStart`),Kr(Hr,`onTransitionCancel`),Kr(Ur,`onTransitionEnd`),wt(`onMouseEnter`,[`mouseout`,`mouseover`]),wt(`onMouseLeave`,[`mouseout`,`mouseover`]),wt(`onPointerEnter`,[`pointerout`,`pointerover`]),wt(`onPointerLeave`,[`pointerout`,`pointerover`]),Ct(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ct(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ct(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ct(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ct(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ct(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){qr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){qr(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[ut];n===void 0&&(n=t[ut]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,xt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!un||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=gt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}sn(function(){var r=a,i=tn(n),s=[];a:{var c=Wr.get(e);if(c!==void 0){var l=yn,u=e;switch(e){case`keypress`:if(gn(n)===0)break a;case`keydown`:case`keyup`:l=In;break;case`focusin`:u=`focus`,l=Dn;break;case`focusout`:u=`blur`,l=Dn;break;case`beforeblur`:case`afterblur`:l=Dn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Tn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=En;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Rn;break;case Lr:case Rr:case zr:l=On;break;case Ur:l=zn;break;case`scroll`:case`scrollend`:l=xn;break;case`wheel`:l=Bn;break;case`copy`:case`cut`:case`paste`:l=kn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Ln;break;case`toggle`:case`beforetoggle`:l=Vn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=cn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==R&&(u=n.relatedTarget||n.fromElement)&&(gt(u)||u[lt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?gt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Tn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Ln,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:vt(l),h=u==null?c:vt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,gt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?vt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=sr;else if(tr(c))if(cr)v=_r;else{v=hr;var y=mr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Xt(r.elementType)&&(v=sr):v=gr;if(v&&=v(e,r)){nr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Ht(c,`number`,c.value)}switch(y=r?vt(r):window,e){case`focusin`:(tr(y)||y.contentEditable===`true`)&&(Dr=y,Or=r,kr=null);break;case`focusout`:kr=Or=Dr=null;break;case`mousedown`:Ar=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Ar=!1,jr(s,n,i);break;case`selectionchange`:if(Er)break;case`keydown`:case`keyup`:jr(s,n,i)}var b;if(Un)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else Zn?Yn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(Kn&&n.locale!==`ko`&&(Zn||x!==`onCompositionStart`?x===`onCompositionEnd`&&Zn&&(b=hn()):(fn=i,pn=`value`in fn?fn.value:fn.textContent,Zn=!0)),y=Ed(r,x),0<y.length&&(x=new An(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=Xn(n),b!==null&&(x.data=b)))),(b=Gn?Qn(e,n):$n(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new An(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=cn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=cn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=cn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=cn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Kt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Kt(e,``+r);break;case`className`:At(e,`class`,r);break;case`tabIndex`:At(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:At(e,n,r);break;case`style`:Yt(e,r,o);break;case`data`:if(t!==`object`){At(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=$t(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=$t(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=en);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=$t(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),kt(e,`popover`,r);break;case`xlinkActuate`:jt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:jt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:jt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:jt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:jt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:jt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:jt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:jt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:jt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:kt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Zt.get(n)||n,kt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:Yt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Kt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Kt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=en);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!St.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[ct]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):kt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Vt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Ut(e,!!r,n,!0):Ut(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Gt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Xt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Bt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Ut(e,!!n,n?[]:``,!1):Ut(e,!!n,t,!0)):Ut(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Wt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Xt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[mt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),ht(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[mt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ht(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=P.d;P.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=_t(e);t!==null&&t.tag===5&&t.type===`form`?ws(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=zt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),bt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+zt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+zt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+zt(n.imageSizes)+`"]`)):i+=`[href="`+zt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),bt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+zt(r)+`"][href="`+zt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),bt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=yt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);bt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=yt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),bt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=yt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),bt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ue.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=yt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=yt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=yt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+zt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),bt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+zt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+zt(n.href)+`"]`);if(r)return t.instance=r,bt(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),bt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,bt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),bt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,bt(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),bt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[mt]||a[st]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,bt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),bt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xe(0),this.hiddenUpdates=Xe(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ai(3,null,null,t),e.current=a,a.stateNode=e,t=ia(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},La(a),e}function tp(e){return e?(e=ri,e):ri}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=za(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ba(e,r,t),n!==null&&(hu(n,e,t),Va(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ei(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=nt(t);var n=ei(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=2,up(e,t,n,r)}finally{P.p=a,N.T=i}}function lp(e,t,n,r){var i=N.T;N.T=null;var a=P.p;try{P.p=8,up(e,t,n,r)}finally{P.p=a,N.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=_t(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Ge(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-L(o);s.entanglements[1]|=c,o&=~c}rd(a),!(K&6)&&(tu=De()+500,id(0,!1))}}break;case 31:case 13:s=ei(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=tn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=gt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Oe()){case ke:return 2;case Ae:return 8;case je:case Me:return 32;case Ne:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=_t(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=gt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,at(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,at(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);R=r,n.target.dispatchEvent(r),R=null}else return t=_t(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=_t(n);a!==null&&(e.splice(t,3),t-=3,Ss(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[ct]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[ct]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[lt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=it();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(i(527,Lp,`19.2.8`));P.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:N,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ie=zp.inject(Rp),Le=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Gs,s=Ks,c=qs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[lt]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y={},b;function x(){if(b)return y;b=1,Object.defineProperty(y,"__esModule",{value:!0}),y.styleq=void 0;var e=new WeakMap,t=`$$css`;function n(n){var r,i,a;return n!=null&&(r=n.disableCache===!0,i=n.disableMix===!0,a=n.transform),function(){for(var n=[],o=``,s=null,c=``,l=r?null:e,u=Array(arguments.length),d=0;d<arguments.length;d++)u[d]=arguments[d];for(;u.length>0;){var f=u.pop();if(!(f==null||f===!1)){if(Array.isArray(f)){for(var p=0;p<f.length;p++)u.push(f[p]);continue}var m=a==null?f:a(f);if(m.$$css!=null){var h=``;if(l!=null&&l.has(m)){var g=l.get(m);g!=null&&(h=g[0],c=g[2],n.push.apply(n,g[1]),l=g[3])}else{var _=[];for(var v in m){var y=m[v];if(v===t){var b=m[v];b!==!0&&(c=c?b+`; `+c:b);continue}typeof y==`string`||y===null?n.includes(v)||(n.push(v),l!=null&&_.push(v),typeof y==`string`&&(h+=h?` `+y:y)):console.error(`styleq: ${v} typeof ${String(y)} is not "string" or "null".`)}if(l!=null){var x=new WeakMap;l.set(m,[h,_,c,x]),l=x}}h&&(o=o?h+` `+o:h)}else if(i)s??={},s=Object.assign({},m,s);else{var S=null;for(var C in m){var w=m[C];w!==void 0&&(n.includes(C)||(w!=null&&(s??={},S??={},S[C]=w),n.push(C),l=null))}S!=null&&(s=Object.assign(S,s))}}}return[o,s,c]}}var r=y.styleq=n();return r.factory=n,y}var S=x();function C(...e){let[t,n,r]=S.styleq(e),i={};return t!=null&&t!==``&&(i.className=t),n!=null&&Object.keys(n).length>0&&(i.style=n),r!=null&&r!==``&&(i[`data-style-src`]=r),i}Object.freeze({});function w(e){return e===`base`?``:e.split(`+`).map(e=>{let[t,n]=e.split(`:`);return n===void 0?`.${t}`:/^\d/.test(n)?`.${t}-${n}`:`.${n}`}).join(``)}var T=`astryx`,ee=T,E=T,D=T;function O(e){return`data-${E}-${e}`}function k(e){return`--${D}-${e}`}var te=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),A=o(((e,t)=>{t.exports=te()})),j={banner:[{property:`borderRadius`,vars:[`--_banner-radius`]}],button:[{property:`borderRadius`,vars:[`--_button-radius`]}],card:[{property:`borderRadius`,vars:[`--_card-radius`]},{property:`padding`,expand:`container`}],chat:[{property:`borderRadius`,vars:[`--_chat-composer-radius`]},{property:`padding`,vars:[`--_chat-composer-padding`]}],dialog:[{property:`borderRadius`,vars:[`--_dialog-radius`]},{property:`padding`,expand:`container`}],"dropdown-menu":[{property:`borderRadius`,vars:[`--_dropdown-menu-radius`]},{property:`padding`,vars:[`--_dropdown-menu-padding`]}],field:[{property:`borderRadius`,vars:[`--_field-radius`]}],hovercard:[{property:`borderRadius`,vars:[`--_hovercard-radius`]}],popover:[{property:`borderRadius`,vars:[`--_popover-radius`]}],section:[{property:`padding`,expand:`container`}],"segmented-control":[{property:`borderRadius`,vars:[`--_segmented-control-radius`]},{property:`padding`,vars:[`--_segmented-control-padding`]}]};function M(e,t){let n=j[e];return n?n.filter(e=>e.property===t):[]}function ne(e){return`[data-${E}-theme="${e}"]`}var N=`[data-${E}-theme]`;function P(e){return`[data-${E}-media="${e}"]`}function re(e,t){return`.${ee}-${e}${t}`}function ie(e,t){let n=[],r=0,i=0;for(let t=0;t<e.length;t++){let a=e[t];a===`(`?r++:a===`)`?r=Math.max(0,r-1):a===`,`&&r===0&&(n.push(e.slice(i,t).trim()),i=t+1)}return n.push(e.slice(i).trim()),n.map(e=>`${e}${t}`).join(`, `)}function ae(e){return e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}var oe=new Set([`padding`,`paddingBlock`,`paddingInline`,`paddingBlockStart`,`paddingBlockEnd`,`paddingInlineStart`,`paddingInlineEnd`]);function se(e){let t={};for(let[n,r]of e)switch(n){case`padding`:{let e=r.trim().split(/\s+/);e.length===1?(t.blockStart=e[0],t.blockEnd=e[0],t.inline=e[0]):e.length===2?(t.blockStart=e[0],t.blockEnd=e[0],t.inline=e[1]):e.length>=3&&(t.blockStart=e[0],t.inline=e[1],t.blockEnd=e[2]);break}case`paddingBlock`:{let e=r.trim().split(/\s+/);t.blockStart=e[0],t.blockEnd=e[1]??e[0];break}case`paddingInline`:{let e=r.trim().split(/\s+/);e.length===1?t.inline=e[0]:(t.inlineStart=e[0],t.inlineEnd=e[1]);break}case`paddingBlockStart`:t.blockStart=r;break;case`paddingBlockEnd`:t.blockEnd=r;break;case`paddingInlineStart`:t.inlineStart=r;break;case`paddingInlineEnd`:t.inlineEnd=r;break}return t}function F(e,t){let n=k(`${e}-padding`),r=[],i=t.inlineStart??t.inline,a=t.inlineEnd??t.inline;return i!=null&&a!=null&&i===a&&t.blockStart!=null&&t.blockEnd!=null&&i===t.blockStart&&t.blockStart===t.blockEnd?(r.push([n,i??``]),r):(t.inlineStart!=null||t.inlineEnd!=null?(i!=null&&r.push([`${n}-inline-start`,i]),a!=null&&r.push([`${n}-inline-end`,a])):t.inline!=null&&r.push([`${n}-inline`,t.inline]),t.blockStart!=null&&r.push([`${n}-block-start`,t.blockStart]),t.blockEnd!=null&&r.push([`${n}-block-end`,t.blockEnd]),r)}function ce(e){let t=[],n=e.tokens,r=e=>n[e]||`var(${e})`,i=Object.entries(n);if(i.length>0){let e=i.map(([e,t])=>`    ${e}: ${t};`).join(`
`);t.push(`  :scope {\n${e}\n  }`)}return e.components&&le(e.components,t),ue(r,t),de(e.components||{},t),t}function le(e,t){for(let[n,r]of Object.entries(e))for(let[e,i]of Object.entries(r)){let r=Object.entries(i);if(r.length===0)continue;let a=re(n,w(e)),o=[],s=[];for(let[e,t]of r)e.startsWith(`:`)&&typeof t==`object`?s.push([e,t]):o.push([e,t]);let c=o,l=[],u=!1;for(let[e,t]of o){let r=M(n,e),i=oe.has(e)&&e!==`padding`?M(n,`padding`):[];for(let n of[...r,...i])if(n.expand===`container`&&oe.has(e)&&(u=!0),n.vars)for(let e of n.vars)l.push([e,t])}if(u){let e=o.filter(([e])=>oe.has(e)),t=o.filter(([e])=>!oe.has(e)),r=F(n,se(e));c=[...t,...r]}if(l.length>0&&(c=[...c,...l]),c.length>0){let e=c.map(([e,t])=>`    ${ae(e)}: ${t};`).join(`
`);t.push(`  ${a} {\n${e}\n  }`)}for(let[e,n]of s){let r=Object.entries(n);if(r.length>0){let n=r.map(([e,t])=>`    ${ae(e)}: ${t};`).join(`
`);t.push(`  ${ie(a,e)} {\n${n}\n  }`)}}}}function ue(e,t){t.push(`  :where(h1, h2, h3, h4, h5, h6) {
    font-family: var(--font-family-heading);
    color: var(--color-text-primary);
  }`);for(let n=1;n<=6;n++)t.push(`  :where(h${n}) {
    font-size: ${e(`--text-heading-${n}-size`)};
    font-weight: ${e(`--text-heading-${n}-weight`)};
    line-height: ${e(`--text-heading-${n}-leading`)};
  }`);t.push(`  :where(p) {
    font-family: var(--font-family-body);
    font-size: ${e(`--text-body-size`)};
    font-weight: ${e(`--text-body-weight`)};
    line-height: ${e(`--text-body-leading`)};
    color: var(--color-text-primary);
  }`),t.push(`  :where(small) {
    font-size: ${e(`--text-supporting-size`)};
    font-weight: ${e(`--text-supporting-weight`)};
    line-height: ${e(`--text-supporting-leading`)};
    color: var(--color-text-secondary);
  }`),t.push(`  :where(code, pre) {
    font-family: var(--font-family-code);
    font-size: ${e(`--text-code-size`)};
    line-height: ${e(`--text-code-leading`)};
  }`),t.push(`  :where(hr) {
    border: none;
    border-top: 1px solid var(--color-border);
  }`)}function de(e,t){let n={primary:`var(--color-text-primary)`,secondary:`var(--color-text-secondary)`,disabled:`var(--color-text-disabled)`,placeholder:`var(--color-text-secondary)`,accent:`var(--color-text-accent)`},r=`text`in e,i=`heading`in e,a=`link`in e;if(r||i||a)for(let[e,o]of Object.entries(n))r&&t.push(`  ${re(`text`,`.${e}`)} { color: ${o}; }`),i&&t.push(`  ${re(`heading`,`.${e}`)} { color: ${o}; }`),a&&t.push(`  ${re(`link`,`.${e}`)} { color: ${o}; }`)}function fe(e){let t=ce(e),n=[],r=[];for(let e of t)e.trimStart().startsWith(`:where(`)?n.push(e):r.push(e);return{component:r,prose:n}}function pe(e){let t=[],n=ne(e.name);for(let n of[`dark`,`light`]){let r=n===`dark`?e.__onDark:e.__onLight;if(!r)continue;let i=Object.entries(r.tokens);if(i.length>0){let e=i.map(([e,t])=>`    ${e}: ${t};`).join(`
`);t.push(`  ${P(n)} {\n${e}\n  }`)}if(r.components)for(let[e,i]of Object.entries(r.components))for(let[r,a]of Object.entries(i)){let i=Object.entries(a);if(i.length===0)continue;let o=w(r),s=`:is(${P(n)}) :is(${re(e,o)})`,c=[],l=[];for(let[e,t]of i)e.startsWith(`:`)&&typeof t==`object`?l.push([e,t]):c.push([e,t]);if(c.length>0){let e=c.map(([e,t])=>`    ${ae(e)}: ${t};`).join(`
`);t.push(`  ${s} {\n${e}\n  }`)}for(let[e,n]of l){let r=Object.entries(n);if(r.length>0){let n=r.map(([e,t])=>`    ${ae(e)}: ${t};`).join(`
`);t.push(`  ${ie(s,e)} {\n${n}\n  }`)}}}}return t.length===0?``:`@scope (${n}) to (${N}) {\n${t.join(`

`)}\n}`}function me(e){let{component:t,prose:n}=fe(e),r=ne(e.name),i=N,a=``;n.length>0&&(a=`@scope (${r}) to (${i}) {\n${n.join(`

`)}\n}`);let o=``;t.length>0&&(o=`@scope (${r}) to (${i}) {\n${t.join(`

`)}\n}`);let s=pe(e);return s&&(o=o?`${o}\n\n${s}`:s),{prose:a,component:o}}var he=(0,_.createContext)(null);he.displayName=`ThemeContext`;var ge={};function _e(e){ge={...ge,...e}}var ve=typeof window<`u`?_.useLayoutEffect:_.useEffect,I=A(),ye={base:{k1xSpc:`xjp7ctv`,kMwMTN:`x1tgivj0`,kMv6JI:`x9ynric`,$$css:!0},light:{kQNsl9:`x19aimcq`,$$css:!0},dark:{kQNsl9:`xntwwlm`,$$css:!0},system:{kQNsl9:`x108lcm5`,$$css:!0}},be=_.createContext(!1);be.displayName=`ThemeNestingContext`;var xe=new Set,Se=new Set;function Ce(e){let t=(0,_.useId)();(0,_.useInsertionEffect)(()=>{if(e.__built)return;let n=`astryx-theme-${e.name}`;if(xe.has(n))return;Se.has(e.name)||(Se.add(e.name),console.warn(`[Astryx] Theme "${e.name}" is using runtime style injection. For better performance, use the pre-built theme:\n\n  import {${e.name}Theme} from '@astryxdesign/theme-${e.name}/built';\n  import '@astryxdesign/theme-${e.name}/theme.css';\n\nFor custom themes, run \`npx @astryxdesign/cli theme build <file>\` to generate the built artifacts.`));let{prose:r,component:i}=me(e);if(!(!r&&!i)){if(r){let n=document.createElement(`style`);n.setAttribute(O(`theme-prose`),e.name),n.setAttribute(O(`id`),t),n.textContent=`@layer reset {\n${r}\n}`,document.head.appendChild(n)}if(i){let n=document.createElement(`style`);n.setAttribute(O(`theme`),e.name),n.setAttribute(O(`id`),t),n.textContent=`@layer astryx-theme {\n${i}\n}`,document.head.appendChild(n)}return xe.add(n),()=>{let r=document.querySelector(`style[${O(`theme-prose`)}="${e.name}"][${O(`id`)}="${t}"]`),i=document.querySelector(`style[${O(`theme`)}="${e.name}"][${O(`id`)}="${t}"]`);r?.remove(),i?.remove(),xe.delete(n)}}},[e,t])}function we(e,t,n){ve(()=>{if(!e&&!(typeof document>`u`))return t===`light`||t===`dark`?document.documentElement.setAttribute(`data-theme`,t):document.documentElement.removeAttribute(`data-theme`),document.documentElement.setAttribute(O(`theme`),n),()=>{document.documentElement.removeAttribute(`data-theme`),document.documentElement.removeAttribute(O(`theme`))}},[e,t,n])}function Te({theme:e,mode:t=`system`,children:n}){let r=(0,_.use)(be);Ce(e),we(r,t,e.name);let i=t===`dark`?ye.dark:t===`light`?ye.light:ye.system,a=e.icons;return a!=null&&_e(a),(0,I.jsx)(he,{value:(0,_.useMemo)(()=>({theme:e,mode:t}),[e,t]),children:(0,I.jsx)(be,{value:!0,children:(0,I.jsx)(`div`,{...C(ye.base,i),"data-astryx-theme":e.name,"data-theme":t===`system`?void 0:t,children:n})})})}Te.displayName=`Theme`;var Ee={name:`calibration-manual`,__built:!0,tokens:{"--color-accent":`light-dark(#ed493b, #ff6a5c)`,"--color-accent-muted":`light-dark(color-mix(in srgb, var(--color-accent) 20%, transparent), color-mix(in srgb, var(--color-accent) 25%, transparent))`,"--color-on-accent":`light-dark(#FFFFFF, #7E0000)`,"--color-neutral":`light-dark(#2219181A, #EDE0DD33)`,"--color-background-surface":`light-dark(#FFFBFA, #221918)`,"--color-background-body":`light-dark(#FBEEEB, #190E0B)`,"--color-overlay":`light-dark(#22191866, #22191899)`,"--color-overlay-hover":`light-dark(#2219180D, #FFFFFF0D)`,"--color-overlay-pressed":`light-dark(#2219181A, #FFFFFF1A)`,"--color-background-muted":`light-dark(#2219180D, #22191880)`,"--color-text-primary":`light-dark(#221918, #EDE0DD)`,"--color-text-secondary":`light-dark(#4d545c, #a3abb4)`,"--color-text-disabled":`light-dark(#A08C89, #6C5A57)`,"--color-text-accent":`var(--color-accent)`,"--color-icon-accent":`var(--color-accent)`,"--color-icon-primary":`light-dark(#221918, #EDE0DD)`,"--color-icon-secondary":`light-dark(#534340, #BBA7A3)`,"--color-icon-disabled":`light-dark(#A08C89, #6C5A57)`,"--color-background-card":`light-dark(#FFFBFA, #221918)`,"--color-background-popover":`light-dark(#FFFBFA, #382E2C)`,"--color-background-inverted":`light-dark(#221918, #FFFBFA)`,"--color-border":`light-dark(#d3d6d8, #2c3238)`,"--color-border-emphasized":`light-dark(#BBA7A3, #534340)`,"--color-skeleton":`light-dark(#BBA7A3, #534340)`,"--color-track":`light-dark(#BBA7A3, #534340)`,"--color-shadow":`light-dark(#0000001A, #0000004D)`,"--color-tint-hover":`light-dark(black, white)`,"--font-size-4xs":`0.375rem`,"--font-size-3xs":`0.4375rem`,"--font-size-2xs":`0.5625rem`,"--font-size-xs":`0.625rem`,"--font-size-sm":`0.75rem`,"--font-size-base":`0.875rem`,"--font-size-lg":`1.0625rem`,"--font-size-xl":`1.1875rem`,"--font-size-2xl":`1.4375rem`,"--font-size-3xl":`1.6875rem`,"--font-size-4xl":`2rem`,"--font-size-5xl":`2.375rem`,"--text-heading-1-size":`var(--font-size-2xl)`,"--text-heading-1-weight":`var(--font-weight-semibold)`,"--text-heading-1-leading":`1.3913`,"--text-heading-2-size":`var(--font-size-xl)`,"--text-heading-2-weight":`var(--font-weight-semibold)`,"--text-heading-2-leading":`1.4737`,"--text-heading-3-size":`var(--font-size-lg)`,"--text-heading-3-weight":`var(--font-weight-semibold)`,"--text-heading-3-leading":`1.4118`,"--text-heading-4-size":`var(--font-size-base)`,"--text-heading-4-weight":`var(--font-weight-semibold)`,"--text-heading-4-leading":`1.4286`,"--text-heading-5-size":`var(--font-size-sm)`,"--text-heading-5-weight":`var(--font-weight-semibold)`,"--text-heading-5-leading":`1.6667`,"--text-heading-6-size":`var(--font-size-xs)`,"--text-heading-6-weight":`var(--font-weight-semibold)`,"--text-heading-6-leading":`1.6`,"--text-body-size":`var(--font-size-base)`,"--text-body-weight":`var(--font-weight-normal)`,"--text-body-leading":`1.4286`,"--text-large-size":`var(--font-size-lg)`,"--text-large-weight":`var(--font-weight-semibold)`,"--text-large-leading":`1.4118`,"--text-label-size":`var(--font-size-base)`,"--text-label-weight":`var(--font-weight-medium)`,"--text-label-leading":`1.4286`,"--text-code-size":`var(--font-size-base)`,"--text-code-weight":`var(--font-weight-normal)`,"--text-code-leading":`1.4286`,"--text-supporting-size":`var(--font-size-sm)`,"--text-supporting-weight":`var(--font-weight-normal)`,"--text-supporting-leading":`1.6667`,"--text-display-1-size":`var(--font-size-5xl)`,"--text-display-1-weight":`var(--font-weight-normal)`,"--text-display-1-leading":`1.2632`,"--text-display-2-size":`var(--font-size-4xl)`,"--text-display-2-weight":`var(--font-weight-normal)`,"--text-display-2-leading":`1.25`,"--text-display-3-size":`var(--font-size-3xl)`,"--text-display-3-weight":`var(--font-weight-normal)`,"--text-display-3-leading":`1.3333`,"--radius-none":`0px`,"--radius-inner":`4px`,"--radius-element":`8px`,"--radius-container":`12px`,"--radius-page":`28px`,"--radius-chat":`28px`,"--radius-full":`9999px`,"--duration-fast-min":`90ms`,"--duration-fast":`110ms`,"--duration-fast-max":`140ms`,"--duration-medium-min":`160ms`,"--duration-medium":`200ms`,"--duration-medium-max":`250ms`,"--font-family-body":`"Avenir Next", "Avenir Next", "Avenir", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`,"--font-family-heading":`"Avenir Next", "Avenir Next", "Avenir", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`,"--color-background":`light-dark(#eceded, #0e1013)`,"--color-background-secondary":`light-dark(#e3e5e6, #15181c)`,"--color-background-elevated":`light-dark(#ffffff, #1a1e23)`,"--color-background-raised":`light-dark(#ffffff, #20252b)`,"--color-text":`light-dark(#14161a, #e8eaec)`,"--color-text-tertiary":`light-dark(#767d85, #767f89)`,"--color-border-strong":`light-dark(#b4b9bd, #3a424a)`,"--cm-header":`light-dark(#1c1f24, #15181c)`,"--cm-header-text":`light-dark(#f2f3f4, #e8eaec)`,"--cm-header-dim":`light-dark(#9198a0, #828a93)`,"--cm-rule":`light-dark(#d3d6d8, #2c3238)`,"--cm-rule-strong":`light-dark(#b4b9bd, #3a424a)`,"--cm-panel":`light-dark(#ffffff, #1a1e23)`,"--cm-panel-sunken":`light-dark(#f6f7f7, #141519)`,"--cm-grid":`light-dark(rgba(20, 22, 26, 0.055), rgba(190, 205, 220, 0.05))`,"--cm-coral":`light-dark(#ed493b, #ff6a5c)`,"--cm-yellow":`light-dark(#c98a06, #f0b429)`,"--cm-cyan":`light-dark(#0a7ea4, #3ec9ee)`,"--cm-green":`light-dark(#2b7a4b, #4fc785)`,"--cm-violet":`light-dark(#6547c7, #a98cff)`}},De=Math.PI/180;function Oe(e,t){return new DOMMatrix([1,0,0,1,e,t])}function ke(e,t){return new DOMMatrix([e,0,0,t,0,0])}function Ae(e){let t=e*De,n=Math.cos(t),r=Math.sin(t);return new DOMMatrix([n,r,-r,n,0,0])}function je(e){return new DOMMatrix([1,0,e,1,0,0])}function Me(e){if(e instanceof SVGElement){let t=e.transform&&e.transform.baseVal,n=t?t.consolidate():null;if(n)return DOMMatrix.fromMatrix(n.matrix)}if(e.nodeType===1){let t=window.getComputedStyle(e);return Ie(e,t,new DOMMatrix(t.transform))}return new DOMMatrix}var Ne={deg:1,grad:.9,rad:180/Math.PI,turn:360};function Pe(e){let t=/^([-+]?[\d.eE+-]+)(deg|grad|rad|turn)?$/.exec(e.trim());return t?parseFloat(t[1])*(Ne[t[2]]||1):0}function Fe(e,t){let n=e.trim();return n.endsWith(`%`)?parseFloat(n)/100*t:parseFloat(n)||0}function Ie(e,t,n){let r=t.translate,i=t.rotate,a=t.scale,o=r&&r!==`none`,s=i&&i!==`none`,c=a&&a!==`none`;if(!o&&!s&&!c)return n;let l=new DOMMatrix;if(o){let t=r.split(/\s+/);t.length<3&&(l=l.multiply(new DOMMatrix([1,0,0,1,Fe(t[0],e.offsetWidth||0),t.length>1?Fe(t[1],e.offsetHeight||0):0])))}if(s){let e=i.split(/\s+/);if(e.length===1||e.length===2&&e[0]===`z`||e.length===4&&e[0]===`0`&&e[1]===`0`){let t=Pe(e[e.length-1])*De,n=Math.cos(t),r=Math.sin(t);l=l.multiply(new DOMMatrix([n,r,-r,n,0,0]))}}if(c){let e=a.split(/\s+/);if(e.length<3){let t=parseFloat(e[0]),n=e.length>1?parseFloat(e[1]):t;l=l.multiply(new DOMMatrix([t,0,0,n,0,0]))}}return l.multiply(n)}function Le(e){return Math.atan2(e.b,e.a)*180/Math.PI}function Re(e){let{a:t,b:n,c:r,d:i,e:a,f:o}=e,s=Math.hypot(t,n),c=t*i-n*r;return s===0?{translateX:a,translateY:o,rotation:0,scaleX:1,scaleY:1,skewX:0}:c===0?{translateX:a,translateY:o,rotation:Math.atan2(n,t)*180/Math.PI,scaleX:s,scaleY:1,skewX:0}:{translateX:a,translateY:o,rotation:Math.atan2(n,t)*180/Math.PI,scaleX:s,scaleY:c/s,skewX:(t*r+n*i)/(s*s)}}function L(e){return e?(e[0]=1,e[1]=0,e[2]=0,e[3]=1,e[4]=0,e[5]=0,e):[1,0,0,1,0,0]}function ze(e,t,n){let r=n||[,,,,,,];return r[0]=1,r[1]=0,r[2]=0,r[3]=1,r[4]=e,r[5]=t,r}function Be(e,t,n){let r=n||[,,,,,,];return r[0]=e,r[1]=0,r[2]=0,r[3]=t,r[4]=0,r[5]=0,r}function Ve(e,t){let n=Math.PI/180*e,r=Math.cos(n),i=Math.sin(n),a=t||[,,,,,,];return a[0]=r,a[1]=i,a[2]=-i,a[3]=r,a[4]=0,a[5]=0,a}function He(e,t){let n=t||[,,,,,,];return n[0]=1,n[1]=0,n[2]=e,n[3]=1,n[4]=0,n[5]=0,n}function Ue(e,t,n){let r=e[0]*t[0]+e[2]*t[1],i=e[1]*t[0]+e[3]*t[1],a=e[0]*t[2]+e[2]*t[3],o=e[1]*t[2]+e[3]*t[3],s=e[0]*t[4]+e[2]*t[5]+e[4],c=e[1]*t[4]+e[3]*t[5]+e[5],l=n||[,,,,,,];return l[0]=r,l[1]=i,l[2]=a,l[3]=o,l[4]=s,l[5]=c,l}function We(e,t){return Ue(t,e,e)}function Ge(e,t,n,r){let i=t[0],a=t[1],o=t[2],s=t[3],c=t[4]+n-(i*n+o*r),l=t[5]+r-(a*n+s*r),u=i*e[0]+o*e[1],d=a*e[0]+s*e[1],f=i*e[2]+o*e[3],p=a*e[2]+s*e[3],m=i*e[4]+o*e[5]+c,h=a*e[4]+s*e[5]+l;return e[0]=u,e[1]=d,e[2]=f,e[3]=p,e[4]=m,e[5]=h,e}function Ke(e,t,n,r){let i=t[0]*t[3]-t[1]*t[2];if(!Je(t))throw Error(`affine matrix is not invertible`);let a=t[3]/i,o=-t[1]/i,s=-t[2]/i,c=t[0]/i,l=-(a*t[4]+s*t[5]),u=-(o*t[4]+c*t[5]),d=l+n-(a*n+s*r),f=u+r-(o*n+c*r),p=a*e[0]+s*e[1],m=o*e[0]+c*e[1],h=a*e[2]+s*e[3],g=o*e[2]+c*e[3],_=a*e[4]+s*e[5]+d,v=o*e[4]+c*e[5]+f;return e[0]=p,e[1]=m,e[2]=h,e[3]=g,e[4]=_,e[5]=v,e}var qe=1e-9;function Je(e){let t=e[0],n=e[1],r=e[2],i=e[3];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r)||!Number.isFinite(i)||!Number.isFinite(e[4])||!Number.isFinite(e[5]))return!1;let a=Math.max(Math.hypot(t,n),Math.hypot(r,i));return a!==0&&Math.abs(t*i-n*r)>qe*a*a}function Ye(e,t){let n=t||[,,,,,,];if(!Je(e))return L(n);let r=e[0]*e[3]-e[1]*e[2],i=e[3]/r,a=-e[1]/r,o=-e[2]/r,s=e[0]/r;return n[0]=i,n[1]=a,n[2]=o,n[3]=s,n[4]=-(i*e[4]+o*e[5]),n[5]=-(a*e[4]+s*e[5]),n}function Xe(e,t){let n=t||[,,,,,,];return n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n}function Ze(e){return new DOMMatrix([e[0],e[1],e[2],e[3],e[4],e[5]])}function Qe(e){return e[0]===1&&e[1]===0&&e[2]===0&&e[3]===1&&e[4]===0&&e[5]===0?`none`:`matrix(${e[0]}, ${e[1]}, ${e[2]}, ${e[3]}, ${e[4]}, ${e[5]})`}var $e=class{constructor(){this.affine=L(),this._centerPoint=new DOMPoint(0,0)}get matrix(){return Ze(this.affine)}get centerPoint(){return this._centerPoint}apply(e){Ge(e,this.affine,this._centerPoint.x,this._centerPoint.y)}unapply(e){Ke(e,this.affine,this._centerPoint.x,this._centerPoint.y)}inverseMatrix(){if(!Je(this.affine))throw Error(`${this.constructor.name} matrix is not invertible`);return Ze(this.affine).inverse()}get inverse(){throw Error(`inverse not implemented for ${this.constructor.name}`)}copyCenterPointTo(e){return e.centerPoint.x=this._centerPoint.x,e.centerPoint.y=this._centerPoint.y,e}reset(){this._centerPoint.x=0,this._centerPoint.y=0}static from(){throw Error(`from not implemented for transform`)}},et=class e extends $e{constructor(e=0,t=0){super(),this.set(e,t)}set(e,t){this.x=e,this.y=t,this.affine=ze(e,t,this.affine)}get inverse(){return this.copyCenterPointTo(e.from(this.inverseMatrix()))}update(e){if(!(e instanceof DOMMatrixReadOnly))throw Error(`matrix needs to be of type DOMMatrix`);this.set(e.e,e.f)}reset(){this.set(0,0),super.reset()}static from(t){let n=new e;return n.update(t),n}toString(){return`${this.constructor.name} [x=${this.x},y=${this.y}]`}},tt=class e extends $e{constructor(e=0){super(),this.set(e)}set(e){this.angle=e,this.affine=Ve(e,this.affine)}get inverse(){return this.copyCenterPointTo(e.from(this.inverseMatrix()))}update(e){if(!(e instanceof DOMMatrixReadOnly))throw Error(`matrix needs to be of type DOMMatrix`);this.set(Le(e))}reset(){this.set(0),super.reset()}static from(t){let n=new e;return n.update(t),n}toString(){return`${this.constructor.name} [angle=${this.angle}]`}},nt=1e-30,rt=1e30;function it(e){if(!Number.isFinite(e))return e<0?-1e30:rt;let t=Math.min(Math.max(Math.abs(e),nt),rt);return e<0?-t:t}var at=class e extends $e{constructor(e=1,t=1){super(),this.set(e,t)}set(e,t){this.x=it(e),this.y=it(t),this.affine=Be(this.x,this.y,this.affine)}get inverse(){return this.copyCenterPointTo(e.from(this.inverseMatrix()))}update(e){if(!(e instanceof DOMMatrixReadOnly))throw Error(`matrix needs to be of type DOMMatrix`);let{scaleX:t,scaleY:n}=Re(e);this.set(t,n)}reset(){this.set(1,1),super.reset()}static from(t){let n=new e;return n.update(t),n}toString(){return`${this.constructor.name} [x=${this.x},y=${this.y}]`}},ot=class e extends $e{constructor(e=0){super(),this.set(e)}set(e){this.x=e,this.affine=He(e,this.affine)}get inverse(){return this.copyCenterPointTo(e.from(this.inverseMatrix()))}update(e){if(!(e instanceof DOMMatrixReadOnly))throw Error(`matrix needs to be of type DOMMatrix`);this.set(Re(e).skewX)}reset(){this.set(0),super.reset()}static from(t){let n=new e;return n.update(t),n}toString(){return`${this.constructor.name} [x=${this.x}]`}},st=class e extends $e{constructor(){super(),this.transforms=[]}add(e,t=!1){if(!(e instanceof $e))throw Error(`transform needs to be of type ${$e.name}`);this.transforms.push({inverse:t,transform:e})}remove(e){if(!(e instanceof $e))throw Error(`transform needs to be of type ${$e.name}`);let t=this.transforms.findIndex(t=>t.transform===e);if(t===-1)throw Error(`transform is not part of this transform group`);this.transforms.splice(t,1)}apply(t,n=null){this.transforms.forEach(({transform:r,inverse:i})=>{n&&!(r instanceof n)&&!(r instanceof e)||(i?r.unapply(t,n):r.apply(t,n))})}unapply(t,n=null){for(let r=this.transforms.length-1;r>=0;r--){let{transform:i,inverse:a}=this.transforms[r];n&&!(i instanceof n)&&!(i instanceof e)||(a?i.apply(t,n):i.unapply(t,n))}}reset(){this.transforms.forEach(({transform:e})=>{e.reset()})}toString(){return`${this.constructor.name} [transforms=[${this.transforms.map(({transform:e,inverse:t})=>t?`inverse(${e.toString()})`:e.toString()).join(`, `)}]]`}},ct=[,,,,,,],lt=[,,,,,,],ut=new WeakMap;function dt(e){let t=ut.get(e);return t||(t=window.getComputedStyle(e),ut.set(e,t)),t}function ft(e,t,n,r){let i=t.length*2,a=e.versions.length===i;for(let i=0;i<t.length;i++){let o=t[i].transformer,s=o._committedVersion,c=r&&o===n?-1:o._renderVersion;a&&(e.versions[i*2]!==s||e.versions[i*2+1]!==c)&&(a=!1),e.versions[i*2]=s,e.versions[i*2+1]=c}return e.versions.length=i,a}var pt=class{static get version(){return`2.0.0`}constructor(e,t,n=!1,r=null){if(!e.parentElement)throw Error(`Element has no parent element. Is the element in the DOM?`);if(t&&typeof t!=`function`)throw Error(`callback needs to be a function`);this.element=e,this.element.transformer=this,this.callback=t,this.updateInProgress=!1,this._committedVersion=0,this._renderVersion=0;let i=r||this.getTransformMatrix();this._previousStyle={position:e.style.position,transformOrigin:e.style.transformOrigin},this.element.style.position=`absolute`,this.element.style.setProperty(`transform-origin`,`0 0 0`,`important`),this._skewTransform=ot.from(i),this._scaleTransform=at.from(i),this._rotateTransform=tt.from(i),this._translateTransform=et.from(i);let a=new st;if(a.add(this._skewTransform),a.add(this._scaleTransform),a.add(this._rotateTransform),a.add(this._translateTransform),this._transforms=a,this._layoutAffine=L(),n){let t=this.element.querySelector(`:scope > .transform-origin-point`);t||(t=document.createElement(`transient`),t.setAttribute(`class`,`transform-origin-point`),e.insertBefore(t,e.firstElementChild),this._debugElement=t)}}getTransformMatrix(){return Me(this.element)}refreshTransforms(e=this.getTransformMatrix()){this._committedVersion++,this._translateTransform.centerPoint.x=0,this._translateTransform.centerPoint.y=0,this._rotateTransform.centerPoint.x=0,this._rotateTransform.centerPoint.y=0,this._scaleTransform.centerPoint.x=0,this._scaleTransform.centerPoint.y=0,this._skewTransform.centerPoint.x=0,this._skewTransform.centerPoint.y=0,this._translateTransform.update(e),this._rotateTransform.update(e),this._scaleTransform.update(e),this._skewTransform.update(e)}refreshLayoutChainIfSvg(){this.element instanceof SVGElement&&this.refreshLayoutChain()}refreshLayoutChain(){if(this._scene){this._scene.layoutValid||this._scene.refreshLayout();return}let{transformers:e}=this.walkHierarchy();for(let t=0;t<e.length;t++)e[t].transformer.refreshLayout()}refreshLayout(){let e=this.getParentTransformer();if(this.element instanceof SVGElement){this.refreshSvgLayout(e);return}let t=e?e.element:null,n=0,r=0,i=this.element,a=!1;for(;i&&i!==t;){let e=dt(i),t=e.position;t===`fixed`&&(a=!0);let o=t===`absolute`||t===`fixed`?parseFloat(e.left):NaN,s=t===`absolute`||t===`fixed`?parseFloat(e.top):NaN;if(Number.isFinite(o)&&Number.isFinite(s)?(n+=o+(parseFloat(e.marginLeft)||0),r+=s+(parseFloat(e.marginTop)||0)):(n+=i.offsetLeft,r+=i.offsetTop),i=i.offsetParent,i){let e=dt(i);n+=parseFloat(e.borderLeftWidth)||0,r+=parseFloat(e.borderTopWidth)||0}}if(!a)for(let e=this.element.parentElement;e&&(n-=e.scrollLeft,r-=e.scrollTop,e!==t);e=e.parentElement);this.commitLayout(ze(n,r,lt))}commitLayout(e){let t=this._layoutAffine;for(let n=0;n<6;n++)if(t[n]!==e[n]){Xe(e,t),this._committedVersion++;return}}refreshSvgLayout(e){let t=typeof this.element.getScreenCTM==`function`?this.element.getScreenCTM():null;if(!t)return;let n=L();if(this.applyLocalTransforms(n),!Je(n))return;let r=e?e.getGlobalAffine():L();if(!Je(r))return;let i=[t.a,t.b,t.c,t.d,t.e,t.f];this.commitLayout(Ue(Ue(Ye(r),i),Ye(n),lt))}getParentTransformer(){if(this._scene)return this._sceneParent;let e=this.element.parentElement;for(;e;){if(e.transformer)return e.transformer;e=e.parentElement}return null}getGlobalAffine(){let e=L();return this.toGlobalSpace(e),e}reapplyTransforms(e=!0){let t=L(this._affineScratch||=[,,,,,,]);return this.element.renderTransform&&this.element.renderTransform.apply(t),this._transforms.apply(t),this._renderVersion++,this.elementAffine=t,this.elementMatrix=Ze(t),e?this.updateElement():Promise.resolve(this.elementMatrix)}complete(){this.element.renderTransform&&(this.refreshTransforms(this.elementMatrix||this.getTransformMatrix()),this.element.renderTransform.reset())}updateElement(){return this.updateInProgress?this._pendingUpdate:(this.updateInProgress=!0,this._pendingUpdate=new Promise(e=>{this._pendingFrame=window.requestAnimationFrame(()=>{if(this._pendingFrame=null,this._destroyed){e(null);return}try{let e=()=>{this.setCssTransform(Qe(this.elementAffine))};typeof this.callback==`function`?this.callback.call(this,this.elementMatrix)&&e():e()}finally{this.updateInProgress=!1,this._pendingUpdate=null,e(this.elementMatrix)}})}),this._pendingUpdate)}setCssTransform(e){this.element instanceof SVGElement?e===`none`?this.element.removeAttribute(`transform`):this.element.setAttribute(`transform`,e):this.element.nodeType===1&&(this.element.style.transform=e)}getTransformHierarchy(){return this.walkHierarchy().transformers}walkHierarchy(){let e=[],t=null;if(this._scene){for(let t=this;t;t=t._sceneParent)e.push({transformer:t,renderTransform:t.element.renderTransform});return e.reverse(),{transformers:e,ancestor:window.document.body}}let n=this.element;do n.transformer?e.push({transformer:n.transformer,renderTransform:n.renderTransform}):t===null&&(t=n);while((n=n.parentElement)!==null);return e.reverse(),{transformers:e,ancestor:t||window.document.body}}getAncestorElementWithoutTransformer(){return this.walkHierarchy().ancestor}applyLocalTransforms(e,t=null){this.element.renderTransform&&this.element.renderTransform.apply(e,t),this._transforms.apply(e,t)}toLocalSpace(e,t=null,n=null){(n||this.getTransformHierarchy()).forEach(({transformer:n,renderTransform:r})=>{n&&!t&&We(e,Ye(n._layoutAffine,ct)),n&&n._transforms.unapply(e,t),r&&r.unapply(e,t)})}toGlobalSpace(e,t=null,n=null){(n||this.getTransformHierarchy()).slice().reverse().forEach(({transformer:n,renderTransform:r})=>{r&&r.apply(e,t),n&&n._transforms.apply(e,t),n&&!t&&We(e,n._layoutAffine)})}fromGlobalToLocal(e){if(!(e instanceof DOMPointReadOnly))throw Error(`point needs to be of instance DOMPoint`);let t=this.composedGlobalInverse();return new DOMPoint(t[0]*e.x+t[2]*e.y+t[4],t[1]*e.x+t[3]*e.y+t[5])}composedGlobalAffine(){this.refreshLayoutChain();let e=this.walkHierarchy().transformers,t=this._globalStore||={versions:[],affine:null,inverse:null},n=ft(t,e,this,!1);return(!t.affine||!n)&&(t.affine=L(t.affine||[,,,,,,]),this.toGlobalSpace(t.affine,null,e),t.inverse=null),t.affine}composedGlobalInverse(){let e=this.composedGlobalAffine(),t=this._globalStore;return t.inverse||=Ye(e,[,,,,,,]),t.inverse}fromLocalToGlobal(e){if(!(e instanceof DOMPointReadOnly))throw Error(`point needs to be of instance DOMPoint`);let t=this.composedGlobalAffine();return new DOMPoint(t[0]*e.x+t[2]*e.y+t[4],t[1]*e.x+t[3]*e.y+t[5])}fromGlobalToLocalDelta(e){if(!(e instanceof DOMPointReadOnly))throw Error(`delta point needs to be of instance DOMPoint`);this.refreshLayoutChainIfSvg();let t=this.walkHierarchy().transformers,n=this._deltaStore||={versions:[],affine:null},r=ft(n,t,this,!0),i=n.affine;(!i||!r)&&(i=n.affine=L(i||[,,,,,,]),t.forEach(({transformer:e,renderTransform:t})=>{e&&(We(i,Ye(e._layoutAffine,ct)),e._transforms.unapply(i)),t&&e!==this&&t.unapply(i)}));let a=i[4],o=i[5],s=i[0]*e.x+i[2]*e.y+i[4],c=i[1]*e.x+i[3]*e.y+i[5];return new DOMPoint(s-a,c-o)}get localRotation(){let e=L();return this.applyLocalTransforms(e,tt),Le({a:e[0],b:e[1]})}get globalRotation(){let e=L();return this.toGlobalSpace(e,tt),Le({a:e[0],b:e[1]})}get localScale(){let e=L();return this.applyLocalTransforms(e,at),new DOMPoint(e[0],e[3])}get globalScale(){let e=L();return this.toGlobalSpace(e,at),new DOMPoint(e[0],e[3])}destroy(){let e=this.element;this._destroyed=!0,this._scene&&this._scene.remove(this),this._pendingFrame!==null&&this._pendingFrame!==void 0&&(window.cancelAnimationFrame(this._pendingFrame),this._pendingFrame=null),e&&(this._debugElement&&this._debugElement.parentElement===e&&e.removeChild(this._debugElement),this._previousStyle&&(e.style.position=this._previousStyle.position,e.style.removeProperty(`transform-origin`),this._previousStyle.transformOrigin&&(e.style.transformOrigin=this._previousStyle.transformOrigin)),delete e.transformer,delete e.transformerBinding,delete e.renderTransform,delete e.scaleTransform,delete e.rotateTransform,delete e.translateTransform),delete this._debugElement,delete this._previousStyle,delete this._skewTransform,delete this._scaleTransform,delete this._rotateTransform,delete this._translateTransform,delete this._transforms,delete this._deltaStore,delete this._globalStore,delete this._pendingUpdate,delete this.callback,delete this.element}},mt=[{id:`examples`,label:`Examples`,accent:`var(--cm-coral)`},{id:`react`,label:`React`,accent:`var(--cm-cyan)`},{id:`semantic`,label:`Semantic zoom`,accent:`var(--cm-violet)`}],ht=[{route:`examples/lab`,file:`Lab`,group:`examples`,index:`01`,title:`Transform Lab`,accent:`var(--cm-coral)`,blurb:`Inspect nested HTML and SVG hierarchies, coordinate spaces, pivots, matrices and drift — and benchmark observed against managed scenes.`},{route:`examples/gestures`,file:`Gestures`,group:`examples`,index:`02`,title:`Native Gestures`,accent:`var(--cm-coral)`,blurb:`Mouse, touch and pen. Pan, wheel zoom, alt-wheel rotation, two-contact midpoint gestures, and draggable synthetic contacts with a configurable pivot.`},{route:`examples/controls`,file:`Controls`,group:`examples`,index:`03`,title:`Transform Controls`,accent:`var(--cm-coral)`,blurb:`Programmatic translation, rotation and scale through transform primitives and groups, with matrix telemetry and managed transitions.`},{route:`examples/custom-renderer`,file:`CustomRenderer`,group:`examples`,index:`04`,title:`Custom Renderer`,accent:`var(--cm-coral)`,blurb:`Transformer matrices sent to Canvas instead of CSS: callback rendering, write suppression, visibility culling, packed matrix buffers.`},{route:`examples/nested-constellation`,file:`Constellation`,group:`examples`,index:`05`,title:`Nested Constellation`,accent:`var(--cm-coral)`,blurb:`One Transformer camera over 50,000 Canvas particles in typed arrays — hierarchy maths, render-level scaling, frame timing, culling.`},{route:`examples/sticker-workshop`,file:`StickerWorkshop`,group:`examples`,index:`06`,title:`Sticker Workshop`,accent:`var(--cm-coral)`,blurb:`Direct manipulation with resize and rotate handles. Resize deltas convert into local coordinates, so rotated objects resize correctly.`},{route:`examples/dom-focus-atlas`,file:`DomFocusAtlas`,group:`examples`,index:`07`,title:`DOM Focus Atlas`,accent:`var(--cm-coral)`,blurb:`Transform nested DOM objects, then double-click one: a rotation-aware camera animates to frame its transformed bounds.`},{route:`examples/canvas-focus-atlas`,file:`CanvasFocusAtlas`,group:`examples`,index:`08`,title:`Canvas Focus Atlas`,accent:`var(--cm-coral)`,blurb:`The Canvas twin of the DOM atlas: nested affine geometry for rendering, hit testing, object transforms and double-click framing.`},{route:`react`,file:`ReactComponents`,group:`react`,index:`09`,title:`React Components`,accent:`var(--cm-cyan)`,blurb:`Declarative Transformable components — keyed updates, refs, callbacks, and StrictMode lifecycle handled for you.`},{route:`react/hooks`,file:`ReactHooks`,group:`react`,index:`10`,title:`React Hooks`,accent:`var(--cm-cyan)`,blurb:`Custom markup over useInteract(): live transformer state, telemetry, enablement, and cleanup.`},{route:`react/scene`,file:`ReactScene`,group:`react`,index:`11`,title:`React Scene`,accent:`var(--cm-cyan)`,blurb:`Dynamic nested React children joining one shared managed TransformScene through context.`},{route:`react/focus-atlas`,file:`ReactFocusAtlas`,group:`react`,index:`12`,title:`React Focus Atlas`,accent:`var(--cm-cyan)`,blurb:`Rotation-aware focus navigation in React, with nested objects and simulated two-contact gestures.`},{route:`examples/semantic-media-focus`,file:`SemanticMediaFocus`,group:`semantic`,index:`13`,title:`Semantic Media Focus`,accent:`var(--cm-violet)`,blurb:`Media containers zoom normally while inner content counter-scales and reflows at stable screen-pixel sizing.`},{route:`examples/semantic-signal-garden`,file:`SemanticSignalGarden`,group:`semantic`,index:`14`,title:`Semantic Signal Garden`,accent:`var(--cm-violet)`,blurb:`Objects switch between marker, summary and full instrument according to their rendered screen-space footprint.`}],gt=e=>ht.find(t=>t.route===e)||null,_t=e=>ht.filter(t=>t.group===e);function vt(e){let t=ht.indexOf(e);return{prev:t>0?ht[t-1]:null,next:t>=0&&t<ht.length-1?ht[t+1]:null}}var yt=`http://www.w3.org/2000/svg`;function bt(e,t){let n=document.createElementNS(yt,e);for(let e in t)n.setAttribute(e,t[e]);return n}function xt(e,t,{onSelect:n}={}){let r=bt(`svg`,{class:`cm-instr`}),i=bt(`line`,{class:`cm-instr-axis x`}),a=bt(`line`,{class:`cm-instr-axis y`}),o=bt(`circle`,{class:`cm-instr-origin`,r:`2.5`}),s=[0,1,2,3].map(()=>bt(`path`,{class:`cm-instr-bracket`}));r.append(i,a,o,...s);let c=document.createElement(`div`);c.className=`cm-instr-cross`,c.innerHTML=`<i></i><i></i><b></b>`;let l=c.querySelector(`b`);e.append(r,c);let u={local:null,global:null,target:null},d=null,f=null,p=!1,m=``,h=0,g=()=>{i.style.opacity=a.style.opacity=o.style.opacity=`0`};g();let _=e=>{f=e,p=!0},v=t=>{let r=t||null,i=r&&r.element;if(i){let t=e.getBoundingClientRect(),n=i.getBoundingClientRect();n.width*n.height>=t.width*t.height*.8&&(r=null)}r!==d&&(d=r,n&&n(d))},y=e=>{u.target=t(e),v(u.target),f=e,p=!0},b=()=>{u.target=null,g()},x=()=>{c.dataset.on=`false`};e.addEventListener(`pointermove`,_),e.addEventListener(`pointerdown`,y,!0),e.addEventListener(`pointerleave`,x),window.addEventListener(`pointerup`,b),window.addEventListener(`pointercancel`,b);let S=e=>{let t=u.target;if(!t||!t.element||!t.element.isConnected){g();return}try{let n=t.fromLocalToGlobal(new DOMPoint(0,0)),r=t.fromLocalToGlobal(new DOMPoint(56,0)),s=t.fromLocalToGlobal(new DOMPoint(0,56));i.setAttribute(`x1`,n.x-e.left),i.setAttribute(`y1`,n.y-e.top),i.setAttribute(`x2`,r.x-e.left),i.setAttribute(`y2`,r.y-e.top),a.setAttribute(`x1`,n.x-e.left),a.setAttribute(`y1`,n.y-e.top),a.setAttribute(`x2`,s.x-e.left),a.setAttribute(`y2`,s.y-e.top),o.setAttribute(`cx`,n.x-e.left),o.setAttribute(`cy`,n.y-e.top),i.style.opacity=a.style.opacity=o.style.opacity=`1`}catch{g()}},C=()=>s.forEach(e=>e.setAttribute(`d`,``)),w=e=>{let t=d,n=t&&t.element;if(!n||!n.isConnected){C();return}let r,i,a=0,o=0;if(n instanceof HTMLElement)r=n.offsetWidth,i=n.offsetHeight;else if(typeof n.getBBox==`function`){let e=n.getBBox();a=e.x,o=e.y,r=e.width,i=e.height}else{C();return}if(!r||!i){C();return}try{let n=[[a,o],[a+r,o],[a+r,o+i],[a,o+i]].map(([n,r])=>{let i=t.fromLocalToGlobal(new DOMPoint(n,r));return{x:i.x-e.left,y:i.y-e.top}});for(let e=0;e<4;e++){let t=n[e],r=n[(e+3)%4],i=n[(e+1)%4],a=(e,t,n)=>{let r=t.x-e.x,i=t.y-e.y,a=Math.hypot(r,i)||1;return{x:r/a*n,y:i/a*n}},o=a(t,r,Math.min(13,Math.hypot(r.x-t.x,r.y-t.y)*.3)),c=a(t,i,Math.min(13,Math.hypot(i.x-t.x,i.y-t.y)*.3)),l={x:-(o.x+c.x),y:-(o.y+c.y)},u=Math.hypot(l.x,l.y)||1,d=t.x+l.x/u*4,f=t.y+l.y/u*4;s[e].setAttribute(`d`,`M ${d+o.x} ${f+o.y} L ${d} ${f} L ${d+c.x} ${f+c.y}`)}}catch{C()}},T=()=>{h=requestAnimationFrame(T);let n=!!u.target;if(!p&&!n&&!d)return;let r=e.getBoundingClientRect();if(f&&p){p=!1;let e=f.clientX-r.left,n=f.clientY-r.top;c.style.transform=`translate(${e}px, ${n}px)`,c.dataset.on=`true`;let i=u.target||t(f);if(u.global={x:f.clientX,y:f.clientY},i&&i.element&&i.element.isConnected)try{u.local=i.fromGlobalToLocal(new DOMPoint(f.clientX,f.clientY));let e=`${u.local.x.toFixed(1)}, ${u.local.y.toFixed(1)}`;e!==m&&(m=e,l.textContent=e)}catch{u.local=null}}n&&S(r),w(r)};return h=requestAnimationFrame(T),{read:()=>u,select:v,destroy(){cancelAnimationFrame(h),e.removeEventListener(`pointermove`,_),e.removeEventListener(`pointerdown`,y,!0),e.removeEventListener(`pointerleave`,x),window.removeEventListener(`pointerup`,b),window.removeEventListener(`pointercancel`,b),r.remove(),c.remove()}}}var St=c(o(((e,t)=>{function n(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{let r=e[t],i=typeof r;(i===`object`||i===`function`)&&!Object.isFrozen(r)&&n(r)}),e}var r=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function i(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function a(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}var o=`</span>`,s=e=>!!e.scope,c=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`},l=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=i(e)}openNode(e){if(!s(e))return;let t=c(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){s(e)&&(this.buffer+=o)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}},u=(e={})=>{let t={children:[]};return Object.assign(t,e),t},d=class e{constructor(){this.rootNode=u(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=u({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},f=class extends d{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new l(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function p(e){return e?typeof e==`string`?e:e.source:null}function m(e){return _(`(?=`,e,`)`)}function h(e){return _(`(?:`,e,`)*`)}function g(e){return _(`(?:`,e,`)?`)}function _(...e){return e.map(e=>p(e)).join(``)}function v(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function y(...e){return`(`+(v(e).capture?``:`?:`)+e.map(e=>p(e)).join(`|`)+`)`}function b(e){return RegExp(e.toString()+`|`).exec(``).length-1}function x(e,t){let n=e&&e.exec(t);return n&&n.index===0}var S=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function C(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=p(e),i=``;for(;r.length>0;){let e=S.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],e[0]===`(`&&n++)}return i}).map(e=>`(${e})`).join(t)}var w=/\b\B/,T=`[a-zA-Z]\\w*`,ee=`[a-zA-Z_]\\w*`,E=`\\b\\d+(\\.\\d+)?`,D=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,O=`\\b(0b[01]+)`,k=`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,te=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=_(t,/.*\b/,e.binary,/\b.*/)),a({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},A={begin:`\\\\[\\s\\S]`,relevance:0},j={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[A]},M={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[A]},ne={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},N=function(e,t,n={}){let r=a({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let i=y(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:_(/[ ]+/,`(`,i,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},P=N(`//`,`$`),re=N(`/\\*`,`\\*/`),ie=N(`#`,`$`),ae=Object.freeze({__proto__:null,APOS_STRING_MODE:j,BACKSLASH_ESCAPE:A,BINARY_NUMBER_MODE:{scope:`number`,begin:O,relevance:0},BINARY_NUMBER_RE:O,COMMENT:N,C_BLOCK_COMMENT_MODE:re,C_LINE_COMMENT_MODE:P,C_NUMBER_MODE:{scope:`number`,begin:D,relevance:0},C_NUMBER_RE:D,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:ie,IDENT_RE:T,MATCH_NOTHING_RE:w,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:E,relevance:0},NUMBER_RE:E,PHRASAL_WORDS_MODE:ne,QUOTE_STRING_MODE:M,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[A,{begin:/\[/,end:/\]/,relevance:0,contains:[A]}]},RE_STARTERS_RE:k,SHEBANG:te,TITLE_MODE:{scope:`title`,begin:T,relevance:0},UNDERSCORE_IDENT_RE:ee,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:ee,relevance:0}});function oe(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function se(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function F(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=oe,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function ce(e,t){Array.isArray(e.illegal)&&(e.illegal=y(...e.illegal))}function le(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function ue(e,t){e.relevance===void 0&&(e.relevance=1)}var de=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=_(n.beforeMatch,m(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},fe=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`],pe=`keyword`;function me(e,t,n=pe){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,me(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,he(n[0],n[1])]})}}function he(e,t){return t?Number(t):+!ge(e)}function ge(e){return fe.includes(e.toLowerCase())}var _e={},ve=e=>{console.error(e)},I=(e,...t)=>{console.log(`WARN: ${e}`,...t)},ye=(e,t)=>{_e[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),_e[`${e}/${t}`]=!0)},be=Error();function xe(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=b(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function Se(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw ve(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),be;if(typeof e.beginScope!=`object`||e.beginScope===null)throw ve(`beginScope must be object`),be;xe(e,e.begin,{key:`beginScope`}),e.begin=C(e.begin,{joinWith:``})}}function Ce(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw ve(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),be;if(typeof e.endScope!=`object`||e.endScope===null)throw ve(`endScope must be object`),be;xe(e,e.end,{key:`endScope`}),e.end=C(e.end,{joinWith:``})}}function we(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function Te(e){we(e),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),Se(e),Ce(e)}function Ee(e){function t(t,n){return new RegExp(p(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=b(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(C(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function i(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function o(n,r){let a=n;if(n.isCompiled)return a;[se,le,Te,de].forEach(e=>e(n,r)),e.compilerExtensions.forEach(e=>e(n,r)),n.__beforeBegin=null,[F,ce,ue].forEach(e=>e(n,r)),n.isCompiled=!0;let s=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),s=n.keywords.$pattern,delete n.keywords.$pattern),s||=/\w+/,n.keywords&&=me(n.keywords,e.case_insensitive),a.keywordPatternRe=t(s,!0),r&&(n.begin||=/\B|\b/,a.beginRe=t(a.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(a.endRe=t(a.end)),a.terminatorEnd=p(a.end)||``,n.endsWithParent&&r.terminatorEnd&&(a.terminatorEnd+=(n.end?`|`:``)+r.terminatorEnd)),n.illegal&&(a.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return Oe(e===`self`?n:e)})),n.contains.forEach(function(e){o(e,a)}),n.starts&&o(n.starts,r),a.matcher=i(a),a}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=a(e.classNameAliases||{}),o(e)}function De(e){return e?e.endsWithParent||De(e.starts):!1}function Oe(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return a(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:De(e)?a(e,{starts:e.starts?a(e.starts):null}):Object.isFrozen(e)?a(e):e}var ke=`11.11.1`,Ae=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}},je=i,Me=a,Ne=Symbol(`nomatch`),Pe=7,Fe=function(e){let t=Object.create(null),i=Object.create(null),a=[],o=!0,s=`Could not find the language '{}', did you forget to load/include a language module?`,c={disableAutodetect:!0,name:`Plain text`,contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:f};function u(e){return l.noHighlightRe.test(e)}function d(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=l.languageDetectRe.exec(t);if(n){let t=j(n[1]);return t||(I(s.replace(`{}`,n[1])),I(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>u(e)||j(e))}function p(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(ye(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),ye(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};ie(`before:highlight`,a);let o=a.result?a.result:v(a.language,a.code,n);return o.code=a.code,ie(`after:highlight`,o),o}function v(e,n,i,a){let c=Object.create(null);function u(e,t){return e.keywords[t]}function d(){if(!k.keywords){A.addText(M);return}let e=0;k.keywordPatternRe.lastIndex=0;let t=k.keywordPatternRe.exec(M),n=``;for(;t;){n+=M.substring(e,t.index);let r=E.case_insensitive?t[0].toLowerCase():t[0],i=u(k,r);if(i){let[e,a]=i;if(A.addText(n),n=``,c[r]=(c[r]||0)+1,c[r]<=Pe&&(ne+=a),e.startsWith(`_`))n+=t[0];else{let n=E.classNameAliases[e]||e;m(t[0],n)}}else n+=t[0];e=k.keywordPatternRe.lastIndex,t=k.keywordPatternRe.exec(M)}n+=M.substring(e),A.addText(n)}function f(){if(M===``)return;let e=null;if(typeof k.subLanguage==`string`){if(!t[k.subLanguage]){A.addText(M);return}e=v(k.subLanguage,M,!0,te[k.subLanguage]),te[k.subLanguage]=e._top}else e=S(M,k.subLanguage.length?k.subLanguage:null);k.relevance>0&&(ne+=e.relevance),A.__addSublanguage(e._emitter,e.language)}function p(){k.subLanguage==null?d():f(),M=``}function m(e,t){e!==``&&(A.startScope(t),A.addText(e),A.endScope())}function h(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=E.classNameAliases[e[n]]||e[n],i=t[n];r?m(i,r):(M=i,d(),M=``),n++}}function g(e,t){return e.scope&&typeof e.scope==`string`&&A.openNode(E.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(m(M,E.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),M=``):e.beginScope._multi&&(h(e.beginScope,t),M=``)),k=Object.create(e,{parent:{value:k}}),k}function _(e,t,n){let i=x(e.endRe,n);if(i){if(e[`on:end`]){let n=new r(e);e[`on:end`](t,n),n.isMatchIgnored&&(i=!1)}if(i){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return _(e.parent,t,n)}function y(e){return k.matcher.regexIndex===0?(M+=e[0],1):(re=!0,0)}function b(e){let t=e[0],n=e.rule,i=new r(n),a=[n.__beforeBegin,n[`on:begin`]];for(let n of a)if(n&&(n(e,i),i.isMatchIgnored))return y(t);return n.skip?M+=t:(n.excludeBegin&&(M+=t),p(),!n.returnBegin&&!n.excludeBegin&&(M=t)),g(n,e),n.returnBegin?0:t.length}function C(e){let t=e[0],r=n.substring(e.index),i=_(k,e,r);if(!i)return Ne;let a=k;k.endScope&&k.endScope._wrap?(p(),m(t,k.endScope._wrap)):k.endScope&&k.endScope._multi?(p(),h(k.endScope,e)):a.skip?M+=t:(a.returnEnd||a.excludeEnd||(M+=t),p(),a.excludeEnd&&(M=t));do k.scope&&A.closeNode(),!k.skip&&!k.subLanguage&&(ne+=k.relevance),k=k.parent;while(k!==i.parent);return i.starts&&g(i.starts,e),a.returnEnd?0:t.length}function w(){let e=[];for(let t=k;t!==E;t=t.parent)t.scope&&e.unshift(t.scope);e.forEach(e=>A.openNode(e))}let T={};function ee(t,r){let a=r&&r[0];if(M+=t,a==null)return p(),0;if(T.type===`begin`&&r.type===`end`&&T.index===r.index&&a===``){if(M+=n.slice(r.index,r.index+1),!o){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=T.rule,t}return 1}if(T=r,r.type===`begin`)return b(r);if(r.type===`illegal`&&!i){let e=Error(`Illegal lexeme "`+a+`" for mode "`+(k.scope||`<unnamed>`)+`"`);throw e.mode=k,e}else if(r.type===`end`){let e=C(r);if(e!==Ne)return e}if(r.type===`illegal`&&a===``)return M+=`
`,1;if(P>1e5&&P>r.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return M+=a,a.length}let E=j(e);if(!E)throw ve(s.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let D=Ee(E),O=``,k=a||D,te={},A=new l.__emitter(l);w();let M=``,ne=0,N=0,P=0,re=!1;try{if(E.__emitTokens)E.__emitTokens(n,A);else{for(k.matcher.considerAll();;){P++,re?re=!1:k.matcher.considerAll(),k.matcher.lastIndex=N;let e=k.matcher.exec(n);if(!e)break;let t=ee(n.substring(N,e.index),e);N=e.index+t}ee(n.substring(N))}return A.finalize(),O=A.toHTML(),{language:e,value:O,relevance:ne,illegal:!1,_emitter:A,_top:k}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:je(n),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:N,context:n.slice(N-100,N+100),mode:t.mode,resultSoFar:O},_emitter:A};if(o)return{language:e,value:je(n),illegal:!1,relevance:0,errorRaised:t,_emitter:A,_top:k};throw t}}function b(e){let t={value:je(e),illegal:!1,relevance:0,_top:c,_emitter:new l.__emitter(l)};return t._emitter.addText(e),t}function S(e,n){n=n||l.languages||Object.keys(t);let r=b(e),i=n.filter(j).filter(ne).map(t=>v(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(j(e.language).supersetOf===t.language)return 1;if(j(t.language).supersetOf===e.language)return-1}return 0}),s=a;return s.secondBest=o,s}function C(e,t,n){let r=t&&i[t]||n;e.classList.add(`hljs`),e.classList.add(`language-${r}`)}function w(e){let t=null,n=d(e);if(u(n))return;if(ie(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(l.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),l.throwUnescapedHTML))throw new Ae(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let r=t.textContent,i=n?p(r,{language:n,ignoreIllegals:!0}):S(r);e.innerHTML=i.value,e.dataset.highlighted=`yes`,C(e,n,i.language),e.result={language:i.language,re:i.relevance,relevance:i.relevance},i.secondBest&&(e.secondBest={language:i.secondBest.language,relevance:i.secondBest.relevance}),ie(`after:highlightElement`,{el:e,result:i,text:r})}function T(e){l=Me(l,e)}let ee=()=>{O(),ye(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)};function E(){O(),ye(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)}let D=!1;function O(){function e(){O()}if(document.readyState===`loading`){D||window.addEventListener(`DOMContentLoaded`,e,!1),D=!0;return}document.querySelectorAll(l.cssSelector).forEach(w)}function k(n,r){let i=null;try{i=r(e)}catch(e){if(ve(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),o)ve(e);else throw e;i=c}i.name||=n,t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&M(i.aliases,{languageName:n})}function te(e){delete t[e];for(let t of Object.keys(i))i[t]===e&&delete i[t]}function A(){return Object.keys(t)}function j(e){return e=(e||``).toLowerCase(),t[e]||t[i[e]]}function M(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{i[e.toLowerCase()]=t})}function ne(e){let t=j(e);return t&&!t.disableAutodetect}function N(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function P(e){N(e),a.push(e)}function re(e){let t=a.indexOf(e);t!==-1&&a.splice(t,1)}function ie(e,t){let n=e;a.forEach(function(e){e[n]&&e[n](t)})}function oe(e){return ye(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),ye(`10.7.0`,`Please use highlightElement now.`),w(e)}Object.assign(e,{highlight:p,highlightAuto:S,highlightAll:O,highlightElement:w,highlightBlock:oe,configure:T,initHighlighting:ee,initHighlightingOnLoad:E,registerLanguage:k,unregisterLanguage:te,listLanguages:A,getLanguage:j,registerAliases:M,autoDetection:ne,inherit:Me,addPlugin:P,removePlugin:re}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=ke,e.regex={concat:_,lookahead:m,either:y,optional:g,anyNumberOfTimes:h};for(let e in ae)typeof ae[e]==`object`&&n(ae[e]);return Object.assign(e,ae),e},Ie=Fe({});Ie.newInstance=()=>Fe({}),t.exports=Ie,Ie.HighlightJS=Ie,Ie.default=Ie}))()).default,Ct=`[A-Za-z$_][0-9A-Za-z$_]*`,wt=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),Tt=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],Et=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),Dt=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],Ot=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],kt=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`global`],At=[].concat(Ot,Et,Dt);function jt(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=Ct,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);if(a=o.match(/^\s*=/)){t.ignoreMatch();return}if((a=o.match(/^\s+extends\s+/))&&a.index===0){t.ignoreMatch();return}}},s={$pattern:Ct,keyword:wt,literal:Tt,built_in:At,"variable.language":kt},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:`[A-Za-z$_][0-9A-Za-z$_]*(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},S={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},C={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...Et,...Dt]}},w={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},T={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},ee={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function E(e){return t.concat(`(?!`,e.join(`|`),`)`)}let D={match:t.concat(/\b/,E([...Ot,`super`,`import`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},O={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},k={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},te=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,A={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(te)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:C},illegal:/#(?![$_A-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),w,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,C,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},A,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:te,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},T,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},O,{match:`\\$[A-Za-z$_][0-9A-Za-z$_]*`,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},D,ee,S,k,{match:/\$[(.]/}]}}function Mt(e){let t=e.regex,n=t.concat(/[\p{L}_]/u,t.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),r=/[\p{L}0-9._:-]+/u,i={className:`symbol`,begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},a={begin:/\s/,contains:[{className:`keyword`,begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]},o=e.inherit(a,{begin:/\(/,end:/\)/}),s=e.inherit(e.APOS_STRING_MODE,{className:`string`}),c=e.inherit(e.QUOTE_STRING_MODE,{className:`string`}),l={endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:`attr`,begin:r,relevance:0},{begin:/=\s*/,relevance:0,contains:[{className:`string`,endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[i]},{begin:/'/,end:/'/,contains:[i]},{begin:/[^\s"'=<>`]+/}]}]}]};return{name:`HTML, XML`,aliases:[`html`,`xhtml`,`rss`,`atom`,`xjb`,`xsd`,`xsl`,`plist`,`wsf`,`svg`],case_insensitive:!0,unicodeRegex:!0,contains:[{className:`meta`,begin:/<![a-z]/,end:/>/,relevance:10,contains:[a,c,s,o,{begin:/\[/,end:/\]/,contains:[{className:`meta`,begin:/<![a-z]/,end:/>/,contains:[a,o,c,s]}]}]},e.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,relevance:10},i,{className:`meta`,end:/\?>/,variants:[{begin:/<\?xml/,relevance:10,contains:[c]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:`tag`,begin:/<style(?=\s|>)/,end:/>/,keywords:{name:`style`},contains:[l],starts:{end:/<\/style>/,returnEnd:!0,subLanguage:[`css`,`xml`]}},{className:`tag`,begin:/<script(?=\s|>)/,end:/>/,keywords:{name:`script`},contains:[l],starts:{end:/<\/script>/,returnEnd:!0,subLanguage:[`javascript`,`handlebars`,`xml`]}},{className:`tag`,begin:/<>|<\/>/},{className:`tag`,begin:t.concat(/</,t.lookahead(t.concat(n,t.either(/\/>/,/>/,/\s/)))),end:/\/?>/,contains:[{className:`name`,begin:n,relevance:0,starts:l}]},{className:`tag`,begin:t.concat(/<\//,t.lookahead(t.concat(n,/>/))),contains:[{className:`name`,begin:n,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}function Nt(e){let t=e.regex,n={},r={begin:/\$\{/,end:/\}/,contains:[`self`,{begin:/:-/,contains:[n]}]};Object.assign(n,{className:`variable`,variants:[{begin:t.concat(/\$[\w\d#@][\w\d_]*/,`(?![\\w\\d])(?![$])`)},r]});let i={className:`subst`,begin:/\$\(/,end:/\)/,contains:[e.BACKSLASH_ESCAPE]},a=e.inherit(e.COMMENT(),{match:[/(^|\s)/,/#.*$/],scope:{2:`comment`}}),o={begin:/<<-?\s*(?=\w+)/,starts:{contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,className:`string`})]}},s={className:`string`,begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,n,i]};i.contains.push(s);let c={match:/\\"/},l={className:`string`,begin:/'/,end:/'/},u={match:/\\'/},d={begin:/\$?\(\(/,end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:`number`},e.NUMBER_MODE,n]},f=e.SHEBANG({binary:`(${[`fish`,`bash`,`zsh`,`sh`,`csh`,`ksh`,`tcsh`,`dash`,`scsh`].join(`|`)})`,relevance:10}),p={className:`function`,begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,contains:[e.inherit(e.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0},m=[`if`,`then`,`else`,`elif`,`fi`,`time`,`for`,`while`,`until`,`in`,`do`,`done`,`case`,`esac`,`coproc`,`function`,`select`],h=[`true`,`false`],g={match:/(\/[a-z._-]+)+/},_=[`break`,`cd`,`continue`,`eval`,`exec`,`exit`,`export`,`getopts`,`hash`,`pwd`,`readonly`,`return`,`shift`,`test`,`times`,`trap`,`umask`,`unset`],v=[`alias`,`bind`,`builtin`,`caller`,`command`,`declare`,`echo`,`enable`,`help`,`let`,`local`,`logout`,`mapfile`,`printf`,`read`,`readarray`,`source`,`sudo`,`type`,`typeset`,`ulimit`,`unalias`],y=`autoload.bg.bindkey.bye.cap.chdir.clone.comparguments.compcall.compctl.compdescribe.compfiles.compgroups.compquote.comptags.comptry.compvalues.dirs.disable.disown.echotc.echoti.emulate.fc.fg.float.functions.getcap.getln.history.integer.jobs.kill.limit.log.noglob.popd.print.pushd.pushln.rehash.sched.setcap.setopt.stat.suspend.ttyctl.unfunction.unhash.unlimit.unsetopt.vared.wait.whence.where.which.zcompile.zformat.zftp.zle.zmodload.zparseopts.zprof.zpty.zregexparse.zsocket.zstyle.ztcp`.split(`.`),b=`chcon.chgrp.chown.chmod.cp.dd.df.dir.dircolors.ln.ls.mkdir.mkfifo.mknod.mktemp.mv.realpath.rm.rmdir.shred.sync.touch.truncate.vdir.b2sum.base32.base64.cat.cksum.comm.csplit.cut.expand.fmt.fold.head.join.md5sum.nl.numfmt.od.paste.ptx.pr.sha1sum.sha224sum.sha256sum.sha384sum.sha512sum.shuf.sort.split.sum.tac.tail.tr.tsort.unexpand.uniq.wc.arch.basename.chroot.date.dirname.du.echo.env.expr.factor.groups.hostid.id.link.logname.nice.nohup.nproc.pathchk.pinky.printenv.printf.pwd.readlink.runcon.seq.sleep.stat.stdbuf.stty.tee.test.timeout.tty.uname.unlink.uptime.users.who.whoami.yes`.split(`.`);return{name:`Bash`,aliases:[`sh`,`zsh`],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,keyword:m,literal:h,built_in:[..._,...v,`set`,`shopt`,...y,...b]},contains:[f,e.SHEBANG(),p,d,a,o,g,s,c,l,u,n]}}var Pt=e=>({IMPORTANT:{scope:`meta`,begin:`!important`},BLOCK_COMMENT:e.C_BLOCK_COMMENT_MODE,HEXCOLOR:{scope:`number`,begin:/#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/},FUNCTION_DISPATCH:{className:`built_in`,begin:/[\w-]+(?=\()/},ATTRIBUTE_SELECTOR_MODE:{scope:`selector-attr`,begin:/\[/,end:/\]/,illegal:`$`,contains:[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},CSS_NUMBER_MODE:{scope:`number`,begin:e.NUMBER_RE+`(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?`,relevance:0},CSS_VARIABLE:{className:`attr`,begin:/--[A-Za-z_][A-Za-z0-9_-]*/}}),Ft=`a.abbr.address.article.aside.audio.b.blockquote.body.button.canvas.caption.cite.code.dd.del.details.dfn.div.dl.dt.em.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.html.i.iframe.img.input.ins.kbd.label.legend.li.main.mark.menu.nav.object.ol.optgroup.option.p.picture.q.quote.samp.section.select.source.span.strong.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.tr.ul.var.video`.split(`.`),It=`defs.g.marker.mask.pattern.svg.switch.symbol.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feFlood.feGaussianBlur.feImage.feMerge.feMorphology.feOffset.feSpecularLighting.feTile.feTurbulence.linearGradient.radialGradient.stop.circle.ellipse.image.line.path.polygon.polyline.rect.text.use.textPath.tspan.foreignObject.clipPath`.split(`.`),Lt=[...Ft,...It],Rt=`any-hover.any-pointer.aspect-ratio.color.color-gamut.color-index.device-aspect-ratio.device-height.device-width.display-mode.forced-colors.grid.height.hover.inverted-colors.monochrome.orientation.overflow-block.overflow-inline.pointer.prefers-color-scheme.prefers-contrast.prefers-reduced-motion.prefers-reduced-transparency.resolution.scan.scripting.update.width.min-width.max-width.min-height.max-height`.split(`.`).sort().reverse(),zt=`active.any-link.blank.checked.current.default.defined.dir.disabled.drop.empty.enabled.first.first-child.first-of-type.fullscreen.future.focus.focus-visible.focus-within.has.host.host-context.hover.indeterminate.in-range.invalid.is.lang.last-child.last-of-type.left.link.local-link.not.nth-child.nth-col.nth-last-child.nth-last-col.nth-last-of-type.nth-of-type.only-child.only-of-type.optional.out-of-range.past.placeholder-shown.read-only.read-write.required.right.root.scope.target.target-within.user-invalid.valid.visited.where`.split(`.`).sort().reverse(),Bt=[`after`,`backdrop`,`before`,`cue`,`cue-region`,`first-letter`,`first-line`,`grammar-error`,`marker`,`part`,`placeholder`,`selection`,`slotted`,`spelling-error`].sort().reverse(),Vt=`accent-color.align-content.align-items.align-self.alignment-baseline.all.anchor-name.animation.animation-composition.animation-delay.animation-direction.animation-duration.animation-fill-mode.animation-iteration-count.animation-name.animation-play-state.animation-range.animation-range-end.animation-range-start.animation-timeline.animation-timing-function.appearance.aspect-ratio.backdrop-filter.backface-visibility.background.background-attachment.background-blend-mode.background-clip.background-color.background-image.background-origin.background-position.background-position-x.background-position-y.background-repeat.background-size.baseline-shift.block-size.border.border-block.border-block-color.border-block-end.border-block-end-color.border-block-end-style.border-block-end-width.border-block-start.border-block-start-color.border-block-start-style.border-block-start-width.border-block-style.border-block-width.border-bottom.border-bottom-color.border-bottom-left-radius.border-bottom-right-radius.border-bottom-style.border-bottom-width.border-collapse.border-color.border-end-end-radius.border-end-start-radius.border-image.border-image-outset.border-image-repeat.border-image-slice.border-image-source.border-image-width.border-inline.border-inline-color.border-inline-end.border-inline-end-color.border-inline-end-style.border-inline-end-width.border-inline-start.border-inline-start-color.border-inline-start-style.border-inline-start-width.border-inline-style.border-inline-width.border-left.border-left-color.border-left-style.border-left-width.border-radius.border-right.border-right-color.border-right-style.border-right-width.border-spacing.border-start-end-radius.border-start-start-radius.border-style.border-top.border-top-color.border-top-left-radius.border-top-right-radius.border-top-style.border-top-width.border-width.bottom.box-align.box-decoration-break.box-direction.box-flex.box-flex-group.box-lines.box-ordinal-group.box-orient.box-pack.box-shadow.box-sizing.break-after.break-before.break-inside.caption-side.caret-color.clear.clip.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.color-scheme.column-count.column-fill.column-gap.column-rule.column-rule-color.column-rule-style.column-rule-width.column-span.column-width.columns.contain.contain-intrinsic-block-size.contain-intrinsic-height.contain-intrinsic-inline-size.contain-intrinsic-size.contain-intrinsic-width.container.container-name.container-type.content.content-visibility.counter-increment.counter-reset.counter-set.cue.cue-after.cue-before.cursor.cx.cy.direction.display.dominant-baseline.empty-cells.enable-background.field-sizing.fill.fill-opacity.fill-rule.filter.flex.flex-basis.flex-direction.flex-flow.flex-grow.flex-shrink.flex-wrap.float.flood-color.flood-opacity.flow.font.font-display.font-family.font-feature-settings.font-kerning.font-language-override.font-optical-sizing.font-palette.font-size.font-size-adjust.font-smooth.font-smoothing.font-stretch.font-style.font-synthesis.font-synthesis-position.font-synthesis-small-caps.font-synthesis-style.font-synthesis-weight.font-variant.font-variant-alternates.font-variant-caps.font-variant-east-asian.font-variant-emoji.font-variant-ligatures.font-variant-numeric.font-variant-position.font-variation-settings.font-weight.forced-color-adjust.gap.glyph-orientation-horizontal.glyph-orientation-vertical.grid.grid-area.grid-auto-columns.grid-auto-flow.grid-auto-rows.grid-column.grid-column-end.grid-column-start.grid-gap.grid-row.grid-row-end.grid-row-start.grid-template.grid-template-areas.grid-template-columns.grid-template-rows.hanging-punctuation.height.hyphenate-character.hyphenate-limit-chars.hyphens.icon.image-orientation.image-rendering.image-resolution.ime-mode.initial-letter.initial-letter-align.inline-size.inset.inset-area.inset-block.inset-block-end.inset-block-start.inset-inline.inset-inline-end.inset-inline-start.isolation.justify-content.justify-items.justify-self.kerning.left.letter-spacing.lighting-color.line-break.line-height.line-height-step.list-style.list-style-image.list-style-position.list-style-type.margin.margin-block.margin-block-end.margin-block-start.margin-bottom.margin-inline.margin-inline-end.margin-inline-start.margin-left.margin-right.margin-top.margin-trim.marker.marker-end.marker-mid.marker-start.marks.mask.mask-border.mask-border-mode.mask-border-outset.mask-border-repeat.mask-border-slice.mask-border-source.mask-border-width.mask-clip.mask-composite.mask-image.mask-mode.mask-origin.mask-position.mask-repeat.mask-size.mask-type.masonry-auto-flow.math-depth.math-shift.math-style.max-block-size.max-height.max-inline-size.max-width.min-block-size.min-height.min-inline-size.min-width.mix-blend-mode.nav-down.nav-index.nav-left.nav-right.nav-up.none.normal.object-fit.object-position.offset.offset-anchor.offset-distance.offset-path.offset-position.offset-rotate.opacity.order.orphans.outline.outline-color.outline-offset.outline-style.outline-width.overflow.overflow-anchor.overflow-block.overflow-clip-margin.overflow-inline.overflow-wrap.overflow-x.overflow-y.overlay.overscroll-behavior.overscroll-behavior-block.overscroll-behavior-inline.overscroll-behavior-x.overscroll-behavior-y.padding.padding-block.padding-block-end.padding-block-start.padding-bottom.padding-inline.padding-inline-end.padding-inline-start.padding-left.padding-right.padding-top.page.page-break-after.page-break-before.page-break-inside.paint-order.pause.pause-after.pause-before.perspective.perspective-origin.place-content.place-items.place-self.pointer-events.position.position-anchor.position-visibility.print-color-adjust.quotes.r.resize.rest.rest-after.rest-before.right.rotate.row-gap.ruby-align.ruby-position.scale.scroll-behavior.scroll-margin.scroll-margin-block.scroll-margin-block-end.scroll-margin-block-start.scroll-margin-bottom.scroll-margin-inline.scroll-margin-inline-end.scroll-margin-inline-start.scroll-margin-left.scroll-margin-right.scroll-margin-top.scroll-padding.scroll-padding-block.scroll-padding-block-end.scroll-padding-block-start.scroll-padding-bottom.scroll-padding-inline.scroll-padding-inline-end.scroll-padding-inline-start.scroll-padding-left.scroll-padding-right.scroll-padding-top.scroll-snap-align.scroll-snap-stop.scroll-snap-type.scroll-timeline.scroll-timeline-axis.scroll-timeline-name.scrollbar-color.scrollbar-gutter.scrollbar-width.shape-image-threshold.shape-margin.shape-outside.shape-rendering.speak.speak-as.src.stop-color.stop-opacity.stroke.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke-width.tab-size.table-layout.text-align.text-align-all.text-align-last.text-anchor.text-combine-upright.text-decoration.text-decoration-color.text-decoration-line.text-decoration-skip.text-decoration-skip-ink.text-decoration-style.text-decoration-thickness.text-emphasis.text-emphasis-color.text-emphasis-position.text-emphasis-style.text-indent.text-justify.text-orientation.text-overflow.text-rendering.text-shadow.text-size-adjust.text-transform.text-underline-offset.text-underline-position.text-wrap.text-wrap-mode.text-wrap-style.timeline-scope.top.touch-action.transform.transform-box.transform-origin.transform-style.transition.transition-behavior.transition-delay.transition-duration.transition-property.transition-timing-function.translate.unicode-bidi.user-modify.user-select.vector-effect.vertical-align.view-timeline.view-timeline-axis.view-timeline-inset.view-timeline-name.view-transition-name.visibility.voice-balance.voice-duration.voice-family.voice-pitch.voice-range.voice-rate.voice-stress.voice-volume.white-space.white-space-collapse.widows.width.will-change.word-break.word-spacing.word-wrap.writing-mode.x.y.z-index.zoom`.split(`.`).sort().reverse();function Ht(e){let t=e.regex,n=Pt(e),r={begin:/-(webkit|moz|ms|o)-(?=[a-z])/},i=/@-?\w[\w]*(-\w+)*/,a=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE];return{name:`CSS`,case_insensitive:!0,illegal:/[=|'\$]/,keywords:{keyframePosition:`from to`},classNameAliases:{keyframePosition:`selector-tag`},contains:[n.BLOCK_COMMENT,r,n.CSS_NUMBER_MODE,{className:`selector-id`,begin:/#[A-Za-z0-9_-]+/,relevance:0},{className:`selector-class`,begin:`\\.[a-zA-Z-][a-zA-Z0-9_-]*`,relevance:0},n.ATTRIBUTE_SELECTOR_MODE,{className:`selector-pseudo`,variants:[{begin:`:(`+zt.join(`|`)+`)`},{begin:`:(:)?(`+Bt.join(`|`)+`)`}]},n.CSS_VARIABLE,{className:`attribute`,begin:`\\b(`+Vt.join(`|`)+`)\\b`},{begin:/:/,end:/[;}{]/,contains:[n.BLOCK_COMMENT,n.HEXCOLOR,n.IMPORTANT,n.CSS_NUMBER_MODE,...a,{begin:/(url|data-uri)\(/,end:/\)/,relevance:0,keywords:{built_in:`url data-uri`},contains:[...a,{className:`string`,begin:/[^)]/,endsWithParent:!0,excludeEnd:!0}]},n.FUNCTION_DISPATCH]},{begin:t.lookahead(/@/),end:`[{;]`,relevance:0,illegal:/:/,contains:[{className:`keyword`,begin:i},{begin:/\s/,endsWithParent:!0,excludeEnd:!0,relevance:0,keywords:{$pattern:/[a-z-]+/,keyword:`and or not only`,attribute:Rt.join(` `)},contains:[{begin:/[a-z-]+(?=:)/,className:`attribute`},...a,n.CSS_NUMBER_MODE]}]},{className:`selector-tag`,begin:`\\b(`+Lt.join(`|`)+`)\\b`}]}}St.registerLanguage(`javascript`,jt),St.registerLanguage(`xml`,Mt),St.registerLanguage(`bash`,Nt),St.registerLanguage(`css`,Ht);function Ut(e,t=`javascript`){try{return St.highlight(e,{language:t}).value}catch{return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}}function Wt(e){return/\.css$/.test(e)?`css`:/\.(html|svg)$/.test(e)?`xml`:/\.(sh|bash)$/.test(e)?`bash`:`javascript`}function Gt({code:e,lang:t=`javascript`,label:n}){let[r,i]=(0,_.useState)(!1),a=(0,_.useMemo)(()=>Ut(e,t),[e,t]);return(0,I.jsxs)(`figure`,{className:`cm-codebox`,children:[(0,I.jsxs)(`figcaption`,{children:[(0,I.jsx)(`span`,{className:`lang`,children:n||t}),(0,I.jsx)(`button`,{onClick:async()=>{try{await navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),1400)}catch{}},children:r?`copied`:`copy`})]}),(0,I.jsx)(`pre`,{children:(0,I.jsx)(`code`,{dangerouslySetInnerHTML:{__html:a}})})]})}function Kt({size:e=24}){return(0,I.jsxs)(`svg`,{className:`cm-logo`,viewBox:`0 0 32 32`,width:e,height:e,"aria-hidden":!0,children:[(0,I.jsx)(`rect`,{className:`lg-ghost`,x:`7`,y:`7`,width:`18`,height:`18`,rx:`2`}),(0,I.jsx)(`g`,{transform:`rotate(21 16 16)`,children:(0,I.jsx)(`rect`,{className:`lg-live`,x:`7`,y:`7`,width:`18`,height:`18`,rx:`2`})}),(0,I.jsx)(`circle`,{className:`lg-pip`,cx:`16`,cy:`16`,r:`1.7`})]})}function qt(){let e=()=>window.location.hash.replace(/^#\/?/,``).replace(/\/$/,``)||``,[t,n]=(0,_.useState)(e);return(0,_.useEffect)(()=>{let t=()=>{n(e()),window.scrollTo(0,0)};return window.addEventListener(`hashchange`,t),()=>window.removeEventListener(`hashchange`,t)},[]),t}function Jt(){let[e,t]=(0,_.useState)(()=>localStorage.getItem(`cm-mode`)||`system`);(0,_.useEffect)(()=>{document.documentElement.style.colorScheme=e===`system`?`light dark`:e,localStorage.setItem(`cm-mode`,e)},[e]);let n={system:`light`,light:`dark`,dark:`system`};return[e,()=>t(n[e])]}function Yt({group:e,route:t,open:n,onToggle:r,onHoverOpen:i,onHoverClose:a}){let o=_t(e.id),s=o.some(e=>e.route===t);return(0,I.jsxs)(`div`,{className:`cm-navgroup`,"data-open":n,style:{"--group-accent":e.accent},onPointerEnter:i,onPointerLeave:a,children:[(0,I.jsxs)(`button`,{className:`cm-navgroup-btn`,"data-active":s,"aria-expanded":n,onClick:r,children:[e.label,(0,I.jsx)(`span`,{className:`chev`,"aria-hidden":!0,children:`▾`})]}),n&&(0,I.jsxs)(`div`,{className:`cm-navpanel`,children:[(0,I.jsx)(`div`,{className:`cm-navpanel-head label`,children:e.label}),o.map(e=>(0,I.jsxs)(`a`,{href:`#/${e.route}`,"data-active":e.route===t,style:{"--accent":e.accent},children:[(0,I.jsx)(`span`,{className:`n`,children:e.index}),(0,I.jsx)(`span`,{className:`t`,children:e.title}),(0,I.jsx)(`span`,{className:`d`,children:e.blurb})]},e.route))]})]})}function Xt({route:e,onClose:t}){return(0,_.useEffect)(()=>(document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=``}),[]),(0,I.jsxs)(`div`,{className:`cm-mobilemenu`,role:`dialog`,"aria-label":`Navigation`,children:[(0,I.jsx)(`a`,{href:`#/`,"data-active":e===``,className:`cm-mm-overview`,onClick:t,children:`overview`}),mt.map(n=>(0,I.jsxs)(`div`,{className:`cm-mm-group`,style:{"--accent":n.accent},children:[(0,I.jsxs)(`div`,{className:`cm-mm-head`,children:[(0,I.jsx)(`span`,{className:`cm-swatch`}),n.label]}),_t(n.id).map(n=>(0,I.jsxs)(`a`,{href:`#/${n.route}`,"data-active":n.route===e,onClick:t,children:[(0,I.jsx)(`span`,{className:`n`,children:n.index}),(0,I.jsx)(`span`,{className:`t`,children:n.title})]},n.route))]},n.id)),(0,I.jsx)(`a`,{className:`cm-mm-gh`,href:`https://github.com/raedle/transformer.js`,children:`github ↗`})]})}function Zt({route:e,mode:t,onCycleMode:n}){let[r,i]=(0,_.useState)(null),[a,o]=(0,_.useState)(!1),s=(0,_.useRef)(0),c=(0,_.useMemo)(()=>typeof window.matchMedia==`function`&&window.matchMedia(`(hover: hover)`).matches,[]),l=e=>{c&&(clearTimeout(s.current),i(e))},u=()=>{c&&(clearTimeout(s.current),s.current=setTimeout(()=>i(null),180))};return(0,_.useEffect)(()=>{i(null),o(!1)},[e]),(0,_.useEffect)(()=>{if(!r)return;let e=e=>{e.target.closest(`.cm-navgroup`)||i(null)};return window.addEventListener(`pointerdown`,e),()=>window.removeEventListener(`pointerdown`,e)},[r]),(0,I.jsxs)(`header`,{className:`cm-header`,children:[(0,I.jsxs)(`a`,{className:`cm-brand`,href:`#/`,children:[(0,I.jsx)(Kt,{}),`transformer`,(0,I.jsx)(`em`,{children:`.js`}),(0,I.jsxs)(`span`,{className:`v`,children:[`v`,pt.version]})]}),(0,I.jsxs)(`nav`,{className:`cm-nav`,"aria-label":`Sections`,children:[(0,I.jsx)(`a`,{href:`#/`,"data-active":e===``,className:`cm-nav-overview`,children:`overview`}),mt.map(t=>(0,I.jsx)(Yt,{group:t,route:e,open:r===t.id,onToggle:()=>i(r===t.id?null:t.id),onHoverOpen:()=>l(t.id),onHoverClose:u},t.id))]}),(0,I.jsxs)(`div`,{className:`cm-header-end`,children:[(0,I.jsx)(`a`,{className:`cm-gh`,href:`https://github.com/raedle/transformer.js`,children:`github`}),(0,I.jsx)(`button`,{className:`cm-mode`,onClick:n,title:`Cycle colour mode`,children:t}),(0,I.jsx)(`button`,{className:`cm-burger`,"aria-label":`Menu`,"aria-expanded":a,onClick:()=>o(!a),children:a?`✕`:`☰`})]}),a&&(0,I.jsx)(Xt,{route:e,onClose:()=>o(!1)})]})}function Qt({page:e}){let t=mt.find(t=>t.id===e.group),{prev:n,next:r}=vt(e);return(0,I.jsxs)(`div`,{className:`cm-subnav`,style:{"--accent":e.accent},children:[(0,I.jsxs)(`span`,{className:`cm-subnav-crumb`,children:[(0,I.jsx)(`i`,{className:`cm-swatch`}),(0,I.jsx)(`span`,{className:`label`,children:t.label}),(0,I.jsx)(`b`,{children:e.index}),` `,e.title]}),(0,I.jsxs)(`span`,{className:`cm-subnav-steps`,children:[n?(0,I.jsxs)(`a`,{href:`#/${n.route}`,title:n.title,children:[`← `,n.index]}):(0,I.jsx)(`span`,{className:`dim`,children:`←`}),(0,I.jsx)(`a`,{href:`#/`,title:`Overview`,children:`index`}),r?(0,I.jsxs)(`a`,{href:`#/${r.route}`,title:r.title,children:[r.index,` →`]}):(0,I.jsx)(`span`,{className:`dim`,children:`→`})]})]})}function $t(){return(0,I.jsxs)(`footer`,{className:`cm-footer`,children:[(0,I.jsxs)(`span`,{children:[`transformer.js v`,pt.version]}),(0,I.jsx)(`span`,{className:`sep`,children:`/`}),(0,I.jsx)(`span`,{children:`MIT`}),(0,I.jsx)(`span`,{className:`sep`,children:`/`}),(0,I.jsx)(`span`,{children:`zero runtime dependencies`}),(0,I.jsx)(`span`,{className:`sep`,children:`/`}),(0,I.jsx)(`a`,{href:`https://github.com/raedle/transformer.js`,children:`source`})]})}function en({label:e,title:t,children:n,accent:r}){return(0,I.jsxs)(`section`,{className:`cm-band`,style:r?{"--accent":r}:void 0,children:[(0,I.jsxs)(`div`,{className:`cm-band-head`,children:[(0,I.jsx)(`div`,{className:`label cm-band-label`,children:e}),t?(0,I.jsx)(`h2`,{children:t}):(0,I.jsx)(`div`,{})]}),(0,I.jsxs)(`div`,{className:`cm-cols`,children:[(0,I.jsx)(`div`,{className:`cm-band-rule`}),(0,I.jsx)(`div`,{children:n})]})]})}function R({rows:e}){return(0,I.jsx)(`dl`,{className:`readout`,children:e.map(([e,t,n])=>(0,I.jsxs)(`div`,{style:{display:`contents`},children:[(0,I.jsx)(`dt`,{children:e}),(0,I.jsx)(`dd`,{className:n?`sig`:void 0,children:t})]},e))})}function tn({m:e}){if(!e)return(0,I.jsx)(`pre`,{className:`matrix`,children:`—`});let t=(e,t=4)=>e.toFixed(t).padStart(9);return(0,I.jsx)(`pre`,{className:`matrix`,children:`a ${t(e.a)}   c ${t(e.c)}
b ${t(e.b)}   d ${t(e.d)}
e ${t(e.e,1)}   f ${t(e.f,1)}`})}function nn({files:e,onClose:t}){let n=Object.keys(e),[r,i]=(0,_.useState)(n[0]),[a,o]=(0,_.useState)(!1);(0,_.useEffect)(()=>{let e=e=>e.key===`Escape`&&t();return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[t]);let s=(0,_.useCallback)(async()=>{try{await navigator.clipboard.writeText(e[r]),o(!0),setTimeout(()=>o(!1),1400)}catch{}},[e,r]),c=(0,_.useMemo)(()=>Ut(e[r],Wt(r)),[e,r]);return(0,I.jsx)(`div`,{className:`cm-src-backdrop`,onClick:t,children:(0,I.jsxs)(`div`,{className:`cm-src registration`,onClick:e=>e.stopPropagation(),role:`dialog`,"aria-modal":`true`,"aria-label":`Demo source`,children:[(0,I.jsxs)(`div`,{className:`cm-src-bar`,children:[n.map(e=>(0,I.jsx)(`button`,{className:`cm-src-tab`,"data-active":e===r,onClick:()=>i(e),children:e},e)),(0,I.jsxs)(`div`,{style:{marginLeft:`auto`,display:`flex`,gap:4},children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:s,children:a?`copied`:`copy`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:t,children:`close`})]})]}),(0,I.jsx)(`pre`,{children:(0,I.jsx)(`code`,{dangerouslySetInnerHTML:{__html:c}})})]})})}function rn({page:e,stageRef:t,rail:n,docs:r,source:i,resolveTarget:a,instruments:o=!0}){let[s,c]=(0,_.useState)(!1),l=(0,_.useRef)(a);return l.current=a,(0,_.useEffect)(()=>{let e=t.current;if(!e||!o)return;let n=xt(e,t=>{if(l.current)return l.current(t);let n=t.target;for(;n&&n!==e;){if(n.transformer)return n.transformer;n=n.parentElement||n.parentNode}return null});return()=>n.destroy()},[t,o]),(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Qt,{page:e}),(0,I.jsxs)(`div`,{className:`cm-demo`,style:{"--accent":e.accent},children:[(0,I.jsx)(`div`,{className:`cm-stage`,ref:t,children:(0,I.jsxs)(`div`,{className:`cm-stage-tag`,children:[(0,I.jsx)(`span`,{className:`cm-swatch`}),e.index,` · `,e.title]})}),(0,I.jsxs)(`aside`,{className:`cm-rail`,children:[n,i&&(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Source`}),(0,I.jsx)(`div`,{className:`cm-controls`,children:(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>c(!0),children:`view source`})})]})]})]}),(0,I.jsx)(`div`,{className:`cm-page`,children:r}),(0,I.jsx)($t,{}),s&&i&&(0,I.jsx)(nn,{files:i,onClose:()=>c(!1)})]})}function an(e){return t=>{if(!t)return e;let n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return e;for(let n of r)if(!Object.is(t[n],e[n]))return e;return t}}function on(e,t=[]){let n=(0,_.useRef)(e);n.current=e,(0,_.useEffect)(()=>{let e=0,t=()=>{n.current(),e=requestAnimationFrame(t)};return e=requestAnimationFrame(t),()=>cancelAnimationFrame(e)},t)}function sn(){let e=(0,_.useRef)({total:0,count:0,entered:0,active:!1,value:`—`});return(0,_.useEffect)(()=>{let t=e.current,n=()=>{t.active=!0},r=()=>{t.active=!1},i=()=>{t.entered=performance.now()},a=e=>{!t.active||!e.isPrimary||(t.total+=performance.now()-t.entered,t.count++)};return document.addEventListener(`pointerdown`,n,!0),document.addEventListener(`pointerup`,r,!0),document.addEventListener(`pointercancel`,r,!0),document.addEventListener(`pointermove`,i,!0),document.addEventListener(`pointermove`,a),()=>{document.removeEventListener(`pointerdown`,n,!0),document.removeEventListener(`pointerup`,r,!0),document.removeEventListener(`pointercancel`,r,!0),document.removeEventListener(`pointermove`,i,!0),document.removeEventListener(`pointermove`,a)}},[]),(0,_.useMemo)(()=>({read(){let t=e.current;return t.count&&=(t.value=`${(t.total/t.count*1e3).toFixed(1)} µs`,t.total=0,0),t.value}}),[])}var cn=180/Math.PI;function ln(e){let t=e%360;return t>180&&(t-=360),t<=-180&&(t+=360),t}function un(e){let t=0,n=0;return e.forEach(e=>{t+=e.x,n+=e.y}),{x:t/e.length,y:n/e.length}}function dn(e){let t=e[1].x-e[0].x,n=e[1].y-e[0].y;return{distance:Math.hypot(t,n),angle:Math.atan2(n,t)*cn}}var fn=class{constructor(e,t={}){this.element=e,this._onStart=t.onStart||(()=>{}),this._onMove=t.onMove||(()=>{}),this._onEnd=t.onEnd||(()=>{}),this._isValidTarget=t.isValidTarget||(()=>!0),this._pointers=new Map,this._origin=null,this._target=null,this._rotationAccum=0,this._lastAngle=0,this._handleDown=this._handleDown.bind(this),this._handleMove=this._handleMove.bind(this),this._handleUp=this._handleUp.bind(this),e.addEventListener(`pointerdown`,this._handleDown),e.addEventListener(`pointermove`,this._handleMove),e.addEventListener(`pointerup`,this._handleUp),e.addEventListener(`pointercancel`,this._handleUp),e.addEventListener(`lostpointercapture`,this._handleUp),this._previousTouchAction=e.style.touchAction,e.style.touchAction=`none`}get pointerCount(){return this._pointers.size}_handleDown(e){if(!(e.button>0)&&this._isValidTarget(e)){if(e.stopPropagation(),this.element.setPointerCapture)try{this.element.setPointerCapture(e.pointerId)}catch{}this._pointers.size===0&&(this._target=e.target),this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this._snapshotOrigin(),this._onStart(this._measure(e))}}_handleMove(e){if(!this._pointers.has(e.pointerId))return;let t=typeof e.getCoalescedEvents==`function`?e.getCoalescedEvents():[];t.length===0&&t.push(e);for(let n=0;n<t.length;n++){let r=t[n];if(this._pointers.set(e.pointerId,{x:r.clientX,y:r.clientY}),this._pointers.size>=2){let{angle:e}=dn([...this._pointers.values()]);this._rotationAccum+=ln(e-this._lastAngle),this._lastAngle=e}}this._onMove(this._measure(e))}_handleUp(e){if(!this._pointers.has(e.pointerId))return;let t=this._measure(e);if(this._pointers.delete(e.pointerId),this._releaseCapture(e.pointerId),this._pointers.size===0){this._origin=null,this._target=null,this._onEnd(t);return}this._snapshotOrigin(),this._onStart(this._measure(e))}_releaseCapture(e){if(!(!this.element.releasePointerCapture||!this.element.hasPointerCapture))try{this.element.hasPointerCapture(e)&&this.element.releasePointerCapture(e)}catch{}}_snapshotOrigin(){let e=[...this._pointers.values()],t=e.length>=2?dn(e):{distance:0,angle:0};this._origin={center:un(e),distance:t.distance,count:e.length},this._lastAngle=t.angle,this._rotationAccum=0}_measure(e){let t=[...this._pointers.values()],n=this._origin,r=un(t),i=t.length>=2&&n.count>=2&&n.distance>0;return{pointers:t.length,center:r,deltaX:r.x-n.center.x,deltaY:r.y-n.center.y,scale:i?dn(t).distance/n.distance:1,rotation:this._rotationAccum,target:this._target,srcEvent:e}}destroy(){this.element.removeEventListener(`pointerdown`,this._handleDown),this.element.removeEventListener(`pointermove`,this._handleMove),this.element.removeEventListener(`pointerup`,this._handleUp),this.element.removeEventListener(`pointercancel`,this._handleUp),this.element.removeEventListener(`lostpointercapture`,this._handleUp),this._pointers.forEach((e,t)=>this._releaseCapture(t)),this.element.style.touchAction=this._previousTouchAction,this._pointers.clear(),this._origin=null,this._target=null}},pn=[],mn=!1;function hn(){mn=!1;let e=pn.splice(0,pn.length);e.forEach(e=>{if(!e.element.transformer)try{e.matrix=Me(e.element)}catch(t){e.error=t}}),e.forEach(e=>{if(e.error){e.reject(e.error);return}if(e.element.transformer){e.resolve(e.element.transformer);return}try{let t=new pt(e.element,e.callback,e.debug,e.matrix);t.reapplyTransforms().then(()=>e.resolve(t),e.reject)}catch(t){e.reject(t)}})}var gn=(e,t,n)=>{if(!(`Promise`in window))throw Error(`transformer.js requires Promise`);if(e.transformer)return Promise.resolve(e.transformer);if(e.transformerBinding)return e.transformerBinding;let r=new Promise((r,i)=>{pn.push({element:e,callback:t,debug:n,resolve:r,reject:i,matrix:null,error:null}),mn||(mn=!0,setTimeout(hn,0))});e.transformerBinding=r;let i=()=>{delete e.transformerBinding};return r.then(i,i),r},z=(e,t)=>new Promise((n,r)=>{t=Object.assign({pan:!0,rotate:!0,pinch:!0,callback:void 0,enabled:!0,debug:!1},t),gn(e,t.callback,t.debug).then(r=>{let i=new st,a=e.scaleTransform=new at,o=e.rotateTransform=new tt,s=e.translateTransform=new et;i.add(a),i.add(o),i.add(s),e.renderTransform=i;let c=()=>typeof t.enabled==`function`?t.enabled.call(r):t.enabled,l=t=>{if(!c())return!1;let n=t.target;do if(n.transformer)return n===e;while((n=n.parentElement)!==null);return!1},u=e=>r.fromGlobalToLocal(new DOMPoint(e.x,e.y)),d={x:0,y:0},f=1,p=0,m=new fn(e,{isValidTarget:l,onStart:e=>{g(),d={x:s.x,y:s.y},f=a.x,p=o.angle;let t=u(e.center);a.centerPoint.x=t.x,a.centerPoint.y=t.y,o.centerPoint.x=t.x,o.centerPoint.y=t.y},onMove:e=>{if(c()){if(t.pan){let t=r.fromGlobalToLocalDelta(new DOMPoint(e.deltaX,e.deltaY));s.set(d.x+t.x,d.y+t.y)}if(t.pinch&&e.pointers>=2){let t=f*e.scale;a.set(t,t)}t.rotate&&e.pointers>=2&&o.set(p+e.rotation),r.reapplyTransforms()}},onEnd:()=>{r.complete()}}),h=null,g=()=>{h!==null&&(clearTimeout(h),h=null),r.complete()},_=()=>{h!==null&&clearTimeout(h),h=setTimeout(()=>{h=null,r.complete()},150)},v=e=>{let t=e.deltaMode===1?16:e.deltaMode===2?100:1;return-(e.deltaY*t)/120},y=e=>{if(!c()||!l(e))return;e.preventDefault(),e.stopPropagation(),g();let n=Math.exp(v(e)*.02),i=u({x:e.clientX,y:e.clientY});if(e.altKey){if(!t.rotate)return;o.set((n-1)*50),o.centerPoint.x=i.x,o.centerPoint.y=i.y,r.reapplyTransforms(),_();return}t.pinch&&(a.set(n,n),a.centerPoint.x=i.x,a.centerPoint.y=i.y,r.reapplyTransforms(),_())};e.addEventListener(`wheel`,y,{passive:!1});let b=r.destroy;r.destroy=function(){e.removeEventListener(`wheel`,y,{passive:!1}),h!==null&&(clearTimeout(h),h=null),m.destroy(),b.call(this)},n(r)}).catch(r)}),_n=class{constructor(){this._members=[],this._layoutValid=!1,this._destroyed=!1}get size(){return this._members.length}get layoutValid(){return this._layoutValid}add(e,t={}){return gn(e,t.callback,t.debug).then(e=>this._register(e,t.parent))}interact(e,t={}){let{parent:n,...r}=t;return z(e,r).then(e=>this._register(e,n))}_register(e,t){if(this._destroyed)throw e.destroy(),Error(`scene has been destroyed`);if(this._members.includes(e))return e;let n=null;if(t&&(n=t instanceof pt?t:t.transformer,!n||!this._members.includes(n)))throw e.destroy(),Error(`parent must already be a member of this scene — add parents before children`);return e._scene=this,e._sceneParent=n,this._members.push(e),e.refreshLayout(),e}remove(e){let t=e instanceof pt?e:e.transformer,n=this._members.indexOf(t);n!==-1&&(this._members.forEach(e=>{e._sceneParent===t&&(e._scene=void 0,e._sceneParent=void 0)}),t._scene=void 0,t._sceneParent=void 0,this._members.splice(n,1))}refreshLayout(){for(let e=0;e<this._members.length;e++)this._members[e].refreshLayout();this._layoutValid=!0}invalidateLayout(){this._layoutValid=!1}destroy(){for(let e=this._members.length-1;e>=0;e--){let t=this._members[e];t._scene=void 0,t._sceneParent=void 0,t.destroy()}this._members.length=0,this._destroyed=!0}};function vn(e,t){let n=e*2.399963,r=t*Math.sqrt(e);return{x:Math.cos(n)*r,y:Math.sin(n)*r}}function B(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n&&(r.style.cssText=n),r}function yn(e,t){e._translateTransform.set(t.clientWidth/2,t.clientHeight/2),e._rotateTransform.set(0),e._scaleTransform.set(1,1),e._skewTransform.set(0),e.reapplyTransforms()}function bn(e,t){Promise.resolve().then(e).catch(e=>{if(!t())throw e})}var xn=`http://www.w3.org/2000/svg`;function V(e,t,n){let r=document.createElementNS(xn,e);for(let e in t)r.setAttribute(e,t[e]);return(n||[]).forEach(e=>r.appendChild(e)),r}function Sn(e,t,n,r,i){let a=V(`g`,{class:`art-gear ${i||``}`}),o=n*.82,s=[];for(let i=0;i<r;i++){let a=i/r*Math.PI*2,c=Math.PI*2/r/4;[[o,a],[n,a+c],[n,a+c*2],[o,a+c*3]].forEach(([n,r])=>{s.push(`${(e+Math.cos(r)*n).toFixed(2)},${(t+Math.sin(r)*n).toFixed(2)}`)})}a.appendChild(V(`polygon`,{points:s.join(` `)})),a.appendChild(V(`circle`,{cx:e,cy:t,r:n*.2,class:`hub`})),a.appendChild(V(`circle`,{cx:e,cy:t,r:2.2,class:`jewel`}));for(let r=0;r<3;r++){let i=r/3*Math.PI*2;a.appendChild(V(`line`,{class:`spoke`,x1:e+Math.cos(i)*n*.2,y1:t+Math.sin(i)*n*.2,x2:e+Math.cos(i)*o*.92,y2:t+Math.sin(i)*o*.92}))}return a}function Cn(e,t,n){let r=V(`g`,{class:`art-barrel`}),i=[];for(let r=0;r<=320;r++){let a=r/320,o=a*Math.PI*9,s=n*.24+a*n*.66;i.push(`${(e+Math.cos(o)*s).toFixed(2)},${(t+Math.sin(o)*s).toFixed(2)}`)}return r.appendChild(V(`polyline`,{class:`spring`,points:i.join(` `)})),r.appendChild(V(`circle`,{cx:e,cy:t,r:n,class:`barrel-wall`})),r}function wn(){let e=V(`g`,{class:`art-spec`});return[-1,1].forEach(t=>{e.appendChild(V(`path`,{d:`M0,-2 C ${t*14},-26 ${t*40},-24 ${t*44},-6 C ${t*46},8 ${t*26},14 0,6 Z`})),e.appendChild(V(`path`,{d:`M0,5 C ${t*16},10 ${t*30},18 ${t*26},30 C ${t*22},38 ${t*8},30 0,14 Z`}));for(let n=1;n<=3;n++)e.appendChild(V(`line`,{class:`vein`,x1:0,y1:0,x2:t*(12+n*10),y2:-18+n*7}));e.appendChild(V(`path`,{class:`vein`,d:`M0,-6 Q ${t*8},-22 ${t*15},-28`}))}),e.appendChild(V(`ellipse`,{class:`body`,cx:0,cy:4,rx:3.2,ry:15})),e}function Tn(){let e=V(`g`,{class:`art-spec`}),t=[];for(let e=0;e<=260;e++){let n=e/260*Math.PI*6,r=2.2*Math.exp(.176*n);t.push(`${(Math.cos(n)*r).toFixed(2)},${(Math.sin(n)*r).toFixed(2)}`)}e.appendChild(V(`polyline`,{class:`shell`,points:t.join(` `)}));for(let t=6;t<=26;t++){let n=t/26*Math.PI*6,r=2.2*Math.exp(.176*n);e.appendChild(V(`line`,{class:`vein`,x1:Math.cos(n)*r*.72,y1:Math.sin(n)*r*.72,x2:Math.cos(n)*r,y2:Math.sin(n)*r}))}return e}function En(){let e=V(`g`,{class:`art-spec`});return e.appendChild(V(`polygon`,{d:``,points:`-18,-6 0,-16 18,-6 18,26 0,36 -18,26`})),e.appendChild(V(`polyline`,{class:`vein`,points:`-18,-6 0,4 18,-6`})),e.appendChild(V(`line`,{class:`vein`,x1:0,y1:4,x2:0,y2:36})),e.appendChild(V(`polygon`,{class:`term`,points:`-18,-6 0,-16 18,-6 0,-40`})),e}function Dn(){let e=V(`svg`,{viewBox:`-50 -50 100 100`,class:`hero-reticle-art`});return e.appendChild(V(`circle`,{class:`ring`,cx:0,cy:0,r:32})),e.appendChild(V(`circle`,{class:`ring faint`,cx:0,cy:0,r:18})),e.appendChild(V(`line`,{class:`hair`,x1:-44,y1:0,x2:44,y2:0})),e.appendChild(V(`line`,{class:`hair`,x1:0,y1:-44,x2:0,y2:44})),[0,90,180,270].forEach(t=>{let n=t*Math.PI/180;e.appendChild(V(`line`,{class:`tick`,x1:Math.cos(n)*28,y1:Math.sin(n)*28,x2:Math.cos(n)*34,y2:Math.sin(n)*34}))}),e.appendChild(V(`circle`,{class:`pip`,cx:0,cy:0,r:2.6})),e}var On=new Map,kn={npm:`npm install transformer.js`,pnpm:`pnpm add transformer.js`,yarn:`yarn add transformer.js`,bun:`bun add transformer.js`};function An(){let[e,t]=(0,_.useState)(`npm`),[n,r]=(0,_.useState)(!1);return(0,I.jsxs)(`div`,{className:`cm-install`,children:[(0,I.jsx)(`div`,{className:`cm-install-tabs`,children:Object.keys(kn).map(n=>(0,I.jsx)(`button`,{className:`mono`,"data-active":e===n,onClick:()=>t(n),children:n},n))}),(0,I.jsxs)(`div`,{className:`cm-install-cmd mono`,children:[(0,I.jsx)(`span`,{children:kn[e]}),(0,I.jsx)(`button`,{onClick:async()=>{try{await navigator.clipboard.writeText(kn[e]),r(!0),setTimeout(()=>r(!1),1400)}catch{}},children:n?`copied`:`copy`})]})]})}function jn(){let e=(0,_.useRef)(null),t=(0,_.useRef)(null),[n,r]=(0,_.useState)(null),[i,a]=(0,_.useState)({});return(0,_.useEffect)(()=>{let n=e.current,i=B(`div`,`hero-obj hero-parent`);i.innerHTML=`<b class="mono">01 / PARENT</b>`;let a=B(`div`,`hero-obj hero-panel`);a.innerHTML=`<b class="mono">02 / PANEL</b>`;let o=B(`div`,`hero-obj hero-reticle`);o.innerHTML=`<b class="mono">03 / RETICLE</b>`,o.appendChild(Dn()),a.appendChild(o),i.appendChild(a),n.appendChild(i),On.set(i,`01 / parent`),On.set(a,`02 / panel`),On.set(o,`03 / reticle`);let s=xt(n,e=>{let t=e.target.closest&&e.target.closest(`.hero-obj`);return t&&t.transformer||null},{onSelect:e=>{t.current=e,r(e?On.get(e.element):null)}}),c=new _n,l=null,u=!1;return bn(async()=>{let e=(e,t)=>{e._rotateTransform.centerPoint.x=e.element.offsetWidth/2,e._rotateTransform.centerPoint.y=e.element.offsetHeight/2,e._rotateTransform.set(t),e.reapplyTransforms()},t=await c.interact(i);if(u)return;e(t,-5);let r=await c.interact(a,{parent:i});if(u)return;e(r,9);let d=await c.interact(o,{parent:a});u||(e(d,-17),l=new ResizeObserver(()=>c.refreshLayout()),l.observe(n),s.select(d))},()=>u),()=>{u=!0,l&&l.disconnect(),s.destroy(),c.destroy(),On.clear(),i.remove()}},[]),on(()=>{let e=t.current;if(!e||!e.element||!e.elementAffine){a(an({matrix:null}));return}let n=e.elementAffine;a(an({matrix:`a ${n[0].toFixed(3)}  b ${n[1].toFixed(3)}  c ${n[2].toFixed(3)}  d ${n[3].toFixed(3)}  e ${n[4].toFixed(1)}  f ${n[5].toFixed(1)}`}))}),(0,I.jsxs)(`div`,{className:`cm-hero-live`,children:[(0,I.jsxs)(`div`,{className:`cm-hero-stage`,ref:e,children:[(0,I.jsx)(`span`,{className:`cm-axis-x`,"aria-hidden":!0}),(0,I.jsx)(`span`,{className:`cm-axis-y`,"aria-hidden":!0}),(0,I.jsx)(`div`,{className:`cm-hero-hint mono`,children:`drag · wheel · alt+wheel — each level moves in its parent’s space`})]}),(0,I.jsxs)(`div`,{className:`cm-hero-status mono`,children:[(0,I.jsx)(`span`,{className:`sel`,children:n??`click an object`}),(0,I.jsx)(`span`,{className:`mx`,children:i.matrix??`—`})]})]})}function Mn({kicker:e,title:t,lede:n,children:r}){return(0,I.jsxs)(`section`,{className:`cm-sect`,children:[(0,I.jsxs)(`div`,{className:`cm-sect-head`,children:[(0,I.jsx)(`span`,{className:`kicker mono`,children:e}),(0,I.jsx)(`h2`,{children:t}),(0,I.jsx)(`span`,{className:`rule`})]}),n&&(0,I.jsx)(`p`,{className:`cm-sect-lede`,children:n}),r]})}function Nn({groupId:e}){return(0,I.jsx)(`div`,{className:`cm-dir-group`,style:{"--accent":mt.find(t=>t.id===e).accent},children:(0,I.jsx)(`div`,{className:`cm-index`,children:_t(e).map(e=>(0,I.jsxs)(`a`,{href:`#/${e.route}`,style:{"--accent":e.accent},children:[(0,I.jsx)(`span`,{className:`n`,children:e.index}),(0,I.jsx)(`span`,{className:`t`,children:e.title}),(0,I.jsx)(`span`,{className:`d`,children:e.blurb})]},e.route))})})}var Pn=[[`0`,`runtime dependencies`],[`~8 kB`,`gzipped · ESM + UMD`],[`50,000`,`objects at 60 fps`],[`2·10⁻¹⁶`,`drift per decompose cycle`]];function Fn(){return(0,I.jsx)(`div`,{className:`cm-metrics`,children:Pn.map(([e,t])=>(0,I.jsxs)(`div`,{className:`cm-metric`,children:[(0,I.jsx)(`b`,{className:`mono`,children:e}),(0,I.jsx)(`span`,{children:t})]},t))})}var In=[{title:`Nesting is the point`,text:`Most drag-and-drop code breaks the moment a parent is rotated or zoomed, because a screen delta is no longer an element delta. transformer.js converts every gesture through the whole ancestor chain — transforms, layout offsets, scroll, even SVG viewBox scaling — so a child dragged inside a spun, zoomed container still tracks the pointer exactly. Pinch pivots latch in the right coordinate space too.`,code:`const world = await interact(document.querySelector('.world'));

for (const card of document.querySelectorAll('.world .card')) {
    await interact(card);   // nested — that's it
}

// rotate and zoom the world, then drag a card:
// it follows the pointer exactly, through every
// parent transform on the way up`,label:`nested.js`},{title:`Two layers, one exact fold`,text:`Every element carries a committed transform and a volatile render layer. Gestures mutate the render layer; complete() folds it into the committed one through an exact T·R·S·K decomposition, so the element never moves at the seam and error never accumulates — a continuous wheel rotation stays numerically stable forever.`,code:`// during a gesture: the render layer moves, state doesn't
element.renderTransform = myTransformGroup;
transformer.reapplyTransforms();

// gesture end: fold the layer down — exactly
transformer.complete();

const pose = matrix.decompose(transformer.elementMatrix);
// { translateX, translateY, rotation, scaleX, scaleY, skewX }`,label:`layers.js`},{title:`Bring your own renderer`,text:`The CSS write is a default, not a contract. Return falsy from the callback and the library composes matrices without touching the DOM — the element becomes pure input with pointer capture and pivot arithmetic intact, and Canvas or WebGL draws from elementAffine. That is how one camera moves 50,000 particles at 60 fps.`,code:`const t = await interact(proxy, {
    callback: () => false   // suppress the CSS write
});

(function frame() {
    const [a, b, c, d, e, f] = t.elementAffine;
    ctx.setTransform(a * dpr, b * dpr, c * dpr, d * dpr, e * dpr, f * dpr);
    drawGlyph(ctx);
    requestAnimationFrame(frame);
})();`,label:`renderer.js`},{title:`Observed by default, managed at scale`,text:`Out of the box the hierarchy is the DOM: ancestors are discovered by walking parents and layout is re-measured per conversion — zero ceremony, always current. A TransformScene trades that ceremony for guarantees: declared parents, no DOM walks, layout measured once. Conversions run 20–40× faster on deep and wide structures, measured live in the Transform Lab.`,code:`const scene = new TransformScene();

const root = await scene.add(worldElement);
const leaf = await scene.interact(cardElement, { parent: root });

// conversions never walk the DOM, never read layout
leaf.fromLocalToGlobal(new DOMPoint(0, 0));

// the one obligation: tell it when outside layout changes
window.addEventListener('resize', () => scene.refreshLayout());`,label:`scene.js`}];function Ln(){return In.map((e,t)=>(0,I.jsxs)(`div`,{className:`cm-feature`,"data-flip":t%2==1,children:[(0,I.jsxs)(`div`,{className:`cm-feature-text`,children:[(0,I.jsx)(`h3`,{children:e.title}),(0,I.jsx)(`p`,{children:e.text})]}),(0,I.jsx)(`div`,{className:`cm-feature-visual`,children:(0,I.jsx)(Gt,{code:e.code,label:e.label})})]},e.title))}function Rn(){let e=(0,_.useRef)(null),t=(0,_.useRef)(null),[n,r]=(0,_.useState)({});return(0,_.useEffect)(()=>{let n=e.current,r=B(`div`,`api-card`);r.innerHTML=`<b class="mono">SPEC 01</b><i class="cx"></i><i class="cy"></i>`,n.appendChild(r);let i=!1;return bn(async()=>{let e=await z(r);if(i){e.destroy();return}e._translateTransform.set(n.clientWidth/2-46,n.clientHeight/2-46),e._rotateTransform.centerPoint.x=46,e._rotateTransform.centerPoint.y=46,e._rotateTransform.set(-9),e.reapplyTransforms(),t.current=e},()=>i),()=>{i=!0,t.current&&t.current.destroy(),r.remove()}},[]),on(()=>{let e=t.current;if(!e||!e.elementMatrix)return;let n=Re(e.elementMatrix);r(an({xy:`${n.translateX.toFixed(0)}, ${n.translateY.toFixed(0)}`,rot:`${n.rotation.toFixed(1)}°`,scale:`${n.scaleX.toFixed(2)}×`}))}),(0,I.jsxs)(`div`,{className:`cm-api-demo`,children:[(0,I.jsx)(`div`,{className:`cm-api-stage`,ref:e,children:(0,I.jsx)(`span`,{className:`hint mono`,children:`drag · wheel · alt+wheel — live`})}),(0,I.jsxs)(`div`,{className:`cm-api-readout mono`,children:[(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`x, y`}),(0,I.jsx)(`b`,{children:n.xy??`—`})]}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`θ`}),(0,I.jsx)(`b`,{children:n.rot??`—`})]}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`scale`}),(0,I.jsx)(`b`,{children:n.scale??`—`})]})]})]})}function zn(){let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null),[r,i]=(0,_.useState)({});return(0,_.useEffect)(()=>{let r=e.current,i=B(`div`,`api-card convert`);i.innerHTML=`<b class="mono">LOCAL SPACE</b><i class="cx"></i><i class="cy"></i>`,r.appendChild(i);let a=e=>{n.current={x:e.clientX,y:e.clientY}},o=()=>{n.current=null};r.addEventListener(`pointermove`,a),r.addEventListener(`pointerleave`,o);let s=!1;return bn(async()=>{let e=await z(i);if(s){e.destroy();return}e._translateTransform.set(r.clientWidth/2-46,r.clientHeight/2-46),e._rotateTransform.centerPoint.x=46,e._rotateTransform.centerPoint.y=46,e._rotateTransform.set(28),e._scaleTransform.set(1.15,1.15),e.reapplyTransforms(),t.current=e},()=>s),()=>{s=!0,r.removeEventListener(`pointermove`,a),r.removeEventListener(`pointerleave`,o),t.current&&t.current.destroy(),i.remove()}},[]),on(()=>{let r=t.current,a=e.current,o=n.current;if(!r||!r.element||!a)return;let s=`—`,c=`—`;if(o){let e=a.getBoundingClientRect();s=`${(o.x-e.left).toFixed(0)}, ${(o.y-e.top).toFixed(0)}`;try{let e=r.fromGlobalToLocal(new DOMPoint(o.x,o.y));c=`${e.x.toFixed(0)}, ${e.y.toFixed(0)}`}catch{}}i(an({global:s,local:c,rot:`${r.globalRotation.toFixed(0)}°`}))}),(0,I.jsxs)(`div`,{className:`cm-api-demo`,children:[(0,I.jsx)(`div`,{className:`cm-api-stage`,ref:e,children:(0,I.jsxs)(`span`,{className:`hint mono`,children:[`move the pointer — the card is θ `,r.rot??`28°`]})}),(0,I.jsxs)(`div`,{className:`cm-api-readout mono`,children:[(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`global`}),(0,I.jsx)(`b`,{children:r.global??`—`})]}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`fromGlobalToLocal`}),(0,I.jsx)(`b`,{className:`sig`,children:r.local??`—`})]})]})]})}function Bn(){let e=(0,_.useRef)(null),t=(0,_.useRef)(null),n=(0,_.useRef)(null),[r,i]=(0,_.useState)({});(0,_.useEffect)(()=>{let r=e.current,i=B(`div`,`api-card`);i.innerHTML=`<b class="mono">STACK</b><i class="cx"></i><i class="cy"></i>`,r.appendChild(i);let a=!1;return bn(async()=>{let e=await gn(i);if(a){e.destroy();return}e._translateTransform.set(r.clientWidth/2-46,r.clientHeight/2-46),e.reapplyTransforms();let o=new st,s=new at,c=new tt;o.add(s),o.add(c),i.renderTransform=o,n.current={rotate:c,scale:s},t.current=e},()=>a),()=>{a=!0,t.current&&t.current.destroy(),i.remove()}},[]);let a=e=>()=>{let r=t.current,i=n.current;!r||!i||(e(i),r.reapplyTransforms())};return on(()=>{let e=t.current,r=n.current;!e||!e.elementMatrix||!r||i(an({dr:`${r.rotate.angle.toFixed(0)}°`,ds:`${r.scale.x.toFixed(2)}×`,matrix:e.elementMatrix}))}),(0,I.jsxs)(`div`,{className:`cm-api-demo`,children:[(0,I.jsx)(`div`,{className:`cm-api-stage`,ref:e,children:(0,I.jsxs)(`div`,{className:`cm-api-tools`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:a(e=>e.rotate.set(e.rotate.angle+15)),children:`Δθ +15°`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:a(e=>e.scale.set(e.scale.x*1.15,e.scale.y*1.15)),children:`×1.15`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:a(e=>e.scale.set(e.scale.x/1.15,e.scale.y/1.15)),children:`÷1.15`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>{let e=t.current;e&&(e.complete(),e.reapplyTransforms())},children:`complete()`})]})}),(0,I.jsxs)(`div`,{className:`cm-api-readout mono`,children:[(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`render Δθ`}),(0,I.jsx)(`b`,{children:r.dr??`—`})]}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`render Δs`}),(0,I.jsx)(`b`,{children:r.ds??`—`})]}),(0,I.jsx)(`span`,{className:`wide`,children:(0,I.jsx)(tn,{m:r.matrix})})]})]})}var Vn=[{title:`Hold something`,rows:[[`interact(element, options)`,`A Transformer plus input handling: pan, pinch, rotate, wheel zoom at the cursor, alt+wheel rotation — mouse, touch and pen. Options: pan, pinch, rotate, callback, enabled, debug.`],[`bind(element, callback?)`,`Transform state only, no input handling — for programmatic motion and custom input.`],[`transformer.complete()`,`Folds the volatile render layer into the committed transform, exactly.`],[`transformer.destroy()`,`Fully reversible: listeners, expandos and imposed styles all removed.`]],demo:(0,I.jsx)(Rn,{})},{title:`Convert coordinates`,rows:[[`fromGlobalToLocal(point)`,`Client coordinates into this element’s local space, through every ancestor transform, layout offset, scroll and SVG viewBox on the way.`],[`fromLocalToGlobal(point)`,`The exact inverse.`],[`fromGlobalToLocalDelta(point)`,`Converts a vector rather than a point: translation cancels by construction, only the linear part applies.`],[`localScale · globalScale`,`Scale for this element alone, or accumulated down the chain.`],[`localRotation · globalRotation`,`The same, in degrees.`]],demo:(0,I.jsx)(zn,{})},{title:`Compose transforms`,rows:[[`element.renderTransform`,`Any TransformGroup of public primitives — TranslateTransform, RotateTransform, ScaleTransform, SkewTransform — composed in front of the committed stack every frame.`],[`transformer.reapplyTransforms()`,`Recomposes the matrix and schedules the single CSS write for the next frame.`],[`matrix.decompose(m)`,`Splits any matrix into translate, rotation, scaleX, scaleY (signed) and skewX — idempotent, so folding never drifts.`]],demo:(0,I.jsx)(Bn,{})},{title:`Manage a scene`,rows:[[`new TransformScene()`,`A managed hierarchy: members declare their parent, so conversions never walk the DOM — and layout is measured once, not per conversion.`],[`scene.add / scene.interact(el, { parent })`,`The managed equivalents of bind() and interact(). Parents before children.`],[`scene.refreshLayout()`,`Re-measures every member, root first. The one obligation of managed mode: call it when something outside the scene moves.`],[`scene.invalidateLayout()`,`Marks layout stale without measuring; the next conversion that needs it triggers one refresh.`],[`scene.destroy()`,`Destroys every member, leaf first.`]],code:`const scene = new TransformScene();
const root = await scene.add(worldEl);
const card = await scene.interact(cardEl, { parent: root });

card.fromLocalToGlobal(new DOMPoint(0, 0));   // pure arithmetic
window.addEventListener('resize', () => scene.refreshLayout());`},{title:`React`,rows:[[`<Transformable as options onTransformer ref>`,`The declarative component. Keyed updates, refs and StrictMode lifecycle handled; nest them inside a scene provider and they nest in the scene.`],[`useInteract(ref, options)`,`Bind interaction to your own markup: { transformer, ready }, cleanup included.`],[`<TransformSceneProvider onScene>`,`Owns a managed TransformScene and shares it through context.`]],code:`import { Transformable, TransformSceneProvider }
    from 'transformer.js/react';

<TransformSceneProvider>
    <Transformable className="frame">
        <Transformable className="card">
            drag me — I live in my parent's space
        </Transformable>
    </Transformable>
</TransformSceneProvider>`}];function Hn(){return Vn.map((e,t)=>(0,I.jsxs)(`div`,{className:`cm-api-cluster`,"data-flip":t%2==1,children:[(0,I.jsxs)(`div`,{className:`cm-api-ref`,children:[(0,I.jsx)(`h3`,{children:e.title}),(0,I.jsx)(`dl`,{children:e.rows.map(([e,t])=>(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`dt`,{className:`mono`,children:e}),(0,I.jsx)(`dd`,{children:t})]},e))})]}),(0,I.jsx)(`div`,{className:`cm-api-side`,children:e.demo||(0,I.jsx)(Gt,{code:e.code,label:`example`})})]},e.title))}function Un(){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`section`,{className:`cm-masthead-band`,children:(0,I.jsx)(`div`,{className:`cm-page`,children:(0,I.jsxs)(`div`,{className:`cm-masthead-grid`,children:[(0,I.jsxs)(`div`,{className:`cm-masthead-copy`,children:[(0,I.jsx)(`div`,{className:`cm-eyebrow label`,children:`Dependency-free 2D geometry`}),(0,I.jsxs)(`h1`,{className:`cm-product`,children:[(0,I.jsx)(Kt,{size:54}),(0,I.jsxs)(`span`,{children:[`transformer`,(0,I.jsx)(`em`,{children:`.js`})]})]}),(0,I.jsx)(`p`,{className:`cm-lede`,children:`Pan, rotate and scale HTML or SVG objects — nested to any depth, with gesture pivots and coordinate conversions that stay exact through every parent transform.`}),(0,I.jsxs)(`div`,{className:`cm-cta`,children:[(0,I.jsx)(`a`,{className:`cm-btn-primary`,href:`#/examples/gestures`,children:`Open the demos`}),(0,I.jsx)(`button`,{className:`cm-btn-ghost`,onClick:()=>{let e=document.getElementById(`api`);e&&e.scrollIntoView({behavior:`smooth`})},children:`API reference`})]}),(0,I.jsx)(An,{}),(0,I.jsxs)(`div`,{className:`cm-meta mono`,children:[`v`,pt.version,` · MIT · Pointer Events · DOMMatrix`]})]}),(0,I.jsx)(jn,{})]})})}),(0,I.jsx)(`section`,{className:`cm-metrics-band`,children:(0,I.jsx)(`div`,{className:`cm-page`,children:(0,I.jsx)(Fn,{})})}),(0,I.jsxs)(`div`,{className:`cm-page`,children:[(0,I.jsx)(Mn,{kicker:`§1`,title:`What it does`,children:(0,I.jsx)(Ln,{})}),(0,I.jsxs)(Mn,{kicker:`§2`,title:`Examples`,lede:`Every demo is a real scene driven by the library, and every one shows its own source.`,children:[(0,I.jsx)(Nn,{groupId:`examples`}),(0,I.jsx)(`h3`,{className:`cm-subhead`,children:`Semantic zoom`}),(0,I.jsx)(Nn,{groupId:`semantic`})]}),(0,I.jsx)(Mn,{kicker:`§3`,title:`React`,lede:`First-class bindings under transformer.js/react — 2 kB, React as an optional peer, the core untouched.`,children:(0,I.jsxs)(`div`,{className:`cm-react-intro`,children:[(0,I.jsx)(Gt,{label:`app.jsx`,code:`import { Transformable } from 'transformer.js/react';

export function Board() {
    return (
        <Transformable className="board">
            <Transformable className="card">tilt the board,
                then drag me</Transformable>
        </Transformable>
    );
}`}),(0,I.jsx)(Nn,{groupId:`react`})]})}),(0,I.jsx)(`div`,{id:`api`,children:(0,I.jsx)(Mn,{kicker:`§4`,title:`API reference`,lede:`Five clusters cover the whole surface. The examples beside them are live — the readouts come from the library, not from copy.`,children:(0,I.jsx)(Hn,{})})})]}),(0,I.jsx)($t,{})]})}var Wn=`import { useEffect, useRef, useState } from 'react';
import { TransformScene, bind, interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import './cluster-d.css';

import ownSource from './Lab.jsx?raw';

/**
 * 01 · Transform Lab.
 *
 * The inspection instrument for the whole library: a mixed HTML/SVG hierarchy on the
 * bench, a tree to pick any node, and readouts that are all computed from the live
 * transformers — decomposed pose, composed matrix, gesture pivot, local against
 * global. Two destructive-sounding instruments are the honest ones: a drift meter
 * that decomposes and recomposes the selection ten thousand times, and a benchmark
 * that times fromLocalToGlobal in observed mode against a managed TransformScene.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function svg(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    return node;
}

/** A patent-drawing gear: alternating tooth radii around a hub. */
function gearPoints(cx, cy, inner, outer, teeth) {
    const pts = [];
    const steps = teeth * 2;
    for (let i = 0; i < steps; i++) {
        const r = i % 2 ? inner : outer;
        const a = (i / steps) * Math.PI * 2;
        pts.push(\`\${(cx + Math.cos(a) * r).toFixed(2)},\${(cy + Math.sin(a) * r).toFixed(2)}\`);
    }
    return pts.join(' ');
}

const TREE = [
    { id: 'plateA', label: 'plate A', kind: 'html div', depth: 0 },
    { id: 'asm', label: 'assembly', kind: 'svg g', depth: 1 },
    { id: 'rotor', label: 'rotor', kind: 'svg g', depth: 2 },
    { id: 'plateB', label: 'plate B', kind: 'html div', depth: 0 },
    { id: 'gauge', label: 'gauge', kind: 'svg g', depth: 1 }
];

export function Lab({ page }) {
    const stageRef = useRef(null);
    const nodesRef = useRef({});
    const [selected, setSelected] = useState('rotor');
    const [live, setLive] = useState({});
    const [drift, setDrift] = useState(null);
    const [bench, setBench] = useState(null);

    useEffect(() => {
        const stage = stageRef.current;

        /* ---- plate A: an HTML plate carrying an SVG drawing ----------------- */

        const plateA = el('div', 'lab-plate');
        plateA.dataset.labId = 'plateA';
        plateA.innerHTML = '<b>PLATE A</b><span>html · svg viewBox 120×90 at 2.1×</span>';

        const svgA = svg('svg', { viewBox: '0 0 120 90', width: 252, height: 189 });
        plateA.appendChild(svgA);

        // The assembly group is itself a transformer: its layout affine carries the
        // viewBox scale (2.1 user units to px), which is exactly what the probe and
        // the conversions have to see through.
        const asm = svg('g', { class: 'lab-g' });
        asm.dataset.labId = 'asm';
        asm.append(
            svg('rect', { class: 'lab-frame', x: 0, y: 0, width: 80, height: 60, rx: 2 }),
            svg('polygon', { class: 'lab-stroke', points: gearPoints(24, 34, 10, 14.5, 9) }),
            svg('circle', { class: 'lab-stroke', cx: 24, cy: 34, r: 4.5 }),
            svg('line', { class: 'lab-tick', x1: 24, y1: 34, x2: 52, y2: 30 })
        );
        const asmLabel = svg('text', { x: 4, y: 8, 'font-size': 5 });
        asmLabel.textContent = 'ASSEMBLY G1';
        asm.appendChild(asmLabel);

        // Third level: a rotor group nested inside the assembly group.
        const rotor = svg('g', { class: 'lab-g' });
        rotor.dataset.labId = 'rotor';
        rotor.append(
            svg('circle', { class: 'lab-frame', cx: 0, cy: 0, r: 13 }),
            svg('line', { class: 'lab-stroke', x1: -11, y1: 0, x2: 11, y2: 0 }),
            svg('line', { class: 'lab-stroke', x1: 0, y1: -11, x2: 0, y2: 11 }),
            svg('line', { class: 'lab-stroke', x1: -7.8, y1: -7.8, x2: 7.8, y2: 7.8 }),
            svg('circle', { class: 'lab-jewel', cx: 0, cy: 0, r: 1.7 })
        );
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            rotor.appendChild(svg('line', {
                class: 'lab-tick',
                x1: Math.cos(a) * 13, y1: Math.sin(a) * 13,
                x2: Math.cos(a) * 15.5, y2: Math.sin(a) * 15.5
            }));
        }
        const rotorLabel = svg('text', { x: -8, y: 21, 'font-size': 4 });
        rotorLabel.textContent = 'ROTOR';
        rotor.appendChild(rotorLabel);
        asm.appendChild(rotor);
        svgA.appendChild(asm);

        /* ---- plate B: a second carrier with a gauge group -------------------- */

        const plateB = el('div', 'lab-plate');
        plateB.dataset.labId = 'plateB';
        plateB.innerHTML = '<b>PLATE B</b><span>html · svg viewBox 100×70 at 2.1×</span>';

        const svgB = svg('svg', { viewBox: '0 0 100 70', width: 210, height: 147 });
        plateB.appendChild(svgB);

        const gauge = svg('g', { class: 'lab-g' });
        gauge.dataset.labId = 'gauge';
        gauge.append(
            svg('circle', { class: 'lab-frame', cx: 30, cy: 26, r: 19 }),
            svg('line', { class: 'lab-stroke', x1: 30, y1: 26, x2: 41, y2: 15 }),
            svg('circle', { class: 'lab-jewel', cx: 30, cy: 26, r: 1.5 })
        );
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * (0.75 + (i / 10) * 1.5);
            gauge.appendChild(svg('line', {
                class: 'lab-tick',
                x1: 30 + Math.cos(a) * 15.5, y1: 26 + Math.sin(a) * 15.5,
                x2: 30 + Math.cos(a) * 19, y2: 26 + Math.sin(a) * 19
            }));
        }
        const gaugeLabel = svg('text', { x: 18, y: 52, 'font-size': 4.5 });
        gaugeLabel.textContent = 'GAUGE';
        gauge.appendChild(gaugeLabel);
        svgB.appendChild(gauge);

        stage.append(plateA, plateB);

        // Stage-side selection: whatever carries a lab id under the pointer wins,
        // innermost first — the same rule interact() uses for gestures.
        const onSelect = (event) => {
            let node = event.target;
            while (node && node !== stage) {
                if (node.dataset && node.dataset.labId) {
                    setSelected(node.dataset.labId);
                    return;
                }
                node = node.parentElement;
            }
        };
        stage.addEventListener('pointerdown', onSelect, true);

        const pose = (t, x, y, deg, s) => {
            t._translateTransform.set(x, y);
            t._rotateTransform.set(deg);
            t._scaleTransform.set(s, s);
            t.reapplyTransforms();
        };

        let disposed = false;
        boot(async () => {
            const [tA, tAsm, tRot, tB, tG] = await Promise.all([
                interact(plateA), interact(asm), interact(rotor),
                interact(plateB), interact(gauge)
            ]);
            if (disposed) {
                [tA, tAsm, tRot, tB, tG].forEach((t) => t.destroy());
                return;
            }
            nodesRef.current = { plateA: tA, asm: tAsm, rotor: tRot, plateB: tB, gauge: tG };

            const w = stage.clientWidth, h = stage.clientHeight;
            pose(tA, Math.max(24, w * 0.12), Math.max(20, h * 0.1), -7, 1.06);
            pose(tB, w * 0.55, h * 0.46, 6, 0.94);
            // Group poses are in SVG user units, not px — the viewBox maps them.
            pose(tAsm, 8, 12, 9, 0.95);
            pose(tRot, 54, 32, 28, 1);
            pose(tG, 10, 4, -14, 1.05);
        }, () => disposed);

        return () => {
            disposed = true;
            stage.removeEventListener('pointerdown', onSelect, true);
            Object.values(nodesRef.current).forEach((t) => t && t.element && t.destroy());
            nodesRef.current = {};
            plateA.remove();
            plateB.remove();
        };
    }, []);

    // Selection highlight lives on the elements so it survives their transforms.
    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        stage.querySelectorAll('[data-lab-id]').forEach((node) => {
            node.classList.toggle('lab-node-selected', node.dataset.labId === selected);
        });
    }, [selected]);

    useTicker(() => {
        const t = nodesRef.current[selected];
        if (!t || !t.element || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        const pivot = t.element.rotateTransform;
        setLive(ifChanged({
            translate: \`\${d.translateX.toFixed(1)}, \${d.translateY.toFixed(1)}\`,
            pivot: pivot
                ? \`\${pivot.centerPoint.x.toFixed(1)}, \${pivot.centerPoint.y.toFixed(1)}\`
                : '—',
            lrot: \`\${t.localRotation.toFixed(2)}°\`,
            grot: \`\${t.globalRotation.toFixed(2)}°\`,
            lscale: t.localScale.x.toFixed(3),
            gscale: t.globalScale.x.toFixed(3),
            matrix: t.elementMatrix
        }));
    });

    /**
     * The drift meter. Ten thousand decompose/recompose round trips on the live
     * selection: refreshTransforms decomposes the composed matrix back into the four
     * committed primitives, reapplyTransforms(false) recomposes them without touching
     * the DOM. Any disagreement between the two accumulates — this measures it.
     */
    const runDrift = () => {
        const t = nodesRef.current[selected];
        if (!t || !t.element) return;

        t.reapplyTransforms(false);
        const base = t.elementAffine.slice();

        const cycles = 10000;
        const started = performance.now();
        for (let i = 0; i < cycles; i++) {
            t.refreshTransforms(t.elementMatrix);
            t.reapplyTransforms(false);
        }
        const ms = performance.now() - started;

        const after = t.elementAffine;
        let worst = 0;
        for (let i = 0; i < 6; i++) {
            worst = Math.max(worst, Math.abs(after[i] - base[i]));
        }
        // Displacement of a point 1000px from the origin, mapped through the delta of
        // the two matrices — component drift expressed as something visible.
        const da = after[0] - base[0], db = after[1] - base[1];
        const dc = after[2] - base[2], dd = after[3] - base[3];
        const de = after[4] - base[4], df = after[5] - base[5];
        const err = (x, y) => Math.hypot(da * x + dc * y + de, db * x + dd * y + df);
        const px = Math.max(err(1000, 0), err(0, 1000));

        // Re-sync the DOM with whatever (invisibly small) state the loop left behind.
        t.reapplyTransforms();

        setDrift({
            node: selected,
            worst: worst === 0 ? '0 (exact)' : worst.toExponential(2),
            px: px === 0 ? '0 (exact)' : px.toExponential(2),
            ms: \`\${ms.toFixed(1)} ms\`
        });
    };

    /**
     * Observed vs managed. Builds each structure twice — once plain bound (the
     * hierarchy is discovered by walking the DOM, layout re-measured per call) and
     * once inside a TransformScene with parents declared — then times
     * fromLocalToGlobal on the leaf. Median of 7 runs × 700 calls after warm-up;
     * nothing here is precomputed or cached across modes.
     */
    const runBench = async () => {
        if (bench && bench.running) return;
        setBench({ running: true });

        const stage = stageRef.current;
        const host = el('div', 'lab-bench-host');
        stage.appendChild(host);
        const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
        const probe = new DOMPoint(7, 11);

        const measure = (leaf) => {
            for (let i = 0; i < 300; i++) leaf.fromLocalToGlobal(probe);
            const runs = [];
            for (let r = 0; r < 7; r++) {
                const start = performance.now();
                for (let i = 0; i < 700; i++) leaf.fromLocalToGlobal(probe);
                runs.push(((performance.now() - start) * 1000) / 700);
            }
            runs.sort((a, b) => a - b);
            return runs[3];
        };

        // Non-identity poses so the compositions are real work, not identities.
        const poseBench = (t, i) => {
            t._rotateTransform.set(((i * 7) % 26) - 13);
            t._scaleTransform.set(1.02, 1.02);
            t._translateTransform.set(3 + (i % 5), 2 + (i % 3));
        };

        const buildWide = () => {
            const root = el('div', '', 'position:absolute;left:4px;top:4px;width:420px;height:320px;');
            const children = [];
            for (let i = 0; i < 150; i++) {
                const c = el('div', '',
                    \`position:absolute;left:\${(i % 15) * 26}px;top:\${Math.floor(i / 15) * 30}px;width:14px;height:14px;\`);
                root.appendChild(c);
                children.push(c);
            }
            host.appendChild(root);
            return { root, children };
        };

        const buildDeep = () => {
            const chain = [];
            let parent = host;
            for (let i = 0; i < 16; i++) {
                const c = el('div', '',
                    \`position:absolute;left:7px;top:6px;width:\${400 - i * 20}px;height:\${340 - i * 18}px;\`);
                parent.appendChild(c);
                chain.push(c);
                parent = c;
            }
            return chain;
        };

        const results = {};
        try {
            {
                const { root, children } = buildWide();
                const rootT = await bind(root);
                const ts = await Promise.all(children.map((c) => bind(c)));
                poseBench(rootT, 0);
                ts.forEach(poseBench);
                results.wideObserved = measure(ts[ts.length - 1]);
                ts.forEach((t) => t.destroy());
                rootT.destroy();
                root.remove();
                await nextFrame();
            }
            {
                const { root, children } = buildWide();
                const scene = new TransformScene();
                const rootT = await scene.add(root);
                const ts = await Promise.all(children.map((c) => scene.add(c, { parent: rootT })));
                poseBench(rootT, 0);
                ts.forEach(poseBench);
                results.wideManaged = measure(ts[ts.length - 1]);
                scene.destroy();
                root.remove();
                await nextFrame();
            }
            {
                const chain = buildDeep();
                const ts = [];
                for (const c of chain) ts.push(await bind(c));
                ts.forEach(poseBench);
                results.deepObserved = measure(ts[ts.length - 1]);
                for (let i = ts.length - 1; i >= 0; i--) ts[i].destroy();
                chain[0].remove();
                await nextFrame();
            }
            {
                const chain = buildDeep();
                const scene = new TransformScene();
                const ts = [];
                let parentT = null;
                for (const c of chain) {
                    parentT = await scene.add(c, parentT ? { parent: parentT } : {});
                    ts.push(parentT);
                }
                ts.forEach(poseBench);
                results.deepManaged = measure(ts[ts.length - 1]);
                scene.destroy();
                chain[0].remove();
            }
            setBench({ done: true, ...results });
        } catch (error) {
            setBench({ error: String(error && error.message || error) });
        } finally {
            host.remove();
        }
    };

    const us = (v) => (v === undefined ? '—' : \`\${v.toFixed(2)} µs\`);
    const gain = (a, b) => (a && b ? \`×\${(a / b).toFixed(1)}\` : '—');

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Lab.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Hierarchy</h4>
                        <p className="cm-note">
                            Three levels: HTML plates carry SVG drawings whose groups are
                            transformers too. Click a node here or on the stage; drag,
                            wheel-zoom or alt-wheel any of them. The stage crosshair reads
                            the pointer in the local space of whatever it hovers.
                        </p>
                        <div className="lab-tree" style={{ marginTop: 8 }}>
                            {TREE.map((n) => (
                                <button key={n.id} data-active={selected === n.id}
                                    style={{ marginLeft: n.depth * 14 }}
                                    onClick={() => setSelected(n.id)}>
                                    {n.depth > 0 ? '└ ' : ''}{n.label}
                                    <span className="k">{n.kind}</span>
                                </button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Selection</h4>
                        <Readout rows={[
                            ['node', selected, true],
                            ['translate', live.translate ?? '—'],
                            ['pivot (local)', live.pivot ?? '—']
                        ]} />
                        <table className="lab-lg">
                            <thead>
                                <tr><th></th><th>local</th><th>global</th></tr>
                            </thead>
                            <tbody>
                                <tr><th>rotation</th><td>{live.lrot ?? '—'}</td><td>{live.grot ?? '—'}</td></tr>
                                <tr><th>scale</th><td>{live.lscale ?? '—'}</td><td>{live.gscale ?? '—'}</td></tr>
                            </tbody>
                        </table>
                        <MatrixPlate m={live.matrix} />
                    </section>
                    <section>
                        <h4>Numerical drift</h4>
                        <p className="cm-note">
                            Runs 10,000 decompose/recompose cycles on the selection —
                            refreshTransforms(elementMatrix) then reapplyTransforms(false) —
                            and reports the worst matrix-component drift, and what that
                            drift does to a point 1000 px out.
                        </p>
                        <div className="cm-controls" style={{ margin: '8px 0' }}>
                            <button className="cm-btn" onClick={runDrift}>run 10,000 cycles</button>
                        </div>
                        <Readout rows={[
                            ['cycles', drift ? \`10000 on \${drift.node}\` : '—'],
                            ['worst Δ component', drift ? drift.worst : '—', true],
                            ['drift @ r=1000', drift ? \`\${drift.px} px\` : '—', true],
                            ['elapsed', drift ? drift.ms : '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Observed vs managed</h4>
                        <p className="cm-note">
                            Builds two off-screen structures twice each — WIDE (150
                            siblings, depth 2) and DEEP (a chain of 16) — plain bound
                            (observed) and in a TransformScene with parents declared
                            (managed) — then times fromLocalToGlobal on the leaf. Median
                            of 7 × 700 calls after warm-up, measured now, on this machine.
                        </p>
                        <div className="cm-controls" style={{ margin: '8px 0' }}>
                            <button className="cm-btn" onClick={runBench}>
                                {bench && bench.running ? 'running…' : 'run benchmark'}
                            </button>
                        </div>
                        {bench && bench.error && <p className="cm-warn">{bench.error}</p>}
                        {bench && bench.done && (
                            <table className="lab-bench">
                                <thead>
                                    <tr><th>structure</th><th>observed</th><th>managed</th><th>gain</th></tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>wide 150 · d2</td>
                                        <td>{us(bench.wideObserved)}</td>
                                        <td>{us(bench.wideManaged)}</td>
                                        <td className="g">{gain(bench.wideObserved, bench.wideManaged)}</td>
                                    </tr>
                                    <tr>
                                        <td>deep chain 16</td>
                                        <td>{us(bench.deepObserved)}</td>
                                        <td>{us(bench.deepManaged)}</td>
                                        <td className="g">{gain(bench.deepObserved, bench.deepManaged)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        )}
                    </section>
                </>
            }
            docs={
                <>
                    <Band label="01 / Transform Lab" title="Coordinate spaces on the bench" accent={page.accent}>
                        <p>
                            The specimen is deliberately mixed: an HTML plate is a transformer,
                            the SVG drawing it carries maps user units to pixels through its{' '}
                            <code>viewBox</code>, and groups inside that drawing are
                            transformers again. Between any two transformers sits a <b>layout
                            affine</b> — for HTML a pure translation (offsets, margins,
                            scroll), for SVG a real scale, because a 120-unit viewBox rendered
                            at 252 px multiplies everything below it by 2.1. Every conversion
                            the library does composes those layout affines with the transforms;
                            the crosshair probe on the stage is <code>fromGlobalToLocal</code>{' '}
                            reading the pointer through that whole chain, live.
                        </p>
                        <p>
                            The local/global split in the rail is the practical payoff. The
                            rotor may hold a modest 28° of its own, but its <b>global</b>{' '}
                            rotation folds in the assembly's 9° and the plate's −7°, and its
                            global scale folds in the plate's scale <em>and</em> the viewBox
                            factor. Pivots follow the same rule: a gesture's centre arrives in
                            client pixels and is latched in the element's local space
                            (<code>pivot</code> in the rail), which is why rotating a group inside a
                            rotated, scaled plate still orbits the point under your fingers.
                        </p>
                    </Band>
                    <Band label="01 / Instruments" title="Drift, and the price of walking the DOM" accent={page.accent}>
                        <p>
                            The drift meter is the honesty check. Every gesture end decomposes
                            the composed matrix back into translate·rotate·scale·skew and every
                            frame recomposes them, so if that round trip were even slightly
                            lossy, error would compound with use. Ten thousand cycles amplify
                            whatever loss exists to measurable size; the readout reports the
                            worst matrix component drift and its effect on a point 1000 px from
                            the origin. The values are computed from the live matrices at the
                            moment you press the button — typically at the level of float64
                            round-off, i.e. sub-nanometre at screen scale.
                        </p>
                        <p>
                            The benchmark explains managed scenes better than any prose. In
                            observed mode the transform hierarchy IS the DOM: every conversion
                            walks parent elements to find ancestors, and re-measures layout on
                            the way — <code>offsetLeft</code>, computed styles, scroll offsets —
                            because nothing announces that an ancestor moved. A{' '}
                            <code>TransformScene</code> removes exactly those two costs:
                            members declare their parent, so no conversion walks the DOM, and
                            layout is measured once at registration (and again only on an
                            explicit <code>refreshLayout()</code>), so no conversion reads
                            geometry. The deep chain shows it most clearly — sixteen levels of
                            walking and re-measuring per call against a pointer-chase through
                            sixteen declared parents and a cache check.
                        </p>
                    </Band>
                </>
            }
        />
    );
}
`,Gn=`http://www.w3.org/2000/svg`;function Kn(e,t={}){let n=document.createElementNS(Gn,e);for(let e in t)n.setAttribute(e,t[e]);return n}function qn(e,t,n,r,i){let a=[],o=i*2;for(let i=0;i<o;i++){let s=i%2?n:r,c=i/o*Math.PI*2;a.push(`${(e+Math.cos(c)*s).toFixed(2)},${(t+Math.sin(c)*s).toFixed(2)}`)}return a.join(` `)}var Jn=[{id:`plateA`,label:`plate A`,kind:`html div`,depth:0},{id:`asm`,label:`assembly`,kind:`svg g`,depth:1},{id:`rotor`,label:`rotor`,kind:`svg g`,depth:2},{id:`plateB`,label:`plate B`,kind:`html div`,depth:0},{id:`gauge`,label:`gauge`,kind:`svg g`,depth:1}];function Yn({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)({}),[r,i]=(0,_.useState)(`rotor`),[a,o]=(0,_.useState)({}),[s,c]=(0,_.useState)(null),[l,u]=(0,_.useState)(null);(0,_.useEffect)(()=>{let e=t.current,r=B(`div`,`lab-plate`);r.dataset.labId=`plateA`,r.innerHTML=`<b>PLATE A</b><span>html · svg viewBox 120×90 at 2.1×</span>`;let a=Kn(`svg`,{viewBox:`0 0 120 90`,width:252,height:189});r.appendChild(a);let o=Kn(`g`,{class:`lab-g`});o.dataset.labId=`asm`,o.append(Kn(`rect`,{class:`lab-frame`,x:0,y:0,width:80,height:60,rx:2}),Kn(`polygon`,{class:`lab-stroke`,points:qn(24,34,10,14.5,9)}),Kn(`circle`,{class:`lab-stroke`,cx:24,cy:34,r:4.5}),Kn(`line`,{class:`lab-tick`,x1:24,y1:34,x2:52,y2:30}));let s=Kn(`text`,{x:4,y:8,"font-size":5});s.textContent=`ASSEMBLY G1`,o.appendChild(s);let c=Kn(`g`,{class:`lab-g`});c.dataset.labId=`rotor`,c.append(Kn(`circle`,{class:`lab-frame`,cx:0,cy:0,r:13}),Kn(`line`,{class:`lab-stroke`,x1:-11,y1:0,x2:11,y2:0}),Kn(`line`,{class:`lab-stroke`,x1:0,y1:-11,x2:0,y2:11}),Kn(`line`,{class:`lab-stroke`,x1:-7.8,y1:-7.8,x2:7.8,y2:7.8}),Kn(`circle`,{class:`lab-jewel`,cx:0,cy:0,r:1.7}));for(let e=0;e<12;e++){let t=e/12*Math.PI*2;c.appendChild(Kn(`line`,{class:`lab-tick`,x1:Math.cos(t)*13,y1:Math.sin(t)*13,x2:Math.cos(t)*15.5,y2:Math.sin(t)*15.5}))}let l=Kn(`text`,{x:-8,y:21,"font-size":4});l.textContent=`ROTOR`,c.appendChild(l),o.appendChild(c),a.appendChild(o);let u=B(`div`,`lab-plate`);u.dataset.labId=`plateB`,u.innerHTML=`<b>PLATE B</b><span>html · svg viewBox 100×70 at 2.1×</span>`;let d=Kn(`svg`,{viewBox:`0 0 100 70`,width:210,height:147});u.appendChild(d);let f=Kn(`g`,{class:`lab-g`});f.dataset.labId=`gauge`,f.append(Kn(`circle`,{class:`lab-frame`,cx:30,cy:26,r:19}),Kn(`line`,{class:`lab-stroke`,x1:30,y1:26,x2:41,y2:15}),Kn(`circle`,{class:`lab-jewel`,cx:30,cy:26,r:1.5}));for(let e=0;e<=10;e++){let t=Math.PI*(.75+e/10*1.5);f.appendChild(Kn(`line`,{class:`lab-tick`,x1:30+Math.cos(t)*15.5,y1:26+Math.sin(t)*15.5,x2:30+Math.cos(t)*19,y2:26+Math.sin(t)*19}))}let p=Kn(`text`,{x:18,y:52,"font-size":4.5});p.textContent=`GAUGE`,f.appendChild(p),d.appendChild(f),e.append(r,u);let m=t=>{let n=t.target;for(;n&&n!==e;){if(n.dataset&&n.dataset.labId){i(n.dataset.labId);return}n=n.parentElement}};e.addEventListener(`pointerdown`,m,!0);let h=(e,t,n,r,i)=>{e._translateTransform.set(t,n),e._rotateTransform.set(r),e._scaleTransform.set(i,i),e.reapplyTransforms()},g=!1;return bn(async()=>{let[t,i,a,s,l]=await Promise.all([z(r),z(o),z(c),z(u),z(f)]);if(g){[t,i,a,s,l].forEach(e=>e.destroy());return}n.current={plateA:t,asm:i,rotor:a,plateB:s,gauge:l};let d=e.clientWidth,p=e.clientHeight;h(t,Math.max(24,d*.12),Math.max(20,p*.1),-7,1.06),h(s,d*.55,p*.46,6,.94),h(i,8,12,9,.95),h(a,54,32,28,1),h(l,10,4,-14,1.05)},()=>g),()=>{g=!0,e.removeEventListener(`pointerdown`,m,!0),Object.values(n.current).forEach(e=>e&&e.element&&e.destroy()),n.current={},r.remove(),u.remove()}},[]),(0,_.useEffect)(()=>{let e=t.current;e&&e.querySelectorAll(`[data-lab-id]`).forEach(e=>{e.classList.toggle(`lab-node-selected`,e.dataset.labId===r)})},[r]),on(()=>{let e=n.current[r];if(!e||!e.element||!e.elementMatrix)return;let t=Re(e.elementMatrix),i=e.element.rotateTransform;o(an({translate:`${t.translateX.toFixed(1)}, ${t.translateY.toFixed(1)}`,pivot:i?`${i.centerPoint.x.toFixed(1)}, ${i.centerPoint.y.toFixed(1)}`:`—`,lrot:`${e.localRotation.toFixed(2)}°`,grot:`${e.globalRotation.toFixed(2)}°`,lscale:e.localScale.x.toFixed(3),gscale:e.globalScale.x.toFixed(3),matrix:e.elementMatrix}))});let d=()=>{let e=n.current[r];if(!e||!e.element)return;e.reapplyTransforms(!1);let t=e.elementAffine.slice(),i=performance.now();for(let t=0;t<1e4;t++)e.refreshTransforms(e.elementMatrix),e.reapplyTransforms(!1);let a=performance.now()-i,o=e.elementAffine,s=0;for(let e=0;e<6;e++)s=Math.max(s,Math.abs(o[e]-t[e]));let l=o[0]-t[0],u=o[1]-t[1],d=o[2]-t[2],f=o[3]-t[3],p=o[4]-t[4],m=o[5]-t[5],h=(e,t)=>Math.hypot(l*e+d*t+p,u*e+f*t+m),g=Math.max(h(1e3,0),h(0,1e3));e.reapplyTransforms(),c({node:r,worst:s===0?`0 (exact)`:s.toExponential(2),px:g===0?`0 (exact)`:g.toExponential(2),ms:`${a.toFixed(1)} ms`})},f=async()=>{if(l&&l.running)return;u({running:!0});let e=t.current,n=B(`div`,`lab-bench-host`);e.appendChild(n);let r=()=>new Promise(e=>requestAnimationFrame(e)),i=new DOMPoint(7,11),a=e=>{for(let t=0;t<300;t++)e.fromLocalToGlobal(i);let t=[];for(let n=0;n<7;n++){let n=performance.now();for(let t=0;t<700;t++)e.fromLocalToGlobal(i);t.push((performance.now()-n)*1e3/700)}return t.sort((e,t)=>e-t),t[3]},o=(e,t)=>{e._rotateTransform.set(t*7%26-13),e._scaleTransform.set(1.02,1.02),e._translateTransform.set(3+t%5,2+t%3)},s=()=>{let e=B(`div`,``,`position:absolute;left:4px;top:4px;width:420px;height:320px;`),t=[];for(let n=0;n<150;n++){let r=B(`div`,``,`position:absolute;left:${n%15*26}px;top:${Math.floor(n/15)*30}px;width:14px;height:14px;`);e.appendChild(r),t.push(r)}return n.appendChild(e),{root:e,children:t}},c=()=>{let e=[],t=n;for(let n=0;n<16;n++){let r=B(`div`,``,`position:absolute;left:7px;top:6px;width:${400-n*20}px;height:${340-n*18}px;`);t.appendChild(r),e.push(r),t=r}return e},d={};try{{let{root:e,children:t}=s(),n=await gn(e),i=await Promise.all(t.map(e=>gn(e)));o(n,0),i.forEach(o),d.wideObserved=a(i[i.length-1]),i.forEach(e=>e.destroy()),n.destroy(),e.remove(),await r()}{let{root:e,children:t}=s(),n=new _n,i=await n.add(e),c=await Promise.all(t.map(e=>n.add(e,{parent:i})));o(i,0),c.forEach(o),d.wideManaged=a(c[c.length-1]),n.destroy(),e.remove(),await r()}{let e=c(),t=[];for(let n of e)t.push(await gn(n));t.forEach(o),d.deepObserved=a(t[t.length-1]);for(let e=t.length-1;e>=0;e--)t[e].destroy();e[0].remove(),await r()}{let e=c(),t=new _n,n=[],r=null;for(let i of e)r=await t.add(i,r?{parent:r}:{}),n.push(r);n.forEach(o),d.deepManaged=a(n[n.length-1]),t.destroy(),e[0].remove()}u({done:!0,...d})}catch(e){u({error:String(e&&e.message||e)})}finally{n.remove()}},p=e=>e===void 0?`—`:`${e.toFixed(2)} µs`,m=(e,t)=>e&&t?`×${(e/t).toFixed(1)}`:`—`;return(0,I.jsx)(rn,{page:e,stageRef:t,source:{"Lab.jsx":Wn},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Hierarchy`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Three levels: HTML plates carry SVG drawings whose groups are transformers too. Click a node here or on the stage; drag, wheel-zoom or alt-wheel any of them. The stage crosshair reads the pointer in the local space of whatever it hovers.`}),(0,I.jsx)(`div`,{className:`lab-tree`,style:{marginTop:8},children:Jn.map(e=>(0,I.jsxs)(`button`,{"data-active":r===e.id,style:{marginLeft:e.depth*14},onClick:()=>i(e.id),children:[e.depth>0?`└ `:``,e.label,(0,I.jsx)(`span`,{className:`k`,children:e.kind})]},e.id))})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Selection`}),(0,I.jsx)(R,{rows:[[`node`,r,!0],[`translate`,a.translate??`—`],[`pivot (local)`,a.pivot??`—`]]}),(0,I.jsxs)(`table`,{className:`lab-lg`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{}),(0,I.jsx)(`th`,{children:`local`}),(0,I.jsx)(`th`,{children:`global`})]})}),(0,I.jsxs)(`tbody`,{children:[(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`rotation`}),(0,I.jsx)(`td`,{children:a.lrot??`—`}),(0,I.jsx)(`td`,{children:a.grot??`—`})]}),(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`scale`}),(0,I.jsx)(`td`,{children:a.lscale??`—`}),(0,I.jsx)(`td`,{children:a.gscale??`—`})]})]})]}),(0,I.jsx)(tn,{m:a.matrix})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Numerical drift`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Runs 10,000 decompose/recompose cycles on the selection — refreshTransforms(elementMatrix) then reapplyTransforms(false) — and reports the worst matrix-component drift, and what that drift does to a point 1000 px out.`}),(0,I.jsx)(`div`,{className:`cm-controls`,style:{margin:`8px 0`},children:(0,I.jsx)(`button`,{className:`cm-btn`,onClick:d,children:`run 10,000 cycles`})}),(0,I.jsx)(R,{rows:[[`cycles`,s?`10000 on ${s.node}`:`—`],[`worst Δ component`,s?s.worst:`—`,!0],[`drift @ r=1000`,s?`${s.px} px`:`—`,!0],[`elapsed`,s?s.ms:`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Observed vs managed`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Builds two off-screen structures twice each — WIDE (150 siblings, depth 2) and DEEP (a chain of 16) — plain bound (observed) and in a TransformScene with parents declared (managed) — then times fromLocalToGlobal on the leaf. Median of 7 × 700 calls after warm-up, measured now, on this machine.`}),(0,I.jsx)(`div`,{className:`cm-controls`,style:{margin:`8px 0`},children:(0,I.jsx)(`button`,{className:`cm-btn`,onClick:f,children:l&&l.running?`running…`:`run benchmark`})}),l&&l.error&&(0,I.jsx)(`p`,{className:`cm-warn`,children:l.error}),l&&l.done&&(0,I.jsxs)(`table`,{className:`lab-bench`,children:[(0,I.jsx)(`thead`,{children:(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`th`,{children:`structure`}),(0,I.jsx)(`th`,{children:`observed`}),(0,I.jsx)(`th`,{children:`managed`}),(0,I.jsx)(`th`,{children:`gain`})]})}),(0,I.jsxs)(`tbody`,{children:[(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:`wide 150 · d2`}),(0,I.jsx)(`td`,{children:p(l.wideObserved)}),(0,I.jsx)(`td`,{children:p(l.wideManaged)}),(0,I.jsx)(`td`,{className:`g`,children:m(l.wideObserved,l.wideManaged)})]}),(0,I.jsxs)(`tr`,{children:[(0,I.jsx)(`td`,{children:`deep chain 16`}),(0,I.jsx)(`td`,{children:p(l.deepObserved)}),(0,I.jsx)(`td`,{children:p(l.deepManaged)}),(0,I.jsx)(`td`,{className:`g`,children:m(l.deepObserved,l.deepManaged)})]})]})]})]})]}),docs:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(en,{label:`01 / Transform Lab`,title:`Coordinate spaces on the bench`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`The specimen is deliberately mixed: an HTML plate is a transformer, the SVG drawing it carries maps user units to pixels through its`,` `,(0,I.jsx)(`code`,{children:`viewBox`}),`, and groups inside that drawing are transformers again. Between any two transformers sits a `,(0,I.jsx)(`b`,{children:`layout affine`}),` — for HTML a pure translation (offsets, margins, scroll), for SVG a real scale, because a 120-unit viewBox rendered at 252 px multiplies everything below it by 2.1. Every conversion the library does composes those layout affines with the transforms; the crosshair probe on the stage is `,(0,I.jsx)(`code`,{children:`fromGlobalToLocal`}),` `,`reading the pointer through that whole chain, live.`]}),(0,I.jsxs)(`p`,{children:[`The local/global split in the rail is the practical payoff. The rotor may hold a modest 28° of its own, but its `,(0,I.jsx)(`b`,{children:`global`}),` `,`rotation folds in the assembly's 9° and the plate's −7°, and its global scale folds in the plate's scale `,(0,I.jsx)(`em`,{children:`and`}),` the viewBox factor. Pivots follow the same rule: a gesture's centre arrives in client pixels and is latched in the element's local space (`,(0,I.jsx)(`code`,{children:`pivot`}),` in the rail), which is why rotating a group inside a rotated, scaled plate still orbits the point under your fingers.`]})]}),(0,I.jsxs)(en,{label:`01 / Instruments`,title:`Drift, and the price of walking the DOM`,accent:e.accent,children:[(0,I.jsx)(`p`,{children:`The drift meter is the honesty check. Every gesture end decomposes the composed matrix back into translate·rotate·scale·skew and every frame recomposes them, so if that round trip were even slightly lossy, error would compound with use. Ten thousand cycles amplify whatever loss exists to measurable size; the readout reports the worst matrix component drift and its effect on a point 1000 px from the origin. The values are computed from the live matrices at the moment you press the button — typically at the level of float64 round-off, i.e. sub-nanometre at screen scale.`}),(0,I.jsxs)(`p`,{children:[`The benchmark explains managed scenes better than any prose. In observed mode the transform hierarchy IS the DOM: every conversion walks parent elements to find ancestors, and re-measures layout on the way — `,(0,I.jsx)(`code`,{children:`offsetLeft`}),`, computed styles, scroll offsets — because nothing announces that an ancestor moved. A`,` `,(0,I.jsx)(`code`,{children:`TransformScene`}),` removes exactly those two costs: members declare their parent, so no conversion walks the DOM, and layout is measured once at registration (and again only on an explicit `,(0,I.jsx)(`code`,{children:`refreshLayout()`}),`), so no conversion reads geometry. The deep chain shows it most clearly — sixteen levels of walking and re-measuring per call against a pointer-chase through sixteen declared parents and a cache check.`]})]})]})})}var Xn=`import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useGestureCost, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';

import ownSource from './Gestures.jsx?raw';

/**
 * 02 · Native Gestures.
 *
 * Everything arrives through Pointer Events, so mouse, touch and pen need no
 * per-device code. The synthetic contacts are the iOS-simulator trick with one
 * upgrade: the pivot is draggable, so two-contact gestures can orbit any point —
 * not just their own midpoint.
 *
 * The contacts dispatch REAL PointerEvents at the subject. Nothing here talks to the
 * library through a private channel; if the pucks can drive it, your test harness can.
 */
export function Gestures({ page }) {
    const stageRef = useRef(null);
    const subjectRef = useRef(null);
    const contactsRef = useRef(null);
    const cost = useGestureCost();
    const [live, setLive] = useState({});
    const [engaged, setEngaged] = useState(false);

    useEffect(() => {
        const stage = stageRef.current;

        const subject = el('div', 'gesture-subject');
        subject.innerHTML = '<b>SPECIMEN</b><span>mouse · touch · pen · synthetic</span>' +
            '<i class="cx"></i><i class="cy"></i>';
        stage.appendChild(subject);

        // The pivot marker and the two contact pucks live on the stage layer, not in
        // the subject — they are instruments, not scene objects.
        const pivot = el('div', 'gesture-pivot');
        pivot.innerHTML = '<i></i><i></i><span>pivot</span>';
        const contactA = el('div', 'gesture-contact');
        contactA.textContent = '1';
        const contactB = el('div', 'gesture-contact');
        contactB.textContent = '2';
        stage.append(pivot, contactA, contactB);

        const state = {
            pivot: { x: 0, y: 0 },
            contacts: [
                { node: contactA, id: 101, x: 0, y: 0 },
                { node: contactB, id: 102, x: 0, y: 0 }
            ],
            engaged: false,
            orbit: 0
        };
        contactsRef.current = state;

        const centre = () => ({ x: stage.clientWidth / 2, y: stage.clientHeight / 2 });

        const place = () => {
            const c = centre();
            state.pivot = { x: c.x, y: c.y - 10 };
            state.contacts[0].x = c.x - 90; state.contacts[0].y = c.y - 10;
            state.contacts[1].x = c.x + 90; state.contacts[1].y = c.y - 10;
            render();
        };

        const render = () => {
            pivot.style.transform = \`translate(\${state.pivot.x}px, \${state.pivot.y}px)\`;
            state.contacts.forEach((contact) => {
                contact.node.style.transform = \`translate(\${contact.x}px, \${contact.y}px)\`;
            });
        };

        /** Sends a real PointerEvent from a synthetic contact into the subject. */
        const dispatch = (type, contact) => {
            const rect = stage.getBoundingClientRect();
            subject.dispatchEvent(new PointerEvent(type, {
                pointerId: contact.id,
                pointerType: 'touch',
                clientX: rect.left + contact.x,
                clientY: rect.top + contact.y,
                button: type === 'pointerdown' ? 0 : -1,
                isPrimary: contact.id === 101,
                bubbles: true,
                cancelable: true
            }));
        };

        state.engage = () => {
            state.contacts.forEach((contact) => dispatch('pointerdown', contact));
            state.engaged = true;
            setEngaged(true);
        };
        state.release = () => {
            state.contacts.forEach((contact) => dispatch('pointerup', contact));
            state.engaged = false;
            setEngaged(false);
        };
        state.moveContacts = () => {
            if (state.engaged) state.contacts.forEach((c) => dispatch('pointermove', c));
        };

        // Orbit both contacts about the PIVOT — because the library pinches and
        // rotates about the contact midpoint, keeping that midpoint on the pivot is
        // exactly what makes the pivot configurable.
        state.orbitBy = (degrees) => {
            const rad = degrees * Math.PI / 180;
            const cos = Math.cos(rad), sin = Math.sin(rad);
            state.contacts.forEach((contact) => {
                const dx = contact.x - state.pivot.x;
                const dy = contact.y - state.pivot.y;
                contact.x = state.pivot.x + cos * dx - sin * dy;
                contact.y = state.pivot.y + sin * dx + cos * dy;
            });
            render();
            state.moveContacts();
        };
        state.spreadBy = (factor) => {
            state.contacts.forEach((contact) => {
                contact.x = state.pivot.x + (contact.x - state.pivot.x) * factor;
                contact.y = state.pivot.y + (contact.y - state.pivot.y) * factor;
            });
            render();
            state.moveContacts();
        };

        // Pucks and pivot drag with plain pointer handling on the stage layer.
        const draggable = (node, point, after) => {
            node.addEventListener('pointerdown', (event) => {
                event.stopPropagation();
                node.setPointerCapture(event.pointerId);
                const move = (ev) => {
                    const rect = stage.getBoundingClientRect();
                    point.x = ev.clientX - rect.left;
                    point.y = ev.clientY - rect.top;
                    render();
                    if (after) after();
                };
                const up = () => {
                    node.removeEventListener('pointermove', move);
                    node.removeEventListener('pointerup', up);
                };
                node.addEventListener('pointermove', move);
                node.addEventListener('pointerup', up);
            });
        };
        draggable(pivot, state.pivot);
        state.contacts.forEach((contact) => draggable(contact.node, contact, state.moveContacts));

        let disposed = false;
        boot(async () => {
            const transformer = await interact(subject);
            if (disposed) return;
            subjectRef.current = transformer;
            transformer._translateTransform.set(
                stage.clientWidth / 2 - 110, stage.clientHeight / 2 - 70
            );
            transformer.reapplyTransforms();
            place();
        }, () => disposed);

        return () => {
            disposed = true;
            if (state.engaged) state.release();
            if (subjectRef.current) subjectRef.current.destroy();
            [subject, pivot, contactA, contactB].forEach((n) => n.remove());
        };
    }, []);

    useTicker(() => {
        const t = subjectRef.current;
        if (!t || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        setLive(ifChanged({
            scale: d.scaleX.toFixed(3),
            rotation: \`\${d.rotation.toFixed(2)}°\`,
            x: d.translateX.toFixed(1),
            y: d.translateY.toFixed(1),
            cost: cost.read(),
            matrix: t.elementMatrix
        }));
    });

    const act = (fn) => () => {
        const state = contactsRef.current;
        if (!state) return;
        if (!state.engaged) state.engage();
        fn(state);
    };

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Gestures.jsx': ownSource }}
            resolveTarget={() => subjectRef.current}
            rail={
                <>
                    <section>
                        <h4>Real input</h4>
                        <p className="cm-note">
                            Drag the specimen. Wheel zooms about the cursor; alt+wheel
                            rotates. On a touch screen, two fingers pinch and rotate about
                            their midpoint. (Trackpad pinch arrives as ctrl+wheel and zooms.)
                        </p>
                    </section>
                    <section>
                        <h4>Synthetic contacts</h4>
                        <p className="cm-note">
                            Two draggable contacts and a draggable pivot — like a device
                            simulator, but the pivot goes anywhere. Engage, then drag a puck,
                            or use the stepped gestures below.
                        </p>
                        <div className="cm-controls" style={{ marginBottom: 8 }}>
                            <button className="cm-btn" data-active={engaged}
                                onClick={() => {
                                    const s = contactsRef.current;
                                    if (s) (s.engaged ? s.release() : s.engage());
                                }}>
                                {engaged ? 'release contacts' : 'engage contacts'}
                            </button>
                        </div>
                        <div className="cm-controls">
                            <button className="cm-btn" onClick={act((s) => s.orbitBy(-12))}>⟲ 12°</button>
                            <button className="cm-btn" onClick={act((s) => s.orbitBy(12))}>⟳ 12°</button>
                            <button className="cm-btn" onClick={act((s) => s.spreadBy(1.15))}>spread ×1.15</button>
                            <button className="cm-btn" onClick={act((s) => s.spreadBy(1 / 1.15))}>pinch ÷1.15</button>
                        </div>
                    </section>
                    <section>
                        <h4>Reading</h4>
                        <Readout rows={[
                            ['contacts', engaged ? 2 : 0],
                            ['scale', live.scale ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['translate', live.x ? \`\${live.x}, \${live.y}\` : '—'],
                            ['gesture', live.cost ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="02 / Native Gestures" title="One input model" accent={page.accent}>
                    <p>
                        Pointer Events unify mouse, touch and pen, so the library carries no
                        per-device code and no gesture dependency. Pointer capture keeps a drag
                        alive outside the element; <code>lostpointercapture</code> keeps a
                        removed element from leaving a phantom finger behind; coalesced events
                        keep rotation exact across dropped frames.
                    </p>
                    <p>
                        The synthetic contacts dispatch <b>real</b>{' '}
                        <code>PointerEvent</code>s — the same objects a device produces. That
                        is worth copying for tests: if two divs can drive a pinch, so can your
                        harness. And because the library pivots two-contact gestures about the
                        contact <b>midpoint</b>, orbiting both contacts around the draggable
                        pivot marker is all it takes to rotate or scale about any point you
                        like.
                    </p>
                    <p>
                        Wheel rotation is bound to <b>alt</b> rather than ctrl deliberately:
                        browsers deliver trackpad pinch-to-zoom as ctrl+wheel, so binding
                        rotate there would turn every trackpad zoom into a spin.
                    </p>
                </Band>
            }
        />
    );
}
`;function Zn({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),r=(0,_.useRef)(null),i=sn(),[a,o]=(0,_.useState)({}),[s,c]=(0,_.useState)(!1);(0,_.useEffect)(()=>{let e=t.current,i=B(`div`,`gesture-subject`);i.innerHTML=`<b>SPECIMEN</b><span>mouse · touch · pen · synthetic</span><i class="cx"></i><i class="cy"></i>`,e.appendChild(i);let a=B(`div`,`gesture-pivot`);a.innerHTML=`<i></i><i></i><span>pivot</span>`;let o=B(`div`,`gesture-contact`);o.textContent=`1`;let s=B(`div`,`gesture-contact`);s.textContent=`2`,e.append(a,o,s);let l={pivot:{x:0,y:0},contacts:[{node:o,id:101,x:0,y:0},{node:s,id:102,x:0,y:0}],engaged:!1,orbit:0};r.current=l;let u=()=>({x:e.clientWidth/2,y:e.clientHeight/2}),d=()=>{let e=u();l.pivot={x:e.x,y:e.y-10},l.contacts[0].x=e.x-90,l.contacts[0].y=e.y-10,l.contacts[1].x=e.x+90,l.contacts[1].y=e.y-10,f()},f=()=>{a.style.transform=`translate(${l.pivot.x}px, ${l.pivot.y}px)`,l.contacts.forEach(e=>{e.node.style.transform=`translate(${e.x}px, ${e.y}px)`})},p=(t,n)=>{let r=e.getBoundingClientRect();i.dispatchEvent(new PointerEvent(t,{pointerId:n.id,pointerType:`touch`,clientX:r.left+n.x,clientY:r.top+n.y,button:t===`pointerdown`?0:-1,isPrimary:n.id===101,bubbles:!0,cancelable:!0}))};l.engage=()=>{l.contacts.forEach(e=>p(`pointerdown`,e)),l.engaged=!0,c(!0)},l.release=()=>{l.contacts.forEach(e=>p(`pointerup`,e)),l.engaged=!1,c(!1)},l.moveContacts=()=>{l.engaged&&l.contacts.forEach(e=>p(`pointermove`,e))},l.orbitBy=e=>{let t=e*Math.PI/180,n=Math.cos(t),r=Math.sin(t);l.contacts.forEach(e=>{let t=e.x-l.pivot.x,i=e.y-l.pivot.y;e.x=l.pivot.x+n*t-r*i,e.y=l.pivot.y+r*t+n*i}),f(),l.moveContacts()},l.spreadBy=e=>{l.contacts.forEach(t=>{t.x=l.pivot.x+(t.x-l.pivot.x)*e,t.y=l.pivot.y+(t.y-l.pivot.y)*e}),f(),l.moveContacts()};let m=(t,n,r)=>{t.addEventListener(`pointerdown`,i=>{i.stopPropagation(),t.setPointerCapture(i.pointerId);let a=t=>{let i=e.getBoundingClientRect();n.x=t.clientX-i.left,n.y=t.clientY-i.top,f(),r&&r()},o=()=>{t.removeEventListener(`pointermove`,a),t.removeEventListener(`pointerup`,o)};t.addEventListener(`pointermove`,a),t.addEventListener(`pointerup`,o)})};m(a,l.pivot),l.contacts.forEach(e=>m(e.node,e,l.moveContacts));let h=!1;return bn(async()=>{let t=await z(i);h||(n.current=t,t._translateTransform.set(e.clientWidth/2-110,e.clientHeight/2-70),t.reapplyTransforms(),d())},()=>h),()=>{h=!0,l.engaged&&l.release(),n.current&&n.current.destroy(),[i,a,o,s].forEach(e=>e.remove())}},[]),on(()=>{let e=n.current;if(!e||!e.elementMatrix)return;let t=Re(e.elementMatrix);o(an({scale:t.scaleX.toFixed(3),rotation:`${t.rotation.toFixed(2)}°`,x:t.translateX.toFixed(1),y:t.translateY.toFixed(1),cost:i.read(),matrix:e.elementMatrix}))});let l=e=>()=>{let t=r.current;t&&(t.engaged||t.engage(),e(t))};return(0,I.jsx)(rn,{page:e,stageRef:t,source:{"Gestures.jsx":Xn},resolveTarget:()=>n.current,rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Real input`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Drag the specimen. Wheel zooms about the cursor; alt+wheel rotates. On a touch screen, two fingers pinch and rotate about their midpoint. (Trackpad pinch arrives as ctrl+wheel and zooms.)`})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Synthetic contacts`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Two draggable contacts and a draggable pivot — like a device simulator, but the pivot goes anywhere. Engage, then drag a puck, or use the stepped gestures below.`}),(0,I.jsx)(`div`,{className:`cm-controls`,style:{marginBottom:8},children:(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":s,onClick:()=>{let e=r.current;e&&(e.engaged?e.release():e.engage())},children:s?`release contacts`:`engage contacts`})}),(0,I.jsxs)(`div`,{className:`cm-controls`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:l(e=>e.orbitBy(-12)),children:`⟲ 12°`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:l(e=>e.orbitBy(12)),children:`⟳ 12°`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:l(e=>e.spreadBy(1.15)),children:`spread ×1.15`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:l(e=>e.spreadBy(1/1.15)),children:`pinch ÷1.15`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Reading`}),(0,I.jsx)(R,{rows:[[`contacts`,s?2:0],[`scale`,a.scale??`—`],[`rotation`,a.rotation??`—`],[`translate`,a.x?`${a.x}, ${a.y}`:`—`],[`gesture`,a.cost??`—`,!0]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Composed matrix`}),(0,I.jsx)(tn,{m:a.matrix})]})]}),docs:(0,I.jsxs)(en,{label:`02 / Native Gestures`,title:`One input model`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`Pointer Events unify mouse, touch and pen, so the library carries no per-device code and no gesture dependency. Pointer capture keeps a drag alive outside the element; `,(0,I.jsx)(`code`,{children:`lostpointercapture`}),` keeps a removed element from leaving a phantom finger behind; coalesced events keep rotation exact across dropped frames.`]}),(0,I.jsxs)(`p`,{children:[`The synthetic contacts dispatch `,(0,I.jsx)(`b`,{children:`real`}),` `,(0,I.jsx)(`code`,{children:`PointerEvent`}),`s — the same objects a device produces. That is worth copying for tests: if two divs can drive a pinch, so can your harness. And because the library pivots two-contact gestures about the contact `,(0,I.jsx)(`b`,{children:`midpoint`}),`, orbiting both contacts around the draggable pivot marker is all it takes to rotate or scale about any point you like.`]}),(0,I.jsxs)(`p`,{children:[`Wheel rotation is bound to `,(0,I.jsx)(`b`,{children:`alt`}),` rather than ctrl deliberately: browsers deliver trackpad pinch-to-zoom as ctrl+wheel, so binding rotate there would turn every trackpad zoom into a spin.`]})]})})}var Qn=`import { useEffect, useRef, useState } from 'react';
import {
    RotateTransform, ScaleTransform, SkewTransform, TransformGroup, TranslateTransform,
    bind, matrix as matrixUtils
} from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot } from '../demos/scene.js';
import { gear, mainspring, node } from '../demos/art.js';

import './cluster-a.css';
import ownSource from './Controls.jsx?raw';

/**
 * 03 · Transform Controls.
 *
 * No gestures on this page — every motion is programmatic, through the same two
 * layers a gesture uses. The COMMITTED layer is the transformer's own T·R·S·K stack,
 * written with set() + reapplyTransforms(). The RENDER layer is a TransformGroup of
 * public primitives assigned to element.renderTransform — the library composes it
 * in front of the committed stack every frame, and complete() folds it down into
 * the committed values through one exact decomposition.
 */

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const FLIGHT_MS = 700;

/* Pose presets, expressed relative to the stage centre. */
const PRESETS = [
    { name: 'datum', tx: 0, ty: 0, rot: 0, s: 1, k: 0 },
    { name: 'inspect', tx: -170, ty: 95, rot: -28, s: 2.3, k: 0 },
    { name: 'drafting', tx: 80, ty: -40, rot: 18, s: 0.8, k: 0.35 }
];

function Field({ label, min, max, step, value, onChange, format }) {
    return (
        <div className="ctl-field">
            <label>{label}</label>
            <input type="range" min={min} max={max} step={step} value={value}
                onChange={(event) => onChange(parseFloat(event.target.value))} />
            <output>{format(value)}</output>
        </div>
    );
}

export function Controls({ page }) {
    const stageRef = useRef(null);
    const subjectRef = useRef(null);
    const poseRef = useRef(null);
    const centreRef = useRef({ x: 0, y: 0 });
    const flightRef = useRef(0);
    const [sliders, setSliders] = useState({ tx: 0, ty: 0, rot: 0, scale: 1, skew: 0 });
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        // The subject: a going train, drawn about its own (0,0) so the committed
        // rotate and scale (whose pivots stay at the local origin) turn the movement
        // around the centre wheel's jewel.
        const sheet = node('svg', { class: 'ctl-sheet' });
        const subject = node('g', { class: 'ctl-subject' });
        subject.appendChild(mainspring(-158, 34, 64));
        subject.appendChild(gear(0, 0, 84, 22));
        subject.appendChild(gear(122, -68, 46, 12));

        const origin = node('g', { class: 'ctl-origin' });
        origin.appendChild(node('line', { x1: -14, y1: 0, x2: 14, y2: 0 }));
        origin.appendChild(node('line', { x1: 0, y1: -14, x2: 0, y2: 14 }));
        const originLabel = node('text', { x: 7, y: -7 });
        originLabel.textContent = '0,0';
        origin.appendChild(originLabel);
        subject.appendChild(origin);

        const caption = node('text', { class: 'ctl-caption', x: 0, y: 132, 'text-anchor': 'middle' });
        caption.textContent = 'FIG. 3 — GOING TRAIN';
        subject.appendChild(caption);

        sheet.appendChild(subject);
        stage.appendChild(sheet);

        let disposed = false;
        boot(async () => {
            // bind(), not interact(): the element gets a Transformer but no input
            // handling, so everything that moves it moves through the two code paths
            // this page demonstrates.
            const transformer = await bind(subject);
            if (disposed) return;
            subjectRef.current = transformer;

            const centre = { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
            centreRef.current = centre;
            transformer._translateTransform.set(centre.x, centre.y);
            transformer.reapplyTransforms();

            // The PUBLIC primitive path: our own group of transform primitives on
            // element.renderTransform. Added skew, scale, rotate, translate because
            // TransformGroup#apply pre-multiplies in insertion order — this order
            // composes to T·R·S·K, the same convention as the committed stack and
            // as matrix.decompose, so complete() folds it losslessly.
            const group = new TransformGroup();
            const skew = new SkewTransform();
            const scale = new ScaleTransform();
            const rotate = new RotateTransform();
            const translate = new TranslateTransform();
            group.add(skew);
            group.add(scale);
            group.add(rotate);
            group.add(translate);
            subject.renderTransform = group;
            poseRef.current = { group, translate, rotate, scale, skew };
        }, () => disposed);

        return () => {
            disposed = true;
            if (flightRef.current) cancelAnimationFrame(flightRef.current);
            if (subjectRef.current) subjectRef.current.destroy();
            sheet.remove();
        };
    }, []);

    const cancelFlight = () => {
        if (flightRef.current) {
            cancelAnimationFrame(flightRef.current);
            flightRef.current = 0;
        }
    };

    /** Reads the composed matrix back into the sliders (relative to stage centre). */
    const syncSliders = () => {
        const t = subjectRef.current;
        if (!t || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        const centre = centreRef.current;
        setSliders({
            tx: Math.round((d.translateX - centre.x) * 10) / 10,
            ty: Math.round((d.translateY - centre.y) * 10) / 10,
            rot: Math.round(d.rotation * 10) / 10,
            scale: Math.round(d.scaleX * 100) / 100,
            skew: Math.round(d.skewX * 100) / 100
        });
    };

    // Path (b): committed sets. Absolute writes into the transformer's own stack —
    // this is where a gesture's result lives after every complete().
    const applyCommitted = (patch) => {
        cancelFlight();
        const next = { ...sliders, ...patch };
        setSliders(next);
        const t = subjectRef.current;
        if (!t) return;
        const centre = centreRef.current;
        t._translateTransform.set(centre.x + next.tx, centre.y + next.ty);
        t._rotateTransform.set(next.rot);
        t._scaleTransform.set(next.scale, next.scale);
        t._skewTransform.set(next.skew);
        t.reapplyTransforms();
    };

    // Path (a): mutate the public primitives and reapply. Deltas, not absolutes —
    // the render layer is the in-flight layer, exactly as it is during a gesture.
    const nudge = (fn) => () => {
        const t = subjectRef.current;
        const pose = poseRef.current;
        if (!t || !pose) return;
        cancelFlight();
        fn(pose);
        t.reapplyTransforms();
    };

    const fold = () => {
        const t = subjectRef.current;
        if (!t) return;
        cancelFlight();
        t.complete();
        t.reapplyTransforms();
        syncSliders();
    };

    /**
     * Managed transition: the whole flight lives on the render layer. The needed
     * delta is committed⁻¹ · goal, decomposed once; each frame eases it in — scale
     * geometrically (linear zoom reads as a stall), rotation via the decomposition's
     * (-180, 180] range, which is already the shortest path — and complete() folds
     * the landing into the committed stack.
     */
    const flyTo = (preset) => {
        const t = subjectRef.current;
        const pose = poseRef.current;
        if (!t || !pose) return;
        cancelFlight();
        t.complete();

        const centre = centreRef.current;
        const goal = matrixUtils.translation(centre.x + preset.tx, centre.y + preset.ty)
            .multiply(matrixUtils.rotation(preset.rot))
            .multiply(matrixUtils.scaling(preset.s, preset.s))
            .multiply(matrixUtils.shear(preset.k));
        const delta = matrixUtils.decompose(t.elementMatrix.inverse().multiply(goal));

        const started = performance.now();
        const step = () => {
            const k = easeInOut(Math.min(1, (performance.now() - started) / FLIGHT_MS));
            pose.translate.set(delta.translateX * k, delta.translateY * k);
            pose.rotate.set(delta.rotation * k);
            const s = Math.pow(delta.scaleX, k);
            pose.scale.set(s, s);
            pose.skew.set(delta.skewX * k);
            t.reapplyTransforms();
            if (k < 1) {
                flightRef.current = requestAnimationFrame(step);
            } else {
                flightRef.current = 0;
                t.complete();
                t.reapplyTransforms();
                syncSliders();
            }
        };
        flightRef.current = requestAnimationFrame(step);
    };

    useTicker(() => {
        const t = subjectRef.current;
        const pose = poseRef.current;
        if (!t || !t.elementMatrix || !pose) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        const centre = centreRef.current;
        setLive(ifChanged({
            x: (d.translateX - centre.x).toFixed(1),
            y: (d.translateY - centre.y).toFixed(1),
            rot: \`\${d.rotation.toFixed(2)}°\`,
            scale: d.scaleX.toFixed(3),
            skew: d.skewX.toFixed(3),
            dx: pose.translate.x.toFixed(1),
            dy: pose.translate.y.toFixed(1),
            dr: \`\${pose.rotate.angle.toFixed(2)}°\`,
            ds: pose.scale.x.toFixed(3),
            dk: pose.skew.x.toFixed(3),
            matrix: t.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Controls.jsx': ownSource }}
            resolveTarget={() => subjectRef.current}
            rail={
                <>
                    <section>
                        <h4>Committed transforms</h4>
                        <p className="cm-note">
                            Absolute writes into the transformer&apos;s own T·R·S·K stack:{' '}
                            <code>set()</code> then <code>reapplyTransforms()</code>.
                        </p>
                        <Field label="x" min={-320} max={320} step={1} value={sliders.tx}
                            onChange={(v) => applyCommitted({ tx: v })} format={(v) => v.toFixed(0)} />
                        <Field label="y" min={-320} max={320} step={1} value={sliders.ty}
                            onChange={(v) => applyCommitted({ ty: v })} format={(v) => v.toFixed(0)} />
                        <Field label="rot" min={-180} max={180} step={1} value={sliders.rot}
                            onChange={(v) => applyCommitted({ rot: v })} format={(v) => \`\${v.toFixed(0)}°\`} />
                        <Field label="scale" min={0.2} max={3.2} step={0.01} value={sliders.scale}
                            onChange={(v) => applyCommitted({ scale: v })} format={(v) => \`×\${v.toFixed(2)}\`} />
                        <Field label="skew" min={-1} max={1} step={0.01} value={sliders.skew}
                            onChange={(v) => applyCommitted({ skew: v })} format={(v) => v.toFixed(2)} />
                    </section>
                    <section>
                        <h4>Render layer · primitives</h4>
                        <p className="cm-note">
                            Public primitives in a <code>TransformGroup</code> on{' '}
                            <code>renderTransform</code>. Deltas stack in front of the
                            committed pose until <code>complete()</code> folds them down.
                        </p>
                        <div className="cm-controls" style={{ marginBottom: 8 }}>
                            <button className="cm-btn" onClick={nudge((p) => p.translate.set(p.translate.x + 40, p.translate.y))}>Δx +40</button>
                            <button className="cm-btn" onClick={nudge((p) => p.rotate.set(p.rotate.angle + 15))}>Δθ +15°</button>
                            <button className="cm-btn" onClick={nudge((p) => p.scale.set(p.scale.x * 1.25, p.scale.y * 1.25))}>×1.25</button>
                            <button className="cm-btn" onClick={nudge((p) => p.scale.set(p.scale.x / 1.25, p.scale.y / 1.25))}>÷1.25</button>
                            <button className="cm-btn" onClick={nudge((p) => p.skew.set(p.skew.x + 0.15))}>shear +0.15</button>
                        </div>
                        <div className="cm-controls" style={{ marginBottom: 8 }}>
                            <button className="cm-btn" onClick={fold}>fold · complete()</button>
                        </div>
                        <Readout rows={[
                            ['Δ translate', live.dx ? \`\${live.dx}, \${live.dy}\` : '—'],
                            ['Δ rotation', live.dr ?? '—'],
                            ['Δ scale', live.ds ?? '—'],
                            ['Δ shear', live.dk ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Managed transitions</h4>
                        <p className="cm-note">
                            Eased flights on the render layer — geometric scale, shortest-path
                            angle — folded with <code>complete()</code> on landing.
                        </p>
                        <div className="cm-controls">
                            {PRESETS.map((preset) => (
                                <button key={preset.name} className="cm-btn"
                                    onClick={() => flyTo(preset)}>
                                    {preset.name}
                                </button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Decomposed</h4>
                        <Readout rows={[
                            ['translate', live.x ? \`\${live.x}, \${live.y}\` : '—'],
                            ['rotation', live.rot ?? '—'],
                            ['scale', live.scale ?? '—'],
                            ['skew', live.skew ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="03 / Transform Controls" title="Two layers, one fold" accent={page.accent}>
                    <p>
                        A transformer keeps two transform stacks. The <b>committed</b> stack
                        is its durable state — translate, rotate, scale and skew objects the
                        library decomposed out of wherever the element last came to rest.
                        Writing it is one call per component: <code>set()</code>, then{' '}
                        <code>reapplyTransforms()</code> to recompose the matrix and schedule
                        the single CSS write. The sliders here do exactly that, which is why
                        they are absolute: they describe a pose, not a motion.
                    </p>
                    <p>
                        The <b>render</b> layer is the same machinery pointed the other way.
                        Any <code>TransformGroup</code> of public primitives —{' '}
                        <code>new TranslateTransform()</code>, <code>RotateTransform</code>,{' '}
                        <code>ScaleTransform</code>, <code>SkewTransform</code> — assigned to{' '}
                        <code>element.renderTransform</code> is composed in front of the
                        committed stack on every frame. That is precisely how a live gesture
                        rides on top of settled state, and <code>complete()</code> is the
                        gesture-end operation: one exact decomposition folds the composite
                        into the committed values and resets the layer. Press <b>fold</b>{' '}
                        after a few nudges and watch the Δ column zero while the committed
                        sliders absorb it — the composed matrix never moves.
                    </p>
                    <p>
                        The pose presets animate through the render layer for the same
                        reason a gesture lives there: the flight is provisional until it
                        lands. The needed delta is <code>committed⁻¹ · goal</code>,
                        decomposed once; each frame eases its components in — scale
                        geometrically, because linear zoom appears to stall at the far end,
                        and rotation along the decomposition&apos;s (−180°, 180°] range,
                        which is already the shortest way round. The landing is a{' '}
                        <code>complete()</code>, so an interrupted flight commits whatever
                        it reached and the next one starts from truth.
                    </p>
                </Band>
            }
        />
    );
}
`,$n=e=>e<.5?2*e*e:1-(-2*e+2)**2/2,er=700,tr=[{name:`datum`,tx:0,ty:0,rot:0,s:1,k:0},{name:`inspect`,tx:-170,ty:95,rot:-28,s:2.3,k:0},{name:`drafting`,tx:80,ty:-40,rot:18,s:.8,k:.35}];function nr({label:e,min:t,max:n,step:r,value:i,onChange:a,format:o}){return(0,I.jsxs)(`div`,{className:`ctl-field`,children:[(0,I.jsx)(`label`,{children:e}),(0,I.jsx)(`input`,{type:`range`,min:t,max:n,step:r,value:i,onChange:e=>a(parseFloat(e.target.value))}),(0,I.jsx)(`output`,{children:o(i)})]})}function rr({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),r=(0,_.useRef)(null),i=(0,_.useRef)({x:0,y:0}),a=(0,_.useRef)(0),[o,s]=(0,_.useState)({tx:0,ty:0,rot:0,scale:1,skew:0}),[c,l]=(0,_.useState)({});(0,_.useEffect)(()=>{let e=t.current,o=V(`svg`,{class:`ctl-sheet`}),s=V(`g`,{class:`ctl-subject`});s.appendChild(Cn(-158,34,64)),s.appendChild(Sn(0,0,84,22)),s.appendChild(Sn(122,-68,46,12));let c=V(`g`,{class:`ctl-origin`});c.appendChild(V(`line`,{x1:-14,y1:0,x2:14,y2:0})),c.appendChild(V(`line`,{x1:0,y1:-14,x2:0,y2:14}));let l=V(`text`,{x:7,y:-7});l.textContent=`0,0`,c.appendChild(l),s.appendChild(c);let u=V(`text`,{class:`ctl-caption`,x:0,y:132,"text-anchor":`middle`});u.textContent=`FIG. 3 — GOING TRAIN`,s.appendChild(u),o.appendChild(s),e.appendChild(o);let d=!1;return bn(async()=>{let t=await gn(s);if(d)return;n.current=t;let a={x:e.clientWidth/2,y:e.clientHeight/2};i.current=a,t._translateTransform.set(a.x,a.y),t.reapplyTransforms();let o=new st,c=new ot,l=new at,u=new tt,f=new et;o.add(c),o.add(l),o.add(u),o.add(f),s.renderTransform=o,r.current={group:o,translate:f,rotate:u,scale:l,skew:c}},()=>d),()=>{d=!0,a.current&&cancelAnimationFrame(a.current),n.current&&n.current.destroy(),o.remove()}},[]);let u=()=>{a.current&&=(cancelAnimationFrame(a.current),0)},d=()=>{let e=n.current;if(!e||!e.elementMatrix)return;let t=Re(e.elementMatrix),r=i.current;s({tx:Math.round((t.translateX-r.x)*10)/10,ty:Math.round((t.translateY-r.y)*10)/10,rot:Math.round(t.rotation*10)/10,scale:Math.round(t.scaleX*100)/100,skew:Math.round(t.skewX*100)/100})},f=e=>{u();let t={...o,...e};s(t);let r=n.current;if(!r)return;let a=i.current;r._translateTransform.set(a.x+t.tx,a.y+t.ty),r._rotateTransform.set(t.rot),r._scaleTransform.set(t.scale,t.scale),r._skewTransform.set(t.skew),r.reapplyTransforms()},p=e=>()=>{let t=n.current,i=r.current;!t||!i||(u(),e(i),t.reapplyTransforms())},m=()=>{let e=n.current;e&&(u(),e.complete(),e.reapplyTransforms(),d())},h=e=>{let t=n.current,o=r.current;if(!t||!o)return;u(),t.complete();let s=i.current,c=Oe(s.x+e.tx,s.y+e.ty).multiply(Ae(e.rot)).multiply(ke(e.s,e.s)).multiply(je(e.k)),l=Re(t.elementMatrix.inverse().multiply(c)),f=performance.now(),p=()=>{let e=$n(Math.min(1,(performance.now()-f)/er));o.translate.set(l.translateX*e,l.translateY*e),o.rotate.set(l.rotation*e);let n=l.scaleX**+e;o.scale.set(n,n),o.skew.set(l.skewX*e),t.reapplyTransforms(),e<1?a.current=requestAnimationFrame(p):(a.current=0,t.complete(),t.reapplyTransforms(),d())};a.current=requestAnimationFrame(p)};return on(()=>{let e=n.current,t=r.current;if(!e||!e.elementMatrix||!t)return;let a=Re(e.elementMatrix),o=i.current;l(an({x:(a.translateX-o.x).toFixed(1),y:(a.translateY-o.y).toFixed(1),rot:`${a.rotation.toFixed(2)}°`,scale:a.scaleX.toFixed(3),skew:a.skewX.toFixed(3),dx:t.translate.x.toFixed(1),dy:t.translate.y.toFixed(1),dr:`${t.rotate.angle.toFixed(2)}°`,ds:t.scale.x.toFixed(3),dk:t.skew.x.toFixed(3),matrix:e.elementMatrix}))}),(0,I.jsx)(rn,{page:e,stageRef:t,source:{"Controls.jsx":Qn},resolveTarget:()=>n.current,rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Committed transforms`}),(0,I.jsxs)(`p`,{className:`cm-note`,children:[`Absolute writes into the transformer's own T·R·S·K stack:`,` `,(0,I.jsx)(`code`,{children:`set()`}),` then `,(0,I.jsx)(`code`,{children:`reapplyTransforms()`}),`.`]}),(0,I.jsx)(nr,{label:`x`,min:-320,max:320,step:1,value:o.tx,onChange:e=>f({tx:e}),format:e=>e.toFixed(0)}),(0,I.jsx)(nr,{label:`y`,min:-320,max:320,step:1,value:o.ty,onChange:e=>f({ty:e}),format:e=>e.toFixed(0)}),(0,I.jsx)(nr,{label:`rot`,min:-180,max:180,step:1,value:o.rot,onChange:e=>f({rot:e}),format:e=>`${e.toFixed(0)}°`}),(0,I.jsx)(nr,{label:`scale`,min:.2,max:3.2,step:.01,value:o.scale,onChange:e=>f({scale:e}),format:e=>`×${e.toFixed(2)}`}),(0,I.jsx)(nr,{label:`skew`,min:-1,max:1,step:.01,value:o.skew,onChange:e=>f({skew:e}),format:e=>e.toFixed(2)})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Render layer · primitives`}),(0,I.jsxs)(`p`,{className:`cm-note`,children:[`Public primitives in a `,(0,I.jsx)(`code`,{children:`TransformGroup`}),` on`,` `,(0,I.jsx)(`code`,{children:`renderTransform`}),`. Deltas stack in front of the committed pose until `,(0,I.jsx)(`code`,{children:`complete()`}),` folds them down.`]}),(0,I.jsxs)(`div`,{className:`cm-controls`,style:{marginBottom:8},children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:p(e=>e.translate.set(e.translate.x+40,e.translate.y)),children:`Δx +40`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:p(e=>e.rotate.set(e.rotate.angle+15)),children:`Δθ +15°`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:p(e=>e.scale.set(e.scale.x*1.25,e.scale.y*1.25)),children:`×1.25`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:p(e=>e.scale.set(e.scale.x/1.25,e.scale.y/1.25)),children:`÷1.25`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:p(e=>e.skew.set(e.skew.x+.15)),children:`shear +0.15`})]}),(0,I.jsx)(`div`,{className:`cm-controls`,style:{marginBottom:8},children:(0,I.jsx)(`button`,{className:`cm-btn`,onClick:m,children:`fold · complete()`})}),(0,I.jsx)(R,{rows:[[`Δ translate`,c.dx?`${c.dx}, ${c.dy}`:`—`],[`Δ rotation`,c.dr??`—`],[`Δ scale`,c.ds??`—`],[`Δ shear`,c.dk??`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Managed transitions`}),(0,I.jsxs)(`p`,{className:`cm-note`,children:[`Eased flights on the render layer — geometric scale, shortest-path angle — folded with `,(0,I.jsx)(`code`,{children:`complete()`}),` on landing.`]}),(0,I.jsx)(`div`,{className:`cm-controls`,children:tr.map(e=>(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>h(e),children:e.name},e.name))})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Decomposed`}),(0,I.jsx)(R,{rows:[[`translate`,c.x?`${c.x}, ${c.y}`:`—`],[`rotation`,c.rot??`—`],[`scale`,c.scale??`—`],[`skew`,c.skew??`—`,!0]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Composed matrix`}),(0,I.jsx)(tn,{m:c.matrix})]})]}),docs:(0,I.jsxs)(en,{label:`03 / Transform Controls`,title:`Two layers, one fold`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`A transformer keeps two transform stacks. The `,(0,I.jsx)(`b`,{children:`committed`}),` stack is its durable state — translate, rotate, scale and skew objects the library decomposed out of wherever the element last came to rest. Writing it is one call per component: `,(0,I.jsx)(`code`,{children:`set()`}),`, then`,` `,(0,I.jsx)(`code`,{children:`reapplyTransforms()`}),` to recompose the matrix and schedule the single CSS write. The sliders here do exactly that, which is why they are absolute: they describe a pose, not a motion.`]}),(0,I.jsxs)(`p`,{children:[`The `,(0,I.jsx)(`b`,{children:`render`}),` layer is the same machinery pointed the other way. Any `,(0,I.jsx)(`code`,{children:`TransformGroup`}),` of public primitives —`,` `,(0,I.jsx)(`code`,{children:`new TranslateTransform()`}),`, `,(0,I.jsx)(`code`,{children:`RotateTransform`}),`,`,` `,(0,I.jsx)(`code`,{children:`ScaleTransform`}),`, `,(0,I.jsx)(`code`,{children:`SkewTransform`}),` — assigned to`,` `,(0,I.jsx)(`code`,{children:`element.renderTransform`}),` is composed in front of the committed stack on every frame. That is precisely how a live gesture rides on top of settled state, and `,(0,I.jsx)(`code`,{children:`complete()`}),` is the gesture-end operation: one exact decomposition folds the composite into the committed values and resets the layer. Press `,(0,I.jsx)(`b`,{children:`fold`}),` `,`after a few nudges and watch the Δ column zero while the committed sliders absorb it — the composed matrix never moves.`]}),(0,I.jsxs)(`p`,{children:[`The pose presets animate through the render layer for the same reason a gesture lives there: the flight is provisional until it lands. The needed delta is `,(0,I.jsx)(`code`,{children:`committed⁻¹ · goal`}),`, decomposed once; each frame eases its components in — scale geometrically, because linear zoom appears to stall at the far end, and rotation along the decomposition's (−180°, 180°] range, which is already the shortest way round. The landing is a`,` `,(0,I.jsx)(`code`,{children:`complete()`}),`, so an interrupted flight commits whatever it reached and the next one starts from truth.`]})]})})}var ir=`import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el, spiral } from '../demos/scene.js';

import './cluster-a.css';
import ownSource from './CustomRenderer.jsx?raw';

/**
 * 04 · Custom Renderer.
 *
 * The library never insists on CSS. interact()'s callback runs once per composed
 * frame with the element matrix; returning falsy SUPPRESSES the CSS write for that
 * frame. Here every one of 150 objects does exactly that — the DOM holds only
 * invisible input proxies, and one canvas draws the whole field from the matrices.
 *
 * Per frame, one loop: pack every proxy's elementAffine into a single reused
 * Float64Array (six floats per object), cull by screen position computed FROM the
 * affine — never by reading layout — and stroke the survivors as instrument glyphs.
 */

const COUNT = 150;
const PROXY = 56;          // Hit-plate size in px; glyphs are drawn about its centre.
const HALF = PROXY / 2;
const SPACING = 52;        // Phyllotaxis spacing — wide enough that the field
                           // overhangs the stage and the cull counter reads > 0.

export function CustomRenderer({ page }) {
    const stageRef = useRef(null);
    const statsRef = useRef({ suppressed: 0, drawn: 0, culled: 0, ms: 0 });
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const stats = statsRef.current;
        stats.suppressed = 0;
        stats.ms = 0;

        const canvas = el('canvas', 'cren-canvas');
        stage.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        // Canvas tokens: custom properties hold unresolved light-dark() pairs, so a
        // probe element resolves them into concrete colours for fillStyle.
        const probe = el('i', '', 'display:none');
        probe.style.color = 'var(--cm-coral)';
        stage.appendChild(probe);

        const view = { w: 0, h: 0, dpr: Math.min(window.devicePixelRatio || 1, 2) };
        const size = () => {
            view.w = stage.clientWidth;
            view.h = stage.clientHeight;
            canvas.width = Math.round(view.w * view.dpr);
            canvas.height = Math.round(view.h * view.dpr);
        };
        size();
        const observer = new ResizeObserver(size);
        observer.observe(stage);

        // The proxies: invisible hit plates, laid out by left/top, each one a full
        // interact() target. Their ONLY job is input — the callback returns false,
        // so the library composes matrices but never writes a CSS transform.
        const cx = view.w / 2;
        const cy = view.h / 2;
        const objects = [];
        for (let i = 0; i < COUNT; i++) {
            const spot = spiral(i, SPACING);
            const proxy = el('div', 'cren-proxy');
            proxy.dataset.i = i;
            const object = {
                node: proxy,
                x: cx + spot.x,
                y: cy + spot.y,
                kind: i % 4,
                label: i % 10 === 0 ? \`OBJ-\${String(i).padStart(3, '0')}\` : null,
                t: null
            };
            proxy.style.left = \`\${object.x - HALF}px\`;
            proxy.style.top = \`\${object.y - HALF}px\`;
            stage.appendChild(proxy);
            objects.push(object);
        }

        let disposed = false;
        boot(async () => {
            const transformers = await Promise.all(objects.map((object) =>
                interact(object.node, {
                    // The demonstrated feature: count the frame, refuse the write.
                    callback: () => {
                        stats.suppressed++;
                        return false;
                    }
                })
            ));
            if (disposed) {
                transformers.forEach((t) => t.destroy());
                return;
            }
            transformers.forEach((t, i) => {
                objects[i].t = t;
                // Compose once so elementAffine exists before the first paint.
                t.reapplyTransforms();
            });
        }, () => disposed);

        // After a gesture ends, move the committed translation into left/top so the
        // hit plate follows its glyph. Pure bookkeeping between two frames: the
        // anchor is layout + M·centre, and shifting (dx,dy) from M.e/f into layout
        // leaves it bit-identical — rotation and scale stay in the matrix.
        const rebase = (proxy) => {
            const t = proxy.transformer;
            if (!t || !t._translateTransform) return;
            const dx = t._translateTransform.x;
            const dy = t._translateTransform.y;
            if (!dx && !dy) return;
            const object = objects[+proxy.dataset.i];
            object.x += dx;
            object.y += dy;
            proxy.style.left = \`\${object.x - HALF}px\`;
            proxy.style.top = \`\${object.y - HALF}px\`;
            t._translateTransform.set(0, 0);
            t.reapplyTransforms();
        };

        // Deferred a tick so interact()'s own pointerup has folded the render layer
        // (complete()) before the committed translation is read.
        const onUp = (event) => {
            const proxy = event.target.closest && event.target.closest('.cren-proxy');
            if (!proxy) return;
            setTimeout(() => { if (!disposed) rebase(proxy); }, 0);
        };
        // Wheel zoom pivots at the cursor, which complete() folds into the committed
        // translation once the wheel goes quiet (150 ms) — rebase just after that.
        let wheelTimer = 0;
        const onWheel = (event) => {
            const proxy = event.target.closest && event.target.closest('.cren-proxy');
            if (!proxy) return;
            clearTimeout(wheelTimer);
            wheelTimer = setTimeout(() => { if (!disposed) rebase(proxy); }, 240);
        };
        stage.addEventListener('pointerup', onUp);
        stage.addEventListener('pointercancel', onUp);
        stage.addEventListener('wheel', onWheel, { passive: true });

        // The packed matrix buffer: six float64 per object, reused every frame.
        const buffer = new Float64Array(COUNT * 6);
        stats.bytes = buffer.byteLength;

        const glyph = (kind) => {
            ctx.beginPath();
            switch (kind) {
                case 0: // gauge
                    ctx.arc(0, 0, 16, 0, Math.PI * 2);
                    ctx.moveTo(0, -16); ctx.lineTo(0, -12);
                    ctx.moveTo(0, 0); ctx.lineTo(9, -8);
                    break;
                case 1: // plate
                    ctx.rect(-16, -11, 32, 22);
                    ctx.moveTo(-16, -3); ctx.lineTo(16, -3);
                    ctx.moveTo(-11, 5); ctx.lineTo(2, 5);
                    break;
                case 2: // knob
                    ctx.arc(0, 0, 13, 0, Math.PI * 2);
                    ctx.moveTo(0, -13); ctx.lineTo(0, -18);
                    ctx.moveTo(13, 0); ctx.lineTo(17, 0);
                    ctx.moveTo(-13, 0); ctx.lineTo(-17, 0);
                    break;
                default: // valve
                    ctx.moveTo(-15, 0); ctx.lineTo(15, 0);
                    ctx.moveTo(0, -15); ctx.lineTo(0, 15);
                    ctx.moveTo(6, 0);
                    ctx.arc(0, 0, 6, 0, Math.PI * 2);
            }
            ctx.stroke();
        };

        let raf = 0;
        const frame = () => {
            const started = performance.now();
            const dpr = view.dpr;
            const w = view.w;
            const h = view.h;

            // PACK. a,b,c,d straight from elementAffine; e,f replaced by the screen
            // anchor: layout origin plus the affine applied to the plate centre. No
            // getBoundingClientRect anywhere — layout is our own arithmetic.
            for (let i = 0; i < COUNT; i++) {
                const object = objects[i];
                const j = i * 6;
                const m = object.t && object.t.elementAffine;
                if (m) {
                    buffer[j] = m[0]; buffer[j + 1] = m[1];
                    buffer[j + 2] = m[2]; buffer[j + 3] = m[3];
                    buffer[j + 4] = (object.x - HALF) + m[0] * HALF + m[2] * HALF + m[4];
                    buffer[j + 5] = (object.y - HALF) + m[1] * HALF + m[3] * HALF + m[5];
                } else {
                    buffer[j] = 1; buffer[j + 1] = 0; buffer[j + 2] = 0; buffer[j + 3] = 1;
                    buffer[j + 4] = object.x; buffer[j + 5] = object.y;
                }
            }

            // DRAW. Cull from the packed buffer, stroke the survivors.
            const style = getComputedStyle(stage);
            const ink = style.color;
            const accent = getComputedStyle(probe).color;

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.lineWidth = 1.2;
            ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';

            let drawn = 0;
            let culled = 0;
            for (let i = 0; i < COUNT; i++) {
                const j = i * 6;
                const a = buffer[j], b = buffer[j + 1];
                const x = buffer[j + 4], y = buffer[j + 5];
                const pad = 34 * Math.hypot(a, b) + 14;
                if (x < -pad || x > w + pad || y < -pad || y > h + pad) {
                    culled++;
                    continue;
                }
                drawn++;
                const object = objects[i];
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.translate(x, y);
                ctx.transform(a, b, buffer[j + 2], buffer[j + 3], 0, 0);
                ctx.strokeStyle = object.label ? accent : ink;
                glyph(object.kind);
                if (object.label) {
                    ctx.fillStyle = accent;
                    ctx.fillText(object.label, 0, 28);
                }
            }

            stats.drawn = drawn;
            stats.culled = culled;
            stats.ms = stats.ms * 0.9 + (performance.now() - started) * 0.1;
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            clearTimeout(wheelTimer);
            observer.disconnect();
            stage.removeEventListener('pointerup', onUp);
            stage.removeEventListener('pointercancel', onUp);
            stage.removeEventListener('wheel', onWheel, { passive: true });
            objects.forEach((object) => {
                if (object.t) object.t.destroy();
                object.node.remove();
            });
            probe.remove();
            canvas.remove();
        };
    }, []);

    useTicker(() => {
        const stats = statsRef.current;
        setLive(ifChanged({
            drawn: stats.drawn ?? 0,
            culled: stats.culled ?? 0,
            suppressed: stats.suppressed,
            bytes: stats.bytes ? \`\${stats.bytes.toLocaleString()} B\` : '—',
            ms: \`\${stats.ms.toFixed(2)} ms\`
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'CustomRenderer.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Input without pixels</h4>
                        <p className="cm-note">
                            Every glyph is canvas ink over an invisible DOM proxy. Drag one —
                            pointer capture and the transform maths are the library&apos;s,
                            the paint is ours. Wheel zooms a glyph about the cursor;
                            alt+wheel rotates it.
                        </p>
                    </section>
                    <section>
                        <h4>Suppressed writes</h4>
                        <p className="cm-note">
                            The interact() callback returns <code>false</code> every frame,
                            so the library composes <code>elementAffine</code> but never
                            touches <code>style.transform</code>. The counter is one per
                            composed frame per object.
                        </p>
                        <Readout rows={[
                            ['css writes skipped', live.suppressed ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Frame</h4>
                        <Readout rows={[
                            ['objects', COUNT],
                            ['drawn', live.drawn ?? '—'],
                            ['culled', live.culled ?? '—'],
                            ['matrix buffer', live.bytes ?? '—'],
                            ['pack + draw', live.ms ?? '—', true]
                        ]} />
                    </section>
                </>
            }
            docs={
                <Band label="04 / Custom Renderer" title="Matrices in, pixels elsewhere" accent={page.accent}>
                    <p>
                        interact()&apos;s callback runs once per composed frame and its
                        return value is a contract: truthy lets the library write{' '}
                        <code>style.transform</code>, falsy suppresses the write. Return{' '}
                        <code>false</code> unconditionally and the DOM element becomes pure
                        input — pointer capture, pinch pivots, wheel-at-cursor zoom all
                        still work, but presentation belongs to whoever reads the matrix.
                        Here that is a single canvas; it could as well be WebGL or a plotter.
                    </p>
                    <p>
                        The render loop treats the 150 transformers as a data source, not a
                        scene graph. Each frame packs every <code>elementAffine</code> into
                        one reused <code>Float64Array</code> — six numbers per object,
                        7,200 bytes total, zero allocation after startup — with e,f replaced
                        by the glyph&apos;s screen anchor: the proxy&apos;s layout position
                        plus the affine applied to its centre. Culling then reads that
                        buffer, never the DOM: an object whose anchor falls outside the
                        canvas (padded by its own scale) is skipped before any canvas state
                        changes. The phyllotaxis field deliberately overhangs the stage so
                        the culled counter is doing real work at rest.
                    </p>
                    <p>
                        One honest wrinkle: with the CSS write suppressed, a dragged
                        proxy&apos;s hit plate would stay behind while its glyph moved. On
                        gesture end — after <code>complete()</code> folds the gesture into
                        the committed stack — the committed translation is transferred into
                        the proxy&apos;s <code>left/top</code> and zeroed, which moves the
                        plate under the glyph without disturbing the composed matrix.
                        Rotation and scale stay in the matrix, where the next gesture&apos;s
                        pivot arithmetic needs them.
                    </p>
                </Band>
            }
        />
    );
}
`,ar=150,or=56/2,sr=52;function cr({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)({suppressed:0,drawn:0,culled:0,ms:0}),[r,i]=(0,_.useState)({});return(0,_.useEffect)(()=>{let e=t.current,r=n.current;r.suppressed=0,r.ms=0;let i=B(`canvas`,`cren-canvas`);e.appendChild(i);let a=i.getContext(`2d`),o=B(`i`,``,`display:none`);o.style.color=`var(--cm-coral)`,e.appendChild(o);let s={w:0,h:0,dpr:Math.min(window.devicePixelRatio||1,2)},c=()=>{s.w=e.clientWidth,s.h=e.clientHeight,i.width=Math.round(s.w*s.dpr),i.height=Math.round(s.h*s.dpr)};c();let l=new ResizeObserver(c);l.observe(e);let u=s.w/2,d=s.h/2,f=[];for(let t=0;t<ar;t++){let n=vn(t,sr),r=B(`div`,`cren-proxy`);r.dataset.i=t;let i={node:r,x:u+n.x,y:d+n.y,kind:t%4,label:t%10==0?`OBJ-${String(t).padStart(3,`0`)}`:null,t:null};r.style.left=`${i.x-or}px`,r.style.top=`${i.y-or}px`,e.appendChild(r),f.push(i)}let p=!1;bn(async()=>{let e=await Promise.all(f.map(e=>z(e.node,{callback:()=>(r.suppressed++,!1)})));if(p){e.forEach(e=>e.destroy());return}e.forEach((e,t)=>{f[t].t=e,e.reapplyTransforms()})},()=>p);let m=e=>{let t=e.transformer;if(!t||!t._translateTransform)return;let n=t._translateTransform.x,r=t._translateTransform.y;if(!n&&!r)return;let i=f[+e.dataset.i];i.x+=n,i.y+=r,e.style.left=`${i.x-or}px`,e.style.top=`${i.y-or}px`,t._translateTransform.set(0,0),t.reapplyTransforms()},h=e=>{let t=e.target.closest&&e.target.closest(`.cren-proxy`);t&&setTimeout(()=>{p||m(t)},0)},g=0,_=e=>{let t=e.target.closest&&e.target.closest(`.cren-proxy`);t&&(clearTimeout(g),g=setTimeout(()=>{p||m(t)},240))};e.addEventListener(`pointerup`,h),e.addEventListener(`pointercancel`,h),e.addEventListener(`wheel`,_,{passive:!0});let v=new Float64Array(ar*6);r.bytes=v.byteLength;let y=e=>{switch(a.beginPath(),e){case 0:a.arc(0,0,16,0,Math.PI*2),a.moveTo(0,-16),a.lineTo(0,-12),a.moveTo(0,0),a.lineTo(9,-8);break;case 1:a.rect(-16,-11,32,22),a.moveTo(-16,-3),a.lineTo(16,-3),a.moveTo(-11,5),a.lineTo(2,5);break;case 2:a.arc(0,0,13,0,Math.PI*2),a.moveTo(0,-13),a.lineTo(0,-18),a.moveTo(13,0),a.lineTo(17,0),a.moveTo(-13,0),a.lineTo(-17,0);break;default:a.moveTo(-15,0),a.lineTo(15,0),a.moveTo(0,-15),a.lineTo(0,15),a.moveTo(6,0),a.arc(0,0,6,0,Math.PI*2)}a.stroke()},b=0,x=()=>{let t=performance.now(),n=s.dpr,c=s.w,l=s.h;for(let e=0;e<ar;e++){let t=f[e],n=e*6,r=t.t&&t.t.elementAffine;r?(v[n]=r[0],v[n+1]=r[1],v[n+2]=r[2],v[n+3]=r[3],v[n+4]=t.x-or+r[0]*or+r[2]*or+r[4],v[n+5]=t.y-or+r[1]*or+r[3]*or+r[5]):(v[n]=1,v[n+1]=0,v[n+2]=0,v[n+3]=1,v[n+4]=t.x,v[n+5]=t.y)}let u=getComputedStyle(e).color,d=getComputedStyle(o).color;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i.width,i.height),a.lineWidth=1.2,a.font=`9px ui-monospace, SFMono-Regular, Menlo, monospace`,a.textAlign=`center`;let p=0,m=0;for(let e=0;e<ar;e++){let t=e*6,r=v[t],i=v[t+1],o=v[t+4],s=v[t+5],h=34*Math.hypot(r,i)+14;if(o<-h||o>c+h||s<-h||s>l+h){m++;continue}p++;let g=f[e];a.setTransform(n,0,0,n,0,0),a.translate(o,s),a.transform(r,i,v[t+2],v[t+3],0,0),a.strokeStyle=g.label?d:u,y(g.kind),g.label&&(a.fillStyle=d,a.fillText(g.label,0,28))}r.drawn=p,r.culled=m,r.ms=r.ms*.9+(performance.now()-t)*.1,b=requestAnimationFrame(x)};return b=requestAnimationFrame(x),()=>{p=!0,cancelAnimationFrame(b),clearTimeout(g),l.disconnect(),e.removeEventListener(`pointerup`,h),e.removeEventListener(`pointercancel`,h),e.removeEventListener(`wheel`,_,{passive:!0}),f.forEach(e=>{e.t&&e.t.destroy(),e.node.remove()}),o.remove(),i.remove()}},[]),on(()=>{let e=n.current;i(an({drawn:e.drawn??0,culled:e.culled??0,suppressed:e.suppressed,bytes:e.bytes?`${e.bytes.toLocaleString()} B`:`—`,ms:`${e.ms.toFixed(2)} ms`}))}),(0,I.jsx)(rn,{page:e,stageRef:t,source:{"CustomRenderer.jsx":ir},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Input without pixels`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Every glyph is canvas ink over an invisible DOM proxy. Drag one — pointer capture and the transform maths are the library's, the paint is ours. Wheel zooms a glyph about the cursor; alt+wheel rotates it.`})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Suppressed writes`}),(0,I.jsxs)(`p`,{className:`cm-note`,children:[`The interact() callback returns `,(0,I.jsx)(`code`,{children:`false`}),` every frame, so the library composes `,(0,I.jsx)(`code`,{children:`elementAffine`}),` but never touches `,(0,I.jsx)(`code`,{children:`style.transform`}),`. The counter is one per composed frame per object.`]}),(0,I.jsx)(R,{rows:[[`css writes skipped`,r.suppressed??`—`,!0]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Frame`}),(0,I.jsx)(R,{rows:[[`objects`,ar],[`drawn`,r.drawn??`—`],[`culled`,r.culled??`—`],[`matrix buffer`,r.bytes??`—`],[`pack + draw`,r.ms??`—`,!0]]})]})]}),docs:(0,I.jsxs)(en,{label:`04 / Custom Renderer`,title:`Matrices in, pixels elsewhere`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`interact()'s callback runs once per composed frame and its return value is a contract: truthy lets the library write`,` `,(0,I.jsx)(`code`,{children:`style.transform`}),`, falsy suppresses the write. Return`,` `,(0,I.jsx)(`code`,{children:`false`}),` unconditionally and the DOM element becomes pure input — pointer capture, pinch pivots, wheel-at-cursor zoom all still work, but presentation belongs to whoever reads the matrix. Here that is a single canvas; it could as well be WebGL or a plotter.`]}),(0,I.jsxs)(`p`,{children:[`The render loop treats the 150 transformers as a data source, not a scene graph. Each frame packs every `,(0,I.jsx)(`code`,{children:`elementAffine`}),` into one reused `,(0,I.jsx)(`code`,{children:`Float64Array`}),` — six numbers per object, 7,200 bytes total, zero allocation after startup — with e,f replaced by the glyph's screen anchor: the proxy's layout position plus the affine applied to its centre. Culling then reads that buffer, never the DOM: an object whose anchor falls outside the canvas (padded by its own scale) is skipped before any canvas state changes. The phyllotaxis field deliberately overhangs the stage so the culled counter is doing real work at rest.`]}),(0,I.jsxs)(`p`,{children:[`One honest wrinkle: with the CSS write suppressed, a dragged proxy's hit plate would stay behind while its glyph moved. On gesture end — after `,(0,I.jsx)(`code`,{children:`complete()`}),` folds the gesture into the committed stack — the committed translation is transferred into the proxy's `,(0,I.jsx)(`code`,{children:`left/top`}),` and zeroed, which moves the plate under the glyph without disturbing the composed matrix. Rotation and scale stay in the matrix, where the next gesture's pivot arithmetic needs them.`]})]})})}var lr=`import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';

import './cluster-a.css';
import ownSource from './Constellation.jsx?raw';

/**
 * 05 · Nested Constellation.
 *
 * One Transformer is the camera; 50,000 particles never touch the DOM at all. The
 * camera is a transparent div filling the stage — interact() gives it pan, pinch,
 * wheel zoom and rotation, its callback returns false so the div itself never
 * moves, and every frame the canvas is drawn from camera.elementAffine. The
 * particles live in typed arrays: two Float32Arrays for position, one class byte
 * for size and brightness, partitioned by class so each brightness level draws as
 * one batch with a single fillStyle.
 */

const N = 50000;
const WORLD_W = 4400;      // World extent the constellation is generated into.
const WORLD_H = 2800;
const RADII = [0.8, 1.5, 2.6];   // Base radius per class, in screen px at scale 1.
const ALPHA = [0.38, 0.66, 0.95];

/** Deterministic PRNG (mulberry32), so a reload gives the same sky. */
function mulberry32(seed) {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) | 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * Clusters plus sprinkle, then a partition by class so the draw loop gets three
 * contiguous ranges instead of a per-particle branch on style.
 */
function generate() {
    const rand = mulberry32(20260725);
    const clusters = [];
    for (let k = 0; k < 16; k++) {
        clusters.push({
            x: (rand() - 0.5) * (WORLD_W - 700),
            y: (rand() - 0.5) * (WORLD_H - 500),
            sigma: 60 + rand() * 190
        });
    }

    const rawX = new Float32Array(N);
    const rawY = new Float32Array(N);
    const rawClass = new Uint8Array(N);
    const counts = [0, 0, 0];

    for (let i = 0; i < N; i++) {
        if (rand() < 0.8) {
            const cluster = clusters[(rand() * clusters.length) | 0];
            // Sum of three uniforms ≈ gaussian; plenty for a star field.
            rawX[i] = cluster.x + (rand() + rand() + rand() - 1.5) * cluster.sigma * 1.6;
            rawY[i] = cluster.y + (rand() + rand() + rand() - 1.5) * cluster.sigma * 1.6;
        } else {
            rawX[i] = (rand() - 0.5) * WORLD_W;
            rawY[i] = (rand() - 0.5) * WORLD_H;
        }
        const q = rand();
        rawClass[i] = q < 0.75 ? 0 : q < 0.96 ? 1 : 2;
        counts[rawClass[i]]++;
    }

    const px = new Float32Array(N);
    const py = new Float32Array(N);
    const starts = [0, counts[0], counts[0] + counts[1]];
    const cursor = starts.slice();
    for (let i = 0; i < N; i++) {
        const at = cursor[rawClass[i]]++;
        px[at] = rawX[i];
        py[at] = rawY[i];
    }

    return { px, py, starts, ends: [starts[1], starts[2], N] };
}

export function Constellation({ page }) {
    const stageRef = useRef(null);
    const cameraRef = useRef(null);
    const statsRef = useRef({ drawn: 0, culled: 0, ms: 0, scale: 1 });
    const modeRef = useRef('screen');
    const forceRef = useRef(true);
    const [mode, setMode] = useState('screen');
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const stats = statsRef.current;
        const { px, py, starts, ends } = generate();

        const canvas = el('canvas', 'const-canvas');
        const cameraNode = el('div', 'const-camera');
        stage.append(canvas, cameraNode);
        const ctx = canvas.getContext('2d');

        // Resolves light-dark() tokens into concrete colours for the canvas.
        const probe = el('i', '', 'display:none');
        probe.style.color = 'var(--cm-coral)';
        stage.appendChild(probe);

        const view = { w: 0, h: 0, dpr: Math.min(window.devicePixelRatio || 1, 2) };
        const size = () => {
            view.w = stage.clientWidth;
            view.h = stage.clientHeight;
            canvas.width = Math.round(view.w * view.dpr);
            canvas.height = Math.round(view.h * view.dpr);
            forceRef.current = true;
        };
        size();
        const observer = new ResizeObserver(size);
        observer.observe(stage);

        const fitWorld = (camera) => {
            const fit = Math.min(view.w / (WORLD_W + 300), view.h / (WORLD_H + 300));
            camera._translateTransform.set(view.w / 2, view.h / 2);
            camera._rotateTransform.set(0);
            camera._scaleTransform.set(fit, fit);
            camera._skewTransform.set(0);
            camera.reapplyTransforms();
        };

        let disposed = false;
        boot(async () => {
            // The one interact() on the page. Returning false keeps the camera div
            // pinned over the stage — pan it 10,000 px and the hit area stays put,
            // only the matrix moves.
            const camera = await interact(cameraNode, { callback: () => false });
            if (disposed) return;
            cameraRef.current = camera;
            fitWorld(camera);
        }, () => disposed);

        const draw = (m) => {
            const started = performance.now();
            const w = view.w;
            const h = view.h;
            const dpr = view.dpr;
            const a = m[0], b = m[1], c = m[2], d = m[3], e = m[4], f = m[5];
            const scale = Math.hypot(a, b) || 1e-12;
            const worldMode = modeRef.current === 'world';

            // Cull in WORLD space: invert the camera affine once, map the four
            // viewport corners (the camera may be rotated), and compare raw typed
            // array values against the padded bounds. Two comparisons beat four
            // multiplies for every off-screen particle.
            const det = a * d - b * c;
            const ia = d / det, ib = -b / det, ic = -c / det, id = a / det;
            const ie = -(ia * e + ic * f), iff = -(ib * e + id * f);
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            for (let k = 0; k < 4; k++) {
                const sx = (k & 1) ? w : 0;
                const sy = (k & 2) ? h : 0;
                const wx = ia * sx + ic * sy + ie;
                const wy = ib * sx + id * sy + iff;
                if (wx < minX) minX = wx;
                if (wx > maxX) maxX = wx;
                if (wy < minY) minY = wy;
                if (wy > maxY) maxY = wy;
            }
            const pad = ((worldMode ? RADII[2] * scale : RADII[2]) + 2) / scale;
            minX -= pad; maxX += pad; minY -= pad; maxY += pad;

            // Device-space transform folded with dpr so the loop is six multiplies
            // and one fillRect per visible particle, at integer coordinates.
            const A = a * dpr, B = b * dpr, C = c * dpr, D = d * dpr;
            const E = e * dpr, F = f * dpr;

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const ink = getComputedStyle(stage).color;
            const accent = getComputedStyle(probe).color;

            let drawn = 0;
            for (let k = 0; k < 3; k++) {
                // Render-level scaling: SCREEN mode keeps the radius in screen px —
                // a star is a star at any zoom; WORLD mode multiplies by the camera
                // scale, so stars grow and shrink like scenery.
                let s = 2 * RADII[k] * (worldMode ? scale : 1) * dpr;
                let alpha = ALPHA[k];
                if (s < 1) {
                    // Sub-pixel sizes fade rather than pop: keep a 1px quad and put
                    // the remainder into alpha.
                    alpha *= s;
                    s = 1;
                } else {
                    s = Math.round(s);
                }
                const half = s / 2;
                ctx.globalAlpha = alpha;
                ctx.fillStyle = k === 2 ? accent : ink;
                const to = ends[k];
                for (let i = starts[k]; i < to; i++) {
                    const x = px[i], y = py[i];
                    if (x < minX || x > maxX || y < minY || y > maxY) continue;
                    ctx.fillRect((A * x + C * y + E - half) | 0, (B * x + D * y + F - half) | 0, s, s);
                    drawn++;
                }
            }
            ctx.globalAlpha = 1;

            stats.drawn = drawn;
            stats.culled = N - drawn;
            stats.scale = scale;
            const dt = performance.now() - started;
            stats.ms = stats.ms ? stats.ms * 0.85 + dt * 0.15 : dt;
        };

        // One rAF loop. A static camera redraws nothing (the affine is compared
        // number for number), except a slow heartbeat so a colour-mode change is
        // eventually picked up.
        const prev = new Float64Array(6);
        let frames = 0;
        let raf = 0;
        const frame = () => {
            const camera = cameraRef.current;
            if (camera && camera.elementAffine) {
                const m = camera.elementAffine;
                frames++;
                let changed = forceRef.current || frames % 45 === 0;
                for (let i = 0; i < 6 && !changed; i++) {
                    if (m[i] !== prev[i]) changed = true;
                }
                if (changed) {
                    draw(m);
                    for (let i = 0; i < 6; i++) prev[i] = m[i];
                    forceRef.current = false;
                }
            }
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            observer.disconnect();
            if (cameraRef.current) cameraRef.current.destroy();
            [canvas, cameraNode, probe].forEach((node) => node.remove());
        };
    }, []);

    const setScaling = (next) => {
        modeRef.current = next;
        forceRef.current = true;
        setMode(next);
    };

    const reframe = () => {
        const camera = cameraRef.current;
        const stage = stageRef.current;
        if (!camera || !stage) return;
        const fit = Math.min(stage.clientWidth / (WORLD_W + 300), stage.clientHeight / (WORLD_H + 300));
        camera._translateTransform.set(stage.clientWidth / 2, stage.clientHeight / 2);
        camera._rotateTransform.set(0);
        camera._scaleTransform.set(fit, fit);
        camera._skewTransform.set(0);
        camera.reapplyTransforms();
    };

    useTicker(() => {
        const stats = statsRef.current;
        const camera = cameraRef.current;
        const worldMode = modeRef.current === 'world';
        setLive(ifChanged({
            drawn: stats.drawn.toLocaleString(),
            culled: stats.culled.toLocaleString(),
            ms: \`\${stats.ms.toFixed(2)} ms\`,
            zoom: \`×\${stats.scale.toFixed(3)}\`,
            radius: worldMode
                ? \`\${RADII[1]} × \${stats.scale.toFixed(2)} = \${(RADII[1] * stats.scale).toFixed(2)} px\`
                : \`\${RADII[1].toFixed(1)} px, fixed\`,
            matrix: camera && camera.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Constellation.jsx': ownSource }}
            resolveTarget={() => cameraRef.current}
            rail={
                <>
                    <section>
                        <h4>Camera</h4>
                        <p className="cm-note">
                            Drag to pan, wheel to zoom at the cursor, alt+wheel to rotate.
                            All of it lands on ONE transformer over a transparent div; the
                            50,000 particles below are Float32Array entries, not elements.
                        </p>
                        <div className="cm-controls">
                            <button className="cm-btn" onClick={reframe}>reframe</button>
                        </div>
                    </section>
                    <section>
                        <h4>Render-level scaling</h4>
                        <p className="cm-note">
                            Screen: particle radius is constant in screen pixels — zoom
                            changes spacing, never dot size (a star chart). World: radius
                            scales with the camera — dots are scenery and vanish with
                            distance.
                        </p>
                        <div className="cm-controls">
                            <button className="cm-btn" data-active={mode === 'screen'}
                                onClick={() => setScaling('screen')}>screen px</button>
                            <button className="cm-btn" data-active={mode === 'world'}
                                onClick={() => setScaling('world')}>world units</button>
                        </div>
                    </section>
                    <section>
                        <h4>Frame</h4>
                        <Readout rows={[
                            ['particles', N.toLocaleString()],
                            ['drawn', live.drawn ?? '—'],
                            ['culled', live.culled ?? '—'],
                            ['mid radius', live.radius ?? '—'],
                            ['zoom', live.zoom ?? '—'],
                            ['draw (ema)', live.ms ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Camera matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="05 / Nested Constellation" title="One transformer, fifty thousand points" accent={page.accent}>
                    <p>
                        The library&apos;s cost model is deliberately lopsided: gesture
                        arithmetic is a few microseconds per move regardless of scene size,
                        so the way to a big scene is to give the library ONE element and
                        keep the population somewhere cheaper. Here the camera is a
                        transparent div filling the stage. interact() wires pan, pinch,
                        wheel-at-cursor zoom and rotation to it; the callback returns{' '}
                        <code>false</code>, so the div never moves and its hit area can
                        never be panned out from under the user. The particles are three
                        typed arrays — x, y, and a class byte for size and brightness —
                        generated from a fixed seed, clusters plus sprinkle.
                    </p>
                    <p>
                        Culling runs in world space, backwards from the obvious loop.
                        Instead of transforming 50,000 points and testing them against the
                        canvas, the camera affine is inverted once, the four viewport
                        corners are mapped into world coordinates (four corners, because
                        alt+wheel can rotate the camera), and each particle is two
                        comparisons against that padded box before any multiply happens.
                        The draw loop is then three batches — the arrays are partitioned by
                        class at generation — each with one <code>fillStyle</code>, one
                        alpha, integer-coordinate <code>fillRect</code>s, and the camera
                        matrix folded with device-pixel ratio outside the loop. A static
                        camera redraws nothing at all: the affine is compared value for
                        value and the frame skipped.
                    </p>
                    <p>
                        The scaling toggle is the semantic point. A transform camera scales
                        everything, but a renderer that owns its own pixels can choose what
                        &quot;size&quot; means: in <b>screen</b> mode the radius stays in
                        screen pixels and zooming only changes spacing — the right reading
                        for charts, maps and star fields; in <b>world</b> mode the radius
                        multiplies by the camera scale, and sub-pixel sizes fade through
                        alpha rather than popping. Same matrices, same particles — the
                        difference is one multiply, applied at render level rather than in
                        the transform.
                    </p>
                </Band>
            }
        />
    );
}
`,ur=5e4,dr=4400,fr=2800,pr=[.8,1.5,2.6],mr=[.38,.66,.95];function hr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gr(){let e=hr(20260725),t=[];for(let n=0;n<16;n++)t.push({x:(e()-.5)*(dr-700),y:(e()-.5)*(fr-500),sigma:60+e()*190});let n=new Float32Array(ur),r=new Float32Array(ur),i=new Uint8Array(ur),a=[0,0,0];for(let o=0;o<ur;o++){if(e()<.8){let i=t[e()*t.length|0];n[o]=i.x+(e()+e()+e()-1.5)*i.sigma*1.6,r[o]=i.y+(e()+e()+e()-1.5)*i.sigma*1.6}else n[o]=(e()-.5)*dr,r[o]=(e()-.5)*fr;let s=e();i[o]=s<.75?0:s<.96?1:2,a[i[o]]++}let o=new Float32Array(ur),s=new Float32Array(ur),c=[0,a[0],a[0]+a[1]],l=c.slice();for(let e=0;e<ur;e++){let t=l[i[e]]++;o[t]=n[e],s[t]=r[e]}return{px:o,py:s,starts:c,ends:[c[1],c[2],ur]}}function _r({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),r=(0,_.useRef)({drawn:0,culled:0,ms:0,scale:1}),i=(0,_.useRef)(`screen`),a=(0,_.useRef)(!0),[o,s]=(0,_.useState)(`screen`),[c,l]=(0,_.useState)({});(0,_.useEffect)(()=>{let e=t.current,o=r.current,{px:s,py:c,starts:l,ends:u}=gr(),d=B(`canvas`,`const-canvas`),f=B(`div`,`const-camera`);e.append(d,f);let p=d.getContext(`2d`),m=B(`i`,``,`display:none`);m.style.color=`var(--cm-coral)`,e.appendChild(m);let h={w:0,h:0,dpr:Math.min(window.devicePixelRatio||1,2)},g=()=>{h.w=e.clientWidth,h.h=e.clientHeight,d.width=Math.round(h.w*h.dpr),d.height=Math.round(h.h*h.dpr),a.current=!0};g();let _=new ResizeObserver(g);_.observe(e);let v=e=>{let t=Math.min(h.w/4700,h.h/3100);e._translateTransform.set(h.w/2,h.h/2),e._rotateTransform.set(0),e._scaleTransform.set(t,t),e._skewTransform.set(0),e.reapplyTransforms()},y=!1;bn(async()=>{let e=await z(f,{callback:()=>!1});y||(n.current=e,v(e))},()=>y);let b=t=>{let n=performance.now(),r=h.w,a=h.h,f=h.dpr,g=t[0],_=t[1],v=t[2],y=t[3],b=t[4],x=t[5],S=Math.hypot(g,_)||1e-12,C=i.current===`world`,w=g*y-_*v,T=y/w,ee=-_/w,E=-v/w,D=g/w,O=-(T*b+E*x),k=-(ee*b+D*x),te=1/0,A=-1/0,j=1/0,M=-1/0;for(let e=0;e<4;e++){let t=e&1?r:0,n=e&2?a:0,i=T*t+E*n+O,o=ee*t+D*n+k;i<te&&(te=i),i>A&&(A=i),o<j&&(j=o),o>M&&(M=o)}let ne=((C?pr[2]*S:pr[2])+2)/S;te-=ne,A+=ne,j-=ne,M+=ne;let N=g*f,P=_*f,re=v*f,ie=y*f,ae=b*f,oe=x*f;p.setTransform(1,0,0,1,0,0),p.clearRect(0,0,d.width,d.height);let se=getComputedStyle(e).color,F=getComputedStyle(m).color,ce=0;for(let e=0;e<3;e++){let t=2*pr[e]*(C?S:1)*f,n=mr[e];t<1?(n*=t,t=1):t=Math.round(t);let r=t/2;p.globalAlpha=n,p.fillStyle=e===2?F:se;let i=u[e];for(let n=l[e];n<i;n++){let e=s[n],i=c[n];e<te||e>A||i<j||i>M||(p.fillRect(N*e+re*i+ae-r|0,P*e+ie*i+oe-r|0,t,t),ce++)}}p.globalAlpha=1,o.drawn=ce,o.culled=ur-ce,o.scale=S;let le=performance.now()-n;o.ms=o.ms?o.ms*.85+le*.15:le},x=new Float64Array(6),S=0,C=0,w=()=>{let e=n.current;if(e&&e.elementAffine){let t=e.elementAffine;S++;let n=a.current||S%45==0;for(let e=0;e<6&&!n;e++)t[e]!==x[e]&&(n=!0);if(n){b(t);for(let e=0;e<6;e++)x[e]=t[e];a.current=!1}}C=requestAnimationFrame(w)};return C=requestAnimationFrame(w),()=>{y=!0,cancelAnimationFrame(C),_.disconnect(),n.current&&n.current.destroy(),[d,f,m].forEach(e=>e.remove())}},[]);let u=e=>{i.current=e,a.current=!0,s(e)};return on(()=>{let e=r.current,t=n.current,a=i.current===`world`;l(an({drawn:e.drawn.toLocaleString(),culled:e.culled.toLocaleString(),ms:`${e.ms.toFixed(2)} ms`,zoom:`×${e.scale.toFixed(3)}`,radius:a?`${pr[1]} × ${e.scale.toFixed(2)} = ${(pr[1]*e.scale).toFixed(2)} px`:`${pr[1].toFixed(1)} px, fixed`,matrix:t&&t.elementMatrix}))}),(0,I.jsx)(rn,{page:e,stageRef:t,source:{"Constellation.jsx":lr},resolveTarget:()=>n.current,rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Camera`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Drag to pan, wheel to zoom at the cursor, alt+wheel to rotate. All of it lands on ONE transformer over a transparent div; the 50,000 particles below are Float32Array entries, not elements.`}),(0,I.jsx)(`div`,{className:`cm-controls`,children:(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>{let e=n.current,r=t.current;if(!e||!r)return;let i=Math.min(r.clientWidth/4700,r.clientHeight/3100);e._translateTransform.set(r.clientWidth/2,r.clientHeight/2),e._rotateTransform.set(0),e._scaleTransform.set(i,i),e._skewTransform.set(0),e.reapplyTransforms()},children:`reframe`})})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Render-level scaling`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Screen: particle radius is constant in screen pixels — zoom changes spacing, never dot size (a star chart). World: radius scales with the camera — dots are scenery and vanish with distance.`}),(0,I.jsxs)(`div`,{className:`cm-controls`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":o===`screen`,onClick:()=>u(`screen`),children:`screen px`}),(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":o===`world`,onClick:()=>u(`world`),children:`world units`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Frame`}),(0,I.jsx)(R,{rows:[[`particles`,ur.toLocaleString()],[`drawn`,c.drawn??`—`],[`culled`,c.culled??`—`],[`mid radius`,c.radius??`—`],[`zoom`,c.zoom??`—`],[`draw (ema)`,c.ms??`—`,!0]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Camera matrix`}),(0,I.jsx)(tn,{m:c.matrix})]})]}),docs:(0,I.jsxs)(en,{label:`05 / Nested Constellation`,title:`One transformer, fifty thousand points`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`The library's cost model is deliberately lopsided: gesture arithmetic is a few microseconds per move regardless of scene size, so the way to a big scene is to give the library ONE element and keep the population somewhere cheaper. Here the camera is a transparent div filling the stage. interact() wires pan, pinch, wheel-at-cursor zoom and rotation to it; the callback returns`,` `,(0,I.jsx)(`code`,{children:`false`}),`, so the div never moves and its hit area can never be panned out from under the user. The particles are three typed arrays — x, y, and a class byte for size and brightness — generated from a fixed seed, clusters plus sprinkle.`]}),(0,I.jsxs)(`p`,{children:[`Culling runs in world space, backwards from the obvious loop. Instead of transforming 50,000 points and testing them against the canvas, the camera affine is inverted once, the four viewport corners are mapped into world coordinates (four corners, because alt+wheel can rotate the camera), and each particle is two comparisons against that padded box before any multiply happens. The draw loop is then three batches — the arrays are partitioned by class at generation — each with one `,(0,I.jsx)(`code`,{children:`fillStyle`}),`, one alpha, integer-coordinate `,(0,I.jsx)(`code`,{children:`fillRect`}),`s, and the camera matrix folded with device-pixel ratio outside the loop. A static camera redraws nothing at all: the affine is compared value for value and the frame skipped.`]}),(0,I.jsxs)(`p`,{children:[`The scaling toggle is the semantic point. A transform camera scales everything, but a renderer that owns its own pixels can choose what "size" means: in `,(0,I.jsx)(`b`,{children:`screen`}),` mode the radius stays in screen pixels and zooming only changes spacing — the right reading for charts, maps and star fields; in `,(0,I.jsx)(`b`,{children:`world`}),` mode the radius multiplies by the camera scale, and sub-pixel sizes fade through alpha rather than popping. Same matrices, same particles — the difference is one multiply, applied at render level rather than in the transform.`]})]})})}var vr=`import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import { ammonite, moth, node, quartz } from '../demos/art.js';

import ownSource from './StickerWorkshop.jsx?raw';
import './cluster-b.css';

/**
 * 06 · Sticker Workshop.
 *
 * Direct manipulation with handles. The whole page exists for one conversion:
 * a corner drag arrives as a SCREEN delta, and resizing a rotated sticker with it
 * only works if that delta is first mapped into the sticker's LOCAL axes with
 * fromGlobalToLocalDelta. The naive version — treating screen dx/dy as if they were
 * local — is kept behind a toggle so the failure can be felt, not just read about.
 */

const STICKERS = [
    { name: 'MOTH · TILIAE', art: moth, vb: '-50 -34 100 78', w: 96, h: 75, x: 0.26, y: 0.24, deg: -14 },
    { name: 'AMMONITE', art: ammonite, vb: '-66 -66 132 132', w: 86, h: 86, x: 0.56, y: 0.5, deg: 23 },
    { name: 'QUARTZ · HABIT', art: quartz, vb: '-30 -48 60 92', w: 58, h: 88, x: 0.3, y: 0.58, deg: 8 }
];

/** The sticker's four corners in its own untransformed coordinates. */
const corners = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]];

const clampScale = (s) => Math.min(9, Math.max(0.12, s));

export function StickerWorkshop({ page }) {
    const stageRef = useRef(null);
    const selectedRef = useRef(null);
    const modeRef = useRef('local');
    const [selected, setSelected] = useState(null);
    const [mode, setMode] = useState('local');
    const [live, setLive] = useState({});
    modeRef.current = mode;

    useEffect(() => {
        const stage = stageRef.current;
        const made = [];

        // Selection chrome: outline + stem in one SVG, five handle divs. All of it
        // sits on the stage layer and is positioned each frame from the sticker's
        // corners via fromLocalToGlobal — instruments, not scene objects.
        const chrome = node('svg', { class: 'stk-chrome stk-hidden' });
        const outline = node('polygon', { class: 'stk-outline' });
        const stem = node('line', { class: 'stk-stem' });
        chrome.append(outline, stem);
        const handles = [0, 1, 2, 3].map((i) => {
            const h = el('div', 'stk-handle stk-hidden');
            h.dataset.corner = i;
            return h;
        });
        const rotHandle = el('div', 'stk-handle stk-rot stk-hidden');
        stage.append(chrome, ...handles, rotHandle);

        const select = (item) => {
            selectedRef.current = item;
            setSelected(item ? item.name : null);
            made.forEach((m) => { m.card.dataset.selected = m === item; });
        };

        /**
         * Corner drag. The delta is converted into the sticker's local space, the
         * new corner vector is compared against the old one, and the ratio becomes a
         * render-layer scale about the OPPOSITE corner (centerPoint = anchor), so
         * the anchor stays put while the dragged corner follows the pointer.
         */
        const beginResize = (event, index) => {
            const item = selectedRef.current;
            if (!item || !item.card.transformer) return;
            event.stopPropagation();
            event.preventDefault();

            const handle = event.currentTarget;
            handle.setPointerCapture(event.pointerId);

            const t = item.card.transformer;
            t.complete(); // fold anything pending so the render layer starts fresh

            const pts = corners(item.card.offsetWidth, item.card.offsetHeight);
            const anchor = pts[(index + 2) % 4];
            const v0 = { x: pts[index][0] - anchor[0], y: pts[index][1] - anchor[1] };

            const scaleT = item.card.scaleTransform;
            scaleT.centerPoint.x = anchor[0];
            scaleT.centerPoint.y = anchor[1];

            const startX = event.clientX;
            const startY = event.clientY;

            const move = (ev) => {
                const dx = ev.clientX - startX;
                const dy = ev.clientY - startY;
                // THE conversion. fromGlobalToLocalDelta divides the screen vector by
                // the linear part of every frame between screen and sticker (and it
                // excludes the sticker's own render layer, so this mapping is stable
                // for the whole drag). The naive branch is the classic mistake:
                // screen axes used as if they were the sticker's axes.
                const d = modeRef.current === 'local'
                    ? t.fromGlobalToLocalDelta(new DOMPoint(dx, dy))
                    : { x: dx, y: dy };
                scaleT.set(
                    clampScale((v0.x + d.x) / v0.x),
                    clampScale((v0.y + d.y) / v0.y)
                );
                t.reapplyTransforms();
            };
            const up = () => {
                handle.removeEventListener('pointermove', move);
                handle.removeEventListener('pointerup', up);
                handle.removeEventListener('pointercancel', up);
                t.complete(); // fold the render scale into the committed transforms
            };
            handle.addEventListener('pointermove', move);
            handle.addEventListener('pointerup', up);
            handle.addEventListener('pointercancel', up);
        };

        /**
         * Rotate drag: angle about the sticker's centre, on the render layer.
         *
         * The pointer direction from the centre is pulled into LOCAL space with
         * fromGlobalToLocalDelta before taking the angle. A screen-angle delta only
         * equals a local-angle delta while the committed scale is uniform; after a
         * one-axis resize the two diverge, and the local angle is the one that
         * keeps the handle under the pointer.
         */
        const beginRotate = (event) => {
            const item = selectedRef.current;
            if (!item || !item.card.transformer) return;
            event.stopPropagation();
            event.preventDefault();

            rotHandle.setPointerCapture(event.pointerId);

            const t = item.card.transformer;
            t.complete();

            const w = item.card.offsetWidth;
            const h = item.card.offsetHeight;
            const rotT = item.card.rotateTransform;
            rotT.centerPoint.x = w / 2;
            rotT.centerPoint.y = h / 2;

            // The centre is the fixed point of the rotation, so latch it once.
            const centre = t.fromLocalToGlobal(new DOMPoint(w / 2, h / 2));
            const localAngle = (ev) => {
                const d = t.fromGlobalToLocalDelta(
                    new DOMPoint(ev.clientX - centre.x, ev.clientY - centre.y)
                );
                return Math.atan2(d.y, d.x);
            };
            const a0 = localAngle(event);

            const move = (ev) => {
                rotT.set((localAngle(ev) - a0) * 180 / Math.PI);
                t.reapplyTransforms();
            };
            const up = () => {
                rotHandle.removeEventListener('pointermove', move);
                rotHandle.removeEventListener('pointerup', up);
                rotHandle.removeEventListener('pointercancel', up);
                t.complete();
            };
            rotHandle.addEventListener('pointermove', move);
            rotHandle.addEventListener('pointerup', up);
            rotHandle.addEventListener('pointercancel', up);
        };

        handles.forEach((h, i) => h.addEventListener('pointerdown', (ev) => beginResize(ev, i)));
        rotHandle.addEventListener('pointerdown', beginRotate);

        const onStagePointerDown = (event) => {
            if (event.target === stage) select(null);
        };
        stage.addEventListener('pointerdown', onStagePointerDown);

        // Chrome placement, once per frame: read the four corners through
        // fromLocalToGlobal and write outline, handles and the offset rotate handle.
        let chromeShown = false;
        const showChrome = (on) => {
            if (on === chromeShown) return;
            chromeShown = on;
            [chrome, ...handles, rotHandle].forEach((n) => n.classList.toggle('stk-hidden', !on));
        };

        let raf = 0;
        const tick = () => {
            raf = requestAnimationFrame(tick);
            const item = selectedRef.current;
            const t = item && item.card.transformer;
            if (!t || !item.card.isConnected) { showChrome(false); return; }

            const rect = stage.getBoundingClientRect();
            const pts = corners(item.card.offsetWidth, item.card.offsetHeight).map(([x, y]) => {
                const p = t.fromLocalToGlobal(new DOMPoint(x, y));
                return { x: p.x - rect.left, y: p.y - rect.top };
            });

            outline.setAttribute('points', pts.map((p) => \`\${p.x},\${p.y}\`).join(' '));
            pts.forEach((p, i) => {
                handles[i].style.transform = \`translate(\${p.x}px, \${p.y}px)\`;
            });

            // Rotate handle: 30 screen px outward from the top edge's midpoint, away
            // from the centre. Radial rather than edge-normal on purpose: under a
            // non-uniform scale the two differ, and radial keeps the handle exactly
            // on the ray the rotation math tracks.
            const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
            const ctr = { x: (pts[0].x + pts[2].x) / 2, y: (pts[0].y + pts[2].y) / 2 };
            const ox = mid.x - ctr.x;
            const oy = mid.y - ctr.y;
            const len = Math.hypot(ox, oy) || 1;
            const hx = mid.x + (ox / len) * 30;
            const hy = mid.y + (oy / len) * 30;
            stem.setAttribute('x1', mid.x);
            stem.setAttribute('y1', mid.y);
            stem.setAttribute('x2', hx);
            stem.setAttribute('y2', hy);
            rotHandle.style.transform = \`translate(\${hx}px, \${hy}px)\`;

            showChrome(true);
        };
        raf = requestAnimationFrame(tick);

        let disposed = false;
        boot(async () => {
            for (const spec of STICKERS) {
                const card = el('div', 'stk-card');
                const art = node('svg', { viewBox: spec.vb, width: spec.w, height: spec.h });
                art.appendChild(spec.art());
                const label = document.createElement('b');
                label.textContent = spec.name;
                card.append(art, label);
                stage.appendChild(card);

                // Handles own resize and rotation, so the sticker itself only pans.
                const t = await interact(card, { pinch: false, rotate: false });
                if (disposed) { t.destroy(); card.remove(); return; }

                t._translateTransform.set(stage.clientWidth * spec.x, stage.clientHeight * spec.y);
                t._rotateTransform.set(spec.deg);
                t.reapplyTransforms();

                const item = { card, name: spec.name };
                card.addEventListener('pointerdown', () => select(item));
                made.push(item);
            }
        }, () => disposed);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            stage.removeEventListener('pointerdown', onStagePointerDown);
            made.forEach((m) => {
                if (m.card.transformer) m.card.transformer.destroy();
                m.card.remove();
            });
            [chrome, ...handles, rotHandle].forEach((n) => n.remove());
        };
    }, []);

    useTicker(() => {
        const item = selectedRef.current;
        const t = item && item.card.transformer;
        if (!t || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        setLive(ifChanged({
            translate: \`\${d.translateX.toFixed(1)}, \${d.translateY.toFixed(1)}\`,
            rotation: \`\${d.rotation.toFixed(2)}°\`,
            scale: \`\${d.scaleX.toFixed(3)} × \${d.scaleY.toFixed(3)}\`,
            skew: d.skewX.toFixed(4),
            matrix: t.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'StickerWorkshop.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Workshop</h4>
                        <p className="cm-note">
                            Click a sticker to select it, drag to move. Corner handles
                            resize about the opposite corner; the offset handle rotates
                            about the centre. Rotate one first, then resize — the corner
                            keeps following the pointer.
                        </p>
                    </section>
                    <section>
                        <h4>Resize delta space</h4>
                        <div className="cm-switch">
                            <button className="cm-btn" data-active={mode === 'local'}
                                onClick={() => setMode('local')}>local (library)</button>
                            <button className="cm-btn" data-active={mode === 'naive'}
                                onClick={() => setMode('naive')}>naive (screen)</button>
                        </div>
                        <p className="cm-note">
                            Local mode converts the corner drag with{' '}
                            <code>fromGlobalToLocalDelta</code>. Naive mode feeds the raw
                            screen delta straight into the scale — correct at 0°, visibly
                            wrong on any rotated sticker.
                        </p>
                        {mode === 'naive' && (
                            <p className="cm-warn">NAIVE — corners disobey under rotation</p>
                        )}
                    </section>
                    <section>
                        <h4>Selected pose</h4>
                        <Readout rows={[
                            ['sticker', selected ?? '—'],
                            ['translate', selected ? live.translate ?? '—' : '—'],
                            ['rotation', selected ? live.rotation ?? '—' : '—', true],
                            ['scale', selected ? live.scale ?? '—' : '—'],
                            ['skew', selected ? live.skew ?? '—' : '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={selected ? live.matrix : null} />
                    </section>
                </>
            }
            docs={
                <Band label="06 / Sticker Workshop" title="Resize in the object's own frame" accent={page.accent}>
                    <p>
                        The selection chrome never lives inside the sticker. Outline and
                        handles sit on the stage layer and are placed every frame by pushing
                        the sticker's four corners through <code>fromLocalToGlobal</code> —
                        the exact arithmetic the library uses for its own conversions, drawn
                        where you can see it. That is also why the chrome tracks perfectly
                        during a pan: it reads the same composed matrix the renderer writes.
                    </p>
                    <p>
                        A corner drag arrives as a screen-space vector. The obvious
                        implementation applies it directly — grow width by <code>dx</code>,
                        height by <code>dy</code> — which is correct only while the sticker's
                        axes happen to coincide with the screen's. Rotate the sticker 30° and
                        that same <code>dx</code> is part width, part height in the sticker's
                        frame; feeding it to one axis makes the corner slide off the pointer
                        and the shape lurch or shear. <code>fromGlobalToLocalDelta</code>{' '}
                        multiplies the vector by the inverse linear part of every frame
                        between the screen and the sticker, so the drag resizes along the
                        sticker's own axes and the dragged corner follows the pointer
                        exactly, at any rotation. The toggle in the rail keeps the naive
                        version around to compare.
                    </p>
                    <p>
                        The scale itself goes on the render layer with{' '}
                        <code>centerPoint</code> set to the opposite corner, so the anchor is
                        the fixed point of the gesture; <code>complete()</code> folds it into
                        the committed transforms on release. Rotation works the same way
                        about the centre. Plain dragging stays with <code>interact()</code>,
                        with <code>pinch</code> and <code>rotate</code> disabled so the
                        handles own those axes.
                    </p>
                </Band>
            }
        />
    );
}
`,yr=[{name:`MOTH · TILIAE`,art:wn,vb:`-50 -34 100 78`,w:96,h:75,x:.26,y:.24,deg:-14},{name:`AMMONITE`,art:Tn,vb:`-66 -66 132 132`,w:86,h:86,x:.56,y:.5,deg:23},{name:`QUARTZ · HABIT`,art:En,vb:`-30 -48 60 92`,w:58,h:88,x:.3,y:.58,deg:8}],br=(e,t)=>[[0,0],[e,0],[e,t],[0,t]],xr=e=>Math.min(9,Math.max(.12,e));function Sr({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),r=(0,_.useRef)(`local`),[i,a]=(0,_.useState)(null),[o,s]=(0,_.useState)(`local`),[c,l]=(0,_.useState)({});return r.current=o,(0,_.useEffect)(()=>{let e=t.current,i=[],o=V(`svg`,{class:`stk-chrome stk-hidden`}),s=V(`polygon`,{class:`stk-outline`}),c=V(`line`,{class:`stk-stem`});o.append(s,c);let l=[0,1,2,3].map(e=>{let t=B(`div`,`stk-handle stk-hidden`);return t.dataset.corner=e,t}),u=B(`div`,`stk-handle stk-rot stk-hidden`);e.append(o,...l,u);let d=e=>{n.current=e,a(e?e.name:null),i.forEach(t=>{t.card.dataset.selected=t===e})},f=(e,t)=>{let i=n.current;if(!i||!i.card.transformer)return;e.stopPropagation(),e.preventDefault();let a=e.currentTarget;a.setPointerCapture(e.pointerId);let o=i.card.transformer;o.complete();let s=br(i.card.offsetWidth,i.card.offsetHeight),c=s[(t+2)%4],l={x:s[t][0]-c[0],y:s[t][1]-c[1]},u=i.card.scaleTransform;u.centerPoint.x=c[0],u.centerPoint.y=c[1];let d=e.clientX,f=e.clientY,p=e=>{let t=e.clientX-d,n=e.clientY-f,i=r.current===`local`?o.fromGlobalToLocalDelta(new DOMPoint(t,n)):{x:t,y:n};u.set(xr((l.x+i.x)/l.x),xr((l.y+i.y)/l.y)),o.reapplyTransforms()},m=()=>{a.removeEventListener(`pointermove`,p),a.removeEventListener(`pointerup`,m),a.removeEventListener(`pointercancel`,m),o.complete()};a.addEventListener(`pointermove`,p),a.addEventListener(`pointerup`,m),a.addEventListener(`pointercancel`,m)};l.forEach((e,t)=>e.addEventListener(`pointerdown`,e=>f(e,t))),u.addEventListener(`pointerdown`,e=>{let t=n.current;if(!t||!t.card.transformer)return;e.stopPropagation(),e.preventDefault(),u.setPointerCapture(e.pointerId);let r=t.card.transformer;r.complete();let i=t.card.offsetWidth,a=t.card.offsetHeight,o=t.card.rotateTransform;o.centerPoint.x=i/2,o.centerPoint.y=a/2;let s=r.fromLocalToGlobal(new DOMPoint(i/2,a/2)),c=e=>{let t=r.fromGlobalToLocalDelta(new DOMPoint(e.clientX-s.x,e.clientY-s.y));return Math.atan2(t.y,t.x)},l=c(e),d=e=>{o.set((c(e)-l)*180/Math.PI),r.reapplyTransforms()},f=()=>{u.removeEventListener(`pointermove`,d),u.removeEventListener(`pointerup`,f),u.removeEventListener(`pointercancel`,f),r.complete()};u.addEventListener(`pointermove`,d),u.addEventListener(`pointerup`,f),u.addEventListener(`pointercancel`,f)});let p=t=>{t.target===e&&d(null)};e.addEventListener(`pointerdown`,p);let m=!1,h=e=>{e!==m&&(m=e,[o,...l,u].forEach(t=>t.classList.toggle(`stk-hidden`,!e)))},g=0,_=()=>{g=requestAnimationFrame(_);let t=n.current,r=t&&t.card.transformer;if(!r||!t.card.isConnected){h(!1);return}let i=e.getBoundingClientRect(),a=br(t.card.offsetWidth,t.card.offsetHeight).map(([e,t])=>{let n=r.fromLocalToGlobal(new DOMPoint(e,t));return{x:n.x-i.left,y:n.y-i.top}});s.setAttribute(`points`,a.map(e=>`${e.x},${e.y}`).join(` `)),a.forEach((e,t)=>{l[t].style.transform=`translate(${e.x}px, ${e.y}px)`});let o={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2},d={x:(a[0].x+a[2].x)/2,y:(a[0].y+a[2].y)/2},f=o.x-d.x,p=o.y-d.y,m=Math.hypot(f,p)||1,v=o.x+f/m*30,y=o.y+p/m*30;c.setAttribute(`x1`,o.x),c.setAttribute(`y1`,o.y),c.setAttribute(`x2`,v),c.setAttribute(`y2`,y),u.style.transform=`translate(${v}px, ${y}px)`,h(!0)};g=requestAnimationFrame(_);let v=!1;return bn(async()=>{for(let t of yr){let n=B(`div`,`stk-card`),r=V(`svg`,{viewBox:t.vb,width:t.w,height:t.h});r.appendChild(t.art());let a=document.createElement(`b`);a.textContent=t.name,n.append(r,a),e.appendChild(n);let o=await z(n,{pinch:!1,rotate:!1});if(v){o.destroy(),n.remove();return}o._translateTransform.set(e.clientWidth*t.x,e.clientHeight*t.y),o._rotateTransform.set(t.deg),o.reapplyTransforms();let s={card:n,name:t.name};n.addEventListener(`pointerdown`,()=>d(s)),i.push(s)}},()=>v),()=>{v=!0,cancelAnimationFrame(g),e.removeEventListener(`pointerdown`,p),i.forEach(e=>{e.card.transformer&&e.card.transformer.destroy(),e.card.remove()}),[o,...l,u].forEach(e=>e.remove())}},[]),on(()=>{let e=n.current,t=e&&e.card.transformer;if(!t||!t.elementMatrix)return;let r=Re(t.elementMatrix);l(an({translate:`${r.translateX.toFixed(1)}, ${r.translateY.toFixed(1)}`,rotation:`${r.rotation.toFixed(2)}°`,scale:`${r.scaleX.toFixed(3)} × ${r.scaleY.toFixed(3)}`,skew:r.skewX.toFixed(4),matrix:t.elementMatrix}))}),(0,I.jsx)(rn,{page:e,stageRef:t,source:{"StickerWorkshop.jsx":vr},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Workshop`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Click a sticker to select it, drag to move. Corner handles resize about the opposite corner; the offset handle rotates about the centre. Rotate one first, then resize — the corner keeps following the pointer.`})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Resize delta space`}),(0,I.jsxs)(`div`,{className:`cm-switch`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":o===`local`,onClick:()=>s(`local`),children:`local (library)`}),(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":o===`naive`,onClick:()=>s(`naive`),children:`naive (screen)`})]}),(0,I.jsxs)(`p`,{className:`cm-note`,children:[`Local mode converts the corner drag with`,` `,(0,I.jsx)(`code`,{children:`fromGlobalToLocalDelta`}),`. Naive mode feeds the raw screen delta straight into the scale — correct at 0°, visibly wrong on any rotated sticker.`]}),o===`naive`&&(0,I.jsx)(`p`,{className:`cm-warn`,children:`NAIVE — corners disobey under rotation`})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Selected pose`}),(0,I.jsx)(R,{rows:[[`sticker`,i??`—`],[`translate`,i?c.translate??`—`:`—`],[`rotation`,i?c.rotation??`—`:`—`,!0],[`scale`,i?c.scale??`—`:`—`],[`skew`,i?c.skew??`—`:`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Composed matrix`}),(0,I.jsx)(tn,{m:i?c.matrix:null})]})]}),docs:(0,I.jsxs)(en,{label:`06 / Sticker Workshop`,title:`Resize in the object's own frame`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`The selection chrome never lives inside the sticker. Outline and handles sit on the stage layer and are placed every frame by pushing the sticker's four corners through `,(0,I.jsx)(`code`,{children:`fromLocalToGlobal`}),` — the exact arithmetic the library uses for its own conversions, drawn where you can see it. That is also why the chrome tracks perfectly during a pan: it reads the same composed matrix the renderer writes.`]}),(0,I.jsxs)(`p`,{children:[`A corner drag arrives as a screen-space vector. The obvious implementation applies it directly — grow width by `,(0,I.jsx)(`code`,{children:`dx`}),`, height by `,(0,I.jsx)(`code`,{children:`dy`}),` — which is correct only while the sticker's axes happen to coincide with the screen's. Rotate the sticker 30° and that same `,(0,I.jsx)(`code`,{children:`dx`}),` is part width, part height in the sticker's frame; feeding it to one axis makes the corner slide off the pointer and the shape lurch or shear. `,(0,I.jsx)(`code`,{children:`fromGlobalToLocalDelta`}),` `,`multiplies the vector by the inverse linear part of every frame between the screen and the sticker, so the drag resizes along the sticker's own axes and the dragged corner follows the pointer exactly, at any rotation. The toggle in the rail keeps the naive version around to compare.`]}),(0,I.jsxs)(`p`,{children:[`The scale itself goes on the render layer with`,` `,(0,I.jsx)(`code`,{children:`centerPoint`}),` set to the opposite corner, so the anchor is the fixed point of the gesture; `,(0,I.jsx)(`code`,{children:`complete()`}),` folds it into the committed transforms on release. Rotation works the same way about the centre. Plain dragging stays with `,(0,I.jsx)(`code`,{children:`interact()`}),`, with `,(0,I.jsx)(`code`,{children:`pinch`}),` and `,(0,I.jsx)(`code`,{children:`rotate`}),` disabled so the handles own those axes.`]})]})})}function Cr(e,t){let n=(t-e)%360;return n>180&&(n-=360),n<-180&&(n+=360),n}var wr=e=>e<.5?2*e*e:1-(-2*e+2)**2/2;function Tr(e){let t=getComputedStyle(e),n=parseFloat(t.width),r=parseFloat(t.height);if(!Number.isFinite(n)||!Number.isFinite(r))return{width:e.offsetWidth||100,height:e.offsetHeight||100};if(t.boxSizing===`border-box`)return{width:n,height:r};let i=(e,n)=>(parseFloat(t[e])||0)+(parseFloat(t[n])||0);return{width:n+i(`paddingLeft`,`paddingRight`)+i(`borderLeftWidth`,`borderRightWidth`),height:r+i(`paddingTop`,`paddingBottom`)+i(`borderTopWidth`,`borderBottomWidth`)}}function Er(e,t,n){let{viewport:r,padding:i=.18,duration:a=650}=n,o=t.element,s=n.bounds||{x:0,y:0,...Tr(o)},c=e.composedGlobalAffine(),l=t.composedGlobalAffine(),[u,d,f,p,m,h]=c,g=u*p-d*f,_=p/g,v=-d/g,y=-f/g,b=u/g,x=-(_*m+y*h),S=-(v*m+b*h),[C,w,T,ee,E,D]=l,O=new DOMMatrix([_*C+y*w,v*C+b*w,_*T+y*ee,v*T+b*ee,_*E+y*D+x,v*E+b*D+S]),k=Re(O),te=s.x+s.width/2,A=s.y+s.height/2,j=O.a*te+O.c*A+O.e,M=O.b*te+O.d*A+O.f,ne=Math.abs(k.scaleX)*s.width,N=Math.abs(k.scaleY)*s.height,P=Math.min(r.width*(1-i)/Math.max(ne,1),r.height*(1-i)/Math.max(N,1)),re=-k.rotation,ie=re*Math.PI/180,ae=Math.cos(ie),oe=Math.sin(ie),se={rotation:re,scale:P,x:r.width/2-P*(ae*j-oe*M),y:r.height/2-P*(oe*j+ae*M)},F={rotation:e._rotateTransform.angle,scale:e._scaleTransform.x,x:e._translateTransform.x,y:e._translateTransform.y},ce=Cr(F.rotation,se.rotation),le=F.rotation*Math.PI/180,ue={x:F.x+F.scale*(Math.cos(le)*j-Math.sin(le)*M),y:F.y+F.scale*(Math.sin(le)*j+Math.cos(le)*M)},de={x:r.width/2,y:r.height/2};e._cameraFlight&&cancelAnimationFrame(e._cameraFlight);let fe=t=>{let n=wr(t),r=(F.rotation+ce*n)*Math.PI/180,i=F.scale*(se.scale/F.scale)**+n,a=ue.x+(de.x-ue.x)*n,o=ue.y+(de.y-ue.y)*n;e._rotateTransform.set(F.rotation+ce*n),e._scaleTransform.set(i,i),e._translateTransform.set(a-i*(Math.cos(r)*j-Math.sin(r)*M),o-i*(Math.sin(r)*j+Math.cos(r)*M)),e.reapplyTransforms()};return a?new Promise(t=>{let n=performance.now(),r=()=>{let i=Math.min(1,(performance.now()-n)/a);fe(i),i<1?e._cameraFlight=requestAnimationFrame(r):(e._cameraFlight=null,t())};e._cameraFlight=requestAnimationFrame(r)}):(fe(1),Promise.resolve())}var Dr=`import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import { frameTarget } from '../demos/camera.js';
import { ammonite, moth, node, quartz } from '../demos/art.js';

import ownSource from './DomFocusAtlas.jsx?raw';
import './cluster-b.css';

/**
 * 07 · DOM Focus Atlas.
 *
 * A world of nested, deliberately rotated plates under one camera transformer.
 * Double-click anything and frameTarget animates the camera until that object
 * fills the stage UPRIGHT: the camera counter-rotates by the target's accumulated
 * rotation within the world, which is what makes the framing rotation-aware.
 */

const REGIONS = [
    {
        name: 'VITRINE A', x: -470, y: -260, deg: -9, w: 300, h: 220,
        specimens: [
            { name: 'MOTH · A1', art: moth, vb: '-50 -34 100 78', w: 88, h: 69, x: 18, y: 52, deg: 12 },
            { name: 'AMMONITE · A2', art: ammonite, vb: '-66 -66 132 132', w: 76, h: 76, x: 158, y: 58, deg: -24 }
        ]
    },
    {
        name: 'VITRINE B', x: 150, y: -250, deg: 14, w: 300, h: 220,
        specimens: [
            { name: 'QUARTZ · B1', art: quartz, vb: '-30 -48 60 92', w: 52, h: 80, x: 24, y: 56, deg: -8 },
            { name: 'MOTH · B2', art: moth, vb: '-50 -34 100 78', w: 88, h: 69, x: 158, y: 66, deg: 31 }
        ]
    },
    {
        name: 'VITRINE C', x: -150, y: 70, deg: -4, w: 300, h: 220,
        specimens: [
            { name: 'AMMONITE · C1', art: ammonite, vb: '-66 -66 132 132', w: 76, h: 76, x: 88, y: 54, deg: 17 }
        ]
    }
];

const LOOSE = [
    { name: 'LOOSE FIND · Q2', art: quartz, vb: '-30 -48 60 92', w: 52, h: 80, x: 250, y: 110, deg: -28 }
];

/**
 * The world's extents in world coordinates, for framing back out. Rotation is
 * ignored (a few degrees changes the box marginally) and a margin absorbs it.
 */
function worldBounds() {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const fold = (x, y, w, h) => {
        minX = Math.min(minX, x); minY = Math.min(minY, y);
        maxX = Math.max(maxX, x + w); maxY = Math.max(maxY, y + h);
    };
    REGIONS.forEach((r) => fold(r.x, r.y, r.w, r.h));
    LOOSE.forEach((s) => fold(s.x, s.y, 122, 130));
    const margin = 40;
    return {
        x: minX - margin, y: minY - margin,
        width: maxX - minX + 2 * margin, height: maxY - minY + 2 * margin
    };
}

const normalizeDeg = (deg) => ((deg % 360) + 540) % 360 - 180;

const ALL_NAMES = [
    ...REGIONS.flatMap((r) => [r.name, ...r.specimens.map((s) => s.name)]),
    ...LOOSE.map((s) => s.name)
];

export function DomFocusAtlas({ page }) {
    const stageRef = useRef(null);
    const cameraRef = useRef(null);
    const apiRef = useRef(null);
    const [focused, setFocused] = useState(null);
    const [landing, setLanding] = useState(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        const camera = el('div', 'dfa-camera');
        const plane = el('div', 'dfa-plane');
        camera.appendChild(plane);
        stage.appendChild(camera);

        const items = new Map(); // name -> { name, path, element }
        const created = [];      // transformers, in creation order

        const viewport = () => ({ width: stage.clientWidth, height: stage.clientHeight });

        const setFocusAttr = (item) => {
            items.forEach((m) => { m.element.dataset.focus = m === item; });
        };

        /** Reads the ACTUAL end pose after a flight: screen centring and rotation. */
        const measureLanding = (item) => {
            // The CSS write is deferred one frame behind the model, so measure after
            // the next frame has committed.
            requestAnimationFrame(() => requestAnimationFrame(() => {
                const t = item.element.transformer;
                if (!t || !stage.isConnected) return;
                const r = item.element.getBoundingClientRect();
                const s = stage.getBoundingClientRect();
                setLanding({
                    dx: ((r.left + r.width / 2) - (s.left + s.width / 2)).toFixed(2),
                    dy: ((r.top + r.height / 2) - (s.top + s.height / 2)).toFixed(2),
                    rot: normalizeDeg(t.globalRotation).toFixed(3)
                });
            }));
        };

        const focus = (item) => {
            const cam = cameraRef.current;
            if (!cam || !item.element.transformer) return;
            setFocused({ name: item.name, path: item.path });
            setFocusAttr(item);
            frameTarget(cam, item.element.transformer, { viewport: viewport() })
                .then(() => measureLanding(item));
        };

        // Framing the camera against ITSELF makes the relative matrix the identity,
        // so explicit world-coordinate bounds frame the whole atlas upright.
        const frameOut = (duration = 650) => {
            const cam = cameraRef.current;
            if (!cam) return;
            setFocused(null);
            setLanding(null);
            setFocusAttr(null);
            frameTarget(cam, cam, { viewport: viewport(), bounds: worldBounds(), duration });
        };

        apiRef.current = {
            focus: (name) => { const item = items.get(name); if (item) focus(item); },
            frameOut: () => frameOut()
        };

        const onKey = (event) => {
            if (event.key === 'Escape') frameOut();
        };
        window.addEventListener('keydown', onKey);
        camera.addEventListener('dblclick', () => frameOut());

        const register = (element, name, path) => {
            const item = { name, path, element };
            items.set(name, item);
            element.addEventListener('dblclick', (event) => {
                event.stopPropagation();
                focus(item);
            });
            return item;
        };

        const buildSpecimen = (spec) => {
            const card = el('div', 'dfa-spec');
            const art = node('svg', { viewBox: spec.vb, width: spec.w, height: spec.h });
            art.appendChild(spec.art());
            const label = document.createElement('b');
            label.textContent = spec.name;
            card.append(art, label);
            return card;
        };

        let disposed = false;
        boot(async () => {
            const cam = await interact(camera);
            if (disposed) { cam.destroy(); return; }
            cameraRef.current = cam;
            created.push(cam);
            cam._translateTransform.set(stage.clientWidth / 2, stage.clientHeight / 2);
            cam.reapplyTransforms();

            const pose = (t, x, y, deg) => {
                t._translateTransform.set(x, y);
                t._rotateTransform.set(deg);
                t.reapplyTransforms();
            };

            for (const region of REGIONS) {
                const plate = el('div', 'dfa-region',
                    \`width:\${region.w}px;height:\${region.h}px\`);
                const head = document.createElement('header');
                head.innerHTML = \`<b>\${region.name}</b><span>θ \${region.deg}°</span>\`;
                plate.appendChild(head);
                camera.appendChild(plate);

                const rt = await interact(plate);
                if (disposed) { rt.destroy(); return; }
                created.push(rt);
                pose(rt, region.x, region.y, region.deg);
                register(plate, region.name, ['WORLD', region.name]);

                for (const spec of region.specimens) {
                    const card = buildSpecimen(spec);
                    plate.appendChild(card);
                    const st = await interact(card);
                    if (disposed) { st.destroy(); return; }
                    created.push(st);
                    pose(st, spec.x, spec.y, spec.deg);
                    register(card, spec.name, ['WORLD', region.name, spec.name]);
                }
            }

            for (const spec of LOOSE) {
                const card = buildSpecimen(spec);
                camera.appendChild(card);
                const st = await interact(card);
                if (disposed) { st.destroy(); return; }
                created.push(st);
                pose(st, spec.x, spec.y, spec.deg);
                register(card, spec.name, ['WORLD', spec.name]);
            }

            // Land on the whole-world view immediately; flights start from here.
            frameOut(0);
        }, () => disposed);

        return () => {
            disposed = true;
            window.removeEventListener('keydown', onKey);
            apiRef.current = null;
            cameraRef.current = null;
            // Leaf-first, so no destroyed parent is consulted during teardown.
            created.reverse().forEach((t) => t.destroy());
            camera.remove();
        };
    }, []);

    useTicker(() => {
        const cam = cameraRef.current;
        if (!cam || !cam.elementMatrix) return;
        const d = matrixUtils.decompose(cam.elementMatrix);
        setLive(ifChanged({
            scale: d.scaleX.toFixed(4),
            rotation: \`\${d.rotation.toFixed(2)}°\`,
            x: d.translateX.toFixed(1),
            y: d.translateY.toFixed(1),
            matrix: cam.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'DomFocusAtlas.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Atlas</h4>
                        <p className="cm-note">
                            Drag the background to pan the camera; wheel zooms, alt+wheel
                            rotates. Every plate is itself transformable. Double-click any
                            object to frame it upright; Esc or double-click the background
                            frames the whole world again.
                        </p>
                    </section>
                    <section>
                        <h4>Focus</h4>
                        <Readout rows={[
                            ['breadcrumb', focused ? focused.path.join(' / ') : 'WORLD', true]
                        ]} />
                        <div className="dfa-jump" style={{ marginTop: 8 }}>
                            {ALL_NAMES.map((name) => (
                                <button key={name} className="cm-btn"
                                    data-active={focused ? focused.name === name : false}
                                    onClick={() => apiRef.current && apiRef.current.focus(name)}>
                                    {name}
                                </button>
                            ))}
                            <button className="cm-btn"
                                onClick={() => apiRef.current && apiRef.current.frameOut()}>
                                ⌂ whole world
                            </button>
                        </div>
                    </section>
                    <section>
                        <h4>Landing</h4>
                        <p className="cm-note">
                            Measured after each flight, from the element's real screen box
                            and <code>globalRotation</code> — not from the animation's goal.
                        </p>
                        <Readout rows={[
                            ['Δcentre x', landing ? \`\${landing.dx} px\` : '—'],
                            ['Δcentre y', landing ? \`\${landing.dy} px\` : '—'],
                            ['global θ', landing ? \`\${landing.rot}°\` : '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Camera</h4>
                        <Readout rows={[
                            ['scale', live.scale ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['translate', live.x ? \`\${live.x}, \${live.y}\` : '—']
                        ]} />
                        <div style={{ marginTop: 8 }}>
                            <MatrixPlate m={live.matrix} />
                        </div>
                    </section>
                </>
            }
            docs={
                <Band label="07 / DOM Focus Atlas" title="Rotation-aware framing" accent={page.accent}>
                    <p>
                        The camera is an ordinary transformer on the world container;
                        the vitrines and specimens are transformers nested inside it, each
                        holding its own rotation. Framing a target is pure matrix algebra:
                        the target's frame relative to the world is world⁻¹ · target, both
                        taken from <code>composedGlobalAffine</code>, and decomposing that
                        relative matrix yields the rotation the camera must cancel, the
                        scale that fits the padded viewport, and the centre to move to.
                        Nothing is measured from the screen — the goal pose falls out of
                        the same arithmetic every pointer conversion uses.
                    </p>
                    <p>
                        Rotation-awareness is the part naive "zoom to element" code gets
                        wrong. A specimen at 31° inside a vitrine at 14° is 45° off the
                        screen axis; fitting its axis-aligned bounding box wastes space and
                        leaves it tilted. Here the camera's goal rotation is the negative of
                        the target's accumulated rotation, so the object always lands
                        upright — and the landing readout proves it, reporting the element's
                        real screen-box offset from the stage centre and its{' '}
                        <code>globalRotation</code> after every flight, typically fractions
                        of a pixel and millidegrees.
                    </p>
                    <p>
                        Framing back out reuses the same flight: calling{' '}
                        <code>frameTarget</code> with the camera as its own target makes the
                        relative matrix the identity, so explicit world-coordinate bounds
                        describe the whole atlas and the camera eases home along the same
                        curve — shortest-path rotation, geometric scale interpolation
                        (linear zoom reads as a stall), eased translation.
                    </p>
                </Band>
            }
        />
    );
}
`,Or=[{name:`VITRINE A`,x:-470,y:-260,deg:-9,w:300,h:220,specimens:[{name:`MOTH · A1`,art:wn,vb:`-50 -34 100 78`,w:88,h:69,x:18,y:52,deg:12},{name:`AMMONITE · A2`,art:Tn,vb:`-66 -66 132 132`,w:76,h:76,x:158,y:58,deg:-24}]},{name:`VITRINE B`,x:150,y:-250,deg:14,w:300,h:220,specimens:[{name:`QUARTZ · B1`,art:En,vb:`-30 -48 60 92`,w:52,h:80,x:24,y:56,deg:-8},{name:`MOTH · B2`,art:wn,vb:`-50 -34 100 78`,w:88,h:69,x:158,y:66,deg:31}]},{name:`VITRINE C`,x:-150,y:70,deg:-4,w:300,h:220,specimens:[{name:`AMMONITE · C1`,art:Tn,vb:`-66 -66 132 132`,w:76,h:76,x:88,y:54,deg:17}]}],kr=[{name:`LOOSE FIND · Q2`,art:En,vb:`-30 -48 60 92`,w:52,h:80,x:250,y:110,deg:-28}];function Ar(){let e=1/0,t=1/0,n=-1/0,r=-1/0,i=(i,a,o,s)=>{e=Math.min(e,i),t=Math.min(t,a),n=Math.max(n,i+o),r=Math.max(r,a+s)};return Or.forEach(e=>i(e.x,e.y,e.w,e.h)),kr.forEach(e=>i(e.x,e.y,122,130)),{x:e-40,y:t-40,width:n-e+80,height:r-t+80}}var jr=e=>(e%360+540)%360-180,Mr=[...Or.flatMap(e=>[e.name,...e.specimens.map(e=>e.name)]),...kr.map(e=>e.name)];function Nr({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),r=(0,_.useRef)(null),[i,a]=(0,_.useState)(null),[o,s]=(0,_.useState)(null),[c,l]=(0,_.useState)({});return(0,_.useEffect)(()=>{let e=t.current,i=B(`div`,`dfa-camera`),o=B(`div`,`dfa-plane`);i.appendChild(o),e.appendChild(i);let c=new Map,l=[],u=()=>({width:e.clientWidth,height:e.clientHeight}),d=e=>{c.forEach(t=>{t.element.dataset.focus=t===e})},f=t=>{requestAnimationFrame(()=>requestAnimationFrame(()=>{let n=t.element.transformer;if(!n||!e.isConnected)return;let r=t.element.getBoundingClientRect(),i=e.getBoundingClientRect();s({dx:(r.left+r.width/2-(i.left+i.width/2)).toFixed(2),dy:(r.top+r.height/2-(i.top+i.height/2)).toFixed(2),rot:jr(n.globalRotation).toFixed(3)})}))},p=e=>{let t=n.current;!t||!e.element.transformer||(a({name:e.name,path:e.path}),d(e),Er(t,e.element.transformer,{viewport:u()}).then(()=>f(e)))},m=(e=650)=>{let t=n.current;t&&(a(null),s(null),d(null),Er(t,t,{viewport:u(),bounds:Ar(),duration:e}))};r.current={focus:e=>{let t=c.get(e);t&&p(t)},frameOut:()=>m()};let h=e=>{e.key===`Escape`&&m()};window.addEventListener(`keydown`,h),i.addEventListener(`dblclick`,()=>m());let g=(e,t,n)=>{let r={name:t,path:n,element:e};return c.set(t,r),e.addEventListener(`dblclick`,e=>{e.stopPropagation(),p(r)}),r},_=e=>{let t=B(`div`,`dfa-spec`),n=V(`svg`,{viewBox:e.vb,width:e.w,height:e.h});n.appendChild(e.art());let r=document.createElement(`b`);return r.textContent=e.name,t.append(n,r),t},v=!1;return bn(async()=>{let t=await z(i);if(v){t.destroy();return}n.current=t,l.push(t),t._translateTransform.set(e.clientWidth/2,e.clientHeight/2),t.reapplyTransforms();let r=(e,t,n,r)=>{e._translateTransform.set(t,n),e._rotateTransform.set(r),e.reapplyTransforms()};for(let e of Or){let t=B(`div`,`dfa-region`,`width:${e.w}px;height:${e.h}px`),n=document.createElement(`header`);n.innerHTML=`<b>${e.name}</b><span>θ ${e.deg}°</span>`,t.appendChild(n),i.appendChild(t);let a=await z(t);if(v){a.destroy();return}l.push(a),r(a,e.x,e.y,e.deg),g(t,e.name,[`WORLD`,e.name]);for(let n of e.specimens){let i=_(n);t.appendChild(i);let a=await z(i);if(v){a.destroy();return}l.push(a),r(a,n.x,n.y,n.deg),g(i,n.name,[`WORLD`,e.name,n.name])}}for(let e of kr){let t=_(e);i.appendChild(t);let n=await z(t);if(v){n.destroy();return}l.push(n),r(n,e.x,e.y,e.deg),g(t,e.name,[`WORLD`,e.name])}m(0)},()=>v),()=>{v=!0,window.removeEventListener(`keydown`,h),r.current=null,n.current=null,l.reverse().forEach(e=>e.destroy()),i.remove()}},[]),on(()=>{let e=n.current;if(!e||!e.elementMatrix)return;let t=Re(e.elementMatrix);l(an({scale:t.scaleX.toFixed(4),rotation:`${t.rotation.toFixed(2)}°`,x:t.translateX.toFixed(1),y:t.translateY.toFixed(1),matrix:e.elementMatrix}))}),(0,I.jsx)(rn,{page:e,stageRef:t,source:{"DomFocusAtlas.jsx":Dr},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Atlas`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Drag the background to pan the camera; wheel zooms, alt+wheel rotates. Every plate is itself transformable. Double-click any object to frame it upright; Esc or double-click the background frames the whole world again.`})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Focus`}),(0,I.jsx)(R,{rows:[[`breadcrumb`,i?i.path.join(` / `):`WORLD`,!0]]}),(0,I.jsxs)(`div`,{className:`dfa-jump`,style:{marginTop:8},children:[Mr.map(e=>(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":i?i.name===e:!1,onClick:()=>r.current&&r.current.focus(e),children:e},e)),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>r.current&&r.current.frameOut(),children:`⌂ whole world`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Landing`}),(0,I.jsxs)(`p`,{className:`cm-note`,children:[`Measured after each flight, from the element's real screen box and `,(0,I.jsx)(`code`,{children:`globalRotation`}),` — not from the animation's goal.`]}),(0,I.jsx)(R,{rows:[[`Δcentre x`,o?`${o.dx} px`:`—`],[`Δcentre y`,o?`${o.dy} px`:`—`],[`global θ`,o?`${o.rot}°`:`—`,!0]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Camera`}),(0,I.jsx)(R,{rows:[[`scale`,c.scale??`—`],[`rotation`,c.rotation??`—`],[`translate`,c.x?`${c.x}, ${c.y}`:`—`]]}),(0,I.jsx)(`div`,{style:{marginTop:8},children:(0,I.jsx)(tn,{m:c.matrix})})]})]}),docs:(0,I.jsxs)(en,{label:`07 / DOM Focus Atlas`,title:`Rotation-aware framing`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`The camera is an ordinary transformer on the world container; the vitrines and specimens are transformers nested inside it, each holding its own rotation. Framing a target is pure matrix algebra: the target's frame relative to the world is world⁻¹ · target, both taken from `,(0,I.jsx)(`code`,{children:`composedGlobalAffine`}),`, and decomposing that relative matrix yields the rotation the camera must cancel, the scale that fits the padded viewport, and the centre to move to. Nothing is measured from the screen — the goal pose falls out of the same arithmetic every pointer conversion uses.`]}),(0,I.jsxs)(`p`,{children:[`Rotation-awareness is the part naive "zoom to element" code gets wrong. A specimen at 31° inside a vitrine at 14° is 45° off the screen axis; fitting its axis-aligned bounding box wastes space and leaves it tilted. Here the camera's goal rotation is the negative of the target's accumulated rotation, so the object always lands upright — and the landing readout proves it, reporting the element's real screen-box offset from the stage centre and its`,` `,(0,I.jsx)(`code`,{children:`globalRotation`}),` after every flight, typically fractions of a pixel and millidegrees.`]}),(0,I.jsxs)(`p`,{children:[`Framing back out reuses the same flight: calling`,` `,(0,I.jsx)(`code`,{children:`frameTarget`}),` with the camera as its own target makes the relative matrix the identity, so explicit world-coordinate bounds describe the whole atlas and the camera eases home along the same curve — shortest-path rotation, geometric scale interpolation (linear zoom reads as a stall), eased translation.`]})]})})}var Pr=`import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';

import ownSource from './CanvasFocusAtlas.jsx?raw';
import './cluster-b.css';

/**
 * 08 · Canvas Focus Atlas.
 *
 * The Canvas twin of the DOM atlas. The scene is pure data — nested nodes, each
 * holding a local affine [a, b, c, d, e, f] — drawn through one interact() camera
 * whose callback returns false, so the matrix feeds the canvas instead of CSS.
 * Hit testing, dragging in a parent's space and rotation-aware framing are all
 * the same affine algebra the library applies to DOM elements.
 */

/* ---- plain affine helpers (column-vector, same convention as DOMMatrix) ---- */

const IDENT = [1, 0, 0, 1, 0, 0];

/** translate(x, y) · rotate(deg) · scale(s), built directly from trig. */
const rts = (x, y, deg, s = 1) => {
    const r = deg * Math.PI / 180;
    const c = Math.cos(r) * s;
    const n = Math.sin(r) * s;
    return [c, n, -n, c, x, y];
};

const mul = (p, q) => [
    p[0] * q[0] + p[2] * q[1],
    p[1] * q[0] + p[3] * q[1],
    p[0] * q[2] + p[2] * q[3],
    p[1] * q[2] + p[3] * q[3],
    p[0] * q[4] + p[2] * q[5] + p[4],
    p[1] * q[4] + p[3] * q[5] + p[5]
];

const inv = (m) => {
    const det = m[0] * m[3] - m[1] * m[2];
    const ia = m[3] / det, ib = -m[1] / det, ic = -m[2] / det, id = m[0] / det;
    return [ia, ib, ic, id, -(ia * m[4] + ic * m[5]), -(ib * m[4] + id * m[5])];
};

const apply = (m, x, y) => ({ x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5] });

const degOf = (m) => Math.atan2(m[1], m[0]) * 180 / Math.PI;

const normalizeDeg = (deg) => ((deg % 360) + 540) % 360 - 180;

/* ---- the scene, as data ---------------------------------------------------- */

const SCENE = {
    name: 'FIELD PLAN', kind: 'root', x: -440, y: -280, deg: 0, w: 880, h: 560,
    children: [
        {
            name: 'BENCH A', kind: 'bench', x: 60, y: 64, deg: -10, w: 320, h: 200,
            children: [
                { name: 'MOTH · CA1', kind: 'moth', x: 28, y: 46, deg: 16, w: 118, h: 100 },
                { name: 'AMMONITE · CA2', kind: 'ammonite', x: 178, y: 52, deg: -22, w: 112, h: 112 }
            ]
        },
        {
            name: 'BENCH B', kind: 'bench', x: 470, y: 250, deg: 12, w: 320, h: 200,
            children: [
                { name: 'QUARTZ · CB1', kind: 'quartz', x: 36, y: 44, deg: -14, w: 88, h: 122 },
                { name: 'MOTH · CB2', kind: 'moth', x: 168, y: 56, deg: 27, w: 118, h: 100 }
            ]
        },
        { name: 'LOOSE FIND · CQ', kind: 'quartz', x: 150, y: 372, deg: -30, w: 88, h: 122 }
    ]
};

const MONO = "'SF Mono', ui-monospace, Menlo, monospace";

/* ---- specimen artwork, drawn in node-local coordinates --------------------- */

function drawMoth(ctx, colors, hair) {
    for (const s of [-1, 1]) {
        ctx.strokeStyle = colors.ink;
        ctx.lineWidth = hair;
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.bezierCurveTo(s * 14, -26, s * 40, -24, s * 44, -6);
        ctx.bezierCurveTo(s * 46, 8, s * 26, 14, 0, 6);
        ctx.closePath();
        ctx.moveTo(0, 5);
        ctx.bezierCurveTo(s * 16, 10, s * 30, 18, s * 26, 30);
        ctx.bezierCurveTo(s * 22, 38, s * 8, 30, 0, 14);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = colors.yellow;
        ctx.lineWidth = hair * 0.6;
        ctx.beginPath();
        for (let i = 1; i <= 3; i++) {
            ctx.moveTo(0, 0);
            ctx.lineTo(s * (12 + i * 10), -18 + i * 7);
        }
        ctx.stroke();
    }
    ctx.fillStyle = colors.yellow;
    ctx.beginPath();
    ctx.ellipse(0, 4, 3.2, 15, 0, 0, Math.PI * 2);
    ctx.fill();
}

function drawAmmonite(ctx, colors, hair) {
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = hair;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
        const a = (i / 260) * Math.PI * 6;
        const r = 2.2 * Math.exp(0.176 * a);
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = colors.yellow;
    ctx.lineWidth = hair * 0.6;
    ctx.beginPath();
    for (let i = 6; i <= 26; i++) {
        const a = (i / 26) * Math.PI * 6;
        const r = 2.2 * Math.exp(0.176 * a);
        ctx.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.stroke();
}

function drawQuartz(ctx, colors, hair) {
    const poly = (points) => {
        ctx.beginPath();
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
    };
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = hair;
    poly([[-18, -6], [0, -16], [18, -6], [18, 26], [0, 36], [-18, 26]]);
    ctx.stroke();
    poly([[-18, -6], [0, -16], [18, -6], [0, -40]]);
    ctx.stroke();
    ctx.strokeStyle = colors.yellow;
    ctx.lineWidth = hair * 0.6;
    ctx.beginPath();
    ctx.moveTo(-18, -6); ctx.lineTo(0, 4); ctx.lineTo(18, -6);
    ctx.moveTo(0, 4); ctx.lineTo(0, 36);
    ctx.stroke();
}

const ART = {
    moth: { draw: drawMoth, fit: 1 },
    ammonite: { draw: drawAmmonite, fit: 0.8 },
    quartz: { draw: drawQuartz, fit: 1.25 }
};

export function CanvasFocusAtlas({ page }) {
    const stageRef = useRef(null);
    const sceneRef = useRef(null);
    const [focused, setFocused] = useState(null);
    const [landing, setLanding] = useState(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        const canvas = el('canvas', 'cfa-canvas');
        const overlay = el('div', 'cfa-overlay');
        const probe = el('span', null, 'position:absolute;visibility:hidden;pointer-events:none');
        stage.append(canvas, probe, overlay);
        const ctx = canvas.getContext('2d');

        // Build node objects from the data: local affine, parent link, world slot.
        const flat = [];
        const build = (spec, parent) => {
            const node = {
                name: spec.name, kind: spec.kind, w: spec.w, h: spec.h,
                parent, local: rts(spec.x, spec.y, spec.deg), world: null,
                path: parent ? [...parent.path, spec.name] : [spec.name],
                children: []
            };
            flat.push(node);
            (spec.children || []).forEach((child) => node.children.push(build(child, node)));
            return node;
        };
        const root = build(SCENE, null);

        const computeWorlds = () => {
            for (const node of flat) {
                node.world = node.parent ? mul(node.parent.world, node.local) : node.local;
            }
        };
        computeWorlds();

        const state = { camera: null, selected: null, dragging: false, flight: null, dpr: 1 };
        sceneRef.current = state;

        /* ---- colours, resolved from the live theme tokens ------------------- */

        let colorCache = null;
        const resolveColors = () => {
            probe.style.color = 'var(--cm-coral)';
            const key = getComputedStyle(probe).color;
            if (colorCache && colorCache.key === key) return colorCache;
            const get = (token) => {
                probe.style.color = token;
                return getComputedStyle(probe).color;
            };
            colorCache = {
                key,
                coral: key,
                yellow: get('var(--cm-yellow)'),
                ink: get('var(--color-text)'),
                dim: get('var(--color-text-tertiary)'),
                rule: get('var(--cm-rule-strong)'),
                panel: get('var(--cm-panel)')
            };
            return colorCache;
        };

        /* ---- drawing --------------------------------------------------------- */

        const drawNode = (node, colors, hair, selected) => {
            if (node.kind === 'root') {
                ctx.strokeStyle = colors.rule;
                ctx.lineWidth = hair;
                ctx.strokeRect(0, 0, node.w, node.h);
                // Survey crosses, so motion is legible even between objects.
                ctx.strokeStyle = colors.dim;
                ctx.lineWidth = hair * 0.6;
                ctx.beginPath();
                for (let x = 110; x < node.w; x += 110) {
                    for (let y = 110; y < node.h; y += 110) {
                        ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
                        ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4);
                    }
                }
                ctx.stroke();
                ctx.fillStyle = colors.dim;
                ctx.font = \`10px \${MONO}\`;
                ctx.fillText('FIELD PLAN — SHEET 08', 12, 18);
            } else if (node.kind === 'bench') {
                ctx.fillStyle = colors.panel;
                ctx.fillRect(0, 0, node.w, node.h);
                ctx.strokeStyle = colors.rule;
                ctx.lineWidth = hair;
                ctx.strokeRect(0, 0, node.w, node.h);
                ctx.beginPath();
                ctx.moveTo(0, 26); ctx.lineTo(node.w, 26);
                ctx.stroke();
                ctx.fillStyle = colors.coral;
                ctx.font = \`10px \${MONO}\`;
                ctx.fillText(node.name, 10, 17);
                ctx.fillStyle = colors.dim;
                // Right after the name, where a rotated specimen cannot cover it.
                ctx.fillText(\`θ \${degOf(node.local).toFixed(0)}°\`,
                    14 + ctx.measureText(node.name).width, 17);
            } else {
                ctx.fillStyle = colors.panel;
                ctx.fillRect(0, 0, node.w, node.h);
                ctx.strokeStyle = colors.rule;
                ctx.lineWidth = hair;
                ctx.strokeRect(0, 0, node.w, node.h);
                ctx.fillStyle = colors.dim;
                ctx.font = \`8px \${MONO}\`;
                ctx.fillText(node.name, 7, node.h - 7);

                const art = ART[node.kind];
                ctx.save();
                ctx.translate(node.w / 2, node.h / 2 - 4);
                ctx.scale(art.fit, art.fit);
                art.draw(ctx, resolveColors(), hair / art.fit);
                ctx.restore();
            }

            if (selected) {
                ctx.strokeStyle = colors.coral;
                ctx.lineWidth = hair * 1.6;
                ctx.strokeRect(0, 0, node.w, node.h);
                // Corner ticks, outside the box.
                const g = 6;
                ctx.beginPath();
                for (const [cx, cy, sx, sy] of [
                    [0, 0, -1, -1], [node.w, 0, 1, -1], [node.w, node.h, 1, 1], [0, node.h, -1, 1]
                ]) {
                    ctx.moveTo(cx + sx * g, cy); ctx.lineTo(cx + sx * g, cy + sy * g);
                    ctx.lineTo(cx, cy + sy * g);
                }
                ctx.stroke();
            }
        };

        const draw = () => {
            const colors = resolveColors();
            const camAffine = state.camera ? state.camera.elementAffine : IDENT;
            const dpr = state.dpr;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const node of flat) {
                const m = mul(camAffine, node.world);
                ctx.setTransform(dpr * m[0], dpr * m[1], dpr * m[2], dpr * m[3], dpr * m[4], dpr * m[5]);
                // Keep strokes at ~1 CSS px whatever the zoom: divide by the
                // composed scale instead of paying a layout read anywhere.
                const hair = 1 / (Math.hypot(m[0], m[1]) || 1);
                drawNode(node, colors, hair, node === state.selected);
            }
        };

        const resize = () => {
            state.dpr = window.devicePixelRatio || 1;
            canvas.width = Math.max(1, Math.round(stage.clientWidth * state.dpr));
            canvas.height = Math.max(1, Math.round(stage.clientHeight * state.dpr));
            draw();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(stage);
        resize();

        /* ---- hit testing and node dragging ----------------------------------- */

        const stagePoint = (event) => {
            const r = stage.getBoundingClientRect();
            return { x: event.clientX - r.left, y: event.clientY - r.top };
        };

        // Deepest node wins: flat is in draw order (parents first), so walk it
        // backwards. The root is skipped — pressing the bare sheet pans the camera.
        const hitTest = (pt) => {
            if (!state.camera) return null;
            for (let i = flat.length - 1; i >= 1; i--) {
                const node = flat[i];
                const local = apply(inv(mul(state.camera.elementAffine, node.world)), pt.x, pt.y);
                if (local.x >= 0 && local.x <= node.w && local.y >= 0 && local.y <= node.h) {
                    return node;
                }
            }
            return null;
        };

        const select = (node) => {
            if (state.selected === node) return;
            state.selected = node;
            setFocused(node ? { name: node.name, path: node.path } : null);
            draw();
        };

        // Runs in the CAPTURE phase, before the camera's gesture recognizer: when a
        // node is hit, state.dragging makes the camera's \`enabled\` predicate false,
        // so this pointer belongs to the node and never pans the camera.
        const onDown = (event) => {
            if (event.button > 0 || !state.camera) return;
            const hit = hitTest(stagePoint(event));
            if (!hit) { select(null); return; }

            select(hit);
            state.dragging = true;
            overlay.setPointerCapture(event.pointerId);

            // A pointer delta is a VECTOR: map it through the inverse linear part of
            // camera · parentWorld, and the node moves in its parent's space however
            // the parent (or the camera) happens to be rotated and scaled.
            const im = inv(mul(state.camera.elementAffine, hit.parent ? hit.parent.world : IDENT));
            const sx = event.clientX, sy = event.clientY;
            const e0 = hit.local[4], f0 = hit.local[5];

            const move = (ev) => {
                const dx = ev.clientX - sx;
                const dy = ev.clientY - sy;
                hit.local[4] = e0 + im[0] * dx + im[2] * dy;
                hit.local[5] = f0 + im[1] * dx + im[3] * dy;
                computeWorlds();
                draw();
            };
            const up = () => {
                state.dragging = false;
                overlay.removeEventListener('pointermove', move);
                overlay.removeEventListener('pointerup', up);
                overlay.removeEventListener('pointercancel', up);
            };
            overlay.addEventListener('pointermove', move);
            overlay.addEventListener('pointerup', up);
            overlay.addEventListener('pointercancel', up);
        };
        overlay.addEventListener('pointerdown', onDown, true);

        /* ---- rotation-aware framing (the frameTarget maths, on data nodes) ---- */

        const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
        const shortestAngle = (from, to) => {
            let delta = (to - from) % 360;
            if (delta > 180) delta -= 360;
            if (delta < -180) delta += 360;
            return delta;
        };

        const animate = (goal, duration) => {
            const cam = state.camera;
            const from = {
                rotation: cam._rotateTransform.angle,
                scale: cam._scaleTransform.x,
                x: cam._translateTransform.x,
                y: cam._translateTransform.y
            };
            const spin = shortestAngle(from.rotation, goal.rotation);
            if (state.flight) cancelAnimationFrame(state.flight);

            const applyPose = (t) => {
                const k = easeInOut(t);
                cam._rotateTransform.set(from.rotation + spin * k);
                const s = from.scale * Math.pow(goal.scale / from.scale, k);
                cam._scaleTransform.set(s, s);
                cam._translateTransform.set(
                    from.x + (goal.x - from.x) * k,
                    from.y + (goal.y - from.y) * k
                );
                cam.reapplyTransforms(); // the callback repaints the canvas
            };

            if (!duration) { applyPose(1); return Promise.resolve(); }
            return new Promise((resolve) => {
                const started = performance.now();
                const step = () => {
                    const t = Math.min(1, (performance.now() - started) / duration);
                    applyPose(t);
                    if (t < 1) { state.flight = requestAnimationFrame(step); }
                    else { state.flight = null; resolve(); }
                };
                state.flight = requestAnimationFrame(step);
            });
        };

        /** The landing, measured from the REAL end state, not the animation goal. */
        const measureLanding = (node) => {
            const screen = mul(state.camera.elementAffine, node.world);
            const centre = apply(screen, node.w / 2, node.h / 2);
            setLanding({
                dx: (centre.x - stage.clientWidth / 2).toFixed(2),
                dy: (centre.y - stage.clientHeight / 2).toFixed(2),
                rot: normalizeDeg(degOf(screen)).toFixed(3)
            });
        };

        const frameNode = (node, duration = 650) => {
            if (!state.camera) return Promise.resolve();
            const vw = stage.clientWidth, vh = stage.clientHeight;
            const padding = 0.18;

            // Identical to camera.js frameTarget, with the node's composed world
            // affine standing in for world⁻¹ · target.
            const d = matrixUtils.decompose(new DOMMatrix(node.world));
            const centre = apply(node.world, node.w / 2, node.h / 2);
            const fit = Math.min(
                (vw * (1 - padding)) / Math.max(Math.abs(d.scaleX) * node.w, 1),
                (vh * (1 - padding)) / Math.max(Math.abs(d.scaleY) * node.h, 1)
            );
            const angle = -d.rotation;
            const rad = angle * Math.PI / 180;
            const cos = Math.cos(rad), sin = Math.sin(rad);
            const goal = {
                rotation: angle,
                scale: fit,
                x: vw / 2 - fit * (cos * centre.x - sin * centre.y),
                y: vh / 2 - fit * (sin * centre.x + cos * centre.y)
            };
            return animate(goal, duration).then(() => measureLanding(node));
        };

        const onDouble = (event) => {
            const hit = hitTest(stagePoint(event));
            if (hit) { select(hit); frameNode(hit); }
            else { select(null); frameNode(root); }
        };
        overlay.addEventListener('dblclick', onDouble);

        const onKey = (event) => {
            if (event.key === 'Escape') { select(null); frameNode(root); }
        };
        window.addEventListener('keydown', onKey);

        // Test hook: lets a harness reach the data scene the way element.transformer
        // exposes DOM ones. Read-only use; everything here is the live state.
        overlay._atlas = { flat, root, state, frameNode, select };

        let disposed = false;
        boot(async () => {
            const cam = await interact(overlay, {
                callback: () => { draw(); return false; }, // canvas renderer, no CSS write
                enabled: () => !state.dragging
            });
            if (disposed) { cam.destroy(); return; }
            state.camera = cam;
            frameNode(root, 0);
        }, () => disposed);

        return () => {
            disposed = true;
            window.removeEventListener('keydown', onKey);
            if (state.flight) cancelAnimationFrame(state.flight);
            ro.disconnect();
            if (state.camera) state.camera.destroy();
            sceneRef.current = null;
            [canvas, overlay, probe].forEach((n) => n.remove());
        };
    }, []);

    useTicker(() => {
        const state = sceneRef.current;
        const cam = state && state.camera;
        if (!cam || !cam.elementMatrix) return;
        const d = matrixUtils.decompose(cam.elementMatrix);
        const sel = state.selected;
        setLive(ifChanged({
            scale: d.scaleX.toFixed(4),
            rotation: \`\${d.rotation.toFixed(2)}°\`,
            x: d.translateX.toFixed(1),
            y: d.translateY.toFixed(1),
            selLocal: sel ? \`\${sel.local[4].toFixed(1)}, \${sel.local[5].toFixed(1)}\` : '—',
            selDeg: sel ? \`\${degOf(sel.local).toFixed(2)}°\` : '—',
            selWorldDeg: sel ? \`\${degOf(sel.world).toFixed(2)}°\` : '—',
            matrix: cam.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'CanvasFocusAtlas.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Field plan</h4>
                        <p className="cm-note">
                            Every object is a data node with a local affine, drawn to
                            canvas through the camera. Drag the sheet to pan; wheel zooms,
                            alt+wheel rotates. Drag an object to move it in its parent's
                            space; double-click frames it upright. Esc or double-click the
                            background frames the whole plan.
                        </p>
                    </section>
                    <section>
                        <h4>Selected node</h4>
                        <Readout rows={[
                            ['breadcrumb', focused ? focused.path.join(' / ') : '—', true],
                            ['local x, y', focused ? live.selLocal ?? '—' : '—'],
                            ['local θ', focused ? live.selDeg ?? '—' : '—'],
                            ['world θ', focused ? live.selWorldDeg ?? '—' : '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Landing</h4>
                        <p className="cm-note">
                            Computed after each flight from camera · world — the same
                            product the renderer and the hit tester use.
                        </p>
                        <Readout rows={[
                            ['Δcentre x', landing ? \`\${landing.dx} px\` : '—'],
                            ['Δcentre y', landing ? \`\${landing.dy} px\` : '—'],
                            ['screen θ', landing ? \`\${landing.rot}°\` : '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Camera</h4>
                        <Readout rows={[
                            ['scale', live.scale ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['translate', live.x ? \`\${live.x}, \${live.y}\` : '—']
                        ]} />
                        <div style={{ marginTop: 8 }}>
                            <MatrixPlate m={live.matrix} />
                        </div>
                    </section>
                </>
            }
            docs={
                <Band label="08 / Canvas Focus Atlas" title="One algebra, two renderers" accent={page.accent}>
                    <p>
                        On the DOM atlas the browser owns the scene graph; here it is nine
                        plain objects, each with a six-number local affine built from
                        arithmetic. Everything the DOM page got from the library falls out
                        of two operations on those numbers: composing a node's world matrix
                        (parent · local, down the tree) and inverting it. Rendering is
                        camera · world handed to <code>setTransform</code>; hit testing is
                        the same product inverted, applied to the pointer, and a
                        point-in-rect check in node coordinates — the data-scene equivalent
                        of <code>fromGlobalToLocal</code>.
                    </p>
                    <p>
                        Dragging shows the vector rule. A pointer delta must not pass
                        through a matrix as a point — translations would leak in — so only
                        the inverse linear part of camera · parent-world is applied, and
                        the node moves in its parent's rotated, scaled frame exactly as a
                        nested DOM element does under{' '}
                        <code>fromGlobalToLocalDelta</code>. The camera itself is a real{' '}
                        <code>interact()</code> transformer whose callback returns false:
                        the matrix is kept, the CSS write is suppressed, and the canvas
                        becomes the renderer.
                    </p>
                    <p>
                        Framing is the frameTarget arithmetic from the DOM atlas verbatim —
                        decompose the target's matrix, counter-rotate, fit against the
                        padded viewport, place the centre — with the node's composed world
                        affine standing in for world⁻¹ · target. That interchangeability is
                        the point: the library's coordinate model is affine algebra all the
                        way down, so nothing about it is specific to CSS transforms.
                    </p>
                </Band>
            }
        />
    );
}
`,Fr=[1,0,0,1,0,0],Ir=(e,t,n,r=1)=>{let i=n*Math.PI/180,a=Math.cos(i)*r,o=Math.sin(i)*r;return[a,o,-o,a,e,t]},Lr=(e,t)=>[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]],Rr=e=>{let t=e[0]*e[3]-e[1]*e[2],n=e[3]/t,r=-e[1]/t,i=-e[2]/t,a=e[0]/t;return[n,r,i,a,-(n*e[4]+i*e[5]),-(r*e[4]+a*e[5])]},zr=(e,t,n)=>({x:e[0]*t+e[2]*n+e[4],y:e[1]*t+e[3]*n+e[5]}),Br=e=>Math.atan2(e[1],e[0])*180/Math.PI,Vr=e=>(e%360+540)%360-180,Hr={name:`FIELD PLAN`,kind:`root`,x:-440,y:-280,deg:0,w:880,h:560,children:[{name:`BENCH A`,kind:`bench`,x:60,y:64,deg:-10,w:320,h:200,children:[{name:`MOTH · CA1`,kind:`moth`,x:28,y:46,deg:16,w:118,h:100},{name:`AMMONITE · CA2`,kind:`ammonite`,x:178,y:52,deg:-22,w:112,h:112}]},{name:`BENCH B`,kind:`bench`,x:470,y:250,deg:12,w:320,h:200,children:[{name:`QUARTZ · CB1`,kind:`quartz`,x:36,y:44,deg:-14,w:88,h:122},{name:`MOTH · CB2`,kind:`moth`,x:168,y:56,deg:27,w:118,h:100}]},{name:`LOOSE FIND · CQ`,kind:`quartz`,x:150,y:372,deg:-30,w:88,h:122}]},Ur=`'SF Mono', ui-monospace, Menlo, monospace`;function Wr(e,t,n){for(let r of[-1,1]){e.strokeStyle=t.ink,e.lineWidth=n,e.beginPath(),e.moveTo(0,-2),e.bezierCurveTo(r*14,-26,r*40,-24,r*44,-6),e.bezierCurveTo(r*46,8,r*26,14,0,6),e.closePath(),e.moveTo(0,5),e.bezierCurveTo(r*16,10,r*30,18,r*26,30),e.bezierCurveTo(r*22,38,r*8,30,0,14),e.closePath(),e.stroke(),e.strokeStyle=t.yellow,e.lineWidth=n*.6,e.beginPath();for(let t=1;t<=3;t++)e.moveTo(0,0),e.lineTo(r*(12+t*10),-18+t*7);e.stroke()}e.fillStyle=t.yellow,e.beginPath(),e.ellipse(0,4,3.2,15,0,0,Math.PI*2),e.fill()}function Gr(e,t,n){e.strokeStyle=t.ink,e.lineWidth=n,e.beginPath();for(let t=0;t<=260;t++){let n=t/260*Math.PI*6,r=2.2*Math.exp(.176*n),i=Math.cos(n)*r,a=Math.sin(n)*r;t?e.lineTo(i,a):e.moveTo(i,a)}e.stroke(),e.strokeStyle=t.yellow,e.lineWidth=n*.6,e.beginPath();for(let t=6;t<=26;t++){let n=t/26*Math.PI*6,r=2.2*Math.exp(.176*n);e.moveTo(Math.cos(n)*r*.72,Math.sin(n)*r*.72),e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}e.stroke()}function Kr(e,t,n){let r=t=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath()};e.strokeStyle=t.ink,e.lineWidth=n,r([[-18,-6],[0,-16],[18,-6],[18,26],[0,36],[-18,26]]),e.stroke(),r([[-18,-6],[0,-16],[18,-6],[0,-40]]),e.stroke(),e.strokeStyle=t.yellow,e.lineWidth=n*.6,e.beginPath(),e.moveTo(-18,-6),e.lineTo(0,4),e.lineTo(18,-6),e.moveTo(0,4),e.lineTo(0,36),e.stroke()}var qr={moth:{draw:Wr,fit:1},ammonite:{draw:Gr,fit:.8},quartz:{draw:Kr,fit:1.25}};function Jr({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),[r,i]=(0,_.useState)(null),[a,o]=(0,_.useState)(null),[s,c]=(0,_.useState)({});return(0,_.useEffect)(()=>{let e=t.current,r=B(`canvas`,`cfa-canvas`),a=B(`div`,`cfa-overlay`),s=B(`span`,null,`position:absolute;visibility:hidden;pointer-events:none`);e.append(r,s,a);let c=r.getContext(`2d`),l=[],u=(e,t)=>{let n={name:e.name,kind:e.kind,w:e.w,h:e.h,parent:t,local:Ir(e.x,e.y,e.deg),world:null,path:t?[...t.path,e.name]:[e.name],children:[]};return l.push(n),(e.children||[]).forEach(e=>n.children.push(u(e,n))),n},d=u(Hr,null),f=()=>{for(let e of l)e.world=e.parent?Lr(e.parent.world,e.local):e.local};f();let p={camera:null,selected:null,dragging:!1,flight:null,dpr:1};n.current=p;let m=null,h=()=>{s.style.color=`var(--cm-coral)`;let e=getComputedStyle(s).color;if(m&&m.key===e)return m;let t=e=>(s.style.color=e,getComputedStyle(s).color);return m={key:e,coral:e,yellow:t(`var(--cm-yellow)`),ink:t(`var(--color-text)`),dim:t(`var(--color-text-tertiary)`),rule:t(`var(--cm-rule-strong)`),panel:t(`var(--cm-panel)`)},m},g=(e,t,n,r)=>{if(e.kind===`root`){c.strokeStyle=t.rule,c.lineWidth=n,c.strokeRect(0,0,e.w,e.h),c.strokeStyle=t.dim,c.lineWidth=n*.6,c.beginPath();for(let t=110;t<e.w;t+=110)for(let n=110;n<e.h;n+=110)c.moveTo(t-4,n),c.lineTo(t+4,n),c.moveTo(t,n-4),c.lineTo(t,n+4);c.stroke(),c.fillStyle=t.dim,c.font=`10px ${Ur}`,c.fillText(`FIELD PLAN — SHEET 08`,12,18)}else if(e.kind===`bench`)c.fillStyle=t.panel,c.fillRect(0,0,e.w,e.h),c.strokeStyle=t.rule,c.lineWidth=n,c.strokeRect(0,0,e.w,e.h),c.beginPath(),c.moveTo(0,26),c.lineTo(e.w,26),c.stroke(),c.fillStyle=t.coral,c.font=`10px ${Ur}`,c.fillText(e.name,10,17),c.fillStyle=t.dim,c.fillText(`θ ${Br(e.local).toFixed(0)}°`,14+c.measureText(e.name).width,17);else{c.fillStyle=t.panel,c.fillRect(0,0,e.w,e.h),c.strokeStyle=t.rule,c.lineWidth=n,c.strokeRect(0,0,e.w,e.h),c.fillStyle=t.dim,c.font=`8px ${Ur}`,c.fillText(e.name,7,e.h-7);let r=qr[e.kind];c.save(),c.translate(e.w/2,e.h/2-4),c.scale(r.fit,r.fit),r.draw(c,h(),n/r.fit),c.restore()}if(r){c.strokeStyle=t.coral,c.lineWidth=n*1.6,c.strokeRect(0,0,e.w,e.h),c.beginPath();for(let[t,n,r,i]of[[0,0,-1,-1],[e.w,0,1,-1],[e.w,e.h,1,1],[0,e.h,-1,1]])c.moveTo(t+r*6,n),c.lineTo(t+r*6,n+i*6),c.lineTo(t,n+i*6);c.stroke()}},_=()=>{let e=h(),t=p.camera?p.camera.elementAffine:Fr,n=p.dpr;c.setTransform(1,0,0,1,0,0),c.clearRect(0,0,r.width,r.height);for(let r of l){let i=Lr(t,r.world);c.setTransform(n*i[0],n*i[1],n*i[2],n*i[3],n*i[4],n*i[5]);let a=1/(Math.hypot(i[0],i[1])||1);g(r,e,a,r===p.selected)}},v=()=>{p.dpr=window.devicePixelRatio||1,r.width=Math.max(1,Math.round(e.clientWidth*p.dpr)),r.height=Math.max(1,Math.round(e.clientHeight*p.dpr)),_()},y=new ResizeObserver(v);y.observe(e),v();let b=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}},x=e=>{if(!p.camera)return null;for(let t=l.length-1;t>=1;t--){let n=l[t],r=zr(Rr(Lr(p.camera.elementAffine,n.world)),e.x,e.y);if(r.x>=0&&r.x<=n.w&&r.y>=0&&r.y<=n.h)return n}return null},S=e=>{p.selected!==e&&(p.selected=e,i(e?{name:e.name,path:e.path}:null),_())};a.addEventListener(`pointerdown`,e=>{if(e.button>0||!p.camera)return;let t=x(b(e));if(!t){S(null);return}S(t),p.dragging=!0,a.setPointerCapture(e.pointerId);let n=Rr(Lr(p.camera.elementAffine,t.parent?t.parent.world:Fr)),r=e.clientX,i=e.clientY,o=t.local[4],s=t.local[5],c=e=>{let a=e.clientX-r,c=e.clientY-i;t.local[4]=o+n[0]*a+n[2]*c,t.local[5]=s+n[1]*a+n[3]*c,f(),_()},l=()=>{p.dragging=!1,a.removeEventListener(`pointermove`,c),a.removeEventListener(`pointerup`,l),a.removeEventListener(`pointercancel`,l)};a.addEventListener(`pointermove`,c),a.addEventListener(`pointerup`,l),a.addEventListener(`pointercancel`,l)},!0);let C=e=>e<.5?2*e*e:1-(-2*e+2)**2/2,w=(e,t)=>{let n=(t-e)%360;return n>180&&(n-=360),n<-180&&(n+=360),n},T=(e,t)=>{let n=p.camera,r={rotation:n._rotateTransform.angle,scale:n._scaleTransform.x,x:n._translateTransform.x,y:n._translateTransform.y},i=w(r.rotation,e.rotation);p.flight&&cancelAnimationFrame(p.flight);let a=t=>{let a=C(t);n._rotateTransform.set(r.rotation+i*a);let o=r.scale*(e.scale/r.scale)**+a;n._scaleTransform.set(o,o),n._translateTransform.set(r.x+(e.x-r.x)*a,r.y+(e.y-r.y)*a),n.reapplyTransforms()};return t?new Promise(e=>{let n=performance.now(),r=()=>{let i=Math.min(1,(performance.now()-n)/t);a(i),i<1?p.flight=requestAnimationFrame(r):(p.flight=null,e())};p.flight=requestAnimationFrame(r)}):(a(1),Promise.resolve())},ee=t=>{let n=Lr(p.camera.elementAffine,t.world),r=zr(n,t.w/2,t.h/2);o({dx:(r.x-e.clientWidth/2).toFixed(2),dy:(r.y-e.clientHeight/2).toFixed(2),rot:Vr(Br(n)).toFixed(3)})},E=(t,n=650)=>{if(!p.camera)return Promise.resolve();let r=e.clientWidth,i=e.clientHeight,a=.18,o=Re(new DOMMatrix(t.world)),s=zr(t.world,t.w/2,t.h/2),c=Math.min(r*(1-a)/Math.max(Math.abs(o.scaleX)*t.w,1),i*(1-a)/Math.max(Math.abs(o.scaleY)*t.h,1)),l=-o.rotation,u=l*Math.PI/180,d=Math.cos(u),f=Math.sin(u),m={rotation:l,scale:c,x:r/2-c*(d*s.x-f*s.y),y:i/2-c*(f*s.x+d*s.y)};return T(m,n).then(()=>ee(t))};a.addEventListener(`dblclick`,e=>{let t=x(b(e));t?(S(t),E(t)):(S(null),E(d))});let D=e=>{e.key===`Escape`&&(S(null),E(d))};window.addEventListener(`keydown`,D),a._atlas={flat:l,root:d,state:p,frameNode:E,select:S};let O=!1;return bn(async()=>{let e=await z(a,{callback:()=>(_(),!1),enabled:()=>!p.dragging});if(O){e.destroy();return}p.camera=e,E(d,0)},()=>O),()=>{O=!0,window.removeEventListener(`keydown`,D),p.flight&&cancelAnimationFrame(p.flight),y.disconnect(),p.camera&&p.camera.destroy(),n.current=null,[r,a,s].forEach(e=>e.remove())}},[]),on(()=>{let e=n.current,t=e&&e.camera;if(!t||!t.elementMatrix)return;let r=Re(t.elementMatrix),i=e.selected;c(an({scale:r.scaleX.toFixed(4),rotation:`${r.rotation.toFixed(2)}°`,x:r.translateX.toFixed(1),y:r.translateY.toFixed(1),selLocal:i?`${i.local[4].toFixed(1)}, ${i.local[5].toFixed(1)}`:`—`,selDeg:i?`${Br(i.local).toFixed(2)}°`:`—`,selWorldDeg:i?`${Br(i.world).toFixed(2)}°`:`—`,matrix:t.elementMatrix}))}),(0,I.jsx)(rn,{page:e,stageRef:t,source:{"CanvasFocusAtlas.jsx":Pr},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Field plan`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Every object is a data node with a local affine, drawn to canvas through the camera. Drag the sheet to pan; wheel zooms, alt+wheel rotates. Drag an object to move it in its parent's space; double-click frames it upright. Esc or double-click the background frames the whole plan.`})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Selected node`}),(0,I.jsx)(R,{rows:[[`breadcrumb`,r?r.path.join(` / `):`—`,!0],[`local x, y`,r?s.selLocal??`—`:`—`],[`local θ`,r?s.selDeg??`—`:`—`],[`world θ`,r?s.selWorldDeg??`—`:`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Landing`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Computed after each flight from camera · world — the same product the renderer and the hit tester use.`}),(0,I.jsx)(R,{rows:[[`Δcentre x`,a?`${a.dx} px`:`—`],[`Δcentre y`,a?`${a.dy} px`:`—`],[`screen θ`,a?`${a.rot}°`:`—`,!0]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Camera`}),(0,I.jsx)(R,{rows:[[`scale`,s.scale??`—`],[`rotation`,s.rotation??`—`],[`translate`,s.x?`${s.x}, ${s.y}`:`—`]]}),(0,I.jsx)(`div`,{style:{marginTop:8},children:(0,I.jsx)(tn,{m:s.matrix})})]})]}),docs:(0,I.jsxs)(en,{label:`08 / Canvas Focus Atlas`,title:`One algebra, two renderers`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`On the DOM atlas the browser owns the scene graph; here it is nine plain objects, each with a six-number local affine built from arithmetic. Everything the DOM page got from the library falls out of two operations on those numbers: composing a node's world matrix (parent · local, down the tree) and inverting it. Rendering is camera · world handed to `,(0,I.jsx)(`code`,{children:`setTransform`}),`; hit testing is the same product inverted, applied to the pointer, and a point-in-rect check in node coordinates — the data-scene equivalent of `,(0,I.jsx)(`code`,{children:`fromGlobalToLocal`}),`.`]}),(0,I.jsxs)(`p`,{children:[`Dragging shows the vector rule. A pointer delta must not pass through a matrix as a point — translations would leak in — so only the inverse linear part of camera · parent-world is applied, and the node moves in its parent's rotated, scaled frame exactly as a nested DOM element does under`,` `,(0,I.jsx)(`code`,{children:`fromGlobalToLocalDelta`}),`. The camera itself is a real`,` `,(0,I.jsx)(`code`,{children:`interact()`}),` transformer whose callback returns false: the matrix is kept, the CSS write is suppressed, and the canvas becomes the renderer.`]}),(0,I.jsx)(`p`,{children:`Framing is the frameTarget arithmetic from the DOM atlas verbatim — decompose the target's matrix, counter-rotate, fit against the padded viewport, place the centre — with the node's composed world affine standing in for world⁻¹ · target. That interchangeability is the point: the library's coordinate model is affine algebra all the way down, so nothing about it is specific to CSS transforms.`})]})})}var Yr=m(),Xr=(0,_.createContext)({scene:null,parent:null,ready:!0});function Zr({scene:e,onScene:t,children:n}){let[r,i]=(0,_.useState)(()=>e||new _n);return(0,_.useEffect)(()=>{if(!e&&r._destroyed){i(new _n);return}return t&&t(r),()=>{e||r.destroy()}},[r]),(0,_.createElement)(Xr.Provider,{value:{scene:r,parent:null,ready:!0}},n)}var Qr=new WeakMap;function $r(e,t={}){let{scene:n,parent:r,ready:i}=(0,_.useContext)(Xr),[a,o]=(0,_.useState)(null),s=(0,_.useRef)(t);return s.current=t,(0,_.useEffect)(()=>{let t=e.current;if(!t||!i)return;let a=!1;Qr.set(t,(Qr.get(t)||0)+1);let{bindOnly:c,...l}=s.current;return(n?c?n.add(t,{...l,parent:r}):n.interact(t,{...l,parent:r}):c?gn(t,l.callback,l.debug):z(t,l)).then(e=>{if(a){(Qr.get(t)||0)===0&&(n&&n.remove(e),e.destroy());return}o(e)}).catch(e=>{if(!a&&!String(e&&e.message).includes(`scene has been destroyed`))throw e}),()=>{a=!0;let e=(Qr.get(t)||1)-1;if(Qr.set(t,e),e===0&&t.transformer){let e=t.transformer;n&&n.remove(e),e.destroy(),o(null)}}},[e,n,r,i]),{transformer:a,ready:a!==null}}var ei=(0,_.forwardRef)(function({as:e=`div`,options:t,onTransformer:n,children:r,...i},a){let o=(0,_.useRef)(null),s=(0,_.useContext)(Xr),{transformer:c}=$r(o,t||{});(0,_.useImperativeHandle)(a,()=>({get element(){return o.current},get transformer(){return c}}),[c]);let l=(0,_.useRef)(null);(0,_.useEffect)(()=>{c&&n&&l.current!==c&&(l.current=c,n(c))},[c]);let u=(0,_.createElement)(e,{...i,ref:o},r);return s.scene?(0,_.createElement)(Xr.Provider,{value:{scene:s.scene,parent:c,ready:c!==null}},u):u}),ti=`import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { matrix as matrixUtils } from '../../src/index.js';
import { Transformable } from '../../src/react.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';

import ownSource from './ReactComponents.jsx?raw';
import './cluster-c.css';

/**
 * 09 · React Components.
 *
 * The one family of pages where the stage content IS React: the tray of specimen
 * cards is portalled into DemoShell's stage node, and every card is a
 * <Transformable> — React renders the element, the library binds a Transformer to
 * it, and the two never fight because the library writes only \`transform\` and the
 * style prop never mentions it.
 *
 * Everything on this page is about identity. React keys decide which DOM element
 * survives an update, and the transformer rides on the element — so a keyed
 * shuffle re-slots the cards (left/top, animated by CSS) while every card keeps
 * its transformer, its drag offset and its serial. Remounting with fresh keys is
 * the opposite experiment: all-new elements, all-new transformers.
 */

const HUES = [
    'var(--cm-cyan)', 'var(--cm-coral)', 'var(--cm-green)',
    'var(--cm-violet)', 'var(--cm-yellow)'
];

/** Drawn specimens, patent-drawing register: single-weight strokes, no fills. */
function CardArt({ variant }) {
    const s = { fill: 'none', stroke: 'var(--hue)', strokeWidth: 1.2 };
    switch (variant % 5) {
        case 0: // gear
            return (
                <svg viewBox="0 0 132 66">
                    <circle cx="66" cy="33" r="17" {...s} />
                    <circle cx="66" cy="33" r="6" {...s} />
                    {Array.from({ length: 8 }, (_, i) => (
                        <line key={i} x1="66" y1="10" x2="66" y2="16" {...s}
                            transform={\`rotate(\${i * 45} 66 33)\`} />
                    ))}
                </svg>
            );
        case 1: // moth
            return (
                <svg viewBox="0 0 132 66">
                    <ellipse cx="46" cy="33" rx="17" ry="11" {...s} transform="rotate(-24 46 33)" />
                    <ellipse cx="86" cy="33" rx="17" ry="11" {...s} transform="rotate(24 86 33)" />
                    <line x1="66" y1="18" x2="66" y2="48" {...s} />
                    <path d="M 66 18 Q 58 8 52 6 M 66 18 Q 74 8 80 6" {...s} />
                </svg>
            );
        case 2: // kite
            return (
                <svg viewBox="0 0 132 66">
                    <path d="M 66 6 L 88 26 L 66 50 L 44 26 Z" {...s} />
                    <line x1="44" y1="26" x2="88" y2="26" {...s} />
                    <line x1="66" y1="6" x2="66" y2="50" {...s} />
                    <path d="M 66 50 q -6 5 -2 9 q 5 4 -2 7" {...s} />
                </svg>
            );
        case 3: // coil
            return (
                <svg viewBox="0 0 132 66">
                    <path d="M 30 44 L 40 20 L 54 44 L 68 20 L 82 44 L 96 20 L 104 40" {...s} />
                    <line x1="20" y1="44" x2="30" y2="44" {...s} />
                    <line x1="104" y1="40" x2="114" y2="40" {...s} />
                </svg>
            );
        default: // shell
            return (
                <svg viewBox="0 0 132 66">
                    <path d="M 66 33 m 2 0 a 2 2 0 1 1 -4 0 a 5 5 0 1 1 10 0
                        a 9 9 0 1 1 -18 0 a 14 14 0 1 1 28 0 a 20 20 0 1 1 -40 0" {...s} />
                </svg>
            );
    }
}

/** Slot geometry by array INDEX — so a shuffle visibly re-slots the tray. */
function slotStyle(index) {
    const col = index % 3;
    const row = Math.floor(index / 3);
    return {
        left: \`calc(50% + \${(col - 1) * 180 - 74}px)\`,
        top: \`calc(14% + \${row * 158}px)\`
    };
}

export function ReactComponents({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const idSeq = useRef(5);
    const [cards, setCards] = useState([
        { id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }
    ]);
    // Bumping the epoch changes every key: same data, all-new elements — the
    // control experiment against the keyed shuffle.
    const [epoch, setEpoch] = useState(0);

    const serialSeq = useRef(0);
    const serials = useRef(new Map());
    // Every transformer onTransformer ever handed out, live or destroyed — the
    // raw material of the leak counters in the rail.
    const seen = useRef([]);
    const specimenRef = useRef(null);
    const logSeq = useRef(0);
    const [log, setLog] = useState([]);
    const [mounts, setMounts] = useState(0);
    const [live, setLive] = useState({});

    // The stage node exists only after DemoShell commits; one state pass later
    // the portal renders the React tray INTO it.
    useEffect(() => { setStageEl(stageRef.current); }, []);

    // StrictMode mounts, cleans up and mounts again: this counts 2 in dev while
    // the transformer counters below stay equal to the card count.
    const mountCount = useRef(0);
    useEffect(() => {
        mountCount.current += 1;
        setMounts(mountCount.current);
    }, []);

    const onCardTransformer = (cardKey, id, transformer) => {
        let serial = serials.current.get(cardKey);
        if (serial === undefined) {
            serial = ++serialSeq.current;
            serials.current.set(cardKey, serial);
        }
        if (!seen.current.includes(transformer)) seen.current.push(transformer);
        const n = ++logSeq.current;
        setLog((prev) => [...prev.slice(-5), {
            n, text: \`bind T#\${serial} → SPEC \${String(id).padStart(2, '0')}\`
        }]);
    };

    const addCard = () => setCards((prev) => [...prev, { id: ++idSeq.current }]);
    const removeCard = () => setCards((prev) => prev.slice(0, -1));
    const shuffle = () => setCards((prev) => {
        const next = [...prev];
        for (let i = next.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [next[i], next[j]] = [next[j], next[i]];
        }
        return next;
    });

    useTicker(() => {
        let alive = 0;
        for (const t of seen.current) if (!t._destroyed) alive++;
        const spec = specimenRef.current;
        const st = spec && spec.transformer;
        const d = st && !st._destroyed && st.elementMatrix
            ? matrixUtils.decompose(st.elementMatrix) : null;
        setLive(ifChanged({
            alive,
            created: seen.current.length,
            destroyed: seen.current.length - alive,
            refElement: spec && spec.element
                ? \`<\${spec.element.tagName.toLowerCase()} .\${spec.element.classList[0]}>\` : '—',
            refPose: d
                ? \`\${d.translateX.toFixed(0)}, \${d.translateY.toFixed(0)} · ×\${d.scaleX.toFixed(2)} · \${d.rotation.toFixed(1)}°\`
                : '—',
            matrix: st && !st._destroyed ? st.elementMatrix : null
        }));
    });

    const specimenId = cards.length ? Math.min(...cards.map((c) => c.id)) : null;

    const tray = (
        <div className="rx-layer">
            {cards.map((card, index) => {
                const cardKey = \`\${epoch}:\${card.id}\`;
                const serial = serials.current.get(cardKey);
                const specimen = card.id === specimenId;
                return (
                    <Transformable
                        key={cardKey}
                        className="rcp-card"
                        data-specimen={specimen}
                        ref={specimen ? specimenRef : undefined}
                        onTransformer={(t) => onCardTransformer(cardKey, card.id, t)}
                        style={{ ...slotStyle(index), '--hue': HUES[card.id % HUES.length] }}>
                        <header>
                            <b>SPEC {String(card.id).padStart(2, '0')}</b>
                            <span>{serial ? \`T#\${serial}\` : '…'}</span>
                        </header>
                        <CardArt variant={card.id} />
                        <footer>{specimen ? 'ref specimen' : 'transformable'}</footer>
                    </Transformable>
                );
            })}
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactComponents.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>Keyed tray</h4>
                            <p className="cm-note">
                                Every card is a draggable <code>&lt;Transformable&gt;</code>.
                                Shuffle re-slots by index — keys keep each element, so serial
                                and drag ride along. Remount issues new keys: all-new
                                elements, all-new serials.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={addCard}>add</button>
                                <button className="cm-btn" onClick={removeCard}>remove</button>
                                <button className="cm-btn" onClick={shuffle}>shuffle</button>
                                <button className="cm-btn" onClick={() => setEpoch((e) => e + 1)}>
                                    remount (new keys)
                                </button>
                            </div>
                        </section>
                        <section>
                            <h4>Lifecycle</h4>
                            <Readout rows={[
                                ['cards', cards.length],
                                ['transformers live', live.alive ?? '—', true],
                                ['bound total', live.created ?? '—'],
                                ['destroyed', live.destroyed ?? '—'],
                                ['effect mounts', mounts || '—']
                            ]} />
                        </section>
                        <section>
                            <h4>Bind telemetry</h4>
                            <ul className="rcp-log">
                                {log.length
                                    ? log.map((entry) => (
                                        <li key={entry.n}>
                                            <b>{String(entry.n).padStart(2, '0')}</b> {entry.text}
                                        </li>
                                    ))
                                    : <li>waiting for onTransformer…</li>}
                            </ul>
                        </section>
                        <section>
                            <h4>Ref → {'{ element, transformer }'}</h4>
                            <Readout rows={[
                                ['element', live.refElement ?? '—'],
                                ['pose', live.refPose ?? '—']
                            ]} />
                            <MatrixPlate m={live.matrix} />
                        </section>
                    </>
                }
                docs={
                    <Band label="09 / React Components" title="Identity is the key" accent={page.accent}>
                        <p>
                            A <code>&lt;Transformable&gt;</code> renders an ordinary element
                            and binds a Transformer to it after commit. The division of
                            labour is strict: React owns the markup, the attributes and the
                            position in the tree; the library owns <code>transform</code>.
                            Because the style prop never mentions <code>transform</code>,
                            React's diffing never claws back what a gesture wrote — the two
                            reconcile by writing disjoint properties, not by coordinating.
                        </p>
                        <p>
                            The transformer lives on the element, so React keys decide
                            transformer identity. Shuffling the tray reorders the array and
                            re-slots <code>left/top</code>, but each key keeps its DOM node —
                            watch the <code>T#</code> serials stay glued to their specimens,
                            drag offsets intact. The <i>remount</i> button changes every key
                            instead: same data, but React discards the elements, the
                            bindings unwind (destroyed count rises), and fresh serials are
                            issued. Refs expose <code>{'{ element, transformer }'}</code> —
                            the rail reads one card through exactly that handle — and{' '}
                            <code>onTransformer</code> fires once per binding, which is what
                            feeds the telemetry log.
                        </p>
                        <p>
                            This site runs under <code>StrictMode</code>, so in development
                            every effect mounts, unmounts and mounts again — the rail counts
                            those passes. <code>bind()</code> shares one in-flight binding
                            per element and the hook refcounts its consumers, so the first
                            pass's teardown does not destroy the transformer the second pass
                            now owns. Dev StrictMode goes further: it also unmounts and
                            re-runs the effects of keyed children that a reorder MOVED, so
                            in development a shuffle ticks the bound/destroyed counters for
                            exactly the moved cards. The binding absorbs that too —{' '}
                            <code>destroy()</code> leaves the element's committed transform
                            in place and the rebind adopts it, so serial, pose and drag all
                            hold. The invariant to watch is arithmetic: <i>transformers
                            live</i> equals the card count, whatever you do to the tray.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(tray, stageEl)}
        </>
    );
}
`,ni=[`var(--cm-cyan)`,`var(--cm-coral)`,`var(--cm-green)`,`var(--cm-violet)`,`var(--cm-yellow)`];function ri({variant:e}){let t={fill:`none`,stroke:`var(--hue)`,strokeWidth:1.2};switch(e%5){case 0:return(0,I.jsxs)(`svg`,{viewBox:`0 0 132 66`,children:[(0,I.jsx)(`circle`,{cx:`66`,cy:`33`,r:`17`,...t}),(0,I.jsx)(`circle`,{cx:`66`,cy:`33`,r:`6`,...t}),Array.from({length:8},(e,n)=>(0,I.jsx)(`line`,{x1:`66`,y1:`10`,x2:`66`,y2:`16`,...t,transform:`rotate(${n*45} 66 33)`},n))]});case 1:return(0,I.jsxs)(`svg`,{viewBox:`0 0 132 66`,children:[(0,I.jsx)(`ellipse`,{cx:`46`,cy:`33`,rx:`17`,ry:`11`,...t,transform:`rotate(-24 46 33)`}),(0,I.jsx)(`ellipse`,{cx:`86`,cy:`33`,rx:`17`,ry:`11`,...t,transform:`rotate(24 86 33)`}),(0,I.jsx)(`line`,{x1:`66`,y1:`18`,x2:`66`,y2:`48`,...t}),(0,I.jsx)(`path`,{d:`M 66 18 Q 58 8 52 6 M 66 18 Q 74 8 80 6`,...t})]});case 2:return(0,I.jsxs)(`svg`,{viewBox:`0 0 132 66`,children:[(0,I.jsx)(`path`,{d:`M 66 6 L 88 26 L 66 50 L 44 26 Z`,...t}),(0,I.jsx)(`line`,{x1:`44`,y1:`26`,x2:`88`,y2:`26`,...t}),(0,I.jsx)(`line`,{x1:`66`,y1:`6`,x2:`66`,y2:`50`,...t}),(0,I.jsx)(`path`,{d:`M 66 50 q -6 5 -2 9 q 5 4 -2 7`,...t})]});case 3:return(0,I.jsxs)(`svg`,{viewBox:`0 0 132 66`,children:[(0,I.jsx)(`path`,{d:`M 30 44 L 40 20 L 54 44 L 68 20 L 82 44 L 96 20 L 104 40`,...t}),(0,I.jsx)(`line`,{x1:`20`,y1:`44`,x2:`30`,y2:`44`,...t}),(0,I.jsx)(`line`,{x1:`104`,y1:`40`,x2:`114`,y2:`40`,...t})]});default:return(0,I.jsx)(`svg`,{viewBox:`0 0 132 66`,children:(0,I.jsx)(`path`,{d:`M 66 33 m 2 0 a 2 2 0 1 1 -4 0 a 5 5 0 1 1 10 0
                        a 9 9 0 1 1 -18 0 a 14 14 0 1 1 28 0 a 20 20 0 1 1 -40 0`,...t})})}}function ii(e){let t=e%3,n=Math.floor(e/3);return{left:`calc(50% + ${(t-1)*180-74}px)`,top:`calc(14% + ${n*158}px)`}}function ai({page:e}){let t=(0,_.useRef)(null),[n,r]=(0,_.useState)(null),i=(0,_.useRef)(5),[a,o]=(0,_.useState)([{id:1},{id:2},{id:3},{id:4},{id:5}]),[s,c]=(0,_.useState)(0),l=(0,_.useRef)(0),u=(0,_.useRef)(new Map),d=(0,_.useRef)([]),f=(0,_.useRef)(null),p=(0,_.useRef)(0),[m,h]=(0,_.useState)([]),[g,v]=(0,_.useState)(0),[y,b]=(0,_.useState)({});(0,_.useEffect)(()=>{r(t.current)},[]);let x=(0,_.useRef)(0);(0,_.useEffect)(()=>{x.current+=1,v(x.current)},[]);let S=(e,t,n)=>{let r=u.current.get(e);r===void 0&&(r=++l.current,u.current.set(e,r)),d.current.includes(n)||d.current.push(n);let i=++p.current;h(e=>[...e.slice(-5),{n:i,text:`bind T#${r} → SPEC ${String(t).padStart(2,`0`)}`}])},C=()=>o(e=>[...e,{id:++i.current}]),w=()=>o(e=>e.slice(0,-1)),T=()=>o(e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t});on(()=>{let e=0;for(let t of d.current)t._destroyed||e++;let t=f.current,n=t&&t.transformer,r=n&&!n._destroyed&&n.elementMatrix?Re(n.elementMatrix):null;b(an({alive:e,created:d.current.length,destroyed:d.current.length-e,refElement:t&&t.element?`<${t.element.tagName.toLowerCase()} .${t.element.classList[0]}>`:`—`,refPose:r?`${r.translateX.toFixed(0)}, ${r.translateY.toFixed(0)} · ×${r.scaleX.toFixed(2)} · ${r.rotation.toFixed(1)}°`:`—`,matrix:n&&!n._destroyed?n.elementMatrix:null}))});let ee=a.length?Math.min(...a.map(e=>e.id)):null,E=(0,I.jsx)(`div`,{className:`rx-layer`,children:a.map((e,t)=>{let n=`${s}:${e.id}`,r=u.current.get(n),i=e.id===ee;return(0,I.jsxs)(ei,{className:`rcp-card`,"data-specimen":i,ref:i?f:void 0,onTransformer:t=>S(n,e.id,t),style:{...ii(t),"--hue":ni[e.id%ni.length]},children:[(0,I.jsxs)(`header`,{children:[(0,I.jsxs)(`b`,{children:[`SPEC `,String(e.id).padStart(2,`0`)]}),(0,I.jsx)(`span`,{children:r?`T#${r}`:`…`})]}),(0,I.jsx)(ri,{variant:e.id}),(0,I.jsx)(`footer`,{children:i?`ref specimen`:`transformable`})]},n)})});return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(rn,{page:e,stageRef:t,source:{"ReactComponents.jsx":ti},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Keyed tray`}),(0,I.jsxs)(`p`,{className:`cm-note`,children:[`Every card is a draggable `,(0,I.jsx)(`code`,{children:`<Transformable>`}),`. Shuffle re-slots by index — keys keep each element, so serial and drag ride along. Remount issues new keys: all-new elements, all-new serials.`]}),(0,I.jsxs)(`div`,{className:`cm-controls`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:C,children:`add`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:w,children:`remove`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:T,children:`shuffle`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>c(e=>e+1),children:`remount (new keys)`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Lifecycle`}),(0,I.jsx)(R,{rows:[[`cards`,a.length],[`transformers live`,y.alive??`—`,!0],[`bound total`,y.created??`—`],[`destroyed`,y.destroyed??`—`],[`effect mounts`,g||`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Bind telemetry`}),(0,I.jsx)(`ul`,{className:`rcp-log`,children:m.length?m.map(e=>(0,I.jsxs)(`li`,{children:[(0,I.jsx)(`b`,{children:String(e.n).padStart(2,`0`)}),` `,e.text]},e.n)):(0,I.jsx)(`li`,{children:`waiting for onTransformer…`})})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsxs)(`h4`,{children:[`Ref → `,`{ element, transformer }`]}),(0,I.jsx)(R,{rows:[[`element`,y.refElement??`—`],[`pose`,y.refPose??`—`]]}),(0,I.jsx)(tn,{m:y.matrix})]})]}),docs:(0,I.jsxs)(en,{label:`09 / React Components`,title:`Identity is the key`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`A `,(0,I.jsx)(`code`,{children:`<Transformable>`}),` renders an ordinary element and binds a Transformer to it after commit. The division of labour is strict: React owns the markup, the attributes and the position in the tree; the library owns `,(0,I.jsx)(`code`,{children:`transform`}),`. Because the style prop never mentions `,(0,I.jsx)(`code`,{children:`transform`}),`, React's diffing never claws back what a gesture wrote — the two reconcile by writing disjoint properties, not by coordinating.`]}),(0,I.jsxs)(`p`,{children:[`The transformer lives on the element, so React keys decide transformer identity. Shuffling the tray reorders the array and re-slots `,(0,I.jsx)(`code`,{children:`left/top`}),`, but each key keeps its DOM node — watch the `,(0,I.jsx)(`code`,{children:`T#`}),` serials stay glued to their specimens, drag offsets intact. The `,(0,I.jsx)(`i`,{children:`remount`}),` button changes every key instead: same data, but React discards the elements, the bindings unwind (destroyed count rises), and fresh serials are issued. Refs expose `,(0,I.jsx)(`code`,{children:`{ element, transformer }`}),` — the rail reads one card through exactly that handle — and`,` `,(0,I.jsx)(`code`,{children:`onTransformer`}),` fires once per binding, which is what feeds the telemetry log.`]}),(0,I.jsxs)(`p`,{children:[`This site runs under `,(0,I.jsx)(`code`,{children:`StrictMode`}),`, so in development every effect mounts, unmounts and mounts again — the rail counts those passes. `,(0,I.jsx)(`code`,{children:`bind()`}),` shares one in-flight binding per element and the hook refcounts its consumers, so the first pass's teardown does not destroy the transformer the second pass now owns. Dev StrictMode goes further: it also unmounts and re-runs the effects of keyed children that a reorder MOVED, so in development a shuffle ticks the bound/destroyed counters for exactly the moved cards. The binding absorbs that too —`,` `,(0,I.jsx)(`code`,{children:`destroy()`}),` leaves the element's committed transform in place and the rebind adopts it, so serial, pose and drag all hold. The invariant to watch is arithmetic: `,(0,I.jsx)(`i`,{children:`transformers live`}),` equals the card count, whatever you do to the tray.`]})]})}),n&&(0,Yr.createPortal)(E,n)]})}var oi=`import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { matrix as matrixUtils } from '../../src/index.js';
import { useInteract } from '../../src/react.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';

import ownSource from './ReactHooks.jsx?raw';
import './cluster-c.css';

/**
 * 10 · React Hooks.
 *
 * One level below <Transformable>: useInteract(ref, options) binds interaction to
 * markup you own completely. The subject is an instrument dial whose DOM is plain
 * JSX — the hook adds the gesture handling, and the component reads the live
 * transformer back to render FROM library state: the needle counter-rotates by
 * the decomposed rotation so it stays on screen-north while you spin the housing.
 *
 * The other two experiments are about the option contract and the teardown
 * contract. Options are snapshotted when the binding is created, so live
 * enablement is passed as a FUNCTION reading a ref — it flips without rebinding.
 * And unmounting must leave no trace: destroy() removes every element expando,
 * which the rail checks against the exact node that was unmounted.
 */

const TICKS = Array.from({ length: 24 }, (_, i) => i * 15);

function DialCard({ enabled, enabledRef, onBind, onElement }) {
    const ref = useRef(null);
    const { transformer, ready } = useInteract(ref, {
        // A function, not a boolean: interact() snapshots options at bind time,
        // so a predicate reading a ref is what makes the toggle live.
        enabled: () => enabledRef.current
    });
    const [pose, setPose] = useState(null);

    useEffect(() => {
        onElement(ref.current);
        // The element handle is for the page's post-unmount expando check.

    }, []);
    useEffect(() => {
        if (transformer) onBind(transformer);

    }, [transformer]);

    useTicker(() => {
        if (!transformer || !transformer.elementMatrix) return;
        const d = matrixUtils.decompose(transformer.elementMatrix);
        setPose(ifChanged({
            deg: d.rotation,
            scale: d.scaleX,
            x: d.translateX,
            y: d.translateY
        }));
    }, [transformer]);

    const deg = pose ? pose.deg : 0;
    const s = { fill: 'none', stroke: 'var(--cm-rule-strong)', strokeWidth: 1 };

    return (
        <div ref={ref} className="rhk-dial" data-enabled={enabled}
            style={{ left: 'calc(50% - 108px)', top: '22%' }}>
            <header>
                <b>HEADING DIAL</b>
                <span>{ready ? 'useInteract' : 'binding…'}</span>
            </header>
            <svg viewBox="0 0 180 150">
                <circle cx="90" cy="78" r="58" {...s} />
                <circle cx="90" cy="78" r="3" {...s} />
                {TICKS.map((angle) => (
                    <line key={angle} x1="90" y1="20" x2="90"
                        y2={angle % 90 === 0 ? 30 : 25} {...s}
                        transform={\`rotate(\${angle} 90 78)\`} />
                ))}
                {/* Counter-rotated by the element's decomposed rotation: the housing
                    turns with the gesture, the needle holds screen-north. */}
                <g transform={\`rotate(\${-deg} 90 78)\`}>
                    <line x1="90" y1="78" x2="90" y2="26"
                        stroke="var(--cm-cyan)" strokeWidth="1.5" fill="none" />
                    <line x1="90" y1="78" x2="90" y2="100" {...s} />
                    <text x="90" y="14" textAnchor="middle" fill="var(--cm-cyan)"
                        fontFamily="var(--cm-mono)" fontSize="10">N</text>
                </g>
            </svg>
            <div className="rhk-digits">
                <span><i>θ</i>{deg.toFixed(1)}°</span>
                <span><i>s</i>{pose ? pose.scale.toFixed(3) : '1.000'}</span>
                <span><i>x</i>{pose ? pose.x.toFixed(1) : '0.0'}</span>
                <span><i>y</i>{pose ? pose.y.toFixed(1) : '0.0'}</span>
            </div>
        </div>
    );
}

export function ReactHooks({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const [mounted, setMounted] = useState(true);
    const [enabled, setEnabled] = useState(true);
    const enabledRef = useRef(true);

    const transformerRef = useRef(null);
    const lastElementRef = useRef(null);
    const [binds, setBinds] = useState(0);
    const [live, setLive] = useState({});

    useEffect(() => { setStageEl(stageRef.current); }, []);

    const toggleEnabled = () => {
        enabledRef.current = !enabledRef.current;
        setEnabled(enabledRef.current);
    };

    useTicker(() => {
        const element = lastElementRef.current;
        const t = transformerRef.current;
        const alive = t && !t._destroyed;
        const d = alive && t.elementMatrix ? matrixUtils.decompose(t.elementMatrix) : null;
        // The three expandos bind()/interact() put on the element; destroy()
        // deletes all of them, which is exactly what this row verifies.
        const expandos = element
            ? ['transformer', 'transformerBinding', 'renderTransform']
                .filter((key) => key in element)
            : null;
        setLive(ifChanged({
            rotation: d ? \`\${d.rotation.toFixed(2)}°\` : '—',
            scale: d ? d.scaleX.toFixed(3) : '—',
            translate: d ? \`\${d.translateX.toFixed(1)}, \${d.translateY.toFixed(1)}\` : '—',
            connected: element ? String(element.isConnected) : '—',
            expandos: expandos === null ? '—'
                : (expandos.length ? expandos.join(', ') : 'cleared'),
            state: t ? (alive ? 'live' : 'destroyed') : '—',
            matrix: alive ? t.elementMatrix : null
        }));
    });

    const layer = (
        <div className="rx-layer">
            {mounted && (
                <DialCard
                    enabled={enabled}
                    enabledRef={enabledRef}
                    onBind={(t) => {
                        if (transformerRef.current !== t) {
                            transformerRef.current = t;
                            setBinds((n) => n + 1);
                        }
                    }}
                    onElement={(element) => { lastElementRef.current = element; }} />
            )}
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactHooks.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>useInteract(ref, options)</h4>
                            <p className="cm-note">
                                The dial's DOM is the component's own JSX; the hook binds
                                pan, pinch and rotate to the ref and returns the live
                                transformer. Drag it, wheel-zoom it, alt-wheel it.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" data-active={enabled}
                                    onClick={toggleEnabled}>
                                    {enabled ? 'enabled' : 'disabled'}
                                </button>
                                <button className="cm-btn" onClick={() => setMounted((m) => !m)}>
                                    {mounted ? 'unmount' : 'remount'}
                                </button>
                            </div>
                        </section>
                        <section>
                            <h4>Decomposed pose</h4>
                            <Readout rows={[
                                ['rotation', live.rotation ?? '—'],
                                ['scale', live.scale ?? '—'],
                                ['translate', live.translate ?? '—'],
                                ['bindings so far', binds || '—', true]
                            ]} />
                        </section>
                        <section>
                            <h4>Cleanup check</h4>
                            <p className="cm-note">
                                Rows read from the LAST dial element, even after unmount:
                                destroy() must delete every expando the binding added.
                            </p>
                            <Readout rows={[
                                ['element connected', live.connected ?? '—'],
                                ['element expandos', live.expandos ?? '—', live.expandos === 'cleared'],
                                ['transformer', live.state ?? '—']
                            ]} />
                        </section>
                        <section>
                            <h4>Composed matrix</h4>
                            <MatrixPlate m={live.matrix} />
                        </section>
                    </>
                }
                docs={
                    <Band label="10 / React Hooks" title="Your markup, its gestures" accent={page.accent}>
                        <p>
                            <code>useInteract(ref, options)</code> is the layer under{' '}
                            <code>&lt;Transformable&gt;</code>: point it at any element you
                            render and it resolves to <code>{'{ transformer, ready }'}</code>.
                            The dial demonstrates the direction of data flow that makes this
                            safe — React renders the housing, the library writes the
                            element's <code>transform</code>, and the component reads the
                            decomposed pose back each frame to draw the needle
                            counter-rotated. The needle holding screen-north while the
                            housing spins is <code>matrix.decompose</code> running against
                            the live element matrix, not a second source of truth.
                        </p>
                        <p>
                            Options are snapshotted when the binding is created — the hook
                            deliberately does not rebind on every options-object identity
                            change, or every render would tear the gesture down. Anything
                            that must vary afterwards is therefore passed as a function:{' '}
                            <code>enabled: () =&gt; enabledRef.current</code> is evaluated
                            per event, so the toggle in the rail flips interaction live
                            while the transformer, its pose and its element all stay put.
                        </p>
                        <p>
                            Unmounting runs the other half of the contract. The hook's
                            cleanup destroys the transformer (refcounted, so StrictMode's
                            double effect pass in development does not destroy the instance
                            the second pass owns), and <code>destroy()</code> deletes every
                            expando it planted — <code>transformer</code>,{' '}
                            <code>transformerBinding</code>, <code>renderTransform</code> —
                            and restores the styles it imposed. The rail keeps a handle on
                            the unmounted node and shows the check going to{' '}
                            <i>cleared</i>; remounting binds a fresh transformer to a fresh
                            element, which is why the binding counter advances.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(layer, stageEl)}
        </>
    );
}
`,si=Array.from({length:24},(e,t)=>t*15);function ci({enabled:e,enabledRef:t,onBind:n,onElement:r}){let i=(0,_.useRef)(null),{transformer:a,ready:o}=$r(i,{enabled:()=>t.current}),[s,c]=(0,_.useState)(null);(0,_.useEffect)(()=>{r(i.current)},[]),(0,_.useEffect)(()=>{a&&n(a)},[a]),on(()=>{if(!a||!a.elementMatrix)return;let e=Re(a.elementMatrix);c(an({deg:e.rotation,scale:e.scaleX,x:e.translateX,y:e.translateY}))},[a]);let l=s?s.deg:0,u={fill:`none`,stroke:`var(--cm-rule-strong)`,strokeWidth:1};return(0,I.jsxs)(`div`,{ref:i,className:`rhk-dial`,"data-enabled":e,style:{left:`calc(50% - 108px)`,top:`22%`},children:[(0,I.jsxs)(`header`,{children:[(0,I.jsx)(`b`,{children:`HEADING DIAL`}),(0,I.jsx)(`span`,{children:o?`useInteract`:`binding…`})]}),(0,I.jsxs)(`svg`,{viewBox:`0 0 180 150`,children:[(0,I.jsx)(`circle`,{cx:`90`,cy:`78`,r:`58`,...u}),(0,I.jsx)(`circle`,{cx:`90`,cy:`78`,r:`3`,...u}),si.map(e=>(0,I.jsx)(`line`,{x1:`90`,y1:`20`,x2:`90`,y2:e%90==0?30:25,...u,transform:`rotate(${e} 90 78)`},e)),(0,I.jsxs)(`g`,{transform:`rotate(${-l} 90 78)`,children:[(0,I.jsx)(`line`,{x1:`90`,y1:`78`,x2:`90`,y2:`26`,stroke:`var(--cm-cyan)`,strokeWidth:`1.5`,fill:`none`}),(0,I.jsx)(`line`,{x1:`90`,y1:`78`,x2:`90`,y2:`100`,...u}),(0,I.jsx)(`text`,{x:`90`,y:`14`,textAnchor:`middle`,fill:`var(--cm-cyan)`,fontFamily:`var(--cm-mono)`,fontSize:`10`,children:`N`})]})]}),(0,I.jsxs)(`div`,{className:`rhk-digits`,children:[(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`θ`}),l.toFixed(1),`°`]}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`s`}),s?s.scale.toFixed(3):`1.000`]}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`x`}),s?s.x.toFixed(1):`0.0`]}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`i`,{children:`y`}),s?s.y.toFixed(1):`0.0`]})]})]})}function li({page:e}){let t=(0,_.useRef)(null),[n,r]=(0,_.useState)(null),[i,a]=(0,_.useState)(!0),[o,s]=(0,_.useState)(!0),c=(0,_.useRef)(!0),l=(0,_.useRef)(null),u=(0,_.useRef)(null),[d,f]=(0,_.useState)(0),[p,m]=(0,_.useState)({});(0,_.useEffect)(()=>{r(t.current)},[]);let h=()=>{c.current=!c.current,s(c.current)};on(()=>{let e=u.current,t=l.current,n=t&&!t._destroyed,r=n&&t.elementMatrix?Re(t.elementMatrix):null,i=e?[`transformer`,`transformerBinding`,`renderTransform`].filter(t=>t in e):null;m(an({rotation:r?`${r.rotation.toFixed(2)}°`:`—`,scale:r?r.scaleX.toFixed(3):`—`,translate:r?`${r.translateX.toFixed(1)}, ${r.translateY.toFixed(1)}`:`—`,connected:e?String(e.isConnected):`—`,expandos:i===null?`—`:i.length?i.join(`, `):`cleared`,state:t?n?`live`:`destroyed`:`—`,matrix:n?t.elementMatrix:null}))});let g=(0,I.jsx)(`div`,{className:`rx-layer`,children:i&&(0,I.jsx)(ci,{enabled:o,enabledRef:c,onBind:e=>{l.current!==e&&(l.current=e,f(e=>e+1))},onElement:e=>{u.current=e}})});return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(rn,{page:e,stageRef:t,source:{"ReactHooks.jsx":oi},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`useInteract(ref, options)`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`The dial's DOM is the component's own JSX; the hook binds pan, pinch and rotate to the ref and returns the live transformer. Drag it, wheel-zoom it, alt-wheel it.`}),(0,I.jsxs)(`div`,{className:`cm-controls`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":o,onClick:h,children:o?`enabled`:`disabled`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>a(e=>!e),children:i?`unmount`:`remount`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Decomposed pose`}),(0,I.jsx)(R,{rows:[[`rotation`,p.rotation??`—`],[`scale`,p.scale??`—`],[`translate`,p.translate??`—`],[`bindings so far`,d||`—`,!0]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Cleanup check`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Rows read from the LAST dial element, even after unmount: destroy() must delete every expando the binding added.`}),(0,I.jsx)(R,{rows:[[`element connected`,p.connected??`—`],[`element expandos`,p.expandos??`—`,p.expandos===`cleared`],[`transformer`,p.state??`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Composed matrix`}),(0,I.jsx)(tn,{m:p.matrix})]})]}),docs:(0,I.jsxs)(en,{label:`10 / React Hooks`,title:`Your markup, its gestures`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[(0,I.jsx)(`code`,{children:`useInteract(ref, options)`}),` is the layer under`,` `,(0,I.jsx)(`code`,{children:`<Transformable>`}),`: point it at any element you render and it resolves to `,(0,I.jsx)(`code`,{children:`{ transformer, ready }`}),`. The dial demonstrates the direction of data flow that makes this safe — React renders the housing, the library writes the element's `,(0,I.jsx)(`code`,{children:`transform`}),`, and the component reads the decomposed pose back each frame to draw the needle counter-rotated. The needle holding screen-north while the housing spins is `,(0,I.jsx)(`code`,{children:`matrix.decompose`}),` running against the live element matrix, not a second source of truth.`]}),(0,I.jsxs)(`p`,{children:[`Options are snapshotted when the binding is created — the hook deliberately does not rebind on every options-object identity change, or every render would tear the gesture down. Anything that must vary afterwards is therefore passed as a function:`,` `,(0,I.jsx)(`code`,{children:`enabled: () => enabledRef.current`}),` is evaluated per event, so the toggle in the rail flips interaction live while the transformer, its pose and its element all stay put.`]}),(0,I.jsxs)(`p`,{children:[`Unmounting runs the other half of the contract. The hook's cleanup destroys the transformer (refcounted, so StrictMode's double effect pass in development does not destroy the instance the second pass owns), and `,(0,I.jsx)(`code`,{children:`destroy()`}),` deletes every expando it planted — `,(0,I.jsx)(`code`,{children:`transformer`}),`,`,` `,(0,I.jsx)(`code`,{children:`transformerBinding`}),`, `,(0,I.jsx)(`code`,{children:`renderTransform`}),` — and restores the styles it imposed. The rail keeps a handle on the unmounted node and shows the check going to`,` `,(0,I.jsx)(`i`,{children:`cleared`}),`; remounting binds a fresh transformer to a fresh element, which is why the binding counter advances.`]})]})}),n&&(0,Yr.createPortal)(g,n)]})}var ui=`import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { TransformSceneProvider, Transformable } from '../../src/react.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';

import ownSource from './ReactScene.jsx?raw';
import './cluster-c.css';

/**
 * 11 · React Scene.
 *
 * One TransformSceneProvider, one managed TransformScene, and a user-editable
 * tree of nested Transformables joined to it through context. Each Transformable
 * provides itself as \`parent\` to whatever renders inside it, so React children
 * mounting and unmounting IS scene membership changing — parents register before
 * children because a child's binding is gated on \`ready\`.
 *
 * The rail proves the bookkeeping: scene.size tracks the React node count live,
 * and the selected node's managed chain comes from getTransformHierarchy(),
 * which in a scene follows the declared parent links instead of walking the DOM.
 */

const KINDS = ['frame', 'panel', 'chip', 'tag'];
const SIZES = { frame: [300, 210], panel: [190, 132], chip: [110, 74], tag: [62, 42] };
const ROOT_POS = [
    { left: '10%', top: '14%' },
    { left: '52%', top: '44%' },
    { left: '38%', top: '10%' },
    { left: '14%', top: '58%' }
];

/* Pure tree helpers over {id, kind, children} nodes. */
const countTree = (nodes) => nodes.reduce((n, node) => n + 1 + countTree(node.children), 0);
const depthOf = (nodes, id, depth = 0) => {
    for (const node of nodes) {
        if (node.id === id) return depth;
        const d = depthOf(node.children, id, depth + 1);
        if (d !== -1) return d;
    }
    return -1;
};
const mapTree = (nodes, fn) => nodes.map(fn).filter(Boolean);
const withChild = (nodes, parentId, child) => mapTree(nodes, (node) => (
    node.id === parentId
        ? { ...node, children: [...node.children, child] }
        : { ...node, children: withChild(node.children, parentId, child) }
));
const without = (nodes, id) => mapTree(nodes, (node) => (
    node.id === id ? null : { ...node, children: without(node.children, id) }
));

function Node({ node, index, depth, selected, onTransformer }) {
    const [width, height] = SIZES[node.kind];
    const position = depth === 0
        ? ROOT_POS[index % ROOT_POS.length]
        : { left: 18 + index * 40, top: 32 + index * 26 };

    return (
        <Transformable
            className="rsc-node"
            data-kind={node.kind}
            data-node={node.id}
            data-label={\`\${node.kind}·\${node.id}\`}
            data-selected={selected === node.id}
            options={{ pan: true, pinch: true, rotate: true }}
            onTransformer={(t) => onTransformer(node.id, t)}
            style={{ ...position, width, height }}>
            <i className="rsc-tab">{node.kind} #{node.id}</i>
            {node.children.map((child, i) => (
                <Node key={child.id} node={child} index={i} depth={depth + 1}
                    selected={selected} onTransformer={onTransformer} />
            ))}
        </Transformable>
    );
}

export function ReactScene({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const idSeq = useRef(5);
    const [tree, setTree] = useState([
        {
            id: 1, kind: 'frame', children: [
                { id: 2, kind: 'panel', children: [{ id: 3, kind: 'chip', children: [] }] }
            ]
        },
        { id: 4, kind: 'frame', children: [{ id: 5, kind: 'panel', children: [] }] }
    ]);
    const [selected, setSelected] = useState(3);
    const [scene, setScene] = useState(null);
    const transformers = useRef(new Map());
    const [live, setLive] = useState({});

    useEffect(() => { setStageEl(stageRef.current); }, []);

    const onNodeTransformer = (id, transformer) => {
        transformers.current.set(id, transformer);
    };

    const selectedDepth = selected === null ? -1 : depthOf(tree, selected);

    const addChild = () => {
        if (selected === null || selectedDepth === -1 || selectedDepth >= 3) return;
        const child = { id: ++idSeq.current, kind: KINDS[selectedDepth + 1], children: [] };
        setTree((prev) => withChild(prev, selected, child));
    };
    const addFrame = () => {
        const frame = { id: ++idSeq.current, kind: 'frame', children: [] };
        setTree((prev) => [...prev, frame]);
        setSelected(frame.id);
    };
    const removeSelected = () => {
        if (selected === null) return;
        setTree((prev) => without(prev, selected));
        setSelected(null);
    };

    // Innermost node under the pointer wins the selection; capture phase so a
    // drag that never bubbles a click still selects.
    const onLayerPointerDown = (event) => {
        const hit = event.target.closest('.rsc-node');
        if (hit) setSelected(Number(hit.dataset.node));
    };

    useTicker(() => {
        const t = selected === null ? null : transformers.current.get(selected);
        let chain = '—';
        if (t && !t._destroyed && t.element && t.element.isConnected && t._scene) {
            chain = t.getTransformHierarchy()
                .map((entry) => entry.transformer.element.dataset.label)
                .join(' › ');
        }
        setLive(ifChanged({
            size: scene && !scene._destroyed ? scene.size : 0,
            reactNodes: countTree(tree),
            layoutValid: scene && !scene._destroyed ? String(scene.layoutValid) : '—',
            chain
        }));
    });

    const layer = (
        <div className="rx-layer" onPointerDownCapture={onLayerPointerDown}>
            <TransformSceneProvider onScene={setScene}>
                {tree.map((node, i) => (
                    <Node key={node.id} node={node} index={i} depth={0}
                        selected={selected} onTransformer={onNodeTransformer} />
                ))}
            </TransformSceneProvider>
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactScene.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>Managed hierarchy</h4>
                            <p className="cm-note">
                                Click a node to select it, drag to move it — a parent
                                carries its subtree, children stay individually draggable.
                                Nesting runs frame › panel › chip › tag, four levels.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={addChild}
                                    disabled={selected === null || selectedDepth >= 3}>
                                    add child
                                </button>
                                <button className="cm-btn" onClick={addFrame}>add frame</button>
                                <button className="cm-btn" onClick={removeSelected}
                                    disabled={selected === null}>
                                    remove
                                </button>
                            </div>
                        </section>
                        <section>
                            <h4>Scene ledger</h4>
                            <Readout rows={[
                                ['scene.size', live.size ?? '—', true],
                                ['react nodes', live.reactNodes ?? '—'],
                                ['layout valid', live.layoutValid ?? '—'],
                                ['selected', selected === null ? '—' : \`#\${selected} (depth \${selectedDepth})\`]
                            ]} />
                        </section>
                        <section>
                            <h4>Managed chain</h4>
                            <p className="rsc-chain">
                                {live.chain && live.chain !== '—'
                                    ? live.chain.split(' › ').map((part, i) => (
                                        <span key={i}>{i > 0 && ' › '}<b>{part}</b></span>
                                    ))
                                    : 'select a node'}
                            </p>
                            <p className="cm-note">
                                getTransformHierarchy() on the selected member — in a scene
                                this follows declared parent links, no DOM walk.
                            </p>
                        </section>
                        <section>
                            <h4>Layout contract</h4>
                            <div className="cm-controls">
                                <button className="cm-btn"
                                    onClick={() => scene && scene.refreshLayout()}>
                                    refreshLayout()
                                </button>
                                <button className="cm-btn"
                                    onClick={() => scene && scene.invalidateLayout()}>
                                    invalidateLayout()
                                </button>
                            </div>
                            <p className="cm-note" style={{ marginTop: 8 }}>
                                A scene measures layout at registration and on refresh, never
                                per conversion. After outside layout changes (resize, reflow,
                                reparenting) it must be told: refresh measures now, invalidate
                                defers one measure to the next conversion that needs it.
                            </p>
                        </section>
                    </>
                }
                docs={
                    <Band label="11 / React Scene" title="Mounting is membership" accent={page.accent}>
                        <p>
                            By default the transform hierarchy is the DOM: every coordinate
                            conversion walks parent elements to find ancestors. A managed{' '}
                            <code>TransformScene</code> replaces the walk with declared
                            parent links — and <code>TransformSceneProvider</code> maps that
                            declaration onto the one structure React already maintains.
                            Each <code>&lt;Transformable&gt;</code> provides itself as{' '}
                            <code>parent</code> to everything rendered inside it, so
                            mounting a child registers it under its enclosing transformable
                            and unmounting removes it. The <i>add child</i> and{' '}
                            <i>remove</i> buttons are ordinary React state updates; watch{' '}
                            <code>scene.size</code> track the node count as the tree edits.
                        </p>
                        <p>
                            Ordering is the subtle part: a scene requires parents to be
                            members before their children register, but React resolves
                            bindings asynchronously. The context carries a{' '}
                            <code>ready</code> flag alongside the parent transformer, and a
                            child's <code>useInteract</code> simply waits for it — so an
                            arbitrarily deep chain registers top-down no matter how the
                            effects interleave. The managed-chain readout shows the result:
                            the selected node's <code>getTransformHierarchy()</code> follows
                            the declared links root-first, which is also why dragging a
                            frame carries its subtree while the innermost node under the
                            pointer still wins its own gesture.
                        </p>
                        <p>
                            The trade a scene makes is ceremony for guarantees: no
                            conversion ever walks the DOM or reads geometry, because layout
                            is measured once per member at registration. In exchange it must
                            be told when the outside world moves —{' '}
                            <code>refreshLayout()</code> re-measures root-first now,{' '}
                            <code>invalidateLayout()</code> marks the measurements stale so
                            the next conversion that needs them pays once. Under
                            StrictMode's development double-mount the provider's first scene
                            is destroyed with the first effect pass; it detects that and
                            issues a replacement, and every member rebinds against it —
                            which is why <code>scene.size</code> is correct after the
                            deliberate remount. One caveat is visible only in development:
                            StrictMode also double-invokes the effects of members added{' '}
                            <i>later</i>, and both passes currently register with the scene,
                            so the ledger can run ahead of the node count in dev. The
                            production build registers each member exactly once.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(layer, stageEl)}
        </>
    );
}
`,di=[`frame`,`panel`,`chip`,`tag`],fi={frame:[300,210],panel:[190,132],chip:[110,74],tag:[62,42]},pi=[{left:`10%`,top:`14%`},{left:`52%`,top:`44%`},{left:`38%`,top:`10%`},{left:`14%`,top:`58%`}],mi=e=>e.reduce((e,t)=>e+1+mi(t.children),0),hi=(e,t,n=0)=>{for(let r of e){if(r.id===t)return n;let e=hi(r.children,t,n+1);if(e!==-1)return e}return-1},gi=(e,t)=>e.map(t).filter(Boolean),_i=(e,t,n)=>gi(e,e=>e.id===t?{...e,children:[...e.children,n]}:{...e,children:_i(e.children,t,n)}),vi=(e,t)=>gi(e,e=>e.id===t?null:{...e,children:vi(e.children,t)});function yi({node:e,index:t,depth:n,selected:r,onTransformer:i}){let[a,o]=fi[e.kind],s=n===0?pi[t%pi.length]:{left:18+t*40,top:32+t*26};return(0,I.jsxs)(ei,{className:`rsc-node`,"data-kind":e.kind,"data-node":e.id,"data-label":`${e.kind}·${e.id}`,"data-selected":r===e.id,options:{pan:!0,pinch:!0,rotate:!0},onTransformer:t=>i(e.id,t),style:{...s,width:a,height:o},children:[(0,I.jsxs)(`i`,{className:`rsc-tab`,children:[e.kind,` #`,e.id]}),e.children.map((e,t)=>(0,I.jsx)(yi,{node:e,index:t,depth:n+1,selected:r,onTransformer:i},e.id))]})}function bi({page:e}){let t=(0,_.useRef)(null),[n,r]=(0,_.useState)(null),i=(0,_.useRef)(5),[a,o]=(0,_.useState)([{id:1,kind:`frame`,children:[{id:2,kind:`panel`,children:[{id:3,kind:`chip`,children:[]}]}]},{id:4,kind:`frame`,children:[{id:5,kind:`panel`,children:[]}]}]),[s,c]=(0,_.useState)(3),[l,u]=(0,_.useState)(null),d=(0,_.useRef)(new Map),[f,p]=(0,_.useState)({});(0,_.useEffect)(()=>{r(t.current)},[]);let m=(e,t)=>{d.current.set(e,t)},h=s===null?-1:hi(a,s),g=()=>{if(s===null||h===-1||h>=3)return;let e={id:++i.current,kind:di[h+1],children:[]};o(t=>_i(t,s,e))},v=()=>{let e={id:++i.current,kind:`frame`,children:[]};o(t=>[...t,e]),c(e.id)},y=()=>{s!==null&&(o(e=>vi(e,s)),c(null))},b=e=>{let t=e.target.closest(`.rsc-node`);t&&c(Number(t.dataset.node))};on(()=>{let e=s===null?null:d.current.get(s),t=`—`;e&&!e._destroyed&&e.element&&e.element.isConnected&&e._scene&&(t=e.getTransformHierarchy().map(e=>e.transformer.element.dataset.label).join(` › `)),p(an({size:l&&!l._destroyed?l.size:0,reactNodes:mi(a),layoutValid:l&&!l._destroyed?String(l.layoutValid):`—`,chain:t}))});let x=(0,I.jsx)(`div`,{className:`rx-layer`,onPointerDownCapture:b,children:(0,I.jsx)(Zr,{onScene:u,children:a.map((e,t)=>(0,I.jsx)(yi,{node:e,index:t,depth:0,selected:s,onTransformer:m},e.id))})});return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(rn,{page:e,stageRef:t,source:{"ReactScene.jsx":ui},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Managed hierarchy`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Click a node to select it, drag to move it — a parent carries its subtree, children stay individually draggable. Nesting runs frame › panel › chip › tag, four levels.`}),(0,I.jsxs)(`div`,{className:`cm-controls`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:g,disabled:s===null||h>=3,children:`add child`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:v,children:`add frame`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:y,disabled:s===null,children:`remove`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Scene ledger`}),(0,I.jsx)(R,{rows:[[`scene.size`,f.size??`—`,!0],[`react nodes`,f.reactNodes??`—`],[`layout valid`,f.layoutValid??`—`],[`selected`,s===null?`—`:`#${s} (depth ${h})`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Managed chain`}),(0,I.jsx)(`p`,{className:`rsc-chain`,children:f.chain&&f.chain!==`—`?f.chain.split(` › `).map((e,t)=>(0,I.jsxs)(`span`,{children:[t>0&&` › `,(0,I.jsx)(`b`,{children:e})]},t)):`select a node`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`getTransformHierarchy() on the selected member — in a scene this follows declared parent links, no DOM walk.`})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Layout contract`}),(0,I.jsxs)(`div`,{className:`cm-controls`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>l&&l.refreshLayout(),children:`refreshLayout()`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>l&&l.invalidateLayout(),children:`invalidateLayout()`})]}),(0,I.jsx)(`p`,{className:`cm-note`,style:{marginTop:8},children:`A scene measures layout at registration and on refresh, never per conversion. After outside layout changes (resize, reflow, reparenting) it must be told: refresh measures now, invalidate defers one measure to the next conversion that needs it.`})]})]}),docs:(0,I.jsxs)(en,{label:`11 / React Scene`,title:`Mounting is membership`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`By default the transform hierarchy is the DOM: every coordinate conversion walks parent elements to find ancestors. A managed`,` `,(0,I.jsx)(`code`,{children:`TransformScene`}),` replaces the walk with declared parent links — and `,(0,I.jsx)(`code`,{children:`TransformSceneProvider`}),` maps that declaration onto the one structure React already maintains. Each `,(0,I.jsx)(`code`,{children:`<Transformable>`}),` provides itself as`,` `,(0,I.jsx)(`code`,{children:`parent`}),` to everything rendered inside it, so mounting a child registers it under its enclosing transformable and unmounting removes it. The `,(0,I.jsx)(`i`,{children:`add child`}),` and`,` `,(0,I.jsx)(`i`,{children:`remove`}),` buttons are ordinary React state updates; watch`,` `,(0,I.jsx)(`code`,{children:`scene.size`}),` track the node count as the tree edits.`]}),(0,I.jsxs)(`p`,{children:[`Ordering is the subtle part: a scene requires parents to be members before their children register, but React resolves bindings asynchronously. The context carries a`,` `,(0,I.jsx)(`code`,{children:`ready`}),` flag alongside the parent transformer, and a child's `,(0,I.jsx)(`code`,{children:`useInteract`}),` simply waits for it — so an arbitrarily deep chain registers top-down no matter how the effects interleave. The managed-chain readout shows the result: the selected node's `,(0,I.jsx)(`code`,{children:`getTransformHierarchy()`}),` follows the declared links root-first, which is also why dragging a frame carries its subtree while the innermost node under the pointer still wins its own gesture.`]}),(0,I.jsxs)(`p`,{children:[`The trade a scene makes is ceremony for guarantees: no conversion ever walks the DOM or reads geometry, because layout is measured once per member at registration. In exchange it must be told when the outside world moves —`,` `,(0,I.jsx)(`code`,{children:`refreshLayout()`}),` re-measures root-first now,`,` `,(0,I.jsx)(`code`,{children:`invalidateLayout()`}),` marks the measurements stale so the next conversion that needs them pays once. Under StrictMode's development double-mount the provider's first scene is destroyed with the first effect pass; it detects that and issues a replacement, and every member rebinds against it — which is why `,(0,I.jsx)(`code`,{children:`scene.size`}),` is correct after the deliberate remount. One caveat is visible only in development: StrictMode also double-invokes the effects of members added`,` `,(0,I.jsx)(`i`,{children:`later`}),`, and both passes currently register with the scene, so the ledger can run ahead of the node count in dev. The production build registers each member exactly once.`]})]})}),n&&(0,Yr.createPortal)(x,n)]})}var xi=`import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { matrix as matrixUtils } from '../../src/index.js';
import { Transformable } from '../../src/react.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { frameTarget } from '../demos/camera.js';

import ownSource from './ReactFocusAtlas.jsx?raw';
import './cluster-c.css';

/**
 * 12 · React Focus Atlas.
 *
 * The focus-atlas pattern, declared in React: the camera world is the outer
 * <Transformable>, survey sectors nest inside it, chart plates nest inside those —
 * two levels of rotated nesting, every level individually draggable because the
 * innermost transformable under the pointer wins its own gesture. Double-click a
 * plate and frameTarget() animates the camera's committed transforms until the
 * plate fills the viewport upright: rotation-aware framing, meaning the camera
 * counter-rotates by the plate's rotation within the world.
 *
 * The two synthetic contacts are the compact form of the Gestures page's pucks:
 * they dispatch REAL PointerEvents at the focused plate, so a scripted pinch or
 * orbit exercises exactly the code path a device would.
 */

const PLATE = { width: 150 };
const WORLD_CENTRE = { x: 1160, y: 750 };

const ATLAS = [
    {
        name: 'SECTOR A', x: 680, y: 420, width: 460, height: 340, rotation: 8,
        plates: [
            { name: 'A1', glyph: 'orbits', x: 44, y: 62, rotation: -12 },
            { name: 'A2', glyph: 'poly', x: 252, y: 178, rotation: 24 }
        ]
    },
    {
        name: 'SECTOR B', x: 1240, y: 740, width: 440, height: 320, rotation: -14,
        plates: [
            { name: 'B1', glyph: 'comet', x: 40, y: 58, rotation: 16 },
            { name: 'B2', glyph: 'cluster', x: 236, y: 164, rotation: -21 }
        ]
    }
];

/** Chart-plate artwork: single-weight strokes, star-atlas register. */
function PlateArt({ glyph }) {
    const s = { fill: 'none', stroke: 'var(--cm-cyan)', strokeWidth: 1.1 };
    const dot = { fill: 'var(--cm-cyan)', stroke: 'none' };
    switch (glyph) {
        case 'orbits':
            return (
                <svg viewBox="0 0 148 76">
                    <circle cx="74" cy="38" r="9" {...s} />
                    <ellipse cx="74" cy="38" rx="30" ry="12" {...s} transform="rotate(-16 74 38)" />
                    <circle cx="47" cy="49" r="2" {...dot} />
                    <circle cx="103" cy="28" r="2" {...dot} />
                </svg>
            );
        case 'poly':
            return (
                <svg viewBox="0 0 148 76">
                    <polyline points="28,56 54,24 78,42 104,18 122,44" {...s} />
                    {[[28, 56], [54, 24], [78, 42], [104, 18], [122, 44]].map(([x, y]) => (
                        <circle key={\`\${x}\${y}\`} cx={x} cy={y} r="2.4" {...dot} />
                    ))}
                </svg>
            );
        case 'comet':
            return (
                <svg viewBox="0 0 148 76">
                    <circle cx="104" cy="30" r="6" {...s} />
                    <path d="M 98 34 L 34 60 M 100 26 L 42 44 M 106 36 L 52 66" {...s} />
                </svg>
            );
        default: // cluster
            return (
                <svg viewBox="0 0 148 76">
                    <circle cx="74" cy="38" r="26" {...s} strokeDasharray="3 4" />
                    {[[62, 30], [80, 24], [88, 44], [70, 50], [58, 44], [78, 36]].map(([x, y]) => (
                        <circle key={\`\${x}\${y}\`} cx={x} cy={y} r="2" {...dot} />
                    ))}
                </svg>
            );
    }
}

export function ReactFocusAtlas({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const cameraRef = useRef(null);
    const platesRef = useRef(new Map());
    const [focused, setFocused] = useState(null);
    const [engaged, setEngaged] = useState(false);
    const [live, setLive] = useState({});

    useEffect(() => { setStageEl(stageRef.current); }, []);

    /* ---- camera ---------------------------------------------------------- */

    const resetCamera = () => {
        const camera = cameraRef.current;
        const stage = stageRef.current;
        if (!camera || camera._destroyed || !stage) return;
        const s = 0.62;
        camera._scaleTransform.set(s, s);
        camera._rotateTransform.set(0);
        camera._skewTransform.set(0);
        camera._translateTransform.set(
            stage.clientWidth / 2 - s * WORLD_CENTRE.x,
            stage.clientHeight / 2 - s * WORLD_CENTRE.y
        );
        camera.reapplyTransforms();
        setFocused(null);
    };

    const onCamera = (transformer) => {
        cameraRef.current = transformer;
        resetCamera();
    };

    /** Committed initial pose for sectors and plates: rotation about their origin. */
    const posed = (rotation, register) => (transformer) => {
        if (register) register(transformer);
        transformer._rotateTransform.set(rotation);
        transformer.reapplyTransforms();
    };

    const focus = (name) => {
        const camera = cameraRef.current;
        const plate = platesRef.current.get(name);
        const stage = stageRef.current;
        if (!camera || !plate || plate._destroyed || !stage) return;
        setFocused(name);
        frameTarget(camera, plate, {
            viewport: { width: stage.clientWidth, height: stage.clientHeight }
        });
    };

    /* ---- synthetic contacts ------------------------------------------------ */

    const contactsRef = useRef(null);
    if (!contactsRef.current) {
        contactsRef.current = {
            contacts: [
                { id: 201, x: 0, y: 0, node: null },
                { id: 202, x: 0, y: 0, node: null }
            ],
            engaged: false
        };
    }
    const state = contactsRef.current;

    state.render = () => {
        state.contacts.forEach((contact) => {
            if (contact.node) {
                contact.node.style.transform = \`translate(\${contact.x}px, \${contact.y}px)\`;
            }
        });
    };

    /** The gesture subject: the focused plate's element, else the world. */
    state.target = () => {
        const plate = focused === null ? null : platesRef.current.get(focused);
        if (plate && !plate._destroyed && plate.element) return plate;
        return cameraRef.current;
    };

    state.dispatch = (type, contact) => {
        const target = state.target();
        const stage = stageRef.current;
        if (!target || !target.element || !stage) return;
        const rect = stage.getBoundingClientRect();
        target.element.dispatchEvent(new PointerEvent(type, {
            pointerId: contact.id,
            pointerType: 'touch',
            clientX: rect.left + contact.x,
            clientY: rect.top + contact.y,
            button: type === 'pointerdown' ? 0 : -1,
            isPrimary: contact.id === 201,
            bubbles: true,
            cancelable: true
        }));
    };

    state.engage = () => {
        const stage = stageRef.current;
        const target = state.target();
        // Land the contacts on the subject: its centre in stage coordinates.
        let cx = stage.clientWidth / 2;
        let cy = stage.clientHeight / 2;
        if (target && target !== cameraRef.current) {
            const rect = stage.getBoundingClientRect();
            const centre = target.fromLocalToGlobal(new DOMPoint(
                target.element.offsetWidth / 2, target.element.offsetHeight / 2
            ));
            cx = centre.x - rect.left;
            cy = centre.y - rect.top;
        }
        state.contacts[0].x = cx - 70; state.contacts[0].y = cy;
        state.contacts[1].x = cx + 70; state.contacts[1].y = cy;
        state.render();
        state.contacts.forEach((contact) => state.dispatch('pointerdown', contact));
        state.engaged = true;
        setEngaged(true);
    };
    state.release = () => {
        state.contacts.forEach((contact) => state.dispatch('pointerup', contact));
        state.engaged = false;
        setEngaged(false);
    };
    state.moveContacts = () => {
        if (state.engaged) state.contacts.forEach((c) => state.dispatch('pointermove', c));
    };
    state.orbitBy = (degrees) => {
        const mid = {
            x: (state.contacts[0].x + state.contacts[1].x) / 2,
            y: (state.contacts[0].y + state.contacts[1].y) / 2
        };
        const rad = degrees * Math.PI / 180;
        const cos = Math.cos(rad), sin = Math.sin(rad);
        state.contacts.forEach((contact) => {
            const dx = contact.x - mid.x;
            const dy = contact.y - mid.y;
            contact.x = mid.x + cos * dx - sin * dy;
            contact.y = mid.y + sin * dx + cos * dy;
        });
        state.render();
        state.moveContacts();
    };
    state.spreadBy = (factor) => {
        const mid = {
            x: (state.contacts[0].x + state.contacts[1].x) / 2,
            y: (state.contacts[0].y + state.contacts[1].y) / 2
        };
        state.contacts.forEach((contact) => {
            contact.x = mid.x + (contact.x - mid.x) * factor;
            contact.y = mid.y + (contact.y - mid.y) * factor;
        });
        state.render();
        state.moveContacts();
    };

    // Park the pucks somewhere visible once the portal has rendered them, and
    // release any engaged contacts on the way out.
    useEffect(() => {
        if (!stageEl) return undefined;
        const stage = stageRef.current;
        state.contacts[0].x = stage.clientWidth / 2 - 70;
        state.contacts[1].x = stage.clientWidth / 2 + 70;
        state.contacts[0].y = state.contacts[1].y = stage.clientHeight - 60;
        state.render();
        return () => {
            if (state.engaged) state.release();
        };

    }, [stageEl]);

    const dragPuck = (contact) => (event) => {
        event.stopPropagation();
        const node = event.currentTarget;
        try {
            node.setPointerCapture(event.pointerId);
        } catch {
            // Synthetic pointerdowns (tests driving the pucks) have no active
            // pointer to capture; the move/up listeners below still work.
        }
        const move = (ev) => {
            const rect = stageRef.current.getBoundingClientRect();
            contact.x = ev.clientX - rect.left;
            contact.y = ev.clientY - rect.top;
            state.render();
            state.moveContacts();
        };
        const up = () => {
            node.removeEventListener('pointermove', move);
            node.removeEventListener('pointerup', up);
        };
        node.addEventListener('pointermove', move);
        node.addEventListener('pointerup', up);
    };

    const act = (fn) => () => {
        if (!state.engaged) state.engage();
        fn(state);
    };

    /* ---- readouts ---------------------------------------------------------- */

    useTicker(() => {
        const camera = cameraRef.current;
        const cd = camera && !camera._destroyed && camera.elementMatrix
            ? matrixUtils.decompose(camera.elementMatrix) : null;
        const plate = focused === null ? null : platesRef.current.get(focused);
        let theta = '—';
        let delta = '—';
        if (plate && !plate._destroyed && plate.element && stageRef.current) {
            const rect = stageRef.current.getBoundingClientRect();
            // The element's own box, not an assumed size: frameTarget frames the
            // real offsetWidth/Height, so the assertion must measure the same.
            const centre = plate.fromLocalToGlobal(new DOMPoint(
                plate.element.offsetWidth / 2, plate.element.offsetHeight / 2
            ));
            theta = \`\${plate.globalRotation.toFixed(2)}°\`;
            delta = \`\${(centre.x - rect.left - rect.width / 2).toFixed(1)}, \` +
                \`\${(centre.y - rect.top - rect.height / 2).toFixed(1)}\`;
        }
        setLive(ifChanged({
            scale: cd ? cd.scaleX.toFixed(3) : '—',
            rotation: cd ? \`\${cd.rotation.toFixed(2)}°\` : '—',
            translate: cd ? \`\${cd.translateX.toFixed(0)}, \${cd.translateY.toFixed(0)}\` : '—',
            theta,
            delta,
            matrix: cd ? camera.elementMatrix : null
        }));
    });

    /* ---- stage ------------------------------------------------------------- */

    const layer = (
        <div className="rx-layer">
            <Transformable className="rfa-world" onTransformer={onCamera}>
                <i className="rfa-datum">ATLAS DATUM 0,0 — CAMERA WORLD</i>
                {ATLAS.map((sector) => (
                    <Transformable
                        key={sector.name}
                        className="rfa-sector"
                        onTransformer={posed(sector.rotation)}
                        style={{
                            left: sector.x, top: sector.y,
                            width: sector.width, height: sector.height
                        }}>
                        <i className="rfa-tab">{sector.name}</i>
                        {sector.plates.map((plate) => (
                            <Transformable
                                key={plate.name}
                                className="rfa-plate"
                                data-focused={focused === plate.name}
                                onTransformer={posed(plate.rotation, (t) => {
                                    platesRef.current.set(plate.name, t);
                                })}
                                onDoubleClick={(event) => {
                                    event.stopPropagation();
                                    focus(plate.name);
                                }}
                                style={{ left: plate.x, top: plate.y, width: PLATE.width }}>
                                <header>
                                    <b>PLATE {plate.name}</b>
                                    <span>dblclick</span>
                                </header>
                                <PlateArt glyph={plate.glyph} />
                            </Transformable>
                        ))}
                    </Transformable>
                ))}
            </Transformable>
            {state.contacts.map((contact, i) => (
                <div key={contact.id} className="rfa-contact"
                    ref={(node) => { contact.node = node; }}
                    onPointerDown={dragPuck(contact)}>
                    {i + 1}
                </div>
            ))}
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactFocusAtlas.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>Focus navigation</h4>
                            <p className="cm-note">
                                Pan and zoom the world; sectors and plates drag on their
                                own. Double-click a plate: the camera counter-rotates and
                                zooms until it fills the viewport upright — global θ reads
                                ~0 when the flight lands.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={resetCamera}>reset camera</button>
                            </div>
                        </section>
                        <section>
                            <h4>Synthetic contacts</h4>
                            <p className="cm-note">
                                Two draggable pucks dispatching real PointerEvents at the
                                focused plate (the world when nothing is focused). Engage
                                lands them on the subject.
                            </p>
                            <div className="cm-controls" style={{ marginBottom: 8 }}>
                                <button className="cm-btn" data-active={engaged}
                                    onClick={() => (state.engaged ? state.release() : state.engage())}>
                                    {engaged ? 'release contacts' : 'engage contacts'}
                                </button>
                            </div>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={act((s) => s.orbitBy(-12))}>⟲ 12°</button>
                                <button className="cm-btn" onClick={act((s) => s.orbitBy(12))}>⟳ 12°</button>
                                <button className="cm-btn" onClick={act((s) => s.spreadBy(1.15))}>spread ×1.15</button>
                                <button className="cm-btn" onClick={act((s) => s.spreadBy(1 / 1.15))}>pinch ÷1.15</button>
                            </div>
                        </section>
                        <section>
                            <h4>Camera</h4>
                            <Readout rows={[
                                ['scale', live.scale ?? '—'],
                                ['rotation', live.rotation ?? '—'],
                                ['translate', live.translate ?? '—']
                            ]} />
                        </section>
                        <section>
                            <h4>Focused plate</h4>
                            <Readout rows={[
                                ['plate', focused ?? '—'],
                                ['global θ', live.theta ?? '—', focused !== null],
                                ['centre Δ', live.delta ?? '—']
                            ]} />
                            <MatrixPlate m={live.matrix} />
                        </section>
                    </>
                }
                docs={
                    <Band label="12 / React Focus Atlas" title="Framing through the hierarchy" accent={page.accent}>
                        <p>
                            Three levels of <code>&lt;Transformable&gt;</code> nest by
                            nothing more than JSX nesting: world › sector › plate, each
                            with its own rotation and its own gestures. Outside a scene
                            provider the transform hierarchy is simply the DOM, so the
                            camera's matrix reaches every descendant through CSS while
                            the library's conversions walk the same chain in reverse —
                            and only the innermost transformable under the pointer reacts,
                            which is why dragging a plate never drags its sector.
                        </p>
                        <p>
                            <code>frameTarget(camera, plate, {'{ viewport }'})</code> is
                            the library's own arithmetic: the plate's frame relative to
                            the world is world⁻¹ · plate, both taken from{' '}
                            <code>composedGlobalAffine()</code>. Decomposing that relative
                            matrix gives the rotation the camera must counter-rotate by
                            and the scale that fits the plate's bounds into the padded
                            viewport; the flight animates the camera's committed
                            transforms and lands with the plate centred and screen-upright.
                            The rail's <i>global θ</i> and <i>centre Δ</i> rows are the
                            assertion, computed from live transformer state — they read
                            ~0 after every flight, whatever the plate's nested rotation.
                        </p>
                        <p>
                            The contact pucks dispatch genuine <code>PointerEvent</code>s
                            at the focused plate, so a scripted orbit or spread runs the
                            identical recognizer path a touch screen would — pinching the
                            plate two levels deep still scales about the contact midpoint
                            because every gesture centre is converted into the plate's
                            local space through the full ancestor chain. If two absolutely
                            positioned divs can drive it, so can your test harness.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(layer, stageEl)}
        </>
    );
}
`,Si={width:150},Ci={x:1160,y:750},wi=[{name:`SECTOR A`,x:680,y:420,width:460,height:340,rotation:8,plates:[{name:`A1`,glyph:`orbits`,x:44,y:62,rotation:-12},{name:`A2`,glyph:`poly`,x:252,y:178,rotation:24}]},{name:`SECTOR B`,x:1240,y:740,width:440,height:320,rotation:-14,plates:[{name:`B1`,glyph:`comet`,x:40,y:58,rotation:16},{name:`B2`,glyph:`cluster`,x:236,y:164,rotation:-21}]}];function Ti({glyph:e}){let t={fill:`none`,stroke:`var(--cm-cyan)`,strokeWidth:1.1},n={fill:`var(--cm-cyan)`,stroke:`none`};switch(e){case`orbits`:return(0,I.jsxs)(`svg`,{viewBox:`0 0 148 76`,children:[(0,I.jsx)(`circle`,{cx:`74`,cy:`38`,r:`9`,...t}),(0,I.jsx)(`ellipse`,{cx:`74`,cy:`38`,rx:`30`,ry:`12`,...t,transform:`rotate(-16 74 38)`}),(0,I.jsx)(`circle`,{cx:`47`,cy:`49`,r:`2`,...n}),(0,I.jsx)(`circle`,{cx:`103`,cy:`28`,r:`2`,...n})]});case`poly`:return(0,I.jsxs)(`svg`,{viewBox:`0 0 148 76`,children:[(0,I.jsx)(`polyline`,{points:`28,56 54,24 78,42 104,18 122,44`,...t}),[[28,56],[54,24],[78,42],[104,18],[122,44]].map(([e,t])=>(0,I.jsx)(`circle`,{cx:e,cy:t,r:`2.4`,...n},`${e}${t}`))]});case`comet`:return(0,I.jsxs)(`svg`,{viewBox:`0 0 148 76`,children:[(0,I.jsx)(`circle`,{cx:`104`,cy:`30`,r:`6`,...t}),(0,I.jsx)(`path`,{d:`M 98 34 L 34 60 M 100 26 L 42 44 M 106 36 L 52 66`,...t})]});default:return(0,I.jsxs)(`svg`,{viewBox:`0 0 148 76`,children:[(0,I.jsx)(`circle`,{cx:`74`,cy:`38`,r:`26`,...t,strokeDasharray:`3 4`}),[[62,30],[80,24],[88,44],[70,50],[58,44],[78,36]].map(([e,t])=>(0,I.jsx)(`circle`,{cx:e,cy:t,r:`2`,...n},`${e}${t}`))]})}}function Ei({page:e}){let t=(0,_.useRef)(null),[n,r]=(0,_.useState)(null),i=(0,_.useRef)(null),a=(0,_.useRef)(new Map),[o,s]=(0,_.useState)(null),[c,l]=(0,_.useState)(!1),[u,d]=(0,_.useState)({});(0,_.useEffect)(()=>{r(t.current)},[]);let f=()=>{let e=i.current,n=t.current;if(!e||e._destroyed||!n)return;let r=.62;e._scaleTransform.set(r,r),e._rotateTransform.set(0),e._skewTransform.set(0),e._translateTransform.set(n.clientWidth/2-r*Ci.x,n.clientHeight/2-r*Ci.y),e.reapplyTransforms(),s(null)},p=e=>{i.current=e,f()},m=(e,t)=>n=>{t&&t(n),n._rotateTransform.set(e),n.reapplyTransforms()},h=e=>{let n=i.current,r=a.current.get(e),o=t.current;!n||!r||r._destroyed||!o||(s(e),Er(n,r,{viewport:{width:o.clientWidth,height:o.clientHeight}}))},g=(0,_.useRef)(null);g.current||={contacts:[{id:201,x:0,y:0,node:null},{id:202,x:0,y:0,node:null}],engaged:!1};let v=g.current;v.render=()=>{v.contacts.forEach(e=>{e.node&&(e.node.style.transform=`translate(${e.x}px, ${e.y}px)`)})},v.target=()=>{let e=o===null?null:a.current.get(o);return e&&!e._destroyed&&e.element?e:i.current},v.dispatch=(e,n)=>{let r=v.target(),i=t.current;if(!r||!r.element||!i)return;let a=i.getBoundingClientRect();r.element.dispatchEvent(new PointerEvent(e,{pointerId:n.id,pointerType:`touch`,clientX:a.left+n.x,clientY:a.top+n.y,button:e===`pointerdown`?0:-1,isPrimary:n.id===201,bubbles:!0,cancelable:!0}))},v.engage=()=>{let e=t.current,n=v.target(),r=e.clientWidth/2,a=e.clientHeight/2;if(n&&n!==i.current){let t=e.getBoundingClientRect(),i=n.fromLocalToGlobal(new DOMPoint(n.element.offsetWidth/2,n.element.offsetHeight/2));r=i.x-t.left,a=i.y-t.top}v.contacts[0].x=r-70,v.contacts[0].y=a,v.contacts[1].x=r+70,v.contacts[1].y=a,v.render(),v.contacts.forEach(e=>v.dispatch(`pointerdown`,e)),v.engaged=!0,l(!0)},v.release=()=>{v.contacts.forEach(e=>v.dispatch(`pointerup`,e)),v.engaged=!1,l(!1)},v.moveContacts=()=>{v.engaged&&v.contacts.forEach(e=>v.dispatch(`pointermove`,e))},v.orbitBy=e=>{let t={x:(v.contacts[0].x+v.contacts[1].x)/2,y:(v.contacts[0].y+v.contacts[1].y)/2},n=e*Math.PI/180,r=Math.cos(n),i=Math.sin(n);v.contacts.forEach(e=>{let n=e.x-t.x,a=e.y-t.y;e.x=t.x+r*n-i*a,e.y=t.y+i*n+r*a}),v.render(),v.moveContacts()},v.spreadBy=e=>{let t={x:(v.contacts[0].x+v.contacts[1].x)/2,y:(v.contacts[0].y+v.contacts[1].y)/2};v.contacts.forEach(n=>{n.x=t.x+(n.x-t.x)*e,n.y=t.y+(n.y-t.y)*e}),v.render(),v.moveContacts()},(0,_.useEffect)(()=>{if(!n)return;let e=t.current;return v.contacts[0].x=e.clientWidth/2-70,v.contacts[1].x=e.clientWidth/2+70,v.contacts[0].y=v.contacts[1].y=e.clientHeight-60,v.render(),()=>{v.engaged&&v.release()}},[n]);let y=e=>n=>{n.stopPropagation();let r=n.currentTarget;try{r.setPointerCapture(n.pointerId)}catch{}let i=n=>{let r=t.current.getBoundingClientRect();e.x=n.clientX-r.left,e.y=n.clientY-r.top,v.render(),v.moveContacts()},a=()=>{r.removeEventListener(`pointermove`,i),r.removeEventListener(`pointerup`,a)};r.addEventListener(`pointermove`,i),r.addEventListener(`pointerup`,a)},b=e=>()=>{v.engaged||v.engage(),e(v)};on(()=>{let e=i.current,n=e&&!e._destroyed&&e.elementMatrix?Re(e.elementMatrix):null,r=o===null?null:a.current.get(o),s=`—`,c=`—`;if(r&&!r._destroyed&&r.element&&t.current){let e=t.current.getBoundingClientRect(),n=r.fromLocalToGlobal(new DOMPoint(r.element.offsetWidth/2,r.element.offsetHeight/2));s=`${r.globalRotation.toFixed(2)}°`,c=`${(n.x-e.left-e.width/2).toFixed(1)}, ${(n.y-e.top-e.height/2).toFixed(1)}`}d(an({scale:n?n.scaleX.toFixed(3):`—`,rotation:n?`${n.rotation.toFixed(2)}°`:`—`,translate:n?`${n.translateX.toFixed(0)}, ${n.translateY.toFixed(0)}`:`—`,theta:s,delta:c,matrix:n?e.elementMatrix:null}))});let x=(0,I.jsxs)(`div`,{className:`rx-layer`,children:[(0,I.jsxs)(ei,{className:`rfa-world`,onTransformer:p,children:[(0,I.jsx)(`i`,{className:`rfa-datum`,children:`ATLAS DATUM 0,0 — CAMERA WORLD`}),wi.map(e=>(0,I.jsxs)(ei,{className:`rfa-sector`,onTransformer:m(e.rotation),style:{left:e.x,top:e.y,width:e.width,height:e.height},children:[(0,I.jsx)(`i`,{className:`rfa-tab`,children:e.name}),e.plates.map(e=>(0,I.jsxs)(ei,{className:`rfa-plate`,"data-focused":o===e.name,onTransformer:m(e.rotation,t=>{a.current.set(e.name,t)}),onDoubleClick:t=>{t.stopPropagation(),h(e.name)},style:{left:e.x,top:e.y,width:Si.width},children:[(0,I.jsxs)(`header`,{children:[(0,I.jsxs)(`b`,{children:[`PLATE `,e.name]}),(0,I.jsx)(`span`,{children:`dblclick`})]}),(0,I.jsx)(Ti,{glyph:e.glyph})]},e.name))]},e.name))]}),v.contacts.map((e,t)=>(0,I.jsx)(`div`,{className:`rfa-contact`,ref:t=>{e.node=t},onPointerDown:y(e),children:t+1},e.id))]});return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(rn,{page:e,stageRef:t,source:{"ReactFocusAtlas.jsx":xi},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Focus navigation`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Pan and zoom the world; sectors and plates drag on their own. Double-click a plate: the camera counter-rotates and zooms until it fills the viewport upright — global θ reads ~0 when the flight lands.`}),(0,I.jsx)(`div`,{className:`cm-controls`,children:(0,I.jsx)(`button`,{className:`cm-btn`,onClick:f,children:`reset camera`})})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Synthetic contacts`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Two draggable pucks dispatching real PointerEvents at the focused plate (the world when nothing is focused). Engage lands them on the subject.`}),(0,I.jsx)(`div`,{className:`cm-controls`,style:{marginBottom:8},children:(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":c,onClick:()=>v.engaged?v.release():v.engage(),children:c?`release contacts`:`engage contacts`})}),(0,I.jsxs)(`div`,{className:`cm-controls`,children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:b(e=>e.orbitBy(-12)),children:`⟲ 12°`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:b(e=>e.orbitBy(12)),children:`⟳ 12°`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:b(e=>e.spreadBy(1.15)),children:`spread ×1.15`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:b(e=>e.spreadBy(1/1.15)),children:`pinch ÷1.15`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Camera`}),(0,I.jsx)(R,{rows:[[`scale`,u.scale??`—`],[`rotation`,u.rotation??`—`],[`translate`,u.translate??`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Focused plate`}),(0,I.jsx)(R,{rows:[[`plate`,o??`—`],[`global θ`,u.theta??`—`,o!==null],[`centre Δ`,u.delta??`—`]]}),(0,I.jsx)(tn,{m:u.matrix})]})]}),docs:(0,I.jsxs)(en,{label:`12 / React Focus Atlas`,title:`Framing through the hierarchy`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`Three levels of `,(0,I.jsx)(`code`,{children:`<Transformable>`}),` nest by nothing more than JSX nesting: world › sector › plate, each with its own rotation and its own gestures. Outside a scene provider the transform hierarchy is simply the DOM, so the camera's matrix reaches every descendant through CSS while the library's conversions walk the same chain in reverse — and only the innermost transformable under the pointer reacts, which is why dragging a plate never drags its sector.`]}),(0,I.jsxs)(`p`,{children:[(0,I.jsxs)(`code`,{children:[`frameTarget(camera, plate, `,`{ viewport }`,`)`]}),` is the library's own arithmetic: the plate's frame relative to the world is world⁻¹ · plate, both taken from`,` `,(0,I.jsx)(`code`,{children:`composedGlobalAffine()`}),`. Decomposing that relative matrix gives the rotation the camera must counter-rotate by and the scale that fits the plate's bounds into the padded viewport; the flight animates the camera's committed transforms and lands with the plate centred and screen-upright. The rail's `,(0,I.jsx)(`i`,{children:`global θ`}),` and `,(0,I.jsx)(`i`,{children:`centre Δ`}),` rows are the assertion, computed from live transformer state — they read ~0 after every flight, whatever the plate's nested rotation.`]}),(0,I.jsxs)(`p`,{children:[`The contact pucks dispatch genuine `,(0,I.jsx)(`code`,{children:`PointerEvent`}),`s at the focused plate, so a scripted orbit or spread runs the identical recognizer path a touch screen would — pinching the plate two levels deep still scales about the contact midpoint because every gesture centre is converted into the plate's local space through the full ancestor chain. If two absolutely positioned divs can drive it, so can your test harness.`]})]})}),n&&(0,Yr.createPortal)(x,n)]})}var Di=`import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import { frameTarget } from '../demos/camera.js';
import './cluster-d.css';

import ownSource from './SemanticMediaFocus.jsx?raw';

/**
 * 13 · Semantic Media Focus.
 *
 * Three media containers live inside one interact camera and zoom with it like any
 * scene object. Their CONTENT does not: every frame the world's global scale s is
 * read from the camera matrix, and each inner wrapper is set to scale(1/s) with its
 * width and height grown to base·s. The two cancel on screen — the wrapper's
 * footprint still tracks the container exactly — but the content now lays out at
 * s times the CSS pixels, so text re-wraps, canvases gain resolution, and buttons
 * keep their physical size. Toggle it off and the same content scales like a bitmap.
 */

/** The iframe is a genuinely separate document; its styling is self-contained. */
const READER_DOC = \`<!doctype html><html><head><style>
    body { margin: 0; padding: 16px 18px; background: #faf8f3; color: #26241f;
           font: 13px/1.55 Georgia, 'Times New Roman', serif; }
    .kicker { font: 10px/1 ui-monospace, monospace; letter-spacing: .14em;
              text-transform: uppercase; color: #8a5bc4; }
    h1 { margin: 4px 0 8px; font: 600 17px/1.25 'Avenir Next', 'Helvetica Neue', sans-serif; }
    p { margin: 0 0 8px; }
    .cap { margin-top: 10px; padding-top: 6px; border-top: 1px solid #ddd8cc;
           font: 10px/1.5 ui-monospace, monospace; color: #8a857a; }
</style></head><body>
    <span class="kicker">Field manual · §4.2</span>
    <h1>Reading at any magnification</h1>
    <p>This page is a real document inside an <b>iframe</b>. Zoom the world and watch
       the column: the frame around it grows, but this letterform stays at its screen
       size, and the text re-wraps to the wider measure instead of magnifying.</p>
    <p>That is semantic zoom for media — magnification buys the document more room to
       lay itself out, not bigger pixels. Switch the toggle off to see the difference:
       the same paragraph then scales like a photograph of a page.</p>
    <p>Sub-pixel hinting, line breaks and justification are all recomputed by the
       browser each frame, because the wrapper's CSS size really changes.</p>
    <div class="cap">fig. 12 — the container zooms; the letterform does not.</div>
</body></html>\`;

export function SemanticMediaFocus({ page }) {
    const stageRef = useRef(null);
    const worldRef = useRef(null);
    const modeRef = useRef({ on: true });
    const applyRef = useRef(null);
    const scaleRef = useRef(1);
    const [semantic, setSemantic] = useState(true);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'smf-world');
        stage.appendChild(world);

        const containers = [];

        const mkBox = (x, y, w, h, headHtml) => {
            const box = el('div', 'smf-box',
                \`left:\${x}px;top:\${y}px;width:\${w}px;height:\${h}px;\`);
            const inner = el('div', 'smf-inner', \`width:\${w}px;height:\${h}px;\`);
            const head = el('div', 'smf-head');
            head.innerHTML = headHtml;
            const body = el('div', 'smf-body');
            inner.append(head, body);
            box.appendChild(inner);
            world.appendChild(box);
            const c = { box, inner, body, w, h, lastS: -1, lastMode: null };
            containers.push(c);
            return c;
        };

        /* ---- (a) reader: iframe srcdoc --------------------------------------- */

        const reader = mkBox(30, 30, 300, 220,
            'READER<span class="dim">iframe · srcdoc</span>');
        const frame = el('iframe', 'smf-frame');
        frame.setAttribute('title', 'reader document');
        frame.srcdoc = READER_DOC;
        reader.body.appendChild(frame);

        /* ---- (b) signal scope: animated canvas -------------------------------- */

        const scope = mkBox(370, 58, 272, 186,
            'SIGNAL SCOPE<span class="dim">canvas · 60 fps</span>');
        const scopeCanvas = el('canvas', 'smf-canvas');
        scope.body.appendChild(scopeCanvas);

        /* ---- (c) audio console: waveform + working controls -------------------- */

        const console3 = mkBox(110, 296, 330, 164,
            'AUDIO CONSOLE<span class="dim">drawn waveform</span>');
        const waveCanvas = el('canvas', 'smf-canvas');
        console3.body.appendChild(waveCanvas);

        const ctl = el('div', 'smf-ctl');
        const play = { playing: false, pos: 0, markers: [] };
        const btn = (label, onClick) => {
            const b = el('button', 'cm-btn');
            b.textContent = label;
            // A press on a control must not start a world pan underneath it.
            b.addEventListener('pointerdown', (e) => e.stopPropagation());
            b.addEventListener('click', onClick);
            ctl.appendChild(b);
            return b;
        };
        const playBtn = btn('play', () => {
            play.playing = !play.playing;
            playBtn.textContent = play.playing ? 'pause' : 'play';
        });
        btn('stop', () => {
            play.playing = false;
            play.pos = 0;
            playBtn.textContent = 'play';
        });
        btn('mark', () => play.markers.push(play.pos));
        btn('clear', () => { play.markers.length = 0; });
        const clock = el('span', 'clock mono');
        clock.textContent = '0.0 s';
        ctl.appendChild(clock);
        console3.inner.appendChild(ctl);

        // Deterministic pseudo-waveform, so the drawing is stable across frames.
        const wave = Array.from({ length: 96 }, (_, i) => {
            const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
            return 0.18 + 0.82 * (0.55 * r + 0.45 * Math.abs(Math.sin(i * 0.24)));
        });

        /* ---- semantic counter-scaling ----------------------------------------- */

        // The whole trick, in one place: wrapper scale 1/s, wrapper size base·s.
        // s is the container's EFFECTIVE scale — camera × its own — so zooming a
        // single container with the wheel reflows its content just like zooming
        // the whole world does.
        const apply = (worldScale) => {
            const on = modeRef.current.on;
            for (const c of containers) {
                const affine = c.transformer && c.transformer.elementAffine;
                const own = affine ? Math.hypot(affine[0], affine[1]) : 1;
                const s = worldScale * own;
                if (on === c.lastMode && Math.abs(s - c.lastS) < s * 0.002) continue;
                if (on) {
                    c.inner.style.width = \`\${c.w * s}px\`;
                    c.inner.style.height = \`\${c.h * s}px\`;
                    c.inner.style.transform = \`scale(\${1 / s})\`;
                } else {
                    c.inner.style.width = \`\${c.w}px\`;
                    c.inner.style.height = \`\${c.h}px\`;
                    c.inner.style.transform = '';
                }
                c.lastS = s;
                c.lastMode = on;
            }
        };
        applyRef.current = apply;

        /* ---- drawing loop ------------------------------------------------------ */

        // Canvas colours come from the theme tokens, which are light-dark() pairs
        // canvas cannot parse — a probe element resolves them to concrete rgb().
        // Re-read occasionally so a colour-mode switch does not leave stale ink.
        let colors = null;
        let frameCount = 0;
        const readColors = () => {
            const get = (name, fallback) => {
                const probe = el('i', '', \`color:var(\${name}, \${fallback});display:none;\`);
                stage.appendChild(probe);
                const resolved = getComputedStyle(probe).color;
                probe.remove();
                return resolved || fallback;
            };
            colors = {
                violet: get('--cm-violet', '#8a5bc4'),
                faint: get('--cm-rule', '#d8d4c8'),
                dim: get('--color-text-tertiary', '#8a857a'),
                ink: get('--color-text', '#26241f')
            };
        };
        readColors();

        // Bitmap sizes are derived from our own numbers (base, s, mode) — never from
        // layout reads — so the loop stays off the layout path entirely.
        const fit = (canvas, cssW, cssH) => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.min(2400, Math.max(2, Math.round(cssW * dpr)));
            const h = Math.min(1600, Math.max(2, Math.round(cssH * dpr)));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            return canvas.getContext('2d');
        };

        const drawScope = (t) => {
            const s = modeRef.current.on ? scaleRef.current : 1;
            const ctx = fit(scopeCanvas, scope.w * s, (scope.h - 26) * s);
            const w = scopeCanvas.width, h = scopeCanvas.height;
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = colors.faint;
            ctx.lineWidth = 1;
            for (let i = 1; i < 5; i++) {
                const y = (h / 5) * i;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }
            ctx.strokeStyle = colors.violet;
            ctx.lineWidth = Math.max(1, w / 500);
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) {
                const u = x / w * 10;
                const y = h * (0.5 +
                    0.24 * Math.sin(u * 2.2 + t * 2.1) +
                    0.11 * Math.sin(u * 5.3 - t * 3.3) +
                    0.05 * Math.sin(u * 13 + t * 7));
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        };

        const drawConsole = (dt) => {
            if (play.playing) play.pos = (play.pos + dt / 12) % 1;
            const s = modeRef.current.on ? scaleRef.current : 1;
            const ctx = fit(waveCanvas, console3.w * s, (console3.h - 26 - 34) * s);
            const w = waveCanvas.width, h = waveCanvas.height;
            ctx.clearRect(0, 0, w, h);
            const barW = w / wave.length;
            for (let i = 0; i < wave.length; i++) {
                const v = wave[i] * h * 0.86;
                ctx.fillStyle = (i / wave.length) <= play.pos ? colors.violet : colors.dim;
                ctx.globalAlpha = (i / wave.length) <= play.pos ? 1 : 0.45;
                ctx.fillRect(i * barW + barW * 0.2, (h - v) / 2, barW * 0.6, v);
            }
            ctx.globalAlpha = 1;
            for (const m of play.markers) {
                ctx.fillStyle = colors.ink;
                ctx.fillRect(m * w - 1, 0, 2, h);
            }
            ctx.fillStyle = colors.violet;
            ctx.fillRect(play.pos * w - 1, 0, 2, h);
            const label = \`\${(play.pos * 12).toFixed(1)} s\`;
            if (clock.textContent !== label) clock.textContent = label;
        };

        let raf = 0;
        let last = performance.now();
        const tick = (now) => {
            raf = requestAnimationFrame(tick);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (++frameCount % 40 === 0) readColors();
            drawScope(now / 1000);
            drawConsole(dt);
        };
        raf = requestAnimationFrame(tick);

        /* ---- the camera --------------------------------------------------------- */

        let disposed = false;
        boot(async () => {
            const camera = await interact(world, {
                callback: (m) => {
                    // hypot(a, b) is the camera's global scale, rotation included;
                    // the counter-scale is applied before the CSS write so content
                    // and camera land in the same frame.
                    scaleRef.current = Math.hypot(m.a, m.b);
                    apply(scaleRef.current);
                    return true;
                }
            });
            if (disposed) {
                camera.destroy();
                return;
            }
            worldRef.current = camera;
            // Centre the arrangement (content bbox roughly 30..642 × 30..460).
            camera._translateTransform.set(
                stage.clientWidth / 2 - 336, stage.clientHeight / 2 - 245
            );
            camera.reapplyTransforms();

            // Each container is itself interactive — drag it aside, wheel-zoom it,
            // alt+wheel rotate it, all independent of the world. Its callback
            // re-runs the counter-scale so zooming ONE container reflows its
            // content the same way zooming the world does.
            for (const c of containers) {
                c.transformer = await interact(c.box, {
                    callback: () => {
                        if (applyRef.current) applyRef.current(scaleRef.current);
                        return true;
                    }
                });
                if (disposed) return;
            }
        }, () => disposed);

        const viewport = () => ({ width: stage.clientWidth, height: stage.clientHeight });
        const WORLD_BOUNDS = { x: 10, y: 10, width: 650, height: 470 };

        const onDblClick = (event) => {
            const camera = worldRef.current;
            if (!camera) return;
            const box = event.target.closest && event.target.closest('.smf-box');
            const hit = box && containers.find((c) => c.box === box);
            if (hit && hit.transformer) {
                frameTarget(camera, hit.transformer, { viewport: viewport() });
            } else {
                // Background: ease back out to the whole arrangement, upright.
                frameTarget(camera, camera, { viewport: viewport(), bounds: WORLD_BOUNDS });
            }
        };
        stage.addEventListener('dblclick', onDblClick);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            stage.removeEventListener('dblclick', onDblClick);
            containers.forEach((c) => c.transformer && c.transformer.destroy());
            if (worldRef.current) worldRef.current.destroy();
            worldRef.current = null;
            applyRef.current = null;
            world.remove();
        };
    }, []);

    useTicker(() => {
        const s = scaleRef.current;
        const on = modeRef.current.on;
        setLive(ifChanged({
            zoom: \`\${s.toFixed(3)}×\`,
            counter: on ? \`scale(1/\${s.toFixed(3)})\` : 'off',
            reader: \`\${Math.round(300 * s)} × \${Math.round(220 * s)} px\`,
            scope: \`\${Math.round(272 * s)} × \${Math.round(186 * s)} px\`,
            console: \`\${Math.round(330 * s)} × \${Math.round(164 * s)} px\`
        }));
    });

    const toggle = () => {
        const next = !modeRef.current.on;
        modeRef.current.on = next;
        setSemantic(next);
        if (applyRef.current) applyRef.current(scaleRef.current);
    };

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'SemanticMediaFocus.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Camera</h4>
                        <p className="cm-note">
                            Drag to pan, wheel zooms at the cursor, alt+wheel rotates —
                            and every container is independently draggable, zoomable and
                            rotatable too. Double-click a container to frame it upright;
                            double-click the background to frame back out. Zooming one
                            container reflows just that container&apos;s content.
                        </p>
                        <Readout rows={[
                            ['world zoom', live.zoom ?? '—', true],
                            ['inner counter-scale', live.counter ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Semantic zoom</h4>
                        <p className="cm-note">
                            On: wrapper gets scale(1/s) and base·s CSS pixels, so content
                            reflows to the container's screen footprint. Off: content simply
                            scales — text and controls magnify like a bitmap.
                        </p>
                        <div className="cm-controls" style={{ marginTop: 8 }}>
                            <button className="cm-btn" data-active={semantic} onClick={toggle}>
                                {semantic ? 'semantic zoom: on' : 'semantic zoom: off'}
                            </button>
                        </div>
                    </section>
                    <section>
                        <h4>Container footprints</h4>
                        <Readout rows={[
                            ['reader', live.reader ?? '—'],
                            ['scope', live.scope ?? '—'],
                            ['console', live.console ?? '—']
                        ]} />
                        <p className="cm-note" style={{ marginTop: 8 }}>
                            Footprint = base size × world scale, in screen px. With semantic
                            zoom on, each inner wrapper is given exactly this many CSS pixels.
                        </p>
                    </section>
                </>
            }
            docs={
                <Band label="13 / Semantic Media Focus" title="Containers zoom; content reflows" accent={page.accent}>
                    <p>
                        The geometry is one cancellation. A container of base size{' '}
                        <code>w × h</code> under a camera at scale <code>s</code> occupies{' '}
                        <code>w·s × h·s</code> screen pixels. Give its inner wrapper{' '}
                        <code>transform: scale(1/s)</code> and a CSS size of{' '}
                        <code>w·s × h·s</code>, and the wrapper's rendered footprint is that
                        size divided by s and multiplied by s again — identical to the
                        container's. What changed is the layout input: the content now has s
                        times the CSS pixels to arrange itself in, at an effective screen
                        density of exactly one CSS pixel per device-independent pixel. The
                        scale is read from the camera's matrix in its interact callback —{' '}
                        <code>hypot(a, b)</code> — and applied before the frame's CSS write,
                        so the container and its counter-scaled content always land together.
                    </p>
                    <p>
                        The three containers cover three kinds of media. The reader is a real
                        subdocument (<code>iframe srcdoc</code>): grown wrappers resize the
                        iframe, and the browser re-runs line breaking inside it, so zooming in
                        literally buys a wider measure rather than fatter glyphs. The scope
                        re-targets its canvas bitmap to the wrapper's pixel size every frame,
                        so the trace stays hairline-sharp at any magnification. The console
                        keeps working controls at constant physical size — a button is as
                        pressable at world zoom 4 as at 1 — which is the property that makes
                        deep-zoom interfaces usable at all.
                    </p>
                    <p>
                        The toggle exists because the failure mode is invisible until you see
                        both. With semantic zoom off, nothing breaks — the content is simply
                        multiplied by the camera like any scene object, and at 4× the text is
                        a blur of huge letters showing the same three words per line. Semantic
                        zooming is the difference between magnifying pixels and granting space.
                    </p>
                </Band>
            }
        />
    );
}
`,Oi=`<!doctype html><html><head><style>
    body { margin: 0; padding: 16px 18px; background: #faf8f3; color: #26241f;
           font: 13px/1.55 Georgia, 'Times New Roman', serif; }
    .kicker { font: 10px/1 ui-monospace, monospace; letter-spacing: .14em;
              text-transform: uppercase; color: #8a5bc4; }
    h1 { margin: 4px 0 8px; font: 600 17px/1.25 'Avenir Next', 'Helvetica Neue', sans-serif; }
    p { margin: 0 0 8px; }
    .cap { margin-top: 10px; padding-top: 6px; border-top: 1px solid #ddd8cc;
           font: 10px/1.5 ui-monospace, monospace; color: #8a857a; }
</style></head><body>
    <span class="kicker">Field manual · §4.2</span>
    <h1>Reading at any magnification</h1>
    <p>This page is a real document inside an <b>iframe</b>. Zoom the world and watch
       the column: the frame around it grows, but this letterform stays at its screen
       size, and the text re-wraps to the wider measure instead of magnifying.</p>
    <p>That is semantic zoom for media — magnification buys the document more room to
       lay itself out, not bigger pixels. Switch the toggle off to see the difference:
       the same paragraph then scales like a photograph of a page.</p>
    <p>Sub-pixel hinting, line breaks and justification are all recomputed by the
       browser each frame, because the wrapper's CSS size really changes.</p>
    <div class="cap">fig. 12 — the container zooms; the letterform does not.</div>
</body></html>`;function ki({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),r=(0,_.useRef)({on:!0}),i=(0,_.useRef)(null),a=(0,_.useRef)(1),[o,s]=(0,_.useState)(!0),[c,l]=(0,_.useState)({});return(0,_.useEffect)(()=>{let e=t.current,o=B(`div`,`smf-world`);e.appendChild(o);let s=[],c=(e,t,n,r,i)=>{let a=B(`div`,`smf-box`,`left:${e}px;top:${t}px;width:${n}px;height:${r}px;`),c=B(`div`,`smf-inner`,`width:${n}px;height:${r}px;`),l=B(`div`,`smf-head`);l.innerHTML=i;let u=B(`div`,`smf-body`);c.append(l,u),a.appendChild(c),o.appendChild(a);let d={box:a,inner:c,body:u,w:n,h:r,lastS:-1,lastMode:null};return s.push(d),d},l=c(30,30,300,220,`READER<span class="dim">iframe · srcdoc</span>`),u=B(`iframe`,`smf-frame`);u.setAttribute(`title`,`reader document`),u.srcdoc=Oi,l.body.appendChild(u);let d=c(370,58,272,186,`SIGNAL SCOPE<span class="dim">canvas · 60 fps</span>`),f=B(`canvas`,`smf-canvas`);d.body.appendChild(f);let p=c(110,296,330,164,`AUDIO CONSOLE<span class="dim">drawn waveform</span>`),m=B(`canvas`,`smf-canvas`);p.body.appendChild(m);let h=B(`div`,`smf-ctl`),g={playing:!1,pos:0,markers:[]},_=(e,t)=>{let n=B(`button`,`cm-btn`);return n.textContent=e,n.addEventListener(`pointerdown`,e=>e.stopPropagation()),n.addEventListener(`click`,t),h.appendChild(n),n},v=_(`play`,()=>{g.playing=!g.playing,v.textContent=g.playing?`pause`:`play`});_(`stop`,()=>{g.playing=!1,g.pos=0,v.textContent=`play`}),_(`mark`,()=>g.markers.push(g.pos)),_(`clear`,()=>{g.markers.length=0});let y=B(`span`,`clock mono`);y.textContent=`0.0 s`,h.appendChild(y),p.inner.appendChild(h);let b=Array.from({length:96},(e,t)=>.18+.82*(.55*(Math.abs(Math.sin(t*12.9898)*43758.5453)%1)+.45*Math.abs(Math.sin(t*.24)))),x=e=>{let t=r.current.on;for(let n of s){let r=n.transformer&&n.transformer.elementAffine,i=e*(r?Math.hypot(r[0],r[1]):1);t===n.lastMode&&Math.abs(i-n.lastS)<i*.002||(t?(n.inner.style.width=`${n.w*i}px`,n.inner.style.height=`${n.h*i}px`,n.inner.style.transform=`scale(${1/i})`):(n.inner.style.width=`${n.w}px`,n.inner.style.height=`${n.h}px`,n.inner.style.transform=``),n.lastS=i,n.lastMode=t)}};i.current=x;let S=null,C=0,w=()=>{let t=(t,n)=>{let r=B(`i`,``,`color:var(${t}, ${n});display:none;`);e.appendChild(r);let i=getComputedStyle(r).color;return r.remove(),i||n};S={violet:t(`--cm-violet`,`#8a5bc4`),faint:t(`--cm-rule`,`#d8d4c8`),dim:t(`--color-text-tertiary`,`#8a857a`),ink:t(`--color-text`,`#26241f`)}};w();let T=(e,t,n)=>{let r=Math.min(window.devicePixelRatio||1,2),i=Math.min(2400,Math.max(2,Math.round(t*r))),a=Math.min(1600,Math.max(2,Math.round(n*r)));return(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e.getContext(`2d`)},ee=e=>{let t=r.current.on?a.current:1,n=T(f,d.w*t,(d.h-26)*t),i=f.width,o=f.height;n.clearRect(0,0,i,o),n.strokeStyle=S.faint,n.lineWidth=1;for(let e=1;e<5;e++){let t=o/5*e;n.beginPath(),n.moveTo(0,t),n.lineTo(i,t),n.stroke()}n.strokeStyle=S.violet,n.lineWidth=Math.max(1,i/500),n.beginPath();for(let t=0;t<=i;t+=2){let r=t/i*10,a=o*(.5+.24*Math.sin(r*2.2+e*2.1)+.11*Math.sin(r*5.3-e*3.3)+.05*Math.sin(r*13+e*7));t===0?n.moveTo(t,a):n.lineTo(t,a)}n.stroke()},E=e=>{g.playing&&(g.pos=(g.pos+e/12)%1);let t=r.current.on?a.current:1,n=T(m,p.w*t,(p.h-26-34)*t),i=m.width,o=m.height;n.clearRect(0,0,i,o);let s=i/b.length;for(let e=0;e<b.length;e++){let t=b[e]*o*.86;n.fillStyle=e/b.length<=g.pos?S.violet:S.dim,n.globalAlpha=e/b.length<=g.pos?1:.45,n.fillRect(e*s+s*.2,(o-t)/2,s*.6,t)}n.globalAlpha=1;for(let e of g.markers)n.fillStyle=S.ink,n.fillRect(e*i-1,0,2,o);n.fillStyle=S.violet,n.fillRect(g.pos*i-1,0,2,o);let c=`${(g.pos*12).toFixed(1)} s`;y.textContent!==c&&(y.textContent=c)},D=0,O=performance.now(),k=e=>{D=requestAnimationFrame(k);let t=Math.min(.05,(e-O)/1e3);O=e,++C%40==0&&w(),ee(e/1e3),E(t)};D=requestAnimationFrame(k);let te=!1;bn(async()=>{let t=await z(o,{callback:e=>(a.current=Math.hypot(e.a,e.b),x(a.current),!0)});if(te){t.destroy();return}n.current=t,t._translateTransform.set(e.clientWidth/2-336,e.clientHeight/2-245),t.reapplyTransforms();for(let e of s)if(e.transformer=await z(e.box,{callback:()=>(i.current&&i.current(a.current),!0)}),te)return},()=>te);let A=()=>({width:e.clientWidth,height:e.clientHeight}),j={x:10,y:10,width:650,height:470},M=e=>{let t=n.current;if(!t)return;let r=e.target.closest&&e.target.closest(`.smf-box`),i=r&&s.find(e=>e.box===r);i&&i.transformer?Er(t,i.transformer,{viewport:A()}):Er(t,t,{viewport:A(),bounds:j})};return e.addEventListener(`dblclick`,M),()=>{te=!0,cancelAnimationFrame(D),e.removeEventListener(`dblclick`,M),s.forEach(e=>e.transformer&&e.transformer.destroy()),n.current&&n.current.destroy(),n.current=null,i.current=null,o.remove()}},[]),on(()=>{let e=a.current,t=r.current.on;l(an({zoom:`${e.toFixed(3)}×`,counter:t?`scale(1/${e.toFixed(3)})`:`off`,reader:`${Math.round(300*e)} × ${Math.round(220*e)} px`,scope:`${Math.round(272*e)} × ${Math.round(186*e)} px`,console:`${Math.round(330*e)} × ${Math.round(164*e)} px`}))}),(0,I.jsx)(rn,{page:e,stageRef:t,source:{"SemanticMediaFocus.jsx":Di},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Camera`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Drag to pan, wheel zooms at the cursor, alt+wheel rotates — and every container is independently draggable, zoomable and rotatable too. Double-click a container to frame it upright; double-click the background to frame back out. Zooming one container reflows just that container's content.`}),(0,I.jsx)(R,{rows:[[`world zoom`,c.zoom??`—`,!0],[`inner counter-scale`,c.counter??`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Semantic zoom`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`On: wrapper gets scale(1/s) and base·s CSS pixels, so content reflows to the container's screen footprint. Off: content simply scales — text and controls magnify like a bitmap.`}),(0,I.jsx)(`div`,{className:`cm-controls`,style:{marginTop:8},children:(0,I.jsx)(`button`,{className:`cm-btn`,"data-active":o,onClick:()=>{let e=!r.current.on;r.current.on=e,s(e),i.current&&i.current(a.current)},children:o?`semantic zoom: on`:`semantic zoom: off`})})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Container footprints`}),(0,I.jsx)(R,{rows:[[`reader`,c.reader??`—`],[`scope`,c.scope??`—`],[`console`,c.console??`—`]]}),(0,I.jsx)(`p`,{className:`cm-note`,style:{marginTop:8},children:`Footprint = base size × world scale, in screen px. With semantic zoom on, each inner wrapper is given exactly this many CSS pixels.`})]})]}),docs:(0,I.jsxs)(en,{label:`13 / Semantic Media Focus`,title:`Containers zoom; content reflows`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`The geometry is one cancellation. A container of base size`,` `,(0,I.jsx)(`code`,{children:`w × h`}),` under a camera at scale `,(0,I.jsx)(`code`,{children:`s`}),` occupies`,` `,(0,I.jsx)(`code`,{children:`w·s × h·s`}),` screen pixels. Give its inner wrapper`,` `,(0,I.jsx)(`code`,{children:`transform: scale(1/s)`}),` and a CSS size of`,` `,(0,I.jsx)(`code`,{children:`w·s × h·s`}),`, and the wrapper's rendered footprint is that size divided by s and multiplied by s again — identical to the container's. What changed is the layout input: the content now has s times the CSS pixels to arrange itself in, at an effective screen density of exactly one CSS pixel per device-independent pixel. The scale is read from the camera's matrix in its interact callback —`,` `,(0,I.jsx)(`code`,{children:`hypot(a, b)`}),` — and applied before the frame's CSS write, so the container and its counter-scaled content always land together.`]}),(0,I.jsxs)(`p`,{children:[`The three containers cover three kinds of media. The reader is a real subdocument (`,(0,I.jsx)(`code`,{children:`iframe srcdoc`}),`): grown wrappers resize the iframe, and the browser re-runs line breaking inside it, so zooming in literally buys a wider measure rather than fatter glyphs. The scope re-targets its canvas bitmap to the wrapper's pixel size every frame, so the trace stays hairline-sharp at any magnification. The console keeps working controls at constant physical size — a button is as pressable at world zoom 4 as at 1 — which is the property that makes deep-zoom interfaces usable at all.`]}),(0,I.jsx)(`p`,{children:`The toggle exists because the failure mode is invisible until you see both. With semantic zoom off, nothing breaks — the content is simply multiplied by the camera like any scene object, and at 4× the text is a blur of huge letters showing the same three words per line. Semantic zooming is the difference between magnifying pixels and granting space.`})]})})}var Ai=`import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, centreWorld, el, spiral } from '../demos/scene.js';
import { frameTarget } from '../demos/camera.js';
import './cluster-d.css';

import ownSource from './SemanticSignalGarden.jsx?raw';

/**
 * 14 · Semantic Signal Garden.
 *
 * Forty live signals under one camera. Each object renders one of three
 * representations chosen purely by its rendered screen footprint — base width times
 * its own scale times the camera's scale, all read from matrices, never from layout.
 * Small: a marker. Mid: a summary card. Large: a full instrument with an animated
 * sparkline. Hysteresis of ±12% keeps the tiers from flickering at the boundaries,
 * and because every object is itself interactive, wheel-zooming a single flower
 * changes ITS tier without touching the rest of the garden.
 */

const COUNT = 40;
const TIER_SUMMARY = 46;   // footprint px below which an object is a marker
const TIER_FULL = 170;     // footprint px above which it becomes an instrument
const HYST = 1.12;         // ±12% band around each boundary

const CHANNELS = [
    ['flux', 'mWb'], ['coolant', '°C'], ['torque', 'N·m'], ['photon', 'klx'],
    ['hall', 'mT'], ['plasma', 'keV'], ['vibration', 'mm/s'], ['charge', 'µC']
];

export function SemanticSignalGarden({ page }) {
    const stageRef = useRef(null);
    const cameraRef = useRef(null);
    const countsRef = useRef({ zoom: 1, t0: 0, t1: 0, t2: COUNT });
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'ssg-world');
        stage.appendChild(world);

        // Theme tokens are light-dark() pairs, which canvas cannot parse. A probe
        // element resolves them to concrete rgb() through the cascade.
        const color = (name, fallback) => {
            const probe = el('i', '', \`color:var(\${name}, \${fallback});display:none;\`);
            stage.appendChild(probe);
            const resolved = getComputedStyle(probe).color;
            probe.remove();
            return resolved || fallback;
        };

        const objects = [];

        for (let i = 0; i < COUNT; i++) {
            const w = 96 + ((i * 29) % 56);
            const h = Math.round(w * 0.68);
            const [channel, unit] = CHANNELS[i % CHANNELS.length];
            const name = \`\${channel.toUpperCase()}-\${String(i + 1).padStart(2, '0')}\`;

            const node = el('div', 'ssg-obj', \`width:\${w}px;height:\${h}px;\`);
            node.dataset.tier = '1';
            node.innerHTML =
                '<div class="ssg-marker"><i class="tick"></i><i class="dot"></i></div>' +
                \`<div class="ssg-card"><b>\${name}</b><span class="val mono">—</span>\` +
                '<svg class="trend" viewBox="0 0 64 18" preserveAspectRatio="none">' +
                '<polyline points="" /></svg></div>' +
                \`<div class="ssg-full"><header>\${name} · \${unit}</header><canvas></canvas>\` +
                '<div class="stats"><span class="mn"></span><span class="mx"></span>' +
                '<span class="lv"></span></div></div>';
            world.appendChild(node);

            const canvas = node.querySelector('canvas');
            // Fixed bitmap at 1.5× base: representations live in object space and
            // scale with it; only the REPRESENTATION is semantic here, not the ink.
            canvas.width = Math.round(w * 1.5);
            canvas.height = Math.round((h - 40) * 1.5);

            objects.push({
                node, w, h, name, unit,
                tier: 1,
                transformer: null,
                ctx: canvas.getContext('2d'),
                val: node.querySelector('.val'),
                poly: node.querySelector('polyline'),
                mn: node.querySelector('.mn'),
                mx: node.querySelector('.mx'),
                lv: node.querySelector('.lv'),
                // Signal model: two sines and a base line, phase-shifted per object.
                base: 18 + (i % 9) * 4.7,
                a1: 2.2 + (i % 5) * 0.9,
                f1: 0.6 + (i % 7) * 0.21,
                a2: 0.9 + (i % 3) * 0.5,
                f2: 2.1 + (i % 4) * 0.6,
                phase: i * 1.7,
                buf: new Float32Array(120),
                head: 0,
                filled: false
            });
        }

        /* ---- data + rendering loop --------------------------------------------- */

        // Mutable so a colour-mode switch can re-ink the canvases mid-session.
        const ink = {
            violet: color('--cm-violet', '#8a5bc4'),
            faint: color('--cm-rule', '#d8d4c8')
        };

        const advance = (o, t) => {
            const v = o.base +
                o.a1 * Math.sin(t * o.f1 + o.phase) +
                o.a2 * Math.sin(t * o.f2 + o.phase * 2.3) +
                0.35 * Math.sin(t * 9.1 + o.phase * 5);
            o.buf[o.head] = v;
            o.head = (o.head + 1) % o.buf.length;
            if (o.head === 0) o.filled = true;
            o.value = v;
        };

        const stats = (o) => {
            const n = o.filled ? o.buf.length : o.head;
            let min = Infinity, max = -Infinity;
            for (let i = 0; i < n; i++) {
                const v = o.buf[i];
                if (v < min) min = v;
                if (v > max) max = v;
            }
            return { min, max, n };
        };

        const sample = (o, i, n) => o.buf[(o.head - n + i + o.buf.length * 2) % o.buf.length];

        const drawSparkline = (o) => {
            const { ctx } = o;
            const w = ctx.canvas.width, h = ctx.canvas.height;
            const { min, max, n } = stats(o);
            if (n < 2) return;
            const span = (max - min) || 1;
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = ink.faint;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();
            ctx.strokeStyle = ink.violet;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let i = 0; i < n; i++) {
                const x = (i / (n - 1)) * w;
                const y = h - 4 - ((sample(o, i, n) - min) / span) * (h - 8);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        };

        const drawTrend = (o) => {
            const { min, max, n } = stats(o);
            if (n < 2) return;
            const span = (max - min) || 1;
            const pts = [];
            const steps = 24;
            for (let i = 0; i < steps; i++) {
                const v = sample(o, Math.floor((i / (steps - 1)) * (n - 1)), n);
                pts.push(\`\${(i / (steps - 1)) * 64},\${16 - ((v - min) / span) * 14}\`);
            }
            o.poly.setAttribute('points', pts.join(' '));
        };

        /**
         * Tier selection with hysteresis: crossing a boundary requires overshooting
         * it by 12%, so an object sitting exactly at 46px cannot oscillate between
         * marker and card with every sub-pixel zoom wobble.
         */
        const tierFor = (o, fp) => {
            const t = o.tier;
            if (t === 0) {
                if (fp > TIER_FULL * HYST) return 2;
                if (fp > TIER_SUMMARY * HYST) return 1;
                return 0;
            }
            if (t === 1) {
                if (fp > TIER_FULL * HYST) return 2;
                if (fp < TIER_SUMMARY / HYST) return 0;
                return 1;
            }
            if (fp < TIER_SUMMARY / HYST) return 0;
            if (fp < TIER_FULL / HYST) return 1;
            return 2;
        };

        let raf = 0;
        let frame = 0;
        const tick = (now) => {
            raf = requestAnimationFrame(tick);
            frame++;
            const t = now / 1000;

            if (frame % 90 === 0) {
                ink.violet = color('--cm-violet', '#8a5bc4');
                ink.faint = color('--cm-rule', '#d8d4c8');
            }

            const cam = cameraRef.current;
            const camAffine = cam && cam.elementAffine;
            const camScale = camAffine ? Math.hypot(camAffine[0], camAffine[1]) : 1;

            let t0 = 0, t1 = 0, t2 = 0;

            for (const o of objects) {
                advance(o, t);
                const tr = o.transformer;
                if (!tr || !tr.elementAffine) { t1++; continue; }

                // Footprint from matrices alone: own composed scale × camera scale.
                // No getBoundingClientRect in this loop — that is the culling rule.
                const own = Math.hypot(tr.elementAffine[0], tr.elementAffine[1]);
                const footprint = o.w * own * camScale;
                const tier = tierFor(o, footprint);
                if (tier !== o.tier) {
                    o.tier = tier;
                    o.node.dataset.tier = String(tier);
                }
                if (tier === 0) t0++;
                else if (tier === 1) t1++;
                else t2++;

                if (tier === 2) {
                    drawSparkline(o);
                    if (frame % 12 === 0 || !o.statsReady) {
                        o.statsReady = true;
                        const { min, max } = stats(o);
                        o.mn.textContent = \`min \${min.toFixed(1)}\`;
                        o.mx.textContent = \`max \${max.toFixed(1)}\`;
                        o.lv.textContent = \`\${o.value.toFixed(2)} \${o.unit}\`;
                    }
                } else if (tier === 1) {
                    if (frame % 10 === 0 || !o.cardReady) {
                        o.cardReady = true;
                        o.val.textContent = \`\${o.value.toFixed(2)} \${o.unit}\`;
                        drawTrend(o);
                    }
                }
            }

            countsRef.current = { zoom: camScale, t0, t1, t2 };
        };
        raf = requestAnimationFrame(tick);

        /* ---- bind everything ------------------------------------------------------ */

        let disposed = false;
        boot(async () => {
            const camera = await interact(world);
            // Objects rotate too — footprint stays a pure scale question because it
            // reads hypot(a, b), which rotation leaves untouched.
            const transformers = await Promise.all(
                objects.map((o) => interact(o.node))
            );
            if (disposed) {
                transformers.forEach((tr) => tr.destroy());
                camera.destroy();
                return;
            }
            cameraRef.current = camera;
            centreWorld(camera, stage);
            camera._scaleTransform.set(0.55, 0.55);
            camera.reapplyTransforms();

            transformers.forEach((tr, i) => {
                const o = objects[i];
                o.transformer = tr;
                const p = spiral(i, 175);
                tr._translateTransform.set(p.x - o.w / 2, p.y - o.h / 2);
                // A few objects carry their own scale, so tiers are mixed at any
                // camera zoom — an object's own scale counts toward its footprint.
                if (i % 6 === 0) tr._scaleTransform.set(1.55, 1.55);
                else if (i % 7 === 3) tr._scaleTransform.set(0.62, 0.62);
                tr.reapplyTransforms();
            });
        }, () => disposed);

        // Double-click a signal: the camera counter-rotates and zooms until it
        // fills the stage upright — the promoted-instrument view without hunting.
        // Double-click the garden floor to ease back out to everything.
        const gardenBounds = () => {
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            for (const o of objects) {
                const t = o.transformer;
                if (!t || !t._translateTransform) continue;
                const x = t._translateTransform.x;
                const y = t._translateTransform.y;
                minX = Math.min(minX, x); minY = Math.min(minY, y);
                maxX = Math.max(maxX, x + o.w); maxY = Math.max(maxY, y + o.h);
            }
            const margin = 60;
            return {
                x: minX - margin, y: minY - margin,
                width: maxX - minX + 2 * margin, height: maxY - minY + 2 * margin
            };
        };
        const onDblClick = (event) => {
            const camera = cameraRef.current;
            if (!camera) return;
            const viewport = { width: stage.clientWidth, height: stage.clientHeight };
            const node = event.target.closest && event.target.closest('.ssg-obj');
            const hit = node && objects.find((o) => o.node === node);
            if (hit && hit.transformer) {
                frameTarget(camera, hit.transformer, { viewport });
            } else {
                frameTarget(camera, camera, { viewport, bounds: gardenBounds() });
            }
        };
        stage.addEventListener('dblclick', onDblClick);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            stage.removeEventListener('dblclick', onDblClick);
            objects.forEach((o) => {
                if (o.transformer && o.transformer.element) o.transformer.destroy();
            });
            if (cameraRef.current) cameraRef.current.destroy();
            cameraRef.current = null;
            world.remove();
        };
    }, []);

    useTicker(() => {
        const c = countsRef.current;
        setLive(ifChanged({
            zoom: \`\${c.zoom.toFixed(3)}×\`,
            t0: c.t0,
            t1: c.t1,
            t2: c.t2
        }));
    });

    /**
     * Zooms the camera about the stage centre. Valid with rotation too: for
     * M = T·R·S, scaling about c is t' = c + k(t−c) with S' = kS, R untouched.
     */
    const zoomBy = (k) => {
        const cam = cameraRef.current;
        const stage = stageRef.current;
        if (!cam || !stage) return;
        const cx = stage.clientWidth / 2, cy = stage.clientHeight / 2;
        const s = cam._scaleTransform.x * k;
        cam._scaleTransform.set(s, s);
        cam._translateTransform.set(
            cx + (cam._translateTransform.x - cx) * k,
            cy + (cam._translateTransform.y - cy) * k
        );
        cam.reapplyTransforms();
    };

    const reset = () => {
        const cam = cameraRef.current;
        const stage = stageRef.current;
        if (!cam || !stage) return;
        centreWorld(cam, stage);
        cam._rotateTransform.set(0);
        cam._scaleTransform.set(0.55, 0.55);
        cam.reapplyTransforms();
    };

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'SemanticSignalGarden.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Camera</h4>
                        <p className="cm-note">
                            Drag the garden to pan, wheel to zoom, alt+wheel to rotate.
                            Every signal is its own transformable too: drag one aside, wheel
                            over it to grow just that one past its next tier — or
                            double-click it and the camera frames it upright. Double-click
                            the floor to frame back out.
                        </p>
                        <div className="cm-controls" style={{ marginTop: 8 }}>
                            <button className="cm-btn" onClick={() => zoomBy(2)}>zoom ×2</button>
                            <button className="cm-btn" onClick={() => zoomBy(0.5)}>zoom ÷2</button>
                            <button className="cm-btn" onClick={reset}>reset</button>
                        </div>
                    </section>
                    <section>
                        <h4>Tier census</h4>
                        <Readout rows={[
                            ['camera zoom', live.zoom ?? '—', true],
                            ['markers', live.t0 ?? '—'],
                            ['summary cards', live.t1 ?? '—'],
                            ['full instruments', live.t2 ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Thresholds</h4>
                        <Readout rows={[
                            ['marker → card', \`\${TIER_SUMMARY} px\`],
                            ['card → instrument', \`\${TIER_FULL} px\`],
                            ['hysteresis', '±12 %']
                        ]} />
                        <p className="cm-note" style={{ marginTop: 8 }}>
                            Footprint = base width × own scale × camera scale, computed from
                            the matrices every frame. Crossing a boundary requires
                            overshooting it by 12%, so tiers never flicker at rest.
                        </p>
                    </section>
                </>
            }
            docs={
                <Band label="14 / Semantic Signal Garden" title="Representation as a function of screen real estate" accent={page.accent}>
                    <p>
                        Semantic zooming means an object's representation is chosen by how
                        many pixels it currently commands, not by what it is. Each signal
                        here owns three renderings — a marker (a dot and a tick), a summary
                        card (name, value, mini-trend), and a full instrument (animated
                        sparkline with statistics) — and picks one from its <b>footprint</b>:
                        base width × its own composed scale × the camera's scale, both scales
                        read straight from transformer matrices. Nothing in the loop touches
                        layout; forty objects cost the same arithmetic as four.
                    </p>
                    <p>
                        The footprint deliberately multiplies two independent scales. Zooming
                        the camera sweeps the whole garden through the tiers at once — zoom
                        out and the population collapses into markers, zoom in and cards
                        bloom into instruments. But wheel over a single object and only its
                        own scale grows, so one signal can be promoted to a full instrument
                        while its neighbours stay summarised. That is the practical shape of
                        focus-plus-context: detail where you spend magnification, economy
                        everywhere else.
                    </p>
                    <p>
                        The ±12% hysteresis band is not cosmetic. Tier boundaries are exact
                        numbers and zoom is continuous, so an object resting near 46 px would
                        otherwise alternate representations with every sub-pixel wobble of a
                        pinch — a flicker that reads as a bug. Requiring an overshoot to
                        change tier turns each boundary into two: you cross going up at about
                        52 px and back down at about 41 px, and the state between them is
                        simply sticky. Work follows representation, too: only instruments
                        repaint their canvas every frame; cards refresh a few times a second;
                        markers cost nothing at all.
                    </p>
                </Band>
            }
        />
    );
}
`,H=40,U=46,ji=170,Mi=1.12,Ni=[[`flux`,`mWb`],[`coolant`,`°C`],[`torque`,`N·m`],[`photon`,`klx`],[`hall`,`mT`],[`plasma`,`keV`],[`vibration`,`mm/s`],[`charge`,`µC`]];function Pi({page:e}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null),r=(0,_.useRef)({zoom:1,t0:0,t1:0,t2:H}),[i,a]=(0,_.useState)({});(0,_.useEffect)(()=>{let e=t.current,i=B(`div`,`ssg-world`);e.appendChild(i);let a=(t,n)=>{let r=B(`i`,``,`color:var(${t}, ${n});display:none;`);e.appendChild(r);let i=getComputedStyle(r).color;return r.remove(),i||n},o=[];for(let e=0;e<H;e++){let t=96+e*29%56,n=Math.round(t*.68),[r,a]=Ni[e%Ni.length],s=`${r.toUpperCase()}-${String(e+1).padStart(2,`0`)}`,c=B(`div`,`ssg-obj`,`width:${t}px;height:${n}px;`);c.dataset.tier=`1`,c.innerHTML=`<div class="ssg-marker"><i class="tick"></i><i class="dot"></i></div><div class="ssg-card"><b>${s}</b><span class="val mono">—</span><svg class="trend" viewBox="0 0 64 18" preserveAspectRatio="none"><polyline points="" /></svg></div><div class="ssg-full"><header>${s} · ${a}</header><canvas></canvas><div class="stats"><span class="mn"></span><span class="mx"></span><span class="lv"></span></div></div>`,i.appendChild(c);let l=c.querySelector(`canvas`);l.width=Math.round(t*1.5),l.height=Math.round((n-40)*1.5),o.push({node:c,w:t,h:n,name:s,unit:a,tier:1,transformer:null,ctx:l.getContext(`2d`),val:c.querySelector(`.val`),poly:c.querySelector(`polyline`),mn:c.querySelector(`.mn`),mx:c.querySelector(`.mx`),lv:c.querySelector(`.lv`),base:18+e%9*4.7,a1:2.2+e%5*.9,f1:.6+e%7*.21,a2:.9+e%3*.5,f2:2.1+e%4*.6,phase:e*1.7,buf:new Float32Array(120),head:0,filled:!1})}let s={violet:a(`--cm-violet`,`#8a5bc4`),faint:a(`--cm-rule`,`#d8d4c8`)},c=(e,t)=>{let n=e.base+e.a1*Math.sin(t*e.f1+e.phase)+e.a2*Math.sin(t*e.f2+e.phase*2.3)+.35*Math.sin(t*9.1+e.phase*5);e.buf[e.head]=n,e.head=(e.head+1)%e.buf.length,e.head===0&&(e.filled=!0),e.value=n},l=e=>{let t=e.filled?e.buf.length:e.head,n=1/0,r=-1/0;for(let i=0;i<t;i++){let t=e.buf[i];t<n&&(n=t),t>r&&(r=t)}return{min:n,max:r,n:t}},u=(e,t,n)=>e.buf[(e.head-n+t+e.buf.length*2)%e.buf.length],d=e=>{let{ctx:t}=e,n=t.canvas.width,r=t.canvas.height,{min:i,max:a,n:o}=l(e);if(o<2)return;let c=a-i||1;t.clearRect(0,0,n,r),t.strokeStyle=s.faint,t.lineWidth=1,t.beginPath(),t.moveTo(0,r/2),t.lineTo(n,r/2),t.stroke(),t.strokeStyle=s.violet,t.lineWidth=1.6,t.beginPath();for(let a=0;a<o;a++){let s=a/(o-1)*n,l=r-4-(u(e,a,o)-i)/c*(r-8);a===0?t.moveTo(s,l):t.lineTo(s,l)}t.stroke()},f=e=>{let{min:t,max:n,n:r}=l(e);if(r<2)return;let i=n-t||1,a=[];for(let n=0;n<24;n++){let o=u(e,Math.floor(n/23*(r-1)),r);a.push(`${n/23*64},${16-(o-t)/i*14}`)}e.poly.setAttribute(`points`,a.join(` `))},p=(e,t)=>{let n=e.tier;return n===0?t>ji*Mi?2:+(t>U*Mi):n===1?t>ji*Mi?2:t<U/Mi?0:1:t<U/Mi?0:t<ji/Mi?1:2},m=0,h=0,g=e=>{m=requestAnimationFrame(g),h++;let t=e/1e3;h%90==0&&(s.violet=a(`--cm-violet`,`#8a5bc4`),s.faint=a(`--cm-rule`,`#d8d4c8`));let i=n.current,u=i&&i.elementAffine,_=u?Math.hypot(u[0],u[1]):1,v=0,y=0,b=0;for(let e of o){c(e,t);let n=e.transformer;if(!n||!n.elementAffine){y++;continue}let r=Math.hypot(n.elementAffine[0],n.elementAffine[1]),i=e.w*r*_,a=p(e,i);if(a!==e.tier&&(e.tier=a,e.node.dataset.tier=String(a)),a===0?v++:a===1?y++:b++,a===2){if(d(e),h%12==0||!e.statsReady){e.statsReady=!0;let{min:t,max:n}=l(e);e.mn.textContent=`min ${t.toFixed(1)}`,e.mx.textContent=`max ${n.toFixed(1)}`,e.lv.textContent=`${e.value.toFixed(2)} ${e.unit}`}}else a===1&&(h%10==0||!e.cardReady)&&(e.cardReady=!0,e.val.textContent=`${e.value.toFixed(2)} ${e.unit}`,f(e))}r.current={zoom:_,t0:v,t1:y,t2:b}};m=requestAnimationFrame(g);let _=!1;bn(async()=>{let t=await z(i),r=await Promise.all(o.map(e=>z(e.node)));if(_){r.forEach(e=>e.destroy()),t.destroy();return}n.current=t,yn(t,e),t._scaleTransform.set(.55,.55),t.reapplyTransforms(),r.forEach((e,t)=>{let n=o[t];n.transformer=e;let r=vn(t,175);e._translateTransform.set(r.x-n.w/2,r.y-n.h/2),t%6==0?e._scaleTransform.set(1.55,1.55):t%7==3&&e._scaleTransform.set(.62,.62),e.reapplyTransforms()})},()=>_);let v=()=>{let e=1/0,t=1/0,n=-1/0,r=-1/0;for(let i of o){let a=i.transformer;if(!a||!a._translateTransform)continue;let o=a._translateTransform.x,s=a._translateTransform.y;e=Math.min(e,o),t=Math.min(t,s),n=Math.max(n,o+i.w),r=Math.max(r,s+i.h)}return{x:e-60,y:t-60,width:n-e+120,height:r-t+120}},y=t=>{let r=n.current;if(!r)return;let i={width:e.clientWidth,height:e.clientHeight},a=t.target.closest&&t.target.closest(`.ssg-obj`),s=a&&o.find(e=>e.node===a);s&&s.transformer?Er(r,s.transformer,{viewport:i}):Er(r,r,{viewport:i,bounds:v()})};return e.addEventListener(`dblclick`,y),()=>{_=!0,cancelAnimationFrame(m),e.removeEventListener(`dblclick`,y),o.forEach(e=>{e.transformer&&e.transformer.element&&e.transformer.destroy()}),n.current&&n.current.destroy(),n.current=null,i.remove()}},[]),on(()=>{let e=r.current;a(an({zoom:`${e.zoom.toFixed(3)}×`,t0:e.t0,t1:e.t1,t2:e.t2}))});let o=e=>{let r=n.current,i=t.current;if(!r||!i)return;let a=i.clientWidth/2,o=i.clientHeight/2,s=r._scaleTransform.x*e;r._scaleTransform.set(s,s),r._translateTransform.set(a+(r._translateTransform.x-a)*e,o+(r._translateTransform.y-o)*e),r.reapplyTransforms()};return(0,I.jsx)(rn,{page:e,stageRef:t,source:{"SemanticSignalGarden.jsx":Ai},rail:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Camera`}),(0,I.jsx)(`p`,{className:`cm-note`,children:`Drag the garden to pan, wheel to zoom, alt+wheel to rotate. Every signal is its own transformable too: drag one aside, wheel over it to grow just that one past its next tier — or double-click it and the camera frames it upright. Double-click the floor to frame back out.`}),(0,I.jsxs)(`div`,{className:`cm-controls`,style:{marginTop:8},children:[(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>o(2),children:`zoom ×2`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>o(.5),children:`zoom ÷2`}),(0,I.jsx)(`button`,{className:`cm-btn`,onClick:()=>{let e=n.current,r=t.current;!e||!r||(yn(e,r),e._rotateTransform.set(0),e._scaleTransform.set(.55,.55),e.reapplyTransforms())},children:`reset`})]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Tier census`}),(0,I.jsx)(R,{rows:[[`camera zoom`,i.zoom??`—`,!0],[`markers`,i.t0??`—`],[`summary cards`,i.t1??`—`],[`full instruments`,i.t2??`—`]]})]}),(0,I.jsxs)(`section`,{children:[(0,I.jsx)(`h4`,{children:`Thresholds`}),(0,I.jsx)(R,{rows:[[`marker → card`,`${U} px`],[`card → instrument`,`${ji} px`],[`hysteresis`,`±12 %`]]}),(0,I.jsx)(`p`,{className:`cm-note`,style:{marginTop:8},children:`Footprint = base width × own scale × camera scale, computed from the matrices every frame. Crossing a boundary requires overshooting it by 12%, so tiers never flicker at rest.`})]})]}),docs:(0,I.jsxs)(en,{label:`14 / Semantic Signal Garden`,title:`Representation as a function of screen real estate`,accent:e.accent,children:[(0,I.jsxs)(`p`,{children:[`Semantic zooming means an object's representation is chosen by how many pixels it currently commands, not by what it is. Each signal here owns three renderings — a marker (a dot and a tick), a summary card (name, value, mini-trend), and a full instrument (animated sparkline with statistics) — and picks one from its `,(0,I.jsx)(`b`,{children:`footprint`}),`: base width × its own composed scale × the camera's scale, both scales read straight from transformer matrices. Nothing in the loop touches layout; forty objects cost the same arithmetic as four.`]}),(0,I.jsx)(`p`,{children:`The footprint deliberately multiplies two independent scales. Zooming the camera sweeps the whole garden through the tiers at once — zoom out and the population collapses into markers, zoom in and cards bloom into instruments. But wheel over a single object and only its own scale grows, so one signal can be promoted to a full instrument while its neighbours stay summarised. That is the practical shape of focus-plus-context: detail where you spend magnification, economy everywhere else.`}),(0,I.jsx)(`p`,{children:`The ±12% hysteresis band is not cosmetic. Tier boundaries are exact numbers and zoom is continuous, so an object resting near 46 px would otherwise alternate representations with every sub-pixel wobble of a pinch — a flicker that reads as a bug. Requiring an overshoot to change tier turns each boundary into two: you cross going up at about 52 px and back down at about 41 px, and the state between them is simply sticky. Work follows representation, too: only instruments repaint their canvas every frame; cards refresh a few times a second; markers cost nothing at all.`})]})})}var Fi={Lab:Yn,Gestures:Zn,Controls:rr,CustomRenderer:cr,Constellation:_r,StickerWorkshop:Sr,DomFocusAtlas:Nr,CanvasFocusAtlas:Jr,ReactComponents:ai,ReactHooks:li,ReactScene:bi,ReactFocusAtlas:Ei,SemanticMediaFocus:ki,SemanticSignalGarden:Pi};function Ii(){let e=qt(),[t,n]=Jt(),r=gt(e),i=r&&Fi[r.file];return(0,I.jsx)(Te,{theme:Ee,mode:t,children:(0,I.jsxs)(`div`,{className:`cm-root`,style:{colorScheme:t===`system`?`light dark`:t},children:[(0,I.jsx)(Zt,{route:e,mode:t,onCycleMode:n}),i?(0,I.jsx)(i,{page:r},r.route):(0,I.jsx)(Un,{})]})})}(0,v.createRoot)(document.getElementById(`root`)).render((0,I.jsx)(_.StrictMode,{children:(0,I.jsx)(Ii,{})}));