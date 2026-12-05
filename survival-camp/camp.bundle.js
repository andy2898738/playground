(()=>{var Sr=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],Et={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,color:"#f97316",leafColor:"#3d7c54"}},ht={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12}},tn=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],tt={};Object.values(Et).forEach(r=>{tt[`seed_${r.id}`]={id:`seed_${r.id}`,name:r.seedName,icon:`${r.icon}\u{1F331}`,category:"seed",cropId:r.id,buyPrice:r.seedPrice,sellPrice:0},tt[`crop_${r.id}`]={id:`crop_${r.id}`,name:r.name,icon:r.icon,category:"crop",cropId:r.id,sellPrice:r.sellPrice}});Object.values(ht).forEach(r=>{tt[`egg_${r.id}`]={id:`egg_${r.id}`,name:r.eggName,icon:r.icon,category:"egg",animalId:r.id,buyPrice:r.eggPrice,sellPrice:Math.floor(r.eggPrice*.5)},tt[r.meatId]={id:r.meatId,name:r.meatName,icon:r.meatIcon,category:"meat",animalId:r.id,sellPrice:r.meatSellPrice}});tn.forEach(r=>{tt[r.id]={id:r.id,name:r.name,icon:r.icon,category:"dish",sellPrice:r.sellPrice}});var Er=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:100,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:120,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:250,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:180,desc:"\u64F4\u5927\u7267\u5834\u7A7A\u9593\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:80,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"}];function Vt(r){let e=Math.max(0,Math.ceil(r));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),i=Math.floor(e%3600/60),n=e%60;return t>0?`${t}\u6642${i>0?i+"\u5206":""}`:i>0?`${i}\u5206${n>0&&i<5?n+"\u79D2":""}`:`${n}\u79D2`}var gh="tower_camp_v3_";function nl(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:12},(r,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0}}}function il(r){let e=nl();if(!r||typeof r!="object")return e;let t=Array.from({length:12},(s,a)=>{let o=Array.isArray(r.plots)&&r.plots[a]?r.plots[a]:null;return{index:a,cropId:o&&Et[o.cropId]?o.cropId:null,plantedAt:o&&Number(o.plantedAt)||0,watered:!!(o&&o.watered)}}),i=new Set([...e.ownedFurniture,...Array.isArray(r.ownedFurniture)?r.ownedFurniture:[]]),n=Array.isArray(r.placedFurniture)?[...new Set(r.placedFurniture)].filter(s=>Sr.some(a=>a.id===s)):[...e.placedFurniture];return{version:3,ownedFurniture:[...i],placedFurniture:n,upgrades:Array.isArray(r.upgrades)?[...new Set(r.upgrades)]:[],plots:t,incubators:Array.isArray(r.incubators)?r.incubators.filter(s=>s&&ht[s.animalId]):[],animals:Array.isArray(r.animals)?r.animals.filter(s=>s&&ht[s.animalId]):[],bag:r.bag&&typeof r.bag=="object"?{...r.bag}:{...e.bag},chest:r.chest&&typeof r.chest=="object"?{...r.chest}:{},stats:{...e.stats,...r.stats||{}}}}var Tr=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="night",this.camp=nl(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${gh}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=il(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object")&&t.type==="TOWER_SESSION_SNAPSHOT"){this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this.guestId=t.guestId||"guest",(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let i=t.playerData||{};Number.isFinite(Number(i.coins))&&(this.coins=Math.max(0,Math.round(Number(i.coins)))),i.nickname&&(this.nickname=String(i.nickname)),Array.isArray(i.logs)&&(this.logs=i.logs.slice(0,30)),i.camp?this.camp=il(i.camp):this._loadLocalFallback(),this._saveLocal(),this.emit()}}),this.isEmbedded)try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}persist(e=""){this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>{try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,persistCloud:!0,reason:e},"*")}catch{}},120))}exitToLobby(){this.persist("\u96E2\u958B\u6C42\u751F\u71DF\u5730"),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"1F"},"*"):window.location.href="../index.html"}addLog(e,t){let i={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[i,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let i=Math.round(this.coins+e);return i<0?!1:(this.coins=i,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}getUnlockedPlotCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getPenCapacity(){return this.hasUpgrade("pen_6")?6:3}getChestCapacity(){return this.hasUpgrade("chest_40")?40:20}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}addItem(e,t,i=1){let n=e==="chest"?this.camp.chest:this.camp.bag;n[t]=(n[t]||0)+i,n[t]<=0&&delete n[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let n=(OUTFIT_SLOTS[e]||[]).find(a=>a.id===t);if(!n)return!1;let s=this.camp.ownedOutfits.includes(t);if(!s){if(this.coins<n.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n.price} \u5E63`),!1;this.mutateCoins(-n.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${n.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(s?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${n.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${n.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=Sr.find(s=>s.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let n=this.camp.placedFurniture.indexOf(e);return n>=0?(this.camp.placedFurniture.splice(n,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let i=Et[e.cropId],n=e.watered?i.growSec*.8:i.growSec,s=Math.max(0,(t-e.plantedAt)/1e3),a=Math.min(1,s/n);return{state:a>=1?"ready":"growing",pct:a,remSec:Math.max(0,n-s)}}plantPlot(e,t){if(e>=this.getUnlockedPlotCount())return!1;let i=this.camp.plots[e],n=Et[t];if(!i||!n||i.cropId)return!1;let s=`seed_${t}`;if((this.camp.bag[s]||0)>0)this.addItem("bag",s,-1);else if(n.seedPrice!==0)if(this.coins>=n.seedPrice)this.mutateCoins(-n.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${n.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${n.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return i.cropId=t,i.plantedAt=Date.now(),i.watered=!1,this.persist(`\u7A2E\u690D ${n.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${n.icon} ${n.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let i=Et[t.cropId];return this.addItem("bag",`crop_${i.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${i.name}`),this.toast(`\u{1F389} \u6536\u6210 ${i.icon} ${i.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let i=0;i<this.getUnlockedPlotCount();i++){let n=this.camp.plots[i];n.cropId&&this.getPlotProgress(n,t).state==="ready"&&(this.addItem("bag",`crop_${Et[n.cropId].id}`,1),n.cropId=null,n.plantedAt=0,n.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,i])=>(this.camp.bag[t]||0)>=i)}cookRecipe(e,t=!1){let i=tn.find(n=>n.id===e);if(!i)return!1;if(i.station==="kitchen"&&!this.hasUpgrade("kitchen"))return this.toast("\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08100 \u5E63\uFF09\uFF01"),!1;if(!this.canCook(i))return this.toast("\u{1F9FA} \u80CC\u5305\u98DF\u6750\u4E0D\u8DB3\uFF08\u82E5\u653E\u5728\u5132\u7269\u7BB1\u8ACB\u5148\u53D6\u51FA\uFF09"),!1;if(Object.entries(i.ingredients).forEach(([n,s])=>this.addItem("bag",n,-s)),this.addItem("bag",i.id,1),this.camp.stats.cookedDishes+=1,t){let n=Math.max(5,Math.round(i.sellPrice*.25));this.mutateCoins(n,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${i.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${i.icon} ${i.name}\uFF0C\u984D\u5916\u7372\u5F97 +${n} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${i.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${i.icon} ${i.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}startIncubate(e){let t=ht[e];if(!t)return!1;if(this.getCurrentAnimalSlotsUsed()>=this.getPenCapacity())return this.toast(`\u{1F3E1} \u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getPenCapacity()} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let i=`egg_${e}`;return(this.camp.bag[i]||0)<=0?!1:(this.addItem("bag",i,-1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${t.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${t.eggName} \u653E\u9032\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let i=ht[e.animalId],n=Math.max(0,(t-e.startAt)/1e3),s=Math.min(1,n/i.hatchSec);return{ready:s>=1,pct:s,remSec:Math.max(0,i.hatchSec-n)}}hatchEgg(e){let t=this.camp.incubators.findIndex(s=>s.uid===e);if(t<0)return!1;let i=this.camp.incubators[t];if(!this.getEggProgress(i).ready)return!1;let n=ht[i.animalId];return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:i.animalId,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${n.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${n.animalIcon} ${n.name} \u9032\u5165\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let i=ht[e.animalId],n=e.fedCount>0?i.growSec*.5:i.growSec,s=Math.max(0,(t-e.bornAt)/1e3),a=Math.min(1,s/n);return{ready:a>=1,pct:a,remSec:Math.max(0,n-s)}}feedAnimal(e){let t=this.camp.animals.find(n=>n.uid===e);if(!t||t.fedCount>0)return!1;let i=Object.keys(this.camp.bag).find(n=>n.startsWith("crop_")&&this.camp.bag[n]>0);return i?(this.addItem("bag",i,-1),t.fedCount=1,this.persist("\u9935\u98DF\u52D5\u7269"),this.toast(`\u{1F955} \u9935\u98DF ${tt[i].name} \u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F 50%\uFF01`),!0):(this.toast("\u{1F331} \u80CC\u5305\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(s=>s.uid===e);if(t<0)return!1;let i=this.camp.animals[t];if(!this.getAnimalProgress(i).ready)return!1;let n=ht[i.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",n.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${n.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${n.meatIcon} ${n.meatName} x1\uFF01`),!0}buyItem(e,t=1){let i=tt[e];if(!i||typeof i.buyPrice!="number")return!1;let n=i.buyPrice*t;return n>0&&this.coins<n?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n} \u5E63`),!1):(n>0&&this.mutateCoins(-n,`\u8CFC\u8CB7 ${i.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${i.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${i.icon} ${i.name} x${t}`),!0)}sellItem(e,t=1){let i=tt[e],n=this.camp.bag[e]||0;if(!i||!i.sellPrice||n<t)return!1;this.addItem("bag",e,-t);let s=i.sellPrice*t;return this.mutateCoins(s,`\u8CA9\u8CE3 ${i.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${i.name} x${t}\uFF0C\u7372\u5F97 +${s} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([i,n])=>{let s=tt[i];!s||!s.sellPrice||n<=0||(s.category==="crop"||s.category==="meat"||s.category==="dish")&&(this.addItem("bag",i,-n),e+=s.sellPrice*n,t+=n)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=Er.find(i=>i.id===e);return!t||this.hasUpgrade(e)?!1:t.requires&&!this.hasUpgrade(t.requires)?(this.toast("\u{1F512} \u8ACB\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF01"),!1):this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}};var Ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Ic=1,zo=2,di=3,Ri=0,_t=1;var Uc=2;var ki=100;var Fa=204,Ba=205;var Dc=0,_h=1,vh=2,wi=0,yh=1,xh=2,Mh=3,Ho=4,bh=5,Sh=6;var Nc=300,En=301,Tn=302,za=303,Ha=304,ks=306,wn=1e3,pi=1001,ka=1002,Mt=1003,rl=1004;var ta=1005;var qt=1006,Eh=1007;var ns=1008;var Xi=1009;var ko=1012,Oc=1013,Ei=1014,Ti=1015,er=1016,Fc=1017,Bc=1018,ji=1020;var ei=1023;var qi=1026,An=1027;var zc=1029;var Hc=1031,kc=1033,ia=33776,na=33777,ra=33778,sa=33779,sl=35840,al=35841,ol=35842,ll=35843,Gc=36196,cl=37492,hl=37496,ul=37808,dl=37809,pl=37810,ml=37811,fl=37812,gl=37813,_l=37814,vl=37815,yl=37816,xl=37817,Ml=37818,bl=37819,Sl=37820,El=37821,aa=36492,Tl=36494,wl=36495;var Al=36284,Rl=36285,Cl=36286;var rs=2300,ss=2301,oa=2302,Pl=2400,Ll=2401,Il=2402;var Vc=3e3,Yi=3001;var ti="",st="srgb",mi="srgb-linear",Go="display-p3",Gs="display-p3-linear",as="linear",$e="srgb",os="rec709",ls="p3";var nn=7680;var Ul=35044;var Dl="300 es",Ga=1035,Rn=2e3,cs=2001,ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nl=1234567,Mn=Math.PI/180,tr=180/Math.PI;function Qi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(mt[255&r]+mt[r>>8&255]+mt[r>>16&255]+mt[r>>24&255]+"-"+mt[255&e]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[63&t|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[255&i]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]).toLowerCase()}function at(r,e,t){return Math.max(e,Math.min(t,r))}function Va(r,e){return(r%e+e)%e}function Yn(r,e,t){return(1-t)*r+t*e}function Wa(r){return(r&r-1)==0&&r!==0}function hs(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function yn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function yt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Vs={DEG2RAD:Mn,RAD2DEG:tr,generateUUID:Qi,clamp:at,euclideanModulo:Va,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Yn,damp:function(r,e,t,i){return Yn(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(Va(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Nl=r);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Mn},radToDeg:function(r){return r*tr},isPowerOfTwo:Wa,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:hs,setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),p=s((e-i)/2),u=a((e-i)/2),d=s((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*p,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*p,o*c);break;case"ZXZ":r.set(l*p,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:yt,denormalize:yn},re=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],d=i[5],f=i[8],v=n[0],m=n[3],y=n[6],_=n[1],g=n[4],M=n[7],R=n[2],E=n[5],w=n[8];return s[0]=a*v+o*_+l*R,s[3]=a*m+o*g+l*E,s[6]=a*y+o*M+l*w,s[1]=c*v+h*_+p*R,s[4]=c*m+h*g+p*E,s[7]=c*y+h*M+p*w,s[2]=u*v+d*_+f*R,s[5]=u*m+d*g+f*E,s[8]=u*y+d*M+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*s,d=c*s-a*l,f=t*p+i*u+n*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=p*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=u*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(la.makeScale(e,t)),this}rotate(e){return this.premultiply(la.makeRotation(-e)),this}translate(e,t){return this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},la=new Ue;function Wc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function us(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Th(){let r=us("canvas");return r.style.display="block",r}var Ol={};function $n(r){r in Ol||(Ol[r]=!0,console.warn(r))}var Fl=new Ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bl=new Ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wr={[mi]:{transfer:as,primaries:os,toReference:r=>r,fromReference:r=>r},[st]:{transfer:$e,primaries:os,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Gs]:{transfer:as,primaries:ls,toReference:r=>r.applyMatrix3(Bl),fromReference:r=>r.applyMatrix3(Fl)},[Go]:{transfer:$e,primaries:ls,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Bl),fromReference:r=>r.applyMatrix3(Fl).convertLinearToSRGB()}},wh=new Set([mi,Gs]),Ve={enabled:!0,_workingColorSpace:mi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!wh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=wr[e].toReference;return(0,wr[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return wr[r].primaries},getTransfer:function(r){return r===ti?as:wr[r].transfer}};function bn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ca(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var rn,ds=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rn===void 0&&(rn=us("canvas")),rn.width=e.width,rn.height=e.height;let i=rn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*bn(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*bn(t[i]/255)):t[i]=bn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ah=0,ps=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Qi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(ha(n[a].image)):s.push(ha(n[a]))}else s=ha(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function ha(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ds.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rh=0,Ot=class r extends ii{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Qi(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:($n("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Yi?st:ti),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $n("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===st?Yi:Vc}set encoding(e){$n("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Yi?st:ti}};Ot.DEFAULT_IMAGE=null,Ot.DEFAULT_MAPPING=Nc,Ot.DEFAULT_ANISOTROPY=1;var Ye=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],f=l[9],v=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,M=(d+1)/2,R=(y+1)/2,E=(h+u)/4,w=(p+v)/4,N=(f+m)/4;return g>M&&g>R?g<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(g),n=E/i,s=w/i):M>R?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=E/n,s=N/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=w/s,n=N/s),this.set(i,n,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(p-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends ii{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&($n("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Yi?st:ti),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ot(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ps(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Xa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ms=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ja=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],p=i[n+3],u=s[a+0],d=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=d,e[t+2]=f,void(e[t+3]=v);if(p!==v||l!==u||c!==d||h!==f){let m=1-o,y=l*u+c*d+h*f+p*v,_=y>=0?1:-1,g=1-y*y;if(g>Number.EPSILON){let R=Math.sqrt(g),E=Math.atan2(R,y*_);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}let M=o*_;if(l=l*m+u*M,c=c*m+d*M,h=h*m+f*M,p=p*m+v*M,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=R,c*=R,h*=R,p*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],p=s[a],u=s[a+1],d=s[a+2],f=s[a+3];return e[t]=o*f+h*p+l*d-c*u,e[t+1]=l*f+h*u+c*p-o*d,e[t+2]=c*f+h*d+o*u-l*p,e[t+3]=h*f-o*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),p=o(s/2),u=l(i/2),d=l(n/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*p+c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p-u*d*f;break;case"YXZ":this._x=u*h*p+c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p+u*d*f;break;case"ZXY":this._x=u*h*p-c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p-u*d*f;break;case"ZYX":this._x=u*h*p-c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p+u*d*f;break;case"YZX":this._x=u*h*p+c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p-u*d*f;break;case"XZY":this._x=u*h*p-c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*n+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*p+this._w*u,this._x=i*p+this._x*u,this._y=n*p+this._y*u,this._z=s*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),p=2*(s*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-s*p,this.z=n+l*p+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new b,zl=new Pt,ni=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wt):Wt.fromBufferAttribute(s,a),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gn),Rr.subVectors(this.max,Gn),sn.subVectors(e.a,Gn),an.subVectors(e.b,Gn),on.subVectors(e.c,Gn),yi.subVectors(an,sn),xi.subVectors(on,an),Oi.subVectors(sn,on);let t=[0,-yi.z,yi.y,0,-xi.z,xi.y,0,-Oi.z,Oi.y,yi.z,0,-yi.x,xi.z,0,-xi.x,Oi.z,0,-Oi.x,-yi.y,yi.x,0,-xi.y,xi.x,0,-Oi.y,Oi.x,0];return!!da(t,sn,an,on,Rr)&&(t=[1,0,0,0,1,0,0,0,1],!!da(t,sn,an,on,Rr)&&(Cr.crossVectors(yi,xi),t=[Cr.x,Cr.y,Cr.z],da(t,sn,an,on,Rr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Wt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new b,new b,new b,new b,new b,new b,new b,new b],Wt=new b,Ar=new ni,sn=new b,an=new b,on=new b,yi=new b,xi=new b,Oi=new b,Gn=new b,Rr=new b,Cr=new b,Fi=new b;function da(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Fi.fromArray(r,s);let o=n.x*Math.abs(Fi.x)+n.y*Math.abs(Fi.y)+n.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ch=new ni,Vn=new b,pa=new b,ri=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ch.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vn.subVectors(e,this.center);let t=Vn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Vn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vn.copy(e.center).add(pa)),this.expandByPoint(Vn.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new b,ma=new b,Pr=new b,Mi=new b,fa=new b,Lr=new b,ga=new b,gi=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ma.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(ma);let s=.5*e.distanceTo(t),a=-this.direction.dot(Pr),o=Mi.dot(this.direction),l=-Mi.dot(Pr),c=Mi.lengthSq(),h=Math.abs(1-a*a),p,u,d,f;if(h>0)if(p=a*l-o,u=a*o-l,f=s*h,p>=0)if(u>=-f)if(u<=f){let v=1/h;p*=v,u*=v,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-f?(p=Math.max(0,-(-a*s+o)),u=p>0?-s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c):u<=f?(p=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(p=Math.max(0,-(a*s+o)),u=p>0?s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c);else u=a>0?-s:s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),n&&n.copy(ma).addScaledVector(Pr,u),d}intersectSphere(e,t){li.subVectors(e.center,this.origin);let i=li.dot(this.direction),n=li.dot(li)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,n,s){fa.subVectors(t,e),Lr.subVectors(i,e),ga.crossVectors(fa,Lr);let a,o=this.direction.dot(ga);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Mi.subVectors(this.origin,e);let l=a*this.direction.dot(Lr.crossVectors(Mi,Lr));if(l<0)return null;let c=a*this.direction.dot(fa.cross(Mi));if(c<0||l+c>o)return null;let h=-a*Mi.dot(ga);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class r{constructor(e,t,i,n,s,a,o,l,c,h,p,u,d,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,p,u,d,f,v,m)}set(e,t,i,n,s,a,o,l,c,h,p,u,d,f,v,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=n,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=p,y[14]=u,y[3]=d,y[7]=f,y[11]=v,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/ln.setFromMatrixColumn(e,0).length(),s=1/ln.setFromMatrixColumn(e,1).length(),a=1/ln.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*p,f=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+f*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=f+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*p,f=c*h,v=c*p;t[0]=u+v*o,t[4]=f*o-d,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=d*o-f,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*p,f=c*h,v=c*p;t[0]=u-v*o,t[4]=-a*p,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*p,f=o*h,v=o*p;t[0]=l*h,t[4]=f*c-d,t[8]=u*c+v,t[1]=l*p,t[5]=v*c+u,t[9]=d*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-u*p,t[8]=f*p+d,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*p+f,t[10]=u-v*p}else if(e.order==="XZY"){let u=a*l,d=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+v,t[5]=a*h,t[9]=d*p-f,t[2]=f*p-d,t[6]=o*h,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ph,e,Lh)}lookAt(e,t,i){let n=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),bi.crossVectors(i,Rt),bi.lengthSq()===0&&(Math.abs(i.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),bi.crossVectors(i,Rt)),bi.normalize(),Ir.crossVectors(Rt,bi),n[0]=bi.x,n[4]=Ir.x,n[8]=Rt.x,n[1]=bi.y,n[5]=Ir.y,n[9]=Rt.y,n[2]=bi.z,n[6]=Ir.z,n[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],d=i[13],f=i[2],v=i[6],m=i[10],y=i[14],_=i[3],g=i[7],M=i[11],R=i[15],E=n[0],w=n[4],N=n[8],U=n[12],O=n[1],Y=n[5],C=n[9],X=n[13],V=n[2],ae=n[6],me=n[10],ie=n[14],q=n[3],Q=n[7],z=n[11],Z=n[15];return s[0]=a*E+o*O+l*V+c*q,s[4]=a*w+o*Y+l*ae+c*Q,s[8]=a*N+o*C+l*me+c*z,s[12]=a*U+o*X+l*ie+c*Z,s[1]=h*E+p*O+u*V+d*q,s[5]=h*w+p*Y+u*ae+d*Q,s[9]=h*N+p*C+u*me+d*z,s[13]=h*U+p*X+u*ie+d*Z,s[2]=f*E+v*O+m*V+y*q,s[6]=f*w+v*Y+m*ae+y*Q,s[10]=f*N+v*C+m*me+y*z,s[14]=f*U+v*X+m*ie+y*Z,s[3]=_*E+g*O+M*V+R*q,s[7]=_*w+g*Y+M*ae+R*Q,s[11]=_*N+g*C+M*me+R*z,s[15]=_*U+g*X+M*ie+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],d=e[14];return e[3]*(+s*l*p-n*c*p-s*o*u+i*c*u+n*o*d-i*l*d)+e[7]*(+t*l*d-t*c*u+s*a*u-n*a*d+n*c*h-s*l*h)+e[11]*(+t*c*p-t*o*d-s*a*p+i*a*d+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*p+t*o*u+n*a*p-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],d=e[11],f=e[12],v=e[13],m=e[14],y=e[15],_=p*m*c-v*u*c+v*l*d-o*m*d-p*l*y+o*u*y,g=f*u*c-h*m*c-f*l*d+a*m*d+h*l*y-a*u*y,M=h*v*c-f*p*c+f*o*d-a*v*d-h*o*y+a*p*y,R=f*p*l-h*v*l-f*o*u+a*v*u+h*o*m-a*p*m,E=t*_+i*g+n*M+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=_*w,e[1]=(v*u*s-p*m*s-v*n*d+i*m*d+p*n*y-i*u*y)*w,e[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*y+i*l*y)*w,e[3]=(p*l*s-o*u*s-p*n*c+i*u*c+o*n*d-i*l*d)*w,e[4]=g*w,e[5]=(h*m*s-f*u*s+f*n*d-t*m*d-h*n*y+t*u*y)*w,e[6]=(f*l*s-a*m*s-f*n*c+t*m*c+a*n*y-t*l*y)*w,e[7]=(a*u*s-h*l*s+h*n*c-t*u*c-a*n*d+t*l*d)*w,e[8]=M*w,e[9]=(f*p*s-h*v*s-f*i*d+t*v*d+h*i*y-t*p*y)*w,e[10]=(a*v*s-f*o*s+f*i*c-t*v*c-a*i*y+t*o*y)*w,e[11]=(h*o*s-a*p*s-h*i*c+t*p*c+a*i*d-t*o*d)*w,e[12]=R*w,e[13]=(h*v*n-f*p*n+f*i*u-t*v*u-h*i*m+t*p*m)*w,e[14]=(f*o*n-a*v*n-f*i*l+t*v*l+a*i*m-t*o*m)*w,e[15]=(a*p*n-h*o*n+h*i*l-t*p*l-a*i*u+t*o*u)*w,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,p=o+o,u=s*c,d=s*h,f=s*p,v=a*h,m=a*p,y=o*p,_=l*c,g=l*h,M=l*p,R=i.x,E=i.y,w=i.z;return n[0]=(1-(v+y))*R,n[1]=(d+M)*R,n[2]=(f-g)*R,n[3]=0,n[4]=(d-M)*E,n[5]=(1-(u+y))*E,n[6]=(m+_)*E,n[7]=0,n[8]=(f+g)*w,n[9]=(m-_)*w,n[10]=(1-(u+v))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=ln.set(n[0],n[1],n[2]).length(),a=ln.set(n[4],n[5],n[6]).length(),o=ln.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Xt.copy(this);let l=1/s,c=1/a,h=1/o;return Xt.elements[0]*=l,Xt.elements[1]*=l,Xt.elements[2]*=l,Xt.elements[4]*=c,Xt.elements[5]*=c,Xt.elements[6]*=c,Xt.elements[8]*=h,Xt.elements[9]*=h,Xt.elements[10]*=h,t.setFromRotationMatrix(Xt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),p=(t+e)/(t-e),u=(i+n)/(i-n),d,f;if(o===Rn)d=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==cs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),p=1/(a-s),u=(t+e)*c,d=(i+n)*h,f,v;if(o===Rn)f=(a+s)*p,v=-2*p;else{if(o!==cs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*p,v=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ln=new b,Xt=new Pe,Ph=new b(0,0,0),Lh=new b(1,1,1),bi=new b,Ir=new b,Rt=new b,Hl=new Pe,kl=new Pt,fs=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],p=n[2],u=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kl.setFromEuler(this),this.setFromQuaternion(kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Ih=0,Gl=new b,cn=new Pt,ci=new Pe,Ur=new b,Wn=new b,Uh=new b,Dh=new Pt,Vl=new b(1,0,0),Wl=new b(0,1,0),Xl=new b(0,0,1),Nh={type:"added"},Oh={type:"removed"},vt=class r extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new b,t=new fs,i=new Pt,n=new b(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ue}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.multiply(cn),this}rotateOnWorldAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.premultiply(cn),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ur.copy(e):Ur.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Wn,Ur,this.up):ci.lookAt(Ur,Wn,this.up),this.quaternion.setFromRotationMatrix(ci),n&&(ci.extractRotation(n.matrixWorld),cn.setFromRotationMatrix(ci),this.quaternion.premultiply(cn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Nh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,e,Uh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,Dh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};vt.DEFAULT_UP=new b(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=new b,hi=new b,_a=new b,ui=new b,hn=new b,un=new b,jl=new b,va=new b,ya=new b,xa=new b,Dr=!1,Wi=class r{constructor(e=new b,t=new b,i=new b){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),jt.subVectors(e,t),n.cross(jt);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){jt.subVectors(n,t),hi.subVectors(i,t),_a.subVectors(e,t);let a=jt.dot(jt),o=jt.dot(hi),l=jt.dot(_a),c=hi.dot(hi),h=hi.dot(_a),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,ui)!==null&&ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(e,t,i,n,s,a,o,l){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),this.getInterpolation(e,t,i,n,s,a,o,l)}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static isFrontFacing(e,t,i,n){return jt.subVectors(i,t),hi.subVectors(e,t),jt.cross(hi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),.5*jt.cross(hi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return Dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;hn.subVectors(n,i),un.subVectors(s,i),va.subVectors(e,i);let l=hn.dot(va),c=un.dot(va);if(l<=0&&c<=0)return t.copy(i);ya.subVectors(e,n);let h=hn.dot(ya),p=un.dot(ya);if(h>=0&&p<=h)return t.copy(n);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(hn,a);xa.subVectors(e,s);let d=hn.dot(xa),f=un.dot(xa);if(f>=0&&d<=f)return t.copy(s);let v=d*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(un,o);let m=h*f-d*p;if(m<=0&&p-h>=0&&d-f>=0)return jl.subVectors(s,n),o=(p-h)/(p-h+(d-f)),t.copy(n).addScaledVector(jl,o);let y=1/(m+v+u);return a=v*y,o=u*y,t.copy(i).addScaledVector(hn,a).addScaledVector(un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Ma(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ve.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ve.workingColorSpace){if(e=Va(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ma(a,s,e+1/3),this.g=Ma(a,s,e),this.b=Ma(a,s,e-1/3)}return Ve.toWorkingColorSpace(this,n),this}setStyle(e,t=st){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let i=Xc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return Ve.fromWorkingColorSpace(ft.copy(this),e),65536*Math.round(at(255*ft.r,0,255))+256*Math.round(at(255*ft.g,0,255))+Math.round(at(255*ft.b,0,255))}getHexString(e=st){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(ft.copy(this),t);let i=ft.r,n=ft.g,s=ft.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(n-s)/p+(n<s?6:0);break;case n:l=(s-i)/p+2;break;case s:l=(i-n)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(ft.copy(this),t),e.r=ft.r,e.g=ft.g,e.b=ft.b,e}getStyle(e=st){Ve.fromWorkingColorSpace(ft.copy(this),e);let t=ft.r,i=ft.g,n=ft.b;return e!==st?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Nr);let i=Yn(Si.h,Nr.h,t),n=Yn(Si.s,Nr.s,t),s=Yn(Si.l,Nr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ft=new Ce;Ce.NAMES=Xc;var Fh=0,Ci=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=1,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Ba,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ba&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cn=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qd=Bh();function Bh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var nt=new b,Or=new re,Ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.applyMatrix3(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.applyMatrix4(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.applyNormalMatrix(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nt.fromBufferAttribute(this,t),nt.transformDirection(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}};var gs=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _s=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}};var zh=0,Nt=new Pe,ba=new vt,dn=new b,Ct=new ni,Xn=new ni,ut=new b,et=class r extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wc(e)?_s:gs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ue().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nt.makeRotationFromQuaternion(e),this.applyMatrix4(Nt),this}rotateX(e){return Nt.makeRotationX(e),this.applyMatrix4(Nt),this}rotateY(e){return Nt.makeRotationY(e),this.applyMatrix4(Nt),this}rotateZ(e){return Nt.makeRotationZ(e),this.applyMatrix4(Nt),this}translate(e,t,i){return Nt.makeTranslation(e,t,i),this.applyMatrix4(Nt),this}scale(e,t,i){return Nt.makeScale(e,t,i),this.applyMatrix4(Nt),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dn).negate(),this.translate(dn.x,dn.y,dn.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Te(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Ct.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Ct.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Ct.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Ct.min),this.boundingBox.expandByPoint(Ct.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new b,1/0);if(e){let i=this.boundingSphere.center;if(Ct.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(ut.addVectors(Ct.min,Xn.min),Ct.expandByPoint(ut),ut.addVectors(Ct.max,Xn.max),Ct.expandByPoint(ut)):(Ct.expandByPoint(Xn.min),Ct.expandByPoint(Xn.max))}Ct.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)ut.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(ut));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ut.fromBufferAttribute(o,c),l&&(dn.fromBufferAttribute(e,c),ut.add(dn)),n=Math.max(n,i.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let O=0;O<o;O++)c[O]=new b,h[O]=new b;let p=new b,u=new b,d=new b,f=new re,v=new re,m=new re,y=new b,_=new b;function g(O,Y,C){p.fromArray(n,3*O),u.fromArray(n,3*Y),d.fromArray(n,3*C),f.fromArray(a,2*O),v.fromArray(a,2*Y),m.fromArray(a,2*C),u.sub(p),d.sub(p),v.sub(f),m.sub(f);let X=1/(v.x*m.y-m.x*v.y);isFinite(X)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(d,-v.y).multiplyScalar(X),_.copy(d).multiplyScalar(v.x).addScaledVector(u,-m.x).multiplyScalar(X),c[O].add(y),c[Y].add(y),c[C].add(y),h[O].add(_),h[Y].add(_),h[C].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let O=0,Y=M.length;O<Y;++O){let C=M[O],X=C.start;for(let V=X,ae=X+C.count;V<ae;V+=3)g(i[V+0],i[V+1],i[V+2])}let R=new b,E=new b,w=new b,N=new b;function U(O){w.fromArray(s,3*O),N.copy(w);let Y=c[O];R.copy(Y),R.sub(w.multiplyScalar(w.dot(Y))).normalize(),E.crossVectors(N,Y);let C=E.dot(h[O])<0?-1:1;l[4*O]=R.x,l[4*O+1]=R.y,l[4*O+2]=R.z,l[4*O+3]=C}for(let O=0,Y=M.length;O<Y;++O){let C=M[O],X=C.start;for(let V=X,ae=X+C.count;V<ae;V+=3)U(i[V+0]),U(i[V+1]),U(i[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new b,s=new b,a=new b,o=new b,l=new b,c=new b,h=new b,p=new b;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),p.subVectors(n,s),h.cross(p),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),p.subVectors(n,s),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,f=0;for(let v=0,m=l.length;v<m;v++){d=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let y=0;y<h;y++)u[f++]=c[d++]}return new Ft(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],p=s[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=new Pe,Bi=new gi,Fr=new ri,Yl=new b,pn=new b,mn=new b,fn=new b,Sa=new b,Br=new b,zr=new re,Hr=new re,kr=new re,$l=new b,Zl=new b,Jl=new b,Gr=new b,Vr=new b,le=class extends vt{constructor(e=new et,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Br.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],p=s[l];h!==0&&(Sa.fromBufferAttribute(p,e),a?Br.addScaledVector(Sa,h):Br.addScaledVector(Sa.sub(t),h))}t.add(Br)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),Fr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Fr,Yl)===null||Bi.origin.distanceToSquared(Yl)>(e.far-e.near)**2))return;ql.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(ql),i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Bi)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],y=a[m.materialIndex];for(let _=Math.max(m.start,d.start),g=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));_<g;_+=3)n=Wr(this,y,e,i,c,h,p,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);f<v;f+=3)n=Wr(this,a,e,i,c,h,p,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let m=u[f],y=a[m.materialIndex];for(let _=Math.max(m.start,d.start),g=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));_<g;_+=3)n=Wr(this,y,e,i,c,h,p,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);f<v;f+=3)n=Wr(this,a,e,i,c,h,p,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Wr(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,pn),r.getVertexPosition(l,mn),r.getVertexPosition(c,fn);let h=(function(p,u,d,f,v,m,y,_){let g;if(g=u.side===_t?f.intersectTriangle(y,m,v,!0,_):f.intersectTriangle(v,m,y,u.side===Ri,_),g===null)return null;Vr.copy(_),Vr.applyMatrix4(p.matrixWorld);let M=d.ray.origin.distanceTo(Vr);return M<d.near||M>d.far?null:{distance:M,point:Vr.clone(),object:p}})(r,e,t,i,pn,mn,fn,Gr);if(h){n&&(zr.fromBufferAttribute(n,o),Hr.fromBufferAttribute(n,l),kr.fromBufferAttribute(n,c),h.uv=Wi.getInterpolation(Gr,pn,mn,fn,zr,Hr,kr,new re)),s&&(zr.fromBufferAttribute(s,o),Hr.fromBufferAttribute(s,l),kr.fromBufferAttribute(s,c),h.uv1=Wi.getInterpolation(Gr,pn,mn,fn,zr,Hr,kr,new re),h.uv2=h.uv1),a&&($l.fromBufferAttribute(a,o),Zl.fromBufferAttribute(a,l),Jl.fromBufferAttribute(a,c),h.normal=Wi.getInterpolation(Gr,pn,mn,fn,$l,Zl,Jl,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new b,materialIndex:0};Wi.getNormal(pn,mn,fn,p.normal),h.face=p}return h}var Ne=class r extends et{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,d=0;function f(v,m,y,_,g,M,R,E,w,N,U){let O=M/w,Y=R/N,C=M/2,X=R/2,V=E/2,ae=w+1,me=N+1,ie=0,q=0,Q=new b;for(let z=0;z<me;z++){let Z=z*Y-X;for(let ue=0;ue<ae;ue++){let T=ue*O-C;Q[v]=T*_,Q[m]=Z*g,Q[y]=V,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[y]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),p.push(ue/w),p.push(1-z/N),ie+=1}}for(let z=0;z<N;z++)for(let Z=0;Z<w;Z++){let ue=u+Z+ae*z,T=u+Z+ae*(z+1),S=u+(Z+1)+ae*(z+1),F=u+(Z+1)+ae*z;l.push(ue,T,F),l.push(T,S,F),q+=6}o.addGroup(d,q,U),d+=q,u+=ie}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function xt(r){let e={};for(let t=0;t<r.length;t++){let i=Pn(r[t]);for(let n in i)e[n]=i[n]}return e}function jc(r){return r.getRenderTarget()===null?r.outputColorSpace:Ve.workingColorSpace}var Hh={clone:Pn,merge:xt},_i=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},nr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Rn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gt=class extends nr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*tr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Mn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*tr*Math.atan(Math.tan(.5*Mn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Mn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gn=-90,qa=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gt(gn,1,e,t);n.layers=this.layers,this.add(n);let s=new gt(gn,1,e,t);s.layers=this.layers,this.add(s);let a=new gt(gn,1,e,t);a.layers=this.layers,this.add(a);let o=new gt(gn,1,e,t);o.layers=this.layers,this.add(o);let l=new gt(gn,1,e,t);l.layers=this.layers,this.add(l);let c=new gt(gn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==cs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},vs=class extends Ot{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:En,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ya=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&($n("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Yi?st:ti),this.texture=new vs(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ne(5,5,5),s=new _i({name:"CubemapFromEquirect",uniforms:Pn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_t,blending:0});s.uniforms.tEquirect.value=t;let a=new le(n,s),o=t.minFilter;return t.minFilter===ns&&(t.minFilter=qt),new qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Ea=new b,kh=new b,Gh=new Ue,Yt=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ea.subVectors(i,t).cross(kh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ea),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gh.getNormalMatrix(e),n=this.coplanarPoint(Ea).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new ri,Xr=new b,Ln=class{constructor(e=new Yt,t=new Yt,i=new Yt,n=new Yt,s=new Yt,a=new Yt){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],p=n[6],u=n[7],d=n[8],f=n[9],v=n[10],m=n[11],y=n[12],_=n[13],g=n[14],M=n[15];if(i[0].setComponents(l-s,u-c,m-d,M-y).normalize(),i[1].setComponents(l+s,u+c,m+d,M+y).normalize(),i[2].setComponents(l+a,u+h,m+f,M+_).normalize(),i[3].setComponents(l-a,u-h,m-f,M-_).normalize(),i[4].setComponents(l-o,u-p,m-v,M-g).normalize(),t===Rn)i[5].setComponents(l+o,u+p,m+v,M+g).normalize();else{if(t!==cs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,p,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Xr.x=n.normal.x>0?e.max.x:e.min.x,Xr.y=n.normal.y>0?e.max.y:e.min.y,Xr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qc(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Vh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=r.createBuffer(),d;if(r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");d=r.HALF_FLOAT}else d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);d=r.UNSIGNED_BYTE}return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,u=l.updateRanges;if(r.bindBuffer(c,o),p.count===-1&&u.length===0&&r.bufferSubData(c,0,h),u.length!==0){for(let d=0,f=u.length;d<f;d++){let v=u[d];t?r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}l.clearUpdateRanges()}p.count!==-1&&(t?r.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):r.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var ys=class r extends et{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,p=e/o,u=t/l,d=[],f=[],v=[],m=[];for(let y=0;y<h;y++){let _=y*u-a;for(let g=0;g<c;g++){let M=g*p-s;f.push(M,-_,0),v.push(0,0,1),m.push(g/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let _=0;_<o;_++){let g=_+c*y,M=_+c*(y+1),R=_+1+c*(y+1),E=_+1+c*y;d.push(g,M,E),d.push(M,R,E)}this.setIndex(d),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Re={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},ce={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Qt={basic:{uniforms:xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:xt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:xt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:xt([ce.points,ce.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:xt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:xt([ce.common,ce.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:xt([ce.sprite,ce.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:xt([ce.common,ce.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:xt([ce.lights,ce.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Qt.physical={uniforms:xt([Qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var jr={r:0,b:0,g:0};function Wh(r,e,t,i,n,s,a){let o=new Ce(0),l,c,h=s===!0?0:1,p=null,u=0,d=null;function f(v,m){v.getRGB(jr,jc(r)),i.buffers.color.setClear(jr.r,jr.g,jr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,f(o,h)},render:function(v,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?f(o,h):_&&_.isColor&&(f(_,1),y=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?i.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ks)?(c===void 0&&(c=new le(new Ne(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Pn(Qt.backgroundCube.uniforms),vertexShader:Qt.backgroundCube.vertexShader,fragmentShader:Qt.backgroundCube.fragmentShader,side:_t,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(_.colorSpace)!==$e,p===_&&u===_.version&&d===r.toneMapping||(c.material.needsUpdate=!0,p=_,u=_.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new le(new ys(2,2),new _i({name:"BackgroundMaterial",uniforms:Pn(Qt.background.uniforms),vertexShader:Qt.background.vertexShader,fragmentShader:Qt.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(_.colorSpace)!==$e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),p===_&&u===_.version&&d===r.toneMapping||(l.material.needsUpdate=!0,p=_,u=_.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}}}function Xh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=d(null),c=l,h=!1;function p(R){return i.isWebGL2?r.bindVertexArray(R):s.bindVertexArrayOES(R)}function u(R){return i.isWebGL2?r.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function d(R){let E=[],w=[],N=[];for(let U=0;U<n;U++)E[U]=0,w[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:w,attributeDivisors:N,object:R,attributes:{},index:null}}function f(){let R=c.newAttributes;for(let E=0,w=R.length;E<w;E++)R[E]=0}function v(R){m(R,0)}function m(R,E){let w=c.newAttributes,N=c.enabledAttributes,U=c.attributeDivisors;w[R]=1,N[R]===0&&(r.enableVertexAttribArray(R),N[R]=1),U[R]!==E&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,E),U[R]=E)}function y(){let R=c.newAttributes,E=c.enabledAttributes;for(let w=0,N=E.length;w<N;w++)E[w]!==R[w]&&(r.disableVertexAttribArray(w),E[w]=0)}function _(R,E,w,N,U,O,Y){Y===!0?r.vertexAttribIPointer(R,E,w,U,O):r.vertexAttribPointer(R,E,w,N,U,O)}function g(){M(),h=!0,c!==l&&(c=l,p(c.object))}function M(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(R,E,w,N,U){let O=!1;if(a){let Y=(function(C,X,V){let ae=V.wireframe===!0,me=o[C.id];me===void 0&&(me={},o[C.id]=me);let ie=me[X.id];ie===void 0&&(ie={},me[X.id]=ie);let q=ie[ae];return q===void 0&&(q=d(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ie[ae]=q),q})(N,w,E);c!==Y&&(c=Y,p(c.object)),O=(function(C,X,V,ae){let me=c.attributes,ie=X.attributes,q=0,Q=V.getAttributes();for(let z in Q)if(Q[z].location>=0){let Z=me[z],ue=ie[z];if(ue===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),Z===void 0||Z.attribute!==ue||ue&&Z.data!==ue.data)return!0;q++}return c.attributesNum!==q||c.index!==ae})(R,N,w,U),O&&(function(C,X,V,ae){let me={},ie=X.attributes,q=0,Q=V.getAttributes();for(let z in Q)if(Q[z].location>=0){let Z=ie[z];Z===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));let ue={};ue.attribute=Z,Z&&Z.data&&(ue.data=Z.data),me[z]=ue,q++}c.attributes=me,c.attributesNum=q,c.index=ae})(R,N,w,U)}else{let Y=E.wireframe===!0;c.geometry===N.id&&c.program===w.id&&c.wireframe===Y||(c.geometry=N.id,c.program=w.id,c.wireframe=Y,O=!0)}U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,(function(Y,C,X,V){if(i.isWebGL2===!1&&(Y.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let ae=V.attributes,me=X.getAttributes(),ie=C.defaultAttributeValues;for(let q in me){let Q=me[q];if(Q.location>=0){let z=ae[q];if(z===void 0&&(q==="instanceMatrix"&&Y.instanceMatrix&&(z=Y.instanceMatrix),q==="instanceColor"&&Y.instanceColor&&(z=Y.instanceColor)),z!==void 0){let Z=z.normalized,ue=z.itemSize,T=t.get(z);if(T===void 0)continue;let S=T.buffer,F=T.type,$=T.bytesPerElement,L=i.isWebGL2===!0&&(F===r.INT||F===r.UNSIGNED_INT||z.gpuType===Oc);if(z.isInterleavedBufferAttribute){let j=z.data,I=j.stride,D=z.offset;if(j.isInstancedInterleavedBuffer){for(let H=0;H<Q.locationSize;H++)m(Q.location+H,j.meshPerAttribute);Y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let H=0;H<Q.locationSize;H++)v(Q.location+H);r.bindBuffer(r.ARRAY_BUFFER,S);for(let H=0;H<Q.locationSize;H++)_(Q.location+H,ue/Q.locationSize,F,Z,I*$,(D+ue/Q.locationSize*H)*$,L)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<Q.locationSize;j++)m(Q.location+j,z.meshPerAttribute);Y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<Q.locationSize;j++)v(Q.location+j);r.bindBuffer(r.ARRAY_BUFFER,S);for(let j=0;j<Q.locationSize;j++)_(Q.location+j,ue/Q.locationSize,F,Z,ue*$,ue/Q.locationSize*j*$,L)}}else if(ie!==void 0){let Z=ie[q];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(Q.location,Z);break;case 3:r.vertexAttrib3fv(Q.location,Z);break;case 4:r.vertexAttrib4fv(Q.location,Z);break;default:r.vertexAttrib1fv(Q.location,Z)}}}}y()})(R,E,w,N),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))},reset:g,resetDefaultState:M,dispose:function(){g();for(let R in o){let E=o[R];for(let w in E){let N=E[w];for(let U in N)u(N[U].object),delete N[U];delete E[w]}delete o[R]}},releaseStatesOfGeometry:function(R){if(o[R.id]===void 0)return;let E=o[R.id];for(let w in E){let N=E[w];for(let U in N)u(N[U].object),delete N[U];delete E[w]}delete o[R.id]},releaseStatesOfProgram:function(R){for(let E in o){let w=o[E];if(w[R.id]===void 0)continue;let N=w[R.id];for(let U in N)u(N[U].object),delete N[U];delete w[R.id]}},initAttributes:f,enableAttribute:v,disableUnusedAttributes:y}}function jh(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,s,1)}}}function qh(r,e,t){let i;function n(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),d=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,g=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:g,floatVertexTextures:_&&g,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Yh(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Yt,o=new Ue,l={value:null,needsUpdate:!1};function c(h,p,u,d){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,d!==!0||v===null){let m=u+4*f,y=p.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,g=u;_!==f;++_,g+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(v,g),v[g+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||i!==0||n;return n=p,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,u){let d=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!n||d===null||d.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,_=4*y,g=m.clippingState||null;l.value=g,g=c(d,p,_,u);for(let M=0;M!==_;++M)g[M]=t[M];m.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function $h(r){let e=new WeakMap;function t(n,s){return s===za?n.mapping=En:s===Ha&&(n.mapping=Tn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===za||s===Ha){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Ya(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var xs=class extends nr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kl=[.125,.215,.35,.446,.526,.582],jn=20,Ta=new xs,Ql=new Ce,wa=null,Aa=0,Ra=0,Hi=(1+Math.sqrt(5))/2,_n=1/Hi,ec=[new b(1,1,1),new b(-1,1,1),new b(1,1,-1),new b(-1,1,-1),new b(0,Hi,_n),new b(0,Hi,-_n),new b(_n,0,Hi),new b(-_n,0,Hi),new b(Hi,_n,0),new b(-Hi,_n,0)],Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wa,Aa,Ra),e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===En||e.mapping===Tn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:er,format:ei,colorSpace:mi,depthBuffer:!1},n=tc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,p=a-4+1+Kl.length;for(let u=0;u<p;u++){let d=Math.pow(2,h);l.push(d);let f=1/d;u>a-4?f=Kl[u-a+4-1]:u===0&&(f=0),c.push(f);let v=1/(d-2),m=-v,y=1+v,_=[m,m,y,m,y,y,m,m,y,y,m,y],g=6,M=6,R=3,E=2,w=1,N=new Float32Array(R*M*g),U=new Float32Array(E*M*g),O=new Float32Array(w*M*g);for(let C=0;C<g;C++){let X=C%3*2/3-1,V=C>2?0:-1,ae=[X,V,0,X+2/3,V,0,X+2/3,V+1,0,X,V,0,X+2/3,V+1,0,X,V+1,0];N.set(ae,R*M*C),U.set(_,E*M*C);let me=[C,C,C,C,C,C];O.set(me,w*M*C)}let Y=new et;Y.setAttribute("position",new Ft(N,R)),Y.setAttribute("uv",new Ft(U,E)),Y.setAttribute("faceIndex",new Ft(O,w)),o.push(Y),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(jn),h=new b(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new le(this._lodPlanes[0],e);this._renderer.compile(t,Ta)}_sceneToCubeUV(e,t,i,n){let s=new gt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Ql),l.toneMapping=wi,l.autoClear=!1;let p=new Cn({name:"PMREM.Background",side:_t,depthWrite:!1,depthTest:!1}),u=new le(new Ne,p),d=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,d=!0):(p.color.copy(Ql),d=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let y=this._cubeSize;qr(n,m*y,v>2?y:0,y,y),l.setRenderTarget(n),d&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===En||e.mapping===Tn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ic());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;qr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ta)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=ec[(n-1)%ec.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new le(this._lodPlanes[n],c),p=c.uniforms,u=this._sizeLods[i]-1,d=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/d,v=isFinite(s)?1+Math.floor(3*f):jn;v>jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],y=0;for(let M=0;M<jn;++M){let R=M/f,E=Math.exp(-R*R/2);m.push(E),M===0?y+=E:M<v&&(y+=2*E)}for(let M=0;M<m.length;M++)m[M]=m[M]/y;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=d,p.mipInt.value=_-i;let g=this._sizeLods[n];qr(t,3*g*(n>_-4?n-_+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,Ta)}};function tc(r,e,t){let i=new fi(r,e,t);return i.texture.mapping=ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function ic(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nc(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vo(){return`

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
	`}function Zh(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===za||s===Ha,o=s===En||s===Tn;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new Ms(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let u=0;u<p;u++)c[u]!==void 0&&h++;return h===p})(l)){t===null&&(t=new Ms(r));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Jh(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Kh(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let u=c.morphAttributes[p];for(let d=0,f=u.length;d<f;d++)e.remove(u[d])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,y=v.length;m<y;m+=3){let _=v[m+0],g=v[m+1],M=v[m+2];c.push(_,g,g,M,M,_)}}else{if(p===void 0)return;{let v=p.array;u=p.version;for(let m=0,y=v.length/3-1;m<y;m+=3){let _=m+0,g=m+1,M=m+2;c.push(_,g,g,M,M,_)}}}let d=new(Wc(c)?_s:gs)(c,1);d.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,d)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let u=h[p];for(let d=0,f=u.length;d<f;d++)e.update(u[d],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Qh(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,u;if(n)p=r,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{p.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,s,1)}}}function eu(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function tu(r,e){return r[0]-e[0]}function iu(r,e){return Math.abs(e[1])-Math.abs(r[1])}function nu(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new Ye,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0,f=s.get(c);if(f===void 0||f.count!==d){let X=function(){Y.dispose(),s.delete(c),c.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let y=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],R=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],w=0;y===!0&&(w=1),_===!0&&(w=2),g===!0&&(w=3);let N=c.attributes.position.count*w,U=1;N>e.maxTextureSize&&(U=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);let O=new Float32Array(N*U*4*d),Y=new ms(O,N,U,d);Y.type=Ti,Y.needsUpdate=!0;let C=4*w;for(let V=0;V<d;V++){let ae=M[V],me=R[V],ie=E[V],q=N*U*4*V;for(let Q=0;Q<ae.count;Q++){let z=Q*C;y===!0&&(a.fromBufferAttribute(ae,Q),O[q+z+0]=a.x,O[q+z+1]=a.y,O[q+z+2]=a.z,O[q+z+3]=0),_===!0&&(a.fromBufferAttribute(me,Q),O[q+z+4]=a.x,O[q+z+5]=a.y,O[q+z+6]=a.z,O[q+z+7]=0),g===!0&&(a.fromBufferAttribute(ie,Q),O[q+z+8]=a.x,O[q+z+9]=a.y,O[q+z+10]=a.z,O[q+z+11]=ie.itemSize===4?a.w:1)}}f={count:d,texture:Y,size:new re(N,U)},s.set(c,f),c.addEventListener("dispose",X)}let v=0;for(let y=0;y<p.length;y++)v+=p[y];let m=c.morphTargetsRelative?1:1-v;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",p),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let u=p===void 0?0:p.length,d=i[c.id];if(d===void 0||d.length!==u){d=[];for(let _=0;_<u;_++)d[_]=[_,0];i[c.id]=d}for(let _=0;_<u;_++){let g=d[_];g[0]=_,g[1]=p[_]}d.sort(iu);for(let _=0;_<8;_++)_<u&&d[_][1]?(o[_][0]=d[_][0],o[_][1]=d[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(tu);let f=c.morphAttributes.position,v=c.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let g=o[_],M=g[0],R=g[1];M!==Number.MAX_SAFE_INTEGER&&R?(f&&c.getAttribute("morphTarget"+_)!==f[M]&&c.setAttribute("morphTarget"+_,f[M]),v&&c.getAttribute("morphNormal"+_)!==v[M]&&c.setAttribute("morphNormal"+_,v[M]),n[_]=R,m+=R):(f&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),v&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),n[_]=0)}let y=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function ru(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var bs=class extends Ot{constructor(e,t,i,n,s,a,o,l,c,h){if((h=h!==void 0?h:qi)!==qi&&h!==An)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qi&&(i=Ei),i===void 0&&h===An&&(i=ji),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Mt,this.minFilter=l!==void 0?l:Mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yc=new Ot,$c=new bs(1,1);$c.compareFunction=515;var Zc=new ms,Jc=new ja,Kc=new vs,rc=[],sc=[],ac=new Float32Array(16),oc=new Float32Array(9),lc=new Float32Array(4);function Dn(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=rc[n];if(s===void 0&&(s=new Float32Array(n),rc[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ot(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function lt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ws(r,e){let t=sc[e];t===void 0&&(t=new Int32Array(e),sc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function su(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;r.uniform2fv(this.addr,e),lt(t,e)}}function ou(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ot(t,e))return;r.uniform3fv(this.addr,e),lt(t,e)}}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;r.uniform4fv(this.addr,e),lt(t,e)}}function cu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ot(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,i))return;lc.set(i),r.uniformMatrix2fv(this.addr,!1,lc),lt(t,i)}}function hu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ot(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,i))return;oc.set(i),r.uniformMatrix3fv(this.addr,!1,oc),lt(t,i)}}function uu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ot(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,i))return;ac.set(i),r.uniformMatrix4fv(this.addr,!1,ac),lt(t,i)}}function du(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function pu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;r.uniform2iv(this.addr,e),lt(t,e)}}function mu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ot(t,e))return;r.uniform3iv(this.addr,e),lt(t,e)}}function fu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;r.uniform4iv(this.addr,e),lt(t,e)}}function gu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function _u(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;r.uniform2uiv(this.addr,e),lt(t,e)}}function vu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ot(t,e))return;r.uniform3uiv(this.addr,e),lt(t,e)}}function yu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;r.uniform4uiv(this.addr,e),lt(t,e)}}function xu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?$c:Yc;t.setTexture2D(e||s,n)}function Mu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Jc,n)}function bu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Kc,n)}function Su(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Zc,n)}function Eu(r,e){r.uniform1fv(this.addr,e)}function Tu(r,e){let t=Dn(e,this.size,2);r.uniform2fv(this.addr,t)}function wu(r,e){let t=Dn(e,this.size,3);r.uniform3fv(this.addr,t)}function Au(r,e){let t=Dn(e,this.size,4);r.uniform4fv(this.addr,t)}function Ru(r,e){let t=Dn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Cu(r,e){let t=Dn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Pu(r,e){let t=Dn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Lu(r,e){r.uniform1iv(this.addr,e)}function Iu(r,e){r.uniform2iv(this.addr,e)}function Uu(r,e){r.uniform3iv(this.addr,e)}function Du(r,e){r.uniform4iv(this.addr,e)}function Nu(r,e){r.uniform1uiv(this.addr,e)}function Ou(r,e){r.uniform2uiv(this.addr,e)}function Fu(r,e){r.uniform3uiv(this.addr,e)}function Bu(r,e){r.uniform4uiv(this.addr,e)}function zu(r,e,t){let i=this.cache,n=e.length,s=Ws(t,n);ot(i,s)||(r.uniform1iv(this.addr,s),lt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Yc,s[a])}function Hu(r,e,t){let i=this.cache,n=e.length,s=Ws(t,n);ot(i,s)||(r.uniform1iv(this.addr,s),lt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Jc,s[a])}function ku(r,e,t){let i=this.cache,n=e.length,s=Ws(t,n);ot(i,s)||(r.uniform1iv(this.addr,s),lt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Kc,s[a])}function Gu(r,e,t){let i=this.cache,n=e.length,s=Ws(t,n);ot(i,s)||(r.uniform1iv(this.addr,s),lt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Zc,s[a])}var $a=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return su;case 35664:return au;case 35665:return ou;case 35666:return lu;case 35674:return cu;case 35675:return hu;case 35676:return uu;case 5124:case 35670:return du;case 35667:case 35671:return pu;case 35668:case 35672:return mu;case 35669:case 35673:return fu;case 5125:return gu;case 36294:return _u;case 36295:return vu;case 36296:return yu;case 35678:case 36198:case 36298:case 36306:case 35682:return xu;case 35679:case 36299:case 36307:return Mu;case 35680:case 36300:case 36308:case 36293:return bu;case 36289:case 36303:case 36311:case 36292:return Su}})(t.type)}},Za=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Eu;case 35664:return Tu;case 35665:return wu;case 35666:return Au;case 35674:return Ru;case 35675:return Cu;case 35676:return Pu;case 5124:case 35670:return Lu;case 35667:case 35671:return Iu;case 35668:case 35672:return Uu;case 35669:case 35673:return Du;case 5125:return Nu;case 36294:return Ou;case 36295:return Fu;case 36296:return Bu;case 35678:case 36198:case 36298:case 36306:case 35682:return zu;case 35679:case 36299:case 36307:return Hu;case 35680:case 36300:case 36308:case 36293:return ku;case 36289:case 36303:case 36311:case 36292:return Gu}})(t.type)}},Ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function cc(r,e){r.seq.push(e),r.map[e.id]=e}function Vu(r,e,t){let i=r.name,n=i.length;for(Ca.lastIndex=0;;){let s=Ca.exec(i),a=Ca.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){cc(t,c===void 0?new $a(o,r,e):new Za(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Ja(o),cc(t,h)),t=h}}}var Sn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Vu(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function hc(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Wu=37297,Xu=0;function uc(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let d=p;d<u;d++){let f=d+1;h.push(`${f===l?">":" "} ${f}: ${c[d]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function ju(r,e){let t=(function(i){let n=Ve.getPrimaries(Ve.workingColorSpace),s=Ve.getPrimaries(i),a;switch(n===s?a="":n===ls&&s===os?a="LinearDisplayP3ToLinearSRGB":n===os&&s===ls&&(a="LinearSRGBToLinearDisplayP3"),i){case mi:case Gs:return[a,"LinearTransferOETF"];case st:case Go:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function qu(r,e){let t;switch(e){case yh:t="Linear";break;case xh:t="Reinhard";break;case Mh:t="OptimizedCineon";break;case Ho:t="ACESFilmic";break;case Sh:t="AgX";break;case bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vn(r){return r!==""}function dc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(r){return r.replace(Yu,Zu)}var $u=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Zu(r,e){let t=Re[e];if(t===void 0){let i=$u.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ka(t)}var Ju=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(r){return r.replace(Ju,Ku)}function Ku(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function fc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Qu(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(C){let X="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===Ic?X="SHADOWMAP_TYPE_PCF":C.shadowMapType===zo?X="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===di&&(X="SHADOWMAP_TYPE_VSM"),X})(t),c=(function(C){let X="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case En:case Tn:X="ENVMAP_TYPE_CUBE";break;case ks:X="ENVMAP_TYPE_CUBE_UV"}return X})(t),h=(function(C){let X="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===Tn&&(X="ENVMAP_MODE_REFRACTION"),X})(t),p=(function(C){let X="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Dc:X="ENVMAP_BLENDING_MULTIPLY";break;case _h:X="ENVMAP_BLENDING_MIX";break;case vh:X="ENVMAP_BLENDING_ADD"}return X})(t),u=(function(C){let X=C.envMapCubeUVHeight;if(X===null)return null;let V=Math.log2(X)-2,ae=1/X;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:ae,maxMip:V}})(t),d=t.isWebGL2?"":(function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vn).join(`
`)})(t),f=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vn).join(`
`)})(t),v=(function(C){let X=[];for(let V in C){let ae=C[V];ae!==!1&&X.push("#define "+V+" "+ae)}return X.join(`
`)})(s),m=n.createProgram(),y,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(vn).join(`
`),y.length>0&&(y+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(vn).join(`
`),_.length>0&&(_+=`
`)):(y=[fc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vn).join(`
`),_=[d,fc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?Re.tonemapping_pars_fragment:"",t.toneMapping!==wi?qu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,ju("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vn).join(`
`)),a=Ka(a),a=dc(a,t),a=pc(a,t),o=Ka(o),o=dc(o,t),o=pc(o,t),a=mc(a),o=mc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=g+y+a,R=g+_+o,E=hc(n,n.VERTEX_SHADER,M),w=hc(n,n.FRAGMENT_SHADER,R);function N(C){if(r.debug.checkShaderErrors){let X=n.getProgramInfoLog(m).trim(),V=n.getShaderInfoLog(E).trim(),ae=n.getShaderInfoLog(w).trim(),me=!0,ie=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(me=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,E,w);else{let q=uc(n,E,"vertex"),Q=uc(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+q+`
`+Q)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):V!==""&&ae!==""||(ie=!1);ie&&(C.diagnostics={runnable:me,programLog:X,vertexShader:{log:V,prefix:y},fragmentShader:{log:ae,prefix:_}})}n.deleteShader(E),n.deleteShader(w),U=new Sn(n,m),O=(function(X,V){let ae={},me=X.getProgramParameter(V,X.ACTIVE_ATTRIBUTES);for(let ie=0;ie<me;ie++){let q=X.getActiveAttrib(V,ie),Q=q.name,z=1;q.type===X.FLOAT_MAT2&&(z=2),q.type===X.FLOAT_MAT3&&(z=3),q.type===X.FLOAT_MAT4&&(z=4),ae[Q]={type:q.type,location:X.getAttribLocation(V,Q),locationSize:z}}return ae})(n,m)}let U,O;n.attachShader(m,E),n.attachShader(m,w),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return U===void 0&&N(this),U},this.getAttributes=function(){return O===void 0&&N(this),O};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=n.getProgramParameter(m,Wu)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xu++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=w,this}var ed=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new eo(e),t.set(e,i)),i}},eo=class{constructor(e){this.id=ed++,this.code=e,this.usedTimes=0}};function td(r,e,t,i,n,s,a){let o=new ir,l=new Qa,c=[],h=n.isWebGL2,p=n.logarithmicDepthBuffer,u=n.vertexTextures,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,y,_,g,M){let R=g.fog,E=M.geometry,w=m.isMeshStandardMaterial?g.environment:null,N=(m.isMeshStandardMaterial?t:e).get(m.envMap||w),U=N&&N.mapping===ks?N.image.height:null,O=f[m.type];m.precision!==null&&(d=n.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let Y=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,C=Y!==void 0?Y.length:0,X,V,ae,me,ie=0;if(E.morphAttributes.position!==void 0&&(ie=1),E.morphAttributes.normal!==void 0&&(ie=2),E.morphAttributes.color!==void 0&&(ie=3),O){let dt=Qt[O];X=dt.vertexShader,V=dt.fragmentShader}else X=m.vertexShader,V=m.fragmentShader,l.update(m),ae=l.getVertexShaderID(m),me=l.getFragmentShaderID(m);let q=r.getRenderTarget(),Q=M.isInstancedMesh===!0,z=M.isBatchedMesh===!0,Z=!!m.map,ue=!!m.matcap,T=!!N,S=!!m.aoMap,F=!!m.lightMap,$=!!m.bumpMap,L=!!m.normalMap,j=!!m.displacementMap,I=!!m.emissiveMap,D=!!m.metalnessMap,H=!!m.roughnessMap,ee=m.anisotropy>0,K=m.clearcoat>0,x=m.iridescence>0,ne=m.sheen>0,k=m.transmission>0,G=ee&&!!m.anisotropyMap,se=K&&!!m.clearcoatMap,he=K&&!!m.clearcoatNormalMap,de=K&&!!m.clearcoatRoughnessMap,ve=x&&!!m.iridescenceMap,Se=x&&!!m.iridescenceThicknessMap,_e=ne&&!!m.sheenColorMap,ye=ne&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,it=!!m.specularColorMap,Me=!!m.specularIntensityMap,Oe=k&&!!m.transmissionMap,Le=k&&!!m.thicknessMap,Pi=!!m.gradientMap,wt=!!m.alphaMap,P=m.alphaTest>0,fe=!!m.alphaHash,we=!!m.extensions,ke=!!E.attributes.uv1,B=!!E.attributes.uv2,At=!!E.attributes.uv3,ct=wi;return m.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(ct=r.toneMapping)),{isWebGL2:h,shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:V,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:z,instancing:Q,instancingColor:Q&&M.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:q===null?r.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:mi,map:Z,matcap:ue,envMap:T,envMapMode:T&&N.mapping,envMapCubeUVHeight:U,aoMap:S,lightMap:F,bumpMap:$,normalMap:L,displacementMap:u&&j,emissiveMap:I,normalMapObjectSpace:L&&m.normalMapType===1,normalMapTangentSpace:L&&m.normalMapType===0,metalnessMap:D,roughnessMap:H,anisotropy:ee,anisotropyMap:G,clearcoat:K,clearcoatMap:se,clearcoatNormalMap:he,clearcoatRoughnessMap:de,iridescence:x,iridescenceMap:ve,iridescenceThicknessMap:Se,sheen:ne,sheenColorMap:_e,sheenRoughnessMap:ye,specularMap:Ae,specularColorMap:it,specularIntensityMap:Me,transmission:k,transmissionMap:Oe,thicknessMap:Le,gradientMap:Pi,opaque:m.transparent===!1&&m.blending===1,alphaMap:wt,alphaTest:P,alphaHash:fe,combine:m.combine,mapUv:Z&&v(m.map.channel),aoMapUv:S&&v(m.aoMap.channel),lightMapUv:F&&v(m.lightMap.channel),bumpMapUv:$&&v(m.bumpMap.channel),normalMapUv:L&&v(m.normalMap.channel),displacementMapUv:j&&v(m.displacementMap.channel),emissiveMapUv:I&&v(m.emissiveMap.channel),metalnessMapUv:D&&v(m.metalnessMap.channel),roughnessMapUv:H&&v(m.roughnessMap.channel),anisotropyMapUv:G&&v(m.anisotropyMap.channel),clearcoatMapUv:se&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(m.sheenRoughnessMap.channel),specularMapUv:Ae&&v(m.specularMap.channel),specularColorMapUv:it&&v(m.specularColorMap.channel),specularIntensityMapUv:Me&&v(m.specularIntensityMap.channel),transmissionMapUv:Oe&&v(m.transmissionMap.channel),thicknessMapUv:Le&&v(m.thicknessMap.channel),alphaMapUv:wt&&v(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(L||ee),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:B,vertexUv3s:At,pointsUvs:M.isPoints===!0&&!!E.attributes.uv&&(Z||wt),fog:!!R,useFog:m.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:M.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:ct,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Z&&m.map.isVideoTexture===!0&&Ve.getTransfer(m.map.colorSpace)===$e,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===_t,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:we&&m.extensions.derivatives===!0,extensionFragDepth:we&&m.extensions.fragDepth===!0,extensionDrawBuffers:we&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)y.push(_),y.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapCubeUVHeight),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.morphAttributeCount),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbes),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)})(y,m),(function(_,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),_.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),_.push(o.mask)})(y,m),y.push(r.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=f[m.type],_;if(y){let g=Qt[y];_=Hh.clone(g.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,y){let _;for(let g=0,M=c.length;g<M;g++){let R=c[g];if(R.cacheKey===y){_=R,++_.usedTimes;break}}return _===void 0&&(_=new Qu(r,y,m,s),c.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function id(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function nd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function gc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function _c(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,p){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:p},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,p){let u=s(a,o,l,c,h,p);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,l,c,h,p){let u=s(a,o,l,c,h,p);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||nd),i.length>1&&i.sort(o||gc),n.length>1&&n.sort(o||gc)}}}function rd(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new _c,r.set(e,[n])):t>=i.length?(n=new _c,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function sd(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new Ce};break;case"SpotLight":t={position:new b,direction:new b,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new b,halfWidth:new b,halfHeight:new b}}return r[e.id]=t,t}}}var ad=0;function od(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ld(r,e){let t=new sd,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new b);let s=new b,a=new Pe,o=new Pe;return{setup:function(l,c){let h=0,p=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,f=0,v=0,m=0,y=0,_=0,g=0,M=0,R=0,E=0,w=0;l.sort(od);let N=c===!0?Math.PI:1;for(let O=0,Y=l.length;O<Y;O++){let C=l[O],X=C.color,V=C.intensity,ae=C.distance,me=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=X.r*V*N,p+=X.g*V*N,u+=X.b*V*N;else if(C.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(C.sh.coefficients[ie],V);w++}else if(C.isDirectionalLight){let ie=t.get(C);if(ie.color.copy(C.color).multiplyScalar(C.intensity*N),C.castShadow){let q=C.shadow,Q=i.get(C);Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=me,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=ie,d++}else if(C.isSpotLight){let ie=t.get(C);ie.position.setFromMatrixPosition(C.matrixWorld),ie.color.copy(X).multiplyScalar(V*N),ie.distance=ae,ie.coneCos=Math.cos(C.angle),ie.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),ie.decay=C.decay,n.spot[v]=ie;let q=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,q.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=q.matrix,C.castShadow){let Q=i.get(C);Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=me,M++}v++}else if(C.isRectAreaLight){let ie=t.get(C);ie.color.copy(X).multiplyScalar(V),ie.halfWidth.set(.5*C.width,0,0),ie.halfHeight.set(0,.5*C.height,0),n.rectArea[m]=ie,m++}else if(C.isPointLight){let ie=t.get(C);if(ie.color.copy(C.color).multiplyScalar(C.intensity*N),ie.distance=C.distance,ie.decay=C.decay,C.castShadow){let q=C.shadow,Q=i.get(C);Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=me,n.pointShadowMatrix[f]=C.shadow.matrix,g++}n.point[f]=ie,f++}else if(C.isHemisphereLight){let ie=t.get(C);ie.skyColor.copy(C.color).multiplyScalar(V*N),ie.groundColor.copy(C.groundColor).multiplyScalar(V*N),n.hemi[y]=ie,y++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let U=n.hash;U.directionalLength===d&&U.pointLength===f&&U.spotLength===v&&U.rectAreaLength===m&&U.hemiLength===y&&U.numDirectionalShadows===_&&U.numPointShadows===g&&U.numSpotShadows===M&&U.numSpotMaps===R&&U.numLightProbes===w||(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=f,n.hemi.length=y,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=M+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,U.directionalLength=d,U.pointLength=f,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=y,U.numDirectionalShadows=_,U.numPointShadows=g,U.numSpotShadows=M,U.numSpotMaps=R,U.numLightProbes=w,n.version=ad++)},setupView:function(l,c){let h=0,p=0,u=0,d=0,f=0,v=c.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(v),h++}else if(_.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(v),u++}else if(_.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),o.identity(),a.copy(_.matrixWorld),a.premultiply(v),o.extractRotation(a),g.halfWidth.set(.5*_.width,0,0),g.halfHeight.set(0,.5*_.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),d++}else if(_.isPointLight){let g=n.point[p];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(v),p++}else if(_.isHemisphereLight){let g=n.hemi[f];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(v),f++}}},state:n}}function vc(r,e){let t=new ld(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function cd(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new vc(r,e),t.set(i,[a])):n>=s.length?(a=new vc(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var to=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hd(r,e,t){let i=new Ln,n=new re,s=new re,a=new Ye,o=new to({depthPacking:3201}),l=new io,c={},h=t.maxTextureSize,p={[Ri]:_t,[_t]:Ri,2:2},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new et;f.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let y=this.type;function _(E,w){let N=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new fi(n.x,n.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(w,null,N,u,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(w,null,N,d,v,null)}function g(E,w,N,U){let O=null,Y=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(Y!==void 0)O=Y;else if(O=N.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let C=O.uuid,X=w.uuid,V=c[C];V===void 0&&(V={},c[C]=V);let ae=V[X];ae===void 0&&(ae=O.clone(),V[X]=ae,w.addEventListener("dispose",R)),O=ae}return O.visible=w.visible,O.wireframe=w.wireframe,O.side=U===di?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:p[w.side],O.alphaMap=w.alphaMap,O.alphaTest=w.alphaTest,O.map=w.map,O.clipShadows=w.clipShadows,O.clippingPlanes=w.clippingPlanes,O.clipIntersection=w.clipIntersection,O.displacementMap=w.displacementMap,O.displacementScale=w.displacementScale,O.displacementBias=w.displacementBias,O.wireframeLinewidth=w.wireframeLinewidth,O.linewidth=w.linewidth,N.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=N),O}function M(E,w,N,U,O){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===di)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let C=e.update(E),X=E.material;if(Array.isArray(X)){let V=C.groups;for(let ae=0,me=V.length;ae<me;ae++){let ie=V[ae],q=X[ie.materialIndex];if(q&&q.visible){let Q=g(E,q,U,O);E.onBeforeShadow(r,E,w,N,C,Q,ie),r.renderBufferDirect(N,null,C,Q,E,ie),E.onAfterShadow(r,E,w,N,C,Q,ie)}}}else if(X.visible){let V=g(E,X,U,O);E.onBeforeShadow(r,E,w,N,C,V,null),r.renderBufferDirect(N,null,C,V,E,null),E.onAfterShadow(r,E,w,N,C,V,null)}}let Y=E.children;for(let C=0,X=Y.length;C<X;C++)M(Y[C],w,N,U,O)}function R(E){E.target.removeEventListener("dispose",R);for(let w in c){let N=c[w],U=E.target.uuid;U in N&&(N[U].dispose(),delete N[U])}}this.render=function(E,w,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let U=r.getRenderTarget(),O=r.getActiveCubeFace(),Y=r.getActiveMipmapLevel(),C=r.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let X=y!==di&&this.type===di,V=y===di&&this.type!==di;for(let ae=0,me=E.length;ae<me;ae++){let ie=E[ae],q=ie.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let Q=q.getFrameExtents();if(n.multiply(Q),s.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Q.x),n.x=s.x*Q.x,q.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Q.y),n.y=s.y*Q.y,q.mapSize.y=s.y)),q.map===null||X===!0||V===!0){let Z=this.type!==di?{minFilter:Mt,magFilter:Mt}:{};q.map!==null&&q.map.dispose(),q.map=new fi(n.x,n.y,Z),q.map.texture.name=ie.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();let z=q.getViewportCount();for(let Z=0;Z<z;Z++){let ue=q.getViewport(Z);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),C.viewport(a),q.updateMatrices(ie,Z),i=q.getFrustum(),M(w,N,q.camera,ie,this.type)}q.isPointLightShadow!==!0&&this.type===di&&_(q,N),q.needsUpdate=!1}y=this.type,m.needsUpdate=!1,r.setRenderTarget(U,O,Y)}}function ud(r,e,t){let i=t.isWebGL2,n=new function(){let x=!1,ne=new Ye,k=null,G=new Ye(0,0,0,0);return{setMask:function(se){k===se||x||(r.colorMask(se,se,se,se),k=se)},setLocked:function(se){x=se},setClear:function(se,he,de,ve,Se){Se===!0&&(se*=ve,he*=ve,de*=ve),ne.set(se,he,de,ve),G.equals(ne)===!1&&(r.clearColor(se,he,de,ve),G.copy(ne))},reset:function(){x=!1,k=null,G.set(-1,0,0,0)}}},s=new function(){let x=!1,ne=null,k=null,G=null;return{setTest:function(se){se?$(r.DEPTH_TEST):L(r.DEPTH_TEST)},setMask:function(se){ne===se||x||(r.depthMask(se),ne=se)},setFunc:function(se){if(k!==se){switch(se){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}k=se}},setLocked:function(se){x=se},setClear:function(se){G!==se&&(r.clearDepth(se),G=se)},reset:function(){x=!1,ne=null,k=null,G=null}}},a=new function(){let x=!1,ne=null,k=null,G=null,se=null,he=null,de=null,ve=null,Se=null;return{setTest:function(_e){x||(_e?$(r.STENCIL_TEST):L(r.STENCIL_TEST))},setMask:function(_e){ne===_e||x||(r.stencilMask(_e),ne=_e)},setFunc:function(_e,ye,Ae){k===_e&&G===ye&&se===Ae||(r.stencilFunc(_e,ye,Ae),k=_e,G=ye,se=Ae)},setOp:function(_e,ye,Ae){he===_e&&de===ye&&ve===Ae||(r.stencilOp(_e,ye,Ae),he=_e,de=ye,ve=Ae)},setLocked:function(_e){x=_e},setClear:function(_e){Se!==_e&&(r.clearStencil(_e),Se=_e)},reset:function(){x=!1,ne=null,k=null,G=null,se=null,he=null,de=null,ve=null,Se=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,u=[],d=null,f=!1,v=null,m=null,y=null,_=null,g=null,M=null,R=null,E=new Ce(0,0,0),w=0,N=!1,U=null,O=null,Y=null,C=null,X=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,me=0,ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ae=me>=1):ie.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ae=me>=2);let q=null,Q={},z=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),ue=new Ye().fromArray(z),T=new Ye().fromArray(Z);function S(x,ne,k,G){let se=new Uint8Array(4),he=r.createTexture();r.bindTexture(x,he),r.texParameteri(x,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(x,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let de=0;de<k;de++)!i||x!==r.TEXTURE_3D&&x!==r.TEXTURE_2D_ARRAY?r.texImage2D(ne+de,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,se):r.texImage3D(ne,0,r.RGBA,1,1,G,0,r.RGBA,r.UNSIGNED_BYTE,se);return he}let F={};function $(x){c[x]!==!0&&(r.enable(x),c[x]=!0)}function L(x){c[x]!==!1&&(r.disable(x),c[x]=!1)}F[r.TEXTURE_2D]=S(r.TEXTURE_2D,r.TEXTURE_2D,1),F[r.TEXTURE_CUBE_MAP]=S(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(F[r.TEXTURE_2D_ARRAY]=S(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),F[r.TEXTURE_3D]=S(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),$(r.DEPTH_TEST),s.setFunc(3),H(!1),ee(1),$(r.CULL_FACE),D(0);let j={[ki]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)j[103]=r.MIN,j[104]=r.MAX;else{let x=e.get("EXT_blend_minmax");x!==null&&(j[103]=x.MIN_EXT,j[104]=x.MAX_EXT)}let I={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Fa]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Ba]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function D(x,ne,k,G,se,he,de,ve,Se,_e){if(x!==0){if(f===!1&&($(r.BLEND),f=!0),x===5)se=se||ne,he=he||k,de=de||G,ne===m&&se===g||(r.blendEquationSeparate(j[ne],j[se]),m=ne,g=se),k===y&&G===_&&he===M&&de===R||(r.blendFuncSeparate(I[k],I[G],I[he],I[de]),y=k,_=G,M=he,R=de),ve.equals(E)!==!1&&Se===w||(r.blendColor(ve.r,ve.g,ve.b,Se),E.copy(ve),w=Se),v=x,N=!1;else if(x!==v||_e!==N){if(m===ki&&g===ki||(r.blendEquation(r.FUNC_ADD),m=ki,g=ki),_e)switch(x){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}else switch(x){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}y=null,_=null,M=null,R=null,E.set(0,0,0),w=0,v=x,N=_e}}else f===!0&&(L(r.BLEND),f=!1)}function H(x){U!==x&&(x?r.frontFace(r.CW):r.frontFace(r.CCW),U=x)}function ee(x){x!==0?($(r.CULL_FACE),x!==O&&(x===1?r.cullFace(r.BACK):x===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):L(r.CULL_FACE),O=x}function K(x,ne,k){x?($(r.POLYGON_OFFSET_FILL),C===ne&&X===k||(r.polygonOffset(ne,k),C=ne,X=k)):L(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:$,disable:L,bindFramebuffer:function(x,ne){return h[x]!==ne&&(r.bindFramebuffer(x,ne),h[x]=ne,i&&(x===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ne),x===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ne)),!0)},drawBuffers:function(x,ne){let k=u,G=!1;if(x)if(k=p.get(ne),k===void 0&&(k=[],p.set(ne,k)),x.isWebGLMultipleRenderTargets){let se=x.texture;if(k.length!==se.length||k[0]!==r.COLOR_ATTACHMENT0){for(let he=0,de=se.length;he<de;he++)k[he]=r.COLOR_ATTACHMENT0+he;k.length=se.length,G=!0}}else k[0]!==r.COLOR_ATTACHMENT0&&(k[0]=r.COLOR_ATTACHMENT0,G=!0);else k[0]!==r.BACK&&(k[0]=r.BACK,G=!0);G&&(t.isWebGL2?r.drawBuffers(k):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(k))},useProgram:function(x){return d!==x&&(r.useProgram(x),d=x,!0)},setBlending:D,setMaterial:function(x,ne){x.side===2?L(r.CULL_FACE):$(r.CULL_FACE);let k=x.side===_t;ne&&(k=!k),H(k),x.blending===1&&x.transparent===!1?D(0):D(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),s.setFunc(x.depthFunc),s.setTest(x.depthTest),s.setMask(x.depthWrite),n.setMask(x.colorWrite);let G=x.stencilWrite;a.setTest(G),G&&(a.setMask(x.stencilWriteMask),a.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),a.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),K(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?$(r.SAMPLE_ALPHA_TO_COVERAGE):L(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:ee,setLineWidth:function(x){x!==Y&&(ae&&r.lineWidth(x),Y=x)},setPolygonOffset:K,setScissorTest:function(x){x?$(r.SCISSOR_TEST):L(r.SCISSOR_TEST)},activeTexture:function(x){x===void 0&&(x=r.TEXTURE0+V-1),q!==x&&(r.activeTexture(x),q=x)},bindTexture:function(x,ne,k){k===void 0&&(k=q===null?r.TEXTURE0+V-1:q);let G=Q[k];G===void 0&&(G={type:void 0,texture:void 0},Q[k]=G),G.type===x&&G.texture===ne||(q!==k&&(r.activeTexture(k),q=k),r.bindTexture(x,ne||F[x]),G.type=x,G.texture=ne)},unbindTexture:function(){let x=Q[q];x!==void 0&&x.type!==void 0&&(r.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},updateUBOMapping:function(x,ne){let k=l.get(ne);k===void 0&&(k=new WeakMap,l.set(ne,k));let G=k.get(x);G===void 0&&(G=r.getUniformBlockIndex(ne,x.name),k.set(x,G))},uniformBlockBinding:function(x,ne){let k=l.get(ne).get(x);o.get(ne)!==k&&(r.uniformBlockBinding(ne,k,x.__bindingPointIndex),o.set(ne,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},scissor:function(x){ue.equals(x)===!1&&(r.scissor(x.x,x.y,x.z,x.w),ue.copy(x))},viewport:function(x){T.equals(x)===!1&&(r.viewport(x.x,x.y,x.z,x.w),T.copy(x))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},q=null,Q={},h={},p=new WeakMap,u=[],d=null,f=!1,v=null,m=null,y=null,_=null,g=null,M=null,R=null,E=new Ce(0,0,0),w=0,N=!1,U=null,O=null,Y=null,C=null,X=null,ue.set(0,0,r.canvas.width,r.canvas.height),T.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function dd(r,e,t,i,n,s,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,S){return d?new OffscreenCanvas(T,S):us("canvas")}function v(T,S,F,$){let L=1;if((T.width>$||T.height>$)&&(L=$/Math.max(T.width,T.height)),L<1||S===!0){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let j=S?hs:Math.floor,I=j(L*T.width),D=j(L*T.height);p===void 0&&(p=f(I,D));let H=F?f(I,D):p;return H.width=I,H.height=D,H.getContext("2d").drawImage(T,0,0,I,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+I+"x"+D+")."),H}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T}return T}function m(T){return Wa(T.width)&&Wa(T.height)}function y(T,S){return T.generateMipmaps&&S&&T.minFilter!==Mt&&T.minFilter!==qt}function _(T){r.generateMipmap(T)}function g(T,S,F,$,L=!1){if(o===!1)return S;if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=S;if(S===r.RED&&(F===r.FLOAT&&(j=r.R32F),F===r.HALF_FLOAT&&(j=r.R16F),F===r.UNSIGNED_BYTE&&(j=r.R8)),S===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(j=r.R8UI),F===r.UNSIGNED_SHORT&&(j=r.R16UI),F===r.UNSIGNED_INT&&(j=r.R32UI),F===r.BYTE&&(j=r.R8I),F===r.SHORT&&(j=r.R16I),F===r.INT&&(j=r.R32I)),S===r.RG&&(F===r.FLOAT&&(j=r.RG32F),F===r.HALF_FLOAT&&(j=r.RG16F),F===r.UNSIGNED_BYTE&&(j=r.RG8)),S===r.RGBA){let I=L?as:Ve.getTransfer($);F===r.FLOAT&&(j=r.RGBA32F),F===r.HALF_FLOAT&&(j=r.RGBA16F),F===r.UNSIGNED_BYTE&&(j=I===$e?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return j!==r.R16F&&j!==r.R32F&&j!==r.RG16F&&j!==r.RG32F&&j!==r.RGBA16F&&j!==r.RGBA32F||e.get("EXT_color_buffer_float"),j}function M(T,S,F){return y(T,F)===!0||T.isFramebufferTexture&&T.minFilter!==Mt&&T.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function R(T){return T===Mt||T===rl||T===ta?r.NEAREST:r.LINEAR}function E(T){let S=T.target;S.removeEventListener("dispose",E),(function(F){let $=i.get(F);if($.__webglInit===void 0)return;let L=F.source,j=u.get(L);if(j){let I=j[$.__cacheKey];I.usedTimes--,I.usedTimes===0&&N(F),Object.keys(j).length===0&&u.delete(L)}i.remove(F)})(S),S.isVideoTexture&&h.delete(S)}function w(T){let S=T.target;S.removeEventListener("dispose",w),(function(F){let $=F.texture,L=i.get(F),j=i.get($);if(j.__webglTexture!==void 0&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(L.__webglFramebuffer[I]))for(let D=0;D<L.__webglFramebuffer[I].length;D++)r.deleteFramebuffer(L.__webglFramebuffer[I][D]);else r.deleteFramebuffer(L.__webglFramebuffer[I]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[I])}else{if(Array.isArray(L.__webglFramebuffer))for(let I=0;I<L.__webglFramebuffer.length;I++)r.deleteFramebuffer(L.__webglFramebuffer[I]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let I=0;I<L.__webglColorRenderbuffer.length;I++)L.__webglColorRenderbuffer[I]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[I]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let I=0,D=$.length;I<D;I++){let H=i.get($[I]);H.__webglTexture&&(r.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove($[I])}i.remove($),i.remove(F)})(S)}function N(T){let S=i.get(T);r.deleteTexture(S.__webglTexture);let F=T.source;delete u.get(F)[S.__cacheKey],a.memory.textures--}let U=0;function O(T,S){let F=i.get(T);if(T.isVideoTexture&&(function($){let L=a.render.frame;h.get($)!==L&&(h.set($,L),$.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if($.complete!==!1)return void me(F,T,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+S)}let Y={[wn]:r.REPEAT,[pi]:r.CLAMP_TO_EDGE,[ka]:r.MIRRORED_REPEAT},C={[Mt]:r.NEAREST,[rl]:r.NEAREST_MIPMAP_NEAREST,[ta]:r.NEAREST_MIPMAP_LINEAR,[qt]:r.LINEAR,[Eh]:r.LINEAR_MIPMAP_NEAREST,[ns]:r.LINEAR_MIPMAP_LINEAR},X={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function V(T,S,F){if(F?(r.texParameteri(T,r.TEXTURE_WRAP_S,Y[S.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,Y[S.wrapT]),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,Y[S.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,C[S.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,C[S.minFilter])):(r.texParameteri(T,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(T,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),S.wrapS===pi&&S.wrapT===pi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(T,r.TEXTURE_MAG_FILTER,R(S.magFilter)),r.texParameteri(T,r.TEXTURE_MIN_FILTER,R(S.minFilter)),S.minFilter!==Mt&&S.minFilter!==qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,X[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let $=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Mt||S.minFilter!==ta&&S.minFilter!==ns||S.type===Ti&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===er&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(r.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function ae(T,S){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",E));let $=S.source,L=u.get($);L===void 0&&(L={},u.set($,L));let j=(function(I){let D=[];return D.push(I.wrapS),D.push(I.wrapT),D.push(I.wrapR||0),D.push(I.magFilter),D.push(I.minFilter),D.push(I.anisotropy),D.push(I.internalFormat),D.push(I.format),D.push(I.type),D.push(I.generateMipmaps),D.push(I.premultiplyAlpha),D.push(I.flipY),D.push(I.unpackAlignment),D.push(I.colorSpace),D.join()})(S);if(j!==T.__cacheKey){L[j]===void 0&&(L[j]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,F=!0),L[j].usedTimes++;let I=L[T.__cacheKey];I!==void 0&&(L[T.__cacheKey].usedTimes--,I.usedTimes===0&&N(S)),T.__cacheKey=j,T.__webglTexture=L[j].texture}return F}function me(T,S,F){let $=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=r.TEXTURE_3D);let L=ae(T,S),j=S.source;t.bindTexture($,T.__webglTexture,r.TEXTURE0+F);let I=i.get(j);if(j.version!==I.__version||L===!0){t.activeTexture(r.TEXTURE0+F);let D=Ve.getPrimaries(Ve.workingColorSpace),H=S.colorSpace===ti?null:Ve.getPrimaries(S.colorSpace),ee=S.colorSpace===ti||D===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let K=(function(ye){return!o&&(ye.wrapS!==pi||ye.wrapT!==pi||ye.minFilter!==Mt&&ye.minFilter!==qt)})(S)&&m(S.image)===!1,x=v(S.image,K,!1,n.maxTextureSize);x=ue(S,x);let ne=m(x)||o,k=s.convert(S.format,S.colorSpace),G,se=s.convert(S.type),he=g(S.internalFormat,k,se,S.colorSpace,S.isVideoTexture);V($,S,ne);let de=S.mipmaps,ve=o&&S.isVideoTexture!==!0&&he!==Gc,Se=I.__version===void 0||L===!0,_e=M(S,x,ne);if(S.isDepthTexture)he=r.DEPTH_COMPONENT,o?he=S.type===Ti?r.DEPTH_COMPONENT32F:S.type===Ei?r.DEPTH_COMPONENT24:S.type===ji?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:S.type===Ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===qi&&he===r.DEPTH_COMPONENT&&S.type!==ko&&S.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ei,se=s.convert(S.type)),S.format===An&&he===r.DEPTH_COMPONENT&&(he=r.DEPTH_STENCIL,S.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ji,se=s.convert(S.type))),Se&&(ve?t.texStorage2D(r.TEXTURE_2D,1,he,x.width,x.height):t.texImage2D(r.TEXTURE_2D,0,he,x.width,x.height,0,k,se,null));else if(S.isDataTexture)if(de.length>0&&ne){ve&&Se&&t.texStorage2D(r.TEXTURE_2D,_e,he,de[0].width,de[0].height);for(let ye=0,Ae=de.length;ye<Ae;ye++)G=de[ye],ve?t.texSubImage2D(r.TEXTURE_2D,ye,0,0,G.width,G.height,k,se,G.data):t.texImage2D(r.TEXTURE_2D,ye,he,G.width,G.height,0,k,se,G.data);S.generateMipmaps=!1}else ve?(Se&&t.texStorage2D(r.TEXTURE_2D,_e,he,x.width,x.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,k,se,x.data)):t.texImage2D(r.TEXTURE_2D,0,he,x.width,x.height,0,k,se,x.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ve&&Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_e,he,de[0].width,de[0].height,x.depth);for(let ye=0,Ae=de.length;ye<Ae;ye++)G=de[ye],S.format!==ei?k!==null?ve?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,G.width,G.height,x.depth,k,G.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,he,G.width,G.height,x.depth,0,G.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,G.width,G.height,x.depth,k,se,G.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,he,G.width,G.height,x.depth,0,k,se,G.data)}else{ve&&Se&&t.texStorage2D(r.TEXTURE_2D,_e,he,de[0].width,de[0].height);for(let ye=0,Ae=de.length;ye<Ae;ye++)G=de[ye],S.format!==ei?k!==null?ve?t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,G.width,G.height,k,G.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,he,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?t.texSubImage2D(r.TEXTURE_2D,ye,0,0,G.width,G.height,k,se,G.data):t.texImage2D(r.TEXTURE_2D,ye,he,G.width,G.height,0,k,se,G.data)}else if(S.isDataArrayTexture)ve?(Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_e,he,x.width,x.height,x.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,x.width,x.height,x.depth,k,se,x.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,he,x.width,x.height,x.depth,0,k,se,x.data);else if(S.isData3DTexture)ve?(Se&&t.texStorage3D(r.TEXTURE_3D,_e,he,x.width,x.height,x.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,x.width,x.height,x.depth,k,se,x.data)):t.texImage3D(r.TEXTURE_3D,0,he,x.width,x.height,x.depth,0,k,se,x.data);else if(S.isFramebufferTexture){if(Se)if(ve)t.texStorage2D(r.TEXTURE_2D,_e,he,x.width,x.height);else{let ye=x.width,Ae=x.height;for(let it=0;it<_e;it++)t.texImage2D(r.TEXTURE_2D,it,he,ye,Ae,0,k,se,null),ye>>=1,Ae>>=1}}else if(de.length>0&&ne){ve&&Se&&t.texStorage2D(r.TEXTURE_2D,_e,he,de[0].width,de[0].height);for(let ye=0,Ae=de.length;ye<Ae;ye++)G=de[ye],ve?t.texSubImage2D(r.TEXTURE_2D,ye,0,0,k,se,G):t.texImage2D(r.TEXTURE_2D,ye,he,k,se,G);S.generateMipmaps=!1}else ve?(Se&&t.texStorage2D(r.TEXTURE_2D,_e,he,x.width,x.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,k,se,x)):t.texImage2D(r.TEXTURE_2D,0,he,k,se,x);y(S,ne)&&_($),I.__version=j.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ie(T,S,F,$,L,j){let I=s.convert(F.format,F.colorSpace),D=s.convert(F.type),H=g(F.internalFormat,I,D,F.colorSpace);if(!i.get(S).__hasExternalTextures){let ee=Math.max(1,S.width>>j),K=Math.max(1,S.height>>j);L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?t.texImage3D(L,j,H,ee,K,S.depth,0,I,D,null):t.texImage2D(L,j,H,ee,K,0,I,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),Z(S)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,L,i.get(F).__webglTexture,0,z(S)):(L===r.TEXTURE_2D||L>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,L,i.get(F).__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function q(T,S,F){if(r.bindRenderbuffer(r.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let $=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(F||Z(S)){let L=S.depthTexture;L&&L.isDepthTexture&&(L.type===Ti?$=r.DEPTH_COMPONENT32F:L.type===Ei&&($=r.DEPTH_COMPONENT24));let j=z(S);Z(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,j,$,S.width,S.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,j,$,S.width,S.height)}else r.renderbufferStorage(r.RENDERBUFFER,$,S.width,S.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let $=z(S);F&&Z(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$,r.DEPTH24_STENCIL8,S.width,S.height):Z(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$,r.DEPTH24_STENCIL8,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,T)}else{let $=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let L=0;L<$.length;L++){let j=$[L],I=s.convert(j.format,j.colorSpace),D=s.convert(j.type),H=g(j.internalFormat,I,D,j.colorSpace),ee=z(S);F&&Z(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,H,S.width,S.height):Z(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,H,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,H,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Q(T){let S=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function($,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,$),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(L.depthTexture).__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),O(L.depthTexture,0);let j=i.get(L.depthTexture).__webglTexture,I=z(L);if(L.depthTexture.format===qi)Z(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else{if(L.depthTexture.format!==An)throw new Error("Unknown depthTexture format");Z(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0)}})(S.__webglFramebuffer,T)}else if(F){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]=r.createRenderbuffer(),q(S.__webglDepthbuffer[$],T,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=r.createRenderbuffer(),q(S.__webglDepthbuffer,T,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function z(T){return Math.min(n.maxSamples,T.samples)}function Z(T){let S=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(T,S){let F=T.colorSpace,$=T.format,L=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Ga||F!==mi&&F!==ti&&(Ve.getTransfer(F)===$e?o===!1?e.has("EXT_sRGB")===!0&&$===ei?(T.format=Ga,T.minFilter=qt,T.generateMipmaps=!1):S=ds.sRGBToLinear(S):$===ei&&L===Xi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}this.allocateTextureUnit=function(){let T=U;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),U+=1,T},this.resetTextureUnits=function(){U=0},this.setTexture2D=O,this.setTexture2DArray=function(T,S){let F=i.get(T);T.version>0&&F.__version!==T.version?me(F,T,S):t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(T,S){let F=i.get(T);T.version>0&&F.__version!==T.version?me(F,T,S):t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(T,S){let F=i.get(T);T.version>0&&F.__version!==T.version?(function($,L,j){if(L.image.length!==6)return;let I=ae($,L),D=L.source;t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+j);let H=i.get(D);if(D.version!==H.__version||I===!0){t.activeTexture(r.TEXTURE0+j);let ee=Ve.getPrimaries(Ve.workingColorSpace),K=L.colorSpace===ti?null:Ve.getPrimaries(L.colorSpace),x=L.colorSpace===ti||ee===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,x);let ne=L.isCompressedTexture||L.image[0].isCompressedTexture,k=L.image[0]&&L.image[0].isDataTexture,G=[];for(let Me=0;Me<6;Me++)G[Me]=ne||k?k?L.image[Me].image:L.image[Me]:v(L.image[Me],!1,!0,n.maxCubemapSize),G[Me]=ue(L,G[Me]);let se=G[0],he=m(se)||o,de=s.convert(L.format,L.colorSpace),ve=s.convert(L.type),Se=g(L.internalFormat,de,ve,L.colorSpace),_e=o&&L.isVideoTexture!==!0,ye=H.__version===void 0||I===!0,Ae,it=M(L,se,he);if(V(r.TEXTURE_CUBE_MAP,L,he),ne){_e&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,it,Se,se.width,se.height);for(let Me=0;Me<6;Me++){Ae=G[Me].mipmaps;for(let Oe=0;Oe<Ae.length;Oe++){let Le=Ae[Oe];L.format!==ei?de!==null?_e?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,0,0,Le.width,Le.height,de,Le.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,Se,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,0,0,Le.width,Le.height,de,ve,Le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,Se,Le.width,Le.height,0,de,ve,Le.data)}}}else{Ae=L.mipmaps,_e&&ye&&(Ae.length>0&&it++,t.texStorage2D(r.TEXTURE_CUBE_MAP,it,Se,G[0].width,G[0].height));for(let Me=0;Me<6;Me++)if(k){_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,G[Me].width,G[Me].height,de,ve,G[Me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,G[Me].width,G[Me].height,0,de,ve,G[Me].data);for(let Oe=0;Oe<Ae.length;Oe++){let Le=Ae[Oe].image[Me].image;_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,0,0,Le.width,Le.height,de,ve,Le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,Se,Le.width,Le.height,0,de,ve,Le.data)}}else{_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de,ve,G[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,de,ve,G[Me]);for(let Oe=0;Oe<Ae.length;Oe++){let Le=Ae[Oe];_e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,0,0,de,ve,Le.image[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,Se,de,ve,Le.image[Me])}}}y(L,he)&&_(r.TEXTURE_CUBE_MAP),H.__version=D.version,L.onUpdate&&L.onUpdate(L)}$.__version=L.version})(F,T,S):t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(T,S,F){let $=i.get(T);S!==void 0&&ie($.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&Q(T)},this.setupRenderTarget=function(T){let S=T.texture,F=i.get(T),$=i.get(S);T.addEventListener("dispose",w),T.isWebGLMultipleRenderTargets!==!0&&($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=S.version,a.memory.textures++);let L=T.isWebGLCubeRenderTarget===!0,j=T.isWebGLMultipleRenderTargets===!0,I=m(T)||o;if(L){F.__webglFramebuffer=[];for(let D=0;D<6;D++)if(o&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[D]=[];for(let H=0;H<S.mipmaps.length;H++)F.__webglFramebuffer[D][H]=r.createFramebuffer()}else F.__webglFramebuffer[D]=r.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let D=0;D<S.mipmaps.length;D++)F.__webglFramebuffer[D]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(j)if(n.drawBuffers){let D=T.texture;for(let H=0,ee=D.length;H<ee;H++){let K=i.get(D[H]);K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&Z(T)===!1){let D=j?S:[S];F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let H=0;H<D.length;H++){let ee=D[H];F.__webglColorRenderbuffer[H]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[H]);let K=s.convert(ee.format,ee.colorSpace),x=s.convert(ee.type),ne=g(ee.internalFormat,K,x,ee.colorSpace,T.isXRRenderTarget===!0),k=z(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,k,ne,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,F.__webglColorRenderbuffer[H])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),q(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(L){t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),V(r.TEXTURE_CUBE_MAP,S,I);for(let D=0;D<6;D++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let H=0;H<S.mipmaps.length;H++)ie(F.__webglFramebuffer[D][H],T,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,H);else ie(F.__webglFramebuffer[D],T,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(S,I)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){let D=T.texture;for(let H=0,ee=D.length;H<ee;H++){let K=D[H],x=i.get(K);t.bindTexture(r.TEXTURE_2D,x.__webglTexture),V(r.TEXTURE_2D,K,I),ie(F.__webglFramebuffer,T,K,r.COLOR_ATTACHMENT0+H,r.TEXTURE_2D,0),y(K,I)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?D=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(D,$.__webglTexture),V(D,S,I),o&&S.mipmaps&&S.mipmaps.length>0)for(let H=0;H<S.mipmaps.length;H++)ie(F.__webglFramebuffer[H],T,S,r.COLOR_ATTACHMENT0,D,H);else ie(F.__webglFramebuffer,T,S,r.COLOR_ATTACHMENT0,D,0);y(S,I)&&_(D),t.unbindTexture()}T.depthBuffer&&Q(T)},this.updateRenderTargetMipmap=function(T){let S=m(T)||o,F=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let $=0,L=F.length;$<L;$++){let j=F[$];if(y(j,S)){let I=T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,D=i.get(j).__webglTexture;t.bindTexture(I,D),_(I),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(o&&T.samples>0&&Z(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],F=T.width,$=T.height,L=r.COLOR_BUFFER_BIT,j=[],I=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=i.get(T),H=T.isWebGLMultipleRenderTargets===!0;if(H)for(let ee=0;ee<S.length;ee++)t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let ee=0;ee<S.length;ee++){j.push(r.COLOR_ATTACHMENT0+ee),T.depthBuffer&&j.push(I);let K=D.__ignoreDepthValues!==void 0&&D.__ignoreDepthValues;if(K===!1&&(T.depthBuffer&&(L|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&(L|=r.STENCIL_BUFFER_BIT)),H&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,D.__webglColorRenderbuffer[ee]),K===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[I]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[I])),H){let x=i.get(S[ee]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,x,0)}r.blitFramebuffer(0,0,F,$,0,0,F,$,L,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),H)for(let ee=0;ee<S.length;ee++){t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.RENDERBUFFER,D.__webglColorRenderbuffer[ee]);let K=i.get(S[ee]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ee,r.TEXTURE_2D,K,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Z}function pd(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=Ve.getTransfer(s);if(n===Xi)return r.UNSIGNED_BYTE;if(n===Fc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===ko)return r.UNSIGNED_SHORT;if(n===Oc)return r.INT;if(n===Ei)return r.UNSIGNED_INT;if(n===Ti)return r.FLOAT;if(n===er)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===ei)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===qi)return r.DEPTH_COMPONENT;if(n===An)return r.DEPTH_STENCIL;if(n===Ga)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===zc)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===Hc)return r.RG_INTEGER;if(n===kc)return r.RGBA_INTEGER;if(n===ia||n===na||n===ra||n===sa)if(o===$e){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===sl||n===al||n===ol||n===ll){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===sl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Gc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===cl||n===hl){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===cl)return o===$e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===hl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===ul||n===dl||n===pl||n===ml||n===fl||n===gl||n===_l||n===vl||n===yl||n===xl||n===Ml||n===bl||n===Sl||n===El){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===ul)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===aa||n===Tl||n===wl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===aa)return o===$e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===Al||n===Rl||n===Cl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===aa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===ji?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var no=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},We=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},Zn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),y=this._getHandJoint(c,v);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,f=.005;c.inputState.pinching&&u>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ro=class extends ii{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,f=null,v=t.getContextAttributes(),m=null,y=null,_=[],g=[],M=new re,R=null,E=new gt;E.layers.enable(1),E.viewport=new Ye;let w=new gt;w.layers.enable(2),w.viewport=new Ye;let N=[E,w],U=new no;U.layers.enable(1),U.layers.enable(2);let O=null,Y=null;function C(z){let Z=g.indexOf(z.inputSource);if(Z===-1)return;let ue=_[Z];ue!==void 0&&(ue.update(z.inputSource,z.frame,c||a),ue.dispatchEvent({type:z.type,data:z.inputSource}))}function X(){n.removeEventListener("select",C),n.removeEventListener("selectstart",C),n.removeEventListener("selectend",C),n.removeEventListener("squeeze",C),n.removeEventListener("squeezestart",C),n.removeEventListener("squeezeend",C),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",V);for(let z=0;z<_.length;z++){let Z=g[z];Z!==null&&(g[z]=null,_[z].disconnect(Z))}O=null,Y=null,e.setRenderTarget(m),d=null,u=null,p=null,n=null,y=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}function V(z){for(let Z=0;Z<z.removed.length;Z++){let ue=z.removed[Z],T=g.indexOf(ue);T>=0&&(g[T]=null,_[T].disconnect(ue))}for(let Z=0;Z<z.added.length;Z++){let ue=z.added[Z],T=g.indexOf(ue);if(T===-1){for(let F=0;F<_.length;F++){if(F>=g.length){g.push(ue),T=F;break}if(g[F]===null){g[F]=ue,T=F;break}}if(T===-1)break}let S=_[T];S&&S.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=_[z];return Z===void 0&&(Z=new Zn,_[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=_[z];return Z===void 0&&(Z=new Zn,_[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=_[z];return Z===void 0&&(Z=new Zn,_[z]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(z){if(n=z,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",C),n.addEventListener("selectstart",C),n.addEventListener("selectend",C),n.addEventListener("squeeze",C),n.addEventListener("squeezestart",C),n.addEventListener("squeezeend",C),n.addEventListener("end",X),n.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:n.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,t,Z),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new fi(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Z=null,ue=null,T=null;v.depth&&(T=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=v.stencil?An:qi,ue=v.stencil?ji:Ei);let S={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:s};p=new XRWebGLBinding(n,t),u=p.createProjectionLayer(S),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new fi(u.textureWidth,u.textureHeight,{format:ei,type:Xi,depthTexture:new bs(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Q.setContext(n),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let ae=new b,me=new b;function ie(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(n===null)return;U.near=w.near=E.near=z.near,U.far=w.far=E.far=z.far,O===U.near&&Y===U.far||(n.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,Y=U.far);let Z=z.parent,ue=U.cameras;ie(U,Z);for(let T=0;T<ue.length;T++)ie(ue[T],Z);ue.length===2?(function(T,S,F){ae.setFromMatrixPosition(S.matrixWorld),me.setFromMatrixPosition(F.matrixWorld);let $=ae.distanceTo(me),L=S.projectionMatrix.elements,j=F.projectionMatrix.elements,I=L[14]/(L[10]-1),D=L[14]/(L[10]+1),H=(L[9]+1)/L[5],ee=(L[9]-1)/L[5],K=(L[8]-1)/L[0],x=(j[8]+1)/j[0],ne=I*K,k=I*x,G=$/(-K+x),se=G*-K;S.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(se),T.translateZ(G),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();let he=I+G,de=D+G,ve=ne-se,Se=k+($-se),_e=H*D/de*he,ye=ee*D/de*he;T.projectionMatrix.makePerspective(ve,Se,_e,ye,he,de),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()})(U,E,w):U.projectionMatrix.copy(E.projectionMatrix),(function(T,S,F){F===null?T.matrix.copy(S.matrixWorld):(T.matrix.copy(F.matrixWorld),T.matrix.invert(),T.matrix.multiply(S.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(S.projectionMatrix),T.projectionMatrixInverse.copy(S.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*tr*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(z,U,Z)},this.getCamera=function(){return U},this.getFoveation=function(){if(u!==null||d!==null)return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)};let q=null,Q=new qc;Q.setAnimationLoop((function(z,Z){if(h=Z.getViewerPose(c||a),f=Z,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let T=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,T=!0);for(let S=0;S<ue.length;S++){let F=ue[S],$=null;if(d!==null)$=d.getViewport(F);else{let j=p.getViewSubImage(u,F);$=j.viewport,S===0&&(e.setRenderTargetTextures(y,j.colorTexture,u.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(y))}let L=N[S];L===void 0&&(L=new gt,L.layers.enable(S),L.viewport=new Ye,N[S]=L),L.matrix.fromArray(F.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(F.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set($.x,$.y,$.width,$.height),S===0&&(U.matrix.copy(L.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),T===!0&&U.cameras.push(L)}}for(let ue=0;ue<_.length;ue++){let T=g[ue],S=_[ue];T!==null&&S!==void 0&&S.update(T,Z,c||a)}q&&q(z,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),f=null})),this.setAnimationLoop=function(z){q=z},this.dispose=function(){}}};function fd(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===_t&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===_t&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,jc(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===_t&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,p,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function gd(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,u,d,f){let v=p.value,m=u+"_"+d;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=f[m];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return f[m]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function c(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=a.indexOf(u.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(p,u){let d=u.program;i.uniformBlockBinding(p,d)},update:function(p,u){let d=n[p.id];d===void 0&&((function(m){let y=m.uniforms,_=0,g=16;for(let R=0,E=y.length;R<E;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let N=0,U=w.length;N<U;N++){let O=w[N],Y=Array.isArray(O.value)?O.value:[O.value];for(let C=0,X=Y.length;C<X;C++){let V=c(Y[C]),ae=_%g;ae!==0&&g-ae<V.boundary&&(_+=g-ae),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=V.storage}}}let M=_%g;M>0&&(_+=g-M),m.__size=_,m.__cache={}})(p),d=(function(m){let y=(function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let _=r.createBuffer(),g=m.__size,M=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,g,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_})(p),n[p.id]=d,p.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(p,f);let v=e.render.frame;s[p.id]!==v&&((function(m){let y=n[m.id],_=m.uniforms,g=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,R=_.length;M<R;M++){let E=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,N=E.length;w<N;w++){let U=E[w];if(l(U,M,w,g)===!0){let O=U.__offset,Y=Array.isArray(U.value)?U.value:[U.value],C=0;for(let X=0;X<Y.length;X++){let V=Y[X],ae=c(V);typeof V=="number"||typeof V=="boolean"?(U.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,O+C,U.__data)):V.isMatrix3?(U.__data[0]=V.elements[0],U.__data[1]=V.elements[1],U.__data[2]=V.elements[2],U.__data[3]=0,U.__data[4]=V.elements[3],U.__data[5]=V.elements[4],U.__data[6]=V.elements[5],U.__data[7]=0,U.__data[8]=V.elements[6],U.__data[9]=V.elements[7],U.__data[10]=V.elements[8],U.__data[11]=0):(V.toArray(U.__data,C),C+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,U.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(p),s[p.id]=v)},dispose:function(){for(let p in n)r.deleteBuffer(n[p]);a=[],n={},s={}}}}var rr=class{constructor(e={}){let{canvas:t=Th(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:a;let d=new Uint32Array(4),f=new Int32Array(4),v=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=st,this._useLegacyLights=!1,this.toneMapping=wi,this.toneMappingExposure=1;let g=this,M=!1,R=0,E=0,w=null,N=-1,U=null,O=new Ye,Y=new Ye,C=null,X=new Ce(0),V=0,ae=t.width,me=t.height,ie=1,q=null,Q=null,z=new Ye(0,0,ae,me),Z=new Ye(0,0,ae,me),ue=!1,T=new Ln,S=!1,F=!1,$=null,L=new Pe,j=new re,I=new b,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function H(){return w===null?ie:1}let ee,K,x,ne,k,G,se,he,de,ve,Se,_e,ye,Ae,it,Me,Oe,Le,Pi,wt,P,fe,we,ke,B=i;function At(A,W){for(let J=0;J<A.length;J++){let oe=A[J],te=t.getContext(oe,W);if(te!==null)return te}return null}try{let A={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",yr,!1),t.addEventListener("webglcontextrestored",zn,!1),t.addEventListener("webglcontextcreationerror",Lt,!1),B===null){let W=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&W.shift(),B=At(W,A),B===null)throw At(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function ct(){ee=new Jh(B),K=new qh(B,ee,e),ee.init(K),fe=new pd(B,ee,K),x=new ud(B,ee,K),ne=new eu(B),k=new id,G=new dd(B,ee,x,k,K,fe,ne),se=new $h(g),he=new Zh(g),de=new Vh(B,K),we=new Xh(B,ee,de,K),ve=new Kh(B,de,ne,we),Se=new ru(B,ve,de,ne),Pi=new nu(B,K,G),Me=new Yh(k),_e=new td(g,se,he,ee,K,we,Me),ye=new fd(g,k),Ae=new rd,it=new cd(ee,K),Le=new Wh(g,se,he,x,Se,u,l),Oe=new hd(g,Se,K),ke=new gd(B,ne,K,x),wt=new jh(B,ee,ne,K),P=new Qh(B,ee,ne,K),ne.programs=_e.programs,g.capabilities=K,g.extensions=ee,g.properties=k,g.renderLists=Ae,g.shadowMap=Oe,g.state=x,g.info=ne}ct();let dt=new ro(g,B);function yr(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function zn(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=ne.autoReset,W=Oe.enabled,J=Oe.autoUpdate,oe=Oe.needsUpdate,te=Oe.type;ct(),ne.autoReset=A,Oe.enabled=W,Oe.autoUpdate=J,Oe.needsUpdate=oe,Oe.type=te}function Lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function It(A){let W=A.target;W.removeEventListener("dispose",It),(function(J){(function(oe){let te=k.get(oe).programs;te!==void 0&&(te.forEach((function(pe){_e.releaseProgram(pe)})),oe.isShaderMaterial&&_e.releaseShaderCache(oe))})(J),k.remove(J)})(W)}function en(A,W,J){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=_t,A.needsUpdate=!0,Mr(A,W,J),A.side=Ri,A.needsUpdate=!0,Mr(A,W,J),A.side=2):Mr(A,W,J)}this.xr=dt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(ae,me,!1))},this.getSize=function(A){return A.set(ae,me)},this.setSize=function(A,W,J=!0){dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ae=A,me=W,t.width=Math.floor(A*ie),t.height=Math.floor(W*ie),J===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W))},this.getDrawingBufferSize=function(A){return A.set(ae*ie,me*ie).floor()},this.setDrawingBufferSize=function(A,W,J){ae=A,me=W,ie=J,t.width=Math.floor(A*J),t.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(z)},this.setViewport=function(A,W,J,oe){A.isVector4?z.set(A.x,A.y,A.z,A.w):z.set(A,W,J,oe),x.viewport(O.copy(z).multiplyScalar(ie).floor())},this.getScissor=function(A){return A.copy(Z)},this.setScissor=function(A,W,J,oe){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,W,J,oe),x.scissor(Y.copy(Z).multiplyScalar(ie).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){x.setScissorTest(ue=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(A=!0,W=!0,J=!0){let oe=0;if(A){let te=!1;if(w!==null){let pe=w.texture.format;te=pe===kc||pe===Hc||pe===zc}if(te){let pe=w.texture.type,be=pe===Xi||pe===Ei||pe===ko||pe===ji||pe===Fc||pe===Bc,Ee=Le.getClearColor(),Ie=Le.getClearAlpha(),De=Ee.r,Fe=Ee.g,Be=Ee.b;be?(d[0]=De,d[1]=Fe,d[2]=Be,d[3]=Ie,B.clearBufferuiv(B.COLOR,0,d)):(f[0]=De,f[1]=Fe,f[2]=Be,f[3]=Ie,B.clearBufferiv(B.COLOR,0,f))}else oe|=B.COLOR_BUFFER_BIT}W&&(oe|=B.DEPTH_BUFFER_BIT),J&&(oe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",yr,!1),t.removeEventListener("webglcontextrestored",zn,!1),t.removeEventListener("webglcontextcreationerror",Lt,!1),Ae.dispose(),it.dispose(),k.dispose(),se.dispose(),he.dispose(),Se.dispose(),we.dispose(),ke.dispose(),_e.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",vi),dt.removeEventListener("sessionend",Li),$&&($.dispose(),$=null),Ii.stop()},this.renderBufferDirect=function(A,W,J,oe,te,pe){W===null&&(W=D);let be=te.isMesh&&te.matrixWorld.determinant()<0,Ee=(function(rt,Ut,St,ze,He){Ut.isScene!==!0&&(Ut=D),G.resetTextureUnits();let Hn=Ut.fog,Js=ze.isMeshStandardMaterial?Ut.environment:null,oh=w===null?g.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:mi,br=(ze.isMeshStandardMaterial?he:se).get(ze.envMap||Js),lh=ze.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,ch=!!St.attributes.tangent&&(!!ze.normalMap||ze.anisotropy>0),hh=!!St.morphAttributes.position,uh=!!St.morphAttributes.normal,dh=!!St.morphAttributes.color,Ko=wi;ze.toneMapped&&(w!==null&&w.isXRRenderTarget!==!0||(Ko=g.toneMapping));let Qo=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,ph=Qo!==void 0?Qo.length:0,Ge=k.get(ze),mh=m.state.lights;if(S===!0&&(F===!0||rt!==U)){let Dt=rt===U&&ze.id===N;Me.setState(ze,rt,Dt)}let kt=!1;ze.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==mh.state.version||Ge.outputColorSpace!==oh||He.isBatchedMesh&&Ge.batching===!1?kt=!0:He.isBatchedMesh||Ge.batching!==!0?He.isInstancedMesh&&Ge.instancing===!1?kt=!0:He.isInstancedMesh||Ge.instancing!==!0?He.isSkinnedMesh&&Ge.skinning===!1?kt=!0:He.isSkinnedMesh||Ge.skinning!==!0?He.isInstancedMesh&&Ge.instancingColor===!0&&He.instanceColor===null||He.isInstancedMesh&&Ge.instancingColor===!1&&He.instanceColor!==null||Ge.envMap!==br||ze.fog===!0&&Ge.fog!==Hn?kt=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===Me.numPlanes&&Ge.numIntersection===Me.numIntersection?(Ge.vertexAlphas!==lh||Ge.vertexTangents!==ch||Ge.morphTargets!==hh||Ge.morphNormals!==uh||Ge.morphColors!==dh||Ge.toneMapping!==Ko||K.isWebGL2===!0&&Ge.morphTargetsCount!==ph)&&(kt=!0):kt=!0:kt=!0:kt=!0:kt=!0:(kt=!0,Ge.__version=ze.version);let Di=Ge.currentProgram;kt===!0&&(Di=Mr(ze,Ut,He));let el=!1,kn=!1,Ks=!1,pt=Di.getUniforms(),Ni=Ge.uniforms;if(x.useProgram(Di.program)&&(el=!0,kn=!0,Ks=!0),ze.id!==N&&(N=ze.id,kn=!0),el||U!==rt){pt.setValue(B,"projectionMatrix",rt.projectionMatrix),pt.setValue(B,"viewMatrix",rt.matrixWorldInverse);let Dt=pt.map.cameraPosition;Dt!==void 0&&Dt.setValue(B,I.setFromMatrixPosition(rt.matrixWorld)),K.logarithmicDepthBuffer&&pt.setValue(B,"logDepthBufFC",2/(Math.log(rt.far+1)/Math.LN2)),(ze.isMeshPhongMaterial||ze.isMeshToonMaterial||ze.isMeshLambertMaterial||ze.isMeshBasicMaterial||ze.isMeshStandardMaterial||ze.isShaderMaterial)&&pt.setValue(B,"isOrthographic",rt.isOrthographicCamera===!0),U!==rt&&(U=rt,kn=!0,Ks=!0)}if(He.isSkinnedMesh){pt.setOptional(B,He,"bindMatrix"),pt.setOptional(B,He,"bindMatrixInverse");let Dt=He.skeleton;Dt&&(K.floatVertexTextures?(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(B,"boneTexture",Dt.boneTexture,G)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}He.isBatchedMesh&&(pt.setOptional(B,He,"batchingTexture"),pt.setValue(B,"batchingTexture",He._matricesTexture,G));let Qs=St.morphAttributes;(Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0&&K.isWebGL2===!0)&&Pi.update(He,St,Di),(kn||Ge.receiveShadow!==He.receiveShadow)&&(Ge.receiveShadow=He.receiveShadow,pt.setValue(B,"receiveShadow",He.receiveShadow)),ze.isMeshGouraudMaterial&&ze.envMap!==null&&(Ni.envMap.value=br,Ni.flipEnvMap.value=br.isCubeTexture&&br.isRenderTargetTexture===!1?-1:1),kn&&(pt.setValue(B,"toneMappingExposure",g.toneMappingExposure),Ge.needsLights&&(Gt=Ks,(Kt=Ni).ambientLightColor.needsUpdate=Gt,Kt.lightProbe.needsUpdate=Gt,Kt.directionalLights.needsUpdate=Gt,Kt.directionalLightShadows.needsUpdate=Gt,Kt.pointLights.needsUpdate=Gt,Kt.pointLightShadows.needsUpdate=Gt,Kt.spotLights.needsUpdate=Gt,Kt.spotLightShadows.needsUpdate=Gt,Kt.rectAreaLights.needsUpdate=Gt,Kt.hemisphereLights.needsUpdate=Gt),Hn&&ze.fog===!0&&ye.refreshFogUniforms(Ni,Hn),ye.refreshMaterialUniforms(Ni,ze,ie,me,$),Sn.upload(B,Zo(Ge),Ni,G));var Kt,Gt;if(ze.isShaderMaterial&&ze.uniformsNeedUpdate===!0&&(Sn.upload(B,Zo(Ge),Ni,G),ze.uniformsNeedUpdate=!1),ze.isSpriteMaterial&&pt.setValue(B,"center",He.center),pt.setValue(B,"modelViewMatrix",He.modelViewMatrix),pt.setValue(B,"normalMatrix",He.normalMatrix),pt.setValue(B,"modelMatrix",He.matrixWorld),ze.isShaderMaterial||ze.isRawShaderMaterial){let Dt=ze.uniformsGroups;for(let ea=0,fh=Dt.length;ea<fh;ea++)if(K.isWebGL2){let tl=Dt[ea];ke.update(tl,Di),ke.bind(tl,Di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Di})(A,W,J,oe,te);x.setMaterial(oe,be);let Ie=J.index,De=1;if(oe.wireframe===!0){if(Ie=ve.getWireframeAttribute(J),Ie===void 0)return;De=2}let Fe=J.drawRange,Be=J.attributes.position,Je=Fe.start*De,Ht=(Fe.start+Fe.count)*De;pe!==null&&(Je=Math.max(Je,pe.start*De),Ht=Math.min(Ht,(pe.start+pe.count)*De)),Ie!==null?(Je=Math.max(Je,0),Ht=Math.min(Ht,Ie.count)):Be!=null&&(Je=Math.max(Je,0),Ht=Math.min(Ht,Be.count));let ai=Ht-Je;if(ai<0||ai===1/0)return;let Ui;we.setup(te,oe,Ee,J,Ie);let Ke=wt;if(Ie!==null&&(Ui=de.get(Ie),Ke=P,Ke.setIndex(Ui)),te.isMesh)oe.wireframe===!0?(x.setLineWidth(oe.wireframeLinewidth*H()),Ke.setMode(B.LINES)):Ke.setMode(B.TRIANGLES);else if(te.isLine){let rt=oe.linewidth;rt===void 0&&(rt=1),x.setLineWidth(rt*H()),te.isLineSegments?Ke.setMode(B.LINES):te.isLineLoop?Ke.setMode(B.LINE_LOOP):Ke.setMode(B.LINE_STRIP)}else te.isPoints?Ke.setMode(B.POINTS):te.isSprite&&Ke.setMode(B.TRIANGLES);if(te.isBatchedMesh)Ke.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)Ke.renderInstances(Je,ai,te.count);else if(J.isInstancedBufferGeometry){let rt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,rt);Ke.renderInstances(Je,ai,Ut)}else Ke.render(Je,ai)},this.compile=function(A,W,J=null){J===null&&(J=A),m=it.get(J),m.init(),_.push(m),J.traverseVisible((function(te){te.isLight&&te.layers.test(W.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))})),A!==J&&A.traverseVisible((function(te){te.isLight&&te.layers.test(W.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))})),m.setupLights(g._useLegacyLights);let oe=new Set;return A.traverse((function(te){let pe=te.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){let Ee=pe[be];en(Ee,J,te),oe.add(Ee)}else en(pe,J,te),oe.add(pe)})),_.pop(),m=null,oe},this.compileAsync=function(A,W,J=null){let oe=this.compile(A,W,J);return new Promise((te=>{function pe(){oe.forEach((function(be){k.get(be).currentProgram.isReady()&&oe.delete(be)})),oe.size!==0?setTimeout(pe,10):te(A)}ee.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)}))};let si=null;function vi(){Ii.stop()}function Li(){Ii.start()}let Ii=new qc;function qo(A,W,J,oe){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||T.intersectsSprite(A)){oe&&I.setFromMatrixPosition(A.matrixWorld).applyMatrix4(L);let pe=Se.update(A),be=A.material;be.visible&&v.push(A,pe,be,J,I.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||T.intersectsObject(A))){let pe=Se.update(A),be=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),I.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),I.copy(pe.boundingSphere.center)),I.applyMatrix4(A.matrixWorld).applyMatrix4(L)),Array.isArray(be)){let Ee=pe.groups;for(let Ie=0,De=Ee.length;Ie<De;Ie++){let Fe=Ee[Ie],Be=be[Fe.materialIndex];Be&&Be.visible&&v.push(A,pe,Be,J,I.z,Fe)}}else be.visible&&v.push(A,pe,be,J,I.z,null)}}let te=A.children;for(let pe=0,be=te.length;pe<be;pe++)qo(te[pe],W,J,oe)}function Yo(A,W,J,oe){let te=A.opaque,pe=A.transmissive,be=A.transparent;m.setupLightsView(J),S===!0&&Me.setGlobalState(g.clippingPlanes,J),pe.length>0&&(function(Ee,Ie,De,Fe){if((De.isScene===!0?De.overrideMaterial:null)!==null)return;let Je=K.isWebGL2;$===null&&($=new fi(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?er:Xi,minFilter:ns,samples:Je?4:0})),g.getDrawingBufferSize(j),Je?$.setSize(j.x,j.y):$.setSize(hs(j.x),hs(j.y));let Ht=g.getRenderTarget();g.setRenderTarget($),g.getClearColor(X),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear();let ai=g.toneMapping;g.toneMapping=wi,xr(Ee,De,Fe),G.updateMultisampleRenderTarget($),G.updateRenderTargetMipmap($);let Ui=!1;for(let Ke=0,rt=Ie.length;Ke<rt;Ke++){let Ut=Ie[Ke],St=Ut.object,ze=Ut.geometry,He=Ut.material,Hn=Ut.group;if(He.side===2&&St.layers.test(Fe.layers)){let Js=He.side;He.side=_t,He.needsUpdate=!0,$o(St,De,Fe,ze,He,Hn),He.side=Js,He.needsUpdate=!0,Ui=!0}}Ui===!0&&(G.updateMultisampleRenderTarget($),G.updateRenderTargetMipmap($)),g.setRenderTarget(Ht),g.setClearColor(X,V),g.toneMapping=ai})(te,pe,W,J),oe&&x.viewport(O.copy(oe)),te.length>0&&xr(te,W,J),pe.length>0&&xr(pe,W,J),be.length>0&&xr(be,W,J),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function xr(A,W,J){let oe=W.isScene===!0?W.overrideMaterial:null;for(let te=0,pe=A.length;te<pe;te++){let be=A[te],Ee=be.object,Ie=be.geometry,De=oe===null?be.material:oe,Fe=be.group;Ee.layers.test(J.layers)&&$o(Ee,W,J,Ie,De,Fe)}}function $o(A,W,J,oe,te,pe){A.onBeforeRender(g,W,J,oe,te,pe),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(g,W,J,oe,A,pe),te.transparent===!0&&te.side===2&&te.forceSinglePass===!1?(te.side=_t,te.needsUpdate=!0,g.renderBufferDirect(J,W,oe,te,A,pe),te.side=Ri,te.needsUpdate=!0,g.renderBufferDirect(J,W,oe,te,A,pe),te.side=2):g.renderBufferDirect(J,W,oe,te,A,pe),A.onAfterRender(g,W,J,oe,te,pe)}function Mr(A,W,J){W.isScene!==!0&&(W=D);let oe=k.get(A),te=m.state.lights,pe=m.state.shadowsArray,be=te.state.version,Ee=_e.getParameters(A,te.state,pe,W,J),Ie=_e.getProgramCacheKey(Ee),De=oe.programs;oe.environment=A.isMeshStandardMaterial?W.environment:null,oe.fog=W.fog,oe.envMap=(A.isMeshStandardMaterial?he:se).get(A.envMap||oe.environment),De===void 0&&(A.addEventListener("dispose",It),De=new Map,oe.programs=De);let Fe=De.get(Ie);if(Fe!==void 0){if(oe.currentProgram===Fe&&oe.lightsStateVersion===be)return Jo(A,Ee),Fe}else Ee.uniforms=_e.getUniforms(A),A.onBuild(J,Ee,g),A.onBeforeCompile(Ee,g),Fe=_e.acquireProgram(Ee,Ie),De.set(Ie,Fe),oe.uniforms=Ee.uniforms;let Be=oe.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Be.clippingPlanes=Me.uniform),Jo(A,Ee),oe.needsLights=(function(Je){return Je.isMeshLambertMaterial||Je.isMeshToonMaterial||Je.isMeshPhongMaterial||Je.isMeshStandardMaterial||Je.isShadowMaterial||Je.isShaderMaterial&&Je.lights===!0})(A),oe.lightsStateVersion=be,oe.needsLights&&(Be.ambientLightColor.value=te.state.ambient,Be.lightProbe.value=te.state.probe,Be.directionalLights.value=te.state.directional,Be.directionalLightShadows.value=te.state.directionalShadow,Be.spotLights.value=te.state.spot,Be.spotLightShadows.value=te.state.spotShadow,Be.rectAreaLights.value=te.state.rectArea,Be.ltc_1.value=te.state.rectAreaLTC1,Be.ltc_2.value=te.state.rectAreaLTC2,Be.pointLights.value=te.state.point,Be.pointLightShadows.value=te.state.pointShadow,Be.hemisphereLights.value=te.state.hemi,Be.directionalShadowMap.value=te.state.directionalShadowMap,Be.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Be.spotShadowMap.value=te.state.spotShadowMap,Be.spotLightMatrix.value=te.state.spotLightMatrix,Be.spotLightMap.value=te.state.spotLightMap,Be.pointShadowMap.value=te.state.pointShadowMap,Be.pointShadowMatrix.value=te.state.pointShadowMatrix),oe.currentProgram=Fe,oe.uniformsList=null,Fe}function Zo(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Sn.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Jo(A,W){let J=k.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}Ii.setAnimationLoop((function(A){si&&si(A)})),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(A){si=A,dt.setAnimationLoop(A),A===null?Ii.stop():Ii.start()},dt.addEventListener("sessionstart",vi),dt.addEventListener("sessionend",Li),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,W,w),m=it.get(A,_.length),m.init(),_.push(m),L.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),T.setFromProjectionMatrix(L),F=this.localClippingEnabled,S=Me.init(this.clippingPlanes,F),v=Ae.get(A,y.length),v.init(),y.push(v),qo(A,W,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(q,Q),this.info.render.frame++,S===!0&&Me.beginShadows();let J=m.state.shadowsArray;if(Oe.render(J,A,W),S===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),Le.render(v,A),m.setupLights(g._useLegacyLights),W.isArrayCamera){let oe=W.cameras;for(let te=0,pe=oe.length;te<pe;te++){let be=oe[te];Yo(v,A,be,be.viewport)}}else Yo(v,A,W);w!==null&&(G.updateMultisampleRenderTarget(w),G.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(g,A,W),we.resetDefaultState(),N=-1,U=null,_.pop(),m=_.length>0?_[_.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,W,J){k.get(A.texture).__webglTexture=W,k.get(A.depthTexture).__webglTexture=J;let oe=k.get(A);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=J===void 0,oe.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,W){let J=k.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,J=0){w=A,R=W,E=J;let oe=!0,te=null,pe=!1,be=!1;if(A){let Ee=k.get(A);Ee.__useDefaultFramebuffer!==void 0?(x.bindFramebuffer(B.FRAMEBUFFER,null),oe=!1):Ee.__webglFramebuffer===void 0?G.setupRenderTarget(A):Ee.__hasExternalTextures&&G.rebindTextures(A,k.get(A.texture).__webglTexture,k.get(A.depthTexture).__webglTexture);let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let De=k.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(te=Array.isArray(De[W])?De[W][J]:De[W],pe=!0):te=K.isWebGL2&&A.samples>0&&G.useMultisampledRTT(A)===!1?k.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?De[J]:De,O.copy(A.viewport),Y.copy(A.scissor),C=A.scissorTest}else O.copy(z).multiplyScalar(ie).floor(),Y.copy(Z).multiplyScalar(ie).floor(),C=ue;if(x.bindFramebuffer(B.FRAMEBUFFER,te)&&K.drawBuffers&&oe&&x.drawBuffers(A,te),x.viewport(O),x.scissor(Y),x.setScissorTest(C),pe){let Ee=k.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee.__webglTexture,J)}else if(be){let Ee=k.get(A.texture),Ie=W||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.__webglTexture,J||0,Ie)}N=-1},this.readRenderTargetPixels=function(A,W,J,oe,te,pe,be){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){x.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let Ie=A.texture,De=Ie.format,Fe=Ie.type;if(De!==ei&&fe.convert(De)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Be=Fe===er&&(ee.has("EXT_color_buffer_half_float")||K.isWebGL2&&ee.has("EXT_color_buffer_float"));if(!(Fe===Xi||fe.convert(Fe)===B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)||Fe===Ti&&(K.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float"))||Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=A.width-oe&&J>=0&&J<=A.height-te&&B.readPixels(W,J,oe,te,fe.convert(De),fe.convert(Fe),pe)}finally{let Ie=w!==null?k.get(w).__webglFramebuffer:null;x.bindFramebuffer(B.FRAMEBUFFER,Ie)}}},this.copyFramebufferToTexture=function(A,W,J=0){let oe=Math.pow(2,-J),te=Math.floor(W.image.width*oe),pe=Math.floor(W.image.height*oe);G.setTexture2D(W,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,A.x,A.y,te,pe),x.unbindTexture()},this.copyTextureToTexture=function(A,W,J,oe=0){let te=W.image.width,pe=W.image.height,be=fe.convert(J.format),Ee=fe.convert(J.type);G.setTexture2D(J,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,J.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,J.unpackAlignment),W.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,oe,A.x,A.y,te,pe,be,Ee,W.image.data):W.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,oe,A.x,A.y,W.mipmaps[0].width,W.mipmaps[0].height,be,W.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,oe,A.x,A.y,be,Ee,W.image),oe===0&&J.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),x.unbindTexture()},this.copyTextureToTexture3D=function(A,W,J,oe,te=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let pe=A.max.x-A.min.x+1,be=A.max.y-A.min.y+1,Ee=A.max.z-A.min.z+1,Ie=fe.convert(oe.format),De=fe.convert(oe.type),Fe;if(oe.isData3DTexture)G.setTexture3D(oe,0),Fe=B.TEXTURE_3D;else{if(!oe.isDataArrayTexture&&!oe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");G.setTexture2DArray(oe,0),Fe=B.TEXTURE_2D_ARRAY}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,oe.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,oe.unpackAlignment);let Be=B.getParameter(B.UNPACK_ROW_LENGTH),Je=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ht=B.getParameter(B.UNPACK_SKIP_PIXELS),ai=B.getParameter(B.UNPACK_SKIP_ROWS),Ui=B.getParameter(B.UNPACK_SKIP_IMAGES),Ke=J.isCompressedTexture?J.mipmaps[te]:J.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,Ke.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ke.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,A.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,A.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,A.min.z),J.isDataTexture||J.isData3DTexture?B.texSubImage3D(Fe,te,W.x,W.y,W.z,pe,be,Ee,Ie,De,Ke.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Fe,te,W.x,W.y,W.z,pe,be,Ee,Ie,Ke.data)):B.texSubImage3D(Fe,te,W.x,W.y,W.z,pe,be,Ee,Ie,De,Ke),B.pixelStorei(B.UNPACK_ROW_LENGTH,Be),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Je),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),B.pixelStorei(B.UNPACK_SKIP_ROWS,ai),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ui),te===0&&oe.generateMipmaps&&B.generateMipmap(Fe),x.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?G.setTextureCube(A,0):A.isData3DTexture?G.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?G.setTexture2DArray(A,0):G.setTexture2D(A,0),x.unbindTexture()},this.resetState=function(){R=0,E=0,w=null,x.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Go?"display-p3":"srgb",t.unpackColorSpace=Ve.workingColorSpace===Gs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===st?Yi:Vc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Yi?st:mi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},so=class extends rr{};so.prototype.isWebGL1Renderer=!0;var Ss=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Es=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Yd=new b;var $d=new b,Zd=new b,Jd=new b,Kd=new re,Qd=new re,ep=new Pe,tp=new b,ip=new b,np=new b,rp=new re,sp=new re,ap=new re;var op=new b,lp=new b;var cp=new b,hp=new Ye,up=new Ye,dp=new b,pp=new Pe,mp=new b,fp=new ri,gp=new Pe,_p=new gi;var vp=new Pe,yp=new Pe;var xp=new Pe,Mp=new Pe;var bp=new ni,Sp=new Pe,Ep=new le,Tp=new ri;var ao=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var wp=new Pe,Ap=new Pe,Rp=new Pe,Cp=new Pe,Pp=new Ln,Lp=new ni,Ip=new ri,Up=new b,Dp=new ao,Np=new le;var Op=new b,Fp=new b,Bp=new Pe,zp=new gi,Hp=new ri;var kp=new b,Gp=new b;var sr=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yc=new Pe,oo=new gi,Yr=new ri,$r=new b,Ts=class extends vt{constructor(e=new et,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(n),Yr.radius+=s,e.ray.intersectsSphere(Yr)===!1)return;yc.copy(n).invert(),oo.copy(e.ray).applyMatrix4(yc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);p<u;p++){let d=c.getX(p);$r.fromBufferAttribute(h,d),xc($r,d,l,n,e,t,this)}else for(let p=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);p<u;p++)$r.fromBufferAttribute(h,p),xc($r,p,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function xc(r,e,t,i,n,s,a){let o=oo.distanceSqToPoint(r);if(o<t){let l=new b;oo.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ws=class extends Ot{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new re:new b);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new b,n=[],s=[],a=[],o=new b,l=new Pe;for(let d=0;d<=e;d++){let f=d/e;n[d]=this.getTangentAt(f,new b)}s[0]=new b,a[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),p=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(at(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,f))}a[d].crossVectors(n[d],s[d])}if(t===!0){let d=Math.acos(at(s[0].dot(s[e]),-1,1));d/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(n[f],d*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ar=class extends Bt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new re,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lo=class extends ar{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wo(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,d*=h,n(a,o,u,d)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Zr=new b,Pa=new Wo,La=new Wo,Ia=new Wo,co=class extends Bt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new b){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Zr.subVectors(n[0],n[1]).add(n[0]),o=Zr);let p=n[c%s],u=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Zr.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(l),d);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Pa.initNonuniformCatmullRom(o.x,p.x,u.x,l.x,f,v,m),La.initNonuniformCatmullRom(o.y,p.y,u.y,l.y,f,v,m),Ia.initNonuniformCatmullRom(o.z,p.z,u.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(o.x,p.x,u.x,l.x,this.tension),La.initCatmullRom(o.y,p.y,u.y,l.y,this.tension),Ia.initCatmullRom(o.z,p.z,u.z,l.z,this.tension));return i.set(Pa.calc(h),La.calc(h),Ia.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new b().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mc(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function Jn(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function Kn(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var As=class extends Bt{constructor(e=new re,t=new re,i=new re,n=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Kn(e,n.x,s.x,a.x,o.x),Kn(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends Bt{constructor(e=new b,t=new b,i=new b,n=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new b){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Kn(e,n.x,s.x,a.x,o.x),Kn(e,n.y,s.y,a.y,o.y),Kn(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rs=class extends Bt{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Bt{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Bt{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Jn(e,n.x,s.x,a.x),Jn(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ps=class extends Bt{constructor(e=new b,t=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new b){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Jn(e,n.x,s.x,a.x),Jn(e,n.y,s.y,a.y),Jn(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends Bt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],p=n[a>n.length-3?n.length-1:a+2];return i.set(Mc(o,l.x,c.x,h.x,p.x),Mc(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new re().fromArray(n))}return this}},Is=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:co,CubicBezierCurve:As,CubicBezierCurve3:ho,EllipseCurve:ar,LineCurve:Rs,LineCurve3:uo,QuadraticBezierCurve:Cs,QuadraticBezierCurve3:Ps,SplineCurve:Ls}),po=class extends Bt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Is[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Is[n.type]().fromJSON(n))}return this}},or=class extends po{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Rs(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Cs(this.currentPoint.clone(),new re(e,t),new re(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new As(this.currentPoint.clone(),new re(e,t),new re(i,n),new re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ls(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new ar(e,t,i,n,s,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Us=class r extends et{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=at(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,p=new b,u=new re,d=new b,f=new b,v=new b,m=0,y=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,d.x=1*y,d.y=-m,d.z=0*y,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,d.x=1*y,d.y=-m,d.z=0*y,f.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(f)}for(let _=0;_<=t;_++){let g=i+_*h*n,M=Math.sin(g),R=Math.cos(g);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*M,p.y=e[E].y,p.z=e[E].x*R,a.push(p.x,p.y,p.z),u.x=_/t,u.y=E/(e.length-1),o.push(u.x,u.y);let w=l[3*E+0]*M,N=l[3*E+1],U=l[3*E+0]*R;c.push(w,N,U)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let M=g+_*e.length,R=M,E=M+e.length,w=M+e.length+1,N=M+1;s.push(R,E,N),s.push(w,N,E)}this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},mo=class r extends Us{constructor(e=1,t=1,i=4,n=8){let s=new or;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},lr=class r extends et{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new b,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=i+p/t*n;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xe=class r extends et{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],p=[],u=[],d=[],f=0,v=[],m=i/2,y=0;function _(g){let M=f,R=new re,E=new b,w=0,N=g===!0?e:t,U=g===!0?1:-1;for(let Y=1;Y<=n;Y++)p.push(0,m*U,0),u.push(0,U,0),d.push(.5,.5),f++;let O=f;for(let Y=0;Y<=n;Y++){let C=Y/n*l+o,X=Math.cos(C),V=Math.sin(C);E.x=N*V,E.y=m*U,E.z=N*X,p.push(E.x,E.y,E.z),u.push(0,U,0),R.x=.5*X+.5,R.y=.5*V*U+.5,d.push(R.x,R.y),f++}for(let Y=0;Y<n;Y++){let C=M+Y,X=O+Y;g===!0?h.push(X,X+1,C):h.push(X+1,X,C),w+=3}c.addGroup(y,w,g===!0?1:2),y+=w}(function(){let g=new b,M=new b,R=0,E=(t-e)/i;for(let w=0;w<=s;w++){let N=[],U=w/s,O=U*(t-e)+e;for(let Y=0;Y<=n;Y++){let C=Y/n,X=C*l+o,V=Math.sin(X),ae=Math.cos(X);M.x=O*V,M.y=-U*i+m,M.z=O*ae,p.push(M.x,M.y,M.z),g.set(V,E,ae).normalize(),u.push(g.x,g.y,g.z),d.push(C,1-U),N.push(f++)}v.push(N)}for(let w=0;w<n;w++)for(let N=0;N<s;N++){let U=v[N][w],O=v[N+1][w],Y=v[N+1][w+1],C=v[N][w+1];h.push(U,O,C),h.push(O,Y,C),R+=6}c.addGroup(y,R,0),y+=R})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bt=class r extends Xe{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$i=class r extends et{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,d,f,v){let m=v+1,y=[];for(let _=0;_<=m;_++){y[_]=[];let g=u.clone().lerp(f,_/m),M=d.clone().lerp(f,_/m),R=m-_;for(let E=0;E<=R;E++)y[_][E]=E===0&&_===m?g:g.clone().lerp(M,E/R)}for(let _=0;_<m;_++)for(let g=0;g<2*(m-_)-1;g++){let M=Math.floor(g/2);g%2==0?(l(y[_][M+1]),l(y[_+1][M]),l(y[_][M])):(l(y[_][M+1]),l(y[_+1][M+1]),l(y[_+1][M]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,d){let f=3*u;d.x=e[f+0],d.y=e[f+1],d.z=e[f+2]}function h(u,d,f,v){v<0&&u.x===1&&(a[d]=u.x-1),f.x===0&&f.z===0&&(a[d]=v/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let d=new b,f=new b,v=new b;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],f),c(t[m+2],v),o(d,f,v,u)})(n),(function(u){let d=new b;for(let f=0;f<s.length;f+=3)d.x=s[f+0],d.y=s[f+1],d.z=s[f+2],d.normalize().multiplyScalar(u),s[f+0]=d.x,s[f+1]=d.y,s[f+2]=d.z})(i),(function(){let u=new b;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let v=p(u)/2/Math.PI+.5,m=(d=u,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);a.push(v,1-m)}var d;(function(){let f=new b,v=new b,m=new b,y=new b,_=new re,g=new re,M=new re;for(let R=0,E=0;R<s.length;R+=9,E+=6){f.set(s[R+0],s[R+1],s[R+2]),v.set(s[R+3],s[R+4],s[R+5]),m.set(s[R+6],s[R+7],s[R+8]),_.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),y.copy(f).add(v).add(m).divideScalar(3);let w=p(y);h(_,E+0,f,w),h(g,E+2,v,w),h(M,E+4,m,w)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],y=a[f+4],_=Math.max(v,m,y),g=Math.min(v,m,y);_>.9&&g<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(s.slice(),3)),this.setAttribute("uv",new Te(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Tt=class r extends $i{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Jr=new b,Kr=new b,Ua=new b,Qr=new Wi,fo=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Mn*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),u={},d=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:y}=Qr;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),Qr.getNormal(Ua),p[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,p[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,p[2]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let _=0;_<3;_++){let g=(_+1)%3,M=p[_],R=p[g],E=Qr[h[_]],w=Qr[h[g]],N=`${M}_${R}`,U=`${R}_${M}`;U in u&&u[U]?(Ua.dot(u[U].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(w.x,w.y,w.z)),u[U]=null):N in u||(u[N]={index0:c[_],index1:c[g],normal:Ua.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];Jr.fromBufferAttribute(o,v),Kr.fromBufferAttribute(o,m),d.push(Jr.x,Jr.y,Jr.z),d.push(Kr.x,Kr.y,Kr.z)}this.setAttribute("position",new Te(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ds=class extends or{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new or().fromJSON(n))}return this}},_d=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=bc(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,p,u,d;if(i&&(s=(function(f,v,m,y){let _=[],g,M,R,E,w;for(g=0,M=v.length;g<M;g++)R=v[g]*y,E=g<M-1?v[g+1]*y:f.length,w=bc(f,R,E,y,!1),w===w.next&&(w.steiner=!0),_.push(Td(w));for(_.sort(bd),g=0;g<_.length;g++)m=Sd(_[g],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<n;f+=t)p=r[f],u=r[f+1],p<o&&(o=p),u<l&&(l=u),p>c&&(c=p),u>h&&(h=u);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return cr(s,a,t,o,l,d,0),a};function bc(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let p=0;for(let u=l,d=c-h;u<c;u+=h)p+=(o[d]-o[u])*(o[u+1]+o[d+1]),d=u;return p})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Sc(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Sc(s,r[s],r[s+1],a);return a&&Xs(a,a.next)&&(ur(a),a=a.next),a}function Zi(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Xs(i,i.next)&&Qe(i.prev,i,i.next)!==0)i=i.next;else{if(ur(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function cr(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,p,u,d){let f=h;do f.z===0&&(f.z=go(f.x,f.y,p,u,d)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,y,_,g,M,R,E,w,N=1;do{for(y=v,v=null,M=null,R=0;y;){for(R++,_=y,E=0,m=0;m<N&&(E++,_=_.nextZ,_);m++);for(w=N;E>0||w>0&&_;)E!==0&&(w===0||!_||y.z<=_.z)?(g=y,y=y.nextZ,E--):(g=_,_=_.nextZ,w--),M?M.nextZ=g:v=g,g.prevZ=M,M=g;y=_}M.nextZ=null,N*=2}while(R>1)})(f)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?yd(r,i,n,s):vd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ur(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?cr(r=xd(Zi(r),e,t),e,t,i,n,s,2):a===2&&Md(r,e,t,i,n,s):cr(Zi(r),e,t,i,n,s,1);break}}function vd(r){let e=r.prev,t=r,i=r.next;if(Qe(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,p=o<l?o<c?o:c:l<c?l:c,u=n>s?n>a?n:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=p&&f.y<=d&&xn(n,o,s,l,a,c,f.x,f.y)&&Qe(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function yd(r,e,t,i){let n=r.prev,s=r,a=r.next;if(Qe(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,p=s.y,u=a.y,d=o<l?o<c?o:c:l<c?l:c,f=h<p?h<u?h:u:p<u?p:u,v=o>l?o>c?o:c:l>c?l:c,m=h>p?h>u?h:u:p>u?p:u,y=go(d,f,e,t,i),_=go(v,m,e,t,i),g=r.prevZ,M=r.nextZ;for(;g&&g.z>=y&&M&&M.z<=_;){if(g.x>=d&&g.x<=v&&g.y>=f&&g.y<=m&&g!==n&&g!==a&&xn(o,h,l,p,c,u,g.x,g.y)&&Qe(g.prev,g,g.next)>=0||(g=g.prevZ,M.x>=d&&M.x<=v&&M.y>=f&&M.y<=m&&M!==n&&M!==a&&xn(o,h,l,p,c,u,M.x,M.y)&&Qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;g&&g.z>=y;){if(g.x>=d&&g.x<=v&&g.y>=f&&g.y<=m&&g!==n&&g!==a&&xn(o,h,l,p,c,u,g.x,g.y)&&Qe(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=f&&M.y<=m&&M!==n&&M!==a&&xn(o,h,l,p,c,u,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xd(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Xs(n,s)&&Qc(n,i,i.next,s)&&hr(n,s)&&hr(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),ur(i),ur(i.next),i=r=s),i=i.next}while(i!==r);return Zi(i)}function Md(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wd(a,o)){let l=eh(a,o);return a=Zi(a,a.next),l=Zi(l,l.next),cr(a,e,t,i,n,s,0),void cr(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function bd(r,e){return r.x-e.x}function Sd(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let p=a,u=a.x,d=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&xn(h<d?c:l,h,u,d,h<d?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),hr(o,n)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&Ed(a,o)))&&(a=o,v=f)),o=o.next;while(o!==p);return a})(r,e);if(!t)return e;let i=eh(t,r);return Zi(i,i.next),Zi(t,t.next)}function Ed(r,e){return Qe(r.prev,r,e.prev)<0&&Qe(e.next,r,r.next)<0}function go(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Td(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function xn(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function wd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Qc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(hr(r,e)&&hr(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(Qe(r.prev,r,e.prev)||Qe(r,e.prev,e))||Xs(r,e)&&Qe(r.prev,r,r.next)>0&&Qe(e.prev,e,e.next)>0)}function Qe(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Xs(r,e){return r.x===e.x&&r.y===e.y}function Qc(r,e,t,i){let n=ts(Qe(r,e,t)),s=ts(Qe(r,e,i)),a=ts(Qe(t,i,r)),o=ts(Qe(t,i,e));return n!==s&&a!==o||!(n!==0||!es(r,t,e))||!(s!==0||!es(r,i,e))||!(a!==0||!es(t,r,i))||!(o!==0||!es(t,e,i))}function es(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ts(r){return r>0?1:r<0?-1:0}function hr(r,e){return Qe(r.prev,r,r.next)<0?Qe(r,e,r.next)>=0&&Qe(r,r.prev,e)>=0:Qe(r,e,r.prev)<0||Qe(r,r.next,e)<0}function eh(r,e){let t=new _o(r.i,r.x,r.y),i=new _o(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Sc(r,e,t,i){let n=new _o(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ur(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function _o(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ai=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Ec(e),Tc(i,e);let a=e.length;t.forEach(Ec);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Tc(i,t[l]);let o=_d(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Ec(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Tc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var vo=class r extends et{constructor(e=new Ds([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Ad,g,M,R,E,w,N=!1;y&&(g=y.getSpacedPoints(h),N=!0,u=!1,M=y.computeFrenetFrames(h,!1),R=new b,E=new b,w=new b),u||(m=0,d=0,f=0,v=0);let U=o.extractPoints(c),O=U.shape,Y=U.holes;if(!Ai.isClockWise(O)){O=O.reverse();for(let I=0,D=Y.length;I<D;I++){let H=Y[I];Ai.isClockWise(H)&&(Y[I]=H.reverse())}}let C=Ai.triangulateShape(O,Y),X=O;for(let I=0,D=Y.length;I<D;I++){let H=Y[I];O=O.concat(H)}function V(I,D,H){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(D,H)}let ae=O.length,me=C.length;function ie(I,D,H){let ee,K,x,ne=I.x-D.x,k=I.y-D.y,G=H.x-I.x,se=H.y-I.y,he=ne*ne+k*k,de=ne*se-k*G;if(Math.abs(de)>Number.EPSILON){let ve=Math.sqrt(he),Se=Math.sqrt(G*G+se*se),_e=D.x-k/ve,ye=D.y+ne/ve,Ae=((H.x-se/Se-_e)*se-(H.y+G/Se-ye)*G)/(ne*se-k*G);ee=_e+ne*Ae-I.x,K=ye+k*Ae-I.y;let it=ee*ee+K*K;if(it<=2)return new re(ee,K);x=Math.sqrt(it/2)}else{let ve=!1;ne>Number.EPSILON?G>Number.EPSILON&&(ve=!0):ne<-Number.EPSILON?G<-Number.EPSILON&&(ve=!0):Math.sign(k)===Math.sign(se)&&(ve=!0),ve?(ee=-k,K=ne,x=Math.sqrt(he)):(ee=ne,K=k,x=Math.sqrt(he/2))}return new re(ee/x,K/x)}let q=[];for(let I=0,D=X.length,H=D-1,ee=I+1;I<D;I++,H++,ee++)H===D&&(H=0),ee===D&&(ee=0),q[I]=ie(X[I],X[H],X[ee]);let Q=[],z,Z=q.concat();for(let I=0,D=Y.length;I<D;I++){let H=Y[I];z=[];for(let ee=0,K=H.length,x=K-1,ne=ee+1;ee<K;ee++,x++,ne++)x===K&&(x=0),ne===K&&(ne=0),z[ee]=ie(H[ee],H[x],H[ne]);Q.push(z),Z=Z.concat(z)}for(let I=0;I<m;I++){let D=I/m,H=d*Math.cos(D*Math.PI/2),ee=f*Math.sin(D*Math.PI/2)+v;for(let K=0,x=X.length;K<x;K++){let ne=V(X[K],q[K],ee);S(ne.x,ne.y,-H)}for(let K=0,x=Y.length;K<x;K++){let ne=Y[K];z=Q[K];for(let k=0,G=ne.length;k<G;k++){let se=V(ne[k],z[k],ee);S(se.x,se.y,-H)}}}let ue=f+v;for(let I=0;I<ae;I++){let D=u?V(O[I],Z[I],ue):O[I];N?(E.copy(M.normals[0]).multiplyScalar(D.x),R.copy(M.binormals[0]).multiplyScalar(D.y),w.copy(g[0]).add(E).add(R),S(w.x,w.y,w.z)):S(D.x,D.y,0)}for(let I=1;I<=h;I++)for(let D=0;D<ae;D++){let H=u?V(O[D],Z[D],ue):O[D];N?(E.copy(M.normals[I]).multiplyScalar(H.x),R.copy(M.binormals[I]).multiplyScalar(H.y),w.copy(g[I]).add(E).add(R),S(w.x,w.y,w.z)):S(H.x,H.y,p/h*I)}for(let I=m-1;I>=0;I--){let D=I/m,H=d*Math.cos(D*Math.PI/2),ee=f*Math.sin(D*Math.PI/2)+v;for(let K=0,x=X.length;K<x;K++){let ne=V(X[K],q[K],ee);S(ne.x,ne.y,p+H)}for(let K=0,x=Y.length;K<x;K++){let ne=Y[K];z=Q[K];for(let k=0,G=ne.length;k<G;k++){let se=V(ne[k],z[k],ee);N?S(se.x,se.y+g[h-1].y,g[h-1].x+H):S(se.x,se.y,p+H)}}}function T(I,D){let H=I.length;for(;--H>=0;){let ee=H,K=H-1;K<0&&(K=I.length-1);for(let x=0,ne=h+2*m;x<ne;x++){let k=ae*x,G=ae*(x+1);$(D+ee+k,D+K+k,D+K+G,D+ee+G)}}}function S(I,D,H){l.push(I),l.push(D),l.push(H)}function F(I,D,H){L(I),L(D),L(H);let ee=n.length/3,K=_.generateTopUV(i,n,ee-3,ee-2,ee-1);j(K[0]),j(K[1]),j(K[2])}function $(I,D,H,ee){L(I),L(D),L(ee),L(D),L(H),L(ee);let K=n.length/3,x=_.generateSideWallUV(i,n,K-6,K-3,K-2,K-1);j(x[0]),j(x[1]),j(x[3]),j(x[1]),j(x[2]),j(x[3])}function L(I){n.push(l[3*I+0]),n.push(l[3*I+1]),n.push(l[3*I+2])}function j(I){s.push(I.x),s.push(I.y)}(function(){let I=n.length/3;if(u){let D=0,H=ae*D;for(let ee=0;ee<me;ee++){let K=C[ee];F(K[2]+H,K[1]+H,K[0]+H)}D=h+2*m,H=ae*D;for(let ee=0;ee<me;ee++){let K=C[ee];F(K[0]+H,K[1]+H,K[2]+H)}}else{for(let D=0;D<me;D++){let H=C[D];F(H[2],H[1],H[0])}for(let D=0;D<me;D++){let H=C[D];F(H[0]+ae*h,H[1]+ae*h,H[2]+ae*h)}}i.addGroup(I,n.length/3-I,0)})(),(function(){let I=n.length/3,D=0;T(X,D),D+=X.length;for(let H=0,ee=Y.length;H<ee;H++){let K=Y[H];T(K,D),D+=K.length}i.addGroup(I,n.length/3-I,1)})()}this.setAttribute("position",new Te(n,3)),this.setAttribute("uv",new Te(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Is[n.type]().fromJSON(n)),new r(i,e.options)}},Ad={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new re(s,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],p=e[3*i+2],u=e[3*n],d=e[3*n+1],f=e[3*n+2],v=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-p),new re(u,1-f),new re(v,1-y)]:[new re(o,1-l),new re(h,1-p),new re(d,1-f),new re(m,1-y)]}},yo=class r extends $i{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Zt=class r extends $i{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},xo=class r extends et{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/(n=Math.max(1,n)),d=new b,f=new re;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let y=s+m/i*a;d.x=p*Math.cos(y),d.y=p*Math.sin(y),l.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,h.push(f.x,f.y)}p+=u}for(let v=0;v<n;v++){let m=v*(i+1);for(let y=0;y<i;y++){let _=y+m,g=_,M=_+i+1,R=_+i+2,E=_+1;o.push(g,M,E),o.push(M,R,E)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mo=class r extends et{constructor(e=new Ds([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=n.length/3,u=h.extractPoints(t),d=u.shape,f=u.holes;Ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,y=f.length;m<y;m++){let _=f[m];Ai.isClockWise(_)===!0&&(f[m]=_.reverse())}let v=Ai.triangulateShape(d,f);for(let m=0,y=f.length;m<y;m++){let _=f[m];d=d.concat(_)}for(let m=0,y=d.length;m<y;m++){let _=d[m];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,y=v.length;m<y;m++){let _=v[m],g=_[0]+p,M=_[1]+p,R=_[2]+p;i.push(g,M,R),l+=3}}this.setIndex(i),this.setAttribute("position",new Te(n,3)),this.setAttribute("normal",new Te(s,3)),this.setAttribute("uv",new Te(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},bo=class r extends et{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new b,u=new b,d=[],f=[],v=[],m=[];for(let y=0;y<=i;y++){let _=[],g=y/i,M=0;y===0&&a===0?M=.5/t:y===i&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let E=R/t;p.x=-e*Math.cos(n+E*s)*Math.sin(a+g*o),p.y=e*Math.cos(a+g*o),p.z=e*Math.sin(n+E*s)*Math.sin(a+g*o),f.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),m.push(E+M,1-g),_.push(c++)}h.push(_)}for(let y=0;y<i;y++)for(let _=0;_<t;_++){let g=h[y][_+1],M=h[y][_],R=h[y+1][_],E=h[y+1][_+1];(y!==0||a>0)&&d.push(g,M,E),(y!==i-1||l<Math.PI)&&d.push(M,R,E)}this.setIndex(d),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},So=class r extends $i{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dr=class r extends et{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new b,p=new b,u=new b;for(let d=0;d<=i;d++)for(let f=0;f<=n;f++){let v=f/n*s,m=d/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(p,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let f=1;f<=n;f++){let v=(n+1)*d+f-1,m=(n+1)*(d-1)+f-1,y=(n+1)*(d-1)+f,_=(n+1)*d+f;a.push(v,m,_),a.push(m,y,_)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Eo=class r extends et{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],p=new b,u=new b,d=new b,f=new b,v=new b,m=new b,y=new b;for(let g=0;g<=i;++g){let M=g/i*s*Math.PI*2;_(M,s,a,e,d),_(M+.01,s,a,e,f),m.subVectors(f,d),y.addVectors(f,d),v.crossVectors(m,y),y.crossVectors(v,m),v.normalize(),y.normalize();for(let R=0;R<=n;++R){let E=R/n*Math.PI*2,w=-t*Math.cos(E),N=t*Math.sin(E);p.x=d.x+(w*y.x+N*v.x),p.y=d.y+(w*y.y+N*v.y),p.z=d.z+(w*y.z+N*v.z),l.push(p.x,p.y,p.z),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(g/i),h.push(R/n)}}for(let g=1;g<=i;g++)for(let M=1;M<=n;M++){let R=(n+1)*(g-1)+(M-1),E=(n+1)*g+(M-1),w=(n+1)*g+M,N=(n+1)*(g-1)+M;o.push(R,E,N),o.push(E,w,N)}function _(g,M,R,E,w){let N=Math.cos(g),U=Math.sin(g),O=R/M*g,Y=Math.cos(O);w.x=E*(2+Y)*.5*N,w.y=E*(2+Y)*U*.5,w.z=E*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},To=class r extends et{constructor(e=new Ps(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new b,l=new b,c=new re,h=new b,p=[],u=[],d=[],f=[];function v(m){h=e.getPointAt(m/t,h);let y=a.normals[m],_=a.binormals[m];for(let g=0;g<=n;g++){let M=g/n*Math.PI*2,R=Math.sin(M),E=-Math.cos(M);l.x=E*y.x+R*_.x,l.y=E*y.y+R*_.y,l.z=E*y.z+R*_.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=n;y++)c.x=m/t,c.y=y/n,d.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=n;y++){let _=(n+1)*(m-1)+(y-1),g=(n+1)*m+(y-1),M=(n+1)*m+y,R=(n+1)*(m-1)+y;f.push(_,g,R),f.push(g,M,R)}})()})(),this.setIndex(f),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Is[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},wo=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new b,s=new b;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start;for(let d=u,f=u+p.count;d<f;d+=3)for(let v=0;v<3;v++){let m=o.getX(d+v),y=o.getX(d+(v+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),wc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,p),wc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Te(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function wc(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Vp=Object.freeze({__proto__:null,BoxGeometry:Ne,CapsuleGeometry:mo,CircleGeometry:lr,ConeGeometry:bt,CylinderGeometry:Xe,DodecahedronGeometry:Tt,EdgesGeometry:fo,ExtrudeGeometry:vo,IcosahedronGeometry:yo,LatheGeometry:Us,OctahedronGeometry:Zt,PlaneGeometry:ys,PolyhedronGeometry:$i,RingGeometry:xo,ShapeGeometry:Mo,SphereGeometry:bo,TetrahedronGeometry:So,TorusGeometry:dr,TorusKnotGeometry:Eo,TubeGeometry:To,WireframeGeometry:wo});var In=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function is(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Rd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Un=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ao=class extends Un{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:s=e,o=2*t-i;break;case Il:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:a=e,l=2*i-t;break;case Il:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(i-t)/(n-t),v=f*f,m=v*f,y=-u*m+2*u*v-u*f,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,g=(-1-d)*m+(1.5+d)*v+.5*f,M=d*m-d*v;for(let R=0;R!==o;++R)s[R]=y*a[h+R]+_*a[c+R]+g*a[l+R]+M*a[p+R];return s}},Ro=class extends Un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),p=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*p+a[l+u]*h;return s}},Co=class extends Un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},$t=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rs:t=this.InterpolantFactoryMethodDiscrete;break;case ss:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Rd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===oa,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,p=h-i,u=h+i;for(let d=0;d!==i;++d){let f=t[h+d];if(f!==t[p+d]||f!==t[u+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,p=a*i;for(let u=0;u!==i;++u)t[p+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};$t.prototype.TimeBufferType=Float32Array,$t.prototype.ValueBufferType=Float32Array,$t.prototype.DefaultInterpolation=ss;var Gi=class extends $t{};Gi.prototype.ValueTypeName="bool",Gi.prototype.ValueBufferType=Array,Gi.prototype.DefaultInterpolation=rs,Gi.prototype.InterpolantFactoryMethodLinear=void 0,Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends $t{};Po.prototype.ValueTypeName="color";var Lo=class extends $t{};Lo.prototype.ValueTypeName="number";var Io=class extends Un{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qn=class extends $t{InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};Qn.prototype.ValueTypeName="quaternion",Qn.prototype.DefaultInterpolation=ss,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends $t{};Vi.prototype.ValueTypeName="string",Vi.prototype.ValueBufferType=Array,Vi.prototype.DefaultInterpolation=rs,Vi.prototype.InterpolantFactoryMethodLinear=void 0,Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends $t{};Uo.prototype.ValueTypeName="vector";var Do=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],f=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},Cd=new Do,No=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ns=class extends pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Da=new Pe,Ac=new b,Rc=new b,Os=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ac),Rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rc),t.updateMatrixWorld(),Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cc=new Pe,qn=new b,Na=new b,Oo=class extends Os{constructor(){super(new gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),qn.setFromMatrixPosition(e.matrixWorld),i.position.copy(qn),Na.copy(i.position),Na.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Na),i.updateMatrixWorld(),n.makeTranslation(-qn.x,-qn.y,-qn.z),Cc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc)}},Fs=class extends pr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Oo}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fo=class extends Os{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Fo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wp=new Pe,Xp=new Pe,jp=new Pe;var zs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Pc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Pc(){return(typeof performance>"u"?Date:performance).now()}var qp=new b,Yp=new Pt,$p=new b,Zp=new b;var Jp=new b,Kp=new Pt,Qp=new b,em=new b;var Xo="\\[\\]\\.:\\/",Pd=new RegExp("["+Xo+"]","g"),Oa="[^"+Xo+"]",Ld="[^"+Xo.replace("\\.","")+"]",Id=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Oa)+/(WCOD+)?/.source.replace("WCOD",Ld)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oa)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oa)+"$"),Ud=["material","materials","bones","map"],Ze=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(e){let t=Id.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Ud.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=class{constructor(r,e,t){let i=t||Ze.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray],Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tm=new Float32Array(1);var Hs=class{constructor(e,t,i=0,n=1/0){this.ray=new gi(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Bo(e,this,i,t),i.sort(Lc),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)Bo(e[n],this,i,t);return i.sort(Lc),i}};function Lc(r,e){return r.distance-e.distance}function Bo(r,e,t,i){if(r.layers.test(e.layers)&&r.raycast(e,t),i===!0){let n=r.children;for(let s=0,a=n.length;s<a;s++)Bo(n[s],e,t,!0)}}var mr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var im=new re;var nm=new b,rm=new b;var sm=new b;var am=new b,om=new Pe,lm=new Pe;var cm=new b,hm=new Ce,um=new Ce;var dm=new b,pm=new b,mm=new b;var fm=new b,gm=new nr;var _m=new ni;var vm=new b;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var th={type:"change"},jo={type:"start"},ih={type:"end"},js=new gi,nh=new Yt,Nd=Math.cos(70*Vs.DEG2RAD),qs=class extends ii{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",ye),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ye),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(th),i.update(),s=n.NONE},this.update=(function(){let P=new b,fe=new Pt().setFromUnitVectors(e.up,new b(0,1,0)),we=fe.clone().invert(),ke=new b,B=new Pt,At=new b,ct=2*Math.PI;return function(yr=null){let zn=i.object.position;P.copy(zn).sub(i.target),P.applyQuaternion(fe),o.setFromVector3(P),i.autoRotate&&s===n.NONE&&Y(U(yr)),i.enableDamping?(o.theta+=l.theta*i.dampingFactor,o.phi+=l.phi*i.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Lt=i.minAzimuthAngle,It=i.maxAzimuthAngle;isFinite(Lt)&&isFinite(It)&&(Lt<-Math.PI?Lt+=ct:Lt>Math.PI&&(Lt-=ct),It<-Math.PI?It+=ct:It>Math.PI&&(It-=ct),Lt<=It?o.theta=Math.max(Lt,Math.min(It,o.theta)):o.theta=o.theta>(Lt+It)/2?Math.max(Lt,o.theta):Math.min(It,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&E||i.object.isOrthographicCamera?o.radius=Q(o.radius):o.radius=Q(o.radius*c),P.setFromSpherical(o),P.applyQuaternion(we),zn.copy(i.target).add(P),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let en=!1;if(i.zoomToCursor&&E){let si=null;if(i.object.isPerspectiveCamera){let vi=P.length();si=Q(vi*c);let Li=vi-si;i.object.position.addScaledVector(M,Li),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let vi=new b(R.x,R.y,0);vi.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),en=!0;let Li=new b(R.x,R.y,0);Li.unproject(i.object),i.object.position.sub(Li).add(vi),i.object.updateMatrixWorld(),si=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;si!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(si).add(i.object.position):(js.origin.copy(i.object.position),js.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(js.direction))<Nd?e.lookAt(i.target):(nh.setFromNormalAndCoplanarPoint(i.object.up,i.target),js.intersectPlane(nh,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),en=!0);return c=1,E=!1,en||ke.distanceToSquared(i.object.position)>a||8*(1-B.dot(i.object.quaternion))>a||At.distanceToSquared(i.target)>0?(i.dispatchEvent(th),ke.copy(i.object.position),B.copy(i.object.quaternion),At.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",Me),i.domElement.removeEventListener("pointerdown",se),i.domElement.removeEventListener("pointercancel",de),i.domElement.removeEventListener("wheel",_e),i.domElement.removeEventListener("pointermove",he),i.domElement.removeEventListener("pointerup",de),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",ye),i._domElementKeyEvents=null)};let i=this,n={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=n.NONE,a=1e-6,o=new mr,l=new mr,c=1,h=new b,p=new re,u=new re,d=new re,f=new re,v=new re,m=new re,y=new re,_=new re,g=new re,M=new b,R=new re,E=!1,w=[],N={};function U(P){return P!==null?2*Math.PI/60*i.autoRotateSpeed*P:2*Math.PI/60/60*i.autoRotateSpeed}function O(P){let fe=Math.abs(P)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*fe)}function Y(P){l.theta-=P}function C(P){l.phi-=P}let X=(function(){let P=new b;return function(we,ke){P.setFromMatrixColumn(ke,0),P.multiplyScalar(-we),h.add(P)}})(),V=(function(){let P=new b;return function(we,ke){i.screenSpacePanning===!0?P.setFromMatrixColumn(ke,1):(P.setFromMatrixColumn(ke,0),P.crossVectors(i.object.up,P)),P.multiplyScalar(we),h.add(P)}})(),ae=(function(){let P=new b;return function(we,ke){let B=i.domElement;if(i.object.isPerspectiveCamera){let At=i.object.position;P.copy(At).sub(i.target);let ct=P.length();ct*=Math.tan(i.object.fov/2*Math.PI/180),X(2*we*ct/B.clientHeight,i.object.matrix),V(2*ke*ct/B.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(X(we*(i.object.right-i.object.left)/i.object.zoom/B.clientWidth,i.object.matrix),V(ke*(i.object.top-i.object.bottom)/i.object.zoom/B.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function me(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function ie(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function q(P,fe){if(!i.zoomToCursor)return;E=!0;let we=i.domElement.getBoundingClientRect(),ke=P-we.left,B=fe-we.top,At=we.width,ct=we.height;R.x=ke/At*2-1,R.y=-(B/ct)*2+1,M.set(R.x,R.y,1).unproject(i.object).sub(i.object.position).normalize()}function Q(P){return Math.max(i.minDistance,Math.min(i.maxDistance,P))}function z(P){p.set(P.clientX,P.clientY)}function Z(P){q(P.clientX,P.clientX),y.set(P.clientX,P.clientY)}function ue(P){f.set(P.clientX,P.clientY)}function T(P){u.set(P.clientX,P.clientY),d.subVectors(u,p).multiplyScalar(i.rotateSpeed);let fe=i.domElement;Y(2*Math.PI*d.x/fe.clientHeight),C(2*Math.PI*d.y/fe.clientHeight),p.copy(u),i.update()}function S(P){_.set(P.clientX,P.clientY),g.subVectors(_,y),g.y>0?me(O(g.y)):g.y<0&&ie(O(g.y)),y.copy(_),i.update()}function F(P){v.set(P.clientX,P.clientY),m.subVectors(v,f).multiplyScalar(i.panSpeed),ae(m.x,m.y),f.copy(v),i.update()}function $(P){q(P.clientX,P.clientY),P.deltaY<0?ie(O(P.deltaY)):P.deltaY>0&&me(O(P.deltaY)),i.update()}function L(P){let fe=!1;switch(P.code){case i.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?C(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):ae(0,i.keyPanSpeed),fe=!0;break;case i.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?C(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):ae(0,-i.keyPanSpeed),fe=!0;break;case i.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?Y(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):ae(i.keyPanSpeed,0),fe=!0;break;case i.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?Y(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):ae(-i.keyPanSpeed,0),fe=!0;break}fe&&(P.preventDefault(),i.update())}function j(P){if(w.length===1)p.set(P.pageX,P.pageY);else{let fe=wt(P),we=.5*(P.pageX+fe.x),ke=.5*(P.pageY+fe.y);p.set(we,ke)}}function I(P){if(w.length===1)f.set(P.pageX,P.pageY);else{let fe=wt(P),we=.5*(P.pageX+fe.x),ke=.5*(P.pageY+fe.y);f.set(we,ke)}}function D(P){let fe=wt(P),we=P.pageX-fe.x,ke=P.pageY-fe.y,B=Math.sqrt(we*we+ke*ke);y.set(0,B)}function H(P){i.enableZoom&&D(P),i.enablePan&&I(P)}function ee(P){i.enableZoom&&D(P),i.enableRotate&&j(P)}function K(P){if(w.length==1)u.set(P.pageX,P.pageY);else{let we=wt(P),ke=.5*(P.pageX+we.x),B=.5*(P.pageY+we.y);u.set(ke,B)}d.subVectors(u,p).multiplyScalar(i.rotateSpeed);let fe=i.domElement;Y(2*Math.PI*d.x/fe.clientHeight),C(2*Math.PI*d.y/fe.clientHeight),p.copy(u)}function x(P){if(w.length===1)v.set(P.pageX,P.pageY);else{let fe=wt(P),we=.5*(P.pageX+fe.x),ke=.5*(P.pageY+fe.y);v.set(we,ke)}m.subVectors(v,f).multiplyScalar(i.panSpeed),ae(m.x,m.y),f.copy(v)}function ne(P){let fe=wt(P),we=P.pageX-fe.x,ke=P.pageY-fe.y,B=Math.sqrt(we*we+ke*ke);_.set(0,B),g.set(0,Math.pow(_.y/y.y,i.zoomSpeed)),me(g.y),y.copy(_);let At=(P.pageX+fe.x)*.5,ct=(P.pageY+fe.y)*.5;q(At,ct)}function k(P){i.enableZoom&&ne(P),i.enablePan&&x(P)}function G(P){i.enableZoom&&ne(P),i.enableRotate&&K(P)}function se(P){i.enabled!==!1&&(w.length===0&&(i.domElement.setPointerCapture(P.pointerId),i.domElement.addEventListener("pointermove",he),i.domElement.addEventListener("pointerup",de)),Oe(P),P.pointerType==="touch"?Ae(P):ve(P))}function he(P){i.enabled!==!1&&(P.pointerType==="touch"?it(P):Se(P))}function de(P){Le(P),w.length===0&&(i.domElement.releasePointerCapture(P.pointerId),i.domElement.removeEventListener("pointermove",he),i.domElement.removeEventListener("pointerup",de)),i.dispatchEvent(ih),s=n.NONE}function ve(P){let fe;switch(P.button){case 0:fe=i.mouseButtons.LEFT;break;case 1:fe=i.mouseButtons.MIDDLE;break;case 2:fe=i.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Ji.DOLLY:if(i.enableZoom===!1)return;Z(P),s=n.DOLLY;break;case Ji.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enablePan===!1)return;ue(P),s=n.PAN}else{if(i.enableRotate===!1)return;z(P),s=n.ROTATE}break;case Ji.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enableRotate===!1)return;z(P),s=n.ROTATE}else{if(i.enablePan===!1)return;ue(P),s=n.PAN}break;default:s=n.NONE}s!==n.NONE&&i.dispatchEvent(jo)}function Se(P){switch(s){case n.ROTATE:if(i.enableRotate===!1)return;T(P);break;case n.DOLLY:if(i.enableZoom===!1)return;S(P);break;case n.PAN:if(i.enablePan===!1)return;F(P);break}}function _e(P){i.enabled===!1||i.enableZoom===!1||s!==n.NONE||(P.preventDefault(),i.dispatchEvent(jo),$(P),i.dispatchEvent(ih))}function ye(P){i.enabled===!1||i.enablePan===!1||L(P)}function Ae(P){switch(Pi(P),w.length){case 1:switch(i.touches.ONE){case Ki.ROTATE:if(i.enableRotate===!1)return;j(P),s=n.TOUCH_ROTATE;break;case Ki.PAN:if(i.enablePan===!1)return;I(P),s=n.TOUCH_PAN;break;default:s=n.NONE}break;case 2:switch(i.touches.TWO){case Ki.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;H(P),s=n.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;ee(P),s=n.TOUCH_DOLLY_ROTATE;break;default:s=n.NONE}break;default:s=n.NONE}s!==n.NONE&&i.dispatchEvent(jo)}function it(P){switch(Pi(P),s){case n.TOUCH_ROTATE:if(i.enableRotate===!1)return;K(P),i.update();break;case n.TOUCH_PAN:if(i.enablePan===!1)return;x(P),i.update();break;case n.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;k(P),i.update();break;case n.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;G(P),i.update();break;default:s=n.NONE}}function Me(P){i.enabled!==!1&&P.preventDefault()}function Oe(P){w.push(P.pointerId)}function Le(P){delete N[P.pointerId];for(let fe=0;fe<w.length;fe++)if(w[fe]==P.pointerId){w.splice(fe,1);return}}function Pi(P){let fe=N[P.pointerId];fe===void 0&&(fe=new re,N[P.pointerId]=fe),fe.set(P.pageX,P.pageY)}function wt(P){let fe=P.pointerId===w[0]?w[1]:w[0];return N[fe]}i.domElement.addEventListener("contextmenu",Me),i.domElement.addEventListener("pointerdown",se),i.domElement.addEventListener("pointercancel",de),i.domElement.addEventListener("wheel",_e,{passive:!1}),this.update()}};var rh=[{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new b(2.4,0,-2.2),labelY:3.3},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new b(-.9,0,.5),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new b(-3.2,0,3.6),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new b(3.9,0,3.1),labelY:.8}];function zt(r,e,t=1,i=1){let n=document.createElement("canvas");n.width=r,n.height=r;let s=n.getContext("2d");e(s,r);let a=new ws(n);return a.wrapS=wn,a.wrapT=wn,a.repeat.set(t,i),a.colorSpace=st,a.needsUpdate=!0,a}var je=(()=>{let r=zt(256,(u,d)=>{u.fillStyle="#3d7c54",u.fillRect(0,0,d,d);for(let f=0;f<420;f++){let v=(Math.sin(f*12.9898)*43758.5453%1+1)%1*d,m=(Math.sin(f*78.233)*19283.13%1+1)%1*d;u.fillStyle=f%3===0?"rgba(87,156,104,0.45)":f%3===1?"rgba(38,88,56,0.38)":"rgba(134,239,172,0.22)",u.fillRect(v,m,3+f%4,6+f%5)}for(let f=0;f<90;f++){let v=(Math.sin(f*45.1)*9182.3%1+1)%1*d,m=(Math.sin(f*91.7)*3719.7%1+1)%1*d;u.fillStyle=f%2===0?"rgba(250,204,21,0.28)":"rgba(255,255,255,0.22)",u.fillRect(v,m,2,2)}},4,4),e=zt(256,(u,d)=>{u.fillStyle="#526071",u.fillRect(0,0,d,d);for(let f=0;f<d;f+=16)u.fillStyle=f%32===0?"rgba(30,41,59,0.28)":"rgba(148,163,184,0.16)",u.fillRect(0,f,d,4+f%7);for(let f=0;f<360;f++){let v=(Math.sin(f*19.7)*24182.3%1+1)%1*d,m=(Math.sin(f*53.3)*17192.7%1+1)%1*d;u.fillStyle=f%2===0?"rgba(15,23,42,0.28)":"rgba(203,213,225,0.18)",u.fillRect(v,m,4+f%6,2+f%4)}u.strokeStyle="rgba(15,23,42,0.35)",u.lineWidth=2;for(let f=0;f<12;f++){u.beginPath();let v=f*47%d,m=f*71%d;u.moveTo(v,m),u.lineTo(v+24,m+14),u.lineTo(v+40,m+6),u.stroke()}},2,2),t=zt(256,(u,d)=>{u.fillStyle="#9b6d43",u.fillRect(0,0,d,d);let f=32;for(let v=0;v<d/f;v++){let m=v*f;u.fillStyle=v%2===0?"rgba(255,235,205,0.08)":"rgba(69,26,3,0.12)",u.fillRect(0,m,d,f),u.fillStyle="rgba(45,20,6,0.45)",u.fillRect(0,m+f-2,d,2);for(let y=0;y<18;y++)u.fillStyle="rgba(69,26,3,0.16)",u.fillRect((y*31+v*19)%d,m+4+y*7%(f-8),22+y%18,2);u.fillStyle="rgba(30,41,59,0.55)",u.fillRect(10,m+6,3,3),u.fillRect(d-14,m+6,3,3)}},1,1),i=zt(256,(u,d)=>{let v=d/8;for(let m=0;m<8;m++)u.fillStyle=m%2===0?"#dc2626":"#fef3c7",u.fillRect(m*v,0,v+1,d);for(let m=0;m<d;m+=6)u.fillStyle="rgba(0,0,0,0.06)",u.fillRect(0,m,d,2)},1,1),n=zt(128,(u,d)=>{u.fillStyle="#ffffff",u.fillRect(0,0,d,d);for(let f=8;f<d;f+=16)u.fillStyle="rgba(0,0,0,0.16)",u.fillRect(0,f,d,5);for(let f=0;f<140;f++){let v=f*37%d,m=f*53%d;u.fillStyle=f%2===0?"rgba(0,0,0,0.14)":"rgba(255,255,255,0.12)",u.fillRect(v,m,3,2)}},1,1),s=zt(256,(u,d)=>{u.fillStyle="#d97736",u.fillRect(0,0,d,d);for(let f=0;f<d;f+=12)u.fillStyle=f%24===0?"rgba(255,237,213,0.12)":"rgba(124,45,18,0.14)",u.fillRect(0,f,d,4);u.strokeStyle="rgba(254,243,199,0.32)",u.setLineDash([6,4]),u.lineWidth=2,u.strokeRect(8,8,d-16,d-16)},2,1),a=zt(128,(u,d)=>{u.fillStyle="#ffffff",u.fillRect(0,0,d,d);for(let f=0;f<d;f+=10)for(let v=f%20===0?0:8;v<d;v+=16)u.fillStyle="rgba(0,0,0,0.08)",u.beginPath(),u.arc(v,f,7,0,Math.PI),u.fill(),u.fillStyle="rgba(255,255,255,0.28)",u.fillRect(v-1,f-4,2,6)},2,2),o=zt(128,(u,d)=>{u.fillStyle="#ffffff",u.fillRect(0,0,d,d);for(let f=0;f<240;f++){let v=(Math.sin(f*23.1)*19283.7%1+1)%1*d,m=(Math.sin(f*61.7)*43758.5%1+1)%1*d;u.fillStyle=f%2===0?"rgba(0,0,0,0.09)":"rgba(255,255,255,0.16)",u.fillRect(v,m,2,6+f%5)}},2,2),l=zt(128,(u,d)=>{u.fillStyle="#f8fafc",u.fillRect(0,0,d,d),u.fillStyle="#1e293b",[[24,28,20],[88,36,22],[52,86,24],[106,98,16],[12,96,15]].forEach(([v,m,y])=>{u.beginPath(),u.ellipse(v,m,y,y*.72,v*.05,0,Math.PI*2),u.fill()});for(let v=0;v<120;v++)u.fillStyle="rgba(100,116,139,0.12)",u.fillRect(v*29%d,v*47%d,2,5)},1,1),c=zt(128,(u,d)=>{let f=u.createLinearGradient(0,d,0,0);f.addColorStop(0,"rgba(255,255,210,0.98)"),f.addColorStop(.35,"rgba(251,191,36,0.92)"),f.addColorStop(.7,"rgba(249,115,22,0.75)"),f.addColorStop(1,"rgba(239,68,68,0.05)"),u.fillStyle=f,u.fillRect(0,0,d,d);for(let v=0;v<18;v++)u.fillStyle=v%2===0?"rgba(254,240,138,0.35)":"rgba(220,38,38,0.22)",u.fillRect(v*17%d,v*11%(d*.7),6+v%6,34+v%24)},1,1),h=zt(128,(u,d)=>{u.fillStyle="#6d3b1a",u.fillRect(0,0,d,d);for(let f=0;f<d;f+=8)u.fillStyle=f%16===0?"rgba(30,15,5,0.35)":"rgba(180,110,60,0.18)",u.fillRect(f,0,3+f%3,d);for(let f=0;f<90;f++)u.fillStyle="rgba(20,10,4,0.25)",u.fillRect(f*19%d,f*37%d,2,12+f%10)},1,1),p=zt(128,(u,d)=>{u.fillStyle="#ffffff",u.fillRect(0,0,d,d);for(let f=0;f<260;f++){let v=(Math.sin(f*15.7)*29182.3%1+1)%1*d,m=(Math.sin(f*49.3)*18293.7%1+1)%1*d;u.fillStyle=f%3===0?"rgba(20,83,45,0.28)":f%3===1?"rgba(134,239,172,0.22)":"rgba(22,101,52,0.2)",u.beginPath(),u.moveTo(v,m),u.lineTo(v-4,m+9),u.lineTo(v+4,m+9),u.closePath(),u.fill()}},2,2);return{grass:r,rock:e,wood:t,awning:i,soil:n,tent:s,feather:a,fur:o,cowSpots:l,flame:c,bark:h,foliage:p}})();function xe(r,e=.82,t=.06,i={}){return new In({color:r,roughness:e,metalness:t,flatShading:!0,...i})}function Nn(r,e=.28,t=null){let i=r.attributes.position,n=new b;for(let s=0;s<i.count;s++){if(n.fromBufferAttribute(i,s),t!==null&&n.y>t)continue;let a=Math.sin(n.x*12.9898+n.y*78.233+n.z*37.719)*43758.5453,o=a-Math.floor(a)-.5,l=Math.sin(n.z*19.19+n.x*47.11+n.y*11.3)*19283.13,c=l-Math.floor(l)-.5;n.x+=o*e,n.z+=c*e,n.y+=(o+c)*e*.45,i.setXYZ(s,n.x,n.y,n.z)}return r.computeVertexNormals(),r}function Od(r,e){let t=ht[r]||ht.chicken,i=new We,n=r==="chicken"||r==="duck",s=n?je.feather:r==="cow"?je.cowSpots:je.fur,a=xe(r==="cow"?16777215:t.bodyColor,.74,.04,{map:s}),o=xe(t.accentColor,.65,.05),l=xe(1777192,.2);if(n){let c=new le(new Tt(.28,0),a);c.scale.set(.95,.88,1.2),c.position.y=.28,c.castShadow=!0,i.add(c);for(let d of[-1,1]){let f=new le(new Ne(.08,.18,.34),a);f.position.set(d*.24,.3,-.02),f.rotation.z=d*-.18,f.rotation.x=.12,f.castShadow=!0,i.add(f);let v=new le(new Xe(.025,.025,.14,5),o);v.position.set(d*.09,.07,.02),i.add(v)}let h=new le(new bt(.11,.22,5),a);h.position.set(0,.37,-.3),h.rotation.x=-.65,i.add(h);let p=new le(new Tt(.18,0),a);if(p.position.set(0,.52,.17),p.castShadow=!0,i.add(p),r==="chicken"){let d=new le(new Ne(.05,.1,.14),xe(14427686,.6));d.position.set(0,.68,.17),i.add(d)}let u=new le(r==="duck"?new Ne(.14,.05,.16):new bt(.05,.12,5),o);u.position.set(0,.5,.35),r==="chicken"&&(u.rotation.x=Math.PI/2),i.add(u);for(let d of[-1,1]){let f=new le(new Ne(.036,.036,.036),l);f.position.set(d*.1,.55,.3),i.add(f)}}else{let c=new le(new Ne(.48,.36,.68),a);c.position.y=.36,c.castShadow=!0,i.add(c);let h=new le(new Ne(.35,.32,.34),a);h.position.set(0,.5,.42),h.castShadow=!0,i.add(h);let p=new le(new Ne(.22,.14,.11),o);p.position.set(0,.44,.6),i.add(p);for(let d of[-1,1]){let f=new le(new Ne(.12,.08,.1),a);if(f.position.set(d*.21,.6,.38),f.rotation.z=d*-.35,i.add(f),r==="cow"){let m=new le(new bt(.04,.14,5),xe(16708551,.5));m.position.set(d*.13,.71,.42),m.rotation.z=d*-.35,i.add(m)}let v=new le(new Ne(.04,.04,.04),l);v.position.set(d*.1,.54,.59),i.add(v);for(let m of[-.2,.2]){let y=new le(new Xe(.052,.046,.22,6),a);y.position.set(d*.15,.11,m),i.add(y);let _=new le(new Xe(.05,.052,.05,6),o);_.position.set(d*.15,.025,m),i.add(_)}}let u=new le(new Xe(.025,.018,.22,5),o);u.position.set(0,.4,-.38),u.rotation.x=.55,i.add(u)}return i.scale.setScalar(t.scale*(e?.92:.56)),i}var Ys=class{constructor(e,t,i,n={}){this.canvas=e,this.labelsContainer=t,this.store=i,this.callbacks=n,this.mode="island",this.clock=new zs,this.elapsed=0,this.raycaster=new Hs,this.pointer=new re,this.plotMeshes=[],this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Es,this.scene.background=new Ce(727340),this.scene.fog=new Ss(1057592,.014),this.camera=new gt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new rr({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zo,this.renderer.toneMapping=Ho,this.renderer.toneMappingExposure=1.08,this.controls=new qs(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65}_initLighting(){this.hemiLight=new Ns(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new Bs(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=15;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Fs(16747556,2.4,9),this.fireLight.position.set(-.9,1.2,.5),this.scene.add(this.fireLight);let t=new et,i=[];for(let n=0;n<180;n++)i.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new Te(i,3)),this.stars=new Ts(t,new sr({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8307954:727340),this.scene.fog.color.setHex(t?10213111:1057592),this.hemiLight.color.setHex(t?16775400:6591981),this.hemiLight.groundColor.setHex(t?4029524:727340),this.sunLight.color.setHex(t?16773584:12244991),this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,i=e/t;if(this.camera.aspect=i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){if(i<1){let n=Math.min(1.65,Math.max(1.1,.85/i));this.camera.position.set(0,5.4*n,7.6*n)}else this.camera.position.set(0,5.2,7.4);this.controls?(this.controls.target.set(0,.7,-.5),this.controls.minDistance=5,this.controls.maxDistance=18,this.controls.update()):this.camera.lookAt(0,.7,-.5);return}if(i<1){let n=Math.min(3.8,Math.max(1.25,1.56/i));this.camera.position.set(0,6.2*n,20.5*n),this.controls?(this.controls.target.set(0,-2.8,.2),this.controls.minDistance=14,this.controls.maxDistance=110,this.controls.update()):this.camera.lookAt(0,-2.8,.2),this.scene.fog&&(this.scene.fog.density=.0022/n)}else this.camera.position.set(0,7.6,26.5),this.controls?(this.controls.target.set(0,-2.8,.2),this.controls.minDistance=12,this.controls.maxDistance=65,this.controls.update()):this.camera.lookAt(0,-2.8,.2),this.scene.fog&&(this.scene.fog.density=.0032)}_buildIslandScene(){this.islandGroup=new We,this.scene.add(this.islandGroup);let e=m=>1+.11*Math.sin(m*2+.4)+.08*Math.cos(m*3-.9)+.05*Math.sin(m*5+1.2),t=(m,y=0)=>{let _=m.attributes.position,g=new b;for(let M=0;M<_.count;M++){if(g.fromBufferAttribute(_,M),Math.hypot(g.x,g.z)>.5){let E=e(Math.atan2(g.z,g.x));g.x*=E,g.z*=E,y&&g.y<.1&&(g.y+=Math.sin(g.x*.9+g.z*.7)*y)}_.setXYZ(M,g.x,g.y,g.z)}return m.computeVertexNormals(),m},i=t(new Xe(9.2,9.5,.7,24,1)),n=new le(i,xe(16777215,.88,.04,{map:je.grass}));n.position.y=-.35,n.receiveShadow=!0,this.islandGroup.add(n);let s=t(new Xe(9.5,9,.48,24,1),.12);Nn(s,.24,.18);let a=new le(s,xe(8843180,.88,.04,{map:je.grass}));a.position.y=-.62,this.islandGroup.add(a);let o=[11187910,9082792,12635096],l=new bt(8.7,9.2,24,6),c=l.attributes.position,h=new b;for(let m=0;m<c.count;m++){h.fromBufferAttribute(c,m);let y=Math.hypot(h.x,h.z);if(y>.2){let _=Math.atan2(-h.z,h.x),g=Vs.clamp((h.y+4.6)/9.2,0,1),M=1+(e(_)-1)*(.25+.75*g),R=Math.atan2(h.z,h.x),E=Math.sin(R*5+h.y*.55)*.55+Math.cos(R*9-h.y*.8)*.28,w=Math.sin(h.y*2.1)*.22,N=Math.max(.45,M*((y+E+w)/y));h.x*=N,h.z*=N,h.y<3.8&&(h.y+=Math.sin(R*7+h.y)*.24),c.setXYZ(m,h.x,h.y,h.z)}}Nn(l,.65,3.8);let p=new le(l,xe(o[0],.94,.05,{map:je.rock}));p.rotation.x=Math.PI,p.position.y=-5.1,p.castShadow=!0,p.receiveShadow=!0,this.islandGroup.add(p),[{a:.25,r:7.4,y:-1.8,sx:1.9,sy:1.35,sz:1.6,c:1},{a:1.15,r:7.1,y:-2.2,sx:2.2,sy:1.5,sz:1.4,c:2},{a:2.05,r:7.5,y:-1.7,sx:1.7,sy:1.4,sz:1.8,c:0},{a:2.95,r:7.2,y:-2.4,sx:2.1,sy:1.6,sz:1.5,c:1},{a:3.85,r:7.4,y:-1.9,sx:1.8,sy:1.3,sz:1.7,c:2},{a:4.75,r:7,y:-2.5,sx:2.3,sy:1.55,sz:1.6,c:1},{a:5.55,r:7.3,y:-2,sx:1.85,sy:1.45,sz:1.5,c:0},{a:.7,r:5.1,y:-4.2,sx:1.65,sy:1.9,sz:1.45,c:2},{a:1.75,r:4.9,y:-4.6,sx:1.8,sy:1.75,sz:1.5,c:1},{a:2.65,r:5.2,y:-4.1,sx:1.55,sy:2,sz:1.35,c:0},{a:3.6,r:4.8,y:-4.8,sx:1.9,sy:1.8,sz:1.55,c:1},{a:4.5,r:5,y:-4.3,sx:1.6,sy:1.95,sz:1.4,c:2},{a:5.4,r:4.9,y:-4.7,sx:1.75,sy:1.7,sz:1.5,c:1},{a:.9,r:2.5,y:-6.9,sx:1.15,sy:2.1,sz:1.1,c:1},{a:2.5,r:2.3,y:-7.2,sx:1.25,sy:2.3,sz:1.05,c:2},{a:4.1,r:2.6,y:-6.8,sx:1.1,sy:2,sz:1.15,c:0},{a:5.7,r:2.4,y:-7.3,sx:1.2,sy:2.2,sz:1,c:1}].forEach((m,y)=>{let _=Nn(new Tt(1.05,0),.28),g=new le(_,xe(o[m.c],.94,.05,{map:je.rock}));g.scale.set(m.sx,m.sy,m.sz),g.position.set(Math.cos(m.a)*m.r,m.y,Math.sin(m.a)*m.r),g.rotation.set(y*.4,m.a+.5,y*.3),g.castShadow=!0,g.receiveShadow=!0,this.islandGroup.add(g)});for(let m=0;m<4;m++){let y=m/4*Math.PI*2+.4,_=Nn(new bt(.95,3.2,6,2),.22,1.3),g=new le(_,xe(o[(m+1)%3],.95,.05,{map:je.rock}));g.rotation.x=Math.PI+(m%2===0?.12:-.1),g.rotation.z=m%2===0?-.1:.12,g.position.set(Math.cos(y)*1.45,-8.3-m%2*.45,Math.sin(y)*1.45),this.islandGroup.add(g);let M=new le(Nn(new Tt(.36+m%2*.16,0),.12),xe(o[m%3],.92));M.position.set(Math.cos(y+.5)*(3.2+m%2*1.3),-8.6-m%3*.6,Math.sin(y+.5)*(3.2+m%2*1.3)),this.islandGroup.add(M)}let d=xe(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let m=0;m<8;m++){let y=m/8*Math.PI*2+.35,_=new le(new Zt(.68,0),d);_.scale.set(.62,1.7,.62);let g=m%2===0?5.9:4.1,M=m%2===0?-3.1:-5.3;_.position.set(Math.cos(y)*g,M,Math.sin(y)*g),_.rotation.set(Math.sin(y)*.45,y,Math.cos(y)*.45),this.islandGroup.add(_),this.crystals.push(_)}[[-2.8,-1.6],[-1.8,-.6],[-.9,.5],[.5,-.8],[1.4,-1.5],[-1.9,1.8],[-2.5,2.6],[.8,1.5],[2.2,2.2]].forEach(([m,y],_)=>{let g=new le(new Xe(.45+_%2*.1,.52,.07,7),xe(9741240,.9));g.position.set(m,.02,y),g.receiveShadow=!0,this.islandGroup.add(g)}),[[-7.1,.6,.95],[-1.6,-6.2,1.02],[6.2,-.4,.88],[6.8,.9,.72],[.6,6.4,.84]].forEach(([m,y,_])=>{let g=this._makePineTree();g.position.set(m,0,y),g.scale.setScalar(_),this.islandGroup.add(g)});for(let m=0;m<10;m++){let y=new We,_=xe(14412542,.95);for(let R=0;R<3;R++){let E=new le(new Tt(1.1+R%2*.35,0),_);E.position.set((R-1)*1,R%2*.3,0),E.scale.set(1.2,.65,.95),y.add(E)}let g=m/10*Math.PI*2,M=14+m%3*4.5;y.position.set(Math.cos(g)*M,-3.5-m%3*1.5,Math.sin(g)*M),y.userData={angle:g,dist:M,speed:.02+m%3*.01},this.scene.add(y),this.clouds.push(y)}this.zoneHitMeshes=[],this._buildTentZone(),this._buildFarmZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone()}_makePineTree(){let e=new We,t=new le(new Xe(.13,.24,.95,7),xe(10115890,.9,.04,{map:je.bark}));t.position.y=.48,t.castShadow=!0,e.add(t);let i=[2381888,2976335,3702878,4891510];for(let n=0;n<4;n++){let s=Nn(new bt(1.02-n*.19,1.05-n*.08,8,2),.12),a=new le(s,xe(i[n],.86,.03,{map:je.foliage}));a.position.y=1.05+n*.52,a.rotation.y=n*.55,a.castShadow=!0,a.receiveShadow=!0,e.add(a)}return e}_registerHit(e,t,i={}){e.userData={zoneId:t,...i},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=new We;e.position.set(-4.6,0,-3.4),e.rotation.y=.38;let t=new le(new Ne(3.4,.18,3.4),xe(12752232,.88,.04,{map:je.wood}));t.position.y=.09,t.receiveShadow=!0,e.add(t);let i=new bt(1.75,2.2,4);i.rotateY(Math.PI/4);let n=new le(i,xe(16777215,.82,.04,{map:je.tent}));n.position.y=1.28,n.castShadow=!0,e.add(n);let s=new le(new Xe(.05,.05,2.8,6),xe(7877903));s.position.y=1.55,e.add(s);let a=new le(new Ne(.8,.4,.05),xe(16498468,.4,.2,{emissive:14251782,emissiveIntensity:.3}));a.position.set(.42,2.7,0),e.add(a);let o=Math.atan2(1.75*Math.SQRT1_2,2.2),l=new le(new Ne(.66,.96,.04),xe(2824978,.92));l.position.set(0,.66,.98),l.rotation.x=-o,e.add(l);let c=xe(16777215,.82,.04,{map:je.tent});for(let p of[-1,1]){let u=new le(new Xe(.055,.07,.96,6),c);u.position.set(p*.35,.66,.99),u.rotation.x=-o,u.rotation.z=p*.12,e.add(u)}let h=new le(new Ne(.6,.6,.6),xe(13935475,.84,.05,{map:je.wood}));h.position.set(1.25,.45,-.8),h.castShadow=!0,e.add(h),this.islandGroup.add(e)}_buildFarmZone(){let e=new We;e.position.set(2.4,0,-2.2),e.rotation.y=-.18;let t=new le(new Ne(4.8,.14,3.8),xe(10120002,.9,.04,{map:je.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let i=0;i<12;i++){let n=i%4,s=Math.floor(i/4),a=(n-1.5)*1.1,o=(s-1)*1.1,l=new We;l.position.set(a,.12,o);let c=new le(new Ne(.95,.12,.95),xe(7029800,.95,.02,{map:je.soil}));c.receiveShadow=!0,l.add(c);let h=new We;h.position.y=.08,l.add(h),this._registerHit(c,"farm",{plotIndex:i}),e.add(l),this.plotMeshes.push({slotGroup:l,soil:c,cropHolder:h,index:i})}this.islandGroup.add(e)}_buildCampfireZone(){let e=new We;e.position.set(-.9,0,.5);for(let l=0;l<7;l++){let c=l/7*Math.PI*2,h=new le(new Tt(.2,0),xe(9741240,.92,.05,{map:je.rock}));h.position.set(Math.cos(c)*.72,.13,Math.sin(c)*.72),h.castShadow=!0,e.add(h)}let t=xe(7028257,.92,.04,{map:je.bark});for(let l=0;l<3;l++){let c=new le(new Xe(.085,.1,1.1,6),t),h=l/3*Math.PI;c.position.set(Math.cos(h)*.05,.13+l*.02,Math.sin(h)*.05),c.rotation.z=Math.PI/2-.14,c.rotation.y=h,c.castShadow=!0,e.add(c)}let i=new le(new Xe(.38,.44,.09,8),xe(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));i.position.y=.07,e.add(i);let n=[{r:.34,h:.92,x:0,y:.52,z:0,col:16347926,em:15357964,op:.78,tilt:0},{r:.25,h:.84,x:-.09,y:.49,z:.06,col:16486972,em:16347926,op:.82,tilt:.14},{r:.23,h:.78,x:.1,y:.47,z:-.05,col:16498468,em:16096779,op:.86,tilt:-.15},{r:.2,h:.7,x:.02,y:.46,z:.08,col:16638023,em:16498468,op:.9,tilt:.1},{r:.13,h:.54,x:0,y:.42,z:0,col:16710083,em:16707722,op:.95,tilt:0}];this.flameParts=[],n.forEach(l=>{let c=new le(new bt(l.r,l.h,7),new In({color:l.col,map:je.flame,emissive:l.em,emissiveIntensity:1.55,roughness:.35,transparent:!0,opacity:l.op,blending:Uc,depthWrite:!1}));c.position.set(l.x,l.y,l.z),c.rotation.z=l.tilt,e.add(c),this.flameParts.push(c)}),this.flameSparks=[];for(let l=0;l<4;l++){let c=new le(new Zt(.045,0),xe(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));c.position.set((l-1.5)*.1,.6+l*.25,(l%2-.5)*.14),c.userData={baseX:c.position.x,baseZ:c.position.z,phase:l*1.6},e.add(c),this.flameSparks.push(c)}this.kitchenGroup=new We,this.kitchenGroup.position.set(1.4,0,-.2);let s=new le(new Ne(1.25,.72,.8),xe(13935475,.85,.05,{map:je.wood}));s.position.y=.36,s.castShadow=!0,this.kitchenGroup.add(s);let a=new le(new Xe(.3,.24,.34,10),xe(3359061,.45,.6));a.position.set(-.15,.88,0),this.kitchenGroup.add(a),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let o=new le(new Xe(1.4,1.4,1.2,10),new Cn({visible:!1}));o.position.y=.6,e.add(o),this._registerHit(o,"campfire"),this._registerHit(s,"campfire"),this.islandGroup.add(e)}_buildAnimalZone(){let e=new We;e.position.set(-3.2,0,3.6),e.rotation.y=.16;let t=new le(new Ne(4,.08,3.5),xe(12121030,.9,.03,{map:je.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t);let i=xe(12093013,.88,.04,{map:je.wood}),n=(a,o,l,c,h,p)=>{let u=new le(new Ne(a,o,l),i);u.position.set(c,h,p),u.castShadow=!0,e.add(u)};n(4,.11,.1,0,.48,-1.75),n(4,.11,.1,0,.48,1.75),n(.1,.11,3.5,-2,.48,0),n(.1,.11,1.2,2,.48,-1.15),n(.1,.11,1.2,2,.48,1.15);for(let a of[-2,-1,0,1,2])n(.14,.72,.14,a,.36,-1.75),n(.14,.72,.14,a,.36,1.75);let s=new le(new dr(.6,.16,6,12),xe(14464092,.92));s.rotation.x=Math.PI/2,s.position.set(-1.05,.18,-.85),e.add(s),this.eggsGroup=new We,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new We,e.add(this.animalsGroup),this._registerHit(t,"animals"),this.islandGroup.add(e)}_buildMerchantZone(){let e=new We;e.position.set(3.9,0,3.1),e.rotation.y=-.42;let t=xe(14066802,.86,.05,{map:je.wood}),i=xe(9263922,.88,.05,{map:je.wood}),n=new le(new Ne(2.7,.22,2.8),t);n.position.set(0,.1,.2),n.receiveShadow=!0,e.add(n);for(let[u,d]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let f=new le(new Xe(.1,.12,.55,7),i);f.position.set(u,.28,d),f.castShadow=!0,e.add(f)}let s=new le(new Ne(2.05,.78,.85),i);s.position.set(0,.52,-.35),s.castShadow=!0,e.add(s);let a=new le(new Ne(2.15,.1,.96),t);a.position.set(0,.92,-.35),a.castShadow=!0,e.add(a);let o=new le(new Ne(2.35,.14,1.3),xe(16777215,.74,.04,{map:je.awning}));o.position.set(0,1.88,-.25),o.rotation.x=.2,o.castShadow=!0,e.add(o);for(let u of[-.95,.95]){let d=new le(new Xe(.055,.06,1.78,6),i);d.position.set(u,1,-.7),d.castShadow=!0,e.add(d)}let l=new le(new Zt(.16,0),xe(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));l.position.set(-.75,1.56,.22),e.add(l);let c=new le(new Ne(.54,.44,.54),t);c.position.set(-.62,1.18,-.35),c.castShadow=!0,e.add(c),[15680580,16498468,2278750].forEach((u,d)=>{let f=new le(new Tt(.13,0),xe(u,.55));f.position.set(.25+d*.28,1.08,-.32+d%2*.14),e.add(f)});let p=new le(new Ne(.76,.36,.06),t);p.position.set(.95,1.45,-.15),p.rotation.y=.25,e.add(p),this._registerHit(s,"merchant"),this._registerHit(a,"merchant"),this._registerHit(o,"merchant"),this._registerHit(n,"merchant"),this.islandGroup.add(e)}_buildTentInteriorScene(){this.tentGroup=new We,this.tentGroup.visible=!1,this.scene.add(this.tentGroup);let e=new le(new Xe(4.8,4.8,.2,16),xe(8736014,.88));e.position.y=-.1,e.receiveShadow=!0,this.tentGroup.add(e);let t=new le(new Xe(3.8,4.8,4,16,1,!0),new In({color:15114597,roughness:.9,side:_t,flatShading:!0}));t.position.y=1.9,this.tentGroup.add(t);let i=new le(new Ne(1.2,.82,.85),xe(7877903,.78));i.position.set(1.8,.41,-1.3),i.castShadow=!0;let n=new le(new Ne(1.24,.12,.89),xe(16498468,.35,.6));n.position.set(1.8,.62,-1.3),this.tentGroup.add(i,n);let s=new We,a=new le(new Ne(1.35,.28,2),xe(3900088,.88));a.position.set(-1.9,.14,-1);let o=new le(new Ne(.95,.18,.45),xe(16775144,.9));o.position.set(-1.9,.32,-1.7),s.add(a,o),this.tentGroup.add(s);let l=new le(new lr(1.75,16),xe(13130312,.92));l.rotation.x=-Math.PI/2,l.position.y=.02,this.tentGroup.add(l);let c=new We;c.position.set(-2.1,0,1.1);let h=new le(new Xe(.05,.08,1.5,6),xe(6043160));h.position.y=.75;let p=new le(new Zt(.22),xe(3003583,.2,.3,{emissive:3003583,emissiveIntensity:1.2}));p.position.y=1.55,c.add(h,p),this.tentGroup.add(c);let u=new We;u.position.set(2,0,1);let d=new le(new Xe(.55,.55,.1,8),xe(10576391));d.position.y=.52;let f=new le(new Xe(.1,.14,.5,6),xe(7877903));f.position.y=.25,u.add(d,f),this.tentGroup.add(u);let v=new We;v.position.set(-.2,0,-2.3);let m=new le(new Xe(.26,.2,.35,8),xe(11817737));m.position.y=.18;let y=new le(new Tt(.36,0),xe(5741672));y.position.y=.55,v.add(m,y),this.tentGroup.add(v);let _=new We;_.position.set(.9,0,-2.3);let g=new le(new Ne(.45,.5,.45),xe(4937832));g.position.y=.25;let M=new le(new Zt(.24),xe(16498468,.2,.7,{emissive:14251782,emissiveIntensity:.6}));M.position.y=.72,_.add(g,M),this.tentGroup.add(_),this.tentFurnMeshes={furn_bed:s,furn_rug:l,furn_lantern:c,furn_table:u,furn_plant:v,furn_trophy:_},this.tentHitMeshes=[Object.assign(i,{userData:{tentObj:"chest"}})]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},rh.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",i=>{i.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.tentGroup.visible=t,this.clouds.forEach(i=>i.visible=!t),this.labelsContainer.style.display=t?"none":"block",this._updateCameraPose()}syncFromState(){let e=this.store.camp,t=Date.now();this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),Object.entries(this.tentFurnMeshes).forEach(([o,l])=>{l&&(l.visible=e.placedFurniture.includes(o))});let i=this.store.getUnlockedPlotCount();for(this.plotMeshes.forEach(o=>{let l=o.index<i,c=e.plots[o.index];for(o.soil.material.color.setHex(l?c.watered?4927260:7029800:4937059);o.cropHolder.children.length;)o.cropHolder.remove(o.cropHolder.children[0]);if(!l){let y=new le(new Ne(.1,.34,.1),xe(6583435));y.position.y=.17,o.cropHolder.add(y);return}if(!c||!c.cropId)return;let h=Et[c.cropId],p=this.store.getPlotProgress(c,t),u=new We,d=xe(h.leafColor,.8,.03,{map:je.foliage}),f=xe(h.leafColor,.85,.02,{map:je.foliage}),v=xe(h.color,.52,.06),m=new le(new Xe(.035,.05,.32,5),f);m.position.y=.16,u.add(m);for(let y=0;y<4;y++){let _=y/4*Math.PI*2,g=new le(new bt(.14,.36,5),d);g.position.set(Math.cos(_)*.15,.15,Math.sin(_)*.15),g.rotation.z=Math.cos(_)*.55,g.rotation.x=Math.sin(_)*.55,u.add(g)}for(let y=0;y<3;y++){let _=y/3*Math.PI*2+.5,g=new le(new bt(.1,.26,5),d);g.position.set(Math.cos(_)*.09,.27,Math.sin(_)*.09),g.rotation.z=Math.cos(_)*.35,g.rotation.x=Math.sin(_)*.35,u.add(g)}if(p.pct>.45){let y=new le(new Tt(.17,0),v);y.position.y=.32,u.add(y);let _=new le(new bt(.08,.08,5),f);_.position.y=.47,u.add(_)}if(p.state==="ready"){let y=new le(new Zt(.11),xe(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));y.position.y=.78,u.add(y)}u.scale.setScalar(.35+p.pct*.65),o.cropHolder.add(u)});this.eggsGroup.children.length;)this.eggsGroup.remove(this.eggsGroup.children[0]);for(e.incubators.forEach((o,l)=>{let c=ht[o.animalId],h=this.store.getEggProgress(o,t),p=new le(new Tt(.18,0),xe(h.ready?16498468:c.bodyColor,.5));p.scale.set(.85,1.2,.85);let u=l/Math.max(1,e.incubators.length)*Math.PI*2;p.position.set(Math.cos(u)*.24,.18,Math.sin(u)*.24),p.userData.wobble=h.ready?6:1.5,this.eggsGroup.add(p)});this.animalsGroup.children.length;)this.animalsGroup.remove(this.animalsGroup.children[0]);this.animalActors=[],e.animals.forEach((o,l)=>{let c=this.store.getAnimalProgress(o,t),h=Od(o.animalId,c.ready),p=l/Math.max(1,e.animals.length)*Math.PI*2;if(h.position.set(Math.cos(p)*.9+.25,.08,Math.sin(p)*.8+.25),c.ready){let u=new le(new Zt(.13),xe(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));u.position.y=1.05,h.add(u)}this.animalsGroup.add(h),this.animalActors.push({mesh:h,target:new b(.25,.08,.25),wait:Math.random()*2})});let n=e.plots.slice(0,i).filter(o=>o.cropId&&this.store.getPlotProgress(o,t).state==="ready").length,s=e.incubators.filter(o=>this.store.getEggProgress(o,t).ready).length,a=e.animals.filter(o=>this.store.getAnimalProgress(o,t).ready).length;if(this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=n>0?`\u{1F331} \u8FB2\u5730 (\u2728${n}\u53EF\u6536)`:"\u{1F331} \u6236\u5916\u8FB2\u5730"),this.zoneLabels.animals){let o=s+a;this.zoneLabels.animals.textContent=o>0?`\u{1F95A} \u7267\u5834 (\u2728${o}\u5C31\u7DD2)`:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834"}}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0;this.canvas.addEventListener("pointerdown",i=>{e=i.clientX,t=i.clientY}),this.canvas.addEventListener("pointerup",i=>{if(Math.hypot(i.clientX-e,i.clientY-t)>8)return;let n=this.canvas.getBoundingClientRect();if(this.pointer.x=(i.clientX-n.left)/n.width*2-1,this.pointer.y=-((i.clientY-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let a=this.raycaster.intersectObjects(this.tentHitMeshes,!0);a.length>0&&a[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(a[0].object.userData.tentObj);return}let s=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);s.length>0&&s[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(s[0].object.userData.zoneId)})}_updateAnimations(e){this.flameParts.forEach((t,i)=>{let n=.86+Math.sin(this.elapsed*(8.5+i*2.4)+i*1.3)*.18,s=.94+Math.cos(this.elapsed*(6+i*1.9)+i)*.08;t.scale.set(s,n,s),t.rotation.x=Math.sin(this.elapsed*(4.5+i)+i)*.09}),this.flameSparks&&this.flameSparks.forEach(t=>{let i=(this.elapsed*.9+t.userData.phase)%1.4;t.position.y=.45+i*.95,t.position.x=t.userData.baseX+Math.sin(this.elapsed*5+t.userData.phase)*.08,t.position.z=t.userData.baseZ+Math.cos(this.elapsed*4.5+t.userData.phase)*.08;let n=Math.max(.05,1-i/1.4);t.scale.setScalar(n)}),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((t,i)=>{t.rotation.y+=e*(.4+i%2*.2)}),this.clouds.forEach(t=>{t.userData.angle+=t.userData.speed*e,t.position.x=Math.cos(t.userData.angle)*t.userData.dist,t.position.z=Math.sin(t.userData.angle)*t.userData.dist}),this.eggsGroup.children.forEach((t,i)=>{t.rotation.z=Math.sin(this.elapsed*(t.userData.wobble||1.5)+i)*.16}),this.animalActors.forEach(t=>{t.wait-=e,t.wait<=0&&(t.target.set((Math.random()-.5)*2.6+.25,.08,(Math.random()-.5)*2.2+.25),t.wait=2.5+Math.random()*3.5);let i=t.target.x-t.mesh.position.x,n=t.target.z-t.mesh.position.z,s=Math.hypot(i,n);s>.12&&(t.mesh.position.x+=i/s*e*.8,t.mesh.position.z+=n/s*e*.8,t.mesh.rotation.y=Math.atan2(i,n),t.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7))*.06)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;rh.forEach(i=>{let n=this.zoneLabels[i.id];if(!n)return;let s=new b(i.pos.x,i.labelY??2.2,i.pos.z).project(this.camera);if(s.z>1)n.style.opacity="0",n.style.pointerEvents="none";else{let a=(s.x*.5+.5)*e,o=(-s.y*.5+.5)*t;n.style.opacity="1",n.style.pointerEvents="auto",n.style.transform=`translate(-50%, -50%) translate(${a}px, ${o}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());this.elapsed+=e,this._updateAnimations(e),this.controls&&this.controls.update(),this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}};var qe=r=>document.getElementById(r),ge=new Tr,On=null,Jt=null,Fn="sell",Bn="campfire",gr=null;function $s(r){let e=qe("toast");e&&(e.textContent=r,e.classList.add("show"),clearTimeout($s._t),$s._t=setTimeout(()=>e.classList.remove("show"),2600))}ge.onToast($s);function sh(){qe("hudCoins").textContent=ge.coins.toLocaleString(),qe("hudName").textContent=ge.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let r=Object.values(ge.camp.bag).reduce((e,t)=>e+(Number(t)||0),0);qe("hudBagCount").textContent=String(r)}function ah(){Jt=null,qe("modalBackdrop").classList.remove("active"),qe("modalBody").innerHTML="",Zs()}function vr(r,e,t){Jt={type:r,title:e,renderFn:t},qe("modalTitle").textContent=e,qe("modalBackdrop").classList.add("active"),t()}function _r(){Jt&&typeof Jt.renderFn=="function"&&Jt.renderFn()}var fr="sweet_potato";function Fd(){vr("farm","\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let r=ge.getUnlockedPlotCount(),e=Date.now(),t=qe("modalBody"),i=Object.values(Et).map(s=>{let a=ge.camp.bag[`seed_${s.id}`]||0,o=s.seedPrice===0?"\u514D\u8CBB\u7121\u9650":a>0?`\u5EAB\u5B58 ${a}`:`\u{1F4B0}${s.seedPrice}`;return`
          <button type="button" class="seed-pill ${fr===s.id?"active":""}" data-crop="${s.id}">
            <span>${s.icon} ${s.name}</span>
            <small>${Vt(s.growSec)} \xB7 ${o}</small>
          </button>
        `}).join(""),n=ge.camp.plots.map((s,a)=>{if(a>=r)return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!s.cropId)return`
            <button type="button" class="plot-card empty" data-plant="${a}">
              <div class="plot-icon">\u{1F7EB}</div>
              <div class="plot-title">\u7A7A\u5730 #${a+1}</div>
              <small>\u9EDE\u6B64\u7A2E\u690D</small>
            </button>
          `;let o=Et[s.cropId],l=ge.getPlotProgress(s,e);return l.state==="ready"?`
            <button type="button" class="plot-card ready" data-harvest="${a}">
              <div class="plot-icon">${o.icon}</div>
              <div class="plot-title">${o.name}</div>
              <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
            </button>
          `:`
          <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${a}">
            <div class="plot-icon">${o.icon}</div>
            <div class="plot-title">${o.name}</div>
            <div class="mini-bar"><span data-plot-bar="${a}" style="width:${Math.round(l.pct*100)}%"></span></div>
            <small data-plot-rem="${a}">${Vt(l.remSec)}</small>
            ${s.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${a}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
          </div>
        `}).join("");t.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${i}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${Et[fr].name}\u300D</button>
      </div>
      <div class="plots-grid">${n}</div>
    `,t.querySelectorAll("[data-crop]").forEach(s=>{s.onclick=()=>{fr=s.dataset.crop,_r()}}),t.querySelectorAll("[data-plant]").forEach(s=>{s.onclick=()=>ge.plantPlot(Number(s.dataset.plant),fr)}),t.querySelectorAll("[data-water]").forEach(s=>{s.onclick=()=>ge.waterPlot(Number(s.dataset.water))}),t.querySelectorAll("[data-harvest]").forEach(s=>{s.onclick=()=>ge.harvestPlot(Number(s.dataset.harvest))}),qe("btnHarvestAll").onclick=()=>ge.harvestAllReady(),qe("btnPlantAll").onclick=()=>{let s=0;for(let a=0;a<r;a++)if(!ge.camp.plots[a].cropId)if(ge.plantPlot(a,fr))s++;else break;s===0&&$s("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}function Zs(){gr&&gr.raf&&cancelAnimationFrame(gr.raf),gr=null}function Bd(r){Zs();let e=tn.find(a=>a.id===r);if(!e||!ge.canCook(e)){ge.cookRecipe(r,!1);return}let t=qe("cookMiniGame");if(!t){ge.cookRecipe(r,!1);return}t.innerHTML=`
    <div class="fire-game-box">
      <div class="fire-game-title">\u{1F525} \u6293\u6E96\u706B\u5019\u70F9\u8ABF\u300C${e.name}\u300D\uFF08\u7DA0\u8272\u5340 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01\uFF09</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <button type="button" class="btn-gold full" id="btnHitFire">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
    </div>
  `;let i=performance.now(),n={pos:0,raf:0};gr=n;let s=a=>{n.pos=(Math.sin((a-i)/1e3*1.45*Math.PI)+1)/2;let o=qe("fireCursor");o&&(o.style.left=`${n.pos*100}%`),n.raf=requestAnimationFrame(s)};n.raf=requestAnimationFrame(s),qe("btnHitFire").onclick=()=>{let a=n.pos>=.38&&n.pos<=.62;Zs(),ge.cookRecipe(r,a)}}function zd(){ge.hasUpgrade("kitchen")||(Bn="campfire"),vr("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let r=qe("modalBody"),e=ge.hasUpgrade("kitchen"),t=tn.filter(n=>n.station===Bn);r.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Bn==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${Bn==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${Bn==="kitchen"&&!e?'<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} 100 \u5E63\uFF09</button></div>':""}
      <div id="cookMiniGame"></div>
      <div class="recipe-list">
        ${t.map(n=>{let s=Object.entries(n.ingredients).map(([o,l])=>`<span class="${(ge.camp.bag[o]||0)>=l?"ok":"lack"}">${tt[o].icon}${tt[o].name} ${ge.camp.bag[o]||0}/${l}</span>`).join(" \uFF0B "),a=ge.canCook(n);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${n.icon} ${n.name} <span class="price-tag">\u8CE3 \u{1F4B0}${n.sellPrice}</span></div>
                  <div class="recipe-desc">${n.desc}</div>
                  <div class="recipe-ing">${s}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${n.id}" ${a?"":"disabled"}>\u4E00\u9375\u505A</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${n.id}" ${a?"":"disabled"}>\u{1F525}\u6293\u706B\u5019</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `,r.querySelectorAll("[data-st]").forEach(n=>{n.onclick=()=>{Bn=n.dataset.st,Zs(),_r()}});let i=qe("btnQuickUnlockKitchen");i&&(i.onclick=()=>ge.buyUpgrade("kitchen")),r.querySelectorAll("[data-cook]").forEach(n=>{n.onclick=()=>ge.cookRecipe(n.dataset.cook,!1)}),r.querySelectorAll("[data-fire]").forEach(n=>{n.onclick=()=>Bd(n.dataset.fire)})})}function Hd(){vr("animals","\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let r=qe("modalBody"),e=Date.now(),t=Object.values(ht).map(i=>({a:i,count:ge.camp.bag[`egg_${i.id}`]||0})).filter(i=>i.count>0);r.innerHTML=`
      <div class="panel-tip">\u7267\u5834\u7A7A\u9593\uFF1A<b>${ge.getCurrentAnimalSlotsUsed()} / ${ge.getPenCapacity()}</b>\u3002\u9935\u98DF\u8FB2\u4F5C\u7269\u53EF\u8B93\u52D5\u7269<b>\u6210\u9577\u52A0\u901F 50%</b>\uFF01</div>
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      <div class="chip-row wrap">
        ${t.length>0?t.map(({a:i,count:n})=>`<button type="button" class="btn-secondary" data-incubate="${i.id}">${i.icon} \u5B75\u5316 ${i.eggName}\uFF08\u6301\u6709 ${n}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u23F3 \u5B75\u5316\u4E2D\uFF08${ge.camp.incubators.length}\uFF09</div>
      <div class="card-list">
        ${ge.camp.incubators.length===0?'<div class="muted">\u5B75\u86CB\u5DE2\u76EE\u524D\u7A7A\u7A7A\u7684\u3002</div>':ge.camp.incubators.map(i=>{let n=ht[i.animalId],s=ge.getEggProgress(i,e);return`
                    <div class="item-row">
                      <div>
                        <b>${n.icon} ${n.eggName}</b>
                        <div class="mini-bar"><span data-egg-bar="${i.uid}" style="width:${Math.round(s.pct*100)}%"></span></div>
                        <small data-egg-rem="${i.uid}">${s.ready?"\u2728 \u5DF2\u6E96\u5099\u7834\u6BBC\uFF01":`\u5269\u9918 ${Vt(s.remSec)}`}</small>
                      </div>
                      <button type="button" class="btn-gold btn-sm" data-hatch="${i.uid}" ${s.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                    </div>
                  `}).join("")}
      </div>
      <div class="section-head">\u{1F43E} \u7267\u5834\u98FC\u990A\u4E2D\uFF08${ge.camp.animals.length}\uFF09</div>
      <div class="card-list">
        ${ge.camp.animals.length===0?'<div class="muted">\u570D\u6B04\u88E1\u9084\u6C92\u6709\u52D5\u7269\u5594\uFF0C\u5FEB\u53BB\u5B75\u4E00\u9846\u86CB\u5427\uFF01</div>':ge.camp.animals.map(i=>{let n=ht[i.animalId],s=ge.getAnimalProgress(i,e);return`
                    <div class="item-row">
                      <div>
                        <b>${n.animalIcon} ${n.name}</b> ${i.fedCount>0?'<span class="tag-boost">\u{1F955}\u52A0\u901F\u4E2D</span>':""}
                        <div class="mini-bar"><span data-ani-bar="${i.uid}" style="width:${Math.round(s.pct*100)}%"></span></div>
                        <small data-ani-rem="${i.uid}">${s.ready?`\u2728 \u5DF2\u9577\u5927\uFF01\u53EF\u52A0\u5DE5\u70BA ${n.meatIcon}${n.meatName}\uFF08\u76F4\u8CE3 ${n.meatSellPrice} \u5E63\uFF09`:`\u6210\u9577\u5269\u9918 ${Vt(s.remSec)}`}</small>
                      </div>
                      <div class="row-actions">
                        ${!s.ready&&i.fedCount===0?`<button type="button" class="btn-secondary btn-sm" data-feed="${i.uid}">\u{1F955}\u9935\u4F5C\u7269</button>`:""}
                        <button type="button" class="btn-primary btn-sm" data-meat="${i.uid}" ${s.ready?"":"disabled"}>\u{1F4E6}\u52A0\u5DE5\u8089\u54C1</button>
                      </div>
                    </div>
                  `}).join("")}
      </div>
    `,r.querySelectorAll("[data-incubate]").forEach(i=>{i.onclick=()=>ge.startIncubate(i.dataset.incubate)}),r.querySelectorAll("[data-hatch]").forEach(i=>{i.onclick=()=>ge.hatchEgg(i.dataset.hatch)}),r.querySelectorAll("[data-feed]").forEach(i=>{i.onclick=()=>ge.feedAnimal(i.dataset.feed)}),r.querySelectorAll("[data-meat]").forEach(i=>{i.onclick=()=>ge.processAnimalToMeat(i.dataset.meat)})})}function kd(){vr("merchant","\u2693 \u78BC\u982D\u5546\u5E97\u30FB\u6536\u8CFC\u8207\u5546\u5E97",()=>{let r=qe("modalBody"),e="";if(Fn==="sell"){let i=Object.entries(ge.camp.bag).filter(([s,a])=>a>0&&tt[s]&&tt[s].sellPrice>0).map(([s,a])=>({item:tt[s],qty:a})),n=i.reduce((s,a)=>s+a.item.sellPrice*a.qty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${n>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\u4F5C\u7269\uFF0F\u8089\u54C1\uFF0F\u6599\u7406\uFF08\u5171 +${n} \u5E63\uFF09</button>
        </div>
        <div class="card-list">
          ${i.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':i.map(({item:s,qty:a})=>`
                  <div class="item-row">
                    <div><b>${s.icon} ${s.name}</b> <small>x${a} \xB7 \u55AE\u50F9 \u{1F4B0}${s.sellPrice}</small></div>
                    <div class="row-actions">
                      <button type="button" class="btn-secondary btn-sm" data-sell1="${s.id}">\u8CE3 1</button>
                      <button type="button" class="btn-gold btn-sm" data-sellall="${s.id}">\u5168\u8CE3 (+${s.sellPrice*a})</button>
                    </div>
                  </div>
                `).join("")}
        </div>
      `}else Fn==="eggs"?e=`
        <div class="section-head">\u{1F95A} \u8CFC\u8CB7\u52D5\u7269\u86CB</div>
        <div class="card-list">
          ${Object.values(ht).map(i=>`
            <div class="item-row">
              <div><b>${i.icon} ${i.eggName}</b> <span class="price-tag">\u{1F4B0}${i.eggPrice}</span><small>\u5B75 ${Vt(i.hatchSec)} \uFF0B \u990A ${Vt(i.growSec)} \u2192 ${i.meatName}(${i.meatSellPrice}\u5E63)</small></div>
              <button type="button" class="btn-primary btn-sm" data-buy="egg_${i.id}">\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
        <div class="section-head">\u{1F331} \u8CFC\u8CB7\u4F5C\u7269\u7A2E\u5B50</div>
        <div class="card-list">
          ${Object.values(Et).map(i=>`
            <div class="item-row">
              <div><b>${i.icon} ${i.seedName}</b> <span class="price-tag">${i.seedPrice===0?"\u514D\u8CBB":`\u{1F4B0}${i.seedPrice}`}</span><small>\u6210\u9577 ${Vt(i.growSec)} \xB7 \u751F\u83DC ${i.sellPrice} \u5E63</small></div>
              <button type="button" class="btn-secondary btn-sm" data-buy="seed_${i.id}">\u9818\u53D6/\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
      `:e=`
        <div class="card-list">
          ${Er.map(i=>{let n=ge.hasUpgrade(i.id),s=i.requires&&!ge.hasUpgrade(i.requires);return`
              <div class="item-row">
                <div><b>${i.icon} ${i.name}</b><small>${i.desc}</small></div>
                <button type="button" class="${n?"btn-secondary":"btn-gold"} btn-sm" data-up="${i.id}" ${n||s?"disabled":""}>
                  ${n?"\u2705 \u5DF2\u5B8C\u6210":s?"\u{1F512} \u9700\u524D\u7F6E":`\u{1F4B0} ${i.price}`}
                </button>
              </div>
            `}).join("")}
        </div>
      `;r.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Fn==="sell"?"active":""}" data-mtab="sell">\u{1F4B0} \u8CE3\u51FA\u8B8A\u73FE</button>
        <button type="button" class="subtab ${Fn==="eggs"?"active":""}" data-mtab="eggs">\u{1F95A} \u86CB\u8207\u7A2E\u5B50</button>
        <button type="button" class="subtab ${Fn==="upgrades"?"active":""}" data-mtab="upgrades">\u{1F528} \u71DF\u5730\u5347\u7D1A</button>
      </div>
      ${e}
    `,r.querySelectorAll("[data-mtab]").forEach(i=>{i.onclick=()=>{Fn=i.dataset.mtab,_r()}});let t=qe("btnSellAll");t&&(t.onclick=()=>ge.sellAllProduce()),r.querySelectorAll("[data-sell1]").forEach(i=>{i.onclick=()=>ge.sellItem(i.dataset.sell1,1)}),r.querySelectorAll("[data-sellall]").forEach(i=>{i.onclick=()=>ge.sellItem(i.dataset.sellall,ge.camp.bag[i.dataset.sellall]||0)}),r.querySelectorAll("[data-buy]").forEach(i=>{i.onclick=()=>ge.buyItem(i.dataset.buy,1)}),r.querySelectorAll("[data-up]").forEach(i=>{i.onclick=()=>ge.buyUpgrade(i.dataset.up)})})}function Gd(){vr("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let r=qe("modalBody"),e=Object.entries(ge.camp.bag).filter(([i,n])=>n>0&&tt[i]),t=ge.camp.stats;r.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([i,n])=>`<div class="item-row"><span>${tt[i].icon} <b>${tt[i].name}</b> x${n}</span><span class="muted">${tt[i].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${tt[i].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function Vd(r){r==="farm"?Fd():r==="campfire"?zd():r==="animals"?Hd():r==="merchant"&&kd()}window.addEventListener("DOMContentLoaded",()=>{On=new Ys(qe("campCanvas"),qe("worldLabels"),ge,{onZoneInteract:Vd}),sh(),qe("btnBackLobby").onclick=()=>ge.exitToLobby(),qe("btnOpenBag").onclick=()=>Gd(),qe("modalClose").onclick=ah,qe("modalBackdrop").addEventListener("click",e=>{e.target===qe("modalBackdrop")&&ah()}),ge.onChange(()=>{sh(),On&&(On.applySkyMode(ge.skyMode),On.syncFromState()),_r()});let r="";setInterval(()=>{let e=Date.now(),t=ge.getUnlockedPlotCount(),i=ge.camp.plots.slice(0,t).map(o=>o.cropId&&ge.getPlotProgress(o,e).state==="ready"?o.index:-1).filter(o=>o>=0),n=ge.camp.incubators.filter(o=>ge.getEggProgress(o,e).ready).map(o=>o.uid),s=ge.camp.animals.filter(o=>ge.getAnimalProgress(o,e).ready).map(o=>o.uid),a=`${i.join(",")}|${n.join(",")}|${s.join(",")}`;if(a!==r&&(r=a,On&&On.syncFromState(),Jt&&["farm","animals"].includes(Jt.type))){_r();return}if(Jt&&Jt.type==="farm")for(let o=0;o<t;o++){let l=ge.camp.plots[o];if(!l||!l.cropId)continue;let c=ge.getPlotProgress(l,e),h=document.querySelector(`[data-plot-bar="${o}"]`),p=document.querySelector(`[data-plot-rem="${o}"]`);h&&(h.style.width=`${Math.round(c.pct*100)}%`),p&&(p.textContent=Vt(c.remSec))}else Jt&&Jt.type==="animals"&&(ge.camp.incubators.forEach(o=>{let l=ge.getEggProgress(o,e),c=document.querySelector(`[data-egg-bar="${o.uid}"]`),h=document.querySelector(`[data-egg-rem="${o.uid}"]`);c&&(c.style.width=`${Math.round(l.pct*100)}%`),h&&!l.ready&&(h.textContent=`\u5269\u9918 ${Vt(l.remSec)}`)}),ge.camp.animals.forEach(o=>{let l=ge.getAnimalProgress(o,e),c=document.querySelector(`[data-ani-bar="${o.uid}"]`),h=document.querySelector(`[data-ani-rem="${o.uid}"]`);c&&(c.style.width=`${Math.round(l.pct*100)}%`),h&&!l.ready&&(h.textContent=`\u6210\u9577\u5269\u9918 ${Vt(l.remSec)}`)}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
