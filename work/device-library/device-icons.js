function deviceAppearance(d){
 if(d.foldCategory==='阔折叠')return {kind:'widefold',label:'阔折叠手机'};
 if(d.type==='平板')return {kind:'tablet',label:'平板电脑'};
 if(d.form==='三折')return {kind:'trifold',label:'三折叠手机'};
 if(d.form==='竖折')return {kind:'flip',label:'竖向折叠手机'};
 if(d.form==='外折')return {kind:'outfold',label:'外折叠手机'};
 if(d.form==='横折')return {kind:'fold',label:'横向折叠手机'};
 return {kind:'phone',label:'直板手机'};
}
function deviceTypeIcon(d,orientation){const {kind,label}=deviceAppearance(d);const paths={
 phone:'<rect x="9" y="3" width="14" height="26" rx="3"/><path d="M14 6h4M14 26h4"/>',
 tablet:'<rect x="3" y="6" width="26" height="20" rx="3"/><circle cx="6" cy="16" r=".6" fill="currentColor" stroke="none"/>',
 fold:'<rect x="4" y="4" width="24" height="24" rx="3"/><path d="M16 5v22M8 8v16M24 8v16"/>',
 widefold:'<rect x="2" y="7" width="28" height="18" rx="3"/><path d="M16 8v16M6 11v10M26 11v10"/>',
 trifold:'<rect x="1" y="6" width="30" height="20" rx="3"/><path d="M11 7v18M21 7v18"/>',
 flip:'<rect x="8" y="2" width="16" height="28" rx="3"/><path d="M9 16h14M13 6h6"/><circle cx="16" cy="25" r=".6" fill="currentColor" stroke="none"/>',
 outfold:'<path d="M15 4H7a3 3 0 0 0-3 3v18a3 3 0 0 0 3 3h8M17 4h8a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3h-8M16 2v28"/>'
 };
 const nativeLandscape=['tablet','widefold','trifold'].includes(kind);
 const square=['fold','outfold'].includes(kind);
 let transform='';
 if(orientation&&square) transform=orientation==='横屏'?'rotate(90 16 16) translate(3.2 0) scale(.8 1)':'translate(3.2 0) scale(.8 1)';
 else if(orientation&&(orientation==='横屏')!==nativeLandscape) transform='rotate(90 16 16)';
 const path=transform?`<g transform="${transform}">${paths[kind]}</g>`:paths[kind];
 const title=orientation?label+' · '+orientation:label;
 return `<span class="device-type-icon type-${kind}" title="${title}" role="img" aria-label="${title}"><svg width="25" height="25" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg></span>`;}
