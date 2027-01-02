(function(){try{if(!document.getElementById('rsliveDisplayFont')){var l=document.createElement('link');l.id='rsliveDisplayFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Outfit:wght@700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';document.head.appendChild(l);}}catch(e){}})();
/* Rs Live Go v107 - Full Admin Sync + Worker Config + Dark Red/Green Text Event Buttons + Fixed Team Logos */
(function(){
  try{
    if(window.top!==window.self){document.documentElement.innerHTML='';location.replace("about:blank");return;}
  }catch(e){}
  document.addEventListener('contextmenu',e=>{
    if(e.target && (e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')) return;
    e.preventDefault();
  },true);
})();

document.getElementById('app').innerHTML=`
<style>
:root{
  --bg-main:#090C10;
  --bg-elev:#11161D;
  --bg-card:#141A22;
  --bg-card-2:#19202A;
  --bg-pill:#1A212B;
  --border-subtle:#222A35;
  --border-strong:#2E3846;
  --text-primary:#F3F6FA;
  --text-secondary:#9AA6B8;
  --text-muted:#6E7A8C;
  --accent:#FF7A00;
  --accent-soft:rgba(255,122,0,.14);
  --live:#EF4444;
}
*{margin:0;padding:0;box-sizing:border-box;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
*:not(.live-dot):not(.head-live-dot):not(.live-badge-dot):not(.notif-bell-highlight):not(.notif-pulse-ring){animation:none!important;transition:none!important}
@keyframes liveDotPulse{
  0%{transform:scale(.9);box-shadow:0 0 0 0 rgba(248,113,113,.75)}
  70%{transform:scale(1.15);box-shadow:0 0 0 6px rgba(248,113,113,0)}
  100%{transform:scale(.9);box-shadow:0 0 0 0 rgba(248,113,113,0)}
}
@keyframes notifRing{
  0%,100%{transform:rotate(0deg) scale(1)}
  15%{transform:rotate(12deg) scale(1.06)}
  30%{transform:rotate(-10deg) scale(1.06)}
  45%{transform:rotate(7deg) scale(1.03)}
  60%{transform:rotate(-4deg) scale(1.01)}
  75%{transform:rotate(2deg) scale(1)}
}
.card,.match-card,.cat-box{touch-action:manipulation;box-shadow:none!important}
#grid img{content-visibility:auto}
#grid{content-visibility:auto;contain-intrinsic-size:1000px}
html,body{height:100%;width:100%;background:var(--bg-main);color:var(--text-primary);font-family:Poppins,system-ui,-apple-system,sans-serif;overflow-x:hidden}
body{display:flex;flex-direction:column}
#app{display:flex;flex-direction:column;flex:1;min-height:0}
.sticky{flex-shrink:0;z-index:100}

/* HEADER */
header{background:rgba(9,12,16,.96);padding:12px 12px 10px;border-bottom:1px solid #171D25}
.header-top{display:flex;align-items:center;gap:10px;min-height:42px}
.logo{display:flex;align-items:center;gap:9px;cursor:pointer;min-width:0}
.logo img#headerLogoImg{width:34px;height:34px;border-radius:10px;object-fit:contain;display:none;background:var(--bg-card);padding:3px;border:1px solid var(--border-subtle);flex-shrink:0}
.logo-text .name{font-family:'Outfit','Plus Jakarta Sans',system-ui,sans-serif;font-size:24px;font-weight:900;letter-spacing:.3px;line-height:1.02;white-space:nowrap;color:#FFFFFF!important}
.logo-text .name i{font-style:normal;color:var(--accent)!important;font-weight:800;letter-spacing:.5px}
.logo-text .tag{font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:8.5px;letter-spacing:2.6px;color:var(--text-secondary)!important;font-weight:700;margin-top:4px;white-space:nowrap;text-transform:uppercase}
.top-actions{margin-left:auto;display:flex;gap:7px;flex-shrink:0}
.icon-btn{width:40px;height:40px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:var(--text-primary);display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;flex-shrink:0}
.icon-btn:active{transform:scale(.94);background:var(--bg-card-2)}
.icon-btn svg{width:20px;height:20px;fill:none;stroke:var(--text-primary);stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}

/* Notification Bell Button & Badge - Clean White Style */
#headerBellBtn.has-notis{
  background:var(--bg-elev);
  border-color:var(--border-subtle);
  box-shadow:none;
}
#headerBellBtn.has-notis svg{
  stroke:var(--text-primary);
  animation:notifRing 2.6s ease-in-out infinite;
  transform-origin:top center;
}
#notifBadge{
  position:absolute;
  top:-6px;
  right:-6px;
  background:#FF3B30;
  color:#FFFFFF;
  font-size:10px;
  font-weight:900;
  min-width:19px;
  height:19px;
  border-radius:999px;
  display:none;
  align-items:center;
  justify-content:center;
  padding:0 5px;
  border:2px solid #F3F6FA;
  box-shadow:0 3px 10px rgba(255,59,48,.55);
  letter-spacing:.1px;
  z-index:2;
}

/* REFERENCE SPORTS HUB STYLE: CIRCULAR SPORT AVATARS + PILL FILTER ROW */
#subPageBar{display:none!important}

#ctxHeaderBar{display:none!important}
body.search-open #ctxHeaderBar{display:none!important}
#ctxBackBtn{display:none;width:36px;height:36px;min-width:36px;border-radius:11px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
#ctxBackBtn svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#ctxTitle{flex:1;min-width:0;font-size:18px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.2px}
#ctxActions{display:flex;align-items:center;gap:6px;flex-shrink:0}
#ctxViewSwitch{display:flex;align-items:center;gap:3px;background:var(--bg-elev);border:1px solid var(--border-subtle);border-radius:11px;padding:3px}
.ctx-vbtn{width:32px;height:32px;border-radius:8px;border:0;background:transparent;color:var(--text-secondary);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
.ctx-vbtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ctx-vbtn.active{background:var(--accent);color:#090C10}
#ctxSearchBtn{width:36px;height:36px;min-width:36px;border-radius:11px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
#ctxSearchBtn svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:1.95;stroke-linecap:round;stroke-linejoin:round}

.events-hub-bar{
  background:var(--bg-main);
  padding:8px 0 8px;
  display:flex;
  flex-direction:column;
  gap:11px;
}

#sportFilterBar{
  display:flex;
  align-items:flex-start;
  gap:12px;
  overflow-x:auto;
  padding:2px 12px 2px;
  scrollbar-width:none;
  -webkit-overflow-scrolling:touch;
}
#sportFilterBar::-webkit-scrollbar{display:none}

.sport-icon-item{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:6px;
  background:transparent;
  border:0;
  padding:0;
  cursor:pointer;
  flex-shrink:0;
  width:62px;
  color:#C8D2E0;
}
.sport-icon-item:active{transform:scale(.96)}

.sport-circle{
  width:52px;
  height:52px;
  border-radius:999px;
  display:flex;
  align-items:center;
  justify-content:center;
  position:relative;
  border:2px solid #2A323E;
  background:#1A2029;
  box-shadow:inset 0 2px 5px rgba(0,0,0,.45);
}
.sport-icon-item .sport-circle{
  border:1.5px solid rgba(255,255,255,.16);
  box-shadow:0 0 0 2px rgba(255,255,255,.04),0 4px 12px rgba(0,0,0,.42),inset 0 2px 5px rgba(0,0,0,.35);
}
.sport-icon-item[data-sport="all"] .sport-circle{
  background:radial-gradient(circle at 35% 30%, #1E2530 0%, #10141C 100%);
}
.sport-icon-item[data-sport="cricket"] .sport-circle{
  background:radial-gradient(circle at 35% 30%, #3A475C 0%, #242D3B 100%);
}
.sport-icon-item[data-sport="football"] .sport-circle{
  background:radial-gradient(circle at 35% 30%, #63857B 0%, #456159 100%);
}
.sport-icon-item[data-sport="basketball"] .sport-circle{
  background:radial-gradient(circle at 35% 30%, #2C415E 0%, #1B293D 100%);
}
.sport-icon-item[data-sport="hockey"] .sport-circle{
  background:radial-gradient(circle at 35% 30%, #3F4754 0%, #282E38 100%);
}
.sport-icon-item[data-sport="tennis"] .sport-circle{
  background:radial-gradient(circle at 35% 30%, #1F5B73 0%, #133B4B 100%);
}
.sport-icon-item[data-sport="boxing"] .sport-circle{
  background:radial-gradient(circle at 35% 30%, #A96C38 0%, #7C4B22 100%);
}

.sport-icon-item.active .sport-circle{
  border:1.5px solid rgba(255,255,255,.32);
  box-shadow:0 0 0 2.5px rgba(255,255,255,.08),0 6px 14px rgba(0,0,0,.48);
}
.sport-circle-glyph{
  font-size:23px;
  line-height:1;
  filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));
}
.sport-circle-glyph.wall-text{
  font-family:'Outfit','Plus Jakarta Sans',system-ui,sans-serif;
  font-size:13px;
  font-weight:900;
  letter-spacing:.7px;
  color:#FFFFFF;
  text-shadow:0 1px 3px rgba(0,0,0,.55);
  filter:none;
}
.sport-label{
  font-size:11.5px;
  font-weight:600;
  color:#C4CEDC;
  line-height:1.15;
  text-align:center;
  max-width:66px;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}
.sport-icon-item.active .sport-label{
  color:#FFFFFF;
  font-weight:800;
}

#timeFilterBar{
  display:flex;
  align-items:center;
  gap:8px;
  overflow-x:auto;
  padding:0 12px 2px;
  scrollbar-width:none;
  -webkit-overflow-scrolling:touch;
}
#timeFilterBar::-webkit-scrollbar{display:none}

.time-pill{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  height:34px;
  padding:0 14px;
  border-radius:999px;
  border:1px solid #2A313C;
  background:#12161D;
  color:#CBD5E1;
  font-size:12px;
  font-weight:700;
  cursor:pointer;
  white-space:nowrap;
  flex-shrink:0;
  letter-spacing:.1px;
}
.time-pill:active{transform:scale(.97)}
.time-pill.active{
  background:#181B20;
  border:1.5px solid var(--accent);
  color:#FFFFFF;
  font-weight:800;
  box-shadow:0 0 0 1px rgba(255,122,0,.18);
}

/* SEARCH BAR */
#searchOverlay{display:none;position:fixed;top:0;left:0;right:0;z-index:6000;background:var(--bg-main);height:64px;padding:10px 12px;align-items:center;gap:8px;border-bottom:1px solid var(--border-subtle)}
#searchOverlay.open{display:flex}
#searchBack{width:40px;height:40px;min-width:40px;border:1px solid var(--border-subtle);background:var(--bg-elev);border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
#searchBack svg{width:19px;height:19px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#searchPill{flex:1;position:relative;display:flex;align-items:center}
#search{width:100%;padding:11px 42px 11px 15px;border-radius:14px;border:1px solid var(--border-strong)!important;background:var(--bg-elev)!important;color:#fff;font-size:14px;font-weight:600;outline:none!important;user-select:text;-webkit-user-select:text;box-shadow:none!important}
#search::placeholder{color:var(--text-muted);font-weight:500}
#searchClear{width:28px;height:28px;min-width:28px;border:0;background:#26303E;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;position:absolute;right:8px;top:50%;transform:translateY(-50%);z-index:2}
#searchClear svg{width:13px;height:13px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round}
body.search-open .sticky{display:none!important}
body.search-open #scrollArea{padding-top:64px!important;padding-bottom:84px}
body.search-open #grid{padding-top:4px!important;margin-top:0!important}
body.search-open #featured{display:none!important}
body.search-open #homeEmpty{display:none!important}
body.search-open #bottomNav{display:flex!important}
body.search-open #matchesSection{display:none!important}
body.search-open #searchCountBar{padding:4px 12px 2px!important;margin:0!important}

/* MAIN LAYOUT & BANNERS */
.desktop-wrap{display:flex;flex-direction:column;flex:1;min-height:0}
#mainCol{flex:1;min-height:0;display:flex;flex-direction:column}
#scrollArea{flex:1;overflow-y:auto;padding-bottom:86px;background:var(--bg-main)}
#noticeBar{display:none;background:#1A1510;color:#FFB36B;border-bottom:1px solid rgba(255,122,0,.3);font-size:11.5px;font-weight:700;padding:8px 12px;text-align:center}
#heroBanner{display:none;margin:10px 12px 2px;background:linear-gradient(135deg,#18202C,#10151D);border:1px solid var(--border-strong);border-radius:16px;padding:15px;color:#fff;overflow:hidden}
#heroBanner.show{display:block}
#heroBanner b{font-size:16px;font-weight:800;line-height:1.3;display:block;color:#fff}
#heroBanner span{font-size:12px;font-weight:500;display:block;margin-top:4px;color:var(--text-secondary)}
#featured{display:none;margin:10px 12px 4px;background:linear-gradient(135deg,#1A1512,#11151C);border:1px solid rgba(255,122,0,.35);border-radius:16px;padding:12px 14px;cursor:pointer}
#featured b{font-size:14px;color:#fff;font-weight:800;display:block;margin-top:2px}
#adsBanner{display:none;margin:10px 12px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px;overflow:hidden;cursor:pointer}
#adsBanner.show{display:block}
#adsBanner img{width:100%;display:block;max-height:120px;object-fit:cover}
#adsBanner small{display:block;text-align:center;font-size:9px;letter-spacing:2px;color:var(--text-muted);padding:5px;background:#0D1116}

/* EVENTS MATCH CARDS - ENHANCED DARK MODE + LIVE BADGE & PULSING DOT */
#matchesSection{display:none;padding:10px 10px 6px}
#matchesGrid{display:grid;grid-template-columns:1fr;gap:10px}
.match-card{touch-action:manipulation;
  background:linear-gradient(165deg,#141A23 0%,#0F131A 100%);
  border:1px solid #222B38;
  border-radius:14px;
  padding:9px 11px;
  cursor:pointer;
  overflow:hidden;
  min-width:0;
  box-shadow:0 8px 22px rgba(0,0,0,.35)!important;
}
.match-card.is-live{
  border-color:#222B38;
  background:linear-gradient(165deg,#141A23 0%,#0F131A 100%);
}
.match-card:active{}
.match-top{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;min-width:0}
.match-top-left{display:flex;align-items:center;gap:6px;flex:1;min-width:0;overflow:hidden}
.sport-badge{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:700;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;color:#A6B4C8}
.match-event-title{font-size:10.5px;font-weight:700;color:#8A96A8;text-align:left;margin:0;line-height:1.2;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* Refined Live Base Badge with Animated Pulsing Dot Before "LIVE" */
.match-badge{
  display:inline-flex;
  align-items:center;
  gap:6px;
  border-radius:999px;
  padding:4px 10px 4px 8px;
  font-size:9.5px;
  font-weight:900;
  letter-spacing:.65px;
  flex-shrink:0;
  white-space:nowrap;
  border:1px solid transparent;
  line-height:1;
}
.match-badge .live-dot{
  width:6.5px;
  height:6.5px;
  min-width:6.5px;
  border-radius:999px;
  background:#FF5A5F;
  display:inline-block;
  animation:liveDotPulse 1.5s infinite;
}
.match-badge.live{
  background:rgba(239,68,68,.16);
  color:#F87171;
  border-color:rgba(248,113,113,.35);
  box-shadow:none;
  padding:4px 10px 4px 8px;
  letter-spacing:.75px;
}
.match-badge.live .live-dot{
  width:6.5px;
  height:6.5px;
  min-width:6.5px;
  background:#EF4444;
  box-shadow:0 0 6px rgba(239,68,68,.65);
}
.match-badge.upcoming{background:rgba(16,185,129,.12);color:#34D399;border-color:rgba(16,185,129,.25)}
.match-badge.soon{background:rgba(244,63,94,.14);color:#FDA4AF;border-color:rgba(244,63,94,.26)}
.match-badge.today{background:rgba(245,158,11,.13);color:#FCD34D;border-color:rgba(245,158,11,.25)}
.match-badge.tomorrow{background:rgba(56,189,248,.12);color:#7DD3FC;border-color:rgba(56,189,248,.24)}

.match-teams{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px;padding:2px 2px}
.match-team{min-width:0;display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center}
.team-logo-wrap{width:38px;height:38px;min-width:38px;min-height:38px;border-radius:999px;background:#1A212B;border:1px solid #28313E;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;position:relative}
.team-logo-wrap img{width:100%;height:100%;object-fit:contain;padding:3px;display:block;content-visibility:visible!important}
.team-fallback{width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#1E2632;color:#E2E8F0;font-weight:800;font-size:12px}
.match-team b{font-size:11.5px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#F1F5F9;font-weight:700;max-width:100%}
.match-vs{display:flex;align-items:center;justify-content:center;align-self:center}
.match-vs .vs-txt{font-size:9.5px;font-weight:800;letter-spacing:.7px;background:#181F29;color:#8A96A8;border:1px solid #26303D;padding:2px 7px;border-radius:999px}
.match-venue-line{font-size:10px;color:#8390A2;text-align:center;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.match-bottom{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:7px;padding-top:7px;border-top:1px solid #1E2530;min-width:0;flex-wrap:nowrap}
.match-time{font-size:11px;color:#94A3B8;font-weight:600;min-width:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#161C24;border:1px solid #202834;padding:5px 9px;border-radius:9px}
.match-action{border:1px solid var(--border-strong);border-radius:999px;padding:6px 14px;font-size:11px;font-weight:700;color:var(--text-primary);background:var(--bg-pill);cursor:pointer;flex-shrink:0;white-space:nowrap}
.match-action:disabled{opacity:.4;cursor:not-allowed}
.match-countdown{color:#CBD5E1;font-size:11.5px;font-weight:800;text-align:right;white-space:nowrap;flex-shrink:0;background:#161C24;border:1px solid #202834;padding:4px 9px;border-radius:9px;line-height:1.25}
.match-countdown small{display:block;font-size:8px;color:#7C889A;letter-spacing:1px}
.subpage-empty{padding:26px 16px;text-align:center;color:var(--text-secondary);background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px}
.subpage-empty b{display:block;color:#fff;font-size:14px;margin-bottom:5px}
.subpage-empty span{font-size:12px;color:var(--text-muted)}

/* CHANNEL & CATEGORY GRID */
#grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:9px 12px}
.card{touch-action:manipulation;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;min-height:66px;height:66px;width:100%;cursor:pointer;display:flex;align-items:center;justify-content:flex-start;gap:10px;padding:10px 12px;position:relative}
.card:active{}
.card img{width:46px;height:46px;min-width:46px;object-fit:contain;background:#FFFFFF!important;border:1px solid #DCE2EA!important;border-radius:11px;padding:3px;pointer-events:none;flex-shrink:0}
.card .c-txt{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:none}
.card p{font-size:13.5px;line-height:1.25;text-align:center;width:100%;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;font-weight:700;color:var(--text-primary);pointer-events:none}
body.view-list #grid{grid-template-columns:1fr!important;gap:9px}
body.view-list .card{min-height:70px;height:70px;padding:10px 14px;justify-content:flex-start!important}
body.view-list .card img{width:48px;height:48px;min-width:48px}
body.view-list .card .c-txt{flex:0 1 auto!important;justify-content:flex-start!important;text-align:left!important}
body.view-list .card p{font-size:14px;text-align:left!important;width:auto!important}
body.view-compact #grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px}
body.view-compact .card{height:auto!important;min-height:112px!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:6px!important;padding:8px 6px!important;text-align:center!important}
body.view-compact .card img{width:54px!important;height:54px!important;min-width:54px!important;border-radius:12px!important}
body.view-compact .card .c-txt{padding:0!important;align-items:center!important;justify-content:center!important;text-align:center!important;width:100%!important}
body.view-compact .card p{font-size:11.5px!important;line-height:1.25!important;-webkit-line-clamp:2!important;text-align:center!important;width:100%!important}
body.view-movie #grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px}
body.view-movie .card{height:auto!important;min-height:220px!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;padding:0!important;overflow:hidden!important;border-radius:12px!important}
body.view-movie .card img{width:100%!important;height:auto!important;min-height:150px!important;max-height:220px!important;min-width:0!important;aspect-ratio:2/3!important;object-fit:contain!important;object-position:center!important;background:#0D1117!important;border:0!important;border-bottom:1px solid var(--border-subtle)!important;border-radius:0!important;padding:0!important}
body.view-movie .card .c-txt{padding:8px 6px!important;align-items:center!important;justify-content:center!important;text-align:center!important;width:100%!important}
body.view-movie .card p{font-size:11px!important;line-height:1.3!important;-webkit-line-clamp:2!important;text-align:center!important;width:100%!important}
.fav-pop{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:26px;pointer-events:none;z-index:5;background:rgba(0,0,0,.5);border-radius:14px}

.cat-box{background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;min-height:66px;height:66px;width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;cursor:pointer}
.cat-box:active{}
.cat-box .cat-name{font-size:14px;line-height:1.25;font-weight:700;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text-primary);pointer-events:none}
.cat-box .cat-name.fav{color:#FACC15;font-weight:800}
.cat-box .cat-count{font-size:11.5px;font-weight:700;color:var(--text-secondary);background:var(--bg-pill);border:1px solid var(--border-subtle);padding:3px 9px;border-radius:999px;flex-shrink:0;pointer-events:none}

/* TOAST & MISC */
#toast{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);background:#161D27;border:1px solid var(--border-strong);color:#fff;padding:9px 16px;border-radius:999px;font-size:12px;font-weight:700;z-index:99999;opacity:0;pointer-events:none;white-space:nowrap;max-width:90vw;overflow:hidden;text-overflow:ellipsis}
#toast.show{opacity:1}
#homeEmpty{display:none;text-align:center;padding:28px 16px;color:var(--text-secondary)}
#homeEmpty b{color:#fff;font-size:14px;display:block;margin-bottom:4px}
#homeEmpty button{margin-top:12px;padding:9px 20px;border-radius:999px;border:1px solid var(--border-strong);background:var(--bg-elev);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer}
#loadMoreWrap{text-align:center;padding:6px 12px 18px;display:none}
#loadMoreBtn{width:100%;max-width:320px;padding:11px 16px;border-radius:13px;background:var(--bg-elev);color:var(--text-primary);font-size:12px;font-weight:700;border:1px solid var(--border-strong);cursor:pointer}
#siteFooter{padding:14px 12px 18px;text-align:center;color:var(--text-muted);font-size:11px;line-height:1.6}

/* SETTINGS OVERLAY */
#settingsOverlay{display:none;position:fixed;inset:0;background:var(--bg-main);z-index:2000;flex-direction:column;overflow-y:auto}
#settingsOverlay.open{display:flex}
#settingsOverlay .set-head,#aboutOverlay .about-head{position:sticky;top:0;z-index:5;background:var(--bg-main);flex-shrink:0}
.match-card.is-live .match-badge.live{display:none}
.match-action.watch-live{background:transparent!important;border:1px solid rgba(255,255,255,.28)!important;border-radius:999px!important;color:#F87171!important;font-weight:800;box-shadow:none}
.match-action.watch-live:active{transform:scale(.96)}
/* EVENT CARDS: STADIUM */
body .match-card,body .match-card.is-live{background:linear-gradient(180deg,#131925,#0B0E14)!important;border:1px solid #2B3341!important;border-radius:16px!important;padding:10px 12px!important;overflow:hidden}
body .match-card.sp-football{background:radial-gradient(60% 45% at 78% 12%,rgba(190,215,255,.24),transparent 70%),linear-gradient(180deg,#111A2B 0%,#0B1018 50%,#10301C 74%,#0B0F14 100%)!important}
body .match-card.sp-basketball{background:radial-gradient(circle at 72% 18%,rgba(190,92,30,.55) 0,rgba(120,55,20,.35) 22%,transparent 34%),linear-gradient(180deg,#131722,#0B0E14)!important}
body .match-card.sp-cricket{background:radial-gradient(70% 55% at 80% 10%,rgba(255,170,70,.20),transparent 70%),linear-gradient(180deg,#141A26 0%,#0C1017 55%,#1C2A18 80%,#0B0F14 100%)!important}
body .match-top{text-transform:uppercase;letter-spacing:.6px;font-size:11px}
body .match-badge{border-radius:999px!important;background:#171D27!important;border:1px solid rgba(255,122,0,.45)!important;color:#FF9A3D!important}
body .match-card.is-live .match-badge.live{display:none}
body .match-teams{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px;margin:9px 0;padding:0;background:none;border:0}
body .match-team{display:flex;flex-direction:row;align-items:center;gap:8px;text-align:left;min-width:0}
body .match-team:last-child{flex-direction:row-reverse;text-align:right}
body .match-team b{font-size:13px;font-weight:700;line-height:1.25;white-space:normal;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
body .team-logo-wrap{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;border-radius:12px!important;background:#FFFFFF!important;border:1px solid #DCE2EA!important}
body .team-logo-wrap img{background:#FFFFFF}
body .team-logo-wrap .team-fallback{color:#111827!important}
body .match-vs .vs-txt{display:inline-flex;align-items:center;justify-content:center;gap:7px;width:auto!important;height:auto!important;min-width:62px;padding:7px 12px!important;font-size:11px;font-weight:800;color:#FFFFFF;background:rgba(10,13,19,.8)!important;border:1px solid #2F3847!important;border-radius:11px}
body .match-card.is-live .vs-txt{font-size:0!important}
body .match-card.is-live .vs-txt::before{content:"";width:9px;height:9px;border-radius:50%;background:#FF2D3F;animation:wlPulse 1.3s ease-out infinite}
body .match-card.is-live .vs-txt::after{content:"LIVE";font-size:12px;letter-spacing:.6px}
body .match-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0;padding:7px 0 0;border-top:1px solid rgba(255,255,255,.1)}
body .match-time{display:flex;align-items:center;gap:7px;background:none!important;border:0!important;padding:0!important;color:#C3CBD9!important;font-size:10.5px!important;font-weight:600;text-transform:uppercase}
body .match-time::before{content:"";width:15px;height:15px;flex-shrink:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23C3CBD9' stroke-width='2.2'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E") center/contain no-repeat}
body .match-countdown{display:flex!important;flex-direction:row!important;align-items:center;gap:6px;height:32px;min-height:32px!important;padding:0 10px!important;border-radius:999px!important;background:rgba(10,13,19,.8)!important;border:1px solid #2F3847!important;color:#FF9A3D!important}
body .match-countdown *{margin:0!important;line-height:1!important}
body .match-action.watch-live{min-height:32px;height:32px;padding:0 16px!important;border-radius:999px!important;background:#FF8A14!important;border:0!important;color:#0D0F14!important;font-weight:800!important;font-size:12.5px!important;box-shadow:none!important}
body .match-venue-line{display:none}
@keyframes wlPulse{0%{box-shadow:0 0 0 0 rgba(255,45,63,.75)}70%{box-shadow:0 0 0 6px rgba(255,45,63,0)}100%{box-shadow:0 0 0 0 rgba(255,45,63,0)}}
/* VIEW BUTTON: BIG LOGO */
body.ev-alt .match-team,body.ev-alt .match-team:last-child{flex-direction:column;text-align:center}
body.ev-alt .team-logo-wrap{width:64px!important;height:64px!important;min-width:64px!important;min-height:64px!important;border-radius:16px!important}
/* BOTTOM NAV: ZOOM */
#bottomNav{background:#0A0D12!important;border-top:1px solid #1B222D!important}
#bottomNav .bnav{border:0!important;background:transparent!important;box-shadow:none!important;color:#7F8A9E!important}
#bottomNav .bnav .b-ico,#bottomNav .bnav .b-txt{transition:transform .18s ease,color .18s ease!important}
#bottomNav .bnav.active{color:#FFFFFF!important}
#bottomNav .bnav.active .b-ico{transform:scale(1.22) translateY(-2px)}
#bottomNav .bnav.active .b-txt{transform:scale(1.1);font-weight:800}
#bottomNav .bnav.active svg{stroke:#FF8A14!important}
#bottomNav .bnav:active .b-ico{transform:scale(1.05)}
#matchesSection{padding-top:0!important}
#sportFilterBar{padding-top:6px!important;margin-top:0!important}
body .match-teams{gap:6px}
body .match-vs .vs-txt{min-width:0;padding:6px 8px!important;gap:5px}
body .match-team b{font-size:12.5px}
body .match-action.watch-live{background:rgba(220,38,56,.22)!important;border:1px solid rgba(255,99,112,.6)!important;color:#FFFFFF!important}
body .match-badge.today{color:#4ADE80!important;border-color:rgba(74,222,128,.5)!important;background:rgba(34,197,94,.14)!important}
body .match-badge.tomorrow{color:#60A5FA!important;border-color:rgba(96,165,250,.5)!important;background:rgba(59,130,246,.14)!important}
body .match-badge.upcoming{color:#C4B5FD!important;border-color:rgba(196,181,253,.5)!important;background:rgba(139,92,246,.14)!important}
body .match-badge.soon{color:#FDE047!important;border-color:rgba(253,224,71,.5)!important;background:rgba(234,179,8,.14)!important}
body .match-countdown{color:#67E8F9!important;border-color:rgba(103,232,249,.4)!important;background:rgba(8,145,178,.14)!important}
body .match-countdown *{color:#67E8F9!important}
.set-head{display:flex;align-items:center;gap:12px;padding:14px;position:sticky;top:0;background:rgba(9,12,16,.96);border-bottom:1px solid #171D25;z-index:2}
.set-back{width:38px;height:38px;min-width:38px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}
.set-back svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.set-head h2{font-size:19px;font-weight:800;color:#fff}
.set-body{padding:8px 12px 28px;display:flex;flex-direction:column;gap:8px}
.set-label{font-size:10.5px;letter-spacing:1.6px;color:var(--text-muted);font-weight:800;padding:12px 4px 2px;text-transform:uppercase}
.set-row{display:flex;align-items:center;gap:12px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;padding:13px 14px;cursor:pointer}
.set-row:active{background:var(--bg-card-2)}
.set-row .ico{width:34px;height:34px;min-width:34px;border-radius:10px;background:var(--bg-pill);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:center;color:var(--accent)!important;flex-shrink:0}
.set-row .ico svg{width:18px;height:18px;fill:none;stroke:var(--accent)!important;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.set-row span{flex:1;font-size:14.5px;font-weight:600;color:var(--text-primary);line-height:1.3}
.set-row .arrow{color:var(--text-muted);font-size:18px;flex:none}
.toggle{width:46px;height:26px;border-radius:999px;background:#1A212B;position:relative;flex-shrink:0;cursor:pointer;border:1px solid var(--border-strong)}
.toggle:after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#7D899C}
.toggle.on{border-color:var(--accent)!important;background:var(--accent)!important}
.toggle.on:after{left:23px;background:#090C10!important}
.set-expand{display:none;padding:6px 2px 10px}.set-expand.open{display:block}
.set-input{width:100%;padding:11px 13px;border-radius:12px;border:1px solid var(--border-strong);background:var(--bg-elev);color:#fff;font-size:13.5px;outline:none;margin:4px 0;user-select:text;-webkit-user-select:text}
.set-btn{width:100%;padding:11px;border:0;border-radius:12px;background:var(--accent)!important;color:#090C10!important;font-weight:800;font-size:13.5px;cursor:pointer;margin-top:4px}
#addPlBox{
  background:#090A0C;
  border:1.5px solid #2A2C32;
  border-radius:14px;
  padding:16px 12px 14px;
  margin-top:4px;
  margin-bottom:4px;
}
#addPlBox .ns-pl-fields{
  display:flex;
  flex-direction:column;
  gap:14px;
}
#addPlBox .ns-card{
  min-height:58px;
  padding:13px 14px;
  background:#111214;
  border:1.5px solid #3C3D42;
  border-radius:8px;
}
#addPlBox .ns-card:focus-within{
  border-color:var(--accent,#FF7A00);
}
#addPlBox .ns-card label{
  background:#090A0C;
  color:#B8BCC4;
  font-size:11.5px;
}
#addPlBox .ns-card input{
  font-size:15px;
}
#addPlBox .ns-pl-actions{
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:10px;
  margin-top:14px;
}
#addPlBox .ns-pl-cancel{
  padding:10px 16px;
  border-radius:999px;
  border:1px solid #343A46;
  background:#141820;
  color:#CBD5E1;
  font-size:13px;
  font-weight:700;
  cursor:pointer;
}
#addPlBox .ns-pl-submit{
  display:inline-flex;
  align-items:center;
  gap:8px;
  padding:10px 18px;
  border-radius:999px;
  border:1.5px solid #FFFFFF;
  background:linear-gradient(145deg,#191F28 0%,#0E1218 100%);
  color:#FF7A00;
  font-size:13px;
  font-weight:800;
  cursor:pointer;
  box-shadow:0 6px 18px rgba(0,0,0,.45);
}
#addPlBox .ns-pl-submit svg{
  width:15px;
  height:15px;
  fill:#FF7A00;
}
.pl-item{display:flex;align-items:center;gap:6px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:12px;padding:10px 12px;margin-top:6px;flex-wrap:wrap}
.pl-item b{flex:1;min-width:0;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0;color:#fff}
.pl-item button{border:0;padding:6px 10px;border-radius:999px;font-size:11px;font-weight:800;cursor:pointer;flex-shrink:0}
.pl-item .view{background:#F3F6FA!important;color:#090C10!important}
.pl-item .edit{background:var(--bg-pill)!important;color:var(--accent)!important;border:1px solid var(--border-subtle)}
.pl-item .del{background:#2A1417;color:#FF7370;border:1px solid #4A2227}
.edit-box{width:100%;display:flex;flex-direction:column;gap:6px;margin-top:8px}

/* ABOUT OVERLAY */
#aboutOverlay{display:none;position:fixed;inset:0;background:var(--bg-main);z-index:3000;flex-direction:column;overflow-y:auto}
#aboutOverlay.open{display:flex}
.about-head{display:flex;align-items:center;gap:12px;padding:14px;border-bottom:1px solid #171D25}
.about-head button{width:38px;height:38px;min-width:38px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-elev);display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer}
.about-head button svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.about-head h2{font-size:19px;font-weight:800;color:#fff}
.about-body{padding:18px 18px 28px;text-align:center;display:flex;flex-direction:column;align-items:center}
.about-logo{width:92px;height:92px;border-radius:22px;background:var(--bg-card);display:flex;align-items:center;justify-content:center;border:1px solid var(--border-strong);margin:4px 0 14px;overflow:hidden;padding:8px}
.about-logo img{width:100%;height:100%;object-fit:contain;display:block}
.about-body h1{font-family:'Outfit','Plus Jakarta Sans',system-ui,sans-serif;font-size:26px;font-weight:900;letter-spacing:.3px;line-height:1.05;color:#FFFFFF!important}.about-body h1 i{font-style:normal;color:var(--accent)!important;font-weight:800;letter-spacing:.5px}
.about-body .ver{color:var(--text-secondary);font-size:13px;margin-top:4px;font-weight:600}
.about-info{margin-top:18px;width:100%;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:16px;padding:14px;text-align:center}
.about-info b{font-size:14.5px;display:block;line-height:1.65;color:#fff}
.about-info span{font-size:13px;color:var(--text-secondary);display:block;line-height:1.6}
.about-thanks{margin-top:18px}
.about-thanks b{font-size:14.5px;color:#fff}
.about-thanks p{font-size:13px;color:var(--text-secondary);line-height:1.6;margin-top:6px}
.about-btn{width:100%;max-width:360px;padding:12px 14px;border:0;border-radius:13px;background:var(--accent)!important;color:#090C10!important;font-weight:800;font-size:13.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px}
.about-copy{margin-top:20px;color:var(--text-muted);font-size:12px}

/* POPUPS & MODALS */
#telePopup{display:none;position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:99999;align-items:center;justify-content:center;padding:20px}
#telePopup.open{display:flex}
.tele-card{background:var(--bg-card);border:1px solid var(--border-strong);border-radius:20px;padding:22px 18px;width:100%;max-width:340px;text-align:center;position:relative}
#telePopupCloseX{position:absolute;top:12px;right:12px;width:30px;height:30px;border-radius:999px;border:1px solid var(--border-subtle);background:var(--bg-elev);color:#fff;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2}
.tele-card .t-ico{width:60px;height:60px;margin:0 auto 12px;border-radius:18px;background:#229ED9;display:flex;align-items:center;justify-content:center}
.tele-card .t-ico svg{width:30px;height:30px;fill:#fff}
.tele-card b{font-size:17px;display:block;color:#fff}
.tele-card p{font-size:12.5px;color:var(--text-secondary);margin:6px 0 14px;line-height:1.55}
.tele-card .t-join{width:100%;padding:12px;border:0;border-radius:12px;background:var(--accent);color:#090C10;font-weight:800;font-size:13.5px;cursor:pointer}
.tele-card .t-close{width:100%;padding:10px;border:1px solid var(--border-subtle);border-radius:12px;background:var(--bg-elev);color:var(--text-secondary);font-weight:700;font-size:12.5px;cursor:pointer;margin-top:8px}

#notifOverlay{display:none;position:fixed;inset:0;background:rgba(4,6,10,.76);backdrop-filter:blur(6px);z-index:99999;align-items:flex-start;justify-content:center;padding:14px 12px 18px}
#notifOverlay.open{display:flex}
.notif-sheet{background:linear-gradient(180deg,#151C26 0%,#0E131A 100%);width:100%;max-width:460px;max-height:78vh;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--border-strong);box-shadow:0 18px 44px rgba(0,0,0,.65)}
.notif-head{display:flex;align-items:center;gap:10px;padding:13px 15px;border-bottom:1px solid var(--border-subtle);background:rgba(16,22,30,.95)}
.notif-bell-ico{width:34px;height:34px;min-width:34px;border-radius:11px;background:var(--accent-soft);border:1px solid rgba(255,122,0,.35);display:flex;align-items:center;justify-content:center;color:var(--accent);font-size:15px}
.notif-head h3{font-size:16px;font-weight:800;flex:1;color:#fff;line-height:1.2}
.notif-head h3 small{display:block;font-size:11px;font-weight:500;color:var(--text-secondary);margin-top:2px}
.notif-head button{background:var(--bg-elev);color:#fff;border:1px solid var(--border-subtle);width:32px;height:32px;border-radius:999px;cursor:pointer;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.notif-list{overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:9px}
.notif-item{background:var(--bg-card);border:1px solid var(--border-subtle);border-left:3px solid var(--accent);border-radius:14px;padding:12px 13px}
.notif-item b{font-size:13.5px;line-height:1.35;display:block;color:#fff;font-weight:700}
.notif-item p{font-size:12px;color:var(--text-secondary);line-height:1.55;margin-top:4px;white-space:pre-line}
.notif-item small{display:block;font-size:10px;color:var(--text-muted);margin-top:6px}

#searchCountBar{display:none;padding:8px 12px 2px;font-size:12px;color:var(--text-secondary);font-weight:700}
#searchCountBar b{color:var(--accent)}

/* BOTTOM NAVIGATION */
#bottomNav{position:fixed;bottom:0;left:0;right:0;z-index:500;background:rgba(9,12,16,.97);border-top:1px solid var(--border-subtle);display:flex;gap:6px;padding:6px 10px calc(6px + env(safe-area-inset-bottom))}
.bnav{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:6px 4px;border-radius:12px;cursor:pointer;border:1px solid transparent;background:transparent;color:var(--text-muted);min-height:48px}
.bnav .b-ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.bnav .b-txt{font-size:11px;font-weight:700}
.bnav.active{color:#FFFFFF!important;background:var(--bg-elev)!important;border-color:var(--border-subtle)}
.bnav.active .b-ico svg{stroke:var(--accent)!important}
.tele{display:none!important}

@media(min-width:768px){
  #subPageBar{padding:8px 16px 10px} #subPageBar .subpage-segment{max-width:520px}
  #grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;padding:10px 16px}
  .card{min-height:74px;height:74px;padding:10px 14px;gap:12px}
  .card img{width:50px;height:50px;min-width:50px}
  .card p{font-size:14px}
  .cat-box{min-height:68px;height:68px;padding:10px 15px}
  .cat-box .cat-name{font-size:14.5px}
  .cat-box .cat-count{font-size:12px;padding:3px 10px}
  #matchesGrid{grid-template-columns:repeat(2,1fr);gap:11px}
}
@media(min-width:1024px){
  #grid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:12px;padding:12px 18px}
  .card{min-height:78px;height:78px;padding:11px 15px;gap:13px}
  .card img{width:54px;height:54px;min-width:54px}
  .card p{font-size:14.5px}
  .cat-box{min-height:72px;height:72px;padding:11px 16px}
  .cat-box .cat-name{font-size:15px}
  body.view-movie #grid{grid-template-columns:repeat(5,minmax(0,1fr))!important}
}

/* SIGNATURE POLISH: EVENTS, HOME, CATEGORIES & FUTURE-READY DEPTH */
.subpage-btn{
  position:relative;
  overflow:hidden;
}
.match-card{
  position:relative;
  background:linear-gradient(170deg,#161D27 0%,#10151D 55%,#0C1016 100%);
  border:1px solid #242E3C;
  border-radius:16px;
  padding:11px 12px;
}
.match-card::before{
  content:"";
  position:absolute;
  top:0;left:14px;right:14px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.11),transparent);
  pointer-events:none;
}
.match-card.is-live{
  border-color:rgba(248,113,113,.26);
}
.match-card:hover{
  border-color:#324054;
}
.match-teams{
  padding:4px 2px;
}
.team-logo-wrap{
  width:42px;height:42px;min-width:42px;min-height:42px;
  background:linear-gradient(145deg,#1C2430,#131922);
  border:1px solid #2C3747;
}
.match-team b{
  font-size:12px;
  letter-spacing:.15px;
  color:#F8FAFC;
}
.match-countdown{
  background:linear-gradient(145deg,#171F2A,#121821);
  border:1px solid #283342;
  color:#E2E8F0;
  border-radius:10px;
  padding:5px 10px;
}
.match-countdown small{
  color:#8B98AB;
  font-weight:800;
}
.match-action{
  border:1px solid #2F3B4C;
  background:linear-gradient(180deg,#1C2430,#141A23);
  color:#F8FAFC;
  padding:6px 14px;
  border-radius:999px;
  font-weight:700;
}
.match-action:hover:not(:disabled){
  border-color:#44546B;
  background:#222C3B;
}

/* Category & Channel Signature Polish */
.cat-box{
  position:relative;
  background:linear-gradient(165deg,#151C26 0%,#10151C 100%);
  border:1px solid #222C3A;
  border-radius:15px;
  min-height:66px;height:66px;
  padding:10px 14px;
}
.cat-box::before{
  content:"";
  position:absolute;
  top:0;left:12px;right:12px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent);
  pointer-events:none;
}
.cat-box:hover{
  border-color:#303D50;
}
.cat-box .cat-name{
  font-size:14px;
  letter-spacing:.1px;
}
.cat-box .cat-count{
  background:#18202B;
  border:1px solid #283344;
  color:#B4C0D2;
  font-weight:700;
}

.card{
  position:relative;
  background:linear-gradient(165deg,#151C26 0%,#10151C 100%);
  border:1px solid #222C3A;
  border-radius:15px;
  min-height:70px;height:70px;
  padding:10px 12px;
}
.card::before{
  content:"";
  position:absolute;
  top:0;left:12px;right:12px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent);
  pointer-events:none;
}
.card:hover{
  border-color:#303D50;
}
.card img{
  background:#FFFFFF!important;
  border:1px solid #DCE2EA!important;
  border-radius:11px;
  padding:3px;
}
.card p{
  font-size:13.5px;
  letter-spacing:.1px;
  color:#F1F5F9;
}

#featured{
  background:linear-gradient(135deg,#1A1512 0%,#121720 100%);
  border:1px solid rgba(255,122,0,.32);
  border-radius:16px;
}
#heroBanner{
  background:linear-gradient(135deg,#171F2B 0%,#0E131A 100%);
  border:1px solid #263141;
  border-radius:16px;
}
#bottomNav{
  background:rgba(9,12,16,.97);
  border-top:1px solid #1C2430;
}
.bnav.active{
  background:linear-gradient(180deg,#18202C 0%,#121720 100%)!important;
  border-color:#2A3546!important;
}


/* NETWORK STREAM OVERLAY (Exact Match to Screenshot 1000033661_2.jpg) */
#networkStreamOverlay{
  display:none;
  position:fixed;
  inset:0;
  background:#090A0C;
  z-index:3500;
  flex-direction:column;
  overflow-y:auto;
}
#networkStreamOverlay.open{display:flex}
.ns-head{
  display:flex;
  align-items:center;
  gap:12px;
  padding:14px 16px;
  position:sticky;
  top:0;
  background:#1C1D20;
  border-bottom:1px solid #26272B;
  z-index:5;
}
.ns-head button{
  width:36px;height:36px;min-width:36px;
  border-radius:999px;
  border:0;
  background:transparent;
  color:#E5E7EB;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;
}
.ns-head button svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.ns-head h2{flex:1;font-size:20px;font-weight:700;color:#F3F4F6;letter-spacing:.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ns-body{
  padding:22px 16px 110px;
  display:flex;
  flex-direction:column;
  gap:18px;
  max-width:540px;
  width:100%;
  margin:0 auto;
}
.ns-card{
  position:relative;
  background:#111214;
  border:1.5px solid #3C3D42;
  border-radius:8px;
  padding:16px 16px 15px;
  display:flex;
  align-items:center;
  min-height:66px;
}
.ns-card:focus-within{border-color:#9CA3AF}
.ns-card label{
  position:absolute;
  top:-9px;
  left:12px;
  background:#090A0C;
  padding:0 5px;
  font-size:12px;
  font-weight:500;
  color:#B8BCC4;
  line-height:1;
}
.ns-card input{
  width:100%;
  background:transparent;
  border:0;
  outline:0;
  color:#F3F4F6;
  font-size:17px;
  font-weight:400;
  padding:0;
  user-select:text;
  -webkit-user-select:text;
}
.ns-card input::placeholder{color:#E5E7EB;opacity:.92}
.ns-row-2{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:12px;
  margin-top:2px;
}
.ns-pill-select{
  position:relative;
  background:#111214;
  border:1.5px solid #3C3D42;
  border-radius:8px;
  padding:14px 36px 12px 14px;
  display:flex;
  align-items:center;
  min-height:60px;
}
.ns-pill-select:focus-within{border-color:#9CA3AF}
.ns-pill-select label{
  position:absolute;
  top:-9px;
  left:12px;
  background:#090A0C;
  padding:0 5px;
  font-size:12px;
  font-weight:500;
  color:#B8BCC4;
  line-height:1;
}
.ns-pill-select select{
  width:100%;
  background:transparent;
  border:0;
  outline:0;
  color:#F3F4F6;
  font-size:17px;
  font-weight:500;
  appearance:none;
  -webkit-appearance:none;
  cursor:pointer;
}
.ns-pill-select select option{background:#141518;color:#FFFFFF}
.ns-pill-select::after{
  content:"▾";
  position:absolute;
  right:14px;
  top:50%;
  transform:translateY(-50%);
  color:#A1A6B0;
  font-size:16px;
  pointer-events:none;
}
.ns-fab{
  position:fixed;
  right:20px;
  bottom:24px;
  width:62px;
  height:62px;
  border-radius:999px;
  border:0;
  background:var(--accent,#FF7A00);
  color:#FFFFFF;
  display:flex;
  align-items:center;
  justify-content:center;
  cursor:pointer;
  box-shadow:0 10px 26px rgba(255,122,0,.42), 0 4px 12px rgba(0,0,0,.5);
  z-index:10;
}
.ns-fab:active{transform:scale(.95)}
.ns-fab svg{width:24px;height:24px;fill:#FFFFFF;margin-left:2px}


/* PLAYLISTS POPUP OVERLAY (Reference: 1000033687.jpg & 1000033688.jpg) */
#playlistsOverlay{
  display:none;
  position:fixed;
  inset:0;
  background:#0E131A;
  z-index:3600;
  flex-direction:column;
  overflow-y:auto;
}
#playlistsOverlay.open{display:flex}
.plm-head{
  display:flex;
  align-items:center;
  gap:14px;
  padding:14px 16px;
  position:sticky;
  top:0;
  background:#0E131A;
  border-bottom:1px solid #1C232E;
  z-index:5;
}
.plm-head button{
  width:38px;height:38px;min-width:38px;
  border-radius:999px;
  border:0;
  background:transparent;
  color:#F3F4F6;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;
}
.plm-head button svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.plm-head h2{flex:1;font-size:21px;font-weight:700;color:#F8FAFC;letter-spacing:.1px}
.plm-body{
  flex:1;
  padding:16px 14px 110px;
  display:flex;
  flex-direction:column;
  gap:12px;
  max-width:640px;
  width:100%;
  margin:0 auto;
}
.plm-empty{
  flex:1;
  display:flex;
  align-items:center;
  justify-content:center;
  text-align:center;
  color:#C4CCD8;
  font-size:15px;
  font-weight:500;
  padding:60px 20px;
}
.plm-card{
  position:relative;
  background:linear-gradient(155deg,#171E29 0%,#11161F 100%);
  border:1px solid #263142;
  border-left:4px solid #E2E8F0;
  border-radius:18px;
  padding:15px 15px 13px;
  display:flex;
  flex-direction:column;
  gap:12px;
  box-shadow:0 10px 24px rgba(0,0,0,.32);
}
.plm-card-top{display:flex;align-items:center;gap:12px;min-width:0}
.plm-ico{
  width:48px;height:48px;min-width:48px;
  border-radius:14px;
  background:#1D2532;
  border:1px solid #344154;
  display:flex;align-items:center;justify-content:center;
  color:#F8FAFC;
}
.plm-ico svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.plm-meta{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.plm-title-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.plm-name{font-size:16.5px;font-weight:800;color:#F8FAFC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.plm-pill{
  display:inline-flex;align-items:center;gap:5px;width:fit-content;
  padding:3px 10px;border-radius:999px;
  background:#1D2532;border:1px solid #38465A;
  color:#F8FAFC;font-size:11px;font-weight:800;flex-shrink:0;
}
.plm-url{font-size:12px;color:#8D9BB0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;user-select:text;-webkit-user-select:text}
.plm-card-foot{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding-top:10px;border-top:1px solid #222B3A;
}
.plm-open-btn{
  display:inline-flex;align-items:center;gap:7px;
  padding:8px 14px;border-radius:11px;
  border:1px solid #3B495E;
  background:#1C2430;
  color:#F8FAFC;font-size:12.5px;font-weight:800;cursor:pointer;
}
.plm-open-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
.plm-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}
.plm-act{
  height:36px;padding:0 11px;border-radius:10px;
  border:1px solid #2C3748;background:#1D2532;color:#E2E8F0;
  display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;cursor:pointer;
}
.plm-act:active{transform:scale(.95)}
.plm-act svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
.plm-act.del{color:#F87171;border-color:rgba(248,113,113,.28);background:rgba(248,113,113,.08)}
.plm-fab{
  position:fixed;
  right:20px;
  bottom:24px;
  width:60px;height:60px;
  border-radius:999px;
  border:0;
  background:var(--accent,#FF7A00);
  color:#FFFFFF;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;
  box-shadow:0 10px 26px rgba(255,122,0,.42), 0 4px 12px rgba(0,0,0,.5);
  z-index:10;
}
.plm-fab svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}
#plModalBackdrop{
  display:none;
  position:fixed;
  inset:0;
  background:rgba(0,0,0,.72);
  backdrop-filter:blur(4px);
  z-index:4000;
  align-items:center;
  justify-content:center;
  padding:18px;
}
#plModalBackdrop.open{display:flex}
.plm-modal{
  width:100%;max-width:440px;
  background:#121720;
  border:1.5px solid #2D3748;
  border-radius:18px;
  padding:18px 16px 16px;
  display:flex;flex-direction:column;gap:14px;
  box-shadow:0 20px 48px rgba(0,0,0,.65);
}
.plm-modal h3{font-size:18px;font-weight:800;color:#F8FAFC}
.plm-modal .ns-card{background:#0B0E14;border-color:#3C3D42;min-height:56px;padding:12px 14px}
.plm-modal .ns-card label{background:#121720;color:#B8BCC4;font-size:11.5px}
.plm-modal .ns-card input{font-size:15px}
.plm-modal-foot{display:flex;justify-content:flex-end;gap:10px;margin-top:4px}
.plm-btn-cancel{padding:10px 16px;border-radius:999px;border:1px solid #334155;background:#1A2230;color:#CBD5E1;font-size:13px;font-weight:700;cursor:pointer}
.plm-btn-save{
  display:inline-flex;align-items:center;gap:7px;
  padding:10px 18px;border-radius:999px;
  border:1.5px solid #FFFFFF;
  background:linear-gradient(145deg,#191F28 0%,#0E1218 100%);
  color:var(--accent,#FF7A00);font-size:13px;font-weight:800;cursor:pointer;
}
.plm-btn-save svg{width:15px;height:15px;fill:currentColor}


#plmFabMenu{
  display:none;
  position:fixed;
  right:20px;
  bottom:94px;
  background:#161C24;
  border:1px solid #2A3342;
  border-radius:16px;
  padding:6px;
  flex-direction:column;
  gap:2px;
  min-width:170px;
  box-shadow:0 14px 34px rgba(0,0,0,.65);
  z-index:20;
}
#plmFabMenu.open{display:flex}
.plm-fab-opt{
  background:transparent;
  border:0;
  color:#F3F6FA;
  font-size:14px;
  font-weight:700;
  text-align:left;
  padding:12px 16px;
  border-radius:12px;
  cursor:pointer;
}
.plm-fab-opt:hover,.plm-fab-opt:active{background:rgba(255,122,0,.16);color:#FF7A00}
.plm-file-row{
  display:flex;align-items:center;gap:10px;
  background:#0B0E14;border:1.5px dashed #3C3D42;border-radius:10px;
  padding:10px 12px;color:#CBD5E1;font-size:13px;font-weight:600;
}
.plm-file-btn{
  background:rgba(255,122,0,.16);border:1px solid rgba(255,122,0,.45);
  color:#FF7A00;border-radius:8px;padding:7px 12px;font-size:12px;font-weight:800;cursor:pointer;
}
.plm-card{cursor:pointer}
.plm-card:hover{border-color:rgba(255,122,0,.45)}


/* Enforced Card Styling: Orange left bracket, Orange play icon, Orange channel count pill */
.plm-card{
  border-left: 4px solid #FF7A00 !important;
}
.plm-card,
.plm-card .plm-name,
.plm-card .plm-url,
.plm-card .plm-card-foot,
.pl-item,
.pl-item b {
  color: #FFFFFF !important;
}
.plm-card .plm-url {
  color: rgba(255, 255, 255, 0.88) !important;
}
.plm-card .plm-ico {
  color: #FFFFFF !important;
}
.plm-card .plm-pill {
  color: #FF8A1F !important;
  border-color: rgba(255, 122, 0, .65) !important;
  background: rgba(255, 122, 0, .16) !important;
}
.plm-card .plm-open-btn svg {
  stroke: #FF7A00 !important;
  fill: rgba(255, 122, 0, .20) !important;
}
.plm-card:hover{border-color:rgba(255,122,0,.55)}

/* PREMIUM TOAST NOTIFICATION */
#toast{
  position:fixed;
  left:50%;
  bottom:92px;
  transform:translateX(-50%);
  background:linear-gradient(145deg,#18202B 0%,#10151D 100%);
  border:1px solid rgba(255,122,0,.45);
  box-shadow:0 10px 28px rgba(0,0,0,.65), 0 0 0 1px rgba(255,255,255,.04);
  color:#F8FAFC;
  padding:11px 18px;
  border-radius:14px;
  font-size:12.5px;
  font-weight:700;
  letter-spacing:.2px;
  z-index:99999;
  opacity:0;
  pointer-events:none;
  white-space:nowrap;
  max-width:92vw;
  overflow:hidden;
  text-overflow:ellipsis;
  display:flex;
  align-items:center;
  justify-content:center;
  text-align:center;
  gap:8px;
}
#toast.show{opacity:1}

</style>
<div id="searchOverlay"><button id="searchBack"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><div id="searchPill"><input id="search" placeholder="Search Channel..." autocomplete="off"><button id="searchClear"><svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div></div>
<div id="searchCountBar"><span id="searchCount"></span></div>
<div id="noticeBar"></div>
<div class="sticky">
  <header><div class="header-top"><div class="logo" id="logoTap"><img id="headerLogoImg" src="" alt=""><div class="logo-text"><div class="name" id="siteTitleEl">RS <i>LIVE</i> GO</div><div class="tag" id="taglineEl">LIVE TV • BANGLADESH</div></div></div><div class="top-actions"><button class="icon-btn" id="searchBtn"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button><button class="icon-btn" id="viewBtn"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></button><button class="icon-btn" id="headerBellBtn"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span id="notifBadge">0</span></button><button class="icon-btn" id="settingsBtn"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l-.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg></button></div></div></header>
  <div id="ctxHeaderBar">
    <button id="ctxBackBtn" type="button" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
    <div id="ctxTitle">All Channels</div>
    <div id="ctxActions">
      <div id="ctxViewSwitch">
        <button type="button" class="ctx-vbtn" data-view="grid" title="Grid View"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg></button>
        <button type="button" class="ctx-vbtn" data-view="list" title="List View"><svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></button>
        <button type="button" class="ctx-vbtn" data-view="compact" title="Compact View"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="9.5" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="10" width="5" height="5" rx="1"/><rect x="9.5" y="10" width="5" height="5" rx="1"/><rect x="16" y="10" width="5" height="5" rx="1"/></svg></button>
        <button type="button" class="ctx-vbtn" data-view="movie" title="Movie Poster View" style="display:none"><svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 18h8"/></svg></button>
      </div>
      <button id="ctxSearchBtn" type="button" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button>
    </div>
  </div>
  </div>
</div>
<div class="desktop-wrap"><div id="cats"></div><div id="mainCol"><div id="scrollArea"><div id="heroBanner"><b id="heroTitleEl"></b><span id="heroSubEl"></span></div><section id="matchesSection">
  <div class="events-hub-bar">
    <div id="sportFilterBar"></div>
    <div id="timeFilterBar"></div>
  </div>
  <div id="matchesGrid"></div>
</section><div id="homeEmpty"><b>No Live / Upcoming Match Right Now</b><span>Showing all channels below</span><br><button onclick="switchTab('home')">All TV</button></div><div id="featured"><div style="font-size:11px;color:#fff;font-weight:800">FEATURED LIVE</div><b id="featName"></b><br><span style="font-size:11px;color:#C8CBD6">Watch Now →</span></div><div id="grid"></div><div id="adsBanner" onclick="if(window._adLink) window.open(window._adLink,'_blank')"><img id="adsImg" src=""><small>ADVERTISEMENT</small></div><div id="loadMoreWrap"><button id="loadMoreBtn" onclick="loadMore()">Load More ↓</button></div><div id="siteFooter"></div></div></div></div>
<div id="toast"></div>
<div id="telePopup"><div class="tele-card"><button id="telePopupCloseX">✕</button><div class="t-ico"><svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.9L24 3.6c.1-.9-.32-1.38-1.1-1.12L1.5 10.2c-.9.35-.88 1.45.14 1.72l5.48 1.71 12.66-8.04c.6-.36 1.14-.17.7.23L9.04 15.31z"/></svg></div><b id="telePopupTitle">Telegram এ জয়েন করো</b><p id="telePopupDesc">নতুন ম্যাচ আর আপডেট সবার আগে পেতে Telegram এ জয়েন করো</p><button class="t-join" id="telePopupJoin">Join Now →</button><button class="t-close" id="telePopupLater">পরে দেখবো</button></div></div>

<div id="notifOverlay"><div class="notif-sheet"><div class="notif-head"><div class="notif-bell-ico">🔔</div><h3>Notifications<small>Latest updates & live matches</small></h3><button id="notifCloseBtn" onclick="document.getElementById('notifOverlay').classList.remove('open')">✕</button></div><div class="notif-list" id="notifList"></div></div></div>
<div id="settingsOverlay"><div class="set-head"><button class="set-back" id="settingsBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><h2>Settings</h2></div><div class="set-body">
<div class="set-row" id="networkStreamRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg></div><span>Network Stream</span><span class="arrow"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></span></div>
<div class="set-row" id="myPlRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></div><span>My Playlists</span><span class="arrow"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></span></div>
<div class="set-expand" id="myPlBox"><div id="myPlList"></div></div>
<div class="set-row"><div class="ico"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/></svg></div><span>TV Mode</span><button class="toggle" id="tvModeToggle"></button></div>
<div class="set-row"><div class="ico"><svg viewBox="0 0 24 24"><path d="M6 2h12v4a6 6 0 01-12 0V2z"/><path d="M6 4H3v2a5 5 0 005 5M18 4h3v2a5 5 0 01-5 5"/><path d="M12 12v4"/><path d="M8 20h8"/><path d="M10 16h4v4h-4z"/></svg></div><span>Events Mode</span><button class="toggle" id="eventsModeToggle"></button></div>
<div class="set-label">APP</div>
<div class="set-row" id="checkUpdateRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 11-2.64-6.36"/><path d="M21 3v6h-6"/></svg></div><span>Check for Update</span></div>
<div class="set-row" id="settingsDownloadBtn"><div class="ico"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/></svg></div><span>Download App</span><span class="arrow">›</span></div>
<div class="set-row" id="teleRow"><div class="ico"><svg viewBox="0 0 24 24"><path d="M9.04 15.31l-.38 5.32c.54 0 .78-.23 1.06-.5l2.55-2.44 5.28 3.87c.97.53 1.66.25 1.92-.9L24 3.6c.1-.9-.32-1.38-1.1-1.12L1.5 10.2c-.9.35-.88 1.45.14 1.72l5.48 1.71 12.66-8.04c.6-.36 1.14-.17.7.23L9.04 15.31z"/></svg></div><span>Telegram</span></div>
<div class="set-row" id="whatsappRow" style="display:none"><div class="ico"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg></div><span>WhatsApp</span></div>
<div class="set-row" id="aboutRow"><div class="ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.5" r="1" fill="#fff" stroke="none"/></svg></div><span>About</span><span class="arrow">›</span></div>
</div></div>

<div id="networkStreamOverlay">
  <div class="ns-head">
    <button id="nsBackBtn" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
    <h2>Network Stream (Video) Player</h2>
    <button id="nsHistoryBtn" aria-label="History"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></button>
  </div>
  <div class="ns-body">
    <div class="ns-card">
      <input id="directUrl" placeholder="Media Stream URL" autocomplete="off">
    </div>
    <div class="ns-card">
      <input id="directCookie" placeholder="Cookie Value" autocomplete="off">
    </div>
    <div class="ns-card">
      <input id="directReferer" placeholder="Referer Value" autocomplete="off">
    </div>
    <div class="ns-card">
      <input id="directOrigin" placeholder="Origin Value" autocomplete="off">
    </div>
    <div class="ns-card">
      <input id="directDrmInput" placeholder="DRM License URL" autocomplete="off">
    </div>
    <div class="ns-row-2">
      <div class="ns-pill-select">
        <label for="directUA">UserAgent</label>
        <select id="directUA">
          <option value="">Default</option>
          <option value="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36">Desktop Chrome</option>
          <option value="Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Mobile Safari/537.36">Android Mobile</option>
          <option value="ExoPlayerLib/2.18.7">ExoPlayer</option>
          <option value="VLC/3.0.18">VLC Player</option>
        </select>
      </div>
      <div class="ns-pill-select">
        <label for="directDrm">DrmScheme</label>
        <select id="directDrm">
          <option value="widevine">widevine</option>
          <option value="clearkey">clearkey</option>
          <option value="">none</option>
        </select>
      </div>
    </div>
  </div>
  <button class="ns-fab" id="playDirectBtn" aria-label="Play Stream">
    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
  </button>
</div>

<div id="playlistsOverlay">
  <div class="plm-head">
    <button id="plmBackBtn" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
    <h2>Playlists</h2>
  </div>
  <div class="plm-body" id="plmList"></div>
  <div id="plmFabMenu" role="menu">
    <button type="button" class="plm-fab-opt" id="plmOptAddUrl">Add URL</button>
    <button type="button" class="plm-fab-opt" id="plmOptChooseFile">Choose File</button>
  </div>
  <button class="plm-fab" id="plmAddFab" aria-label="Add Playlist">
    <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
  </button>
</div>

<div id="plModalBackdrop">
  <div class="plm-modal">
    <h3 id="plmModalTitle">Add New Playlist</h3>
    <div class="ns-card"><label for="plmNameInput">Playlist Name</label><input id="plmNameInput" placeholder="Playlist Name" autocomplete="off"></div>
    <div id="plmUrlWrap" class="ns-card"><label for="plmUrlInput">M3U URL</label><input id="plmUrlInput" placeholder="https://.../playlist.m3u" autocomplete="off"></div>
    <div id="plmFileWrap" class="plm-file-row" style="display:none">
      <button type="button" class="plm-file-btn" id="plmPickFileBtn">Choose File</button>
      <span id="plmFileName" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">No file selected (.m3u / .m3u8)</span>
      <input type="file" id="plmFileInput" accept=".m3u,.m3u8,.txt,application/x-mpegurl,audio/x-mpegurl,text/plain" style="display:none">
    </div>
    <div class="plm-modal-foot">
      <button type="button" class="plm-btn-cancel" id="plmModalCancel">Cancel</button>
      <button type="button" class="plm-btn-save" id="plmModalSave"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span id="plmModalSaveTxt">Save Playlist</span></button>
    </div>
  </div>
</div>

<div id="aboutOverlay"><div class="about-head"><button class="set-back" id="aboutBackBtn"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><h2>About</h2></div><div class="about-body"><div class="about-logo"><img id="aboutLogoImg" src="https://i.postimg.cc/8zt8qftS/rslivego.png" alt="Rs Live Go Logo" onerror="this.onerror=null;this.src='https://i.postimg.cc/hvk9Sqqf/rsgo.png';"></div><h1 id="aboutSiteName">RS <i>LIVE</i> GO</h1><div class="ver">Version 1.1</div><div class="about-info"><b>Developed By : Rs Live Team</b><span id="aboutCustomText">App : Rs Live Go</span><span>Dhaka, Bangladesh</span></div><div class="about-thanks"><b>Thanks for using Rs Live Go.</b><p>Join Telegram for updates & support.</p></div><button class="about-btn" id="aboutTeleBtn">Join our Telegram</button><button class="about-btn" id="aboutShareBtn">Share this app</button><div class="about-copy" id="aboutCopyText">© 2026 Rs Live Go. All rights reserved.</div></div></div>
<a class="tele" id="teleBtn" href="https://t.me/RsLiveGo" target="_blank" rel="noopener"></a>
<nav id="bottomNav"><button class="bnav active" id="navEvents" onclick="switchTab('events')"><span class="b-ico"><svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M8 6H5a3 3 0 003 5M16 6h3a3 3 0 01-3 5"/><path d="M12 13v4M8 20h8M10 17h4"/></svg></span><span class="b-txt">Event</span></button><button class="bnav" id="navCategory" onclick="switchTab('category')"><span class="b-ico"><svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/><path d="M10 11v6l5-3z" fill="#FFFFFF" stroke="none"/></svg></span><span class="b-txt">Live TV</span></button><button class="bnav" id="navMovies" onclick="openMovies()"><span class="b-ico"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg></span><span class="b-txt">Movies</span></button></nav>
`;
const ABOUT_LOGO_URL='https://i.postimg.cc/8zt8qftS/rslivego.png';
const APP_DOWNLOAD_URL='https://filetourl.org/f/evvoxkC6';
const SITE_URL='https://rslivego.pages.dev';
const DEFAULT={
  /* Orange accent enforced */
  siteName:'RS LIVE GO',
  tagline:'LIVE TV • BANGLADESH',
  telegram:'https://t.me/RsLiveGo',
  whatsapp:'',
  searchPh:'Search Channel...',
  searchOn:true,
  proxyUrl:'',
  notice:'',
  showNotice:false,
  featName:'',
  featUrl:'',
  featDrm:'',
  featLicense:'',
  featKeyId:'',
  featKey:'',
  featToken:'',
  showFeat:false,
  playlists:[],
  eventsMode:true,
  tvMode:false,
  autoQuality:true,
  quality:'auto',
  autoPlay:true,
  fullBtn:true,
  themeColor:'#FF7A00',
  bgColor:'#090C10',
  logoUrl:'',
  aboutText:'',
  footerText:'',
  heroTitle:'',
  heroSub:'',
  showHero:true,
  showLiveSec:true,
  showChanSec:true,
  showTrend:true,
  adsOn:false,
  adImg:'',
  adLink:'',
  telePopup:true,
  popupTitle:'Telegram এ জয়েন করো',
  popupBtn:'Join Now →',
  waterMark:true,
  waterText:'RS LIVE GO',
  seoTitle:'',
  seoDesc:'',
  seoKey:'',
  gaId:'G-WFG156QL5T'
};
const DEFAULT_CAT_LOGO='https://i.postimg.cc/hvk9Sqqf/rsgo.png';
const PROXY_BASE_FALLBACK='https://api.allorigins.win/raw?url=';
const WORKER_BASE='https://rslive.bestiptv-pro.workers.dev/';
const CONFIG_URL=WORKER_BASE;
const SPORTS_DATA_URL=WORKER_BASE+'sports';

let saved=null;try{saved=JSON.parse(localStorage.getItem('rslive_config')||'null')}catch(e){}
if(!saved||!Array.isArray(saved.playlists))saved=null;
const CFG={...DEFAULT,...(saved||{})};

let _cloudLoaded=false,_cloudPromise=null;
async function fetchWithTimeout(url,ms=9000){
  const c=new AbortController();
  const t=setTimeout(()=>c.abort(),ms);
  try{
    const r=await fetch(url,{signal:c.signal,cache:'no-store'});
    clearTimeout(t);
    if(!r.ok)throw new Error('HTTP '+r.status);
    return r;
  }catch(e){
    clearTimeout(t);
    throw e;
  }
}

async function loadCloudConfig(force=false){
  if(_cloudLoaded&&!force)return true;
  if(_cloudPromise&&!force)return _cloudPromise;
  _cloudPromise=(async()=>{
    try{
      const sep=CONFIG_URL.includes('?')?'&':'?';
      const r=await fetchWithTimeout(CONFIG_URL+sep+'t='+Date.now(),12000);
      const cloud=await r.json();
      if(!cloud||typeof cloud!=='object'||Array.isArray(cloud))throw new Error('Invalid Worker Config');
      if(Array.isArray(cloud.playlists)) CFG.playlists=cloud.playlists.filter(p=>p&&typeof p.url==='string'&&p.url.trim());
      if(Array.isArray(cloud.matches)) window._cloudMatches=cloud.matches;
      if(Array.isArray(cloud.autoMatches)) window._workerAutoMatches=cloud.autoMatches;
      if(Array.isArray(cloud.notis)) window._cloudNotis=cloud.notis;
      else if(Array.isArray(cloud.notifications)) window._cloudNotis=cloud.notifications;

      const keys=['siteName','tagline','telegram','whatsapp','searchPh','searchOn','proxyUrl','notice','showNotice','featName','featUrl','featDrm','featLicense','featKeyId','featKey','featToken','showFeat','eventsMode','tvMode','autoQuality','quality','autoPlay','fullBtn','themeColor','bgColor','logoUrl','aboutText','footerText','heroTitle','heroSub','showHero','showLiveSec','showChanSec','showTrend','adsOn','adImg','adLink','telePopup','popupTitle','popupBtn','waterMark','waterText','seoTitle','seoDesc','seoKey','gaId'];
      keys.forEach(k=>{
        if(cloud[k]!==undefined && cloud[k]!==null){
          if(typeof cloud[k]==='boolean' || cloud[k]!=='') CFG[k]=cloud[k];
        }
      });
      ['showNotice','showFeat','adsOn','showHero','eventsMode','tvMode','searchOn','waterMark'].forEach(bk=>{
        if(cloud[bk]===false) CFG[bk]=false;
      });

      try{localStorage.setItem('rslive_config',JSON.stringify(CFG))}catch(e){}
      _cloudLoaded=true;
      return true;
    }catch(e){
      return false;
    }finally{
      _cloudPromise=null;
    }
  })();
  return _cloudPromise;
}

function applyTheme(){
  try{
    const c=CFG.themeColor||'#FF7A00';
    const bg=CFG.bgColor||'#090C10';
    let st=document.getElementById('themeStyle');
    if(!st){st=document.createElement('style');st.id='themeStyle';document.head.appendChild(st)}
    st.textContent=`:root{--accent:${c};--bg-main:${bg}} body,#scrollArea,#settingsOverlay,#aboutOverlay{background:${bg}!important} .logo-text .name i{color:${c}!important} .about-body h1 i{color:${c}!important} .toggle.on{border-color:${c}!important;background:${c}!important}`;
  }catch(e){}
}

function renderSiteBrand(name){
  const raw=(name||'RS LIVE GO').trim();
  const titleEl=document.getElementById('siteTitleEl');
  const aboutTitleEl=document.getElementById('aboutSiteName');
  const parts=raw.split(/\s+/);
  let html=raw;
  if(parts.length>=3){
    html=parts[0]+' <i>'+parts[1]+'</i> '+parts.slice(2).join(' ');
  }else if(parts.length===2){
    html=parts[0]+' <i>'+parts[1]+'</i>';
  }
  if(titleEl) titleEl.innerHTML=html;
  if(aboutTitleEl) aboutTitleEl.innerHTML=html;
}

function applySEO(){
  try{
    if(CFG.seoTitle) document.title=CFG.seoTitle;
    else if(CFG.siteName) document.title=CFG.siteName;
    if(CFG.seoDesc){
      let m=document.querySelector('meta[name="description"]');
      if(!m){m=document.createElement('meta');m.name='description';document.head.appendChild(m);}
      m.content=CFG.seoDesc;
    }
    if(CFG.seoKey){
      let mk=document.querySelector('meta[name="keywords"]');
      if(!mk){mk=document.createElement('meta');mk.name='keywords';document.head.appendChild(mk);}
      mk.content=CFG.seoKey;
    }
  }catch(e){}
}

function applyCloudUI(){
  try{
    renderSiteBrand(CFG.siteName);
    document.getElementById('taglineEl').textContent=CFG.tagline||'LIVE TV • BANGLADESH';
    document.getElementById('teleBtn').href=CFG.telegram||'https://t.me/RsLiveGo';

    const attachLogoFallback=(imgEl, primaryUrl, fallbackUrl)=>{
      if(!imgEl) return;
      const target=primaryUrl||fallbackUrl||ABOUT_LOGO_URL;
      imgEl.referrerPolicy='no-referrer';
      imgEl.onerror=function(){
        if(!this.dataset.fb1 && fallbackUrl && this.src!==fallbackUrl){
          this.dataset.fb1='1';
          this.src=fallbackUrl;
          return;
        }
        if(!this.dataset.fb2 && target){
          this.dataset.fb2='1';
          this.src='https://wsrv.nl/?url='+encodeURIComponent(target)+'&w=180&h=180&fit=contain';
          return;
        }
        this.onerror=null;
        if(imgEl.id==='headerLogoImg') imgEl.style.display='none';
      };
      imgEl.src=target;
    };
    const hLogo=document.getElementById('headerLogoImg');
    if(hLogo){
      if(CFG.logoUrl){
        hLogo.style.display='block';
        attachLogoFallback(hLogo, CFG.logoUrl, ABOUT_LOGO_URL);
      }else{
        hLogo.style.display='none';
      }
    }
    const aLogo=document.getElementById('aboutLogoImg');
    if(aLogo){
      aLogo.style.display='block';
      attachLogoFallback(aLogo, CFG.logoUrl||ABOUT_LOGO_URL, DEFAULT_CAT_LOGO);
    }

    if(CFG.aboutText){
      const ac=document.getElementById('aboutCustomText');
      if(ac) ac.textContent=CFG.aboutText;
    }
    const ft=document.getElementById('siteFooter');
    if(ft){
      ft.textContent=CFG.footerText||'';
      ft.style.display=CFG.footerText?'block':'none';
    }
    const acp=document.getElementById('aboutCopyText');
    if(acp && CFG.footerText) acp.textContent=CFG.footerText;

    const sBtn=document.getElementById('searchBtn');
    if(sBtn) sBtn.style.display=(CFG.searchOn===false)?'none':'flex';
    const sInp=document.getElementById('search');
    if(sInp) sInp.placeholder=CFG.searchPh||'Search Channel...';

    const waRow=document.getElementById('whatsappRow');
    if(waRow){
      waRow.style.display=CFG.whatsapp?'flex':'none';
      waRow.onclick=()=>window.open(CFG.whatsapp,'_blank');
    }

    const n=document.getElementById('noticeBar');
    if(n){
      if(CFG.showNotice && CFG.notice){n.textContent=CFG.notice;n.style.display='block';}
      else{n.style.display='none';}
    }

    const feat=document.getElementById('featured');
    if(feat){
      if(CFG.showFeat && CFG.featName && CFG.featUrl){
        feat.style.display='block';
        document.getElementById('featName').textContent=CFG.featName;
      }else{
        feat.style.display='none';
      }
    }

    const hero=document.getElementById('heroBanner');
    if(hero){
      if(CFG.showHero!==false && CFG.heroTitle){
        hero.classList.add('show');
        document.getElementById('heroTitleEl').textContent=CFG.heroTitle;
        document.getElementById('heroSubEl').textContent=CFG.heroSub||'';
      }else{
        hero.classList.remove('show');
      }
    }

    const ads=document.getElementById('adsBanner');
    if(ads){
      if(CFG.adsOn && CFG.adImg){
        ads.classList.add('show');
        document.getElementById('adsImg').src=CFG.adImg;
        window._adLink=CFG.adLink||CFG.telegram;
      }else{
        ads.classList.remove('show');
      }
    }

    if(localStorage.getItem('rslive_events_mode_user')!=='1' && typeof CFG.eventsMode==='boolean'){
      eventsMode=CFG.eventsMode;
    }
    if(localStorage.getItem('rslive_tv_mode_user')!=='1' && typeof CFG.tvMode==='boolean'){
      tvMode=CFG.tvMode;
    }

    const _tc=parseInt(localStorage.getItem('rslive_tele_closed')||'0');
    if(CFG.telePopup!==false && CFG.popupTitle && !sessionStorage.getItem('rslive_tele_shown') && Date.now()-_tc>86400000){
      document.getElementById('telePopupTitle').textContent=CFG.popupTitle;
      document.getElementById('telePopupJoin').textContent=CFG.popupBtn||'Join Now →';
      sessionStorage.setItem('rslive_tele_shown','1');
      setTimeout(()=>{document.getElementById('telePopup')?.classList.add('open');},2500);
    }

    applyTheme();
    applySEO();
    applyModes();
    renderNotis();
  }catch(e){}
}

let all=[],cat='All',currentTab='events',matchSubPage='live',_catCache=null,visibleCount=60,currentFiltered=[],allMatches=[],categoryHomeMode=false,currentGroupFilter=null,selectedPlaylistName='All',isPlaylistLoading=true;
const VIEW_MODES=['grid','list','compact','movie'];
const VALID_VIEW_SET=new Set(VIEW_MODES);
function sanitizeView(v){
  const s=String(v||'').toLowerCase().trim();
  return VALID_VIEW_SET.has(s)?s:'grid';
}
let currentView=sanitizeView(localStorage.getItem('rslive_view')||'grid');
let categoryViews={};
try{
  const rawCV=JSON.parse(localStorage.getItem('rslive_category_views')||'{}');
  if(rawCV && typeof rawCV==='object'){
    Object.keys(rawCV).forEach(k=>{categoryViews[k]=sanitizeView(rawCV[k]);});
  }
}catch(e){}
let tvMode=(localStorage.getItem('rslive_tv_mode_user')==='1')?(localStorage.getItem('rslive_tv_mode')==='1'):!!CFG.tvMode;
let eventsMode=(localStorage.getItem('rslive_events_mode_user')==='1')?(localStorage.getItem('rslive_events_mode')!=='0'):(CFG.eventsMode!==false);

function getInitialTab(){
  try{
    const h=(location.hash||'').replace('#','').toLowerCase();
    const p=new URLSearchParams(location.search).get('tab');
    const t=(p||h||'').toLowerCase();
    if(t==='home'||t==='tv'||t==='channels') return 'home';
    if(t==='category'||t==='categories') return 'category';
  }catch(e){}
  return eventsMode ? 'events' : 'home';
}
currentTab=getInitialTab();
categoryHomeMode=(currentTab==='category');

function isSearchOpen(){return document.getElementById('searchOverlay')?.classList.contains('open')}
function getSearchQ(){return (document.getElementById('search')?.value||'').trim().toLowerCase()}
let _toastT=null;function showToast(m){
  const t=document.getElementById('toast');if(!t)return;
  const raw=String(m||'');
  const isDl=/download/i.test(raw);
  const cleanText=raw.replace(/^⬇\s*/,'').trim();
  t.innerHTML='';
  if(isDl){
    const ic=document.createElement('span');
    ic.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:7px;background:rgba(255,122,0,.18);color:var(--accent);flex-shrink:0';
    ic.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/></svg>';
    t.appendChild(ic);
  }
  const sp=document.createElement('span');
  sp.textContent=cleanText;
  t.appendChild(sp);
  t.classList.add('show');
  clearTimeout(_toastT);
  _toastT=setTimeout(()=>t.classList.remove('show'),2800);
}
function isMovieCategoryKey(key){
  const k=String(key||'').toLowerCase().trim().replace(/\s+/g,' ');
  if(!k) return false;
  return k === 'full movie';
}
function getViewContextKey(){
  if(isSearchOpen()) return 'search';
  if(currentGroupFilter==='__playlist__'){
    const k=String(window._selectedPlaylistKey||selectedPlaylistName||'playlist').toLowerCase().trim();
    return 'pl:'+k;
  }
  if(currentGroupFilter){
    return 'grp:'+String(currentGroupFilter).toLowerCase().trim();
  }
  if(currentTab==='category' && categoryHomeMode) return 'cat_home';
  return 'home_all';
}
const DEFAULT_CONTEXT_VIEWS={
  home_all:'grid',
  cat_home:'grid',
  search:'grid'
};
function getActiveViewForContext(){
  if(tvMode) return 'list';
  const key=getViewContextKey();
  const isFullMovieCtx=key.startsWith('grp:') && isMovieCategoryKey(key.slice(4));
  if(categoryViews && Object.prototype.hasOwnProperty.call(categoryViews,key)){
    const savedV=sanitizeView(categoryViews[key]);
    if(savedV==='movie' && !isFullMovieCtx) return 'grid';
    return savedV;
  }
  if(isFullMovieCtx){
    return 'movie';
  }
  if(key==='home_all'){
    const hv=sanitizeView(currentView);
    return hv==='movie'?'grid':hv;
  }
  return sanitizeView(DEFAULT_CONTEXT_VIEWS[key] || 'grid');
}
function setActiveViewForContext(nextView){
  const v=sanitizeView(nextView);
  const key=getViewContextKey();
  categoryViews[key]=v;
  try{localStorage.setItem('rslive_category_views',JSON.stringify(categoryViews));}catch(e){}
  if(key==='home_all'){
    currentView=v;
    try{localStorage.setItem('rslive_view',v);}catch(e){}
  }
  applyView(v);
}
function applyView(overrideView){
  const key=getViewContextKey();
  const isFullMovieCtx=key.startsWith('grp:') && isMovieCategoryKey(key.slice(4));
  let v=sanitizeView(overrideView||getActiveViewForContext());
  if(key==='cat_home' && v!=='grid' && v!=='list') v='grid';
  if(v==='movie' && !isFullMovieCtx) v='grid';
  document.body.classList.remove('view-grid','view-list','view-compact','view-movie');
  document.body.classList.add('view-'+v);
  document.body.setAttribute('data-view-ctx',key);
}
function applyModes(){
  document.getElementById('tvModeToggle')?.classList.toggle('on',tvMode);
  document.getElementById('eventsModeToggle')?.classList.toggle('on',eventsMode);
  const ev=document.getElementById('navEvents');
  if(ev)ev.style.display=eventsMode?'flex':'none';
  if(!eventsMode && currentTab==='events'){
    switchTab('home');
  }
  applyView();
  syncSubPageBar();
}
function getFav(){try{return JSON.parse(localStorage.getItem('rslive_fav')||'[]')}catch(e){return[]}}
function isFav(u){return getFav().some(x=>x.url===u)}
function toggleFav(ch){try{let f=getFav();if(f.some(x=>x.url===ch.url))f=f.filter(x=>x.url!==ch.url);else f.unshift({url:ch.url,name:ch.name,logo:ch.logo||'',source:ch.source||'',group:ch.group||''});localStorage.setItem('rslive_fav',JSON.stringify(f));return true}catch(e){return false}}
function getRecent(){try{return JSON.parse(localStorage.getItem('rslive_recent')||'[]')}catch(e){return[]}}
function saveRecent(ch){try{let r=getRecent().filter(x=>x.url!==ch.url);r.unshift({url:ch.url,name:ch.name,logo:ch.logo||'',source:ch.source||'',group:ch.group||''});localStorage.setItem('rslive_recent',JSON.stringify(r.slice(0,50)))}catch(e){}}
function getCustomPl(){
  try{
    const arr = JSON.parse(localStorage.getItem('rslive_custom_playlists')||'[]');
    if(!Array.isArray(arr)) return [];
    let mutated = false;
    const out = arr.map((p, i) => {
      if(!p || typeof p !== 'object') return p;
      if(!p.id){ mutated = true; return {...p, id: 'pl_' + Date.now().toString(36) + '_' + i + '_' + Math.random().toString(36).slice(2,6)}; }
      return p;
    });
    if(mutated) localStorage.setItem('rslive_custom_playlists', JSON.stringify(out));
    return out;
  }catch(e){return[]}
}
function saveCustomPl(l){
  const list = Array.isArray(l) ? l.map((p, i) => ({...p, id: (p && p.id) || ('pl_' + Date.now().toString(36) + '_' + i + '_' + Math.random().toString(36).slice(2,6))})) : [];
  localStorage.setItem('rslive_custom_playlists', JSON.stringify(list));
}
function getPlaylistKey(p, idx){
  if(p && p.id) return 'id:' + String(p.id).toLowerCase();
  const u = String((p && p.url) || '').trim().toLowerCase();
  const n = String((p && p.name) || '').trim().toLowerCase();
  return 'pl:' + (idx != null ? idx : 0) + ':' + u + ':' + n;
}

let _backNavStack = [];
let _handlingPopState = false;
function registerBackHandler(key, closeFn){
  _backNavStack = _backNavStack.filter(item => item.key !== key);
  _backNavStack.push({ key, closeFn });
  if(_handlingPopState && history.state?.rsliveBack) return;
  try{ history.pushState({ rsliveBack: key, ts: Date.now() }, '', '#v'); }catch(e){}
}
function unregisterBackHandler(key){
  _backNavStack = _backNavStack.filter(item => item.key !== key);
}
function pushBackState(t){
  registerBackHandler(t || ('state_' + Date.now()), () => {
    if(currentGroupFilter){
      currentGroupFilter = null;
      selectedPlaylistName = 'All';
      categoryHomeMode = true;
      currentTab = 'category';
      document.querySelectorAll('.bnav').forEach(b => b.classList.remove('active'));
      document.getElementById('navCategory')?.classList.add('active');
      renderGrid(true);
      const sa = document.getElementById('scrollArea');
      if(sa) sa.scrollTop = 0;
      window.scrollTo({ top: 0 });
    }
  });
}

function syncCtxHeaderBar(){
  const bar=document.getElementById('ctxHeaderBar');
  if(!bar) return;
  const titleEl=document.getElementById('ctxTitle');
  const backBtn=document.getElementById('ctxBackBtn');
  const key=getViewContextKey();
  const isFullMovieCtx=key.startsWith('grp:') && isMovieCategoryKey(key.slice(4));
  let title='All Channels';
  let showBack=false;
  if(currentGroupFilter){
    showBack=true;
    if(currentGroupFilter==='__fav__') title='Favorites';
    else if(currentGroupFilter==='__recent__') title='Recent';
    else if(currentGroupFilter==='__playlist__') title=selectedPlaylistName||'My Playlist';
    else title=currentGroupFilter;
  }else if(currentTab==='category' && categoryHomeMode){
    title='Live TV';
  }
  if(titleEl) titleEl.textContent=title;
  if(backBtn) backBtn.style.display=showBack?'flex':'none';
  const allowed=(key==='cat_home')?['grid','list']:(isFullMovieCtx?VIEW_MODES:['grid','list','compact']);
  const cur=getActiveViewForContext();
  bar.querySelectorAll('.ctx-vbtn').forEach(btn=>{
    const m=btn.getAttribute('data-view');
    const ok=allowed.includes(m);
    btn.style.display=ok?'flex':'none';
    btn.classList.toggle('active', m===cur);
  });
}
function syncSubPageBar(){
  const bar=document.getElementById('subPageBar');
  const isEv=(currentTab==='events')&&eventsMode&&(CFG.showLiveSec!==false)&&!isSearchOpen();
  const isEvTab=(currentTab==='events' && eventsMode);
  document.body.classList.toggle('tab-events', isEvTab);
  document.body.classList.toggle('tab-home', currentTab==='home' || (!!currentGroupFilter && currentTab!=='events'));
  document.body.classList.toggle('tab-category', currentTab==='category' && !currentGroupFilter);
  const vBtn=document.getElementById('viewBtn');
  if(vBtn){vBtn.style.display='flex';vBtn.disabled=false;vBtn.setAttribute('aria-disabled','false');}
  document.body.classList.toggle('ev-alt', localStorage.getItem('rslive_event_view2')==='big');
  if(currentTab!=='events'){
    const isMovies=!!currentGroupFilter && /full\s*-?\s*movie/i.test(currentGroupFilter);
    document.getElementById('navMovies')?.classList.toggle('active',isMovies);
    document.getElementById('navCategory')?.classList.toggle('active',!isMovies);
    const back=document.getElementById('ctxBackBtn');
    if(isMovies && back) back.style.display='none';
  }
  syncCtxHeaderBar();
  if(!bar)return;
  bar.classList.toggle('show',isEv);
  document.getElementById('subPageLive')?.classList.toggle('active',matchSubPage==='live');
  document.getElementById('subPageUpcoming')?.classList.toggle('active',matchSubPage==='upcoming');
}
function switchMatchSubPage(page){
  matchSubPage=(page==='upcoming')?'upcoming':'live';
  syncSubPageBar();
  renderMatches(true);
  const sa=document.getElementById('scrollArea');
  if(sa)sa.scrollTop=0;
  window.scrollTo({top:0});
}

function movieGroupName(){
  const g=getGroupCounts().find(x=>/full\s*-?\s*movie/i.test(x.name));
  return g?g.name:'Full Movie';
}
function openMovies(){
  switchTab('home');
  currentGroupFilter=movieGroupName();
  categoryHomeMode=false;
  syncSubPageBar();
  renderGrid(true);
}
window.openMovies=openMovies;
function switchTab(tab,keepSearch=false){
  document.getElementById('settingsOverlay')?.classList.remove('open');
  document.getElementById('aboutOverlay')?.classList.remove('open');
  if(isSearchOpen()){
    document.getElementById('searchOverlay').classList.remove('open');
    document.body.classList.remove('search-open');
    document.getElementById('search').value='';
    applyView();
  const cb=document.getElementById('searchCountBar');if(cb)cb.style.display='none';
  }
  if(tab==='events'&&!eventsMode){tab='home';}
  currentTab=tab;
  categoryHomeMode=(tab==='category');
  if(tab==='category') currentGroupFilter=null;
  if(tab==='home'){
    currentGroupFilter=null;
    cat='All';
    window._selectedPlaylistKey=null;
    window._selectedPlaylistNameKey=null;
    window._activePlaylistId='';
  }else if(tab!=='category' && currentGroupFilter!=='__playlist__'){
    currentGroupFilter=null;
  }
  if(!keepSearch){
    document.getElementById('search').value='';
    const cb2=document.getElementById('searchCountBar');if(cb2)cb2.style.display='none';
  }
  document.querySelectorAll('.bnav').forEach(b=>b.classList.remove('active'));
  const btn=tab==='events'?document.getElementById('navEvents'):tab==='home'?document.getElementById('navCategory'):document.getElementById('navCategory');
  if(btn)btn.classList.add('active');
  if(tab==='home'){ cat='All'; }
  const gridEl=document.getElementById('grid');
  if(gridEl)gridEl.style.display=tab==='events'?'none':'grid';
  syncSubPageBar();
  renderGrid(true);
  renderMatches(true);
  const sa=document.getElementById('scrollArea');if(sa)sa.scrollTop=0;
  window.scrollTo({top:0});
}

function normName(s){return String(s||'').toLowerCase().trim().replace(/\s+/g,' ')}
function cleanGroupName(g){return String(g||'General').trim()||'General'}
function isGenericGroup(g){const n=normName(g);return !n||['general','all','undefined','live tv','tv'].includes(n)}
function parseSportsTime(s){
  if(!s) return '';
  s = String(s).trim();
  try{
    const isoAmPm = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[T\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if(isoAmPm){
      const y = parseInt(isoAmPm[1], 10);
      const mo = parseInt(isoAmPm[2], 10) - 1;
      const d = parseInt(isoAmPm[3], 10);
      let h = parseInt(isoAmPm[4], 10);
      const mi = parseInt(isoAmPm[5], 10);
      const sec = parseInt(isoAmPm[6] || '0', 10);
      const ap = (isoAmPm[7] || '').toUpperCase();
      if(ap === 'PM' && h < 12) h += 12;
      if(ap === 'AM' && h === 12) h = 0;
      const dt = new Date(y, mo, d, h, mi, sec);
      if(!isNaN(dt.getTime())) return dt.toISOString();
    }
    const mm = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if(mm){
      const d = parseInt(mm[1], 10);
      const mo = parseInt(mm[2], 10) - 1;
      const y = parseInt(mm[3], 10);
      let h = parseInt(mm[4], 10);
      const mi = parseInt(mm[5], 10);
      const sec = parseInt(mm[6] || '0', 10);
      const ap = (mm[7] || '').toUpperCase();
      if(ap === 'PM' && h < 12) h += 12;
      if(ap === 'AM' && h === 12) h = 0;
      const dt = new Date(y, mo, d, h, mi, sec);
      if(!isNaN(dt.getTime())) return dt.toISOString();
    }
    const dt = new Date(s);
    if(!isNaN(dt.getTime())) return dt.toISOString();
  }catch(e){}
  return '';
}
function pickLogoUrl(obj, keys){
  if(!obj || typeof obj !== 'object') return '';
  for(const k of keys){
    const val = obj[k];
    if(typeof val === 'string' && val.trim().startsWith('http')){
      return val.trim();
    }
  }
  return '';
}
function normalizeMatch(r){
  if(!r||typeof r!=='object') return null;
  const m={...r};
  const info=r.eventInfo||r.eventinfo||r.info||{};
  m.name=String(r.event_name||info.eventName||info.event_name||r.name||r.title||r.match||'').trim();
  m.eventTitle=String(info.eventName||info.event_name||r.eventName||info.tournament||info.league||r.tournament||info.league||'').trim();
  if(!m.name && !m.eventTitle) return null;
  if(!m.name) m.name=m.eventTitle;
  m.teamA=String(info.teamA||r.teamA||r.team1||r.homeTeam||r.team1_name||'').trim();
  m.teamB=String(info.teamB||r.teamB||r.team2||r.awayTeam||r.team2_name||'').trim();
  if(!m.teamA||!m.teamB){
    const p=m.name.split(/\s+(?:vs\.?|v\.?|versus)\s+/i);
    if(p.length>=2){ if(!m.teamA) m.teamA=p[0].trim(); if(!m.teamB) m.teamB=p.slice(1).join(' vs ').trim(); }
  }
  if(!m.teamA) m.teamA=m.name;
  if(!m.teamB) m.teamB='';
  const logoKeysA=['teamAFlag','teamA_flag','teamA_logo','teamALogo','team1_logo','team1Logo','team1_flag','team1Flag','team1Badge','team1_badge','logoA','logo1','homeLogo','home_logo','homeBadge','home_badge','strTeamBadge','badge1','badgeA','flag1','flagA'];
  const logoKeysB=['teamBFlag','teamB_flag','teamB_logo','teamBLogo','team2_logo','team2Logo','team2_flag','team2Flag','team2Badge','team2_badge','logoB','logo2','awayLogo','away_logo','awayBadge','away_badge','strTeam2Badge','badge2','badgeB','flag2','flagB'];
  m.teamALogo=pickLogoUrl(info,logoKeysA)||pickLogoUrl(r,logoKeysA)||pickLogoUrl(r.team1||r.home,{logo:['logo','flag','badge','img','image','url']});
  m.teamBLogo=pickLogoUrl(info,logoKeysB)||pickLogoUrl(r,logoKeysB)||pickLogoUrl(r.team2||r.away,{logo:['logo','flag','badge','img','image','url']});
  m.matchType=r.Category||r.category||r.matchType||info.category||'Cricket';
  m.category=m.matchType;
  m.venue=String(r.venue||info.venue||r.stadium||'').trim();
  let rawStart=info.startTime||r.startTime||r.start_time||r.start||r.date||r.time||'';
  m.startTime=parseSportsTime(rawStart);
  let rawEnd=r.endTime||r.end_time||r.end||'';
  if(rawEnd) m.endTime=parseSportsTime(rawEnd);
  else if(m.startTime) m.endTime=new Date(new Date(m.startTime).getTime()+4*3600000).toISOString();
  else m.endTime='';
  const streams=Array.isArray(r.streams)?r.streams:[];
  const good=streams.find(s=>s&&(s.stream_url||s.url||s.src)&&String(s.stream_url||s.url||s.src).trim().startsWith('http'));
  m.streams=streams.filter(s=>s&&(s.stream_url||s.url||s.src)&&String(s.stream_url||s.url||s.src).trim());
  m.url=String((good&&(good.stream_url||good.url||good.src))||r.url||r.stream_url||'').trim();
  if(good){ m.streamReferer=good.referer||''; m.streamUA=good.user_agent||good.userAgent||''; m.streamName=good.channel_name||good.name||''; }
  m.status=String(r.status||'').toUpperCase();
  m.hasValidTime=Boolean(m.startTime)&&Number.isFinite(Date.parse(m.startTime));
  m.hasStreams=m.streams.length>0||Boolean(m.url);
  return m;
}
function getMatchState(m){
  const now=Date.now();
  const s=Date.parse(m.startTime||'');
  const e=Date.parse(m.endTime||'');
  if(!Number.isFinite(s)||s<=0) return 'invalid';
  if(m.status==='LIVE'&&m.hasStreams) return 'live';
  if(Number.isFinite(e)&&e>0&&now>=e) return 'expired';
  if(now<s) return 'upcoming';
  return m.hasStreams ? 'live' : 'expired';
}
function getBadgeInfo(m,state){if(state==='live')return{txt:'LIVE',cls:'live'};const t=Date.parse(m.startTime||'');if(!Number.isFinite(t))return{txt:'UPCOMING',cls:'upcoming'};const diff=t-Date.now();const now=new Date();const st=new Date(t);if(diff<=3600000&&diff>=0)return{txt:'STARTING SOON',cls:'soon'};if(now.toDateString()===st.toDateString())return{txt:'TODAY',cls:'today'};const tm=new Date(now);tm.setDate(now.getDate()+1);if(tm.toDateString()===st.toDateString())return{txt:'TOMORROW',cls:'tomorrow'};return{txt:'UPCOMING',cls:'upcoming'}}
function fmtMatchTime(v){const d=new Date(v);if(!Number.isFinite(d.getTime()))return 'Time Not Set';return d.toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true})}
function matchCountdown(m){const t=Date.parse(m.startTime||'');if(!Number.isFinite(t))return'';let sec=Math.max(0,Math.floor((t-Date.now())/1000));const d=Math.floor(sec/86400);sec%=86400;const h=Math.floor(sec/3600);sec%=3600;const mi=Math.floor(sec/60);sec%=60;return((d?d+'d ':'')+String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0')+':'+String(sec).padStart(2,'0'))}
function getSportInfo(m){const t=String((m.matchType||'')+' '+(m.category||'')+' '+(m.name||'')).toLowerCase();if(t.includes('football')||t.includes('soccer'))return{ico:'⚽',label:'Football'};if(t.includes('tennis'))return{ico:'🎾',label:'Tennis'};if(t.includes('basketball'))return{ico:'🏀',label:'Basketball'};if(t.includes('hockey'))return{ico:'🏑',label:'Hockey'};if(t.includes('boxing')||t.includes('wwe')||t.includes('smack'))return{ico:'🥊',label:'Boxing'};return{ico:'🏏',label:'Cricket'}}
function formatEventLabel(m){
  const sp=getSportInfo(m);
  let raw=String(m.matchType||m.category||'').replace(/cricket\s*\|\s*/i,'').replace(/football\s*\|\s*/i,'').trim();
  const base=sp.label.toLowerCase();
  if(!raw || normName(raw)===base || normName(raw)==='other' || normName(raw)==='live sports' || normName(raw)==='sports'){
    return sp.label;
  }
  if(normName(raw).includes(base)){
    return raw;
  }
  return sp.label+' • '+raw;
}
function getInitials(name){
  const clean=String(name||'TM').replace(/[^a-zA-Z0-9\s]/g,'').trim();
  if(!clean) return 'TM';
  const words=clean.split(/\s+/);
  if(words.length>=2) return (words[0][0]+words[1][0]).toUpperCase();
  return clean.slice(0,2).toUpperCase();
}
const _TEAM_LOGO_CACHE = {};
function normalizeLogoSrc(url){
  let u = String(url||'').trim();
  if(!u) return '';
  if(u.startsWith('//')) u = 'https:' + u;
  else if(u.startsWith('http://')) u = 'https://' + u.slice(7);
  return u;
}
function resolveTeamLogoAsync(teamName, onFound){
  const key = normName(teamName);
  if(!key || key.length < 2) return;
  if(_TEAM_LOGO_CACHE[key]){
    if(_TEAM_LOGO_CACHE[key] !== '__NONE__') onFound(_TEAM_LOGO_CACHE[key]);
    return;
  }
  fetchWithTimeout('https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=' + encodeURIComponent(teamName.trim()), 4500)
    .then(r => r.json())
    .then(d => {
      const t = Array.isArray(d?.teams) && d.teams[0];
      const badge = normalizeLogoSrc(t?.strTeamBadge || t?.strTeamLogo || '');
      _TEAM_LOGO_CACHE[key] = badge || '__NONE__';
      if(badge) onFound(badge);
    })
    .catch(() => {
      _TEAM_LOGO_CACHE[key] = '__NONE__';
    });
}
function teamNode(name,logo){
  const w=document.createElement('div');
  w.className='match-team';
  const ln=name||'Team';
  const box=document.createElement('div');
  box.className='team-logo-wrap';
  const fb=document.createElement('div');
  fb.className='team-fallback';
  fb.textContent=getInitials(ln);
  box.appendChild(fb);
  const attachImg = (srcUrl) => {
    const cleanUrl = normalizeLogoSrc(srcUrl);
    if(!cleanUrl) return;
    let img = box.querySelector('img');
    if(!img){
      img = document.createElement('img');
      img.alt = ln;
      img.referrerPolicy = 'no-referrer';
      img.style.display = 'none';
      box.appendChild(img);
    }
    img.dataset.origSrc = cleanUrl;
    delete img.dataset.proxied;
    img.onload = function(){
      if(this.naturalWidth > 0){
        fb.style.display = 'none';
        this.style.display = 'block';
      }
    };
    img.onerror = function(){
      if(!this.dataset.proxied){
        this.dataset.proxied = '1';
        this.src = 'https://wsrv.nl/?url=' + encodeURIComponent(this.dataset.origSrc) + '&w=92&h=92&fit=contain';
        return;
      }
      this.remove();
      fb.style.display = 'flex';
      resolveTeamLogoAsync(ln, (foundBadge) => {
        if(!box.querySelector('img')){
          const fImg = document.createElement('img');
          fImg.alt = ln;
          fImg.referrerPolicy = 'no-referrer';
          fImg.onload = function(){
            if(this.naturalWidth > 0){
              fb.style.display = 'none';
              this.style.display = 'block';
            }
          };
          fImg.onerror = function(){ this.remove(); fb.style.display = 'flex'; };
          fImg.src = 'https://wsrv.nl/?url=' + encodeURIComponent(foundBadge) + '&w=92&h=92&fit=contain';
          box.appendChild(fImg);
        }
      });
    };
    img.src = cleanUrl;
  };
  if(logo){
    attachImg(logo);
  }else{
    resolveTeamLogoAsync(ln, (foundBadge) => {
      if(!box.querySelector('img')) attachImg(foundBadge);
    });
  }
  const lb=document.createElement('b');
  lb.textContent=ln;
  w.append(box,lb);
  return w;
}
function openMatch(m,idx){
  if(!m.url){document.getElementById('search').value=m.teamA||m.name;switchTab('home');renderGrid(true);showToast('Search: '+(m.teamA||m.name));return;}
  try{localStorage.setItem('rslive_sports_match',JSON.stringify({name:m.name,streams:m.streams||[{stream_url:m.url}],savedAt:Date.now()}))}catch(e){}
  let s0 = (Array.isArray(m.streams) && m.streams[0]) ? m.streams[0] : {};
  let drmObj = { drm: s0.drm || m.drm || '', license: s0.license || m.license || '', keyId: s0.keyId || s0.kid || m.keyId || m.kid || '', key: s0.key || s0.k || m.key || m.k || '', token: s0.token || m.token || '', headers: s0.headers || m.headers || '' };
  if(drmObj.keyId && drmObj.keyId.includes(':') && !drmObj.key){ let parts=drmObj.keyId.split(':'); drmObj.keyId=parts[0]; drmObj.key=parts[1]; }
  const p=new URLSearchParams({url:m.url,name:m.name,src:'Live Sports',group:m.matchType||m.category||'Sports',serial:String((idx||0)+1),fs:CFG.fullBtn===false?'0':'1',autoplay:CFG.autoPlay===false?'0':'1',quality:String(CFG.quality||'auto'),water:CFG.waterMark===false?'0':'1',waterText:CFG.waterText||'RS LIVE GO'});
  if(drmObj.drm) p.set('drm',drmObj.drm);
  if(drmObj.license) p.set('license',drmObj.license);
  if(drmObj.keyId) p.set('keyId',drmObj.keyId);
  if(drmObj.key) p.set('key',drmObj.key);
  if(drmObj.token) p.set('token',drmObj.token);
  if(drmObj.headers) p.set('headers',drmObj.headers);
  openPlayer('player.html?'+p.toString());
}
function openCh(u,n,s,g,serial){
  if(!u){showToast('Stream link not available');return;}
  const ch=all.find(x=>x.url===u)||{};
  saveRecent({url:u,name:n,logo:ch.logo||'',source:s,group:g});
  const params=new URLSearchParams({url:u,name:n,src:s,group:g,serial:String(serial||1),fs:CFG.fullBtn===false?'0':'1',autoplay:CFG.autoPlay===false?'0':'1',quality:String(CFG.quality||'auto'),water:CFG.waterMark===false?'0':'1',waterText:CFG.waterText||'RS LIVE GO'});
  if(ch.drm)params.set('drm',ch.drm);
  if(ch.license)params.set('license',ch.license);
  if(ch.keyId)params.set('keyId',ch.keyId);
  if(ch.key)params.set('key',ch.key);
  if(ch.token)params.set('token',ch.token);
  if(ch.headers)params.set('headers',ch.headers);
  openPlayer('player.html?'+params.toString());
}
let _autoMatchesCache=[];
const EXTRA_WORKERS=[
  'https://fmatch.sportsplayapi.workers.dev/',
  'https://matchs.binedonplay.workers.dev/'
];
async function fetchMatchList(url){
  const r=await fetchWithTimeout(url+'?t='+Date.now(),8000);
  const d=await r.json();
  const list=Array.isArray(d)?d:(d.matches||d.data||d.events||d.sports);
  if(!Array.isArray(list)) throw new Error('No match list');
  return list;
}
async function fetchExtraMatches(){
  const results=await Promise.allSettled(EXTRA_WORKERS.map(base=>
    fetchMatchList(base).catch(()=>fetchMatchList(base+'sports'))
  ));
  return results.flatMap(x=>x.status==='fulfilled'?x.value:[]);
}
async function fetchAutoMatches(){
  const cloud=window._workerAutoMatches;
  const main=(Array.isArray(cloud)&&cloud.length)?Promise.resolve(cloud):fetchMatchList(SPORTS_DATA_URL);
  const [first,extra]=await Promise.all([main.catch(()=>[]),fetchExtraMatches()]);
  const list=[...first,...extra].map(normalizeMatch).filter(Boolean);
  if(list.length) _autoMatchesCache=list;
  return _autoMatchesCache;
}
let matchesLoading=false,matchesLoadingPromise=null;
// প্রতিটি উৎসের শেষ পাওয়া তালিকা ফোনে সেভ থাকে
const MATCH_CACHE_KEY='rslive_matches_v1';
let _matchSrc={};
try{
  const c=JSON.parse(localStorage.getItem(MATCH_CACHE_KEY)||'null');
  if(c&&Date.now()-c.t<86400000&&c.src) _matchSrc=c.src;
}catch(e){}
function setMatchSource(key,list){
  _matchSrc[key]=list;
  try{localStorage.setItem(MATCH_CACHE_KEY,JSON.stringify({t:Date.now(),src:_matchSrc}))}catch(e){}
  showMatchSources();
}
function showMatchSources(){
  const manual=(_matchSrc.manual||[]).map(normalizeMatch).filter(Boolean);
  const auto=['main',...EXTRA_WORKERS].flatMap(k=>_matchSrc[k]||[]).map(normalizeMatch).filter(Boolean);
  const merged=mergeMatchLists(manual,auto);
  if(merged.length){ allMatches=merged; renderMatches(false); }
}
async function loadMatches(force=false){
  if(matchesLoadingPromise&&!force)return matchesLoadingPromise;
  matchesLoadingPromise=(async()=>{
    try{
      matchesLoading=true;
      showMatchSources();
      renderMatches(false);
      // বাড়তি Worker সেটিংসের জন্য অপেক্ষা না করে সাথে সাথে শুরু হয়
      const extra=EXTRA_WORKERS.map(base=>
        fetchMatchList(base).catch(()=>fetchMatchList(base+'sports'))
          .then(list=>setMatchSource(base,list)).catch(()=>{}));
      const main=loadCloudConfig(force).then(async ok=>{
        applyCloudUI();
        if(ok) setMatchSource('manual',window._cloudMatches||[]);
        const cloud=window._workerAutoMatches;
        setMatchSource('main',(Array.isArray(cloud)&&cloud.length)?cloud:await fetchMatchList(SPORTS_DATA_URL));
      }).catch(()=>{});
      await Promise.all([main,...extra]);
    }catch(e){}
    finally{ matchesLoading=false; renderMatches(false); matchesLoadingPromise=null; }
  })();
  return matchesLoadingPromise;
}
function mergeMatchLists(manual,auto){
      let merged=[];
      const isDuplicateMatch=(a,b)=>{
        if(!a||!b) return false;
        if(normName(a.name)&&normName(a.name)===normName(b.name)) return true;
        const cleanLogo = u => normalizeLogoSrc(u).split('?')[0].toLowerCase().trim();
        const aLogoA=cleanLogo(a.teamALogo), aLogoB=cleanLogo(a.teamBLogo);
        const bLogoA=cleanLogo(b.teamALogo), bLogoB=cleanLogo(b.teamBLogo);
        const sameLogos = aLogoA && aLogoB && bLogoA && bLogoB && (
          (aLogoA===bLogoA && aLogoB===bLogoB) ||
          (aLogoA===bLogoB && aLogoB===bLogoA)
        );
        const ta=Date.parse(a.startTime||''), tb=Date.parse(b.startTime||'');
        const closeTime = Number.isFinite(ta) && Number.isFinite(tb) && Math.abs(ta-tb) <= 2*3600000;
        const sameEvent = normName(a.eventTitle) && normName(a.eventTitle)===normName(b.eventTitle);
        const sameSport = normName(getSportInfo(a).label) === normName(getSportInfo(b).label);
        if(sameLogos && (closeTime || sameEvent)) return true;
        if(sameEvent && closeTime && sameSport) return true;
        const initMatch = (n1, n2) => {
          const s1 = normName(n1).replace(/[^a-z0-9]/g,'');
          const s2 = normName(n2).replace(/[^a-z0-9]/g,'');
          if(!s1 || !s2) return false;
          if(s1 === s2 || s1.includes(s2) || s2.includes(s1)) return true;
          const i1 = getInitials(n1).toLowerCase(), i2 = getInitials(n2).toLowerCase();
          return (s1.length<=4 && s2.startsWith(s1)) || (s2.length<=4 && s1.startsWith(s2)) || (i1 && i1===i2);
        };
        const sameTeams = (initMatch(a.teamA, b.teamA) && initMatch(a.teamB, b.teamB)) ||
                          (initMatch(a.teamA, b.teamB) && initMatch(a.teamB, b.teamA));
        if(sameTeams && closeTime) return true;
        return false;
      };
      [...manual, ...auto].forEach(m=>{
        const idx=merged.findIndex(x=>isDuplicateMatch(x,m));
        if(idx===-1){
          merged.push(m);
        }else{
          const cur=merged[idx];
          const mLen=(String(m.teamA||'').length + String(m.teamB||'').length);
          const cLen=(String(cur.teamA||'').length + String(cur.teamB||'').length);
          const mergedStreams=[...(Array.isArray(cur.streams)?cur.streams:[]), ...(Array.isArray(m.streams)?m.streams:[])];
          const seenUrl=new Set();
          const uniqueStreams=mergedStreams.filter(s=>{
            const u=String(s?.stream_url||s?.url||s?.src||'').trim();
            if(!u||seenUrl.has(u)) return false;
            seenUrl.add(u); return true;
          });
          if((!cur.url && m.url) || (mLen > cLen && (m.url || !cur.url))){
            merged[idx]={...cur, ...m, streams:uniqueStreams, url:m.url||cur.url, teamALogo:cur.teamALogo||m.teamALogo, teamBLogo:cur.teamBLogo||m.teamBLogo};
          }else{
            cur.streams=uniqueStreams;
            if(!cur.url && m.url) cur.url=m.url;
            if(!cur.teamALogo && m.teamALogo) cur.teamALogo=m.teamALogo;
            if(!cur.teamBLogo && m.teamBLogo) cur.teamBLogo=m.teamBLogo;
            if(!cur.startTime && m.startTime) cur.startTime=m.startTime;
          }
        }
      });
      return merged;
}

let currentSportFilter = 'all';
let currentTimeFilter = 'all';

function getSportCircleGlyph(key, ico){
  const map = {
    all: 'ALL',
    cricket: '🏏',
    football: '⚽',
    basketball: '🏀',
    hockey: '🏑',
    tennis: '🎾',
    boxing: '🥊'
  };
  return map[key] || ico || '🏅';
}

function getMatchDayBucket(m){
  const state = getMatchState(m);
  if(state === 'live') return 'live';
  const ts = Date.parse(m.startTime || '');
  if(!Number.isFinite(ts)) return 'upcoming';
  const now = new Date();
  const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
  const tomorrowEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 23, 59, 59, 999).getTime();
  if(ts <= todayEnd) return 'today';
  if(ts <= tomorrowEnd) return 'tomorrow';
  return 'upcoming';
}

function renderSportFilterBar(sourceList){
  const bar = document.getElementById('sportFilterBar');
  if(!bar) return;
  const list = Array.isArray(sourceList) ? sourceList : [];
  const counts = new Map();
  list.forEach(m => {
    const sp = getSportInfo(m);
    const key = sp.label.toLowerCase();
    if(!counts.has(key)){
      counts.set(key, { key, label: sp.label, ico: sp.ico, count: 0 });
    }
    counts.get(key).count++;
  });
  const sports = [...counts.values()].sort((a, b) => {
    const pri = { cricket: 0, football: 1, basketball: 2, hockey: 3, tennis: 4, boxing: 5 };
    const pa = pri[a.key] !== undefined ? pri[a.key] : 99;
    const pb = pri[b.key] !== undefined ? pri[b.key] : 99;
    if(pa !== pb) return pa - pb;
    return b.count - a.count;
  });
  if(currentSportFilter !== 'all' && !counts.has(currentSportFilter)){
    currentSportFilter = 'all';
  }
  bar.replaceChildren();
  const makeCircleItem = (key, ico, label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sport-icon-item' + (currentSportFilter === key ? ' active' : '');
    btn.setAttribute('data-sport', key);
    const circle = document.createElement('span');
    circle.className = 'sport-circle';
    const glyph = document.createElement('span');
    glyph.className = 'sport-circle-glyph';
    if(key === 'all') glyph.textContent = '⚡';
    else glyph.textContent = getSportCircleGlyph(key, ico);
    circle.appendChild(glyph);
    const lbl = document.createElement('span');
    lbl.className = 'sport-label';
    lbl.textContent = label;
    btn.append(circle, lbl);
    btn.addEventListener('click', () => {
      currentSportFilter = key;
      renderMatches(true);
    });
    return btn;
  };
  bar.appendChild(makeCircleItem('all', '', 'All'));
  sports.filter(s => !/movie/i.test(s.key)).forEach(s => bar.appendChild(makeCircleItem(s.key, s.ico, s.label)));
}

function renderTimeFilterBar(sportFilteredList){
  const bar = document.getElementById('timeFilterBar');
  if(!bar) return;
  const list = Array.isArray(sportFilteredList) ? sportFilteredList : [];
  const allCount = list.length;
  const liveCount = list.filter(m => getMatchState(m) === 'live').length;
  const todayCount = list.filter(m => {
    const b = getMatchDayBucket(m);
    return b === 'live' || b === 'today';
  }).length;
  const tomorrowCount = list.filter(m => getMatchDayBucket(m) === 'tomorrow').length;
  const upcomingCount = list.filter(m => getMatchState(m) !== 'live').length;

  const pills = [
    { key: 'all', label: 'All (' + allCount + ')' },
    { key: 'live', label: 'Live now (' + liveCount + ')' },
    { key: 'today', label: "Today's (" + todayCount + ')' },
    { key: 'tomorrow', label: 'Tomorrow (' + tomorrowCount + ')' },
    { key: 'upcoming', label: 'Upcoming (' + upcomingCount + ')' }
  ];

  bar.replaceChildren();
  pills.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'time-pill' + (currentTimeFilter === p.key ? ' active' : '');
    btn.setAttribute('data-time', p.key);
    btn.textContent = p.label;
    btn.addEventListener('click', () => {
      currentTimeFilter = p.key;
      matchSubPage = (p.key === 'upcoming' || p.key === 'tomorrow') ? 'upcoming' : 'live';
      renderMatches(true);
    });
    bar.appendChild(btn);
  });
}

let _lastMatchSig = '';
function updateMatchCountdownsOnly(){
  document.querySelectorAll('.match-countdown[data-start]').forEach(el=>{
    const startTs = Number(el.getAttribute('data-start') || '0');
    if(!Number.isFinite(startTs) || startTs <= 0) return;
    let sec = Math.max(0, Math.floor((startTs - Date.now()) / 1000));
    const d = Math.floor(sec / 86400); sec %= 86400;
    const h = Math.floor(sec / 3600); sec %= 3600;
    const mi = Math.floor(sec / 60); sec %= 60;
    const txt = (d ? d + 'd ' : '') + String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
    el.innerHTML = '<small>STARTS IN</small>' + txt;
  });
}

function renderMatches(forceRebuild = false){
  const sec=document.getElementById('matchesSection');
  const grid=document.getElementById('matchesGrid');
  const he=document.getElementById('homeEmpty');
  if(!sec||!grid)return;
  syncSubPageBar();
  if(isSearchOpen()){sec.style.display='none';if(he)he.style.display='none';grid.replaceChildren();_lastMatchSig='';return}

  const activeMatches=allMatches.map(normalizeMatch).filter(Boolean).filter(m=>{const st=getMatchState(m);return st==='live'||st==='upcoming';});
  const liveList=activeMatches.filter(m=>getMatchState(m)==='live');
  const upcomingList=activeMatches.filter(m=>getMatchState(m)!=='live').sort((a,b)=>(Date.parse(a.startTime||'')||0)-(Date.parse(b.startTime||'')||0));
  const combinedPool=[...liveList, ...upcomingList];

  const liveCntEl=document.getElementById('livePageCount');
  const upCntEl=document.getElementById('upcomingPageCount');
  if(liveCntEl)liveCntEl.textContent=String(liveList.length);
  if(upCntEl)upCntEl.textContent=String(upcomingList.length);

  renderSportFilterBar(combinedPool);

  let sportPool=combinedPool;
  if(currentSportFilter && currentSportFilter !== 'all'){
    sportPool = sportPool.filter(m => getSportInfo(m).label.toLowerCase() === currentSportFilter);
  }

  renderTimeFilterBar(sportPool);

  let vis = sportPool;
  if(currentTimeFilter === 'live'){
    vis = sportPool.filter(m => getMatchState(m) === 'live');
  }else if(currentTimeFilter === 'today'){
    vis = sportPool.filter(m => {
      const b = getMatchDayBucket(m);
      return b === 'live' || b === 'today';
    });
  }else if(currentTimeFilter === 'tomorrow'){
    vis = sportPool.filter(m => getMatchDayBucket(m) === 'tomorrow');
  }else if(currentTimeFilter === 'upcoming'){
    vis = sportPool.filter(m => getMatchState(m) !== 'live');
  }

  const show=(currentTab==='events')&&eventsMode&&(CFG.showLiveSec!==false);
  sec.style.display=show?'block':'none';
  if(he)he.style.display='none';

  if(!show)return;

  const sig = currentTimeFilter + '|' + currentSportFilter + '|' + (matchesLoading && !activeMatches.length) + '|' + JSON.stringify(vis.map(m => [m, getMatchState(m)]));
  if(sig === _lastMatchSig && grid.children.length > 0){
    updateMatchCountdownsOnly();
    return;
  }
  _lastMatchSig = sig;

  if(matchesLoading&&!activeMatches.length){
    grid.innerHTML='<div style="padding:20px;text-align:center;color:#9AA6B8;background:#11161D;border:1px solid #222A35;border-radius:16px">Loading matches...</div>';
    return;
  }
  if(!vis.length){
    const emptyMap = {
      live: ['No Live Matches Right Now', 'Check All or Upcoming filter to see scheduled matches.'],
      today: ["No Matches Left Today", 'Check Tomorrow or Upcoming filter for upcoming schedules.'],
      tomorrow: ['No Matches Scheduled For Tomorrow', 'Check All or Upcoming filter to see other matches.'],
      upcoming: ['No Upcoming Matches Right Now', 'Check Live now or All filter to see active streams.'],
      all: ['No Matches Available Right Now', 'Check back later for live & upcoming sports events.']
    };
    const [emTitle, emSub] = emptyMap[currentTimeFilter] || emptyMap.all;
    grid.innerHTML='<div class="subpage-empty"><b>'+emTitle+'</b><span>'+emSub+'</span></div>';
    return;
  }
  grid.replaceChildren();
  vis.forEach((m,idx)=>{
    const state=getMatchState(m);
    const card=document.createElement('article');
    card.className='match-card sp-'+getSportInfo(m).label.toLowerCase().replace(/[^a-z]/g,'')+(state==='live'?' is-live':'');
    card.tabIndex=0;
    card.addEventListener('click',()=>{if(state==='live'&&m.url)openMatch(m,idx)});
    const top=document.createElement('div');
    top.className='match-top';
    const topLeft=document.createElement('div');
    topLeft.className='match-top-left';
    const sp=getSportInfo(m);
    const se=document.createElement('span');
    se.className='sport-badge';
    se.innerHTML='<span>'+sp.ico+'</span><span>'+sp.label+'</span>';
    topLeft.appendChild(se);
    const subEventName=(m.eventTitle||'').trim();
    if(subEventName){
      const sep=document.createElement('span');
      sep.style.cssText='color:#475569;font-size:10px;flex-shrink:0';
      sep.textContent='•';
      const eventTitle=document.createElement('span');
      eventTitle.className='match-event-title';
      eventTitle.textContent=subEventName;
      topLeft.append(sep,eventTitle);
    }
    const bi=getBadgeInfo(m,state);
    const badge=document.createElement('span');
    badge.className='match-badge '+bi.cls;
    if(state==='live'){
      const dot=document.createElement('span');
      dot.className='live-dot';
      const txt=document.createElement('span');
      txt.textContent=bi.txt;
      badge.append(dot,txt);
    }else{
      badge.textContent=bi.txt;
    }
    top.append(topLeft,badge);
    const teams=document.createElement('div');
    teams.className='match-teams';
    const v=document.createElement('div');
    v.className='match-vs';
    v.innerHTML='<span class="vs-txt">VS</span>';
    teams.append(teamNode(m.teamA||m.name,m.teamALogo),v,teamNode(m.teamB||'',m.teamBLogo));
    card.append(top,teams);
    if(m.venue){
      const vn=document.createElement('div');
      vn.className='match-venue-line';
      vn.textContent='📍 '+m.venue;
      card.appendChild(vn);
    }
    const bot=document.createElement('div');
    bot.className='match-bottom';
    const tm=document.createElement('div');
    tm.className='match-time';
    tm.textContent='Start: '+fmtMatchTime(m.startTime);
    if(state==='live'){
      const b=document.createElement('button');
      b.className='match-action watch-live';
      b.innerHTML='▶ Watch Live';
      b.disabled=!m.url;
      if(!b.disabled)b.addEventListener('click',e=>{e.stopPropagation();openMatch(m,idx)});
      bot.append(tm,b);
    }else{
      const cd=document.createElement('div');
      cd.className='match-countdown';
      const startTs = Date.parse(m.startTime||'');
      if(Number.isFinite(startTs) && startTs > 0) cd.setAttribute('data-start', String(startTs));
      cd.innerHTML='<small>STARTS IN</small>'+matchCountdown(m);
      bot.append(tm,cd);
    }
    card.appendChild(bot);
    grid.appendChild(card);
  });
}

async function getPlaylistsFromSW(){
  await loadCloudConfig();
  const remote=Array.isArray(CFG.playlists)?CFG.playlists.filter(p=>p&&typeof p.url==='string'&&p.url.trim()):[];
  if(remote.length)return remote;
  try{
    const r=await fetchWithTimeout('./config.json?t='+Date.now(),7000);
    const d=await r.json();
    const localList=Array.isArray(d?.playlists)?d.playlists.filter(p=>p&&typeof p.url==='string'&&p.url.trim()):[];
    if(localList.length)return localList;
  }catch(e){}
  return remote;
}
function encodeM3UDataUrl(text){
  const bytes = new TextEncoder().encode(String(text || ''));
  let bin = '';
  for(let i=0;i<bytes.length;i++) bin += String.fromCharCode(bytes[i]);
  return 'data:text/plain;charset=utf-8;base64,' + btoa(bin);
}
function decodeM3UDataUrl(url){
  const m = String(url||'').match(/^data:[^,]*;base64,(.+)$/i);
  if(!m) return '';
  const bin = atob(m[1]);
  const bytes = new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
async function loadOne(p){
  if(!p||typeof p.url!=='string'||!p.url.trim())return[];
  const playlistUrl=p.url.trim();
  if(/^data:/i.test(playlistUrl)){
    try{
      const rawText = decodeM3UDataUrl(playlistUrl);
      const parsed = parse(rawText);
      if(parsed && parsed.length){
        window._customPlaylistChannels = window._customPlaylistChannels || {};
        const key = normName(playlistUrl || p.name);
        window._customPlaylistChannels[key] = parsed.map(ch=>({...ch, source: p.name || 'My Playlist'}));
      }
      return parsed;
    }catch(e){ return []; }
  }
  const tf=async(u)=>{const r=await fetchWithTimeout(u,9000);const body=await r.text();const parsed=parse(body);if(!parsed.length)throw new Error('Empty');return parsed};
  const proxies=[
    (CFG.proxyUrl||PROXY_BASE_FALLBACK)+encodeURIComponent(playlistUrl),
    'https://corsproxy.io/?'+encodeURIComponent(playlistUrl)
  ];
  if(p.useProxy){
    for(const pr of proxies){ try{return await tf(pr)}catch(e){} }
    try{return await tf(playlistUrl)}catch(e){return[]}
  }
  try{return await tf(playlistUrl)}catch(e){}
  for(const pr of proxies){ try{return await tf(pr)}catch(e){} }
  return [];
}
function parse(t){
  const lines=t.split(/\r?\n/);const out=[];let ch=null;
  for(const line of lines){
    const x=line.trim();
    if(x.startsWith('#EXTINF')){
      const name=x.split(',').pop().trim();
      const logo=x.match(/tvg-logo=["']([^"']+)["']/);
      const group=x.match(/group-title=["']([^"']+)["']/);
      const drm=x.match(/drm=["']([^"']+)["']/);
      const license=x.match(/license=["']([^"']+)["']/);
      const keyId=x.match(/keyId=["']([^"']+)["']/);
      const key=x.match(/key=["']([^"']+)["']/);
      const token=x.match(/token=["']([^"']+)["']/);
      const headers=x.match(/headers=["']([^"']+)["']/);
      ch={name,logo:logo?logo[1]:'',group:group?group[1]:'General',drm:drm?drm[1]:'',license:license?license[1]:'',keyId:keyId?keyId[1]:'',key:key?key[1]:'',token:token?token[1]:'',headers:headers?headers[1]:''};
    }else if(/^https?:\/\//i.test(x)&&ch){
      ch.url=x;out.push(ch);ch=null;
    }
  }
  return out;
}
async function loadAll(){
  if(window._rsliveLoadAllPromise) return window._rsliveLoadAllPromise;
  window._rsliveLoadAllPromise=(async()=>{
    restoreChannelCache();
    let anyEmpty=false;
    const hadCachedChannels = all.length > 0;
    if(!hadCachedChannels) isPlaylistLoading = true;
    renderGrid(false);
    const safetyTimer=setTimeout(()=>{ if(isPlaylistLoading){ isPlaylistLoading=false; renderGrid(false); } }, 6500);
    try{
      loadMatches().catch(()=>{});
      await loadCloudConfig();
      applyCloudUI();
      const base=await getPlaylistsFromSW();
      const custom=getCustomPl();
      const customUrls = new Set(custom.map(x => normName(x.url)));
      const combined=[...base];
      const seen=new Set();
      CFG.playlists=combined.filter(p=>{const u=String(p?.url||'').trim();if(!u||seen.has(u)) return false; seen.add(u); return true;});
      try{localStorage.setItem('rslive_config',JSON.stringify(CFG))}catch(e){}
      if(!CFG.playlists.length){ clearTimeout(safetyTimer); isPlaylistLoading=false; renderGrid(false); return; }
      let remaining = CFG.playlists.length;
      const doneOne = () => {
        remaining--;
        if(remaining <= 0){
          clearTimeout(safetyTimer); isPlaylistLoading=false;
          // সব প্লেলিস্ট ঠিকমতো এলে পুরোনো বাদ দিয়ে নতুন তালিকা সেভ
          if(!anyEmpty) all=all.filter(c=>!c._cached);
          saveChannelCache();
        }
        _catCache=null;
        renderGrid(false);
        renderMatches(false);
      };
      custom.forEach((p, idx)=>{
        const key = getPlaylistKey(p, idx);
        window._customPlaylistChannels = window._customPlaylistChannels || {};
        if(Array.isArray(window._customPlaylistChannels[key]) && window._customPlaylistChannels[key].length) return;
        loadOne(p).then(list=>{
          const scoped = (list||[]).map(ch=>({...ch, source: p.name||'My Playlist', _plId: p.id, _plKey: key}));
          window._customPlaylistChannels[key] = scoped;
          for(const ch of scoped){
            const ex=all.find(y=>y.url===ch.url);
            if(!ex) all.push(ch);
            else{ if(isGenericGroup(ex.group)&&!isGenericGroup(ch.group)) ex.group=ch.group; if(!ex.logo&&ch.logo) ex.logo=ch.logo; }
          }
          _catCache=null;
          if(!currentGroupFilter && currentTab==='home') renderGrid(false);
          if(p.id) window._customPlaylistChannels['strict:' + p.id] = scoped;
          if(currentGroupFilter==='__playlist__' && window._selectedPlaylistKey === key) renderGrid(false);
          renderPlaylistsPopup();
        }).catch(()=>{});
      });
      CFG.playlists.forEach(p=>{
        const isCustomPl = customUrls.has(normName(p.url));
        loadOne(p).then(list=>{
          const scoped = (list||[]).map(ch=>{
            const c = {...ch, source: p.name||'TV'};
            if(isGenericGroup(c.group) && p.cat) c.group = p.cat;
            return c;
          });
          if(isCustomPl){
            window._customPlaylistChannels = window._customPlaylistChannels || {};
            const key = normName(p.url || p.name);
            window._customPlaylistChannels[key] = scoped;
            if(p.name) window._customPlaylistChannels[normName(p.name)] = scoped;
          }
          for(const ch of scoped){
            const ex=all.find(y=>y.url===ch.url);
            if(!ex) all.push(ch);
            else if(ex._cached){ delete ex._cached; Object.assign(ex,ch); }
            else{ if(isGenericGroup(ex.group)&&!isGenericGroup(ch.group)) ex.group=ch.group; if(!ex.logo&&ch.logo) ex.logo=ch.logo; }
          }
          if(!scoped.length) anyEmpty=true;
          doneOne();
        }).catch(()=>{ anyEmpty=true; doneOne(); });
      });
    }catch(e){ clearTimeout(safetyTimer); isPlaylistLoading=false; renderGrid(false); }
    finally{ window._rsliveLoadAllPromise = null; }
  })();
  return window._rsliveLoadAllPromise;
}

function getGroupCounts(){const map=new Map();all.forEach(c=>{const g=cleanGroupName(c.group);const k=normName(g);if(!map.has(k))map.set(k,{name:g,count:0});map.get(k).count++});return [...map.values()].sort((a,b)=>b.count-a.count)}
function getGroupCountByName(name){return all.filter(c=>normName(cleanGroupName(c.group))===normName(name)).length}
function matchesCat(c,category){return normName(category)==='all'?true:normName(c.source)===normName(category)}
function makeCatCard(name,count,isFavFlag,onClick,hideCount,logo,svgIcon){const box=document.createElement('div');box.className='cat-box';box.tabIndex=0;if(svgIcon){const ic=document.createElement('span');ic.style.cssText='width:34px;height:34px;min-width:34px;border-radius:9px;background:rgba(255,122,0,.14);border:1px solid rgba(255,122,0,.35);display:flex;align-items:center;justify-content:center;color:var(--accent,#FF7A00);flex-shrink:0';ic.innerHTML=svgIcon;box.append(ic);}else if(logo){const im=document.createElement('img');im.src=logo;im.alt=name;im.style.cssText='width:34px;height:34px;min-width:34px;border-radius:9px;object-fit:contain;background:#FFFFFF;border:1px solid #DCE2EA;padding:2px;flex-shrink:0';im.onerror=function(){this.onerror=null;this.src=DEFAULT_CAT_LOGO};box.append(im);}const n=document.createElement('span');n.className='cat-name'+(isFavFlag?' fav':'');n.textContent=name;const ct=document.createElement('span');ct.className='cat-count';ct.textContent=(hideCount||count==null||count==='')?'':String(count);box.append(n,ct);box.addEventListener('click',()=>{pushBackState('cat_channels');onClick()});return box}
function renderCategoryHome(q=''){
  const grid=document.getElementById('grid');grid.style.display='grid';grid.replaceChildren();
  const fav=getFav();
  const allCats=[];
  allCats.push({name:'All channels',count:all.length,fn:()=>{currentGroupFilter=null;categoryHomeMode=false;cat='All';switchTab('home',true)}});
  allCats.push({name:'Favorites',count:fav.length||'',fav:true,hide:fav.length===0,fn:()=>{currentGroupFilter='__fav__';categoryHomeMode=false;renderGrid(true)}});
  const order=['Bangla','English','Hindi','Islamic','Kids','Sports'];
  const groups=getGroupCounts();
  const used=new Set(order.map(normName));
  order.forEach(name=>{const cnt=getGroupCountByName(name);if(cnt>0)allCats.push({name,count:cnt,fn:()=>{currentGroupFilter=name;categoryHomeMode=false;renderGrid(true)}})});
  groups.forEach(g=>{if(!used.has(normName(g.name)) && !/full\s*-?\s*movie/i.test(g.name))allCats.push({name:g.name,count:g.count,fn:()=>{currentGroupFilter=g.name;categoryHomeMode=false;renderGrid(true)}})});
  const filtered=q?allCats.filter(c=>c.name.toLowerCase().trim().includes(q)):allCats;
  if(!filtered.length){
    grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:30px 10px;color:#9a9ab5">No category found</div>';
    allCats.forEach(c=>grid.appendChild(makeCatCard(c.name,c.count,c.fav,c.fn,c.hide,c.logo,c.svgIcon)));
  }else{
    filtered.forEach(c=>grid.appendChild(makeCatCard(c.name,c.count,c.fav,c.fn,c.hide,c.logo,c.svgIcon)));
  }
  document.getElementById('loadMoreWrap').style.display='none';
}
function makeChannelCard(c,i){
  const card=document.createElement('div');
  card.className='card';
  card.tabIndex=0;
  card.setAttribute('role','button');
  const img=document.createElement('img');
  img.loading='lazy';
  img.src=c.logo||DEFAULT_CAT_LOGO;
  img.onerror=function(){this.onerror=null;this.src=DEFAULT_CAT_LOGO};
  const txt=document.createElement('div');
  txt.className='c-txt';
  const name=document.createElement('p');
  name.textContent=c.name;
  txt.append(name);
  card.append(img,txt);
  let pressTimer=null,longPressed=false;
  const startPress=()=>{longPressed=false;pressTimer=setTimeout(()=>{longPressed=true;if(navigator.vibrate)navigator.vibrate([30,40,30]);toggleFav(c);const pop=document.createElement('div');pop.className='fav-pop';pop.textContent=isFav(c.url)?'⭐':'💔';card.appendChild(pop);setTimeout(()=>pop.remove(),650);showToast(isFav(c.url)?'Added to Favorites':'Removed from Favorites')},550)};
  const endPress=()=>{clearTimeout(pressTimer)};
  card.addEventListener('touchstart',startPress,{passive:true});
  card.addEventListener('touchend',endPress,{passive:true});
  card.addEventListener('touchmove',endPress,{passive:true});
  card.addEventListener('touchcancel',endPress,{passive:true});
  card.addEventListener('contextmenu',e=>e.preventDefault());
  card.addEventListener('click',e=>{
    e.preventDefault();
    e.stopPropagation();
    if(longPressed){longPressed=false;return;}
    openCh(c.url,c.name,c.source||'',c.group||'',i+1);
  });
  return card;
}
function updateSearchCount(){const q=getSearchQ();const bar=document.getElementById('searchCountBar');const el=document.getElementById('searchCount');if(!bar||!el)return;if(!q){bar.style.display='none';return}bar.style.display='block';el.textContent=currentFiltered.length?('🔍 "'+q+'" — '+currentFiltered.length+' found'):'🔍 No matches'}
function renderGrid(reset=true){
  const grid=document.getElementById('grid');const wrap=document.getElementById('loadMoreWrap');const feat=document.getElementById('featured');const q=getSearchQ();
  if(isSearchOpen()){
    grid.style.display='grid';if(reset)visibleCount=60;
    // মুভি ট্যাবে শুধু মুভি; ইভেন্ট ও লাইভ টিভিতে শুধু চ্যানেল
    const isFM=v=>/full\s*-?\s*movie/i.test(String(v||''));
    const movieMode=currentTab!=='events'&&isFM(currentGroupFilter);
    // মুভি সার্চেও মুভি ট্যাবের মতো পোস্টার কার্ড
    if(movieMode){document.body.classList.remove('view-grid','view-list','view-compact');document.body.classList.add('view-movie');}
    const pool=all.filter(c=>(isFM(c.group)||isFM(c.source))===movieMode);
    const ms=document.getElementById('matchesSection');if(ms)ms.style.display='none';const he=document.getElementById('homeEmpty');if(he)he.style.display='none';
    if(!q){
      currentFiltered=pool;
      const show=pool.slice(0,visibleCount);
      grid.replaceChildren();
      show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));
      if(feat)feat.style.display='none';
      if(pool.length>visibleCount){wrap.style.display='block';document.getElementById('loadMoreBtn').textContent='Load More ('+visibleCount+'/'+pool.length+') ↓'}else wrap.style.display='none';
      updateSearchCount();
      return;
    }
    const normSearch = s => String(s || '').toLowerCase().replace(/[^a-z0-9\u0980-\u09ff]+/g, ' ').trim();
    const qNorm = normSearch(q);
    const qCompact = q.replace(/[^a-z0-9\u0980-\u09ff]/g, '');
    const matchesQuery = c => {
      const rawName = String(c.name || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (!rawName) return false;
      const normName = normSearch(rawName);
      const compactName = rawName.replace(/[^a-z0-9\u0980-\u09ff]/g, '');
      if (q && rawName.startsWith(q)) return true;
      if (qNorm && normName.startsWith(qNorm)) return true;
      if (qCompact && compactName.startsWith(qCompact)) return true;
      // দুই বা বেশি অক্ষর হলে নামের যেকোনো শব্দের শুরুও মিলবে
      if (qNorm.length > 1 && (' ' + normName).includes(' ' + qNorm)) return true;
      return false;
    };
    const scoreMatch = c => {
      const rawName = String(c.name || '').toLowerCase().replace(/\s+/g, ' ').trim();
      const normName = normSearch(rawName);
      const compactName = rawName.replace(/[^a-z0-9\u0980-\u09ff]/g, '');
      if (rawName === q || (qNorm && normName === qNorm) || (qCompact && compactName === qCompact)) return 0;
      if (q && rawName.startsWith(q)) return 1;
      if (qNorm && normName.startsWith(qNorm)) return 2;
      return 3;
    };
    currentFiltered = pool
      .filter(matchesQuery)
      .sort((a, b) => {
        const sa = scoreMatch(a);
        const sb = scoreMatch(b);
        if (sa !== sb) return sa - sb;
        return String(a.name || '').toLowerCase().localeCompare(String(b.name || '').toLowerCase());
      });
    const show=currentFiltered.slice(0,visibleCount);
    grid.replaceChildren();
    if(!show.length){
      grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:28px 12px;color:#9a9ab5">No channel found for "<b style=color:#fff>'+q+'</b>"</div>';
    }else show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));
    const btn=document.getElementById('loadMoreBtn');
    if(currentFiltered.length>visibleCount){wrap.style.display='block';btn.textContent='Load More ('+visibleCount+'/'+currentFiltered.length+') ↓'}else wrap.style.display='none';
    if(feat)feat.style.display='none';
    updateSearchCount();
    return;
  }
  applyView();
  const cb=document.getElementById('searchCountBar');if(cb)cb.style.display='none';
  if(CFG.showChanSec===false && currentTab==='home' && !currentGroupFilter){
    grid.style.display='none';grid.replaceChildren();if(wrap)wrap.style.display='none';return;
  }
  if(isPlaylistLoading&&all.length===0&&currentGroupFilter!=='__fav__'){grid.style.display='grid';grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:40px 10px;color:#9a9ab5;font-size:14px">Loading channels...<br><button onclick="location.reload()" style="margin-top:14px;padding:10px 24px;border-radius:99px;border:0;background:var(--accent);color:#000;font-weight:800">Retry ↻</button></div>';if(wrap)wrap.style.display='none';return}
  if(!isPlaylistLoading&&all.length===0&&currentTab==='home'&&currentGroupFilter!=='__fav__'){grid.style.display='grid';grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:40px 10px"><b style="font-size:15px">No channels loaded</b><br><button onclick="location.reload()" style="margin-top:12px;padding:10px 24px;border-radius:30px;border:0;background:#FFFFFF;color:#000;font-weight:800;font-size:14px">Retry ↻</button></div>';if(wrap)wrap.style.display='none';return}
  applyView();
  if(currentGroupFilter){
    grid.style.display='grid';if(reset)visibleCount=60;
    let list=[];
    let titleLabel='Category';
    if(currentGroupFilter==='__fav__'){list=getFav().map(r=>({...r,logo:r.logo||all.find(x=>x.url===r.url)?.logo||''}));titleLabel='Favorites';}
    else if(currentGroupFilter==='__recent__'){list=getRecent().map(r=>({...r,logo:r.logo||all.find(x=>x.url===r.url)?.logo||''}));titleLabel='Recent';}
    else if(currentGroupFilter==='__playlist__'){
      const cpList=getCustomPl();
      const selIdx=cpList.findIndex((x,i)=>getPlaylistKey(x,i)===window._selectedPlaylistKey);
      const cpObj=selIdx>=0 ? cpList[selIdx] : null;
      const map=window._customPlaylistChannels || {};
      const exactKey=window._selectedPlaylistKey || (cpObj ? getPlaylistKey(cpObj, selIdx) : '');
      let found=(exactKey && Array.isArray(map[exactKey])) ? map[exactKey] : [];
      if(!found.length && cpObj && cpObj.id && map['strict:' + cpObj.id]){
        found = map['strict:' + cpObj.id];
      }
      const seenPl = new Set();
      list = found
        .filter(ch => ch && ch.url && (!ch._plId || !cpObj || ch._plId === cpObj.id))
        .filter(ch => {
          const k = String(ch.url).trim() + '|' + normName(ch.name);
          if(seenPl.has(k)) return false;
          seenPl.add(k);
          return true;
        });
      titleLabel=(cpObj && cpObj.name) || selectedPlaylistName;
      currentFiltered=list;
      const show=list.slice(0,visibleCount);
      grid.replaceChildren();
      if(!show.length){
        const em=document.createElement('div');
        em.style.cssText='grid-column:1/-1;text-align:center;color:#9a9ab5;padding:24px 12px;font-size:13px;line-height:1.6';
        em.textContent=isPlaylistLoading ? 'Loading playlist channels...' : 'এই প্লে-লিস্টে কোনো চ্যানেল পাওয়া যায়নি';
        grid.appendChild(em);
      }else show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));
      const btn=document.getElementById('loadMoreBtn');
      if(list.length>visibleCount){wrap.style.display='block';btn.textContent='Load More ('+visibleCount+'/'+list.length+') ↓'}else wrap.style.display='none';
      if(feat)feat.style.display='none';
      return;
    }
    else{list=all.filter(c=>normName(cleanGroupName(c.group))===normName(currentGroupFilter));titleLabel=currentGroupFilter;}
    currentFiltered=list;
    const show=list.slice(0,visibleCount);
    grid.replaceChildren();
    if(!show.length){
      const em=document.createElement('div');
      em.style.cssText='grid-column:1/-1;text-align:center;color:#9a9ab5;padding:12px 10px 4px;font-size:13px;line-height:1.5';
      em.textContent=currentGroupFilter==='__fav__'?'Long press any channel to add to Favorites':'No channels in this category';
      grid.appendChild(em);
    }else show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));
    const btn=document.getElementById('loadMoreBtn');
    if(list.length>visibleCount){wrap.style.display='block';btn.textContent='Load More ('+visibleCount+'/'+list.length+') ↓'}else wrap.style.display='none';
    if(feat)feat.style.display='none';
    return;
  }
  if(currentTab==='events'){grid.style.display='none';grid.replaceChildren();if(wrap)wrap.style.display='none';if(feat)feat.style.display='none';return}
  if(currentTab==='category'&&categoryHomeMode){renderCategoryHome();return}
  grid.style.display='grid';if(reset)visibleCount=60;
  const isMovieItem = c => {
    const g = String(c.group || '').toLowerCase().replace(/\s+/g,' ').trim();
    const s = String(c.source || '').toLowerCase().replace(/\s+/g,' ').trim();
    return g === 'full movie' || s === 'full movie';
  };
  const regularCh = [];
  const movieCh = [];
  for(const c of all){
    if(isMovieItem(c)) movieCh.push(c);
    else regularCh.push(c);
  }
  currentFiltered = regularCh.concat(movieCh);
  const show=currentFiltered.slice(0,visibleCount);
  grid.replaceChildren();
  show.forEach((c,i)=>grid.appendChild(makeChannelCard(c,i)));
  const btn=document.getElementById('loadMoreBtn');
  if(currentFiltered.length>visibleCount){wrap.style.display='block';btn.textContent='Load More ('+visibleCount+'/'+currentFiltered.length+') ↓'}else wrap.style.display='none';
  if(reset){const sa=document.getElementById('scrollArea');if(sa)sa.scrollTop=0;window.scrollTo({top:0})}
}
function loadMore(){visibleCount+=60;renderGrid(false)}
document.getElementById('search').addEventListener('input',()=>{renderGrid(true);renderMatches(false)});
function openSettings(){renderMyPlList();applyModes();document.getElementById('networkStreamBox')?.classList.remove('open');document.getElementById('settingsOverlay').classList.add('open');registerBackHandler('settings',()=>closeSettings())}
function closeSettings(){document.getElementById('settingsOverlay').classList.remove('open');unregisterBackHandler('settings')}
function renderMyPlList(){try{const box=document.getElementById('myPlList');if(!box)return;const custom=getCustomPl();if(!custom.length){box.innerHTML='<div style="padding:12px;color:#9a9ab5;font-size:13px;text-align:center;line-height:1.6">No custom playlist<br><span style="font-size:12px">Add New Playlist থেকে Add করো</span></div>';return;}box.innerHTML='';custom.forEach((p)=>{const div=document.createElement('div');div.className='pl-item';const b=document.createElement('b');b.textContent=p.name||p.url;const vb=document.createElement('button');vb.className='view';vb.textContent='View';vb.onclick=async()=>{const plName=p.name||'My Playlist';const key=normName(p.url||plName);selectedPlaylistName=plName;window._selectedPlaylistKey=key;window._selectedPlaylistNameKey=normName(plName);currentGroupFilter='__playlist__';closeSettings();switchTab('home');window._customPlaylistChannels=window._customPlaylistChannels||{};const existing=Array.isArray(window._customPlaylistChannels[key])?window._customPlaylistChannels[key]:[];if(!existing.length){isPlaylistLoading=true;renderGrid(true);const list=await loadOne(p);const scoped=(list||[]).map(ch=>({...ch,source:plName}));window._customPlaylistChannels[key]=scoped;window._customPlaylistChannels[normName(plName)]=scoped;isPlaylistLoading=false;}renderGrid(true);};const eb=document.createElement('button');eb.className='edit';eb.textContent='Edit';eb.onclick=()=>{const old=div.querySelector('.edit-box');if(old){old.remove();return;}const eb2=document.createElement('div');eb2.className='edit-box';const nI=document.createElement('input');nI.className='set-input';nI.value=p.name||'';const uI=document.createElement('input');uI.className='set-input';uI.value=p.url||'';const sB=document.createElement('button');sB.className='set-btn';sB.textContent='Save';sB.onclick=()=>{let cp=getCustomPl();cp=cp.filter(x=>x.url!==p.url);cp.push({name:nI.value.trim()||p.name,url:uI.value.trim()||p.url});saveCustomPl(cp);showToast('Saved');renderMyPlList();window._rsliveLoadAllPromise=null;loadAll();};eb2.append(nI,uI,sB);div.appendChild(eb2);};const db=document.createElement('button');db.className='del';db.textContent='Del';db.onclick=()=>{let cp=getCustomPl().filter(x=>x.url!==p.url);saveCustomPl(cp);showToast('Deleted');renderMyPlList();};div.append(b,vb,eb,db);box.appendChild(div);});}catch(e){}}
let _editingPlaylistIndex = -1;
let _pendingUploadedM3U = '';
let _pendingUploadedName = '';
function closePlmFabMenu(){
  document.getElementById('plmFabMenu')?.classList.remove('open');
}
function openPlaylistModal(editIdx = -1, mode = 'url'){
  closePlmFabMenu();
  _editingPlaylistIndex = editIdx;
  _pendingUploadedM3U = '';
  _pendingUploadedName = '';
  const cp = getCustomPl();
  const titleEl = document.getElementById('plmModalTitle');
  const saveTxt = document.getElementById('plmModalSaveTxt');
  const nameInp = document.getElementById('plmNameInput');
  const urlInp = document.getElementById('plmUrlInput');
  const urlWrap = document.getElementById('plmUrlWrap');
  const fileWrap = document.getElementById('plmFileWrap');
  const fileNameEl = document.getElementById('plmFileName');
  const fileInp = document.getElementById('plmFileInput');
  if(fileInp) fileInp.value = '';
  if(fileNameEl) fileNameEl.textContent = 'No file selected (.m3u / .m3u8)';
  const isFileMode = (mode === 'file');
  if(urlWrap) urlWrap.style.display = isFileMode ? 'none' : 'flex';
  if(fileWrap) fileWrap.style.display = isFileMode ? 'flex' : 'none';
  if(editIdx >= 0 && cp[editIdx]){
    if(titleEl) titleEl.textContent = 'Edit Playlist';
    if(saveTxt) saveTxt.textContent = 'Update';
    if(nameInp) nameInp.value = cp[editIdx].name || '';
    if(urlInp) urlInp.value = /^data:/i.test(cp[editIdx].url||'') ? '' : (cp[editIdx].url || '');
    if(/^data:/i.test(cp[editIdx].url||'')){
      if(urlWrap) urlWrap.style.display = 'none';
      if(fileWrap) fileWrap.style.display = 'flex';
      if(fileNameEl) fileNameEl.textContent = 'Uploaded file saved';
    }
  }else{
    if(titleEl) titleEl.textContent = isFileMode ? 'Upload Playlist File' : 'Add New Playlist';
    if(saveTxt) saveTxt.textContent = 'Add Playlist';
    if(nameInp) nameInp.value = '';
    if(urlInp) urlInp.value = '';
  }
  document.getElementById('plModalBackdrop')?.classList.add('open');
  setTimeout(() => nameInp && nameInp.focus(), 80);
}
function closePlaylistModal(){
  _editingPlaylistIndex = -1;
  _pendingUploadedM3U = '';
  _pendingUploadedName = '';
  document.getElementById('plModalBackdrop')?.classList.remove('open');
}
function renderPlaylistsPopup(){
  const listEl = document.getElementById('plmList');
  if(!listEl) return;
  const cp = getCustomPl();
  listEl.innerHTML = '';
  if(!cp.length){
    listEl.innerHTML = '<div class="plm-empty">No Playlists available right now.</div>';
    return;
  }
  cp.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'plm-card';

    const top = document.createElement('div');
    top.className = 'plm-card-top';

    const ico = document.createElement('div');
    ico.className = 'plm-ico';
    ico.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 6h11M3 12h11M3 18h7M19 15v6M16 18h6"/></svg>';

    const meta = document.createElement('div');
    meta.className = 'plm-meta';

    const titleRow = document.createElement('div');
    titleRow.className = 'plm-title-row';

    const nm = document.createElement('div');
    nm.className = 'plm-name';
    nm.textContent = p.name || 'My Playlist';

    const _plMap = window._customPlaylistChannels || {};
    const primaryKey = getPlaylistKey(p, idx);
    const cachedList = Array.isArray(_plMap[primaryKey]) ? _plMap[primaryKey] : [];
    const chCount = cachedList.length;

    const pill = document.createElement('span');
    pill.className = 'plm-pill';
    pill.textContent = chCount > 0 ? (chCount + ' ch') : 'M3U';

    titleRow.append(nm, pill);

    const url = document.createElement('div');
    url.className = 'plm-url';
    url.textContent = /^data:/i.test(p.url||'') ? 'Uploaded M3U File' : (p.url || '');

    meta.append(titleRow, url);
    top.append(ico, meta);

    const foot = document.createElement('div');
    foot.className = 'plm-card-foot';

    const openPlaylistChannels = async () => {
      const plName = p.name || 'My Playlist';
      selectedPlaylistName = plName;
      window._selectedPlaylistKey = primaryKey;
      window._selectedPlaylistNameKey = primaryKey;
      window._activePlaylistId = p.id || '';
      currentGroupFilter = '__playlist__';
      cat = '__playlist__';
      closePlaylistsPopup();
      closeSettings();
      if(isSearchOpen()){
        document.getElementById('searchOverlay')?.classList.remove('open');
        document.body.classList.remove('search-open');
        const si = document.getElementById('search');
        if(si) si.value = '';
      }
      document.querySelectorAll('.bnav').forEach(b=>b.classList.remove('active'));
      document.getElementById('navCategory')?.classList.add('active');
      currentTab = 'home';
      categoryHomeMode = false;
      const gridEl = document.getElementById('grid');
      if(gridEl) gridEl.style.display = 'grid';
      const ms = document.getElementById('matchesSection');
      if(ms) ms.style.display = 'none';
      window._customPlaylistChannels = window._customPlaylistChannels || {};
      let existing = Array.isArray(window._customPlaylistChannels[primaryKey]) ? window._customPlaylistChannels[primaryKey] : [];
      if(!existing.length && p.id && Array.isArray(window._customPlaylistChannels['strict:' + p.id])){
        existing = window._customPlaylistChannels['strict:' + p.id];
      }
      if(!existing.length){
        isPlaylistLoading = true;
        renderGrid(true);
        const list = await loadOne(p);
        const scoped = (list || []).map(ch => ({...ch, source: plName, _plId: p.id, _plKey: primaryKey}));
        window._customPlaylistChannels[primaryKey] = scoped;
        if(p.id) window._customPlaylistChannels['strict:' + p.id] = scoped;
        existing = scoped;
        isPlaylistLoading = false;
      }
      renderGrid(true);
      renderPlaylistsPopup();
      if(!existing.length){
        showToast('Playlist channels could not load (CORS/URL)');
      }
    };

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'plm-open-btn';
    openBtn.innerHTML = '<svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>Open Channels</span>';
    openBtn.onclick = openPlaylistChannels;

    const actions = document.createElement('div');
    actions.className = 'plm-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'plm-act';
    editBtn.title = 'Edit Playlist';
    editBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg><span>Edit</span>';
    editBtn.onclick = (e) => { e.stopPropagation(); openPlaylistModal(idx); };

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'plm-act del';
    delBtn.title = 'Delete Playlist';
    delBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg><span>Delete</span>';
    delBtn.onclick = (e) => {
      e.stopPropagation();
      const next = getCustomPl().filter((_, i) => i !== idx);
      saveCustomPl(next);
      showToast('Playlist Removed');
      renderPlaylistsPopup();
      renderMyPlList();
    };

    actions.append(editBtn, delBtn);
    foot.append(openBtn, actions);
    card.append(top, foot);
    card.addEventListener('click', (e) => {
      if(e.target.closest('.plm-actions') || e.target.closest('.plm-open-btn')) return;
      openPlaylistChannels();
    });
    listEl.appendChild(card);
  });
}
function openPlaylistsPopup(openAddModal = false){
  document.getElementById('settingsOverlay')?.classList.remove('open');
  unregisterBackHandler('settings');
  renderPlaylistsPopup();
  document.getElementById('playlistsOverlay')?.classList.add('open');
  registerBackHandler('playlists_popup', closePlaylistsPopup);
  if(openAddModal) openPlaylistModal(-1);
}
function closePlaylistsPopup(){
  closePlaylistModal();
  document.getElementById('playlistsOverlay')?.classList.remove('open');
  unregisterBackHandler('playlists_popup');
}
function renderNotis(){
  const list=document.getElementById('notifList');const badge=document.getElementById('notifBadge');const bellBtn=document.getElementById('headerBellBtn');
  let notis=Array.isArray(window._cloudNotis)?window._cloudNotis:[];
  if(!notis.length){notis=[{title:'Welcome to Rs Live Go',body:'Live TV, Sports & Events - সব এক জায়গায়।',time:''}]}
  if(list){
    list.innerHTML='';
    notis.slice().reverse().forEach(n=>{
      const d=document.createElement('div');d.className='notif-item';
      const title=document.createElement('b');title.textContent=n.title||'Update';
      const msg=document.createElement('p');msg.textContent=n.body||n.message||'';
      d.append(title,msg);
      if(n.time){const sm=document.createElement('small');sm.textContent=n.time;d.appendChild(sm);}
      if(n.link){d.style.cursor='pointer';d.onclick=()=>window.open(n.link,'_blank');}
      list.appendChild(d);
    });
  }
  const hasAny=notis.length>0;
  if(badge){badge.textContent=notis.length;badge.style.display=hasAny?'flex':'none';}
  if(bellBtn){bellBtn.classList.toggle('has-notis',hasAny);}
}
function initApp(){
  try{
    const searchBtn=document.getElementById('searchBtn');const searchBack=document.getElementById('searchBack');const searchClear=document.getElementById('searchClear');const searchInput=document.getElementById('search');
    const closeSearchOverlay=()=>{
      unregisterBackHandler('search');
      document.getElementById('searchOverlay').classList.remove('open');
      document.body.classList.remove('search-open');
      if(searchInput)searchInput.value='';
      document.getElementById('searchCountBar').style.display='none';
      syncSubPageBar();
      renderGrid(true);
      renderMatches(true);
    };
    if(searchBtn)searchBtn.onclick=()=>{
      document.getElementById('searchOverlay').classList.add('open');
      document.body.classList.add('search-open');
      syncSubPageBar();
      renderGrid(true);
      renderMatches(true);
      registerBackHandler('search',closeSearchOverlay);
      setTimeout(()=>searchInput&&searchInput.focus(),100);
    };
    if(searchBack)searchBack.onclick=closeSearchOverlay;
    if(searchClear)searchClear.onclick=()=>{if(searchInput)searchInput.value='';renderGrid(true);renderMatches(true);};
    const ctxBackBtn=document.getElementById('ctxBackBtn');
    if(ctxBackBtn) ctxBackBtn.onclick=()=>{
      currentGroupFilter=null;
      selectedPlaylistName='All';
      categoryHomeMode=true;
      currentTab='category';
      document.querySelectorAll('.bnav').forEach(b=>b.classList.remove('active'));
      document.getElementById('navCategory')?.classList.add('active');
      syncSubPageBar();
      renderGrid(true);
    };
    const ctxSearchBtn=document.getElementById('ctxSearchBtn');
    if(ctxSearchBtn && searchBtn) ctxSearchBtn.onclick=()=>searchBtn.click();
    document.querySelectorAll('.ctx-vbtn').forEach(btn=>{
      btn.onclick=()=>{
        const mode=btn.getAttribute('data-view');
        if(!mode || tvMode) return;
        const key=getViewContextKey();
        const isFullMovieCtx=key.startsWith('grp:') && isMovieCategoryKey(key.slice(4));
        if(mode==='movie' && !isFullMovieCtx) return;
        if(key==='cat_home' && mode!=='grid' && mode!=='list') return;
        setActiveViewForContext(mode);
        syncCtxHeaderBar();
        renderGrid(false);
      };
    });
    const viewBtn=document.getElementById('viewBtn');if(viewBtn)viewBtn.onclick=()=> {
      if(currentTab==='events' && eventsMode){
        const alt=document.body.classList.toggle('ev-alt');
        localStorage.setItem('rslive_event_view2',alt?'big':'rows');
        return;
      }
      if(tvMode){return;}
      const key=getViewContextKey();
      const isFullMovieCtx=key.startsWith('grp:') && isMovieCategoryKey(key.slice(4));
      const modes=(key==='cat_home')?['grid','list']:(isFullMovieCtx?VIEW_MODES:['grid','list','compact']);
      let cur=getActiveViewForContext();
      if(!modes.includes(cur)) cur='grid';
      const idx=modes.indexOf(cur);
      const next=modes[(idx+1)%modes.length];
      setActiveViewForContext(next);
      renderGrid(false);
    };
    const settingsBtn=document.getElementById('settingsBtn');if(settingsBtn)settingsBtn.onclick=()=>openSettings();
    const settingsBack=document.getElementById('settingsBackBtn');if(settingsBack)settingsBack.onclick=()=>closeSettings();
    const logoTap=document.getElementById('logoTap');if(logoTap)logoTap.onclick=()=>softRefresh();

    const feat=document.getElementById('featured');
    if(feat)feat.onclick=()=>{
      if(CFG.featUrl){
        if(typeof window.openFeaturedWithDRM==='function') window.openFeaturedWithDRM(CFG);
        else openPlayer('player.html?url='+encodeURIComponent(CFG.featUrl)+'&name='+encodeURIComponent(CFG.featName||'Featured')+'&fs=1');
      }
    };
    const tpClose=document.getElementById('telePopupCloseX');if(tpClose)tpClose.onclick=()=>document.getElementById('telePopup').classList.remove('open');
    const tpLater=document.getElementById('telePopupLater');if(tpLater)tpLater.onclick=()=>{document.getElementById('telePopup').classList.remove('open');try{localStorage.setItem('rslive_tele_closed',String(Date.now()))}catch(e){}};
    const tpJoin=document.getElementById('telePopupJoin');if(tpJoin)tpJoin.onclick=()=>window.open(CFG.telegram||'https://t.me/RsLiveGo','_blank');
    const tvT=document.getElementById('tvModeToggle');if(tvT)tvT.onclick=()=>{tvMode=!tvMode;localStorage.setItem('rslive_tv_mode',tvMode?'1':'0');localStorage.setItem('rslive_tv_mode_user','1');applyModes();renderGrid(true);};
    const evT=document.getElementById('eventsModeToggle');if(evT)evT.onclick=()=>{eventsMode=!eventsMode;localStorage.setItem('rslive_events_mode',eventsMode?'1':'0');localStorage.setItem('rslive_events_mode_user','1');applyModes();if(eventsMode)switchTab('events');else switchTab('home');};
    const myPlRow=document.getElementById('myPlRow');if(myPlRow)myPlRow.onclick=()=>openPlaylistsPopup(false);
    const plmBackBtn=document.getElementById('plmBackBtn');if(plmBackBtn)plmBackBtn.onclick=closePlaylistsPopup;
    const plmAddFab=document.getElementById('plmAddFab');
    if(plmAddFab)plmAddFab.onclick=(e)=>{e.stopPropagation();document.getElementById('plmFabMenu')?.classList.toggle('open');};
    const plmOptAddUrl=document.getElementById('plmOptAddUrl');
    if(plmOptAddUrl)plmOptAddUrl.onclick=()=>openPlaylistModal(-1,'url');
    const plmOptChooseFile=document.getElementById('plmOptChooseFile');
    if(plmOptChooseFile)plmOptChooseFile.onclick=()=>openPlaylistModal(-1,'file');
    const plmPickFileBtn=document.getElementById('plmPickFileBtn');
    const plmFileInput=document.getElementById('plmFileInput');
    if(plmPickFileBtn && plmFileInput)plmPickFileBtn.onclick=()=>plmFileInput.click();
    if(plmFileInput)plmFileInput.onchange=()=>{
      const f=plmFileInput.files && plmFileInput.files[0];
      if(!f) return;
      const reader=new FileReader();
      reader.onload=()=>{
        _pendingUploadedM3U=String(reader.result||'');
        _pendingUploadedName=f.name.replace(/\.(m3u8?|txt)$/i,'');
        const fnEl=document.getElementById('plmFileName');
        if(fnEl) fnEl.textContent=f.name;
        const nameInp=document.getElementById('plmNameInput');
        if(nameInp && !nameInp.value.trim()) nameInp.value=_pendingUploadedName;
      };
      reader.readAsText(f);
    };
    document.getElementById('playlistsOverlay')?.addEventListener('click',(e)=>{
      if(!e.target.closest('#plmFabMenu') && !e.target.closest('#plmAddFab')) closePlmFabMenu();
    });
    const plmModalCancel=document.getElementById('plmModalCancel');if(plmModalCancel)plmModalCancel.onclick=closePlaylistModal;
    const plmModalBackdrop=document.getElementById('plModalBackdrop');if(plmModalBackdrop)plmModalBackdrop.onclick=e=>{if(e.target===plmModalBackdrop)closePlaylistModal();};
    const plmModalSave=document.getElementById('plmModalSave');
    if(plmModalSave)plmModalSave.onclick=()=>{
      const n=(document.getElementById('plmNameInput')?.value||'').trim();
      let u=(document.getElementById('plmUrlInput')?.value||'').trim();
      let cp=getCustomPl();
      if(_pendingUploadedM3U){
        u=encodeM3UDataUrl(_pendingUploadedM3U);
      }else if(!u && _editingPlaylistIndex>=0 && cp[_editingPlaylistIndex] && /^data:/i.test(cp[_editingPlaylistIndex].url||'')){
        u=cp[_editingPlaylistIndex].url;
      }
      if(!u) return showToast('Paste M3U URL or choose a file');
      const existingId = (_editingPlaylistIndex>=0 && cp[_editingPlaylistIndex] && cp[_editingPlaylistIndex].id) ? cp[_editingPlaylistIndex].id : ('pl_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2,6));
      const entry={id:existingId,name:n||_pendingUploadedName||'My Playlist',url:u};
      let targetIdx = _editingPlaylistIndex;
      if(_editingPlaylistIndex>=0 && cp[_editingPlaylistIndex]){ cp[_editingPlaylistIndex]=entry; showToast('Playlist Updated'); }
      else{ cp.push(entry); targetIdx = cp.length - 1; showToast('Playlist Added'); }
      saveCustomPl(cp);
      const targetKey = getPlaylistKey(entry, targetIdx);
      closePlaylistModal();
      renderPlaylistsPopup();
      renderMyPlList();
      loadOne(entry).then(list=>{
        window._customPlaylistChannels=window._customPlaylistChannels||{};
        window._customPlaylistChannels[targetKey]=(list||[]).map(ch=>({...ch,source:entry.name,_plId:entry.id,_plKey:targetKey}));
        renderPlaylistsPopup();
        if(currentGroupFilter==='__playlist__' && window._selectedPlaylistKey===targetKey) renderGrid(true);
      }).catch(()=>{});
    };
    const closeNetworkStream=()=>{
      document.getElementById('networkStreamOverlay')?.classList.remove('open');
      unregisterBackHandler('network_stream');
    };
    const netRow=document.getElementById('networkStreamRow');
    if(netRow) netRow.onclick=()=>{
      document.getElementById('settingsOverlay')?.classList.remove('open');
      unregisterBackHandler('settings');
      document.getElementById('networkStreamOverlay')?.classList.add('open');
      registerBackHandler('network_stream',closeNetworkStream);
    };
    const nsBack=document.getElementById('nsBackBtn');
    if(nsBack) nsBack.onclick=closeNetworkStream;
    const nsHist=document.getElementById('nsHistoryBtn');
    if(nsHist) nsHist.onclick=()=>{
      const rec=getRecent();
      if(rec && rec[0] && rec[0].url){
        const inp=document.getElementById('directUrl');
        if(inp) inp.value=rec[0].url;
        showToast('Loaded last stream from history');
      }else{
        showToast('No recent stream in history');
      }
    };
    const playDirect=document.getElementById('playDirectBtn');
    if(playDirect) playDirect.onclick=()=>{
      const u=(document.getElementById('directUrl')?.value||'').trim();
      if(!u) return showToast('Please enter a stream URL');
      const cookie=(document.getElementById('directCookie')?.value||'').trim();
      const referer=(document.getElementById('directReferer')?.value||'').trim();
      const origin=(document.getElementById('directOrigin')?.value||'').trim();
      const drmRaw=(document.getElementById('directDrmInput')?.value||'').trim();
      const ua=(document.getElementById('directUA')?.value||'').trim();
      let drm=(document.getElementById('directDrm')?.value||'').trim();

      let keyId='', key='', license='';
      if(drmRaw){
        if(/^https?:\/\//i.test(drmRaw)){
          license=drmRaw;
          if(!drm) drm='widevine';
        }else if(drmRaw.includes(':')){
          const parts=drmRaw.split(':');
          keyId=(parts[0]||'').trim();
          key=(parts[1]||'').trim();
          if(!drm) drm='clearkey';
        }
      }

      const headersObj={};
      if(cookie) headersObj['Cookie']=cookie;
      if(referer) headersObj['Referer']=referer;
      if(origin) headersObj['Origin']=origin;
      if(ua) headersObj['User-Agent']=ua;

      const p=new URLSearchParams({
        url:u,
        name:'Network Stream',
        src:'Network Stream',
        group:'Network Stream',
        fs:'1',
        fullscreen:'1',
        autoplay:CFG.autoPlay===false?'0':'1',
        quality:String(CFG.quality||'auto'),
        water:CFG.waterMark===false?'0':'1',
        waterText:CFG.waterText||'RS LIVE GO'
      });
      if(drm) p.set('drm',drm);
      if(license) p.set('license',license);
      if(keyId) p.set('keyId',keyId);
      if(key) p.set('key',key);
      if(Object.keys(headersObj).length) p.set('headers',JSON.stringify(headersObj));
      try{ sessionStorage.removeItem('rslive_autofullscreen'); }catch(e){}
      openPlayer('player.html?'+p.toString());
    };
    const cancelPlBtn=document.getElementById('cancelPlBtn');if(cancelPlBtn)cancelPlBtn.onclick=()=>openPlaylistsPopup(false);
    const addPlBtn=document.getElementById('addPlBtn');if(addPlBtn)addPlBtn.onclick=()=>{const n=document.getElementById('newPlName').value.trim();const u=document.getElementById('newPlUrl').value.trim();if(!u)return showToast('Paste M3U URL');let cp=getCustomPl();cp.push({name:n||'My Playlist',url:u});saveCustomPl(cp);document.getElementById('newPlName').value='';document.getElementById('newPlUrl').value='';showToast('Playlist Added');renderMyPlList();window._rsliveLoadAllPromise=null;loadAll();};
    const checkUpdate=document.getElementById('checkUpdateRow');if(checkUpdate)checkUpdate.onclick=()=>{showToast('Syncing latest config...');_cloudLoaded=false;window._rsliveLoadAllPromise=null;loadAll().then(()=>showToast('Updated ✅'));};
    const teleRow=document.getElementById('teleRow');if(teleRow)teleRow.onclick=()=>window.open(CFG.telegram||'https://t.me/RsLiveGo','_blank');
    const closeAboutOverlay=()=>{
      document.getElementById('aboutOverlay').classList.remove('open');
      unregisterBackHandler('about');
    };
    const aboutRow=document.getElementById('aboutRow');if(aboutRow)aboutRow.onclick=()=>{
      document.getElementById('settingsOverlay').classList.remove('open');
      unregisterBackHandler('settings');
      applyCloudUI();
      document.getElementById('aboutOverlay').classList.add('open');
      registerBackHandler('about',closeAboutOverlay);
    };
    const aboutBack=document.getElementById('aboutBackBtn');if(aboutBack)aboutBack.onclick=closeAboutOverlay;
    const aboutTele=document.getElementById('aboutTeleBtn');if(aboutTele)aboutTele.onclick=()=>window.open(CFG.telegram||'https://t.me/RsLiveGo','_blank');
    const aboutShare=document.getElementById('aboutShareBtn');if(aboutShare)aboutShare.onclick=()=>{if(navigator.share)navigator.share({title:CFG.siteName||'Rs Live Go',url:SITE_URL});else{try{navigator.clipboard.writeText(SITE_URL);showToast('Link Copied')}catch(e){showToast(SITE_URL)}}};
    const closeNotifOverlay=()=>{
      document.getElementById('notifOverlay').classList.remove('open');
      unregisterBackHandler('notif');
    };
    const bell=document.getElementById('headerBellBtn');if(bell)bell.onclick=()=>{
      document.getElementById('notifOverlay').classList.add('open');
      renderNotis();
      registerBackHandler('notif',closeNotifOverlay);
    };
    const settingsDownload=document.getElementById('settingsDownloadBtn');
    if(settingsDownload) settingsDownload.onclick=()=>{
      try{
        const a=document.createElement('a');
        a.href=APP_DOWNLOAD_URL;
        a.target='_blank';
        a.rel='noopener noreferrer';
        a.download='RsLiveGo.apk';
        document.body.appendChild(a);
        a.click();
        setTimeout(()=>a.remove(),1000);
      }catch(e){
        window.open(APP_DOWNLOAD_URL,'_blank','noopener,noreferrer');
      }
    };
  }catch(e){}
}

try{
  applyView();applyCloudUI();initApp();
  if(currentTab !== 'events'){
    switchTab(currentTab);
  }else{
    const gridEl=document.getElementById('grid');
    if(gridEl) gridEl.style.display='none';
    syncSubPageBar();
    renderMatches(true);
  }
  window.addEventListener('load',()=>{applyCloudUI()});
  window.addEventListener('storage',(e)=>{
    if(e.key==='rslive_config' && e.newValue){
      try{
        const nc=JSON.parse(e.newValue);
        Object.assign(CFG,nc);
        if(Array.isArray(nc.matches)) window._cloudMatches=nc.matches;
        if(Array.isArray(nc.notis)) window._cloudNotis=nc.notis;
        applyCloudUI();
        renderMatches(true);
        renderGrid(true);
      }catch(err){}
    }
  });
  window.addEventListener('pagehide',()=>{
    try{
      const slimAll = Array.isArray(all) ? all.slice(0, 600).map(c=>({
        name:c.name,url:c.url,logo:c.logo||'',source:c.source||'',group:c.group||'',
        drm:c.drm||'',license:c.license||'',keyId:c.keyId||'',key:c.key||'',token:c.token||'',headers:c.headers||''
      })) : [];
      const customCache = {};
      if(window._customPlaylistChannels && typeof window._customPlaylistChannels==='object'){
        Object.keys(window._customPlaylistChannels).slice(0, 20).forEach(k=>{
          const arr = window._customPlaylistChannels[k];
          if(Array.isArray(arr) && arr.length){
            customCache[k] = arr.slice(0, 300).map(c=>({
              name:c.name,url:c.url,logo:c.logo||'',source:c.source||'',group:c.group||'',
              _plId:c._plId||'',_plKey:c._plKey||''
            }));
          }
        });
      }
      sessionStorage.setItem('rslive_view_state',JSON.stringify({
        searchQ:isSearchOpen()?document.getElementById('search').value:null,
        currentTab,categoryHomeMode,currentGroupFilter,cat,visibleCount,selectedPlaylistName,categoryViews,
        allMatches,matchSubPage,currentSportFilter,currentTimeFilter,
        all:slimAll,customCache,
        plKey:window._selectedPlaylistKey||null,plId:window._activePlaylistId||'',
        top:document.getElementById('scrollArea')?.scrollTop||0,y:window.scrollY
      }));
    }catch(e){}
  });
  let saved=null;
  try{
    if(performance.getEntriesByType('navigation')[0]?.type==='back_forward') saved=JSON.parse(sessionStorage.getItem('rslive_view_state'));
    if(!saved) saved=JSON.parse(sessionStorage.getItem('rslive_view_state'));
  }catch(e){}
  const showSaved=()=>{
    if(!saved) return;
    renderGrid(false);
    const sa=document.getElementById('scrollArea'); if(sa) sa.scrollTop=saved.top;
    window.scrollTo(0,saved.y);
  };
  if(saved){
    ({currentTab,categoryHomeMode,currentGroupFilter,cat,visibleCount,selectedPlaylistName}=saved);
    if(saved.categoryViews && typeof saved.categoryViews==='object') categoryViews={...categoryViews,...saved.categoryViews};
    if(Array.isArray(saved.all) && saved.all.length){
      all=saved.all;
      isPlaylistLoading=false;
    }
    if(saved.customCache && typeof saved.customCache==='object'){
      window._customPlaylistChannels={...(window._customPlaylistChannels||{}),...saved.customCache};
    }
    if(saved.allMatches?.length){ allMatches=saved.allMatches; ({matchSubPage,currentSportFilter,currentTimeFilter}=saved); }
    window._selectedPlaylistKey=window._selectedPlaylistNameKey=saved.plKey;
    window._activePlaylistId=saved.plId;
    document.querySelectorAll('.bnav').forEach(b=>b.classList.remove('active'));
    document.getElementById(currentTab==='events'?'navEvents':'navCategory')?.classList.add('active');
    const g=document.getElementById('grid'); if(g) g.style.display=currentTab==='events'?'none':'grid';
    syncSubPageBar(); showSaved(); renderMatches(true);
  }
  window.addEventListener('pageshow',(e)=>{
    if(e.persisted && Array.isArray(all) && all.length){
      isPlaylistLoading=false;
      renderGrid(false);
      renderMatches(false);
    }
  });
  Promise.resolve(loadAll()).then(showSaved);
  renderNotis();

  try{ history.replaceState({ rsliveBase: true }, ''); }catch(e){}

  // প্লেয়ার থেকে ব্যাক করলে সার্চ আগের অবস্থায় ফিরবে
  if(typeof saved?.searchQ==='string'){
    document.getElementById('searchBtn')?.onclick?.();
    document.getElementById('search').value='';
    renderGrid(true);
    renderMatches(false);
    showSaved();
  }
  window.addEventListener('popstate',()=>{
    if(_handlingPopState) return;
    _handlingPopState = true;
    try{
      // সার্চ খোলা থাকলে ব্যাক শুধু সার্চ বন্ধ করবে
      if(isSearchOpen()){
        document.getElementById('searchBack')?.onclick?.();
        return;
      }
      if(document.getElementById('playlistsOverlay')?.classList.contains('open')){
        if(document.getElementById('plModalBackdrop')?.classList.contains('open')){ closePlaylistModal(); return; }
        document.getElementById('playlistsOverlay').classList.remove('open');
        unregisterBackHandler('playlists_popup');
        openSettings();
        return;
      }
      if(document.getElementById('networkStreamOverlay')?.classList.contains('open')){
        document.getElementById('networkStreamOverlay').classList.remove('open');
        unregisterBackHandler('network_stream');
        openSettings();
        return;
      }
      if(document.getElementById('aboutOverlay')?.classList.contains('open')){
        document.getElementById('aboutOverlay').classList.remove('open');
        unregisterBackHandler('about');
        openSettings();
        return;
      }
      if(document.getElementById('telePopup')?.classList.contains('open')){
        document.getElementById('telePopup').classList.remove('open');
        unregisterBackHandler('tele');
        return;
      }
      if(document.getElementById('notifOverlay')?.classList.contains('open')){
        document.getElementById('notifOverlay').classList.remove('open');
        unregisterBackHandler('notif');
        return;
      }
      if(document.getElementById('settingsOverlay')?.classList.contains('open')){
        document.getElementById('settingsOverlay').classList.remove('open');
        unregisterBackHandler('settings');
        return;
      }
      if(isSearchOpen()){
        document.getElementById('searchOverlay').classList.remove('open');
        document.body.classList.remove('search-open');
        const si=document.getElementById('search');
        if(si) si.value='';
        document.getElementById('searchCountBar').style.display='none';
        unregisterBackHandler('search');
        syncSubPageBar();
        renderGrid(true);
        renderMatches(true);
        return;
      }
      if(currentGroupFilter){
        currentGroupFilter=null;
        selectedPlaylistName='All';
        categoryHomeMode=true;
        currentTab='category';
        unregisterBackHandler('cat_channels');
        document.querySelectorAll('.bnav').forEach(b=>b.classList.remove('active'));
        document.getElementById('navCategory')?.classList.add('active');
        renderGrid(true);
        const sa=document.getElementById('scrollArea');
        if(sa)sa.scrollTop=0;
        window.scrollTo({top:0});
        return;
      }
      if(eventsMode && currentTab !== 'events'){
        switchTab('events');
        return;
      }
      if(!eventsMode && currentTab !== 'home'){
        switchTab('home');
        return;
      }
      _handlingPopState = false;
      history.back();
    }finally{
      setTimeout(()=>{ _handlingPopState = false; ensureBackGuard(); }, 50);
    }
  });
  const atRoot=()=>!document.querySelector('[id$="Overlay"].open, #telePopup.open, #plModalBackdrop.open')
    && !currentGroupFilter && currentTab === (eventsMode ? 'events' : 'home');
  function ensureBackGuard(){
    if(!atRoot() && !history.state?.rsliveBack){
      try{ history.pushState({ rsliveBack:'guard', ts:Date.now() }, '', '#v'); }catch(e){}
    }
  }
  document.addEventListener('click',()=>setTimeout(ensureBackGuard,0),true);
  new MutationObserver(ensureBackGuard).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
  ensureBackGuard();
  window.handleAppBack=()=>{ if(atRoot()) return false; ensureBackGuard(); history.back(); return true; };
  setInterval(()=>loadMatches(true),60000);
  setInterval(()=>renderMatches(false),1000);
}catch(e){}

/* ===== দলের নাম এক লাইনে; লম্বা হলে ডানে-বামে দোলে ===== */
(function(){
  const st=document.createElement('style');
  st.textContent=`
.match-team b{display:block!important;white-space:nowrap!important;overflow:hidden!important;-webkit-line-clamp:unset!important;min-width:0!important;max-width:100%!important;flex:0 1 auto!important}
.match-team b>span{display:inline-block;white-space:nowrap}
#matchesGrid .match-team b.run>span{animation:teamSwing 5s ease-in-out infinite alternate!important}
@keyframes teamSwing{0%,18%{transform:translateX(0)}82%,100%{transform:translateX(var(--shift))}}`;
  document.head.appendChild(st);

  const fit=new ResizeObserver(list=>list.forEach(({target:b})=>{
    const extra=b.firstElementChild ? b.firstElementChild.offsetWidth-b.clientWidth : 0;
    b.classList.toggle('run', b.clientWidth>0 && extra>1);
    b.style.setProperty('--shift', -extra+'px');
  }));
  function wrap(){
    document.querySelectorAll('.match-team b').forEach(b=>{
      if(b.firstElementChild) return;
      const s=document.createElement('span');
      s.textContent=b.textContent;
      b.replaceChildren(s);
      fit.observe(b);
    });
  }
  new MutationObserver(wrap).observe(document.body,{childList:true,subtree:true});
  wrap();
})();

/* ===== সার্চে শুধু লিস্ট, আর টিম লোগোর সাদা বর্ডার একদম চিকন ===== */
(function(){
  const st=document.createElement('style');
  st.textContent=`
body.search-open #sportFilterBar,body.search-open #timeFilterBar{display:none!important}
.match-card .team-logo-wrap{border:0!important;padding:0!important}
.match-card .team-logo-wrap img{padding:1px!important}`;
  document.head.appendChild(st);
})();

/* ===== প্লেয়ার থেকে ফিরলে সার্চ বক্স খালি থাকবে ===== */
window.addEventListener('pageshow',e=>{
  const i=document.getElementById('search');
  if(e.persisted&&i&&i.value){ i.value=''; i.dispatchEvent(new Event('input')); }
});

/* ===== প্লেয়ার একই পেজের ওপরে খোলে; ব্যাক করলে আগের পেজেই ফেরে ===== */
function openPlayer(url){
  document.getElementById('playerFrame')?.remove();
  const f=document.createElement('iframe');
  f.id='playerFrame';
  f.allow='autoplay; fullscreen; encrypted-media; picture-in-picture; screen-wake-lock';
  f.allowFullscreen=true;
  f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483646;background:#090C10;opacity:1';
  f.src=url+'&hb=1';
  showPlayerLoader(f);
  document.body.appendChild(f);
  if(history.state?.rsliveBack!=='player') history.pushState({rsliveBack:'player'},'','#v');
}
(function(){
  window.addEventListener('popstate',e=>{
    const f=document.getElementById('playerFrame');
    if(!f) return;
    e.stopImmediatePropagation();
    f.remove();
    const i=document.getElementById('search');
    if(i&&i.value){ i.value=''; i.dispatchEvent(new Event('input')); }
  },true);
  const appBack=window.handleAppBack;
  window.handleAppBack=()=>{
    if(document.getElementById('playerFrame')){ history.back(); return true; }
    return appBack ? appBack() : false;
  };
})();

/* ===== মুভি পোস্টারের নামের বক্স চিকন ===== */
(function(){
  const st=document.createElement('style');
  st.textContent=`
body.view-movie #grid .card{min-height:0!important;padding-bottom:0!important;gap:0!important}
body.view-movie #grid .card .c-txt{flex:0 0 24px!important;height:26px!important;min-height:0!important;border-top:2px solid #FF7A00!important;padding:0 4px!important;margin:0!important}
body.view-movie #grid .card p{font-size:10.5px!important;line-height:24px!important;display:block!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;width:100%!important;margin:0!important}`;
  document.head.appendChild(st);
})();

/* ===== চ্যানেল ও মুভি তালিকা সেভ থাকে, তাই পরের বার সাথে সাথে দেখায় ===== */
function restoreChannelCache(){
  if(all.length) return;
  try{
    const list=JSON.parse(localStorage.getItem('rslive_channels_v1')||'[]');
    all=list.map(c=>({...c,_cached:true}));
    if(all.length) _catCache=null;
  }catch(e){}
}
function saveChannelCache(){
  const isFM=c=>/full\s*-?\s*movie/i.test(c.group+' '+c.source);
  const own=all.filter(c=>!c._plId);
  const movies=own.filter(isFM).slice(0,1500);
  const tv=own.filter(c=>!isFM(c));
  // ফোনে জায়গা কম হলে ধাপে ধাপে ছোট তালিকা সেভ হবে
  for(const n of [3000,800,0]){
    try{ localStorage.setItem('rslive_channels_v1',JSON.stringify(movies.concat(tv.slice(0,n)))); return; }catch(e){}
  }
}

/* ===== সব মুভি পোস্টার সমান মাপে কার্ড ভরে থাকবে ===== */
(function(){
  const st=document.createElement('style');
  st.textContent=`
body.view-movie #grid .card .logo-wrap{width:100%!important;height:auto!important;padding:0!important;aspect-ratio:2/3!important}
body.view-movie #grid .card img{width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:2/3!important;object-fit:cover!important;padding:0!important;border-radius:0!important}`;
  document.head.appendChild(st);
})();

/* ===== হেডারে চাপ দিলে পেজ রিলোড ছাড়াই নতুন করে লোড ===== */
let _refreshing=false;
function softRefresh(){
  document.getElementById('searchBack')?.onclick?.();
  switchTab('events');
  document.getElementById('scrollArea')?.scrollTo(0,0);
  window.scrollTo(0,0);
  if(_refreshing) return;
  _refreshing=true;
  Promise.allSettled([loadMatches(true),loadAll()]).then(()=>{_refreshing=false;});
}

// অ্যাপ খোলার সাথে সাথেই প্লেয়ারের ফাইল নামিয়ে রাখা, যাতে প্রথমবারও দেরি না হয়
(function(){
  const add=(rel,href,as)=>{const l=document.createElement('link');l.rel=rel;l.href=href;if(as)l.as=as;document.head.appendChild(l);};
  add('preconnect','https://cdn.jsdelivr.net');
  add('preload','https://cdn.jsdelivr.net/npm/hls.js@1.5.20/dist/hls.min.js','script');
  fetch('player.html').then(r=>r.text()).catch(()=>{});
})();

/* ===== হেডারের নামে চাপ দিলে সাইটটি নতুন করে খুলবে ===== */
(function(){
  const HOME='https://rslivego.pages.dev/';
  function bind(){
    const logo=document.getElementById('logoTap');
    if(!logo) return false;
    logo.onclick=async()=>{
      // সাইটে পৌঁছানো না গেলে এরর পেজে না গিয়ে শুধু ডেটা নতুন করে লোড হবে
      try{
        const r=await fetch(HOME,{cache:'reload'});
        if(!r.ok) throw 0;
        window.location.replace(HOME);
      }catch(e){ softRefresh(); }
    };
    return true;
  }
  let tries=0;
  const t=setInterval(()=>{ if(bind()||++tries>50) clearInterval(t); },200);
})();

/* ===== ক্লিক করার সাথে সাথে প্লেয়ারের কাঠামো ও লোডিং দেখায় ===== */
function showPlayerLoader(frame){
  document.getElementById('playerWait')?.remove();
  const w=document.createElement('div');
  w.id='playerWait';
  w.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#090C10;pointer-events:none;font-family:system-ui,sans-serif;color:#fff';
  w.innerHTML='<div style="display:flex;align-items:center;gap:12px;padding:14px 12px;border-bottom:1px solid #171D25"><b style="font-size:21px;white-space:nowrap">RS <span style="color:#FF7A00">LIVE</span> GO</b><span data-name style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span></div>'+
    '<div style="margin:12px auto 0;width:calc(100% - 24px);max-width:900px;aspect-ratio:16/9;border-radius:15px;background:#000;border:1px solid #222A35;display:flex;align-items:center;justify-content:center"><svg width="54" height="54" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="#FF7A00" stroke-width="4" stroke-linecap="round" stroke-dasharray="80 126"><animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="0.7s" repeatCount="indefinite"/></circle></svg></div>';
  w.querySelector('[data-name]').textContent=new URL(frame.getAttribute('src'),location.href).searchParams.get('name')||'';
  document.body.appendChild(w);
  const started=Date.now();
  const timer=setInterval(()=>{
    let ready=false;
    try{ ready=!!frame.contentDocument?.getElementById('controls'); }catch(e){}
    if(ready||(frame.isConnected===false&&Date.now()-started>100)||Date.now()-started>10000){ clearInterval(timer); w.remove(); }
  },80);
}
