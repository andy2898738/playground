(()=>{var zr=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],_t={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},pt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},gi=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],tt={};Object.values(_t).forEach(r=>{tt[`seed_${r.id}`]={id:`seed_${r.id}`,name:r.seedName,icon:`${r.icon}\u{1F331}`,category:"seed",cropId:r.id,buyPrice:r.seedPrice,sellPrice:0},tt[`crop_${r.id}`]={id:`crop_${r.id}`,name:r.name,icon:r.icon,category:"crop",cropId:r.id,sellPrice:r.sellPrice,feedBoost:r.feedBoost}});Object.values(pt).forEach(r=>{tt[`egg_${r.id}`]={id:`egg_${r.id}`,name:r.eggName,icon:r.icon,category:"egg",animalId:r.id,buyPrice:r.eggPrice,sellPrice:Math.floor(r.eggPrice*.5)},tt[r.meatId]={id:r.meatId,name:r.meatName,icon:r.meatIcon,category:"meat",animalId:r.id,sellPrice:r.meatSellPrice},r.byproduct&&(tt[r.byproduct.id]={id:r.byproduct.id,name:r.byproduct.name,icon:r.byproduct.icon,category:"byproduct",animalId:r.id,sellPrice:r.byproduct.sellPrice})});gi.forEach(r=>{tt[r.id]={id:r.id,name:r.name,icon:r.icon,category:"dish",sellPrice:r.sellPrice}});var Gr=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:100,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:120,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:250,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u5168\u4F5C\u7269\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:420,requires:"farm_12",desc:"\u70BA 12 \u683C\u8FB2\u5730\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u6240\u6709\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:180,desc:"\u64F4\u5927\u7267\u5834\u7A7A\u9593\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:80,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"}];function Nt(r){let e=Math.max(0,Math.ceil(r));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return t>0?`${t}\u6642${n>0?n+"\u5206":""}`:n>0?`${n}\u5206${i>0&&n<5?i+"\u79D2":""}`:`${i}\u79D2`}var Gh="tower_camp_v3_";function wl(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:12},(r,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0}}}function Sl(r){let e=wl();if(!r||typeof r!="object")return e;let t=Array.from({length:12},(s,a)=>{let o=Array.isArray(r.plots)&&r.plots[a]?r.plots[a]:null;return{index:a,cropId:o&&_t[o.cropId]?o.cropId:null,plantedAt:o&&Number(o.plantedAt)||0,watered:!!(o&&o.watered)}}),n=new Set([...e.ownedFurniture,...Array.isArray(r.ownedFurniture)?r.ownedFurniture:[]]),i=Array.isArray(r.placedFurniture)?[...new Set(r.placedFurniture)].filter(s=>zr.some(a=>a.id===s)):[...e.placedFurniture];return{version:3,ownedFurniture:[...n],placedFurniture:i,upgrades:Array.isArray(r.upgrades)?[...new Set(r.upgrades)]:[],plots:t,incubators:Array.isArray(r.incubators)?r.incubators.filter(s=>s&&pt[s.animalId]):[],animals:Array.isArray(r.animals)?r.animals.filter(s=>s&&pt[s.animalId]):[],bag:r.bag&&typeof r.bag=="object"?{...r.bag}:{...e.bag},chest:r.chest&&typeof r.chest=="object"?{...r.chest}:{},stats:{...e.stats,...r.stats||{}}}}var kr=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=wl(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${Gh}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=Sl(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object")&&t.type==="TOWER_SESSION_SNAPSHOT"){this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this.guestId=t.guestId||"guest",(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let n=t.playerData||{};Number.isFinite(Number(n.coins))&&(this.coins=Math.max(0,Math.round(Number(n.coins)))),n.nickname&&(this.nickname=String(n.nickname)),Array.isArray(n.logs)&&(this.logs=n.logs.slice(0,30)),n.camp?this.camp=Sl(n.camp):this._loadLocalFallback(),this._saveLocal(),this.emit()}}),this.isEmbedded)try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}persist(e=""){this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>{try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,persistCloud:!0,reason:e},"*")}catch{}},120))}exitToLobby(){this.persist("\u96E2\u958B\u6C42\u751F\u71DF\u5730"),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"1F"},"*"):window.location.href="../index.html"}addLog(e,t){let n={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[n,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let n=Math.round(this.coins+e);return n<0?!1:(this.coins=n,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}getUnlockedPlotCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getPenCapacity(){return this.hasUpgrade("pen_6")?6:3}getChestCapacity(){return this.hasUpgrade("chest_40")?40:20}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}addItem(e,t,n=1){let i=e==="chest"?this.camp.chest:this.camp.bag;i[t]=(i[t]||0)+n,i[t]<=0&&delete i[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let i=(OUTFIT_SLOTS[e]||[]).find(a=>a.id===t);if(!i)return!1;let s=this.camp.ownedOutfits.includes(t);if(!s){if(this.coins<i.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.price} \u5E63`),!1;this.mutateCoins(-i.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${i.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(s?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${i.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${i.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=zr.find(s=>s.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let i=this.camp.placedFurniture.indexOf(e);return i>=0?(this.camp.placedFurniture.splice(i,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let n=_t[e.cropId],i=1;this.hasGreenhouse()&&(i*=.65),e.watered&&(i*=.8);let s=n.growSec*i,a=Math.max(0,(t-e.plantedAt)/1e3),o=Math.min(1,a/s);return{state:o>=1?"ready":"growing",pct:o,remSec:Math.max(0,s-a)}}plantPlot(e,t){if(e>=this.getUnlockedPlotCount())return!1;let n=this.camp.plots[e],i=_t[t];if(!n||!i||n.cropId)return!1;let s=`seed_${t}`;if((this.camp.bag[s]||0)>0)this.addItem("bag",s,-1);else if(i.seedPrice!==0)if(this.coins>=i.seedPrice)this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${i.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${i.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return n.cropId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u7A2E\u690D ${i.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${i.icon} ${i.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=_t[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let n=0;n<this.getUnlockedPlotCount();n++){let i=this.camp.plots[n];i.cropId&&this.getPlotProgress(i,t).state==="ready"&&(this.addItem("bag",`crop_${_t[i.cropId].id}`,1),i.cropId=null,i.plantedAt=0,i.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,n])=>(this.camp.bag[t]||0)>=n)}cookRecipe(e,t=!1){let n=gi.find(i=>i.id===e);if(!n)return!1;if(n.station==="kitchen"&&!this.hasUpgrade("kitchen"))return this.toast("\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08100 \u5E63\uFF09\uFF01"),!1;if(!this.canCook(n))return this.toast("\u{1F9FA} \u80CC\u5305\u98DF\u6750\u4E0D\u8DB3\uFF08\u82E5\u653E\u5728\u5132\u7269\u7BB1\u8ACB\u5148\u53D6\u51FA\uFF09"),!1;if(Object.entries(n.ingredients).forEach(([i,s])=>this.addItem("bag",i,-s)),this.addItem("bag",n.id,1),this.camp.stats.cookedDishes+=1,t){let i=Math.max(5,Math.round(n.sellPrice*.25));this.mutateCoins(i,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${n.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${n.icon} ${n.name}\uFF0C\u984D\u5916\u7372\u5F97 +${i} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${n.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${n.icon} ${n.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}startIncubate(e){let t=pt[e];if(!t)return!1;if(this.getCurrentAnimalSlotsUsed()>=this.getPenCapacity())return this.toast(`\u{1F3E1} \u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getPenCapacity()} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let n=`egg_${e}`;return(this.camp.bag[n]||0)<=0?!1:(this.addItem("bag",n,-1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${t.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${t.eggName} \u653E\u9032\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let n=pt[e.animalId],i=Math.max(0,(t-e.startAt)/1e3),s=Math.min(1,i/n.hatchSec);return{ready:s>=1,pct:s,remSec:Math.max(0,n.hatchSec-i)}}hatchEgg(e){let t=this.camp.incubators.findIndex(s=>s.uid===e);if(t<0)return!1;let n=this.camp.incubators[t];if(!this.getEggProgress(n).ready)return!1;let i=pt[n.animalId];return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:n.animalId,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${i.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${i.animalIcon} ${i.name} \u9032\u5165\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let n=pt[e.animalId],i=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,s=i>0?n.growSec*Math.max(.1,1-i):n.growSec,a=Math.max(0,(t-e.bornAt)/1e3),o=Math.min(1,a/s);return{ready:o>=1,pct:o,remSec:Math.max(0,s-a),boost:i}}feedAnimal(e,t=null){let n=this.camp.animals.find(u=>u.uid===e);if(!n||n.fedCount>0||this.getAnimalProgress(n).ready)return!1;let i=null;if(t){let u=t.startsWith("crop_")?t:`crop_${t}`;(this.camp.bag[u]||0)>0&&tt[u]?.category==="crop"&&(i=u)}else i=Object.keys(this.camp.bag).find(u=>u.startsWith("crop_")&&this.camp.bag[u]>0&&tt[u]?.category==="crop");if(!i)return this.toast("\u{1F331} \u80CC\u5305\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let s=pt[n.animalId],a=_t[tt[i].cropId],o=a?.feedBoost??.5,l=!!(a&&s?.favCrop===a.id),c=l?Math.min(.9,o*1.5):o,h=Math.round(c*100);return this.addItem("bag",i,-1),n.fedCount=1,n.fedCropId=a?.id||null,n.fedBoost=c,n.fedFav=l,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${a?a.name:tt[i].name}`),this.toast(l?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${a.icon}${a.name} \u6210\u9577\u52A0\u901F ${h}%\uFF01`:`${a?a.icon:"\u{1F955}"} \u9935\u98DF ${tt[i].name}\uFF08\u50F9\u503C ${a?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${h}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let n=pt[e.animalId];if(!n?.byproduct)return null;let i=this.getAnimalProgress(e,t);if(!i.ready)return null;let s=i.boost>0?n.growSec*Math.max(.1,1-i.boost):n.growSec,a=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+s*1e3,o=Math.max(0,(t-a)/1e3),l=Math.min(1,o/n.byproduct.intervalSec);return{ready:l>=1,pct:l,remSec:Math.max(0,n.byproduct.intervalSec-o),byproduct:n.byproduct}}collectByproduct(e){let t=this.camp.animals.find(i=>i.uid===e);if(!t)return!1;let n=this.getByproductProgress(t);return!n||!n.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",n.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${n.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${n.byproduct.icon} ${n.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(s=>s.uid===e);if(t<0)return!1;let n=this.camp.animals[t];if(!this.getAnimalProgress(n).ready)return!1;let i=pt[n.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",i.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${i.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${i.meatIcon} ${i.meatName} x1\uFF01`),!0}buyItem(e,t=1){let n=tt[e];if(!n||typeof n.buyPrice!="number")return!1;let i=n.buyPrice*t;return i>0&&this.coins<i?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i} \u5E63`),!1):(i>0&&this.mutateCoins(-i,`\u8CFC\u8CB7 ${n.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${n.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${n.icon} ${n.name} x${t}`),!0)}sellItem(e,t=1){let n=tt[e],i=this.camp.bag[e]||0;if(!n||!n.sellPrice||i<t)return!1;this.addItem("bag",e,-t);let s=n.sellPrice*t;return this.mutateCoins(s,`\u8CA9\u8CE3 ${n.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${n.name} x${t}\uFF0C\u7372\u5F97 +${s} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([n,i])=>{let s=tt[n];!s||!s.sellPrice||i<=0||(s.category==="crop"||s.category==="meat"||s.category==="dish"||s.category==="byproduct")&&(this.addItem("bag",n,-i),e+=s.sellPrice*i,t+=i)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=Gr.find(n=>n.id===e);return!t||this.hasUpgrade(e)?!1:t.requires&&!this.hasUpgrade(t.requires)?(this.toast("\u{1F512} \u8ACB\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF01"),!1):this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}};var pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var th=1,ll=2,Tn=3,qn=0,Tt=1,ca=2;var cl=2;var ii=100;var ao=204,oo=205;var nh=0,kh=1,Vh=2,Xn=0,Wh=1,Xh=2,jh=3,hl=4,qh=5,Yh=6;var ih=300,Gi=301,ki=302,lo=303,co=304,ha=306,Vi=1e3,An=1001,ho=1002,Ft=1003,Tl=1004;var Ea=1005;var kt=1006,$h=1007;var Es=1008;var ai=1009;var ul=1012,rh=1013,kn=1014,Vn=1015,_r=1016,sh=1017,ah=1018,oi=1020;var un=1023;var li=1026,Wi=1027,oh=1028,lh=1029;var ch=1031,hh=1033,Sa=33776,wa=33777,Ta=33778,Aa=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,uh=36196,Ll=37492,Il=37496,Ul=37808,Dl=37809,Nl=37810,Ol=37811,Bl=37812,Fl=37813,Hl=37814,zl=37815,Gl=37816,kl=37817,Vl=37818,Wl=37819,Xl=37820,jl=37821,Ra=36492,ql=36494,Yl=36495;var $l=36284,Zl=36285,Jl=36286;var Ss=2300,ws=2301,Ca=2302,Kl=2400,Ql=2401,ec=2402;var dh=3e3,ci=3001;var dn="",ft="srgb",Rn="srgb-linear",dl="display-p3",ua="display-p3-linear",Ts="linear",at="srgb",As="rec709",Rs="p3";var vi=7680;var uo=35044;var tc="300 es",po=1035,Xi=2e3,Cs=2001,fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nc=1234567,Fi=Math.PI/180,yr=180/Math.PI;function mn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Pt[255&r]+Pt[r>>8&255]+Pt[r>>16&255]+Pt[r>>24&255]+"-"+Pt[255&e]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[63&t|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[255&n]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function yt(r,e,t){return Math.max(e,Math.min(t,r))}function mo(r,e){return(r%e+e)%e}function dr(r,e,t){return(1-t)*r+t*e}function fo(r){return(r&r-1)==0&&r!==0}function Ps(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function pn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ke(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var on={DEG2RAD:Fi,RAD2DEG:yr,generateUUID:mn,clamp:yt,euclideanModulo:mo,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:dr,damp:function(r,e,t,n){return dr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(mo(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(nc=r);let e=nc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Fi},radToDeg:function(r){return r*yr},isPowerOfTwo:fo,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:Ps,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Ke,denormalize:pn},ce=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=i[0],f=i[3],x=i[6],_=i[1],m=i[4],y=i[7],M=i[2],b=i[5],E=i[8];return s[0]=a*v+o*_+l*M,s[3]=a*f+o*m+l*b,s[6]=a*x+o*y+l*E,s[1]=c*v+h*_+u*M,s[4]=c*f+h*m+u*b,s[7]=c*x+h*y+u*E,s[2]=d*v+p*_+g*M,s[5]=d*f+p*m+g*b,s[8]=d*x+p*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new ze;function ph(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ls(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zh(){let r=Ls("canvas");return r.style.display="block",r}var ic={};function pr(r){r in ic||(ic[r]=!0,console.warn(r))}var rc=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sc=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vr={[Rn]:{transfer:Ts,primaries:As,toReference:r=>r,fromReference:r=>r},[ft]:{transfer:at,primaries:As,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ua]:{transfer:Ts,primaries:Rs,toReference:r=>r.applyMatrix3(sc),fromReference:r=>r.applyMatrix3(rc)},[dl]:{transfer:at,primaries:Rs,toReference:r=>r.convertSRGBToLinear().applyMatrix3(sc),fromReference:r=>r.applyMatrix3(rc).convertLinearToSRGB()}},Jh=new Set([Rn,ua]),Qe={enabled:!0,_workingColorSpace:Rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Jh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Vr[e].toReference;return(0,Vr[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Vr[r].primaries},getTransfer:function(r){return r===dn?Ts:Vr[r].transfer}};function Hi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function La(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var _i,Is=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_i===void 0&&(_i=Ls("canvas")),_i.width=e.width,_i.height=e.height;let n=_i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Hi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Hi(t[n]/255)):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kh=0,Us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=mn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ia(i[a].image)):s.push(Ia(i[a]))}else s=Ia(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ia(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Is.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qh=0,Xt=class r extends fn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=mn(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ci?ft:dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ft?ci:dh}set encoding(e){pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ci?ft:dn}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=ih,Xt.DEFAULT_ANISOTROPY=1;var nt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],f=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(c+1)/2,y=(p+1)/2,M=(x+1)/2,b=(h+d)/4,E=(u+v)/4,D=(g+f)/4;return m>y&&m>M?m<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(m),i=b/n,s=E/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=D/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=E/s,i=D/s),this.set(n,i,s,t),this}let _=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends fn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ci?ft:dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Xt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Us(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ds=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=g,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==g){let f=1-o,x=l*d+c*p+h*g+u*v,_=x>=0?1:-1,m=1-x*x;if(m>Number.EPSILON){let M=Math.sqrt(m),b=Math.atan2(M,x*_);f=Math.sin(f*b)/M,o=Math.sin(o*b)/M}let y=o*_;if(l=l*f+d*y,c=c*f+p*y,h=h*f+g*y,u=u*f+v*y,f===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new A,ac=new jt,gn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(s,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),Xr.subVectors(this.max,ir),yi.subVectors(e.a,ir),xi.subVectors(e.b,ir),Mi.subVectors(e.c,ir),Bn.subVectors(xi,yi),Fn.subVectors(Mi,xi),Kn.subVectors(yi,Mi);let t=[0,-Bn.z,Bn.y,0,-Fn.z,Fn.y,0,-Kn.z,Kn.y,Bn.z,0,-Bn.x,Fn.z,0,-Fn.x,Kn.z,0,-Kn.x,-Bn.y,Bn.x,0,-Fn.y,Fn.x,0,-Kn.y,Kn.x,0];return!!Da(t,yi,xi,Mi,Xr)&&(t=[1,0,0,0,1,0,0,0,1],!!Da(t,yi,xi,Mi,Xr)&&(jr.crossVectors(Bn,Fn),t=[jr.x,jr.y,jr.z],Da(t,yi,xi,Mi,Xr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(tn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mn=[new A,new A,new A,new A,new A,new A,new A,new A],tn=new A,Wr=new gn,yi=new A,xi=new A,Mi=new A,Bn=new A,Fn=new A,Kn=new A,ir=new A,Xr=new A,jr=new A,Qn=new A;function Da(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Qn.fromArray(r,s);let o=i.x*Math.abs(Qn.x)+i.y*Math.abs(Qn.y)+i.z*Math.abs(Qn.z),l=e.dot(Qn),c=t.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var eu=new gn,rr=new A,Na=new A,vn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):eu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Na)),this.expandByPoint(rr.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new A,Oa=new A,qr=new A,Hn=new A,Ba=new A,Yr=new A,Fa=new A,Pn=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oa.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(Oa);let s=.5*e.distanceTo(t),a=-this.direction.dot(qr),o=Hn.dot(this.direction),l=-Hn.dot(qr),c=Hn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Oa).addScaledVector(qr,d),p}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),i=bn.dot(bn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,i,s){Ba.subVectors(t,e),Yr.subVectors(n,e),Fa.crossVectors(Ba,Yr);let a,o=this.direction.dot(Fa);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Hn.subVectors(this.origin,e);let l=a*this.direction.dot(Yr.crossVectors(Hn,Yr));if(l<0)return null;let c=a*this.direction.dot(Ba.cross(Hn));if(c<0||l+c>o)return null;let h=-a*Hn.dot(Fa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,g,v,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,g,v,f)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,g,v,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=g,x[11]=v,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tu,e,nu)}lookAt(e,t,n){let i=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),zn.crossVectors(n,Vt),zn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),zn.crossVectors(n,Vt)),zn.normalize(),$r.crossVectors(Vt,zn),i[0]=zn.x,i[4]=$r.x,i[8]=Vt.x,i[1]=zn.y,i[5]=$r.y,i[9]=Vt.y,i[2]=zn.z,i[6]=$r.z,i[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],f=n[10],x=n[14],_=n[3],m=n[7],y=n[11],M=n[15],b=i[0],E=i[4],D=i[8],L=i[12],z=i[1],W=i[5],C=i[9],V=i[13],X=i[2],re=i[6],pe=i[10],K=i[14],G=i[3],j=i[7],B=i[11],Z=i[15];return s[0]=a*b+o*z+l*X+c*G,s[4]=a*E+o*W+l*re+c*j,s[8]=a*D+o*C+l*pe+c*B,s[12]=a*L+o*V+l*K+c*Z,s[1]=h*b+u*z+d*X+p*G,s[5]=h*E+u*W+d*re+p*j,s[9]=h*D+u*C+d*pe+p*B,s[13]=h*L+u*V+d*K+p*Z,s[2]=g*b+v*z+f*X+x*G,s[6]=g*E+v*W+f*re+x*j,s[10]=g*D+v*C+f*pe+x*B,s[14]=g*L+v*V+f*K+x*Z,s[3]=_*b+m*z+y*X+M*G,s[7]=_*E+m*W+y*re+M*j,s[11]=_*D+m*C+y*pe+M*B,s[15]=_*L+m*V+y*K+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],f=e[14],x=e[15],_=u*f*c-v*d*c+v*l*p-o*f*p-u*l*x+o*d*x,m=g*d*c-h*f*c-g*l*p+a*f*p+h*l*x-a*d*x,y=h*v*c-g*u*c+g*o*p-a*v*p-h*o*x+a*u*x,M=g*u*l-h*v*l-g*o*d+a*v*d+h*o*f-a*u*f,b=t*_+n*m+i*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=_*E,e[1]=(v*d*s-u*f*s-v*i*p+n*f*p+u*i*x-n*d*x)*E,e[2]=(o*f*s-v*l*s+v*i*c-n*f*c-o*i*x+n*l*x)*E,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*E,e[4]=m*E,e[5]=(h*f*s-g*d*s+g*i*p-t*f*p-h*i*x+t*d*x)*E,e[6]=(g*l*s-a*f*s-g*i*c+t*f*c+a*i*x-t*l*x)*E,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*E,e[8]=y*E,e[9]=(g*u*s-h*v*s-g*n*p+t*v*p+h*n*x-t*u*x)*E,e[10]=(a*v*s-g*o*s+g*n*c-t*v*c-a*n*x+t*o*x)*E,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*E,e[12]=M*E,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*f+t*u*f)*E,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*f-t*o*f)*E,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,g=s*u,v=a*h,f=a*u,x=o*u,_=l*c,m=l*h,y=l*u,M=n.x,b=n.y,E=n.z;return i[0]=(1-(v+x))*M,i[1]=(p+y)*M,i[2]=(g-m)*M,i[3]=0,i[4]=(p-y)*b,i[5]=(1-(d+x))*b,i[6]=(f+_)*b,i[7]=0,i[8]=(g+m)*E,i[9]=(f-_)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=bi.set(i[0],i[1],i[2]).length(),a=bi.set(i[4],i[5],i[6]).length(),o=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],nn.copy(this);let l=1/s,c=1/a,h=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=c,nn.elements[5]*=c,nn.elements[6]*=c,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,t.setFromRotationMatrix(nn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(o===Xi)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==Cs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),g=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,p=(n+i)*h,g,v;if(o===Xi)g=(a+s)*u,v=-2*u;else{if(o!==Cs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new A,nn=new Be,tu=new A(0,0,0),nu=new A(1,1,1),zn=new A,$r=new A,Vt=new A,oc=new Be,lc=new jt,Ns=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},iu=0,cc=new A,Ei=new jt,En=new Be,Zr=new A,sr=new A,ru=new A,su=new jt,hc=new A(1,0,0),uc=new A(0,1,0),dc=new A(0,0,1),au={type:"added"},ou={type:"removed"},At=class r extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new Ns,n=new jt,i=new A(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new ze}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(sr,Zr,this.up):En.lookAt(Zr,sr,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(En),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(au)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ou)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,ru),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,su,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new A(0,1,0),At.DEFAULT_MATRIX_AUTO_UPDATE=!0,At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new A,Sn=new A,Ha=new A,wn=new A,Si=new A,wi=new A,pc=new A,za=new A,Ga=new A,ka=new A,Jr=!1,Wn=class r{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rn.subVectors(e,t),i.cross(rn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){rn.subVectors(i,t),Sn.subVectors(n,t),Ha.subVectors(e,t);let a=rn.dot(rn),o=rn.dot(Sn),l=rn.dot(Ha),c=Sn.dot(Sn),h=Sn.dot(Ha),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wn)!==null&&wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getUV(e,t,n,i,s,a,o,l){return Jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jr=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static isFrontFacing(e,t,n,i){return rn.subVectors(n,t),Sn.subVectors(e,t),rn.cross(Sn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),.5*rn.cross(Sn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Si.subVectors(i,n),wi.subVectors(s,n),za.subVectors(e,n);let l=Si.dot(za),c=wi.dot(za);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,i);let h=Si.dot(Ga),u=wi.dot(Ga);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Si,a);ka.subVectors(e,s);let p=Si.dot(ka),g=wi.dot(ka);if(g>=0&&p<=g)return t.copy(s);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(wi,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return pc.subVectors(s,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(pc,o);let x=1/(f+v+d);return a=v*x,o=d*x,t.copy(n).addScaledVector(Si,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Va(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=mo(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Va(a,s,e+1/3),this.g=Va(a,s,e),this.b=Va(a,s,e-1/3)}return Qe.toWorkingColorSpace(this,i),this}setStyle(e,t=ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=mh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Qe.fromWorkingColorSpace(Lt.copy(this),e),65536*Math.round(yt(255*Lt.r,0,255))+256*Math.round(yt(255*Lt.g,0,255))+Math.round(yt(255*Lt.b,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Lt.copy(this),t);let n=Lt.r,i=Lt.g,s=Lt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=ft){Qe.fromWorkingColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,i=Lt.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Kr);let n=dr(Gn.h,Kr.h,t),i=dr(Gn.s,Kr.s,t),s=dr(Gn.l,Kr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Te;Te.NAMES=mh;var lu=0,_n=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=1,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mp=cu();function cu(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var mt=new A,Qr=new ce,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),s=Ke(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uo&&(e.usage=this.usage),e}};var Os=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var hu=0,Zt=new Be,Wa=new At,Ti=new A,Wt=new gn,ar=new gn,bt=new A,it=class r extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ph(e)?Bs:Os)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ce(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Wt.min,ar.min),Wt.expandByPoint(bt),bt.addVectors(Wt.max,ar.max),Wt.expandByPoint(bt)):(Wt.expandByPoint(ar.min),Wt.expandByPoint(ar.max))}Wt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bt.fromBufferAttribute(o,c),l&&(Ti.fromBufferAttribute(e,c),bt.add(Ti)),i=Math.max(i,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let z=0;z<o;z++)c[z]=new A,h[z]=new A;let u=new A,d=new A,p=new A,g=new ce,v=new ce,f=new ce,x=new A,_=new A;function m(z,W,C){u.fromArray(i,3*z),d.fromArray(i,3*W),p.fromArray(i,3*C),g.fromArray(a,2*z),v.fromArray(a,2*W),f.fromArray(a,2*C),d.sub(u),p.sub(u),v.sub(g),f.sub(g);let V=1/(v.x*f.y-f.x*v.y);isFinite(V)&&(x.copy(d).multiplyScalar(f.y).addScaledVector(p,-v.y).multiplyScalar(V),_.copy(p).multiplyScalar(v.x).addScaledVector(d,-f.x).multiplyScalar(V),c[z].add(x),c[W].add(x),c[C].add(x),h[z].add(_),h[W].add(_),h[C].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let z=0,W=y.length;z<W;++z){let C=y[z],V=C.start;for(let X=V,re=V+C.count;X<re;X+=3)m(n[X+0],n[X+1],n[X+2])}let M=new A,b=new A,E=new A,D=new A;function L(z){E.fromArray(s,3*z),D.copy(E);let W=c[z];M.copy(W),M.sub(E.multiplyScalar(E.dot(W))).normalize(),b.crossVectors(D,W);let C=b.dot(h[z])<0?-1:1;l[4*z]=M.x,l[4*z+1]=M.y,l[4*z+2]=M.z,l[4*z+3]=C}for(let z=0,W=y.length;z<W;++z){let C=y[z],V=C.start;for(let X=V,re=V+C.count;X<re;X+=3)L(n[X+0]),L(n[X+1]),L(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,f=l.length;v<f;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let x=0;x<h;x++)d[g++]=c[p++]}return new Rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mc=new Be,ei=new Pn,es=new vn,fc=new A,Ai=new A,Ri=new A,Ci=new A,Xa=new A,ts=new A,ns=new ce,is=new ce,rs=new ce,gc=new A,vc=new A,_c=new A,ss=new A,as=new A,H=class extends At{constructor(e=new it,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ts.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Xa.fromBufferAttribute(u,e),a?ts.addScaledVector(Xa,h):ts.addScaledVector(Xa.sub(t),h))}t.add(ts)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere),es.applyMatrix4(s),ei.copy(e.ray).recast(e.near),es.containsPoint(ei.origin)===!1&&(ei.intersectSphere(es,fc)===null||ei.origin.distanceToSquared(fc)>(e.far-e.near)**2))return;mc.copy(s).invert(),ei.copy(e.ray).applyMatrix4(mc),n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ei)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],x=a[f.materialIndex];for(let _=Math.max(f.start,p.start),m=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));_<m;_+=3)i=os(this,x,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);g<v;g+=3)i=os(this,a,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],x=a[f.materialIndex];for(let _=Math.max(f.start,p.start),m=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));_<m;_+=3)i=os(this,x,e,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);g<v;g+=3)i=os(this,a,e,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}};function os(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ai),r.getVertexPosition(l,Ri),r.getVertexPosition(c,Ci);let h=(function(u,d,p,g,v,f,x,_){let m;if(m=d.side===Tt?g.intersectTriangle(x,f,v,!0,_):g.intersectTriangle(v,f,x,d.side===qn,_),m===null)return null;as.copy(_),as.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(as);return y<p.near||y>p.far?null:{distance:y,point:as.clone(),object:u}})(r,e,t,n,Ai,Ri,Ci,ss);if(h){i&&(ns.fromBufferAttribute(i,o),is.fromBufferAttribute(i,l),rs.fromBufferAttribute(i,c),h.uv=Wn.getInterpolation(ss,Ai,Ri,Ci,ns,is,rs,new ce)),s&&(ns.fromBufferAttribute(s,o),is.fromBufferAttribute(s,l),rs.fromBufferAttribute(s,c),h.uv1=Wn.getInterpolation(ss,Ai,Ri,Ci,ns,is,rs,new ce),h.uv2=h.uv1),a&&(gc.fromBufferAttribute(a,o),vc.fromBufferAttribute(a,l),_c.fromBufferAttribute(a,c),h.normal=Wn.getInterpolation(ss,Ai,Ri,Ci,gc,vc,_c,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new A,materialIndex:0};Wn.getNormal(Ai,Ri,Ci,u.normal),h.face=u}return h}var be=class r extends it{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function g(v,f,x,_,m,y,M,b,E,D,L){let z=y/E,W=M/D,C=y/2,V=M/2,X=b/2,re=E+1,pe=D+1,K=0,G=0,j=new A;for(let B=0;B<pe;B++){let Z=B*W-V;for(let me=0;me<re;me++){let w=me*z-C;j[v]=w*_,j[f]=Z*m,j[x]=X,c.push(j.x,j.y,j.z),j[v]=0,j[f]=0,j[x]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(me/E),u.push(1-B/D),K+=1}}for(let B=0;B<D;B++)for(let Z=0;Z<E;Z++){let me=d+Z+re*B,w=d+Z+re*(B+1),T=d+(Z+1)+re*(B+1),k=d+(Z+1)+re*B;l.push(me,w,k),l.push(w,T,k),G+=6}o.addGroup(p,G,L),p+=G,d+=K}g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(r){let e={};for(let t=0;t<r.length;t++){let n=ji(r[t]);for(let i in n)e[i]=n[i]}return e}function fh(r){return r.getRenderTarget()===null?r.outputColorSpace:Qe.workingColorSpace}var uu={clone:ji,merge:Bt},Ln=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},It=class extends Mr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*yr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Fi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*yr*Math.atan(Math.tan(.5*Fi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Fi*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pi=-90,_o=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new It(Pi,1,e,t);i.layers=this.layers,this.add(i);let s=new It(Pi,1,e,t);s.layers=this.layers,this.add(s);let a=new It(Pi,1,e,t);a.layers=this.layers,this.add(a);let o=new It(Pi,1,e,t);o.layers=this.layers,this.add(o);let l=new It(Pi,1,e,t);l.layers=this.layers,this.add(l);let c=new It(Pi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Cs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fs=class extends Xt{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Gi,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ci?ft:dn),this.texture=new Fs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new be(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:0});s.uniforms.tEquirect.value=t;let a=new H(i,s),o=t.minFilter;return t.minFilter===Es&&(t.minFilter=kt),new _o(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ja=new A,du=new A,pu=new ze,sn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ja.subVectors(n,t).cross(du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pu.getNormalMatrix(e),i=this.coplanarPoint(ja).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ti=new vn,ls=new A,qi=class{constructor(e=new sn,t=new sn,n=new sn,i=new sn,s=new sn,a=new sn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],v=i[10],f=i[11],x=i[12],_=i[13],m=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,f-p,y-x).normalize(),n[1].setComponents(l+s,d+c,f+p,y+x).normalize(),n[2].setComponents(l+a,d+h,f+g,y+_).normalize(),n[3].setComponents(l-a,d-h,f-g,y-_).normalize(),n[4].setComponents(l-o,d-u,f-v,y-m).normalize(),t===Xi)n[5].setComponents(l+o,d+u,f+v,y+m).normalize();else{if(t!==Cs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,v,m).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ls.x=i.normal.x>0?e.max.x:e.min.x,ls.y=i.normal.y>0?e.max.y:e.min.y,ls.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ls)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function mu(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,o),u.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let p=0,g=d.length;p<g;p++){let v=d[p];t?r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}l.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var In=class r extends it{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],v=[],f=[];for(let x=0;x<h;x++){let _=x*d-a;for(let m=0;m<c;m++){let y=m*u-s;g.push(y,-_,0),v.push(0,0,1),f.push(m/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let m=_+c*x,y=_+c*(x+1),M=_+1+c*(x+1),b=_+1+c*x;p.push(m,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ve={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},hn={basic:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Bt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Bt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Bt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Bt([ve.points,ve.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Bt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Bt([ve.common,ve.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Bt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Bt([ve.sprite,ve.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Bt([ve.common,ve.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Bt([ve.lights,ve.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};hn.physical={uniforms:Bt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var cs={r:0,b:0,g:0};function fu(r,e,t,n,i,s,a){let o=new Te(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function g(v,f){v.getRGB(cs,fh(r)),n.buffers.color.setClear(cs.r,cs.g,cs.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(v,f=1){o.set(v),h=f,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,g(o,h)},render:function(v,f){let x=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?t:e).get(_)),_===null?g(o,h):_&&_.isColor&&(g(_,1),x=!0);let m=r.xr.getEnvironmentBlendMode();m==="additive"?n.buffers.color.setClear(0,0,0,1,a):m==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ha)?(c===void 0&&(c=new H(new be(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:ji(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,u===_&&d===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new H(new In(2,2),new Ln({name:"BackgroundMaterial",uniforms:ji(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}}}function gu(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function u(M){return n.isWebGL2?r.bindVertexArray(M):s.bindVertexArrayOES(M)}function d(M){return n.isWebGL2?r.deleteVertexArray(M):s.deleteVertexArrayOES(M)}function p(M){let b=[],E=[],D=[];for(let L=0;L<i;L++)b[L]=0,E[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:E,attributeDivisors:D,object:M,attributes:{},index:null}}function g(){let M=c.newAttributes;for(let b=0,E=M.length;b<E;b++)M[b]=0}function v(M){f(M,0)}function f(M,b){let E=c.newAttributes,D=c.enabledAttributes,L=c.attributeDivisors;E[M]=1,D[M]===0&&(r.enableVertexAttribArray(M),D[M]=1),L[M]!==b&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,b),L[M]=b)}function x(){let M=c.newAttributes,b=c.enabledAttributes;for(let E=0,D=b.length;E<D;E++)b[E]!==M[E]&&(r.disableVertexAttribArray(E),b[E]=0)}function _(M,b,E,D,L,z,W){W===!0?r.vertexAttribIPointer(M,b,E,L,z):r.vertexAttribPointer(M,b,E,D,L,z)}function m(){y(),h=!0,c!==l&&(c=l,u(c.object))}function y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(M,b,E,D,L){let z=!1;if(a){let W=(function(C,V,X){let re=X.wireframe===!0,pe=o[C.id];pe===void 0&&(pe={},o[C.id]=pe);let K=pe[V.id];K===void 0&&(K={},pe[V.id]=K);let G=K[re];return G===void 0&&(G=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),K[re]=G),G})(D,E,b);c!==W&&(c=W,u(c.object)),z=(function(C,V,X,re){let pe=c.attributes,K=V.attributes,G=0,j=X.getAttributes();for(let B in j)if(j[B].location>=0){let Z=pe[B],me=K[B];if(me===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(me=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(me=C.instanceColor)),Z===void 0||Z.attribute!==me||me&&Z.data!==me.data)return!0;G++}return c.attributesNum!==G||c.index!==re})(M,D,E,L),z&&(function(C,V,X,re){let pe={},K=V.attributes,G=0,j=X.getAttributes();for(let B in j)if(j[B].location>=0){let Z=K[B];Z===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));let me={};me.attribute=Z,Z&&Z.data&&(me.data=Z.data),pe[B]=me,G++}c.attributes=pe,c.attributesNum=G,c.index=re})(M,D,E,L)}else{let W=b.wireframe===!0;c.geometry===D.id&&c.program===E.id&&c.wireframe===W||(c.geometry=D.id,c.program=E.id,c.wireframe=W,z=!0)}L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,(function(W,C,V,X){if(n.isWebGL2===!1&&(W.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let re=X.attributes,pe=V.getAttributes(),K=C.defaultAttributeValues;for(let G in pe){let j=pe[G];if(j.location>=0){let B=re[G];if(B===void 0&&(G==="instanceMatrix"&&W.instanceMatrix&&(B=W.instanceMatrix),G==="instanceColor"&&W.instanceColor&&(B=W.instanceColor)),B!==void 0){let Z=B.normalized,me=B.itemSize,w=t.get(B);if(w===void 0)continue;let T=w.buffer,k=w.type,te=w.bytesPerElement,I=n.isWebGL2===!0&&(k===r.INT||k===r.UNSIGNED_INT||B.gpuType===rh);if(B.isInterleavedBufferAttribute){let Q=B.data,O=Q.stride,F=B.offset;if(Q.isInstancedInterleavedBuffer){for(let q=0;q<j.locationSize;q++)f(j.location+q,Q.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<j.locationSize;q++)v(j.location+q);r.bindBuffer(r.ARRAY_BUFFER,T);for(let q=0;q<j.locationSize;q++)_(j.location+q,me/j.locationSize,k,Z,O*te,(F+me/j.locationSize*q)*te,I)}else{if(B.isInstancedBufferAttribute){for(let Q=0;Q<j.locationSize;Q++)f(j.location+Q,B.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Q=0;Q<j.locationSize;Q++)v(j.location+Q);r.bindBuffer(r.ARRAY_BUFFER,T);for(let Q=0;Q<j.locationSize;Q++)_(j.location+Q,me/j.locationSize,k,Z,me*te,me/j.locationSize*Q*te,I)}}else if(K!==void 0){let Z=K[G];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(j.location,Z);break;case 3:r.vertexAttrib3fv(j.location,Z);break;case 4:r.vertexAttrib4fv(j.location,Z);break;default:r.vertexAttrib1fv(j.location,Z)}}}}x()})(M,b,E,D),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:m,resetDefaultState:y,dispose:function(){m();for(let M in o){let b=o[M];for(let E in b){let D=b[E];for(let L in D)d(D[L].object),delete D[L];delete b[E]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let b=o[M.id];for(let E in b){let D=b[E];for(let L in D)d(D[L].object),delete D[L];delete b[E]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let b in o){let E=o[b];if(E[M.id]===void 0)continue;let D=E[M.id];for(let L in D)d(D[L].object),delete D[L];delete E[M.id]}},initAttributes:g,enableAttribute:v,disableUnusedAttributes:x}}function vu(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,s,1)}}}function _u(r,e,t){let n;function i(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,m=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:m,floatVertexTextures:_&&m,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function yu(r){let e=this,t=null,n=0,i=!1,s=!1,a=new sn,o=new ze,l={value:null,needsUpdate:!1};function c(h,u,d,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=l.value,p!==!0||v===null){let f=d+4*g,x=u.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<f)&&(v=new Float32Array(f));for(let _=0,m=d;_!==g;++_,m+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(v,m),v[m+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,v=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=s?0:n,_=4*x,m=f.clippingState||null;l.value=m,m=c(p,u,_,d);for(let y=0;y!==_;++y)m[y]=t[y];f.clippingState=m,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}}}function xu(r){let e=new WeakMap;function t(i,s){return s===lo?i.mapping=Gi:s===co&&(i.mapping=ki),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===lo||s===co){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new yo(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Hs=class extends Mr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yc=[.125,.215,.35,.446,.526,.582],or=20,qa=new Hs,xc=new Te,Ya=null,$a=0,Za=0,ni=(1+Math.sqrt(5))/2,Li=1/ni,Mc=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,ni,Li),new A(0,ni,-Li),new A(Li,0,ni),new A(-Li,0,ni),new A(ni,Li,0),new A(-ni,Li,0)],zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ya=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,$a,Za),e.scissorTest=!1,hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:_r,format:un,colorSpace:Rn,depthBuffer:!1},i=bc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+yc.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let g=1/p;d>a-4?g=yc[d-a+4-1]:d===0&&(g=0),c.push(g);let v=1/(p-2),f=-v,x=1+v,_=[f,f,x,f,x,x,f,f,x,x,f,x],m=6,y=6,M=3,b=2,E=1,D=new Float32Array(M*y*m),L=new Float32Array(b*y*m),z=new Float32Array(E*y*m);for(let C=0;C<m;C++){let V=C%3*2/3-1,X=C>2?0:-1,re=[V,X,0,V+2/3,X,0,V+2/3,X+1,0,V,X,0,V+2/3,X+1,0,V,X+1,0];D.set(re,M*y*C),L.set(_,b*y*C);let pe=[C,C,C,C,C,C];z.set(pe,E*y*C)}let W=new it;W.setAttribute("position",new Rt(D,M)),W.setAttribute("uv",new Rt(L,b)),W.setAttribute("faceIndex",new Rt(z,E)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(or),h=new A(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:pl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new H(this._lodPlanes[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,i){let s=new It(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(xc),l.toneMapping=Xn,l.autoClear=!1;let u=new qt({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),d=new H(new be,u),p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(xc),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):f===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let x=this._cubeSize;hs(i,f*x,v>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Gi||e.mapping===ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ec());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new H(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;hs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Mc[(i-1)%Mc.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new H(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/p,v=isFinite(s)?1+Math.floor(3*g):or;v>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],x=0;for(let y=0;y<or;++y){let M=y/g,b=Math.exp(-M*M/2);f.push(b),y===0?x+=b:y<v&&(x+=2*b)}for(let y=0;y<f.length;y++)f[y]=f[y]/x;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let m=this._sizeLods[i];hs(t,3*m*(i>_-4?i-_+4:0),4*(this._cubeSize-m),3*m,2*m),l.setRenderTarget(t),l.render(h,qa)}};function bc(r,e,t){let n=new Cn(r,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ec(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sc(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function Mu(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===lo||s===co,o=s===Gi||s===ki;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new zs(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u})(l)){t===null&&(t=new zs(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function bu(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Eu(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,g=d.length;p<g;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,x=v.length;f<x;f+=3){let _=v[f+0],m=v[f+1],y=v[f+2];c.push(_,m,m,y,y,_)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,x=v.length/3-1;f<x;f+=3){let _=f+0,m=f+1,y=f+2;c.push(_,m,m,y,y,_)}}}let p=new(ph(c)?Bs:Os)(c,1);p.version=d;let g=s.get(l);g&&e.remove(g),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,g=d.length;p<g;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Su(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(i)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,s,1)}}}function wu(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Tu(r,e){return r[0]-e[0]}function Au(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Ru(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new nt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,g=s.get(c);if(g===void 0||g.count!==p){let V=function(){W.dispose(),s.delete(c),c.removeEventListener("dispose",V)};g!==void 0&&g.texture.dispose();let x=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,m=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],E=0;x===!0&&(E=1),_===!0&&(E=2),m===!0&&(E=3);let D=c.attributes.position.count*E,L=1;D>e.maxTextureSize&&(L=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let z=new Float32Array(D*L*4*p),W=new Ds(z,D,L,p);W.type=Vn,W.needsUpdate=!0;let C=4*E;for(let X=0;X<p;X++){let re=y[X],pe=M[X],K=b[X],G=D*L*4*X;for(let j=0;j<re.count;j++){let B=j*C;x===!0&&(a.fromBufferAttribute(re,j),z[G+B+0]=a.x,z[G+B+1]=a.y,z[G+B+2]=a.z,z[G+B+3]=0),_===!0&&(a.fromBufferAttribute(pe,j),z[G+B+4]=a.x,z[G+B+5]=a.y,z[G+B+6]=a.z,z[G+B+7]=0),m===!0&&(a.fromBufferAttribute(K,j),z[G+B+8]=a.x,z[G+B+9]=a.y,z[G+B+10]=a.z,z[G+B+11]=K.itemSize===4?a.w:1)}}g={count:p,texture:W,size:new ce(D,L)},s.set(c,g),c.addEventListener("dispose",V)}let v=0;for(let x=0;x<u.length;x++)v+=u[x];let f=c.morphTargetsRelative?1:1-v;h.getUniforms().setValue(r,"morphTargetBaseInfluence",f),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}else{let d=u===void 0?0:u.length,p=n[c.id];if(p===void 0||p.length!==d){p=[];for(let _=0;_<d;_++)p[_]=[_,0];n[c.id]=p}for(let _=0;_<d;_++){let m=p[_];m[0]=_,m[1]=u[_]}p.sort(Au);for(let _=0;_<8;_++)_<d&&p[_][1]?(o[_][0]=p[_][0],o[_][1]=p[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Tu);let g=c.morphAttributes.position,v=c.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let m=o[_],y=m[0],M=m[1];y!==Number.MAX_SAFE_INTEGER&&M?(g&&c.getAttribute("morphTarget"+_)!==g[y]&&c.setAttribute("morphTarget"+_,g[y]),v&&c.getAttribute("morphNormal"+_)!==v[y]&&c.setAttribute("morphNormal"+_,v[y]),i[_]=M,f+=M):(g&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),v&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),i[_]=0)}let x=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",x),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Cu(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var Gs=class extends Xt{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:li)!==li&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===li&&(n=kn),n===void 0&&h===Wi&&(n=oi),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ft,this.minFilter=l!==void 0?l:Ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vh=new Xt,_h=new Gs(1,1);_h.compareFunction=515;var yh=new Ds,xh=new vo,Mh=new Fs,wc=[],Tc=[],Ac=new Float32Array(16),Rc=new Float32Array(9),Cc=new Float32Array(4);function Ji(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=wc[i];if(s===void 0&&(s=new Float32Array(i),wc[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function xt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function da(r,e){let t=Tc[e];t===void 0&&(t=new Int32Array(e),Tc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Pu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function Iu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function Uu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function Du(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;Cc.set(n),r.uniformMatrix2fv(this.addr,!1,Cc),Mt(t,n)}}function Nu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;Rc.set(n),r.uniformMatrix3fv(this.addr,!1,Rc),Mt(t,n)}}function Ou(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;Ac.set(n),r.uniformMatrix4fv(this.addr,!1,Ac),Mt(t,n)}}function Bu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Fu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function Hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function zu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function Gu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ku(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function Vu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function Wu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function Xu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?_h:vh;t.setTexture2D(e||s,i)}function ju(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||xh,i)}function qu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mh,i)}function Yu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||yh,i)}function $u(r,e){r.uniform1fv(this.addr,e)}function Zu(r,e){let t=Ji(e,this.size,2);r.uniform2fv(this.addr,t)}function Ju(r,e){let t=Ji(e,this.size,3);r.uniform3fv(this.addr,t)}function Ku(r,e){let t=Ji(e,this.size,4);r.uniform4fv(this.addr,t)}function Qu(r,e){let t=Ji(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ed(r,e){let t=Ji(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function td(r,e){let t=Ji(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function nd(r,e){r.uniform1iv(this.addr,e)}function id(r,e){r.uniform2iv(this.addr,e)}function rd(r,e){r.uniform3iv(this.addr,e)}function sd(r,e){r.uniform4iv(this.addr,e)}function ad(r,e){r.uniform1uiv(this.addr,e)}function od(r,e){r.uniform2uiv(this.addr,e)}function ld(r,e){r.uniform3uiv(this.addr,e)}function cd(r,e){r.uniform4uiv(this.addr,e)}function hd(r,e,t){let n=this.cache,i=e.length,s=da(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||vh,s[a])}function ud(r,e,t){let n=this.cache,i=e.length,s=da(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||xh,s[a])}function dd(r,e,t){let n=this.cache,i=e.length,s=da(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Mh,s[a])}function pd(r,e,t){let n=this.cache,i=e.length,s=da(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||yh,s[a])}var xo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Pu;case 35664:return Lu;case 35665:return Iu;case 35666:return Uu;case 35674:return Du;case 35675:return Nu;case 35676:return Ou;case 5124:case 35670:return Bu;case 35667:case 35671:return Fu;case 35668:case 35672:return Hu;case 35669:case 35673:return zu;case 5125:return Gu;case 36294:return ku;case 36295:return Vu;case 36296:return Wu;case 35678:case 36198:case 36298:case 36306:case 35682:return Xu;case 35679:case 36299:case 36307:return ju;case 35680:case 36300:case 36308:case 36293:return qu;case 36289:case 36303:case 36311:case 36292:return Yu}})(t.type)}},Mo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return $u;case 35664:return Zu;case 35665:return Ju;case 35666:return Ku;case 35674:return Qu;case 35675:return ed;case 35676:return td;case 5124:case 35670:return nd;case 35667:case 35671:return id;case 35668:case 35672:return rd;case 35669:case 35673:return sd;case 5125:return ad;case 36294:return od;case 36295:return ld;case 36296:return cd;case 35678:case 36198:case 36298:case 36306:case 35682:return hd;case 35679:case 36299:case 36307:return ud;case 35680:case 36300:case 36308:case 36293:return dd;case 36289:case 36303:case 36311:case 36292:return pd}})(t.type)}},bo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function Pc(r,e){r.seq.push(e),r.map[e.id]=e}function md(r,e,t){let n=r.name,i=n.length;for(Ja.lastIndex=0;;){let s=Ja.exec(n),a=Ja.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Pc(t,c===void 0?new xo(o,r,e):new Mo(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new bo(o),Pc(t,h)),t=h}}}var zi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);md(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Lc(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var fd=37297,gd=0;function Ic(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function vd(r,e){let t=(function(n){let i=Qe.getPrimaries(Qe.workingColorSpace),s=Qe.getPrimaries(n),a;switch(i===s?a="":i===Rs&&s===As?a="LinearDisplayP3ToLinearSRGB":i===As&&s===Rs&&(a="LinearSRGBToLinearDisplayP3"),n){case Rn:case ua:return[a,"LinearTransferOETF"];case ft:case dl:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function _d(r,e){let t;switch(e){case Wh:t="Linear";break;case Xh:t="Reinhard";break;case jh:t="OptimizedCineon";break;case hl:t="ACESFilmic";break;case Yh:t="AgX";break;case qh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ii(r){return r!==""}function Uc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(r){return r.replace(yd,Md)}var xd=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Md(r,e){let t=Oe[e];if(t===void 0){let n=xd.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Eo(t)}var bd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(r){return r.replace(bd,Ed)}function Ed(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Oc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sd(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(C){let V="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===th?V="SHADOWMAP_TYPE_PCF":C.shadowMapType===ll?V="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===Tn&&(V="SHADOWMAP_TYPE_VSM"),V})(t),c=(function(C){let V="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case Gi:case ki:V="ENVMAP_TYPE_CUBE";break;case ha:V="ENVMAP_TYPE_CUBE_UV"}return V})(t),h=(function(C){let V="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===ki&&(V="ENVMAP_MODE_REFRACTION"),V})(t),u=(function(C){let V="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case nh:V="ENVMAP_BLENDING_MULTIPLY";break;case kh:V="ENVMAP_BLENDING_MIX";break;case Vh:V="ENVMAP_BLENDING_ADD"}return V})(t),d=(function(C){let V=C.envMapCubeUVHeight;if(V===null)return null;let X=Math.log2(V)-2,re=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:re,maxMip:X}})(t),p=t.isWebGL2?"":(function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ii).join(`
`)})(t),g=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ii).join(`
`)})(t),v=(function(C){let V=[];for(let X in C){let re=C[X];re!==!1&&V.push("#define "+X+" "+re)}return V.join(`
`)})(s),f=i.createProgram(),x,_,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ii).join(`
`),x.length>0&&(x+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ii).join(`
`),_.length>0&&(_+=`
`)):(x=[Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ii).join(`
`),_=[p,Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Xn?_d("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,vd("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ii).join(`
`)),a=Eo(a),a=Uc(a,t),a=Dc(a,t),o=Eo(o),o=Uc(o,t),o=Dc(o,t),a=Nc(a),o=Nc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=m+x+a,M=m+_+o,b=Lc(i,i.VERTEX_SHADER,y),E=Lc(i,i.FRAGMENT_SHADER,M);function D(C){if(r.debug.checkShaderErrors){let V=i.getProgramInfoLog(f).trim(),X=i.getShaderInfoLog(b).trim(),re=i.getShaderInfoLog(E).trim(),pe=!0,K=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(pe=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,b,E);else{let G=Ic(i,b,"vertex"),j=Ic(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+V+`
`+G+`
`+j)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):X!==""&&re!==""||(K=!1);K&&(C.diagnostics={runnable:pe,programLog:V,vertexShader:{log:X,prefix:x},fragmentShader:{log:re,prefix:_}})}i.deleteShader(b),i.deleteShader(E),L=new zi(i,f),z=(function(V,X){let re={},pe=V.getProgramParameter(X,V.ACTIVE_ATTRIBUTES);for(let K=0;K<pe;K++){let G=V.getActiveAttrib(X,K),j=G.name,B=1;G.type===V.FLOAT_MAT2&&(B=2),G.type===V.FLOAT_MAT3&&(B=3),G.type===V.FLOAT_MAT4&&(B=4),re[j]={type:G.type,location:V.getAttribLocation(X,j),locationSize:B}}return re})(i,f)}let L,z;i.attachShader(f,b),i.attachShader(f,E),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return L===void 0&&D(this),L},this.getAttributes=function(){return z===void 0&&D(this),z};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=i.getProgramParameter(f,fd)),W},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gd++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=E,this}var wd=0,So=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wo(e),t.set(e,n)),n}},wo=class{constructor(e){this.id=wd++,this.code=e,this.usedTimes=0}};function Td(r,e,t,n,i,s,a){let o=new xr,l=new So,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,x,_,m,y){let M=m.fog,b=y.geometry,E=f.isMeshStandardMaterial?m.environment:null,D=(f.isMeshStandardMaterial?t:e).get(f.envMap||E),L=D&&D.mapping===ha?D.image.height:null,z=g[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let W=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,C=W!==void 0?W.length:0,V,X,re,pe,K=0;if(b.morphAttributes.position!==void 0&&(K=1),b.morphAttributes.normal!==void 0&&(K=2),b.morphAttributes.color!==void 0&&(K=3),z){let Ge=hn[z];V=Ge.vertexShader,X=Ge.fragmentShader}else V=f.vertexShader,X=f.fragmentShader,l.update(f),re=l.getVertexShaderID(f),pe=l.getFragmentShaderID(f);let G=r.getRenderTarget(),j=y.isInstancedMesh===!0,B=y.isBatchedMesh===!0,Z=!!f.map,me=!!f.matcap,w=!!D,T=!!f.aoMap,k=!!f.lightMap,te=!!f.bumpMap,I=!!f.normalMap,Q=!!f.displacementMap,O=!!f.emissiveMap,F=!!f.metalnessMap,q=!!f.roughnessMap,se=f.anisotropy>0,Y=f.clearcoat>0,S=f.iridescence>0,ne=f.sheen>0,$=f.transmission>0,J=se&&!!f.anisotropyMap,oe=Y&&!!f.clearcoatMap,fe=Y&&!!f.clearcoatNormalMap,_e=Y&&!!f.clearcoatRoughnessMap,Se=S&&!!f.iridescenceMap,Re=S&&!!f.iridescenceThicknessMap,Ee=ne&&!!f.sheenColorMap,we=ne&&!!f.sheenRoughnessMap,Ue=!!f.specularMap,lt=!!f.specularColorMap,Ae=!!f.specularIntensityMap,Fe=$&&!!f.transmissionMap,Ne=$&&!!f.thicknessMap,yn=!!f.gradientMap,Ut=!!f.alphaMap,U=f.alphaTest>0,N=!!f.alphaHash,ae=!!f.extensions,de=!!b.attributes.uv1,P=!!b.attributes.uv2,Me=!!b.attributes.uv3,ye=Xn;return f.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(ye=r.toneMapping)),{isWebGL2:h,shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:V,fragmentShader:X,defines:f.defines,customVertexShaderID:re,customFragmentShaderID:pe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:B,instancing:j,instancingColor:j&&y.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:G===null?r.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Rn,map:Z,matcap:me,envMap:w,envMapMode:w&&D.mapping,envMapCubeUVHeight:L,aoMap:T,lightMap:k,bumpMap:te,normalMap:I,displacementMap:d&&Q,emissiveMap:O,normalMapObjectSpace:I&&f.normalMapType===1,normalMapTangentSpace:I&&f.normalMapType===0,metalnessMap:F,roughnessMap:q,anisotropy:se,anisotropyMap:J,clearcoat:Y,clearcoatMap:oe,clearcoatNormalMap:fe,clearcoatRoughnessMap:_e,iridescence:S,iridescenceMap:Se,iridescenceThicknessMap:Re,sheen:ne,sheenColorMap:Ee,sheenRoughnessMap:we,specularMap:Ue,specularColorMap:lt,specularIntensityMap:Ae,transmission:$,transmissionMap:Fe,thicknessMap:Ne,gradientMap:yn,opaque:f.transparent===!1&&f.blending===1,alphaMap:Ut,alphaTest:U,alphaHash:N,combine:f.combine,mapUv:Z&&v(f.map.channel),aoMapUv:T&&v(f.aoMap.channel),lightMapUv:k&&v(f.lightMap.channel),bumpMapUv:te&&v(f.bumpMap.channel),normalMapUv:I&&v(f.normalMap.channel),displacementMapUv:Q&&v(f.displacementMap.channel),emissiveMapUv:O&&v(f.emissiveMap.channel),metalnessMapUv:F&&v(f.metalnessMap.channel),roughnessMapUv:q&&v(f.roughnessMap.channel),anisotropyMapUv:J&&v(f.anisotropyMap.channel),clearcoatMapUv:oe&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(f.sheenRoughnessMap.channel),specularMapUv:Ue&&v(f.specularMap.channel),specularColorMapUv:lt&&v(f.specularColorMap.channel),specularIntensityMapUv:Ae&&v(f.specularIntensityMap.channel),transmissionMapUv:Fe&&v(f.transmissionMap.channel),thicknessMapUv:Ne&&v(f.thicknessMap.channel),alphaMapUv:Ut&&v(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(I||se),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,vertexUv1s:de,vertexUv2s:P,vertexUv3s:Me,pointsUvs:y.isPoints===!0&&!!b.attributes.uv&&(Z||Ut),fog:!!M,useFog:f.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:y.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:K,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:ye,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Z&&f.map.isVideoTexture===!0&&Qe.getTransfer(f.map.colorSpace)===at,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Tt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:ae&&f.extensions.derivatives===!0,extensionFragDepth:ae&&f.extensions.fragDepth===!0,extensionDrawBuffers:ae&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:ae&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ae&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let _ in f.defines)x.push(_),x.push(f.defines[_]);return f.isRawShaderMaterial===!1&&((function(_,m){_.push(m.precision),_.push(m.outputColorSpace),_.push(m.envMapMode),_.push(m.envMapCubeUVHeight),_.push(m.mapUv),_.push(m.alphaMapUv),_.push(m.lightMapUv),_.push(m.aoMapUv),_.push(m.bumpMapUv),_.push(m.normalMapUv),_.push(m.displacementMapUv),_.push(m.emissiveMapUv),_.push(m.metalnessMapUv),_.push(m.roughnessMapUv),_.push(m.anisotropyMapUv),_.push(m.clearcoatMapUv),_.push(m.clearcoatNormalMapUv),_.push(m.clearcoatRoughnessMapUv),_.push(m.iridescenceMapUv),_.push(m.iridescenceThicknessMapUv),_.push(m.sheenColorMapUv),_.push(m.sheenRoughnessMapUv),_.push(m.specularMapUv),_.push(m.specularColorMapUv),_.push(m.specularIntensityMapUv),_.push(m.transmissionMapUv),_.push(m.thicknessMapUv),_.push(m.combine),_.push(m.fogExp2),_.push(m.sizeAttenuation),_.push(m.morphTargetsCount),_.push(m.morphAttributeCount),_.push(m.numDirLights),_.push(m.numPointLights),_.push(m.numSpotLights),_.push(m.numSpotLightMaps),_.push(m.numHemiLights),_.push(m.numRectAreaLights),_.push(m.numDirLightShadows),_.push(m.numPointLightShadows),_.push(m.numSpotLightShadows),_.push(m.numSpotLightShadowsWithMaps),_.push(m.numLightProbes),_.push(m.shadowMapType),_.push(m.toneMapping),_.push(m.numClippingPlanes),_.push(m.numClipIntersection),_.push(m.depthPacking)})(x,f),(function(_,m){o.disableAll(),m.isWebGL2&&o.enable(0),m.supportsVertexTextures&&o.enable(1),m.instancing&&o.enable(2),m.instancingColor&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),_.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.skinning&&o.enable(4),m.morphTargets&&o.enable(5),m.morphNormals&&o.enable(6),m.morphColors&&o.enable(7),m.premultipliedAlpha&&o.enable(8),m.shadowMapEnabled&&o.enable(9),m.useLegacyLights&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),_.push(o.mask)})(x,f),x.push(r.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=g[f.type],_;if(x){let m=hn[x];_=uu.clone(m.uniforms)}else _=f.uniforms;return _},acquireProgram:function(f,x){let _;for(let m=0,y=c.length;m<y;m++){let M=c[m];if(M.cacheKey===x){_=M,++_.usedTimes;break}}return _===void 0&&(_=new Sd(r,x,f,s),c.push(_)),_},releaseProgram:function(f){if(--f.usedTimes==0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function Ad(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Rd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Bc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Fc(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Rd),n.length>1&&n.sort(o||Bc),i.length>1&&i.sort(o||Bc)}}}function Cd(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Fc,r.set(e,[i])):t>=n.length?(i=new Fc,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Pd(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Te};break;case"SpotLight":t={position:new A,direction:new A,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new A,halfWidth:new A,halfHeight:new A}}return r[e.id]=t,t}}}var Ld=0;function Id(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Ud(r,e){let t=new Pd,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);let s=new A,a=new Be,o=new Be;return{setup:function(l,c){let h=0,u=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,g=0,v=0,f=0,x=0,_=0,m=0,y=0,M=0,b=0,E=0;l.sort(Id);let D=c===!0?Math.PI:1;for(let z=0,W=l.length;z<W;z++){let C=l[z],V=C.color,X=C.intensity,re=C.distance,pe=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*X*D,u+=V.g*X*D,d+=V.b*X*D;else if(C.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(C.sh.coefficients[K],X);E++}else if(C.isDirectionalLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity*D),C.castShadow){let G=C.shadow,j=n.get(C);j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=pe,i.directionalShadowMatrix[p]=C.shadow.matrix,_++}i.directional[p]=K,p++}else if(C.isSpotLight){let K=t.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(V).multiplyScalar(X*D),K.distance=re,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,i.spot[v]=K;let G=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,G.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[v]=G.matrix,C.castShadow){let j=n.get(C);j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=pe,y++}v++}else if(C.isRectAreaLight){let K=t.get(C);K.color.copy(V).multiplyScalar(X),K.halfWidth.set(.5*C.width,0,0),K.halfHeight.set(0,.5*C.height,0),i.rectArea[f]=K,f++}else if(C.isPointLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity*D),K.distance=C.distance,K.decay=C.decay,C.castShadow){let G=C.shadow,j=n.get(C);j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=pe,i.pointShadowMatrix[g]=C.shadow.matrix,m++}i.point[g]=K,g++}else if(C.isHemisphereLight){let K=t.get(C);K.skyColor.copy(C.color).multiplyScalar(X*D),K.groundColor.copy(C.groundColor).multiplyScalar(X*D),i.hemi[x]=K,x++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;L.directionalLength===p&&L.pointLength===g&&L.spotLength===v&&L.rectAreaLength===f&&L.hemiLength===x&&L.numDirectionalShadows===_&&L.numPointShadows===m&&L.numSpotShadows===y&&L.numSpotMaps===M&&L.numLightProbes===E||(i.directional.length=p,i.spot.length=v,i.rectArea.length=f,i.point.length=g,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=f,L.hemiLength=x,L.numDirectionalShadows=_,L.numPointShadows=m,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=E,i.version=Ld++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,g=0,v=c.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){let _=l[f];if(_.isDirectionalLight){let m=i.directional[h];m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(v),h++}else if(_.isSpotLight){let m=i.spot[d];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(v),m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(v),d++}else if(_.isRectAreaLight){let m=i.rectArea[p];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(v),o.identity(),a.copy(_.matrixWorld),a.premultiply(v),o.extractRotation(a),m.halfWidth.set(.5*_.width,0,0),m.halfHeight.set(0,.5*_.height,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let m=i.point[u];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let m=i.hemi[g];m.direction.setFromMatrixPosition(_.matrixWorld),m.direction.transformDirection(v),g++}}},state:i}}function Hc(r,e){let t=new Ud(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function Dd(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new Hc(r,e),t.set(n,[a])):i>=s.length?(a=new Hc(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var To=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ao=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nd(r,e,t){let n=new qi,i=new ce,s=new ce,a=new nt,o=new To({depthPacking:3201}),l=new Ao,c={},h=t.maxTextureSize,u={[qn]:Tt,[Tt]:qn,2:2},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new H(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let x=this.type;function _(b,E){let D=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Cn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,D,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,D,p,v,null)}function m(b,E,D,L){let z=null,W=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(W!==void 0)z=W;else if(z=D.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let C=z.uuid,V=E.uuid,X=c[C];X===void 0&&(X={},c[C]=X);let re=X[V];re===void 0&&(re=z.clone(),X[V]=re,E.addEventListener("dispose",M)),z=re}return z.visible=E.visible,z.wireframe=E.wireframe,z.side=L===Tn?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],z.alphaMap=E.alphaMap,z.alphaTest=E.alphaTest,z.map=E.map,z.clipShadows=E.clipShadows,z.clippingPlanes=E.clippingPlanes,z.clipIntersection=E.clipIntersection,z.displacementMap=E.displacementMap,z.displacementScale=E.displacementScale,z.displacementBias=E.displacementBias,z.wireframeLinewidth=E.wireframeLinewidth,z.linewidth=E.linewidth,D.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(r.properties.get(z).light=D),z}function y(b,E,D,L,z){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&z===Tn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let C=e.update(b),V=b.material;if(Array.isArray(V)){let X=C.groups;for(let re=0,pe=X.length;re<pe;re++){let K=X[re],G=V[K.materialIndex];if(G&&G.visible){let j=m(b,G,L,z);b.onBeforeShadow(r,b,E,D,C,j,K),r.renderBufferDirect(D,null,C,j,b,K),b.onAfterShadow(r,b,E,D,C,j,K)}}}else if(V.visible){let X=m(b,V,L,z);b.onBeforeShadow(r,b,E,D,C,X,null),r.renderBufferDirect(D,null,C,X,b,null),b.onAfterShadow(r,b,E,D,C,X,null)}}let W=b.children;for(let C=0,V=W.length;C<V;C++)y(W[C],E,D,L,z)}function M(b){b.target.removeEventListener("dispose",M);for(let E in c){let D=c[E],L=b.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}this.render=function(b,E,D){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let L=r.getRenderTarget(),z=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),C=r.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let V=x!==Tn&&this.type===Tn,X=x===Tn&&this.type!==Tn;for(let re=0,pe=b.length;re<pe;re++){let K=b[re],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let j=G.getFrameExtents();if(i.multiply(j),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/j.x),i.x=s.x*j.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/j.y),i.y=s.y*j.y,G.mapSize.y=s.y)),G.map===null||V===!0||X===!0){let Z=this.type!==Tn?{minFilter:Ft,magFilter:Ft}:{};G.map!==null&&G.map.dispose(),G.map=new Cn(i.x,i.y,Z),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let B=G.getViewportCount();for(let Z=0;Z<B;Z++){let me=G.getViewport(Z);a.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),C.viewport(a),G.updateMatrices(K,Z),n=G.getFrustum(),y(E,D,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Tn&&_(G,D),G.needsUpdate=!1}x=this.type,f.needsUpdate=!1,r.setRenderTarget(L,z,W)}}function Od(r,e,t){let n=t.isWebGL2,i=new function(){let S=!1,ne=new nt,$=null,J=new nt(0,0,0,0);return{setMask:function(oe){$===oe||S||(r.colorMask(oe,oe,oe,oe),$=oe)},setLocked:function(oe){S=oe},setClear:function(oe,fe,_e,Se,Re){Re===!0&&(oe*=Se,fe*=Se,_e*=Se),ne.set(oe,fe,_e,Se),J.equals(ne)===!1&&(r.clearColor(oe,fe,_e,Se),J.copy(ne))},reset:function(){S=!1,$=null,J.set(-1,0,0,0)}}},s=new function(){let S=!1,ne=null,$=null,J=null;return{setTest:function(oe){oe?te(r.DEPTH_TEST):I(r.DEPTH_TEST)},setMask:function(oe){ne===oe||S||(r.depthMask(oe),ne=oe)},setFunc:function(oe){if($!==oe){switch(oe){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}$=oe}},setLocked:function(oe){S=oe},setClear:function(oe){J!==oe&&(r.clearDepth(oe),J=oe)},reset:function(){S=!1,ne=null,$=null,J=null}}},a=new function(){let S=!1,ne=null,$=null,J=null,oe=null,fe=null,_e=null,Se=null,Re=null;return{setTest:function(Ee){S||(Ee?te(r.STENCIL_TEST):I(r.STENCIL_TEST))},setMask:function(Ee){ne===Ee||S||(r.stencilMask(Ee),ne=Ee)},setFunc:function(Ee,we,Ue){$===Ee&&J===we&&oe===Ue||(r.stencilFunc(Ee,we,Ue),$=Ee,J=we,oe=Ue)},setOp:function(Ee,we,Ue){fe===Ee&&_e===we&&Se===Ue||(r.stencilOp(Ee,we,Ue),fe=Ee,_e=we,Se=Ue)},setLocked:function(Ee){S=Ee},setClear:function(Ee){Re!==Ee&&(r.clearStencil(Ee),Re=Ee)},reset:function(){S=!1,ne=null,$=null,J=null,oe=null,fe=null,_e=null,Se=null,Re=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,f=null,x=null,_=null,m=null,y=null,M=null,b=new Te(0,0,0),E=0,D=!1,L=null,z=null,W=null,C=null,V=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,pe=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(K)[1]),re=pe>=1):K.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),re=pe>=2);let G=null,j={},B=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),me=new nt().fromArray(B),w=new nt().fromArray(Z);function T(S,ne,$,J){let oe=new Uint8Array(4),fe=r.createTexture();r.bindTexture(S,fe),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _e=0;_e<$;_e++)!n||S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY?r.texImage2D(ne+_e,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,oe):r.texImage3D(ne,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,oe);return fe}let k={};function te(S){c[S]!==!0&&(r.enable(S),c[S]=!0)}function I(S){c[S]!==!1&&(r.disable(S),c[S]=!1)}k[r.TEXTURE_2D]=T(r.TEXTURE_2D,r.TEXTURE_2D,1),k[r.TEXTURE_CUBE_MAP]=T(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(k[r.TEXTURE_2D_ARRAY]=T(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),k[r.TEXTURE_3D]=T(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),te(r.DEPTH_TEST),s.setFunc(3),q(!1),se(1),te(r.CULL_FACE),F(0);let Q={[ii]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)Q[103]=r.MIN,Q[104]=r.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(Q[103]=S.MIN_EXT,Q[104]=S.MAX_EXT)}let O={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[ao]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[oo]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function F(S,ne,$,J,oe,fe,_e,Se,Re,Ee){if(S!==0){if(g===!1&&(te(r.BLEND),g=!0),S===5)oe=oe||ne,fe=fe||$,_e=_e||J,ne===f&&oe===m||(r.blendEquationSeparate(Q[ne],Q[oe]),f=ne,m=oe),$===x&&J===_&&fe===y&&_e===M||(r.blendFuncSeparate(O[$],O[J],O[fe],O[_e]),x=$,_=J,y=fe,M=_e),Se.equals(b)!==!1&&Re===E||(r.blendColor(Se.r,Se.g,Se.b,Re),b.copy(Se),E=Re),v=S,D=!1;else if(S!==v||Ee!==D){if(f===ii&&m===ii||(r.blendEquation(r.FUNC_ADD),f=ii,m=ii),Ee)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}x=null,_=null,y=null,M=null,b.set(0,0,0),E=0,v=S,D=Ee}}else g===!0&&(I(r.BLEND),g=!1)}function q(S){L!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),L=S)}function se(S){S!==0?(te(r.CULL_FACE),S!==z&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):I(r.CULL_FACE),z=S}function Y(S,ne,$){S?(te(r.POLYGON_OFFSET_FILL),C===ne&&V===$||(r.polygonOffset(ne,$),C=ne,V=$)):I(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:te,disable:I,bindFramebuffer:function(S,ne){return h[S]!==ne&&(r.bindFramebuffer(S,ne),h[S]=ne,n&&(S===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ne),S===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ne)),!0)},drawBuffers:function(S,ne){let $=d,J=!1;if(S)if($=u.get(ne),$===void 0&&($=[],u.set(ne,$)),S.isWebGLMultipleRenderTargets){let oe=S.texture;if($.length!==oe.length||$[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,_e=oe.length;fe<_e;fe++)$[fe]=r.COLOR_ATTACHMENT0+fe;$.length=oe.length,J=!0}}else $[0]!==r.COLOR_ATTACHMENT0&&($[0]=r.COLOR_ATTACHMENT0,J=!0);else $[0]!==r.BACK&&($[0]=r.BACK,J=!0);J&&(t.isWebGL2?r.drawBuffers($):e.get("WEBGL_draw_buffers").drawBuffersWEBGL($))},useProgram:function(S){return p!==S&&(r.useProgram(S),p=S,!0)},setBlending:F,setMaterial:function(S,ne){S.side===2?I(r.CULL_FACE):te(r.CULL_FACE);let $=S.side===Tt;ne&&($=!$),q($),S.blending===1&&S.transparent===!1?F(0):F(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),s.setFunc(S.depthFunc),s.setTest(S.depthTest),s.setMask(S.depthWrite),i.setMask(S.colorWrite);let J=S.stencilWrite;a.setTest(J),J&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),Y(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?te(r.SAMPLE_ALPHA_TO_COVERAGE):I(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:q,setCullFace:se,setLineWidth:function(S){S!==W&&(re&&r.lineWidth(S),W=S)},setPolygonOffset:Y,setScissorTest:function(S){S?te(r.SCISSOR_TEST):I(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+X-1),G!==S&&(r.activeTexture(S),G=S)},bindTexture:function(S,ne,$){$===void 0&&($=G===null?r.TEXTURE0+X-1:G);let J=j[$];J===void 0&&(J={type:void 0,texture:void 0},j[$]=J),J.type===S&&J.texture===ne||(G!==$&&(r.activeTexture($),G=$),r.bindTexture(S,ne||k[S]),J.type=S,J.texture=ne)},unbindTexture:function(){let S=j[G];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,ne){let $=l.get(ne);$===void 0&&($=new WeakMap,l.set(ne,$));let J=$.get(S);J===void 0&&(J=r.getUniformBlockIndex(ne,S.name),$.set(S,J))},uniformBlockBinding:function(S,ne){let $=l.get(ne).get(S);o.get(ne)!==$&&(r.uniformBlockBinding(ne,$,S.__bindingPointIndex),o.set(ne,$))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){me.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),me.copy(S))},viewport:function(S){w.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),w.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},G=null,j={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,f=null,x=null,_=null,m=null,y=null,M=null,b=new Te(0,0,0),E=0,D=!1,L=null,z=null,W=null,C=null,V=null,me.set(0,0,r.canvas.width,r.canvas.height),w.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function Bd(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,T){return p?new OffscreenCanvas(w,T):Ls("canvas")}function v(w,T,k,te){let I=1;if((w.width>te||w.height>te)&&(I=te/Math.max(w.width,w.height)),I<1||T===!0){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let Q=T?Ps:Math.floor,O=Q(I*w.width),F=Q(I*w.height);u===void 0&&(u=g(O,F));let q=k?g(O,F):u;return q.width=O,q.height=F,q.getContext("2d").drawImage(w,0,0,O,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+O+"x"+F+")."),q}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w}return w}function f(w){return fo(w.width)&&fo(w.height)}function x(w,T){return w.generateMipmaps&&T&&w.minFilter!==Ft&&w.minFilter!==kt}function _(w){r.generateMipmap(w)}function m(w,T,k,te,I=!1){if(o===!1)return T;if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=T;if(T===r.RED&&(k===r.FLOAT&&(Q=r.R32F),k===r.HALF_FLOAT&&(Q=r.R16F),k===r.UNSIGNED_BYTE&&(Q=r.R8)),T===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(Q=r.R8UI),k===r.UNSIGNED_SHORT&&(Q=r.R16UI),k===r.UNSIGNED_INT&&(Q=r.R32UI),k===r.BYTE&&(Q=r.R8I),k===r.SHORT&&(Q=r.R16I),k===r.INT&&(Q=r.R32I)),T===r.RG&&(k===r.FLOAT&&(Q=r.RG32F),k===r.HALF_FLOAT&&(Q=r.RG16F),k===r.UNSIGNED_BYTE&&(Q=r.RG8)),T===r.RGBA){let O=I?Ts:Qe.getTransfer(te);k===r.FLOAT&&(Q=r.RGBA32F),k===r.HALF_FLOAT&&(Q=r.RGBA16F),k===r.UNSIGNED_BYTE&&(Q=O===at?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return Q!==r.R16F&&Q!==r.R32F&&Q!==r.RG16F&&Q!==r.RG32F&&Q!==r.RGBA16F&&Q!==r.RGBA32F||e.get("EXT_color_buffer_float"),Q}function y(w,T,k){return x(w,k)===!0||w.isFramebufferTexture&&w.minFilter!==Ft&&w.minFilter!==kt?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function M(w){return w===Ft||w===Tl||w===Ea?r.NEAREST:r.LINEAR}function b(w){let T=w.target;T.removeEventListener("dispose",b),(function(k){let te=n.get(k);if(te.__webglInit===void 0)return;let I=k.source,Q=d.get(I);if(Q){let O=Q[te.__cacheKey];O.usedTimes--,O.usedTimes===0&&D(k),Object.keys(Q).length===0&&d.delete(I)}n.remove(k)})(T),T.isVideoTexture&&h.delete(T)}function E(w){let T=w.target;T.removeEventListener("dispose",E),(function(k){let te=k.texture,I=n.get(k),Q=n.get(te);if(Q.__webglTexture!==void 0&&(r.deleteTexture(Q.__webglTexture),a.memory.textures--),k.depthTexture&&k.depthTexture.dispose(),k.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(I.__webglFramebuffer[O]))for(let F=0;F<I.__webglFramebuffer[O].length;F++)r.deleteFramebuffer(I.__webglFramebuffer[O][F]);else r.deleteFramebuffer(I.__webglFramebuffer[O]);I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer[O])}else{if(Array.isArray(I.__webglFramebuffer))for(let O=0;O<I.__webglFramebuffer.length;O++)r.deleteFramebuffer(I.__webglFramebuffer[O]);else r.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&r.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let O=0;O<I.__webglColorRenderbuffer.length;O++)I.__webglColorRenderbuffer[O]&&r.deleteRenderbuffer(I.__webglColorRenderbuffer[O]);I.__webglDepthRenderbuffer&&r.deleteRenderbuffer(I.__webglDepthRenderbuffer)}if(k.isWebGLMultipleRenderTargets)for(let O=0,F=te.length;O<F;O++){let q=n.get(te[O]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(te[O])}n.remove(te),n.remove(k)})(T)}function D(w){let T=n.get(w);r.deleteTexture(T.__webglTexture);let k=w.source;delete d.get(k)[T.__cacheKey],a.memory.textures--}let L=0;function z(w,T){let k=n.get(w);if(w.isVideoTexture&&(function(te){let I=a.render.frame;h.get(te)!==I&&(h.set(te,I),te.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let te=w.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(te.complete!==!1)return void pe(k,w,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+T)}let W={[Vi]:r.REPEAT,[An]:r.CLAMP_TO_EDGE,[ho]:r.MIRRORED_REPEAT},C={[Ft]:r.NEAREST,[Tl]:r.NEAREST_MIPMAP_NEAREST,[Ea]:r.NEAREST_MIPMAP_LINEAR,[kt]:r.LINEAR,[$h]:r.LINEAR_MIPMAP_NEAREST,[Es]:r.LINEAR_MIPMAP_LINEAR},V={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function X(w,T,k){if(k?(r.texParameteri(w,r.TEXTURE_WRAP_S,W[T.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,W[T.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,W[T.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,C[T.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,C[T.minFilter])):(r.texParameteri(w,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(w,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),T.wrapS===An&&T.wrapT===An||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(w,r.TEXTURE_MAG_FILTER,M(T.magFilter)),r.texParameteri(w,r.TEXTURE_MIN_FILTER,M(T.minFilter)),T.minFilter!==Ft&&T.minFilter!==kt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,V[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let te=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===Ft||T.minFilter!==Ea&&T.minFilter!==Es||T.type===Vn&&e.has("OES_texture_float_linear")===!1||o===!1&&T.type===_r&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(r.texParameterf(w,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function re(w,T){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",b));let te=T.source,I=d.get(te);I===void 0&&(I={},d.set(te,I));let Q=(function(O){let F=[];return F.push(O.wrapS),F.push(O.wrapT),F.push(O.wrapR||0),F.push(O.magFilter),F.push(O.minFilter),F.push(O.anisotropy),F.push(O.internalFormat),F.push(O.format),F.push(O.type),F.push(O.generateMipmaps),F.push(O.premultiplyAlpha),F.push(O.flipY),F.push(O.unpackAlignment),F.push(O.colorSpace),F.join()})(T);if(Q!==w.__cacheKey){I[Q]===void 0&&(I[Q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),I[Q].usedTimes++;let O=I[w.__cacheKey];O!==void 0&&(I[w.__cacheKey].usedTimes--,O.usedTimes===0&&D(T)),w.__cacheKey=Q,w.__webglTexture=I[Q].texture}return k}function pe(w,T,k){let te=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=r.TEXTURE_3D);let I=re(w,T),Q=T.source;t.bindTexture(te,w.__webglTexture,r.TEXTURE0+k);let O=n.get(Q);if(Q.version!==O.__version||I===!0){t.activeTexture(r.TEXTURE0+k);let F=Qe.getPrimaries(Qe.workingColorSpace),q=T.colorSpace===dn?null:Qe.getPrimaries(T.colorSpace),se=T.colorSpace===dn||F===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Y=(function(we){return!o&&(we.wrapS!==An||we.wrapT!==An||we.minFilter!==Ft&&we.minFilter!==kt)})(T)&&f(T.image)===!1,S=v(T.image,Y,!1,i.maxTextureSize);S=me(T,S);let ne=f(S)||o,$=s.convert(T.format,T.colorSpace),J,oe=s.convert(T.type),fe=m(T.internalFormat,$,oe,T.colorSpace,T.isVideoTexture);X(te,T,ne);let _e=T.mipmaps,Se=o&&T.isVideoTexture!==!0&&fe!==uh,Re=O.__version===void 0||I===!0,Ee=y(T,S,ne);if(T.isDepthTexture)fe=r.DEPTH_COMPONENT,o?fe=T.type===Vn?r.DEPTH_COMPONENT32F:T.type===kn?r.DEPTH_COMPONENT24:T.type===oi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:T.type===Vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===li&&fe===r.DEPTH_COMPONENT&&T.type!==ul&&T.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=kn,oe=s.convert(T.type)),T.format===Wi&&fe===r.DEPTH_COMPONENT&&(fe=r.DEPTH_STENCIL,T.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=oi,oe=s.convert(T.type))),Re&&(Se?t.texStorage2D(r.TEXTURE_2D,1,fe,S.width,S.height):t.texImage2D(r.TEXTURE_2D,0,fe,S.width,S.height,0,$,oe,null));else if(T.isDataTexture)if(_e.length>0&&ne){Se&&Re&&t.texStorage2D(r.TEXTURE_2D,Ee,fe,_e[0].width,_e[0].height);for(let we=0,Ue=_e.length;we<Ue;we++)J=_e[we],Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,J.width,J.height,$,oe,J.data):t.texImage2D(r.TEXTURE_2D,we,fe,J.width,J.height,0,$,oe,J.data);T.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(r.TEXTURE_2D,Ee,fe,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,$,oe,S.data)):t.texImage2D(r.TEXTURE_2D,0,fe,S.width,S.height,0,$,oe,S.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ee,fe,_e[0].width,_e[0].height,S.depth);for(let we=0,Ue=_e.length;we<Ue;we++)J=_e[we],T.format!==un?$!==null?Se?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,J.width,J.height,S.depth,$,J.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,fe,J.width,J.height,S.depth,0,J.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,J.width,J.height,S.depth,$,oe,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,fe,J.width,J.height,S.depth,0,$,oe,J.data)}else{Se&&Re&&t.texStorage2D(r.TEXTURE_2D,Ee,fe,_e[0].width,_e[0].height);for(let we=0,Ue=_e.length;we<Ue;we++)J=_e[we],T.format!==un?$!==null?Se?t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,J.width,J.height,$,J.data):t.compressedTexImage2D(r.TEXTURE_2D,we,fe,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,J.width,J.height,$,oe,J.data):t.texImage2D(r.TEXTURE_2D,we,fe,J.width,J.height,0,$,oe,J.data)}else if(T.isDataArrayTexture)Se?(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ee,fe,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,$,oe,S.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,fe,S.width,S.height,S.depth,0,$,oe,S.data);else if(T.isData3DTexture)Se?(Re&&t.texStorage3D(r.TEXTURE_3D,Ee,fe,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,$,oe,S.data)):t.texImage3D(r.TEXTURE_3D,0,fe,S.width,S.height,S.depth,0,$,oe,S.data);else if(T.isFramebufferTexture){if(Re)if(Se)t.texStorage2D(r.TEXTURE_2D,Ee,fe,S.width,S.height);else{let we=S.width,Ue=S.height;for(let lt=0;lt<Ee;lt++)t.texImage2D(r.TEXTURE_2D,lt,fe,we,Ue,0,$,oe,null),we>>=1,Ue>>=1}}else if(_e.length>0&&ne){Se&&Re&&t.texStorage2D(r.TEXTURE_2D,Ee,fe,_e[0].width,_e[0].height);for(let we=0,Ue=_e.length;we<Ue;we++)J=_e[we],Se?t.texSubImage2D(r.TEXTURE_2D,we,0,0,$,oe,J):t.texImage2D(r.TEXTURE_2D,we,fe,$,oe,J);T.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(r.TEXTURE_2D,Ee,fe,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,$,oe,S)):t.texImage2D(r.TEXTURE_2D,0,fe,$,oe,S);x(T,ne)&&_(te),O.__version=Q.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function K(w,T,k,te,I,Q){let O=s.convert(k.format,k.colorSpace),F=s.convert(k.type),q=m(k.internalFormat,O,F,k.colorSpace);if(!n.get(T).__hasExternalTextures){let se=Math.max(1,T.width>>Q),Y=Math.max(1,T.height>>Q);I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?t.texImage3D(I,Q,q,se,Y,T.depth,0,O,F,null):t.texImage2D(I,Q,q,se,Y,0,O,F,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),Z(T)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,I,n.get(k).__webglTexture,0,B(T)):(I===r.TEXTURE_2D||I>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,te,I,n.get(k).__webglTexture,Q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function G(w,T,k){if(r.bindRenderbuffer(r.RENDERBUFFER,w),T.depthBuffer&&!T.stencilBuffer){let te=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(k||Z(T)){let I=T.depthTexture;I&&I.isDepthTexture&&(I.type===Vn?te=r.DEPTH_COMPONENT32F:I.type===kn&&(te=r.DEPTH_COMPONENT24));let Q=B(T);Z(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,te,T.width,T.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,te,T.width,T.height)}else r.renderbufferStorage(r.RENDERBUFFER,te,T.width,T.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,w)}else if(T.depthBuffer&&T.stencilBuffer){let te=B(T);k&&Z(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,r.DEPTH24_STENCIL8,T.width,T.height):Z(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,r.DEPTH24_STENCIL8,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,w)}else{let te=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let I=0;I<te.length;I++){let Q=te[I],O=s.convert(Q.format,Q.colorSpace),F=s.convert(Q.type),q=m(Q.internalFormat,O,F,Q.colorSpace),se=B(T);k&&Z(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,se,q,T.width,T.height):Z(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,q,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,q,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function j(w){let T=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");(function(te,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,te),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(I.depthTexture).__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),z(I.depthTexture,0);let Q=n.get(I.depthTexture).__webglTexture,O=B(I);if(I.depthTexture.format===li)Z(I)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else{if(I.depthTexture.format!==Wi)throw new Error("Unknown depthTexture format");Z(I)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0)}})(T.__webglFramebuffer,w)}else if(k){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]=r.createRenderbuffer(),G(T.__webglDepthbuffer[te],w,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=r.createRenderbuffer(),G(T.__webglDepthbuffer,w,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function B(w){return Math.min(i.maxSamples,w.samples)}function Z(w){let T=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(w,T){let k=w.colorSpace,te=w.format,I=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===po||k!==Rn&&k!==dn&&(Qe.getTransfer(k)===at?o===!1?e.has("EXT_sRGB")===!0&&te===un?(w.format=po,w.minFilter=kt,w.generateMipmaps=!1):T=Is.sRGBToLinear(T):te===un&&I===ai||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}this.allocateTextureUnit=function(){let w=L;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),L+=1,w},this.resetTextureUnits=function(){L=0},this.setTexture2D=z,this.setTexture2DArray=function(w,T){let k=n.get(w);w.version>0&&k.__version!==w.version?pe(k,w,T):t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+T)},this.setTexture3D=function(w,T){let k=n.get(w);w.version>0&&k.__version!==w.version?pe(k,w,T):t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+T)},this.setTextureCube=function(w,T){let k=n.get(w);w.version>0&&k.__version!==w.version?(function(te,I,Q){if(I.image.length!==6)return;let O=re(te,I),F=I.source;t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture,r.TEXTURE0+Q);let q=n.get(F);if(F.version!==q.__version||O===!0){t.activeTexture(r.TEXTURE0+Q);let se=Qe.getPrimaries(Qe.workingColorSpace),Y=I.colorSpace===dn?null:Qe.getPrimaries(I.colorSpace),S=I.colorSpace===dn||se===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let ne=I.isCompressedTexture||I.image[0].isCompressedTexture,$=I.image[0]&&I.image[0].isDataTexture,J=[];for(let Ae=0;Ae<6;Ae++)J[Ae]=ne||$?$?I.image[Ae].image:I.image[Ae]:v(I.image[Ae],!1,!0,i.maxCubemapSize),J[Ae]=me(I,J[Ae]);let oe=J[0],fe=f(oe)||o,_e=s.convert(I.format,I.colorSpace),Se=s.convert(I.type),Re=m(I.internalFormat,_e,Se,I.colorSpace),Ee=o&&I.isVideoTexture!==!0,we=q.__version===void 0||O===!0,Ue,lt=y(I,oe,fe);if(X(r.TEXTURE_CUBE_MAP,I,fe),ne){Ee&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Re,oe.width,oe.height);for(let Ae=0;Ae<6;Ae++){Ue=J[Ae].mipmaps;for(let Fe=0;Fe<Ue.length;Fe++){let Ne=Ue[Fe];I.format!==un?_e!==null?Ee?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe,0,0,Ne.width,Ne.height,_e,Ne.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe,Re,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe,0,0,Ne.width,Ne.height,_e,Se,Ne.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe,Re,Ne.width,Ne.height,0,_e,Se,Ne.data)}}}else{Ue=I.mipmaps,Ee&&we&&(Ue.length>0&&lt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Re,J[0].width,J[0].height));for(let Ae=0;Ae<6;Ae++)if($){Ee?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,J[Ae].width,J[Ae].height,_e,Se,J[Ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Re,J[Ae].width,J[Ae].height,0,_e,Se,J[Ae].data);for(let Fe=0;Fe<Ue.length;Fe++){let Ne=Ue[Fe].image[Ae].image;Ee?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe+1,0,0,Ne.width,Ne.height,_e,Se,Ne.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe+1,Re,Ne.width,Ne.height,0,_e,Se,Ne.data)}}else{Ee?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,_e,Se,J[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Re,_e,Se,J[Ae]);for(let Fe=0;Fe<Ue.length;Fe++){let Ne=Ue[Fe];Ee?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe+1,0,0,_e,Se,Ne.image[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe+1,Re,_e,Se,Ne.image[Ae])}}}x(I,fe)&&_(r.TEXTURE_CUBE_MAP),q.__version=F.version,I.onUpdate&&I.onUpdate(I)}te.__version=I.version})(k,w,T):t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+T)},this.rebindTextures=function(w,T,k){let te=n.get(w);T!==void 0&&K(te.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&j(w)},this.setupRenderTarget=function(w){let T=w.texture,k=n.get(w),te=n.get(T);w.addEventListener("dispose",E),w.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture()),te.__version=T.version,a.memory.textures++);let I=w.isWebGLCubeRenderTarget===!0,Q=w.isWebGLMultipleRenderTargets===!0,O=f(w)||o;if(I){k.__webglFramebuffer=[];for(let F=0;F<6;F++)if(o&&T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[F]=[];for(let q=0;q<T.mipmaps.length;q++)k.__webglFramebuffer[F][q]=r.createFramebuffer()}else k.__webglFramebuffer[F]=r.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let F=0;F<T.mipmaps.length;F++)k.__webglFramebuffer[F]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(Q)if(i.drawBuffers){let F=w.texture;for(let q=0,se=F.length;q<se;q++){let Y=n.get(F[q]);Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Z(w)===!1){let F=Q?T:[T];k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<F.length;q++){let se=F[q];k.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let Y=s.convert(se.format,se.colorSpace),S=s.convert(se.type),ne=m(se.internalFormat,Y,S,se.colorSpace,w.isXRRenderTarget===!0),$=B(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,ne,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,k.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),G(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(I){t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture),X(r.TEXTURE_CUBE_MAP,T,O);for(let F=0;F<6;F++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)K(k.__webglFramebuffer[F][q],w,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,q);else K(k.__webglFramebuffer[F],w,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);x(T,O)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let F=w.texture;for(let q=0,se=F.length;q<se;q++){let Y=F[q],S=n.get(Y);t.bindTexture(r.TEXTURE_2D,S.__webglTexture),X(r.TEXTURE_2D,Y,O),K(k.__webglFramebuffer,w,Y,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,0),x(Y,O)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let F=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?F=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(F,te.__webglTexture),X(F,T,O),o&&T.mipmaps&&T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)K(k.__webglFramebuffer[q],w,T,r.COLOR_ATTACHMENT0,F,q);else K(k.__webglFramebuffer,w,T,r.COLOR_ATTACHMENT0,F,0);x(T,O)&&_(F),t.unbindTexture()}w.depthBuffer&&j(w)},this.updateRenderTargetMipmap=function(w){let T=f(w)||o,k=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let te=0,I=k.length;te<I;te++){let Q=k[te];if(x(Q,T)){let O=w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,F=n.get(Q).__webglTexture;t.bindTexture(O,F),_(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(o&&w.samples>0&&Z(w)===!1){let T=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],k=w.width,te=w.height,I=r.COLOR_BUFFER_BIT,Q=[],O=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=n.get(w),q=w.isWebGLMultipleRenderTargets===!0;if(q)for(let se=0;se<T.length;se++)t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let se=0;se<T.length;se++){Q.push(r.COLOR_ATTACHMENT0+se),w.depthBuffer&&Q.push(O);let Y=F.__ignoreDepthValues!==void 0&&F.__ignoreDepthValues;if(Y===!1&&(w.depthBuffer&&(I|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&(I|=r.STENCIL_BUFFER_BIT)),q&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,F.__webglColorRenderbuffer[se]),Y===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[O]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[O])),q){let S=n.get(T[se]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,S,0)}r.blitFramebuffer(0,0,k,te,0,0,k,te,I,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let se=0;se<T.length;se++){t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.RENDERBUFFER,F.__webglColorRenderbuffer[se]);let Y=n.get(T[se]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,F.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.TEXTURE_2D,Y,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Z}function Fd(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=Qe.getTransfer(s);if(i===ai)return r.UNSIGNED_BYTE;if(i===sh)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ah)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===ul)return r.UNSIGNED_SHORT;if(i===rh)return r.INT;if(i===kn)return r.UNSIGNED_INT;if(i===Vn)return r.FLOAT;if(i===_r)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===un)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===li)return r.DEPTH_COMPONENT;if(i===Wi)return r.DEPTH_STENCIL;if(i===po)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===lh)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===ch)return r.RG_INTEGER;if(i===hh)return r.RGBA_INTEGER;if(i===Sa||i===wa||i===Ta||i===Aa)if(o===at){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===Sa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===Sa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Al||i===Rl||i===Cl||i===Pl){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===uh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Ll||i===Il){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Ll)return o===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Il)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===Ul||i===Dl||i===Nl||i===Ol||i===Bl||i===Fl||i===Hl||i===zl||i===Gl||i===kl||i===Vl||i===Wl||i===Xl||i===jl){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===Ul)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Ra||i===ql||i===Yl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===Ra)return o===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ql)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===$l||i===Zl||i===Jl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===Ra)return a.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===oi?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var Ro=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},We=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hd={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),x=this._getHandJoint(c,v);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Co=class extends fn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=t.getContextAttributes(),f=null,x=null,_=[],m=[],y=new ce,M=null,b=new It;b.layers.enable(1),b.viewport=new nt;let E=new It;E.layers.enable(2),E.viewport=new nt;let D=[b,E],L=new Ro;L.layers.enable(1),L.layers.enable(2);let z=null,W=null;function C(B){let Z=m.indexOf(B.inputSource);if(Z===-1)return;let me=_[Z];me!==void 0&&(me.update(B.inputSource,B.frame,c||a),me.dispatchEvent({type:B.type,data:B.inputSource}))}function V(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",X);for(let B=0;B<_.length;B++){let Z=m[B];Z!==null&&(m[B]=null,_[B].disconnect(Z))}z=null,W=null,e.setRenderTarget(f),p=null,d=null,u=null,i=null,x=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}function X(B){for(let Z=0;Z<B.removed.length;Z++){let me=B.removed[Z],w=m.indexOf(me);w>=0&&(m[w]=null,_[w].disconnect(me))}for(let Z=0;Z<B.added.length;Z++){let me=B.added[Z],w=m.indexOf(me);if(w===-1){for(let k=0;k<_.length;k++){if(k>=m.length){m.push(me),w=k;break}if(m[k]===null){m[k]=me,w=k;break}}if(w===-1)break}let T=_[w];T&&T.connect(me)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=_[B];return Z===void 0&&(Z=new mr,_[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=_[B];return Z===void 0&&(Z=new mr,_[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=_[B];return Z===void 0&&(Z=new mr,_[B]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",V),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:i.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Cn(p.framebufferWidth,p.framebufferHeight,{format:un,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Z=null,me=null,w=null;v.depth&&(w=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=v.stencil?Wi:li,me=v.stencil?oi:kn);let T={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(T),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Cn(d.textureWidth,d.textureHeight,{format:un,type:ai,depthTexture:new Gs(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),j.setContext(i),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let re=new A,pe=new A;function K(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;L.near=E.near=b.near=B.near,L.far=E.far=b.far=B.far,z===L.near&&W===L.far||(i.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,W=L.far);let Z=B.parent,me=L.cameras;K(L,Z);for(let w=0;w<me.length;w++)K(me[w],Z);me.length===2?(function(w,T,k){re.setFromMatrixPosition(T.matrixWorld),pe.setFromMatrixPosition(k.matrixWorld);let te=re.distanceTo(pe),I=T.projectionMatrix.elements,Q=k.projectionMatrix.elements,O=I[14]/(I[10]-1),F=I[14]/(I[10]+1),q=(I[9]+1)/I[5],se=(I[9]-1)/I[5],Y=(I[8]-1)/I[0],S=(Q[8]+1)/Q[0],ne=O*Y,$=O*S,J=te/(-Y+S),oe=J*-Y;T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(oe),w.translateZ(J),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();let fe=O+J,_e=F+J,Se=ne-oe,Re=$+(te-oe),Ee=q*F/_e*fe,we=se*F/_e*fe;w.projectionMatrix.makePerspective(Se,Re,Ee,we,fe,_e),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()})(L,b,E):L.projectionMatrix.copy(b.projectionMatrix),(function(w,T,k){k===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(k.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*yr*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(B,L,Z)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)};let G=null,j=new gh;j.setAnimationLoop((function(B,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let w=!1;me.length!==L.cameras.length&&(L.cameras.length=0,w=!0);for(let T=0;T<me.length;T++){let k=me[T],te=null;if(p!==null)te=p.getViewport(k);else{let Q=u.getViewSubImage(d,k);te=Q.viewport,T===0&&(e.setRenderTargetTextures(x,Q.colorTexture,d.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(x))}let I=D[T];I===void 0&&(I=new It,I.layers.enable(T),I.viewport=new nt,D[T]=I),I.matrix.fromArray(k.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(k.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(te.x,te.y,te.width,te.height),T===0&&(L.matrix.copy(I.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),w===!0&&L.cameras.push(I)}}for(let me=0;me<_.length;me++){let w=m[me],T=_[me];w!==null&&T!==void 0&&T.update(w,Z,c||a)}G&&G(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null})),this.setAnimationLoop=function(B){G=B},this.dispose=function(){}}};function zd(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Tt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Tt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,fh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Gd(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,g){let v=u.value,f=d+"_"+p;if(g[f]===void 0)return g[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let x=g[f];if(typeof v=="number"||typeof v=="boolean"){if(x!==v)return g[f]=v,!0}else if(x.equals(v)===!1)return x.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let x=f.uniforms,_=0,m=16;for(let M=0,b=x.length;M<b;M++){let E=Array.isArray(x[M])?x[M]:[x[M]];for(let D=0,L=E.length;D<L;D++){let z=E[D],W=Array.isArray(z.value)?z.value:[z.value];for(let C=0,V=W.length;C<V;C++){let X=c(W[C]),re=_%m;re!==0&&m-re<X.boundary&&(_+=m-re),z.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=X.storage}}}let y=_%m;y>0&&(_+=m-y),f.__size=_,f.__cache={}})(u),p=(function(f){let x=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=x;let _=r.createBuffer(),m=f.__size,y=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,m,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,_),_})(u),i[u.id]=p,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let v=e.render.frame;s[u.id]!==v&&((function(f){let x=i[f.id],_=f.uniforms,m=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let y=0,M=_.length;y<M;y++){let b=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,D=b.length;E<D;E++){let L=b[E];if(l(L,y,E,m)===!0){let z=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],C=0;for(let V=0;V<W.length;V++){let X=W[V],re=c(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,z+C,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,C),C+=re.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var br=class{constructor(e={}){let{canvas:t=Zh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),g=new Int32Array(4),v=null,f=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this._useLegacyLights=!1,this.toneMapping=Xn,this.toneMappingExposure=1;let m=this,y=!1,M=0,b=0,E=null,D=-1,L=null,z=new nt,W=new nt,C=null,V=new Te(0),X=0,re=t.width,pe=t.height,K=1,G=null,j=null,B=new nt(0,0,re,pe),Z=new nt(0,0,re,pe),me=!1,w=new qi,T=!1,k=!1,te=null,I=new Be,Q=new ce,O=new A,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function q(){return E===null?K:1}let se,Y,S,ne,$,J,oe,fe,_e,Se,Re,Ee,we,Ue,lt,Ae,Fe,Ne,yn,Ut,U,N,ae,de,P=n;function Me(R,ee){for(let ie=0;ie<R.length;ie++){let ue=R[ie],le=t.getContext(ue,ee);if(le!==null)return le}return null}try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",st,!1),P===null){let ee=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&ee.shift(),P=Me(ee,R),P===null)throw Me(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function ye(){se=new bu(P),Y=new _u(P,se,e),se.init(Y),N=new Fd(P,se,Y),S=new Od(P,se,Y),ne=new wu(P),$=new Ad,J=new Bd(P,se,S,$,Y,N,ne),oe=new xu(m),fe=new Mu(m),_e=new mu(P,Y),ae=new gu(P,se,_e,Y),Se=new Eu(P,_e,ne,ae),Re=new Cu(P,Se,_e,ne),yn=new Ru(P,Y,J),Ae=new yu($),Ee=new Td(m,oe,fe,se,Y,ae,Ae),we=new zd(m,$),Ue=new Cd,lt=new Dd(se,Y),Ne=new fu(m,oe,fe,S,Re,d,l),Fe=new Nd(m,Re,Y),de=new Gd(P,ne,Y,S),Ut=new vu(P,se,ne,Y),U=new Su(P,se,ne,Y),ne.programs=Ee.programs,m.capabilities=Y,m.extensions=se,m.properties=$,m.renderLists=Ue,m.shadowMap=Fe,m.state=S,m.info=ne}ye();let Ge=new Co(m,P);function Je(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=ne.autoReset,ee=Fe.enabled,ie=Fe.autoUpdate,ue=Fe.needsUpdate,le=Fe.type;ye(),ne.autoReset=R,Fe.enabled=ee,Fe.autoUpdate=ie,Fe.needsUpdate=ue,Fe.type=le}function st(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ze(R){let ee=R.target;ee.removeEventListener("dispose",Ze),(function(ie){(function(ue){let le=$.get(ue).programs;le!==void 0&&(le.forEach((function(xe){Ee.releaseProgram(xe)})),ue.isShaderMaterial&&Ee.releaseShaderCache(ue))})(ie),$.remove(ie)})(ee)}function Dt(R,ee,ie){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=Tt,R.needsUpdate=!0,Fr(R,ee,ie),R.side=qn,R.needsUpdate=!0,Fr(R,ee,ie),R.side=2):Fr(R,ee,ie)}this.xr=Ge,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(re,pe,!1))},this.getSize=function(R){return R.set(re,pe)},this.setSize=function(R,ee,ie=!0){Ge.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(re=R,pe=ee,t.width=Math.floor(R*K),t.height=Math.floor(ee*K),ie===!0&&(t.style.width=R+"px",t.style.height=ee+"px"),this.setViewport(0,0,R,ee))},this.getDrawingBufferSize=function(R){return R.set(re*K,pe*K).floor()},this.setDrawingBufferSize=function(R,ee,ie){re=R,pe=ee,K=ie,t.width=Math.floor(R*ie),t.height=Math.floor(ee*ie),this.setViewport(0,0,R,ee)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(B)},this.setViewport=function(R,ee,ie,ue){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,ee,ie,ue),S.viewport(z.copy(B).multiplyScalar(K).floor())},this.getScissor=function(R){return R.copy(Z)},this.setScissor=function(R,ee,ie,ue){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,ee,ie,ue),S.scissor(W.copy(Z).multiplyScalar(K).floor())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){S.setScissorTest(me=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(R=!0,ee=!0,ie=!0){let ue=0;if(R){let le=!1;if(E!==null){let xe=E.texture.format;le=xe===hh||xe===ch||xe===lh}if(le){let xe=E.texture.type,Pe=xe===ai||xe===kn||xe===ul||xe===oi||xe===sh||xe===ah,Ie=Ne.getClearColor(),He=Ne.getClearAlpha(),ke=Ie.r,Ve=Ie.g,je=Ie.b;Pe?(p[0]=ke,p[1]=Ve,p[2]=je,p[3]=He,P.clearBufferuiv(P.COLOR,0,p)):(g[0]=ke,g[1]=Ve,g[2]=je,g[3]=He,P.clearBufferiv(P.COLOR,0,g))}else ue|=P.COLOR_BUFFER_BIT}ee&&(ue|=P.DEPTH_BUFFER_BIT),ie&&(ue|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",st,!1),Ue.dispose(),lt.dispose(),$.dispose(),oe.dispose(),fe.dispose(),Re.dispose(),ae.dispose(),de.dispose(),Ee.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",et),Ge.removeEventListener("sessionend",wt),te&&(te.dispose(),te=null),zt.stop()},this.renderBufferDirect=function(R,ee,ie,ue,le,xe){ee===null&&(ee=F);let Pe=le.isMesh&&le.matrixWorld.determinant()<0,Ie=(function(vt,Yt,Gt,qe,Ye){Yt.isScene!==!0&&(Yt=F),J.resetTextureUnits();let tr=Yt.fog,ya=qe.isMeshStandardMaterial?Yt.environment:null,Ih=E===null?m.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Rn,Hr=(qe.isMeshStandardMaterial?fe:oe).get(qe.envMap||ya),Uh=qe.vertexColors===!0&&!!Gt.attributes.color&&Gt.attributes.color.itemSize===4,Dh=!!Gt.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),Nh=!!Gt.morphAttributes.position,Oh=!!Gt.morphAttributes.normal,Bh=!!Gt.morphAttributes.color,xl=Xn;qe.toneMapped&&(E!==null&&E.isXRRenderTarget!==!0||(xl=m.toneMapping));let Ml=Gt.morphAttributes.position||Gt.morphAttributes.normal||Gt.morphAttributes.color,Fh=Ml!==void 0?Ml.length:0,$e=$.get(qe),Hh=f.state.lights;if(T===!0&&(k===!0||vt!==L)){let $t=vt===L&&qe.id===D;Ae.setState(qe,vt,$t)}let Qt=!1;qe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Hh.state.version||$e.outputColorSpace!==Ih||Ye.isBatchedMesh&&$e.batching===!1?Qt=!0:Ye.isBatchedMesh||$e.batching!==!0?Ye.isInstancedMesh&&$e.instancing===!1?Qt=!0:Ye.isInstancedMesh||$e.instancing!==!0?Ye.isSkinnedMesh&&$e.skinning===!1?Qt=!0:Ye.isSkinnedMesh||$e.skinning!==!0?Ye.isInstancedMesh&&$e.instancingColor===!0&&Ye.instanceColor===null||Ye.isInstancedMesh&&$e.instancingColor===!1&&Ye.instanceColor!==null||$e.envMap!==Hr||qe.fog===!0&&$e.fog!==tr?Qt=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Ae.numPlanes&&$e.numIntersection===Ae.numIntersection?($e.vertexAlphas!==Uh||$e.vertexTangents!==Dh||$e.morphTargets!==Nh||$e.morphNormals!==Oh||$e.morphColors!==Bh||$e.toneMapping!==xl||Y.isWebGL2===!0&&$e.morphTargetsCount!==Fh)&&(Qt=!0):Qt=!0:Qt=!0:Qt=!0:Qt=!0:(Qt=!0,$e.__version=qe.version);let Zn=$e.currentProgram;Qt===!0&&(Zn=Fr(qe,Yt,Ye));let bl=!1,nr=!1,xa=!1,Ct=Zn.getUniforms(),Jn=$e.uniforms;if(S.useProgram(Zn.program)&&(bl=!0,nr=!0,xa=!0),qe.id!==D&&(D=qe.id,nr=!0),bl||L!==vt){Ct.setValue(P,"projectionMatrix",vt.projectionMatrix),Ct.setValue(P,"viewMatrix",vt.matrixWorldInverse);let $t=Ct.map.cameraPosition;$t!==void 0&&$t.setValue(P,O.setFromMatrixPosition(vt.matrixWorld)),Y.logarithmicDepthBuffer&&Ct.setValue(P,"logDepthBufFC",2/(Math.log(vt.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Ct.setValue(P,"isOrthographic",vt.isOrthographicCamera===!0),L!==vt&&(L=vt,nr=!0,xa=!0)}if(Ye.isSkinnedMesh){Ct.setOptional(P,Ye,"bindMatrix"),Ct.setOptional(P,Ye,"bindMatrixInverse");let $t=Ye.skeleton;$t&&(Y.floatVertexTextures?($t.boneTexture===null&&$t.computeBoneTexture(),Ct.setValue(P,"boneTexture",$t.boneTexture,J)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ye.isBatchedMesh&&(Ct.setOptional(P,Ye,"batchingTexture"),Ct.setValue(P,"batchingTexture",Ye._matricesTexture,J));let Ma=Gt.morphAttributes;(Ma.position!==void 0||Ma.normal!==void 0||Ma.color!==void 0&&Y.isWebGL2===!0)&&yn.update(Ye,Gt,Zn),(nr||$e.receiveShadow!==Ye.receiveShadow)&&($e.receiveShadow=Ye.receiveShadow,Ct.setValue(P,"receiveShadow",Ye.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(Jn.envMap.value=Hr,Jn.flipEnvMap.value=Hr.isCubeTexture&&Hr.isRenderTargetTexture===!1?-1:1),nr&&(Ct.setValue(P,"toneMappingExposure",m.toneMappingExposure),$e.needsLights&&(en=xa,(cn=Jn).ambientLightColor.needsUpdate=en,cn.lightProbe.needsUpdate=en,cn.directionalLights.needsUpdate=en,cn.directionalLightShadows.needsUpdate=en,cn.pointLights.needsUpdate=en,cn.pointLightShadows.needsUpdate=en,cn.spotLights.needsUpdate=en,cn.spotLightShadows.needsUpdate=en,cn.rectAreaLights.needsUpdate=en,cn.hemisphereLights.needsUpdate=en),tr&&qe.fog===!0&&we.refreshFogUniforms(Jn,tr),we.refreshMaterialUniforms(Jn,qe,K,pe,te),zi.upload(P,_l($e),Jn,J));var cn,en;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(zi.upload(P,_l($e),Jn,J),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Ct.setValue(P,"center",Ye.center),Ct.setValue(P,"modelViewMatrix",Ye.modelViewMatrix),Ct.setValue(P,"normalMatrix",Ye.normalMatrix),Ct.setValue(P,"modelMatrix",Ye.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let $t=qe.uniformsGroups;for(let ba=0,zh=$t.length;ba<zh;ba++)if(Y.isWebGL2){let El=$t[ba];de.update(El,Zn),de.bind(El,Zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zn})(R,ee,ie,ue,le);S.setMaterial(ue,Pe);let He=ie.index,ke=1;if(ue.wireframe===!0){if(He=Se.getWireframeAttribute(ie),He===void 0)return;ke=2}let Ve=ie.drawRange,je=ie.attributes.position,ct=Ve.start*ke,Kt=(Ve.start+Ve.count)*ke;xe!==null&&(ct=Math.max(ct,xe.start*ke),Kt=Math.min(Kt,(xe.start+xe.count)*ke)),He!==null?(ct=Math.max(ct,0),Kt=Math.min(Kt,He.count)):je!=null&&(ct=Math.max(ct,0),Kt=Math.min(Kt,je.count));let xn=Kt-ct;if(xn<0||xn===1/0)return;let $n;ae.setup(le,ue,Ie,ie,He);let ht=Ut;if(He!==null&&($n=_e.get(He),ht=U,ht.setIndex($n)),le.isMesh)ue.wireframe===!0?(S.setLineWidth(ue.wireframeLinewidth*q()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if(le.isLine){let vt=ue.linewidth;vt===void 0&&(vt=1),S.setLineWidth(vt*q()),le.isLineSegments?ht.setMode(P.LINES):le.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else le.isPoints?ht.setMode(P.POINTS):le.isSprite&&ht.setMode(P.TRIANGLES);if(le.isBatchedMesh)ht.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)ht.renderInstances(ct,xn,le.count);else if(ie.isInstancedBufferGeometry){let vt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Yt=Math.min(ie.instanceCount,vt);ht.renderInstances(ct,xn,Yt)}else ht.render(ct,xn)},this.compile=function(R,ee,ie=null){ie===null&&(ie=R),f=lt.get(ie),f.init(),_.push(f),ie.traverseVisible((function(le){le.isLight&&le.layers.test(ee.layers)&&(f.pushLight(le),le.castShadow&&f.pushShadow(le))})),R!==ie&&R.traverseVisible((function(le){le.isLight&&le.layers.test(ee.layers)&&(f.pushLight(le),le.castShadow&&f.pushShadow(le))})),f.setupLights(m._useLegacyLights);let ue=new Set;return R.traverse((function(le){let xe=le.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let Ie=xe[Pe];Dt(Ie,ie,le),ue.add(Ie)}else Dt(xe,ie,le),ue.add(xe)})),_.pop(),f=null,ue},this.compileAsync=function(R,ee,ie=null){let ue=this.compile(R,ee,ie);return new Promise((le=>{function xe(){ue.forEach((function(Pe){$.get(Pe).currentProgram.isReady()&&ue.delete(Pe)})),ue.size!==0?setTimeout(xe,10):le(R)}se.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)}))};let dt=null;function et(){zt.stop()}function wt(){zt.start()}let zt=new gh;function Yn(R,ee,ie,ue){if(R.visible===!1)return;if(R.layers.test(ee.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(ee);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){ue&&O.setFromMatrixPosition(R.matrixWorld).applyMatrix4(I);let xe=Re.update(R),Pe=R.material;Pe.visible&&v.push(R,xe,Pe,ie,O.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){let xe=Re.update(R),Pe=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),O.copy(R.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),O.copy(xe.boundingSphere.center)),O.applyMatrix4(R.matrixWorld).applyMatrix4(I)),Array.isArray(Pe)){let Ie=xe.groups;for(let He=0,ke=Ie.length;He<ke;He++){let Ve=Ie[He],je=Pe[Ve.materialIndex];je&&je.visible&&v.push(R,xe,je,ie,O.z,Ve)}}else Pe.visible&&v.push(R,xe,Pe,ie,O.z,null)}}let le=R.children;for(let xe=0,Pe=le.length;xe<Pe;xe++)Yn(le[xe],ee,ie,ue)}function Nn(R,ee,ie,ue){let le=R.opaque,xe=R.transmissive,Pe=R.transparent;f.setupLightsView(ie),T===!0&&Ae.setGlobalState(m.clippingPlanes,ie),xe.length>0&&(function(Ie,He,ke,Ve){if((ke.isScene===!0?ke.overrideMaterial:null)!==null)return;let ct=Y.isWebGL2;te===null&&(te=new Cn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")?_r:ai,minFilter:Es,samples:ct?4:0})),m.getDrawingBufferSize(Q),ct?te.setSize(Q.x,Q.y):te.setSize(Ps(Q.x),Ps(Q.y));let Kt=m.getRenderTarget();m.setRenderTarget(te),m.getClearColor(V),X=m.getClearAlpha(),X<1&&m.setClearColor(16777215,.5),m.clear();let xn=m.toneMapping;m.toneMapping=Xn,On(Ie,ke,Ve),J.updateMultisampleRenderTarget(te),J.updateRenderTargetMipmap(te);let $n=!1;for(let ht=0,vt=He.length;ht<vt;ht++){let Yt=He[ht],Gt=Yt.object,qe=Yt.geometry,Ye=Yt.material,tr=Yt.group;if(Ye.side===2&&Gt.layers.test(Ve.layers)){let ya=Ye.side;Ye.side=Tt,Ye.needsUpdate=!0,fi(Gt,ke,Ve,qe,Ye,tr),Ye.side=ya,Ye.needsUpdate=!0,$n=!0}}$n===!0&&(J.updateMultisampleRenderTarget(te),J.updateRenderTargetMipmap(te)),m.setRenderTarget(Kt),m.setClearColor(V,X),m.toneMapping=xn})(le,xe,ee,ie),ue&&S.viewport(z.copy(ue)),le.length>0&&On(le,ee,ie),xe.length>0&&On(xe,ee,ie),Pe.length>0&&On(Pe,ee,ie),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function On(R,ee,ie){let ue=ee.isScene===!0?ee.overrideMaterial:null;for(let le=0,xe=R.length;le<xe;le++){let Pe=R[le],Ie=Pe.object,He=Pe.geometry,ke=ue===null?Pe.material:ue,Ve=Pe.group;Ie.layers.test(ie.layers)&&fi(Ie,ee,ie,He,ke,Ve)}}function fi(R,ee,ie,ue,le,xe){R.onBeforeRender(m,ee,ie,ue,le,xe),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),le.onBeforeRender(m,ee,ie,ue,R,xe),le.transparent===!0&&le.side===2&&le.forceSinglePass===!1?(le.side=Tt,le.needsUpdate=!0,m.renderBufferDirect(ie,ee,ue,le,R,xe),le.side=qn,le.needsUpdate=!0,m.renderBufferDirect(ie,ee,ue,le,R,xe),le.side=2):m.renderBufferDirect(ie,ee,ue,le,R,xe),R.onAfterRender(m,ee,ie,ue,le,xe)}function Fr(R,ee,ie){ee.isScene!==!0&&(ee=F);let ue=$.get(R),le=f.state.lights,xe=f.state.shadowsArray,Pe=le.state.version,Ie=Ee.getParameters(R,le.state,xe,ee,ie),He=Ee.getProgramCacheKey(Ie),ke=ue.programs;ue.environment=R.isMeshStandardMaterial?ee.environment:null,ue.fog=ee.fog,ue.envMap=(R.isMeshStandardMaterial?fe:oe).get(R.envMap||ue.environment),ke===void 0&&(R.addEventListener("dispose",Ze),ke=new Map,ue.programs=ke);let Ve=ke.get(He);if(Ve!==void 0){if(ue.currentProgram===Ve&&ue.lightsStateVersion===Pe)return yl(R,Ie),Ve}else Ie.uniforms=Ee.getUniforms(R),R.onBuild(ie,Ie,m),R.onBeforeCompile(Ie,m),Ve=Ee.acquireProgram(Ie,He),ke.set(He,Ve),ue.uniforms=Ie.uniforms;let je=ue.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(je.clippingPlanes=Ae.uniform),yl(R,Ie),ue.needsLights=(function(ct){return ct.isMeshLambertMaterial||ct.isMeshToonMaterial||ct.isMeshPhongMaterial||ct.isMeshStandardMaterial||ct.isShadowMaterial||ct.isShaderMaterial&&ct.lights===!0})(R),ue.lightsStateVersion=Pe,ue.needsLights&&(je.ambientLightColor.value=le.state.ambient,je.lightProbe.value=le.state.probe,je.directionalLights.value=le.state.directional,je.directionalLightShadows.value=le.state.directionalShadow,je.spotLights.value=le.state.spot,je.spotLightShadows.value=le.state.spotShadow,je.rectAreaLights.value=le.state.rectArea,je.ltc_1.value=le.state.rectAreaLTC1,je.ltc_2.value=le.state.rectAreaLTC2,je.pointLights.value=le.state.point,je.pointLightShadows.value=le.state.pointShadow,je.hemisphereLights.value=le.state.hemi,je.directionalShadowMap.value=le.state.directionalShadowMap,je.directionalShadowMatrix.value=le.state.directionalShadowMatrix,je.spotShadowMap.value=le.state.spotShadowMap,je.spotLightMatrix.value=le.state.spotLightMatrix,je.spotLightMap.value=le.state.spotLightMap,je.pointShadowMap.value=le.state.pointShadowMap,je.pointShadowMatrix.value=le.state.pointShadowMatrix),ue.currentProgram=Ve,ue.uniformsList=null,Ve}function _l(R){if(R.uniformsList===null){let ee=R.currentProgram.getUniforms();R.uniformsList=zi.seqWithValue(ee.seq,R.uniforms)}return R.uniformsList}function yl(R,ee){let ie=$.get(R);ie.outputColorSpace=ee.outputColorSpace,ie.batching=ee.batching,ie.instancing=ee.instancing,ie.instancingColor=ee.instancingColor,ie.skinning=ee.skinning,ie.morphTargets=ee.morphTargets,ie.morphNormals=ee.morphNormals,ie.morphColors=ee.morphColors,ie.morphTargetsCount=ee.morphTargetsCount,ie.numClippingPlanes=ee.numClippingPlanes,ie.numIntersection=ee.numClipIntersection,ie.vertexAlphas=ee.vertexAlphas,ie.vertexTangents=ee.vertexTangents,ie.toneMapping=ee.toneMapping}zt.setAnimationLoop((function(R){dt&&dt(R)})),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(R){dt=R,Ge.setAnimationLoop(R),R===null?zt.stop():zt.start()},Ge.addEventListener("sessionstart",et),Ge.addEventListener("sessionend",wt),this.render=function(R,ee){if(ee!==void 0&&ee.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(ee),ee=Ge.getCamera()),R.isScene===!0&&R.onBeforeRender(m,R,ee,E),f=lt.get(R,_.length),f.init(),_.push(f),I.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),w.setFromProjectionMatrix(I),k=this.localClippingEnabled,T=Ae.init(this.clippingPlanes,k),v=Ue.get(R,x.length),v.init(),x.push(v),Yn(R,ee,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(G,j),this.info.render.frame++,T===!0&&Ae.beginShadows();let ie=f.state.shadowsArray;if(Fe.render(ie,R,ee),T===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ne.render(v,R),f.setupLights(m._useLegacyLights),ee.isArrayCamera){let ue=ee.cameras;for(let le=0,xe=ue.length;le<xe;le++){let Pe=ue[le];Nn(v,R,Pe,Pe.viewport)}}else Nn(v,R,ee);E!==null&&(J.updateMultisampleRenderTarget(E),J.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(m,R,ee),ae.resetDefaultState(),D=-1,L=null,_.pop(),f=_.length>0?_[_.length-1]:null,x.pop(),v=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,ee,ie){$.get(R.texture).__webglTexture=ee,$.get(R.depthTexture).__webglTexture=ie;let ue=$.get(R);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=ie===void 0,ue.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,ee){let ie=$.get(R);ie.__webglFramebuffer=ee,ie.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(R,ee=0,ie=0){E=R,M=ee,b=ie;let ue=!0,le=null,xe=!1,Pe=!1;if(R){let Ie=$.get(R);Ie.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(P.FRAMEBUFFER,null),ue=!1):Ie.__webglFramebuffer===void 0?J.setupRenderTarget(R):Ie.__hasExternalTextures&&J.rebindTextures(R,$.get(R.texture).__webglTexture,$.get(R.depthTexture).__webglTexture);let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Pe=!0);let ke=$.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(le=Array.isArray(ke[ee])?ke[ee][ie]:ke[ee],xe=!0):le=Y.isWebGL2&&R.samples>0&&J.useMultisampledRTT(R)===!1?$.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[ie]:ke,z.copy(R.viewport),W.copy(R.scissor),C=R.scissorTest}else z.copy(B).multiplyScalar(K).floor(),W.copy(Z).multiplyScalar(K).floor(),C=me;if(S.bindFramebuffer(P.FRAMEBUFFER,le)&&Y.drawBuffers&&ue&&S.drawBuffers(R,le),S.viewport(z),S.scissor(W),S.setScissorTest(C),xe){let Ie=$.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie.__webglTexture,ie)}else if(Pe){let Ie=$.get(R.texture),He=ee||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,ie||0,He)}D=-1},this.readRenderTargetPixels=function(R,ee,ie,ue,le,xe,Pe){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ie=Ie[Pe]),Ie){S.bindFramebuffer(P.FRAMEBUFFER,Ie);try{let He=R.texture,ke=He.format,Ve=He.type;if(ke!==un&&N.convert(ke)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let je=Ve===_r&&(se.has("EXT_color_buffer_half_float")||Y.isWebGL2&&se.has("EXT_color_buffer_float"));if(!(Ve===ai||N.convert(Ve)===P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)||Ve===Vn&&(Y.isWebGL2||se.has("OES_texture_float")||se.has("WEBGL_color_buffer_float"))||je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ee>=0&&ee<=R.width-ue&&ie>=0&&ie<=R.height-le&&P.readPixels(ee,ie,ue,le,N.convert(ke),N.convert(Ve),xe)}finally{let He=E!==null?$.get(E).__webglFramebuffer:null;S.bindFramebuffer(P.FRAMEBUFFER,He)}}},this.copyFramebufferToTexture=function(R,ee,ie=0){let ue=Math.pow(2,-ie),le=Math.floor(ee.image.width*ue),xe=Math.floor(ee.image.height*ue);J.setTexture2D(ee,0),P.copyTexSubImage2D(P.TEXTURE_2D,ie,0,0,R.x,R.y,le,xe),S.unbindTexture()},this.copyTextureToTexture=function(R,ee,ie,ue=0){let le=ee.image.width,xe=ee.image.height,Pe=N.convert(ie.format),Ie=N.convert(ie.type);J.setTexture2D(ie,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ie.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,ie.unpackAlignment),ee.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ue,R.x,R.y,le,xe,Pe,Ie,ee.image.data):ee.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ue,R.x,R.y,ee.mipmaps[0].width,ee.mipmaps[0].height,Pe,ee.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,ue,R.x,R.y,Pe,Ie,ee.image),ue===0&&ie.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(R,ee,ie,ue,le=0){if(m.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let xe=R.max.x-R.min.x+1,Pe=R.max.y-R.min.y+1,Ie=R.max.z-R.min.z+1,He=N.convert(ue.format),ke=N.convert(ue.type),Ve;if(ue.isData3DTexture)J.setTexture3D(ue,0),Ve=P.TEXTURE_3D;else{if(!ue.isDataArrayTexture&&!ue.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");J.setTexture2DArray(ue,0),Ve=P.TEXTURE_2D_ARRAY}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ue.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,ue.unpackAlignment);let je=P.getParameter(P.UNPACK_ROW_LENGTH),ct=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Kt=P.getParameter(P.UNPACK_SKIP_PIXELS),xn=P.getParameter(P.UNPACK_SKIP_ROWS),$n=P.getParameter(P.UNPACK_SKIP_IMAGES),ht=ie.isCompressedTexture?ie.mipmaps[le]:ie.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,ht.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,R.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,R.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,R.min.z),ie.isDataTexture||ie.isData3DTexture?P.texSubImage3D(Ve,le,ee.x,ee.y,ee.z,xe,Pe,Ie,He,ke,ht.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(Ve,le,ee.x,ee.y,ee.z,xe,Pe,Ie,He,ht.data)):P.texSubImage3D(Ve,le,ee.x,ee.y,ee.z,xe,Pe,Ie,He,ke,ht),P.pixelStorei(P.UNPACK_ROW_LENGTH,je),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ct),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,xn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$n),le===0&&ue.generateMipmaps&&P.generateMipmap(Ve),S.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?J.setTextureCube(R,0):R.isData3DTexture?J.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?J.setTexture2DArray(R,0):J.setTexture2D(R,0),S.unbindTexture()},this.resetState=function(){M=0,b=0,E=null,S.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===dl?"display-p3":"srgb",t.unpackColorSpace=Qe.workingColorSpace===ua?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ft?ci:dh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ci?ft:Rn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Po=class extends br{};Po.prototype.isWebGL1Renderer=!0;var ks=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ot=new A,Ws=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),s=Ke(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Er=class extends _n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ui,lr=new A,Di=new A,Ni=new A,Oi=new ce,cr=new ce,bh=new Be,us=new A,hr=new A,ds=new A,zc=new ce,Ka=new ce,Gc=new ce,Xs=class extends At{constructor(e=new Er){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lo(t,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Ws(n,3,0,!1)),Ui.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=Ui,this.material=e,this.center=new ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),bh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Ni.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;ps(us.set(-.5,-.5,0),Ni,a,Di,i,s),ps(hr.set(.5,-.5,0),Ni,a,Di,i,s),ps(ds.set(.5,.5,0),Ni,a,Di,i,s),zc.set(0,0),Ka.set(1,0),Gc.set(1,1);let o=e.ray.intersectTriangle(us,hr,ds,!1,lr);if(o===null&&(ps(hr.set(-.5,.5,0),Ni,a,Di,i,s),Ka.set(0,1),o=e.ray.intersectTriangle(us,ds,hr,!1,lr),o===null))return;let l=e.ray.origin.distanceTo(lr);l<e.near||l>e.far||t.push({distance:l,point:lr.clone(),uv:Wn.getInterpolation(lr,us,hr,ds,zc,Ka,Gc,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ps(r,e,t,n,i,s){Oi.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(cr.x=s*Oi.x-i*Oi.y,cr.y=i*Oi.x+s*Oi.y):cr.copy(Oi),r.copy(e),r.x+=cr.x,r.y+=cr.y,r.applyMatrix4(bh)}var bp=new A,Ep=new A;var Sp=new A,wp=new nt,Tp=new nt,Ap=new A,Rp=new Be,Cp=new A,Pp=new vn,Lp=new Be,Ip=new Pn;var js=class extends Xt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Up=new Be,Dp=new Be;var Np=new Be,Op=new Be;var Bp=new gn,Fp=new Be,Hp=new H,zp=new vn;var Io=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Gp=new Be,kp=new Be,Vp=new Be,Wp=new Be,Xp=new qi,jp=new gn,qp=new vn,Yp=new A,$p=new Io,Zp=new H;var Jp=new A,Kp=new A,Qp=new Be,em=new Pn,tm=new vn;var nm=new A,im=new A;var Sr=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kc=new Be,Uo=new Pn,ms=new vn,fs=new A,qs=class extends At{constructor(e=new it,t=new Sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ms.radius+=s,e.ray.intersectsSphere(ms)===!1)return;kc.copy(i).invert(),Uo.copy(e.ray).applyMatrix4(kc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);fs.fromBufferAttribute(h,p),Vc(fs,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)fs.fromBufferAttribute(h,u),Vc(fs,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Vc(r,e,t,n,i,s,a){let o=Uo.distanceSqToPoint(r);if(o<t){let l=new A;Uo.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var wr=class extends Xt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new ce:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,i=[],s=[],a=[],o=new A,l=new Be;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(yt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(yt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Tr=class extends Jt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new ce,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Do=class extends Tr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ml(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var gs=new A,Qa=new ml,eo=new ml,to=new ml,No=class extends Jt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(gs.subVectors(i[0],i[1]).add(i[0]),o=gs);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(gs.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=gs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Qa.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,g,v,f),eo.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,g,v,f),to.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,g,v,f)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),eo.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),to.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Qa.calc(h),eo.calc(h),to.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wc(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function fr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function gr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ys=class extends Jt{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(gr(e,i.x,s.x,a.x,o.x),gr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends Jt{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(gr(e,i.x,s.x,a.x,o.x),gr(e,i.y,s.y,a.y,o.y),gr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends Jt{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Jt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends Jt{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(fr(e,i.x,s.x,a.x),fr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends Jt{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(fr(e,i.x,s.x,a.x),fr(e,i.y,s.y,a.y),fr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends Jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Wc(o,l.x,c.x,h.x,u.x),Wc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},Qs=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:No,CubicBezierCurve:Ys,CubicBezierCurve3:Oo,EllipseCurve:Tr,LineCurve:$s,LineCurve3:Bo,QuadraticBezierCurve:Zs,QuadraticBezierCurve3:Js,SplineCurve:Ks}),Fo=class extends Jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qs[i.type]().fromJSON(i))}return this}},Ar=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $s(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Zs(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Ys(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ks(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Tr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ea=class r extends it{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=yt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new A,d=new ce,p=new A,g=new A,v=new A,f=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,p.x=1*x,p.y=-f,p.z=0*x,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,p.x=1*x,p.y=-f,p.z=0*x,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let _=0;_<=t;_++){let m=n+_*h*i,y=Math.sin(m),M=Math.cos(m);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=_/t,d.y=b/(e.length-1),o.push(d.x,d.y);let E=l[3*b+0]*y,D=l[3*b+1],L=l[3*b+0]*M;c.push(E,D,L)}}for(let _=0;_<t;_++)for(let m=0;m<e.length-1;m++){let y=m+_*e.length,M=y,b=y+e.length,E=y+e.length+1,D=y+1;s.push(M,b,D),s.push(E,D,b)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ho=class r extends ea{constructor(e=1,t=1,n=4,i=8){let s=new Ar;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},hi=class r extends it{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new A,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},De=class r extends it{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,v=[],f=n/2,x=0;function _(m){let y=g,M=new ce,b=new A,E=0,D=m===!0?e:t,L=m===!0?1:-1;for(let W=1;W<=i;W++)u.push(0,f*L,0),d.push(0,L,0),p.push(.5,.5),g++;let z=g;for(let W=0;W<=i;W++){let C=W/i*l+o,V=Math.cos(C),X=Math.sin(C);b.x=D*X,b.y=f*L,b.z=D*V,u.push(b.x,b.y,b.z),d.push(0,L,0),M.x=.5*V+.5,M.y=.5*X*L+.5,p.push(M.x,M.y),g++}for(let W=0;W<i;W++){let C=y+W,V=z+W;m===!0?h.push(V,V+1,C):h.push(V+1,V,C),E+=3}c.addGroup(x,E,m===!0?1:2),x+=E}(function(){let m=new A,y=new A,M=0,b=(t-e)/n;for(let E=0;E<=s;E++){let D=[],L=E/s,z=L*(t-e)+e;for(let W=0;W<=i;W++){let C=W/i,V=C*l+o,X=Math.sin(V),re=Math.cos(V);y.x=z*X,y.y=-L*n+f,y.z=z*re,u.push(y.x,y.y,y.z),m.set(X,b,re).normalize(),d.push(m.x,m.y,m.z),p.push(C,1-L),D.push(g++)}v.push(D)}for(let E=0;E<i;E++)for(let D=0;D<s;D++){let L=v[D][E],z=v[D+1][E],W=v[D+1][E+1],C=v[D][E+1];h.push(L,z,C),h.push(z,W,C),M+=6}c.addGroup(x,M,0),x+=M})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Et=class r extends De{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ui=class r extends it{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,p,g,v){let f=v+1,x=[];for(let _=0;_<=f;_++){x[_]=[];let m=d.clone().lerp(g,_/f),y=p.clone().lerp(g,_/f),M=f-_;for(let b=0;b<=M;b++)x[_][b]=b===0&&_===f?m:m.clone().lerp(y,b/M)}for(let _=0;_<f;_++)for(let m=0;m<2*(f-_)-1;m++){let y=Math.floor(m/2);m%2==0?(l(x[_][y+1]),l(x[_+1][y]),l(x[_][y])):(l(x[_][y+1]),l(x[_+1][y+1]),l(x[_+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let g=3*d;p.x=e[g+0],p.y=e[g+1],p.z=e[g+2]}function h(d,p,g,v){v<0&&d.x===1&&(a[p]=d.x-1),g.x===0&&g.z===0&&(a[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new A,g=new A,v=new A;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],g),c(t[f+2],v),o(p,g,v,d)})(i),(function(d){let p=new A;for(let g=0;g<s.length;g+=3)p.x=s[g+0],p.y=s[g+1],p.z=s[g+2],p.normalize().multiplyScalar(d),s[g+0]=p.x,s[g+1]=p.y,s[g+2]=p.z})(n),(function(){let d=new A;for(let g=0;g<s.length;g+=3){d.x=s[g+0],d.y=s[g+1],d.z=s[g+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-f)}var p;(function(){let g=new A,v=new A,f=new A,x=new A,_=new ce,m=new ce,y=new ce;for(let M=0,b=0;M<s.length;M+=9,b+=6){g.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),_.set(a[b+0],a[b+1]),m.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),x.copy(g).add(v).add(f).divideScalar(3);let E=u(x);h(_,b+0,g,E),h(m,b+2,v,E),h(y,b+4,f,E)}})(),(function(){for(let g=0;g<a.length;g+=6){let v=a[g+0],f=a[g+2],x=a[g+4],_=Math.max(v,f,x),m=Math.min(v,f,x);_>.9&&m<.1&&(v<.2&&(a[g+0]+=1),f<.2&&(a[g+2]+=1),x<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},gt=class r extends ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},vs=new A,_s=new A,no=new A,ys=new Wn,zo=class extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Fi*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:f,c:x}=ys;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),ys.getNormal(no),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let m=(_+1)%3,y=u[_],M=u[m],b=ys[h[_]],E=ys[h[m]],D=`${y}_${M}`,L=`${M}_${y}`;L in d&&d[L]?(no.dot(d[L].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(E.x,E.y,E.z)),d[L]=null):D in d||(d[D]={index0:c[_],index1:c[m],normal:no.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:f}=d[g];vs.fromBufferAttribute(o,v),_s.fromBufferAttribute(o,f),p.push(vs.x,vs.y,vs.z),p.push(_s.x,_s.y,_s.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ta=class extends Ar{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ar().fromJSON(i))}return this}},kd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Xc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(g,v,f,x){let _=[],m,y,M,b,E;for(m=0,y=v.length;m<y;m++)M=v[m]*x,b=m<y-1?v[m+1]*x:g.length,E=Xc(g,M,b,x,!1),E===E.next&&(E.steiner=!0),_.push(Zd(E));for(_.sort(qd),m=0;m<_.length;m++)f=Yd(_[m],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let g=t;g<i;g+=t)u=r[g],d=r[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Rr(s,a,t,o,l,p,0),a};function Xc(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=jc(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=jc(s,r[s],r[s+1],a);return a&&pa(a,a.next)&&(Pr(a),a=a.next),a}function di(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!pa(n,n.next)&&ut(n.prev,n,n.next)!==0)n=n.next;else{if(Pr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Rr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let g=h;do g.z===0&&(g.z=Go(g.x,g.y,u,d,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,(function(v){let f,x,_,m,y,M,b,E,D=1;do{for(x=v,v=null,y=null,M=0;x;){for(M++,_=x,b=0,f=0;f<D&&(b++,_=_.nextZ,_);f++);for(E=D;b>0||E>0&&_;)b!==0&&(E===0||!_||x.z<=_.z)?(m=x,x=x.nextZ,b--):(m=_,_=_.nextZ,E--),y?y.nextZ=m:v=m,m.prevZ=y,y=m;x=_}y.nextZ=null,D*=2}while(M>1)})(g)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Wd(r,n,i,s):Vd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Pr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Rr(r=Xd(di(r),e,t),e,t,n,i,s,2):a===2&&jd(r,e,t,n,i,s):Rr(di(r),e,t,n,i,s,1);break}}function Vd(r){let e=r.prev,t=r,n=r.next;if(ut(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Bi(i,o,s,l,a,c,g.x,g.y)&&ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wd(r,e,t,n){let i=r.prev,s=r,a=r.next;if(ut(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,x=Go(p,g,e,t,n),_=Go(v,f,e,t,n),m=r.prevZ,y=r.nextZ;for(;m&&m.z>=x&&y&&y.z<=_;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==i&&m!==a&&Bi(o,h,l,u,c,d,m.x,m.y)&&ut(m.prev,m,m.next)>=0||(m=m.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=f&&y!==i&&y!==a&&Bi(o,h,l,u,c,d,y.x,y.y)&&ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;m&&m.z>=x;){if(m.x>=p&&m.x<=v&&m.y>=g&&m.y<=f&&m!==i&&m!==a&&Bi(o,h,l,u,c,d,m.x,m.y)&&ut(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=f&&y!==i&&y!==a&&Bi(o,h,l,u,c,d,y.x,y.y)&&ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!pa(i,s)&&Eh(i,n,n.next,s)&&Cr(i,s)&&Cr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Pr(n),Pr(n.next),n=r=s),n=n.next}while(n!==r);return di(n)}function jd(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jd(a,o)){let l=Sh(a,o);return a=di(a,a.next),l=di(l,l.next),Rr(a,e,t,n,i,s,0),void Rr(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function qd(r,e){return r.x-e.x}function Yd(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,g,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Bi(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),Cr(o,i)&&(g<v||g===v&&(o.x>a.x||o.x===a.x&&$d(a,o)))&&(a=o,v=g)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let n=Sh(t,r);return di(n,n.next),di(t,t.next)}function $d(r,e){return ut(r.prev,r,e.prev)<0&&ut(e.next,r,r.next)<0}function Go(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Zd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Bi(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Jd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Eh(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Cr(r,e)&&Cr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(ut(r.prev,r,e.prev)||ut(r,e.prev,e))||pa(r,e)&&ut(r.prev,r,r.next)>0&&ut(e.prev,e,e.next)>0)}function ut(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function pa(r,e){return r.x===e.x&&r.y===e.y}function Eh(r,e,t,n){let i=Ms(ut(r,e,t)),s=Ms(ut(r,e,n)),a=Ms(ut(t,n,r)),o=Ms(ut(t,n,e));return i!==s&&a!==o||!(i!==0||!xs(r,t,e))||!(s!==0||!xs(r,n,e))||!(a!==0||!xs(t,r,n))||!(o!==0||!xs(t,e,n))}function xs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ms(r){return r>0?1:r<0?-1:0}function Cr(r,e){return ut(r.prev,r,r.next)<0?ut(r,e,r.next)>=0&&ut(r,r.prev,e)>=0:ut(r,e,r.prev)<0||ut(r,r.next,e)<0}function Sh(r,e){let t=new ko(r.i,r.x,r.y),n=new ko(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function jc(r,e,t,n){let i=new ko(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ko(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var jn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];qc(e),Yc(n,e);let a=e.length;t.forEach(qc);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Yc(n,t[l]);let o=kd(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function qc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Yc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Vo=class r extends it{constructor(e=new ta([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Kd,m,y,M,b,E,D=!1;x&&(m=x.getSpacedPoints(h),D=!0,d=!1,y=x.computeFrenetFrames(h,!1),M=new A,b=new A,E=new A),d||(f=0,p=0,g=0,v=0);let L=o.extractPoints(c),z=L.shape,W=L.holes;if(!jn.isClockWise(z)){z=z.reverse();for(let O=0,F=W.length;O<F;O++){let q=W[O];jn.isClockWise(q)&&(W[O]=q.reverse())}}let C=jn.triangulateShape(z,W),V=z;for(let O=0,F=W.length;O<F;O++){let q=W[O];z=z.concat(q)}function X(O,F,q){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(F,q)}let re=z.length,pe=C.length;function K(O,F,q){let se,Y,S,ne=O.x-F.x,$=O.y-F.y,J=q.x-O.x,oe=q.y-O.y,fe=ne*ne+$*$,_e=ne*oe-$*J;if(Math.abs(_e)>Number.EPSILON){let Se=Math.sqrt(fe),Re=Math.sqrt(J*J+oe*oe),Ee=F.x-$/Se,we=F.y+ne/Se,Ue=((q.x-oe/Re-Ee)*oe-(q.y+J/Re-we)*J)/(ne*oe-$*J);se=Ee+ne*Ue-O.x,Y=we+$*Ue-O.y;let lt=se*se+Y*Y;if(lt<=2)return new ce(se,Y);S=Math.sqrt(lt/2)}else{let Se=!1;ne>Number.EPSILON?J>Number.EPSILON&&(Se=!0):ne<-Number.EPSILON?J<-Number.EPSILON&&(Se=!0):Math.sign($)===Math.sign(oe)&&(Se=!0),Se?(se=-$,Y=ne,S=Math.sqrt(fe)):(se=ne,Y=$,S=Math.sqrt(fe/2))}return new ce(se/S,Y/S)}let G=[];for(let O=0,F=V.length,q=F-1,se=O+1;O<F;O++,q++,se++)q===F&&(q=0),se===F&&(se=0),G[O]=K(V[O],V[q],V[se]);let j=[],B,Z=G.concat();for(let O=0,F=W.length;O<F;O++){let q=W[O];B=[];for(let se=0,Y=q.length,S=Y-1,ne=se+1;se<Y;se++,S++,ne++)S===Y&&(S=0),ne===Y&&(ne=0),B[se]=K(q[se],q[S],q[ne]);j.push(B),Z=Z.concat(B)}for(let O=0;O<f;O++){let F=O/f,q=p*Math.cos(F*Math.PI/2),se=g*Math.sin(F*Math.PI/2)+v;for(let Y=0,S=V.length;Y<S;Y++){let ne=X(V[Y],G[Y],se);T(ne.x,ne.y,-q)}for(let Y=0,S=W.length;Y<S;Y++){let ne=W[Y];B=j[Y];for(let $=0,J=ne.length;$<J;$++){let oe=X(ne[$],B[$],se);T(oe.x,oe.y,-q)}}}let me=g+v;for(let O=0;O<re;O++){let F=d?X(z[O],Z[O],me):z[O];D?(b.copy(y.normals[0]).multiplyScalar(F.x),M.copy(y.binormals[0]).multiplyScalar(F.y),E.copy(m[0]).add(b).add(M),T(E.x,E.y,E.z)):T(F.x,F.y,0)}for(let O=1;O<=h;O++)for(let F=0;F<re;F++){let q=d?X(z[F],Z[F],me):z[F];D?(b.copy(y.normals[O]).multiplyScalar(q.x),M.copy(y.binormals[O]).multiplyScalar(q.y),E.copy(m[O]).add(b).add(M),T(E.x,E.y,E.z)):T(q.x,q.y,u/h*O)}for(let O=f-1;O>=0;O--){let F=O/f,q=p*Math.cos(F*Math.PI/2),se=g*Math.sin(F*Math.PI/2)+v;for(let Y=0,S=V.length;Y<S;Y++){let ne=X(V[Y],G[Y],se);T(ne.x,ne.y,u+q)}for(let Y=0,S=W.length;Y<S;Y++){let ne=W[Y];B=j[Y];for(let $=0,J=ne.length;$<J;$++){let oe=X(ne[$],B[$],se);D?T(oe.x,oe.y+m[h-1].y,m[h-1].x+q):T(oe.x,oe.y,u+q)}}}function w(O,F){let q=O.length;for(;--q>=0;){let se=q,Y=q-1;Y<0&&(Y=O.length-1);for(let S=0,ne=h+2*f;S<ne;S++){let $=re*S,J=re*(S+1);te(F+se+$,F+Y+$,F+Y+J,F+se+J)}}}function T(O,F,q){l.push(O),l.push(F),l.push(q)}function k(O,F,q){I(O),I(F),I(q);let se=i.length/3,Y=_.generateTopUV(n,i,se-3,se-2,se-1);Q(Y[0]),Q(Y[1]),Q(Y[2])}function te(O,F,q,se){I(O),I(F),I(se),I(F),I(q),I(se);let Y=i.length/3,S=_.generateSideWallUV(n,i,Y-6,Y-3,Y-2,Y-1);Q(S[0]),Q(S[1]),Q(S[3]),Q(S[1]),Q(S[2]),Q(S[3])}function I(O){i.push(l[3*O+0]),i.push(l[3*O+1]),i.push(l[3*O+2])}function Q(O){s.push(O.x),s.push(O.y)}(function(){let O=i.length/3;if(d){let F=0,q=re*F;for(let se=0;se<pe;se++){let Y=C[se];k(Y[2]+q,Y[1]+q,Y[0]+q)}F=h+2*f,q=re*F;for(let se=0;se<pe;se++){let Y=C[se];k(Y[0]+q,Y[1]+q,Y[2]+q)}}else{for(let F=0;F<pe;F++){let q=C[F];k(q[2],q[1],q[0])}for(let F=0;F<pe;F++){let q=C[F];k(q[0]+re*h,q[1]+re*h,q[2]+re*h)}}n.addGroup(O,i.length/3-O,0)})(),(function(){let O=i.length/3,F=0;w(V,F),F+=V.length;for(let q=0,se=W.length;q<se;q++){let Y=W[q];w(Y,F),F+=Y.length}n.addGroup(O,i.length/3-O,1)})()}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qs[i.type]().fromJSON(i)),new r(n,e.options)}},Kd={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new ce(s,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],g=e[3*i+2],v=e[3*s],f=e[3*s+1],x=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-g),new ce(v,1-x)]:[new ce(o,1-l),new ce(h,1-u),new ce(p,1-g),new ce(f,1-x)]}},Yi=class r extends ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ht=class r extends ui{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Wo=class r extends it{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new A,g=new ce;for(let v=0;v<=i;v++){for(let f=0;f<=n;f++){let x=s+f/n*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){let f=v*(n+1);for(let x=0;x<n;x++){let _=x+f,m=_,y=_+n+1,M=_+n+2,b=_+1;o.push(m,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xo=class r extends it{constructor(e=new ta([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;jn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=g.length;f<x;f++){let _=g[f];jn.isClockWise(_)===!0&&(g[f]=_.reverse())}let v=jn.triangulateShape(p,g);for(let f=0,x=g.length;f<x;f++){let _=g[f];p=p.concat(_)}for(let f=0,x=p.length;f<x;f++){let _=p[f];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let f=0,x=v.length;f<x;f++){let _=v[f],m=_[0]+u,y=_[1]+u,M=_[2]+u;n.push(m,y,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Un=class r extends it{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,p=[],g=[],v=[],f=[];for(let x=0;x<=n;x++){let _=[],m=x/n,y=0;x===0&&a===0?y=.5/t:x===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*s)*Math.sin(a+m*o),u.y=e*Math.cos(a+m*o),u.z=e*Math.sin(i+b*s)*Math.sin(a+m*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(b+y,1-m),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let m=h[x][_+1],y=h[x][_],M=h[x+1][_],b=h[x+1][_+1];(x!==0||a>0)&&p.push(m,y,b),(x!==n-1||l<Math.PI)&&p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},jo=class r extends ui{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Dn=class r extends it{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let v=g/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let v=(i+1)*p+g-1,f=(i+1)*(p-1)+g-1,x=(i+1)*(p-1)+g,_=(i+1)*p+g;a.push(v,f,_),a.push(f,x,_)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},qo=class r extends it{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new A,d=new A,p=new A,g=new A,v=new A,f=new A,x=new A;for(let m=0;m<=n;++m){let y=m/n*s*Math.PI*2;_(y,s,a,e,p),_(y+.01,s,a,e,g),f.subVectors(g,p),x.addVectors(g,p),v.crossVectors(f,x),x.crossVectors(v,f),v.normalize(),x.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,E=-t*Math.cos(b),D=t*Math.sin(b);u.x=p.x+(E*x.x+D*v.x),u.y=p.y+(E*x.y+D*v.y),u.z=p.z+(E*x.z+D*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(m/n),h.push(M/i)}}for(let m=1;m<=n;m++)for(let y=1;y<=i;y++){let M=(i+1)*(m-1)+(y-1),b=(i+1)*m+(y-1),E=(i+1)*m+y,D=(i+1)*(m-1)+y;o.push(M,b,D),o.push(b,E,D)}function _(m,y,M,b,E){let D=Math.cos(m),L=Math.sin(m),z=M/y*m,W=Math.cos(z);E.x=b*(2+W)*.5*D,E.y=b*(2+W)*L*.5,E.z=b*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yo=class r extends it{constructor(e=new Js(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new ce,h=new A,u=[],d=[],p=[],g=[];function v(f){h=e.getPointAt(f/t,h);let x=a.normals[f],_=a.binormals[f];for(let m=0;m<=i;m++){let y=m/i*Math.PI*2,M=Math.sin(y),b=-Math.cos(y);l.x=b*x.x+M*_.x,l.y=b*x.y+M*_.y,l.z=b*x.z+M*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let x=0;x<=i;x++)c.x=f/t,c.y=x/i,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let x=1;x<=i;x++){let _=(i+1)*(f-1)+(x-1),m=(i+1)*f+(x-1),y=(i+1)*f+x,M=(i+1)*(f-1)+x;g.push(_,m,M),g.push(m,y,M)}})()})(),this.setIndex(g),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Qs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},$o=class extends it{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,g=d+u.count;p<g;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),x=o.getX(p+(v+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,x),$c(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),$c(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function $c(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var rm=Object.freeze({__proto__:null,BoxGeometry:be,CapsuleGeometry:Ho,CircleGeometry:hi,ConeGeometry:Et,CylinderGeometry:De,DodecahedronGeometry:gt,EdgesGeometry:zo,ExtrudeGeometry:Vo,IcosahedronGeometry:Yi,LatheGeometry:ea,OctahedronGeometry:Ht,PlaneGeometry:In,PolyhedronGeometry:ui,RingGeometry:Wo,ShapeGeometry:Xo,SphereGeometry:Un,TetrahedronGeometry:jo,TorusGeometry:Dn,TorusKnotGeometry:qo,TubeGeometry:Yo,WireframeGeometry:$o});var $i=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var na=class extends _n{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function bs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Qd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends Zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:s=e,o=2*t-n;break;case ec:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=e,l=2*n-t;break;case ec:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),v=g*g,f=v*g,x=-d*f+2*d*v-d*g,_=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,m=(-1-p)*f+(1.5+p)*v+.5*g,y=p*f-p*v;for(let M=0;M!==o;++M)s[M]=x*a[h+M]+_*a[c+M]+m*a[l+M]+y*a[u+M];return s}},Jo=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Ko=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case ws:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Qd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[u+p]||g!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};an.prototype.TimeBufferType=Float32Array,an.prototype.ValueBufferType=Float32Array,an.prototype.DefaultInterpolation=ws;var ri=class extends an{};ri.prototype.ValueTypeName="bool",ri.prototype.ValueBufferType=Array,ri.prototype.DefaultInterpolation=Ss,ri.prototype.InterpolantFactoryMethodLinear=void 0,ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends an{};Qo.prototype.ValueTypeName="color";var el=class extends an{};el.prototype.ValueTypeName="number";var tl=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)jt.slerpFlat(s,0,a,c-o,a,c,l);return s}},vr=class extends an{InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion",vr.prototype.DefaultInterpolation=ws,vr.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends an{};si.prototype.ValueTypeName="string",si.prototype.ValueBufferType=Array,si.prototype.DefaultInterpolation=Ss,si.prototype.InterpolantFactoryMethodLinear=void 0,si.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends an{};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},ep=new il,rl=class{constructor(e){this.manager=e!==void 0?e:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ia=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},io=new Be,Zc=new A,Jc=new A,ra=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zc),Jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jc),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Kc=new Be,ur=new A,ro=new A,sl=class extends ra{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(ur),ro.copy(n.position),ro.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ro),n.updateMatrixWorld(),i.makeTranslation(-ur.x,-ur.y,-ur.z),Kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc)}},sa=class extends Lr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},al=class extends ra{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sm=new Be,am=new Be,om=new Be;var oa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Qc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qc(){return(typeof performance>"u"?Date:performance).now()}var lm=new A,cm=new jt,hm=new A,um=new A;var dm=new A,pm=new jt,mm=new A,fm=new A;var fl="\\[\\]\\.:\\/",tp=new RegExp("["+fl+"]","g"),so="[^"+fl+"]",np="[^"+fl.replace("\\.","")+"]",ip=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",so)+/(WCOD+)?/.source.replace("WCOD",np)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",so)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",so)+"$"),rp=["material","materials","bones","map"],ot=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tp,"")}static parseTrackName(e){let t=ip.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);rp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(r,e,t){let n=t||ot.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gm=new Float32Array(1);var la=class{constructor(e,t,n=0,i=1/0){this.ray=new Pn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ol(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ol(e[i],this,n,t);return n.sort(eh),n}};function eh(r,e){return r.distance-e.distance}function ol(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)ol(i[s],e,t,!0)}}var Ir=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vm=new ce;var _m=new A,ym=new A;var xm=new A;var Mm=new A,bm=new Be,Em=new Be;var Sm=new A,wm=new Te,Tm=new Te;var Am=new A,Rm=new A,Cm=new A;var Pm=new A,Lm=new Mr;var Im=new gn;var Um=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var wh={type:"change"},gl={type:"start"},Th={type:"end"},ma=new Pn,Ah=new sn,ap=Math.cos(70*on.DEG2RAD),fa=class extends fn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pi.ROTATE,MIDDLE:pi.DOLLY,RIGHT:pi.PAN},this.touches={ONE:mi.ROTATE,TWO:mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(U){U.addEventListener("keydown",we),this._domElementKeyEvents=U},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",we),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(wh),n.update(),s=i.NONE},this.update=(function(){let U=new A,N=new jt().setFromUnitVectors(e.up,new A(0,1,0)),ae=N.clone().invert(),de=new A,P=new jt,Me=new A,ye=2*Math.PI;return function(Je=null){let rt=n.object.position;U.copy(rt).sub(n.target),U.applyQuaternion(N),o.setFromVector3(U),n.autoRotate&&s===i.NONE&&W(L(Je)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let st=n.minAzimuthAngle,Ze=n.maxAzimuthAngle;isFinite(st)&&isFinite(Ze)&&(st<-Math.PI?st+=ye:st>Math.PI&&(st-=ye),Ze<-Math.PI?Ze+=ye:Ze>Math.PI&&(Ze-=ye),st<=Ze?o.theta=Math.max(st,Math.min(Ze,o.theta)):o.theta=o.theta>(st+Ze)/2?Math.max(st,o.theta):Math.min(Ze,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&b||n.object.isOrthographicCamera?o.radius=j(o.radius):o.radius=j(o.radius*c),U.setFromSpherical(o),U.applyQuaternion(ae),rt.copy(n.target).add(U),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Dt=!1;if(n.zoomToCursor&&b){let dt=null;if(n.object.isPerspectiveCamera){let et=U.length();dt=j(et*c);let wt=et-dt;n.object.position.addScaledVector(y,wt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let et=new A(M.x,M.y,0);et.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Dt=!0;let wt=new A(M.x,M.y,0);wt.unproject(n.object),n.object.position.sub(wt).add(et),n.object.updateMatrixWorld(),dt=U.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;dt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(dt).add(n.object.position):(ma.origin.copy(n.object.position),ma.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ma.direction))<ap?e.lookAt(n.target):(Ah.setFromNormalAndCoplanarPoint(n.object.up,n.target),ma.intersectPlane(Ah,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Dt=!0);return c=1,b=!1,Dt||de.distanceToSquared(n.object.position)>a||8*(1-P.dot(n.object.quaternion))>a||Me.distanceToSquared(n.target)>0?(n.dispatchEvent(wh),de.copy(n.object.position),P.copy(n.object.quaternion),Me.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ae),n.domElement.removeEventListener("pointerdown",oe),n.domElement.removeEventListener("pointercancel",_e),n.domElement.removeEventListener("wheel",Ee),n.domElement.removeEventListener("pointermove",fe),n.domElement.removeEventListener("pointerup",_e),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",we),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=i.NONE,a=1e-6,o=new Ir,l=new Ir,c=1,h=new A,u=new ce,d=new ce,p=new ce,g=new ce,v=new ce,f=new ce,x=new ce,_=new ce,m=new ce,y=new A,M=new ce,b=!1,E=[],D={};function L(U){return U!==null?2*Math.PI/60*n.autoRotateSpeed*U:2*Math.PI/60/60*n.autoRotateSpeed}function z(U){let N=Math.abs(U)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*N)}function W(U){l.theta-=U}function C(U){l.phi-=U}let V=(function(){let U=new A;return function(ae,de){U.setFromMatrixColumn(de,0),U.multiplyScalar(-ae),h.add(U)}})(),X=(function(){let U=new A;return function(ae,de){n.screenSpacePanning===!0?U.setFromMatrixColumn(de,1):(U.setFromMatrixColumn(de,0),U.crossVectors(n.object.up,U)),U.multiplyScalar(ae),h.add(U)}})(),re=(function(){let U=new A;return function(ae,de){let P=n.domElement;if(n.object.isPerspectiveCamera){let Me=n.object.position;U.copy(Me).sub(n.target);let ye=U.length();ye*=Math.tan(n.object.fov/2*Math.PI/180),V(2*ae*ye/P.clientHeight,n.object.matrix),X(2*de*ye/P.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(V(ae*(n.object.right-n.object.left)/n.object.zoom/P.clientWidth,n.object.matrix),X(de*(n.object.top-n.object.bottom)/n.object.zoom/P.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function pe(U){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=U:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(U){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=U:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function G(U,N){if(!n.zoomToCursor)return;b=!0;let ae=n.domElement.getBoundingClientRect(),de=U-ae.left,P=N-ae.top,Me=ae.width,ye=ae.height;M.x=de/Me*2-1,M.y=-(P/ye)*2+1,y.set(M.x,M.y,1).unproject(n.object).sub(n.object.position).normalize()}function j(U){return Math.max(n.minDistance,Math.min(n.maxDistance,U))}function B(U){u.set(U.clientX,U.clientY)}function Z(U){G(U.clientX,U.clientX),x.set(U.clientX,U.clientY)}function me(U){g.set(U.clientX,U.clientY)}function w(U){d.set(U.clientX,U.clientY),p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let N=n.domElement;W(2*Math.PI*p.x/N.clientHeight),C(2*Math.PI*p.y/N.clientHeight),u.copy(d),n.update()}function T(U){_.set(U.clientX,U.clientY),m.subVectors(_,x),m.y>0?pe(z(m.y)):m.y<0&&K(z(m.y)),x.copy(_),n.update()}function k(U){v.set(U.clientX,U.clientY),f.subVectors(v,g).multiplyScalar(n.panSpeed),re(f.x,f.y),g.copy(v),n.update()}function te(U){G(U.clientX,U.clientY),U.deltaY<0?K(z(U.deltaY)):U.deltaY>0&&pe(z(U.deltaY)),n.update()}function I(U){let N=!1;switch(U.code){case n.keys.UP:U.ctrlKey||U.metaKey||U.shiftKey?C(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):re(0,n.keyPanSpeed),N=!0;break;case n.keys.BOTTOM:U.ctrlKey||U.metaKey||U.shiftKey?C(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):re(0,-n.keyPanSpeed),N=!0;break;case n.keys.LEFT:U.ctrlKey||U.metaKey||U.shiftKey?W(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):re(n.keyPanSpeed,0),N=!0;break;case n.keys.RIGHT:U.ctrlKey||U.metaKey||U.shiftKey?W(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):re(-n.keyPanSpeed,0),N=!0;break}N&&(U.preventDefault(),n.update())}function Q(U){if(E.length===1)u.set(U.pageX,U.pageY);else{let N=Ut(U),ae=.5*(U.pageX+N.x),de=.5*(U.pageY+N.y);u.set(ae,de)}}function O(U){if(E.length===1)g.set(U.pageX,U.pageY);else{let N=Ut(U),ae=.5*(U.pageX+N.x),de=.5*(U.pageY+N.y);g.set(ae,de)}}function F(U){let N=Ut(U),ae=U.pageX-N.x,de=U.pageY-N.y,P=Math.sqrt(ae*ae+de*de);x.set(0,P)}function q(U){n.enableZoom&&F(U),n.enablePan&&O(U)}function se(U){n.enableZoom&&F(U),n.enableRotate&&Q(U)}function Y(U){if(E.length==1)d.set(U.pageX,U.pageY);else{let ae=Ut(U),de=.5*(U.pageX+ae.x),P=.5*(U.pageY+ae.y);d.set(de,P)}p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let N=n.domElement;W(2*Math.PI*p.x/N.clientHeight),C(2*Math.PI*p.y/N.clientHeight),u.copy(d)}function S(U){if(E.length===1)v.set(U.pageX,U.pageY);else{let N=Ut(U),ae=.5*(U.pageX+N.x),de=.5*(U.pageY+N.y);v.set(ae,de)}f.subVectors(v,g).multiplyScalar(n.panSpeed),re(f.x,f.y),g.copy(v)}function ne(U){let N=Ut(U),ae=U.pageX-N.x,de=U.pageY-N.y,P=Math.sqrt(ae*ae+de*de);_.set(0,P),m.set(0,Math.pow(_.y/x.y,n.zoomSpeed)),pe(m.y),x.copy(_);let Me=(U.pageX+N.x)*.5,ye=(U.pageY+N.y)*.5;G(Me,ye)}function $(U){n.enableZoom&&ne(U),n.enablePan&&S(U)}function J(U){n.enableZoom&&ne(U),n.enableRotate&&Y(U)}function oe(U){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(U.pointerId),n.domElement.addEventListener("pointermove",fe),n.domElement.addEventListener("pointerup",_e)),Fe(U),U.pointerType==="touch"?Ue(U):Se(U))}function fe(U){n.enabled!==!1&&(U.pointerType==="touch"?lt(U):Re(U))}function _e(U){Ne(U),E.length===0&&(n.domElement.releasePointerCapture(U.pointerId),n.domElement.removeEventListener("pointermove",fe),n.domElement.removeEventListener("pointerup",_e)),n.dispatchEvent(Th),s=i.NONE}function Se(U){let N;switch(U.button){case 0:N=n.mouseButtons.LEFT;break;case 1:N=n.mouseButtons.MIDDLE;break;case 2:N=n.mouseButtons.RIGHT;break;default:N=-1}switch(N){case pi.DOLLY:if(n.enableZoom===!1)return;Z(U),s=i.DOLLY;break;case pi.ROTATE:if(U.ctrlKey||U.metaKey||U.shiftKey){if(n.enablePan===!1)return;me(U),s=i.PAN}else{if(n.enableRotate===!1)return;B(U),s=i.ROTATE}break;case pi.PAN:if(U.ctrlKey||U.metaKey||U.shiftKey){if(n.enableRotate===!1)return;B(U),s=i.ROTATE}else{if(n.enablePan===!1)return;me(U),s=i.PAN}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(gl)}function Re(U){switch(s){case i.ROTATE:if(n.enableRotate===!1)return;w(U);break;case i.DOLLY:if(n.enableZoom===!1)return;T(U);break;case i.PAN:if(n.enablePan===!1)return;k(U);break}}function Ee(U){n.enabled===!1||n.enableZoom===!1||s!==i.NONE||(U.preventDefault(),n.dispatchEvent(gl),te(U),n.dispatchEvent(Th))}function we(U){n.enabled===!1||n.enablePan===!1||I(U)}function Ue(U){switch(yn(U),E.length){case 1:switch(n.touches.ONE){case mi.ROTATE:if(n.enableRotate===!1)return;Q(U),s=i.TOUCH_ROTATE;break;case mi.PAN:if(n.enablePan===!1)return;O(U),s=i.TOUCH_PAN;break;default:s=i.NONE}break;case 2:switch(n.touches.TWO){case mi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;q(U),s=i.TOUCH_DOLLY_PAN;break;case mi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;se(U),s=i.TOUCH_DOLLY_ROTATE;break;default:s=i.NONE}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(gl)}function lt(U){switch(yn(U),s){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Y(U),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;S(U),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;$(U),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;J(U),n.update();break;default:s=i.NONE}}function Ae(U){n.enabled!==!1&&U.preventDefault()}function Fe(U){E.push(U.pointerId)}function Ne(U){delete D[U.pointerId];for(let N=0;N<E.length;N++)if(E[N]==U.pointerId){E.splice(N,1);return}}function yn(U){let N=D[U.pointerId];N===void 0&&(N=new ce,D[U.pointerId]=N),N.set(U.pageX,U.pageY)}function Ut(U){let N=U.pointerId===E[0]?E[1]:E[0];return D[N]}n.domElement.addEventListener("contextmenu",Ae),n.domElement.addEventListener("pointerdown",oe),n.domElement.addEventListener("pointercancel",_e),n.domElement.addEventListener("wheel",Ee,{passive:!1}),this.update()}};var Rh=[{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new A(2.7,0,-2.9),labelY:3.3},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new A(-.4,0,2.3),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new A(-5.2,0,3.4),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new A(5.4,0,3.8),labelY:.8}];function St(r,e,t=1,n=1){let i=document.createElement("canvas");i.width=r,i.height=r;let s=i.getContext("2d");e(s,r);let a=new wr(i);return a.wrapS=Vi,a.wrapT=Vi,a.repeat.set(t,n),a.colorSpace=ft,a.needsUpdate=!0,a}var Le=(()=>{let r=(m,y,M,b,E,D)=>{let L=m.createRadialGradient(y,M,0,y,M,b);L.addColorStop(0,E),L.addColorStop(1,D),m.fillStyle=L,m.beginPath(),m.arc(y,M,b,0,Math.PI*2),m.fill()},e=St(256,(m,y)=>{m.fillStyle="#3f8258",m.fillRect(0,0,y,y);for(let M=0;M<65;M++){let b=(Math.sin(M*12.9898)*43758.5453%1+1)%1*y,E=(Math.sin(M*78.233)*19283.13%1+1)%1*y,D=18+M%26;r(m,b,E,D,M%2===0?"rgba(92,168,112,0.22)":"rgba(38,88,56,0.2)","rgba(63,130,88,0)")}for(let M=0;M<160;M++){let b=(Math.sin(M*45.1)*9182.3%1+1)%1*y,E=(Math.sin(M*91.7)*3719.7%1+1)%1*y;r(m,b,E,3+M%4,"rgba(167,243,208,0.14)","rgba(167,243,208,0)")}},3,3),t=St(256,(m,y)=>{m.fillStyle="#cfd8e3",m.fillRect(0,0,y,y);for(let M=0;M<80;M++){let b=(Math.sin(M*19.7)*24182.3%1+1)%1*y,E=(Math.sin(M*53.3)*17192.7%1+1)%1*y,D=16+M%28;r(m,b,E,D,M%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let M=0;M<140;M++){let b=(Math.sin(M*31.3)*11923.1%1+1)%1*y,E=(Math.sin(M*67.1)*28192.7%1+1)%1*y;r(m,b,E,4+M%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),n=St(256,(m,y)=>{m.fillStyle="#9b6d43",m.fillRect(0,0,y,y);let M=32;for(let b=0;b<y/M;b++){let E=b*M,D=m.createLinearGradient(0,E,0,E+M);D.addColorStop(0,"rgba(69,26,3,0.16)"),D.addColorStop(.15,b%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),D.addColorStop(.85,"rgba(0,0,0,0)"),D.addColorStop(1,"rgba(45,20,6,0.26)"),m.fillStyle=D,m.fillRect(0,E,y,M);for(let L=0;L<10;L++)r(m,(L*37+b*23)%y,E+8+L*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),i=St(256,(m,y)=>{let b=y/8;for(let E=0;E<8;E++){let D=m.createLinearGradient(E*b,0,(E+1)*b,0),L=E%2===0?"#dc2626":"#fef3c7",z=E%2===0?"#b91c1c":"#fde68a";D.addColorStop(0,z),D.addColorStop(.5,L),D.addColorStop(1,z),m.fillStyle=D,m.fillRect(E*b,0,b+1,y)}},1,1),s=St(128,(m,y)=>{m.fillStyle="#ffffff",m.fillRect(0,0,y,y);for(let M=0;M<y;M+=20){let b=m.createLinearGradient(0,M,0,M+20);b.addColorStop(0,"rgba(0,0,0,0.14)"),b.addColorStop(.5,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(0,0,0,0.14)"),m.fillStyle=b,m.fillRect(0,M,y,20)}for(let M=0;M<40;M++)r(m,M*37%y,M*53%y,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),a=St(256,(m,y)=>{let M=m.createLinearGradient(0,0,0,y);M.addColorStop(0,"#d6c5b8"),M.addColorStop(.6,"#c2ac9b"),M.addColorStop(1,"#a68e7c"),m.fillStyle=M,m.fillRect(0,0,y,y);for(let b=0;b<y;b+=64)m.fillStyle="rgba(80,60,45,0.12)",m.fillRect(b,0,2,y);for(let b=0;b<40;b++)r(m,b*41%y,b*67%y,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),o=St(128,(m,y)=>{m.fillStyle="#ffffff",m.fillRect(0,0,y,y);for(let M=0;M<55;M++){let b=(Math.sin(M*19.1)*19283.7%1+1)%1*y,E=(Math.sin(M*47.7)*43758.5%1+1)%1*y;r(m,b,E,14,M%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),l=St(128,(m,y)=>{m.fillStyle="#ffffff",m.fillRect(0,0,y,y);for(let M=0;M<65;M++){let b=(Math.sin(M*23.1)*19283.7%1+1)%1*y,E=(Math.sin(M*61.7)*43758.5%1+1)%1*y;r(m,b,E,12,M%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),c=St(128,(m,y)=>{m.fillStyle="#f8fafc",m.fillRect(0,0,y,y),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([b,E,D])=>{r(m,b,E,D,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),h=St(128,(m,y)=>{m.clearRect(0,0,y,y);let M=m.createRadialGradient(y*.5,y*.72,4,y*.5,y*.52,y*.48);M.addColorStop(0,"rgba(255,255,235,1)"),M.addColorStop(.32,"rgba(253,224,71,0.92)"),M.addColorStop(.62,"rgba(249,115,22,0.58)"),M.addColorStop(.88,"rgba(239,68,68,0.14)"),M.addColorStop(1,"rgba(239,68,68,0)"),m.fillStyle=M,m.fillRect(0,0,y,y)},1,1),u=St(128,(m,y)=>{m.fillStyle="#6d3b1a",m.fillRect(0,0,y,y);for(let M=0;M<y;M+=12){let b=m.createLinearGradient(M,0,M+12,0);b.addColorStop(0,"rgba(30,15,5,0.22)"),b.addColorStop(.5,"rgba(180,110,60,0.12)"),b.addColorStop(1,"rgba(30,15,5,0.22)"),m.fillStyle=b,m.fillRect(M,0,12,y)}},1,1),d=St(128,(m,y)=>{m.fillStyle="#ffffff",m.fillRect(0,0,y,y);for(let M=0;M<70;M++){let b=(Math.sin(M*15.7)*29182.3%1+1)%1*y,E=(Math.sin(M*49.3)*18293.7%1+1)%1*y;r(m,b,E,16,M%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),p=St(128,(m,y)=>{let M=m.createLinearGradient(0,0,y,y);M.addColorStop(0,"#d4dce6"),M.addColorStop(.5,"#eef2f6"),M.addColorStop(1,"#bfc9d6"),m.fillStyle=M,m.fillRect(0,0,y,y);for(let b=0;b<y;b+=2)m.fillStyle=b%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",m.fillRect(0,b,y,1)},1,1),g=St(128,(m,y)=>{let M=m.createLinearGradient(0,0,0,y);M.addColorStop(0,"#ffffff"),M.addColorStop(1,"#e2e8f0"),m.fillStyle=M,m.fillRect(0,0,y,y);for(let b=0;b<160;b++){let E=(Math.sin(b*31.7)*19283.7%1+1)%1*y,D=(Math.sin(b*73.1)*43758.5%1+1)%1*y;m.fillStyle=b%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",m.fillRect(E,D,2,2)}},1,1),v=St(256,(m,y)=>{m.fillStyle="#e3b57c",m.fillRect(0,0,y,y);let M=8,b=y/M;for(let E=0;E<M;E++){let D=E*b,L=m.createLinearGradient(0,D,0,D+b);L.addColorStop(0,"rgba(120,53,15,0.18)"),L.addColorStop(.14,E%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),L.addColorStop(.88,"rgba(0,0,0,0)"),L.addColorStop(1,"rgba(92,45,14,0.24)"),m.fillStyle=L,m.fillRect(0,D,y,b);for(let z=0;z<6;z++)m.fillStyle="rgba(120,53,15,0.12)",m.fillRect((z*43+E*29)%(y-18),D+b*.45,16,1.5)}},1,1),f=St(128,(m,y)=>{m.fillStyle="#262c36",m.fillRect(0,0,y,y);for(let M=0;M<220;M++){let b=(Math.sin(M*17.3)*29182.3%1+1)%1*y,E=(Math.sin(M*53.9)*18293.7%1+1)%1*y;m.fillStyle=M%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",m.fillRect(b,E,2,2)}},1,1),x=St(128,(m,y)=>{m.fillStyle="#54ccf6",m.fillRect(0,0,y,y);for(let M=0;M<16;M++)m.fillStyle=M%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",m.fillRect(M*19%(y-8),M*23%y,5,24)},1,2),_=St(128,(m,y)=>{m.fillStyle="#54ccf6",m.fillRect(0,0,y,y);for(let M=0;M<24;M++){let b=(Math.sin(M*17.1)*19283.7%1+1)%1*y,E=(Math.sin(M*43.3)*43758.5%1+1)%1*y;r(m,b,E,12+M%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:e,rock:t,wood:n,awning:i,soil:s,tent:a,feather:o,fur:l,cowSpots:c,flame:h,bark:u,foliage:d,metalBrushed:p,enamelCoat:g,bambooTop:v,castIron:f,water:x,poolWater:_}})(),op=(()=>{let r=new Uint8Array([122,168,216,255]),e=new js(r,4,1,oh);return e.minFilter=kt,e.magFilter=kt,e.needsUpdate=!0,e})();function he(r,e=.82,t=.06,n={}){if(t>=.38||n.transparent)return new $i({color:r,roughness:e,metalness:t,flatShading:!1,...n});let i={...n};return delete i.roughness,delete i.metalness,new na({color:r,gradientMap:op,...i})}function Ch(r,e=1.035,t=2498870){if(!r||!r.geometry)return r;let n=new H(r.geometry,new qt({color:t,side:Tt}));return n.scale.setScalar(e),r.add(n),r}var vl=new Map;function lp(r){if(!vl.has(r)){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(15, 23, 42, 0.78)",i.beginPath(),i.arc(64,58,44,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 255, 0.75)",i.lineWidth=4,i.stroke(),i.beginPath(),i.moveTo(52,98),i.lineTo(64,118),i.lineTo(76,98),i.closePath(),i.fill(),i.font="54px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(r,64,60);let s=new wr(n);s.colorSpace=ft,vl.set(r,s)}let e=new Er({map:vl.get(r),transparent:!0,depthTest:!1}),t=new Xs(e);return t.scale.set(.46,.46,1),t}function cp(r,e){let t=pt[r]||pt.chicken,n=new We,i=r==="chicken"||r==="duck",s=i?Le.feather:r==="cow"?Le.cowSpots:Le.fur,a=he(r==="cow"?16777215:t.bodyColor,.74,.04,{map:s}),o=he(t.accentColor,.65,.05),l=he(1777192,.2),c=null,h=null;if(i){let u=new H(new gt(.28,0),a);u.scale.set(.95,.88,1.2),u.position.y=.28,u.castShadow=!0,n.add(u);for(let v of[-1,1]){let f=new H(new be(.08,.18,.34),a);f.position.set(v*.24,.3,-.02),f.rotation.z=v*-.18,f.rotation.x=.12,f.castShadow=!0,n.add(f);let x=new H(new De(.025,.025,.14,5),o);x.position.set(v*.09,.07,.02),n.add(x)}let d=new H(new Et(.11,.22,5),a);d.position.set(0,.37,-.3),d.rotation.x=-.65,n.add(d),h=d,c=new We,c.position.set(0,.44,.14),n.add(c);let p=new H(new gt(.18,0),a);if(p.position.set(0,.08,.03),p.castShadow=!0,c.add(p),r==="chicken"){let v=new H(new be(.05,.1,.14),he(14427686,.6));v.position.set(0,.24,.03),c.add(v)}let g=new H(r==="duck"?new be(.14,.05,.16):new Et(.05,.12,5),o);g.position.set(0,.06,.21),r==="chicken"&&(g.rotation.x=Math.PI/2),c.add(g);for(let v of[-1,1]){let f=new H(new be(.036,.036,.036),l);f.position.set(v*.1,.11,.16),c.add(f)}}else{let u=new H(new be(.48,.36,.68),a);if(u.position.y=.36,u.castShadow=!0,n.add(u),r==="sheep"){let v=he(16777215,.92,.02);[[0,.42,.05,.32],[-.18,.38,-.1,.24],[.18,.38,-.1,.24],[0,.4,-.24,.25],[0,.56,.35,.14]].forEach(([f,x,_,m])=>{let y=new H(new gt(m,1),v);y.position.set(f,x,_),y.castShadow=!0,n.add(y)})}c=new We,c.position.set(0,.46,.28),n.add(c);let d=new H(new be(.35,.32,.34),r==="sheep"?he(3359061,.8):a);d.position.set(0,.04,.14),d.castShadow=!0,c.add(d);let p=new H(new be(.22,.14,.11),o);p.position.set(0,-.02,.32),c.add(p);for(let v of[-1,1]){let f=new H(new be(.12,.08,.1),a);if(f.position.set(v*.21,.14,.1),f.rotation.z=v*-.35,c.add(f),r==="cow"){let _=new H(new Et(.04,.14,5),he(16708551,.5));_.position.set(v*.13,.25,.14),_.rotation.z=v*-.35,c.add(_)}let x=new H(new be(.04,.04,.04),l);x.position.set(v*.1,.08,.31),c.add(x);for(let _ of[-.2,.2]){let m=new H(new De(.052,.046,.22,6),a);m.position.set(v*.15,.11,_),n.add(m);let y=new H(new De(.05,.052,.05,6),o);y.position.set(v*.15,.025,_),n.add(y)}}let g=new H(new De(.025,.018,.22,5),o);g.position.set(0,.4,-.38),g.rotation.x=.55,n.add(g),h=g}return n.userData={animalId:r,headGroup:c,tail:h},n.scale.setScalar(t.scale*(e?.92:.56)),n}var ga=class{constructor(e,t,n,i={}){this.canvas=e,this.labelsContainer=t,this.store=n,this.callbacks=i,this.mode="island",this.clock=new oa,this.elapsed=0,this.raycaster=new la,this.pointer=new ce,this.plotMeshes=[],this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Vs,this.scene.background=new Te(727340),this.scene.fog=new ks(13101307,36,98),this.camera=new It(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new br({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ll,this.renderer.toneMapping=hl,this.renderer.toneMappingExposure=1.08,this.controls=new fa(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65}_initLighting(){this.hemiLight=new ia(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new aa(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=15;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new sa(16747556,2.4,9),this.fireLight.position.set(-.9,1.2,.5),this.scene.add(this.fireLight);let t=new it,n=[];for(let i=0;i<180;i++)n.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new Ce(n,3)),this.stars=new qs(t,new Sr({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,n=e/t;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){if(n<1){let i=Math.min(1.65,Math.max(1.1,.85/n));this.camera.position.set(0,5.4*i,7.6*i)}else this.camera.position.set(0,5.2,7.4);this.controls?(this.controls.target.set(0,.7,-.5),this.controls.minDistance=5,this.controls.maxDistance=18,this.controls.update()):this.camera.lookAt(0,.7,-.5);return}if(n<1){let i=Math.min(3.8,Math.max(1.25,1.56/n));this.camera.position.set(0,6.2*i,20.5*i),this.controls?(this.controls.target.set(0,-2.8,.2),this.controls.minDistance=14,this.controls.maxDistance=110,this.controls.update()):this.camera.lookAt(0,-2.8,.2)}else this.camera.position.set(0,7.6,26.5),this.controls?(this.controls.target.set(0,-2.8,.2),this.controls.minDistance=12,this.controls.maxDistance=65,this.controls.update()):this.camera.lookAt(0,-2.8,.2);this._updateFogRange()}_buildIslandScene(){this.islandGroup=new We,this.scene.add(this.islandGroup);let e=N=>1+.11*Math.sin(N*2+.4)+.08*Math.cos(N*3-.9)+.05*Math.sin(N*5+1.2),t=Math.atan2(7.35,-1.5),i=9.2*e(t)-1.35,s=Math.cos(t)*i,a=Math.sin(t)*i,o=[{x:-4.8,z:-4.4,rx:2.3,rz:2.3},{x:2.7,z:-2.9,rx:2.9,rz:2.4},{x:.35,z:2.25,rx:2.1,rz:1.5},{x:-5.2,z:3.4,rx:2.5,rz:2.2},{x:5.4,z:3.8,rx:2.1,rz:1.9},{x:s,z:a,rx:1.5,rz:1.5},{x:-7.4,z:-.3,rx:1.1,rz:1.1},{x:-1,z:-6.5,rx:1.1,rz:1.1},{x:6.6,z:-.2,rx:1.1,rz:1.1},{x:7.2,z:1.1,rx:1,rz:1},{x:1.6,z:6.8,rx:1.1,rz:1.1}],l=(N,ae,de)=>{let P=de>.86?on.clamp((1-de)/.14,0,1):1;for(let Me of o){let ye=Math.hypot((N-Me.x)/Me.rx,(ae-Me.z)/Me.rz);ye<1.35&&(P*=on.clamp((ye-.85)/.5,0,1))}return P},c=48,h=14,u=4,d=[],p=[],g=[],v=[],f=new Te(16777215),x=new Te(16187368),_=new Te(13823446),m=new Te(7049054),y=new Te(2972236),M=new Te,b=(N,ae,de,P)=>(d.push(N,ae,de),p.push(N/18+.5,de/18+.5),g.push(P.r,P.g,P.b),d.length/3-1),E=(N,ae,de=Math.hypot(N,ae)/9.2)=>{let P=l(N,ae,de);return(.24*Math.sin(N*.48+.5)*Math.cos(ae*.45-.3)+.14*Math.sin((N+ae)*.65)+.08*Math.cos((N-ae)*.9))*P},D=b(0,0,0,f),L=[];for(let N=1;N<=h;N++){L.push(d.length/3);let ae=N/h;for(let de=0;de<c;de++){let P=de/c*Math.PI*2,Me=9.2*ae*e(P),ye=Math.cos(P)*Me,Ge=Math.sin(P)*Me,Je=E(ye,Ge,ae),rt=0,st=Math.hypot(ye-s,Ge-a);st<1.15&&(rt=Math.cos(st/1.15*(Math.PI*.5)),Je-=.16*rt),M.copy(f),Je>.02?M.lerp(x,Math.min(1,Je*2.5)):Je<-.02&&rt===0&&M.lerp(_,Math.min(1,-Je*3)),rt>0&&M.lerp(y,rt*.7),b(ye,Je,Ge,M)}}for(let N=0;N<c;N++){let ae=(N+1)%c;v.push(D,L[0]+ae,L[0]+N)}for(let N=0;N<h-1;N++){let ae=L[N],de=L[N+1];for(let P=0;P<c;P++){let Me=(P+1)%c;v.push(ae+P,ae+Me,de+Me),v.push(ae+P,de+Me,de+P)}}let z=[];for(let N=0;N<=u;N++){z.push(d.length/3);let ae=N/u,de=on.lerp(1,.92,ae);for(let P=0;P<c;P++){let Me=P/c*Math.PI*2,ye=9.2*e(Me)*de,Ge=Math.cos(Me)*ye,Je=Math.sin(Me)*ye,rt=.16*Math.sin(Me*5+.7)+.1*Math.cos(Me*9-.4)+.06*Math.sin(Me*13+1.1),st=-.82*ae+rt*ae;M.copy(f).lerp(m,ae),b(Ge,st,Je,M)}}for(let N=0;N<u;N++){let ae=z[N],de=z[N+1];for(let P=0;P<c;P++){let Me=(P+1)%c;v.push(ae+P,de+Me,ae+Me),v.push(ae+P,de+P,de+Me)}}let W=new it;W.setAttribute("position",new Ce(d,3)),W.setAttribute("uv",new Ce(p,2)),W.setAttribute("color",new Ce(g,3)),W.setIndex(v),W.computeVertexNormals();let C=new H(W,he(16777215,.88,.04,{map:Le.grass,vertexColors:!0}));C.receiveShadow=!0,this.islandGroup.add(C);let V=[11187910,10135738,12635096],X=new Et(9.3,9.4,48,12),re=X.attributes.position,pe=new Float32Array(re.count*3),K=new A,G=new Te(6589538),j=new Te(10137764),B=new Te(12109524),Z=new Te(8294307),me=new Te;for(let N=0;N<re.count;N++){K.fromBufferAttribute(re,N);let ae=Math.hypot(K.x,K.z),de=1-on.clamp((K.y+4.7)/9.4,0,1);if(ae>.15){let P=Math.atan2(-K.z,K.x),Me=1+(e(P)-1)*(.25+.75*de),ye=Math.atan2(K.z,K.x),Ge=1-Math.pow(de,3)*.72,Je=(Math.sin(ye*4+K.y*.45)*.58+Math.cos(ye*7-K.y*.6)*.28)*Ge,rt=Math.sin(K.y*1.15+ye*2)*.32*Math.sin(de*Math.PI),st=Math.max(.42,Me*((ae+Je+rt)/ae));K.x*=st,K.z*=st,re.setXYZ(N,K.x,K.y,K.z)}de>.88?me.copy(j).lerp(G,(de-.88)/.12):de>.5?me.copy(B).lerp(j,(de-.5)/.38):me.copy(Z).lerp(B,de/.5),pe[N*3]=me.r,pe[N*3+1]=me.g,pe[N*3+2]=me.b}X.setAttribute("color",new Rt(pe,3)),X.computeVertexNormals();let w=new H(X,he(16777215,.92,.04,{map:Le.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));w.rotation.x=Math.PI,w.position.y=-4.88,w.castShadow=!0,w.receiveShadow=!1,this.islandGroup.add(w);for(let N=0;N<3;N++){let ae=N/3*Math.PI*2+.5,de=new Et(.9,2.8,12,4),P=new H(de,he(V[(N+1)%3],.92,.04,{map:Le.rock}));P.rotation.x=Math.PI+(N%2===0?.08:-.08),P.rotation.z=N%2===0?-.08:.08,P.position.set(Math.cos(ae)*1.25,-8.3-N%2*.35,Math.sin(ae)*1.25),this.islandGroup.add(P);let Me=new H(new Yi(.34+N%2*.12,1),he(V[N%3],.9,.04,{map:Le.rock}));Me.scale.set(1.15,.85,1),Me.position.set(Math.cos(ae+.6)*(3+N%2*1.1),-8.6-N%3*.5,Math.sin(ae+.6)*(3+N%2*1.1)),this.islandGroup.add(Me)}let T=he(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let N=0;N<8;N++){let ae=N/8*Math.PI*2+.35,de=new H(new Ht(.68,0),T);de.scale.set(.62,1.7,.62);let P=N%2===0?5.9:4.1,Me=N%2===0?-3.1:-5.3;de.position.set(Math.cos(ae)*P,Me,Math.sin(ae)*P),de.rotation.set(Math.sin(ae)*.45,ae,Math.cos(ae)*.45),this.islandGroup.add(de),this.crystals.push(de)}let k=[[-3.3,-2.4],[-2.1,-.6],[-1.2,1],[-.4,2.3],[.9,.4],[1.7,-.8],[-2.3,2.6],[-3.2,3],[2.1,2.7],[3.5,3.2]],te=he(12240596,.88,.04,{map:Le.rock});k.forEach(([N,ae],de)=>{let P=.4+de%2*.07,Me=.56+de%2*.08,ye=new De(P,Me,.18,9,2),Ge=ye.attributes.position,Je=new A;for(let Ze=0;Ze<Ge.count;Ze++){Je.fromBufferAttribute(Ge,Ze);let Dt=Math.hypot(Je.x,Je.z);if(Dt>.05){let dt=Math.atan2(Je.z,Je.x),et=1+.08*Math.sin(dt*3+de*1.3)+.05*Math.cos(dt*5-de);Je.x*=et,Je.z*=et}if(Je.y>.05){let dt=Math.min(1,Dt/P);Je.y+=.035*(1-dt*dt)}Ge.setXYZ(Ze,Je.x,Je.y,Je.z)}ye.computeVertexNormals();let rt=new H(ye,te),st=E(N,ae);rt.position.set(N,st+.03,ae),rt.rotation.y=de*.85,rt.castShadow=!0,rt.receiveShadow=!0,this.islandGroup.add(rt)}),this.swayingFlora=[];let I=he(5021279,.86,.02),Q=he(6601332,.86,.02),O=he(4164178,.9,.02),q=[16707722,16622767,16317180,14202110].map(N=>he(N,.68,.02)),se=[],Y=(N,ae)=>{let de=Math.atan2(ae,N),P=Math.hypot(N,ae);if(P<.8||P>8.15*e(de))return!1;for(let Me of o)if(Math.hypot((N-Me.x)/(Me.rx+.42),(ae-Me.z)/(Me.rz+.42))<1)return!1;for(let[Me,ye]of k)if(Math.hypot(N-Me,ae-ye)<.98)return!1;for(let[Me,ye]of se)if(Math.hypot(N-Me,ae-ye)<.68)return!1;return!0},S=new Et(.068,.34,4);S.translate(0,.16,0);let ne=new gt(.15,0),$=new gt(.062,0);for(let N=0;N<480&&se.length<52;N++){let ae=Math.sin(N*12.9898+1.7)*43758.5453%1,de=Math.sin(N*78.233+3.1)*19283.13%1,P=((ae+1)%1-.5)*17.6,Me=((de+1)%1-.5)*17.6;if(!Y(P,Me))continue;se.push([P,Me]);let ye=new We,Ge=E(P,Me);ye.position.set(P,Ge-.025,Me);let Je=.88+N%4*.16;ye.scale.setScalar(Je);let rt=new H(ne,O);rt.scale.set(1.45,.34,1.35),rt.position.y=.02,ye.add(rt);let st=10+N%4;for(let Ze=0;Ze<st;Ze++){let Dt=Ze/st*Math.PI*2+N*.37+Ze%2*.2,dt=Ze%2===0,et=new H(S,Ze%3===0?Q:I),wt=dt?.09:.035,zt=dt?.52+Ze%3*.08:.18+Ze%3*.06;et.position.set(Math.cos(Dt)*wt,0,Math.sin(Dt)*wt),et.rotation.order="YXZ",et.rotation.y=-Dt,et.rotation.x=zt;let Yn=dt?.68+Ze%3*.14:.92+Ze%3*.18;et.scale.set(1+Ze%2*.25,Yn,.72),ye.add(et)}if(N%3===0){let Ze=q[N%q.length],Dt=q[(N+2)%q.length],dt=4+N%3;for(let et=0;et<dt;et++){let wt=et/dt*Math.PI*2+N*.7,zt=.06+et%2*.08,Yn=.17+et%3*.065,Nn=new H(S,I);Nn.scale.set(.42,Yn/.32,.42),Nn.position.set(Math.cos(wt)*zt,0,Math.sin(wt)*zt),Nn.rotation.z=Math.cos(wt)*.12,Nn.rotation.x=Math.sin(wt)*.12;let On=new H($,et%3===0?Dt:Ze),fi=.75+et%3*.22;On.scale.set(fi*1.15,fi*.62,fi*1.15),On.position.set(Math.cos(wt)*(zt+.015),Yn,Math.sin(wt)*(zt+.015)),ye.add(Nn,On)}}this.islandGroup.add(ye),this.swayingFlora.push({group:ye,phase:P*.45+Me*.35+N*.2,amp:.075+N%3*.02})}[[-7.4,-.3,.95],[-1,-6.5,1.02],[6.6,-.2,.88],[7.2,1.1,.72],[1.6,6.8,.84]].forEach(([N,ae,de])=>{let P=this._makePineTree();P.position.set(N,0,ae),P.scale.setScalar(de),this.islandGroup.add(P)});let oe=new We;oe.position.set(s,0,a),oe.rotation.y=Math.PI/2-t;let fe=new H(new hi(.92,18),he(805486,.4,.05));fe.rotation.x=-Math.PI/2,fe.position.y=-.05,oe.add(fe);let _e=new H(new hi(.88,22),new qt({map:Le.poolWater,transparent:!0,opacity:.92}));_e.rotation.x=-Math.PI/2,_e.position.y=.036,oe.add(_e);let Se=he(9741240,.9,.04,{map:Le.rock});for(let N=0;N<8;N++){let ae=N/7*Math.PI*1.38+Math.PI*.81,de=new H(new gt(.24+N%2*.08,0),Se);de.position.set(Math.cos(ae)*.95,.08,Math.sin(ae)*.95),oe.add(de)}[-.46,.46].forEach(N=>{let ae=new H(new gt(.22,0),Se);ae.scale.set(.95,.78,1.8),ae.position.set(N,.05,1.12),oe.add(ae)});let Re=[[.74,.037,.64],[.98,.037,.66],[1.26,.032,.7],[1.48,-.01,.72],[1.62,-.14,.74],[1.72,-.36,.74],[1.8,-.8,.75],[2.02,-5,.78]],Ee=[],we=[],Ue=[],lt=0;for(let N=0;N<Re.length;N++){let[ae,de,P]=Re[N];if(N>0){let[ye,Ge]=Re[N-1];lt+=Math.hypot(ae-ye,de-Ge)}let Me=1-lt*.18;if(Ee.push(-P*.5,de,ae,P*.5,de,ae),we.push(0,Me,1,Me),N<Re.length-1){let ye=N*2;Ue.push(ye,ye+2,ye+1,ye+1,ye+2,ye+3)}}let Ae=new it;Ae.setAttribute("position",new Ce(Ee,3)),Ae.setAttribute("uv",new Ce(we,2)),Ae.setIndex(Ue),Ae.computeVertexNormals();let Fe=new qt({map:Le.water,transparent:!0,opacity:.92,side:ca}),Ne=new H(Ae,Fe);oe.add(Ne);let yn=he(15792639,.9,0,{transparent:!0,opacity:.85});for(let N=0;N<4;N++){let ae=new H(new gt(.28+N%2*.1,1),yn);ae.position.set((N-1.5)*.24,-5,2.04+N%2*.12),ae.scale.set(1.15,.62,1.05),oe.add(ae)}this.islandGroup.add(oe),[[-3.8,-1.75,6.9,-.35],[2.4,-1.9,6.8,.3],[3.6,-2.15,6,.55]].forEach(([N,ae,de,P],Me)=>{let ye=new H(new Ht(.46,0),T);ye.scale.set(.62,1.7,.62),ye.position.set(N,ae,de),ye.rotation.set(.35,P,(Me%2===0?1:-1)*.25),this.islandGroup.add(ye),this.crystals.push(ye)});let Ut=he(16775920,.95),U=he(14675196,.95);for(let N=0;N<22;N++){let ae=new We,de=4+N%2;for(let ye=0;ye<de;ye++){let Ge=new H(new gt(1.35+ye%3*.42,1),ye===0?U:Ut);Ge.position.set((ye-de*.5)*1.15,ye%2*.32-(ye===0?.35:0),(ye*37%3-1)*.55),Ge.scale.set(1.45,.62,1.15),ae.add(Ge)}let P=N/22*Math.PI*2,Me=12.5+N%4*4.8;ae.position.set(Math.cos(P)*Me,-3.2-N%3*1.35,Math.sin(P)*Me),ae.userData={angle:P,dist:Me,speed:.015+N%3*.008},this.scene.add(ae),this.clouds.push(ae)}this.zoneHitMeshes=[],this._buildTentZone(),this._buildFarmZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildDistantIslands()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(W,C,V,X=3.2,re=3.8,pe=.5)=>{let K=new We,G=Y=>1+.13*Math.sin(Y*2+pe)+.09*Math.cos(Y*3-pe*1.4)+.05*Math.sin(Y*5+pe*.7),j=new De(X,X*1.05,.42,24,2),B=j.attributes.position,Z=new A;for(let Y=0;Y<B.count;Y++){if(Z.fromBufferAttribute(B,Y),Math.hypot(Z.x,Z.z)>.2){let S=G(Math.atan2(Z.z,Z.x));Z.x*=S,Z.z*=S}B.setXYZ(Y,Z.x,Z.y,Z.z)}j.computeVertexNormals();let me=new H(j,he(W,.88,.04,{map:Le.grass}));me.position.y=-.2,K.add(me);let w=new Et(X*.98,re,24,6),T=w.attributes.position,k=new Float32Array(T.count*3),te=new A,I=new Te(C).lerp(new Te(11583183),.35),Q=new Te(C).lerp(new Te(8096670),.35),O=new Te;for(let Y=0;Y<T.count;Y++){te.fromBufferAttribute(T,Y);let S=Math.atan2(te.z,te.x),ne=on.clamp((te.y+re*.5)/re,0,1),$=1+Math.sin(S*4+ne*3.5+pe)*.09*(1-ne*.4),J=G(S);te.x*=J*$,te.z*=J*$,T.setXYZ(Y,te.x,te.y,te.z),O.copy(Q).lerp(I,ne),k[Y*3]=O.r,k[Y*3+1]=O.g,k[Y*3+2]=O.b}w.setAttribute("color",new Rt(k,3)),w.computeVertexNormals();let F=new H(w,he(16777215,.92,.04,{map:Le.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));F.rotation.x=Math.PI,F.position.y=-.38-re*.5,K.add(F);let q=he(V,.22,.25,{emissive:V,emissiveIntensity:1.05});for(let Y=0;Y<3;Y++){let S=Y/3*Math.PI*2+pe,ne=new H(new Ht(.32,0),q);ne.scale.set(.58,1.55,.58),ne.rotation.z=Y%2===0?.25:-.25,ne.position.set(Math.cos(S)*X*.65,-1.35-Y%2*.35,Math.sin(S)*X*.65),K.add(ne)}let se=he(C,.92,.04,{map:Le.rock});for(let Y=0;Y<3;Y++){let S=Y/3*Math.PI*2+pe+.9,ne=new H(new gt(.28+Y%2*.12,0),se);ne.scale.set(1.1,.75,.95),ne.position.set(Math.cos(S)*(X+.85),-.9-Y*.45,Math.sin(S)*(X+.85)),K.add(ne)}return K},t=e(3436620,4674921,3003583,3.2,3.8,.4),n=new H(new be(1.75,.12,1.45),he(9263922,.88,.04,{map:Le.wood}));n.position.set(-.55,.06,-.25);let i=new H(new be(1.35,.88,1.05),he(10186051,.85,.04,{map:Le.wood}));i.position.set(-.55,.52,-.25);let s=new H(new Et(1.12,.78,4),he(3359061,.82));s.rotation.y=Math.PI/4,s.position.set(-.55,1.32,-.25);let a=he(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),o=new H(new be(.32,.3,.06),a);o.position.set(-.55,.56,.28),t.add(n,i,s,o);let l=this._makePineTree();l.scale.setScalar(.46),l.position.set(-1.65,0,.85);let c=this._makePineTree();c.scale.setScalar(.36),c.position.set(.35,0,-1.35),t.add(l,c);let h=new We;h.position.set(1.05,0,.55);let u=new H(new Ht(.34,0),he(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));u.position.y=.82;let d=new H(new Dn(.56,.035,6,18),he(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));d.rotation.x=Math.PI/2,d.position.y=.82,h.add(u,d),this.distantSpinners.push({mesh:u,speed:.9});for(let W=0;W<5;W++){let C=W/5*Math.PI*2,V=new H(new be(.16,.48+W%2*.16,.16),he(6583435,.9));V.position.set(Math.cos(C)*.85,.24,Math.sin(C)*.85),V.rotation.y=-C,h.add(V)}t.add(h),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let p=e(5781052,3879738,16347926,3.4,4.1,1.8),g=he(4674921,.88,.05),v=new H(new be(3.2,.18,1.9),g);v.position.set(0,.09,0);let f=new H(new be(2.6,.16,1.35),g);f.position.set(0,.26,0),p.add(v,f);let x=he(12131356,.6,.18),_=he(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let W of[-.95,.95]){let C=new H(new De(.34,.38,.26,8),g);C.position.set(W,.45,0);let V=new H(new De(.21,.26,2.25,10),x);V.position.set(W,1.55,0);let X=new H(new Ht(.28,0),_);X.position.set(W,2.82,0);let re=new H(new Un(.14,8,8),he(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));re.position.set(W*.65,1.82,.22),p.add(C,V,X,re)}let m=new H(new be(2.55,.2,.38),x);m.position.set(0,2.15,0);let y=new H(new be(2.95,.22,.48),_);y.position.set(0,2.52,0);let M=new H(new Ht(.28,1),_);M.position.set(0,1.48,0),this.distantSpinners.push({mesh:M,speed:1.1}),p.add(m,y,M),p.position.set(11.8,0,-24),p.rotation.y=-.35,p.userData={baseY:0,phase:1.9},this.islandGroup.add(p),this.distantIslands.push(p);let b=e(3029838,2568255,11032055,3.6,4.5,3.1),E=he(4148320,.88,.08),D=he(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let W=0;W<4;W++){let C=W/4*Math.PI*2+.35,V=Math.cos(C)*1.45,X=Math.sin(C)*1.45,re=1.7+W%2*.45,pe=new H(new De(.12,.28,re,4),E);pe.position.set(V,re*.5,X),pe.rotation.y=C+Math.PI/4,pe.rotation.z=W%2===0?.06:-.06;let K=new H(new be(.32,.1,.32),D);K.position.set(V,re*.58,X),K.rotation.y=C,b.add(pe,K)}let L=new H(new Dn(.75,.06,8,22),he(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));L.position.set(0,1.15,0),this.distantSpinners.push({mesh:L,speed:.7}),b.add(L);let z=he(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let W=0;W<6;W++){let C=W/6*Math.PI*2,V=new H(new gt(1.1,1),z);V.scale.set(1.85,.32,1.45),V.position.set(Math.cos(C)*2.25,.1+W%2*.22,Math.sin(C)*2.25),b.add(V)}b.position.set(13.5,2.6,-46),b.userData={baseY:2.6,phase:3.4},this.islandGroup.add(b),this.distantIslands.push(b)}_makePineTree(){let e=new We,t=new H(new De(.13,.24,.95,10),he(10115890,.9,.04,{map:Le.bark}));t.position.y=.48,t.castShadow=!0,e.add(t);let n=new Yi(1,2),i=n.attributes.position,s=new Float32Array(i.count*3),a=new A,o=new Te(2381888),l=new Te(5024121),c=new Te;for(let u=0;u<i.count;u++){a.fromBufferAttribute(i,u);let d=on.clamp((a.y+1)*.5,0,1),p=1.15-d*.88,g=1+Math.sin(Math.atan2(a.z,a.x)*4+d*3)*.08;a.x*=p*g,a.z*=p*g,a.y=(a.y+.5)*1.35+.55,i.setXYZ(u,a.x,a.y,a.z),c.copy(o).lerp(l,d),s[u*3]=c.r,s[u*3+1]=c.g,s[u*3+2]=c.b}n.setAttribute("color",new Rt(s,3)),n.computeVertexNormals();let h=new H(n,he(16777215,.86,.03,{map:Le.foliage,vertexColors:!0}));return h.castShadow=!0,h.receiveShadow=!0,Ch(h,1.032,1914152),e.add(h),e}_registerHit(e,t,n={}){e.userData={zoneId:t,...n},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=new We;e.position.set(-4.8,0,-4.4),e.rotation.y=.38;let t=new H(new be(3.4,.18,3.4),he(12752232,.88,.04,{map:Le.wood}));t.position.y=.09,t.receiveShadow=!0,e.add(t);let n=new Et(1.75,2.2,4);n.rotateY(Math.PI/4);let i=new H(n,he(16777215,.82,.04,{map:Le.tent}));i.position.y=1.28,i.castShadow=!0,Ch(i,1.028,3878437),e.add(i);let s=new H(new De(.05,.05,2.8,6),he(7877903));s.position.y=1.55,e.add(s);let a=new H(new be(.8,.4,.05),he(16498468,.4,.2,{emissive:14251782,emissiveIntensity:.3}));a.position.set(.42,2.7,0),e.add(a);let o=Math.atan2(1.75*Math.SQRT1_2,2.2),l=new H(new be(.66,.96,.04),he(2824978,.92));l.position.set(0,.66,.98),l.rotation.x=-o,e.add(l);let c=he(16777215,.82,.04,{map:Le.tent});for(let u of[-1,1]){let d=new H(new De(.055,.07,.96,6),c);d.position.set(u*.35,.66,.99),d.rotation.x=-o,d.rotation.z=u*.12,e.add(d)}let h=new H(new be(.6,.6,.6),he(13935475,.84,.05,{map:Le.wood}));h.position.set(1.25,.45,-.8),h.castShadow=!0,e.add(h),this.islandGroup.add(e)}_buildFarmZone(){let e=new We;e.position.set(2.7,0,-2.9),e.rotation.y=-.18;let t=new H(new be(4.8,.14,3.8),he(10120002,.9,.04,{map:Le.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let v=0;v<12;v++){let f=v%4,x=Math.floor(v/4),_=(f-1.5)*1.1,m=(x-1)*1.1,y=new We;y.position.set(_,.12,m);let M=new H(new be(.95,.12,.95),he(7029800,.95,.02,{map:Le.soil}));M.receiveShadow=!0,y.add(M);let b=new We;b.position.y=.08,y.add(b),this._registerHit(M,"farm",{plotIndex:v}),e.add(y),this.plotMeshes.push({slotGroup:y,soil:M,cropHolder:b,index:v})}this.greenhouseGroup=new We;let n=he(14870768,.36,.62,{map:Le.metalBrushed}),i=new $i({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:ca}),s=he(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),a=1.62,o=2.28,l=2.36,c=1.86;[-l,0,l].forEach(v=>{[-c,c].forEach(_=>{let m=new H(new be(.08,a-.1,.08),n);m.position.set(v,(a+.1)*.5,_),m.castShadow=!0,this.greenhouseGroup.add(m)});let f=Math.hypot(c,o-a),x=Math.atan2(o-a,c);[-1,1].forEach(_=>{let m=new H(new be(.06,.06,f),n);m.position.set(v,(a+o)*.5,_*c*.5),m.rotation.x=-_*x,this.greenhouseGroup.add(m)})});let h=new H(new be(l*2+.1,.08,.08),n);h.position.set(0,o,0),this.greenhouseGroup.add(h);let u=new H(new be(l*1.75,.04,.09),s);u.position.set(0,o-.06,0),this.greenhouseGroup.add(u),[-c,c].forEach(v=>{let f=new H(new be(l*2+.08,.07,.07),n);f.position.set(0,a,v),this.greenhouseGroup.add(f)}),[-l,l].forEach(v=>{let f=new H(new be(.07,.07,c*2),n);f.position.set(v,a,0),this.greenhouseGroup.add(f)});let d=Math.hypot(c,o-a),p=Math.atan2(o-a,c);[-1,1].forEach(v=>{let f=new H(new In(l*2,d),i);f.position.set(0,(a+o)*.5,v*c*.5),f.rotation.x=Math.PI/2-v*p,this.greenhouseGroup.add(f)}),[-l,l].forEach(v=>{let f=new H(new In(c*2,a-.12),i);f.position.set(v,(a+.12)*.5,0),f.rotation.y=Math.PI/2,this.greenhouseGroup.add(f)});let g=new H(new In(l*2,a-.12),i);g.position.set(0,(a+.12)*.5,-c),this.greenhouseGroup.add(g),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e)}_buildCampfireZone(){let e=new We;e.position.set(-.4,0,2.3);for(let G=0;G<7;G++){let j=G/7*Math.PI*2,B=new H(new gt(.2,0),he(9741240,.92,.05,{map:Le.rock}));B.position.set(Math.cos(j)*.72,.13,Math.sin(j)*.72),B.castShadow=!0,e.add(B)}let t=he(7028257,.92,.04,{map:Le.bark});for(let G=0;G<3;G++){let j=new H(new De(.085,.1,1.1,6),t),B=G/3*Math.PI;j.position.set(Math.cos(B)*.05,.13+G*.02,Math.sin(B)*.05),j.rotation.z=Math.PI/2-.14,j.rotation.y=B,j.castShadow=!0,e.add(j)}let n=new H(new De(.38,.44,.09,8),he(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));n.position.y=.07,e.add(n),this.flameParts=[];let i=new qt({map:Le.flame,transparent:!0,opacity:.92,blending:cl,depthWrite:!1,side:ca});for(let G=0;G<3;G++){let j=new H(new In(.95,1.18),i);j.position.set(0,.58,0),j.rotation.y=G/3*Math.PI,e.add(j),this.flameParts.push(j)}let s=new H(new Un(.18,12,10),new qt({color:16707722,transparent:!0,opacity:.72,blending:cl,depthWrite:!1}));s.scale.set(.85,1.45,.85),s.position.y=.38,e.add(s),this.flameParts.push(s),this.flameSparks=[];for(let G=0;G<4;G++){let j=new H(new Ht(.045,0),he(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));j.position.set((G-1.5)*.1,.6+G*.25,(G%2-.5)*.14),j.userData={baseX:j.position.x,baseZ:j.position.z,phase:G*1.6},e.add(j),this.flameSparks.push(j)}this.kitchenGroup=new We,this.kitchenGroup.position.set(1.48,0,-.18);let a=he(14410990,.34,.72,{map:Le.metalBrushed}),o=he(4674921,.42,.65,{map:Le.metalBrushed}),l=he(5205842,.72,.12,{map:Le.enamelCoat}),c=he(14074789,.74,.08,{map:Le.enamelCoat}),h=he(16777215,.68,.04,{map:Le.bambooTop}),u=he(16777215,.62,.45,{map:Le.castIron}),d=he(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([G,j])=>{let B=new H(new De(.028,.028,.72,8),a);B.position.set(G,.36,j),B.castShadow=!0,this.kitchenGroup.add(B);let Z=new H(new De(.04,.044,.05,8),d);Z.position.set(G,.025,j),this.kitchenGroup.add(Z)}),[-.62,.62].forEach(G=>{let j=new H(new be(.026,.026,.76),o);j.position.set(G,.36,0),j.rotation.x=.62,this.kitchenGroup.add(j);let B=new H(new be(.026,.026,.76),o);B.position.set(G,.36,0),B.rotation.x=-.62,this.kitchenGroup.add(B)});let g=new H(new be(.64,.44,.62),l);g.position.set(-.28,.42,0),g.castShadow=!0,this.kitchenGroup.add(g);let v=new H(new be(.54,.34,.03),c);v.position.set(-.28,.42,.315),this.kitchenGroup.add(v);let f=new H(new be(.16,.03,.03),d);f.position.set(-.28,.5,.335),this.kitchenGroup.add(f);let x=new H(new be(.52,.035,.58),o);x.position.set(.34,.24,0),this.kitchenGroup.add(x);let _=new H(new be(.76,.06,.76),h);_.position.set(-.31,.73,0),_.castShadow=!0,_.receiveShadow=!0,this.kitchenGroup.add(_);let m=new H(new be(.66,.08,.74),a);m.position.set(.36,.74,0),m.castShadow=!0,this.kitchenGroup.add(m);let y=new H(new be(.42,.025,.34),he(16109737,.72,.03,{map:Le.bambooTop}));y.position.set(-.32,.77,.06),this.kitchenGroup.add(y),[.2,.52].forEach(G=>{let j=new H(new Dn(.085,.016,6,14),he(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));j.rotation.x=Math.PI/2,j.position.set(G,.785,.02),this.kitchenGroup.add(j);let B=new H(new Dn(.125,.014,6,8),u);B.rotation.x=Math.PI/2,B.position.set(G,.805,.02),this.kitchenGroup.add(B);let Z=new H(new De(.028,.028,.03,10),he(14251782,.35,.5));Z.rotation.x=Math.PI/2,Z.position.set(G,.74,.38),this.kitchenGroup.add(Z)});let M=new H(new be(.66,.24,.025),l);M.position.set(.36,.89,-.35),this.kitchenGroup.add(M),[-.32,.32].forEach(G=>{let j=new H(new be(.025,.24,.52),l);j.position.set(.36+G,.89,-.09),this.kitchenGroup.add(j)});let b=new H(new De(.145,.13,.16,12),u);b.position.set(.2,.89,.02),b.castShadow=!0,this.kitchenGroup.add(b);let E=new H(new De(.15,.15,.025,12),u);E.position.set(.2,.98,.02),this.kitchenGroup.add(E);let D=new H(new Un(.026,8,8),he(16498468,.28,.7));D.position.set(.2,1.01,.02),this.kitchenGroup.add(D);let L=new H(new De(.13,.11,.05,12),u);L.position.set(.52,.835,.02),this.kitchenGroup.add(L);let z=new H(new be(.03,.025,.22),h);z.position.set(.52,.845,.22),this.kitchenGroup.add(z);let W=new H(new De(.02,.02,.82,8),a);W.position.set(-.62,1.14,-.32),this.kitchenGroup.add(W);let C=new H(new De(.02,.02,.82,8),a);C.position.set(.02,1.14,-.32),this.kitchenGroup.add(C);let V=new H(new De(.016,.016,.72,8),a);V.rotation.z=Math.PI/2,V.position.set(-.3,1.52,-.32),this.kitchenGroup.add(V),[-.44,-.28].forEach((G,j)=>{let B=new H(new De(.008,.008,.2,6),a);B.position.set(G,1.4,-.32),this.kitchenGroup.add(B);let Z=j===0?new H(new Un(.032,8,6),a):new H(new be(.055,.07,.012),a);Z.position.set(G,1.29,-.32),this.kitchenGroup.add(Z)});let X=new H(new Et(.08,.06,8),l);X.position.set(-.08,1.43,-.32),this.kitchenGroup.add(X);let re=new H(new De(.048,.042,.1,8),he(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));re.position.set(-.08,1.36,-.32),this.kitchenGroup.add(re);let pe=new H(new be(1.5,1.5,.9),new qt({visible:!1}));pe.position.set(0,.75,0),this.kitchenGroup.add(pe),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let K=new H(new De(1.4,1.4,1.2,10),new qt({visible:!1}));K.position.y=.6,e.add(K),this._registerHit(K,"campfire"),this._registerHit(pe,"campfire"),this.islandGroup.add(e)}_buildAnimalZone(){let e=new We;e.position.set(-5.2,0,3.4),e.rotation.y=.16;let t=new H(new be(4,.08,3.5),he(12121030,.9,.03,{map:Le.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t);let n=he(12093013,.88,.04,{map:Le.wood}),i=(x,_,m,y,M,b)=>{let E=new H(new be(x,_,m),n);E.position.set(y,M,b),E.castShadow=!0,e.add(E)};i(4,.11,.1,0,.48,-1.75),i(4,.11,.1,0,.48,1.75),i(.1,.11,3.5,-2,.48,0),i(.1,.11,1.2,2,.48,-1.15),i(.1,.11,1.2,2,.48,1.15);for(let x of[-2,-1,0,1,2])i(.14,.72,.14,x,.36,-1.75),i(.14,.72,.14,x,.36,1.75);let s=new H(new Dn(.6,.16,6,12),he(14464092,.92));s.rotation.x=Math.PI/2,s.position.set(-1.05,.18,-.85),e.add(s);let a=he(15381256,.92,.02),o=new H(new De(.24,.28,.24,8),a);o.position.set(1.48,.2,-1.25),o.castShadow=!0,e.add(o),this.pastureUpgradeGroup=new We;let l=he(9263922,.88,.04,{map:Le.wood}),c=he(12745544,.85,.04,{map:Le.wood});[[-1.85,-1.55],[-.4,-1.55],[-1.85,-.25],[-.4,-.25]].forEach(([x,_])=>{let m=new H(new be(.1,1.35,.1),l);m.position.set(x+2.85,.72,_+.15),m.castShadow=!0,this.pastureUpgradeGroup.add(m)});let h=new H(new be(1.75,.1,1.55),c);h.position.set(1.72,1.42,-.75),h.rotation.z=-.14,h.castShadow=!0,this.pastureUpgradeGroup.add(h),[[1.35,.26,-1.2,0],[1.75,.26,-1.22,.3],[1.54,.56,-1.21,-.2]].forEach(([x,_,m,y])=>{let M=new H(new De(.22,.22,.38,10),a);M.rotation.z=Math.PI/2,M.rotation.y=y,M.position.set(x,_,m),M.castShadow=!0,this.pastureUpgradeGroup.add(M)});let u=new H(new be(.85,.22,.38),l);u.position.set(1.45,.19,1.25),u.castShadow=!0;let d=new H(new be(.74,.06,.28),new qt({color:5557494}));d.position.set(1.45,.28,1.25),this.pastureUpgradeGroup.add(u,d);let p=new H(new De(.035,.04,1.15,6),l);p.position.set(-1.68,.65,-1.35);let g=new H(new be(.75,.05,.05),l);g.position.set(-1.35,1.2,-1.1),g.rotation.y=-.4;let v=new H(new Et(.18,.18,8),he(14251782,.4,.4));v.position.set(-1.05,1.1,-.85);let f=new H(new Un(.08,8,8),he(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));f.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(p,g,v,f),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.eggsGroup=new We,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new We,e.add(this.animalsGroup),this._registerHit(t,"animals"),this.islandGroup.add(e)}_buildMerchantZone(){let e=new We;e.position.set(5.4,0,3.8),e.rotation.y=-.42;let t=he(14066802,.86,.05,{map:Le.wood}),n=he(9263922,.88,.05,{map:Le.wood}),i=new H(new be(2.7,.22,2.8),t);i.position.set(0,.1,.2),i.receiveShadow=!0,e.add(i);for(let[d,p]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let g=new H(new De(.1,.12,.55,7),n);g.position.set(d,.28,p),g.castShadow=!0,e.add(g)}let s=new H(new be(2.05,.78,.85),n);s.position.set(0,.52,-.35),s.castShadow=!0,e.add(s);let a=new H(new be(2.15,.1,.96),t);a.position.set(0,.92,-.35),a.castShadow=!0,e.add(a);let o=new H(new be(2.35,.14,1.3),he(16777215,.74,.04,{map:Le.awning}));o.position.set(0,1.88,-.25),o.rotation.x=.2,o.castShadow=!0,e.add(o);for(let d of[-.95,.95]){let p=new H(new De(.055,.06,1.78,6),n);p.position.set(d,1,-.7),p.castShadow=!0,e.add(p)}let l=new H(new Ht(.16,0),he(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));l.position.set(-.75,1.56,.22),e.add(l);let c=new H(new be(.54,.44,.54),t);c.position.set(-.62,1.18,-.35),c.castShadow=!0,e.add(c),[15680580,16498468,2278750].forEach((d,p)=>{let g=new H(new gt(.13,0),he(d,.55));g.position.set(.25+p*.28,1.08,-.32+p%2*.14),e.add(g)});let u=new H(new be(.76,.36,.06),t);u.position.set(.95,1.45,-.15),u.rotation.y=.25,e.add(u),this._registerHit(s,"merchant"),this._registerHit(a,"merchant"),this._registerHit(o,"merchant"),this._registerHit(i,"merchant"),this.islandGroup.add(e)}_buildTentInteriorScene(){this.tentGroup=new We,this.tentGroup.visible=!1,this.scene.add(this.tentGroup);let e=new H(new De(4.8,4.8,.2,16),he(8736014,.88));e.position.y=-.1,e.receiveShadow=!0,this.tentGroup.add(e);let t=new H(new De(3.8,4.8,4,16,1,!0),new $i({color:15114597,roughness:.9,side:Tt,flatShading:!0}));t.position.y=1.9,this.tentGroup.add(t);let n=new H(new be(1.2,.82,.85),he(7877903,.78));n.position.set(1.8,.41,-1.3),n.castShadow=!0;let i=new H(new be(1.24,.12,.89),he(16498468,.35,.6));i.position.set(1.8,.62,-1.3),this.tentGroup.add(n,i);let s=new We,a=new H(new be(1.35,.28,2),he(3900088,.88));a.position.set(-1.9,.14,-1);let o=new H(new be(.95,.18,.45),he(16775144,.9));o.position.set(-1.9,.32,-1.7),s.add(a,o),this.tentGroup.add(s);let l=new H(new hi(1.75,16),he(13130312,.92));l.rotation.x=-Math.PI/2,l.position.y=.02,this.tentGroup.add(l);let c=new We;c.position.set(-2.1,0,1.1);let h=new H(new De(.05,.08,1.5,6),he(6043160));h.position.y=.75;let u=new H(new Ht(.22),he(3003583,.2,.3,{emissive:3003583,emissiveIntensity:1.2}));u.position.y=1.55,c.add(h,u),this.tentGroup.add(c);let d=new We;d.position.set(2,0,1);let p=new H(new De(.55,.55,.1,8),he(10576391));p.position.y=.52;let g=new H(new De(.1,.14,.5,6),he(7877903));g.position.y=.25,d.add(p,g),this.tentGroup.add(d);let v=new We;v.position.set(-.2,0,-2.3);let f=new H(new De(.26,.2,.35,8),he(11817737));f.position.y=.18;let x=new H(new gt(.36,0),he(5741672));x.position.y=.55,v.add(f,x),this.tentGroup.add(v);let _=new We;_.position.set(.9,0,-2.3);let m=new H(new be(.45,.5,.45),he(4937832));m.position.y=.25;let y=new H(new Ht(.24),he(16498468,.2,.7,{emissive:14251782,emissiveIntensity:.6}));y.position.y=.72,_.add(m,y),this.tentGroup.add(_),this.tentFurnMeshes={furn_bed:s,furn_rug:l,furn_lantern:c,furn_table:d,furn_plant:v,furn_trophy:_},this.tentHitMeshes=[Object.assign(n,{userData:{tentObj:"chest"}})]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},Rh.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",n=>{n.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.tentGroup.visible=t,this.clouds.forEach(n=>n.visible=!t),this.labelsContainer.style.display=t?"none":"block",this._updateCameraPose()}syncFromState(){let e=this.store.camp,t=Date.now();this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),Object.entries(this.tentFurnMeshes).forEach(([h,u])=>{u&&(u.visible=e.placedFurniture.includes(h))});let n=this.store.getUnlockedPlotCount();for(this.plotMeshes.forEach(h=>{let u=h.index<n,d=e.plots[h.index];for(h.soil.material.color.setHex(u?d.watered?4927260:7029800:4937059);h.cropHolder.children.length;)h.cropHolder.remove(h.cropHolder.children[0]);if(!u){let y=new H(new be(.1,.34,.1),he(6583435));y.position.y=.17,h.cropHolder.add(y);return}if(!d||!d.cropId)return;let p=_t[d.cropId],g=this.store.getPlotProgress(d,t),v=new We,f=he(p.leafColor,.8,.03,{map:Le.foliage}),x=he(p.leafColor,.85,.02,{map:Le.foliage}),_=he(p.color,.52,.06),m=new H(new De(.035,.05,.32,5),x);m.position.y=.16,v.add(m);for(let y=0;y<4;y++){let M=y/4*Math.PI*2,b=new H(new Et(.14,.36,5),f);b.position.set(Math.cos(M)*.15,.15,Math.sin(M)*.15),b.rotation.z=Math.cos(M)*.55,b.rotation.x=Math.sin(M)*.55,v.add(b)}for(let y=0;y<3;y++){let M=y/3*Math.PI*2+.5,b=new H(new Et(.1,.26,5),f);b.position.set(Math.cos(M)*.09,.27,Math.sin(M)*.09),b.rotation.z=Math.cos(M)*.35,b.rotation.x=Math.sin(M)*.35,v.add(b)}if(g.pct>.45){let y=new H(new gt(.17,0),_);y.position.y=.32,v.add(y);let M=new H(new Et(.08,.08,5),x);M.position.y=.47,v.add(M)}if(g.state==="ready"){let y=new H(new Ht(.11),he(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));y.position.y=.78,v.add(y)}v.scale.setScalar(.35+g.pct*.65),h.cropHolder.add(v)});this.eggsGroup.children.length;)this.eggsGroup.remove(this.eggsGroup.children[0]);for(e.incubators.forEach((h,u)=>{let d=pt[h.animalId],p=this.store.getEggProgress(h,t),g=new H(new gt(.18,0),he(p.ready?16498468:d.bodyColor,.5));g.scale.set(.85,1.2,.85);let v=u/Math.max(1,e.incubators.length)*Math.PI*2;g.position.set(Math.cos(v)*.24,.18,Math.sin(v)*.24),g.userData.wobble=p.ready?6:1.5,this.eggsGroup.add(g)}),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=!!e.upgrades.pen_6);this.animalsGroup.children.length;)this.animalsGroup.remove(this.animalsGroup.children[0]);this.animalActors=[];let i=[[.85,-.75],[-.15,.75],[1.15,.65],[-1.15,.65],[.25,-.15],[1.2,-.1]];e.animals.forEach((h,u)=>{let d=pt[h.animalId],p=this.store.getAnimalProgress(h,t),g=this.store.getByproductProgress(h,t),v=cp(h.animalId,p.ready),[f,x]=i[u%i.length];v.position.set(f,.08,x);let _=null;if(g?.ready?_=g.byproduct.icon:p.ready?_="\u2728":h.fedFav?_="\u{1F496}":h.fedCount===0&&(_="\u{1F955}"),_){let y=lp(_);y.position.set(0,1.15,0),v.add(y),v.userData.statusSprite=y}this.animalsGroup.add(v);let m=Math.max(.32,Math.min(.62,(d?.scale||.85)*(p.ready?.52:.36)));this.animalActors.push({mesh:v,animalId:h.animalId,radius:m,target:new A(f,.08,x),wait:.6+u*.55+Math.random()*1.2})});let s=e.plots.slice(0,n).filter(h=>h.cropId&&this.store.getPlotProgress(h,t).state==="ready").length,a=e.incubators.filter(h=>this.store.getEggProgress(h,t).ready).length,o=e.animals.filter(h=>this.store.getAnimalProgress(h,t).ready).length,l=e.animals.filter(h=>this.store.getByproductProgress(h,t)?.ready).length,c=this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";if(this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=s>0?`${c} (\u2728${s}\u53EF\u6536)`:c),this.zoneLabels.animals){let h=a+o+l;this.zoneLabels.animals.textContent=h>0?`\u{1F95A} \u7267\u5834 (\u2728${h}\u5C31\u7DD2)`:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834"}}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0;this.canvas.addEventListener("pointerdown",n=>{e=n.clientX,t=n.clientY}),this.canvas.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-e,n.clientY-t)>8)return;let i=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-i.left)/i.width*2-1,this.pointer.y=-((n.clientY-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let a=this.raycaster.intersectObjects(this.tentHitMeshes,!0);a.length>0&&a[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(a[0].object.userData.tentObj);return}let s=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);s.length>0&&s[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(s[0].object.userData.zoneId)})}_updateAnimations(e){this.flameParts.forEach((t,n)=>{let i=.86+Math.sin(this.elapsed*(8.5+n*2.4)+n*1.3)*.18,s=.94+Math.cos(this.elapsed*(6+n*1.9)+n)*.08;t.scale.set(s,i,s),t.rotation.x=Math.sin(this.elapsed*(4.5+n)+n)*.09}),this.flameSparks&&this.flameSparks.forEach(t=>{let n=(this.elapsed*.9+t.userData.phase)%1.4;t.position.y=.45+n*.95,t.position.x=t.userData.baseX+Math.sin(this.elapsed*5+t.userData.phase)*.08,t.position.z=t.userData.baseZ+Math.cos(this.elapsed*4.5+t.userData.phase)*.08;let i=Math.max(.05,1-n/1.4);t.scale.setScalar(i)}),Le.water&&(Le.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(t=>{t.group.rotation.z=Math.sin(this.elapsed*2.1+t.phase)*t.amp,t.group.rotation.x=Math.cos(this.elapsed*1.6+t.phase*.7)*(t.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(t=>{t.position.y=t.userData.baseY+Math.sin(this.elapsed*.75+t.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(t=>{t.mesh.rotation.y+=e*t.speed}),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((t,n)=>{t.rotation.y+=e*(.4+n%2*.2)}),this.clouds.forEach(t=>{t.userData.angle+=t.userData.speed*e,t.position.x=Math.cos(t.userData.angle)*t.userData.dist,t.position.z=Math.sin(t.userData.angle)*t.userData.dist}),this.eggsGroup.children.forEach((t,n)=>{t.rotation.z=Math.sin(this.elapsed*(t.userData.wobble||1.5)+n)*.16}),this.animalActors.forEach((t,n)=>{if(t.wait-=e,t.wait<=0){let h=t.mesh.position.x,u=t.mesh.position.z;for(let d=0;d<14;d++){let p=(Math.random()-.5)*3,g=(Math.random()-.5)*2.5;if(Math.hypot(p- -1.05,g- -.85)<.85+t.radius)continue;let v=!0;for(let f=0;f<this.animalActors.length;f++){if(f===n)continue;let x=this.animalActors[f],_=t.radius+x.radius+.22;if(Math.hypot(p-x.mesh.position.x,g-x.mesh.position.z)<_||Math.hypot(p-x.target.x,g-x.target.z)<_){v=!1;break}}if(v){h=p,u=g;break}}t.target.set(h,.08,u),t.wait=2.4+Math.random()*3.2}let i=t.target.x-t.mesh.position.x,s=t.target.z-t.mesh.position.z,a=Math.hypot(i,s),{headGroup:o,tail:l,statusSprite:c}=t.mesh.userData;if(a>.12)t.mesh.position.x+=i/a*e*.78,t.mesh.position.z+=s/a*e*.78,t.mesh.rotation.y=Math.atan2(i,s),t.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7+n))*.06,o&&(o.rotation.x=Math.sin(this.elapsed*7+n)*.08,o.rotation.y=0);else{t.mesh.position.y=.08;let h=this.elapsed*2.4+n*1.7;if(o)if(t.animalId==="chicken"||t.animalId==="duck"){let u=Math.max(0,Math.sin(h*2.2));o.rotation.x=u>.55?(u-.55)*1.35:0,o.rotation.y=Math.sin(h*.7)*.18}else t.animalId==="pig"?(o.rotation.x=.25+Math.max(0,Math.sin(h*1.8))*.3,o.rotation.y=Math.sin(h*3.1)*.16):(o.rotation.x=Math.max(0,Math.sin(h*.9))*.42,o.rotation.y=Math.sin(h*.5)*.12)}l&&(t.animalId==="cow"||t.animalId==="sheep"||t.animalId==="pig")&&(l.rotation.z=Math.sin(this.elapsed*5.2+n*2.1)*.32),c&&(c.position.y=1.15+Math.sin(this.elapsed*3.4+n)*.06)});for(let t=0;t<this.animalActors.length;t++)for(let n=t+1;n<this.animalActors.length;n++){let i=this.animalActors[t],s=this.animalActors[n],a=s.mesh.position.x-i.mesh.position.x,o=s.mesh.position.z-i.mesh.position.z,l=Math.hypot(a,o),c=i.radius+s.radius+.16;if(l<c){l<.001&&(a=1,o=0,l=1);let h=(c-l)*.5,u=a/l,d=o/l;i.mesh.position.x-=u*h,i.mesh.position.z-=d*h,s.mesh.position.x+=u*h,s.mesh.position.z+=d*h}}this.animalActors.forEach(t=>{t.mesh.position.x=on.clamp(t.mesh.position.x,-1.62,1.62),t.mesh.position.z=on.clamp(t.mesh.position.z,-1.36,1.36);let n=t.mesh.position.x- -1.05,i=t.mesh.position.z- -.85,s=Math.hypot(n,i),a=.8+t.radius;s<a&&s>.001&&(t.mesh.position.x=-1.05+n/s*a,t.mesh.position.z=-.85+i/s*a)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;Rh.forEach(n=>{let i=this.zoneLabels[n.id];if(!i)return;let s=new A(n.pos.x,n.labelY??2.2,n.pos.z).project(this.camera);if(s.z>1)i.style.opacity="0",i.style.pointerEvents="none";else{let a=(s.x*.5+.5)*e,o=(-s.y*.5+.5)*t;i.style.opacity="1",i.style.pointerEvents="auto",i.style.transform=`translate(-50%, -50%) translate(${a}px, ${o}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());this.elapsed+=e,this._updateAnimations(e),this.controls&&this.controls.update(),this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}};var Xe=r=>document.getElementById(r),ge=new kr,Ki=null,ln=null,Qi="sell",er="campfire",Dr=null;function va(r){let e=Xe("toast");e&&(e.textContent=r,e.classList.add("show"),clearTimeout(va._t),va._t=setTimeout(()=>e.classList.remove("show"),2600))}ge.onToast(va);function Ph(){Xe("hudCoins").textContent=ge.coins.toLocaleString(),Xe("hudName").textContent=ge.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let r=Object.values(ge.camp.bag).reduce((e,t)=>e+(Number(t)||0),0);Xe("hudBagCount").textContent=String(r)}function Nr(){let r=Xe("feedPromptBackdrop"),e=Xe("feedPromptBody");r&&r.classList.remove("active"),e&&(e.innerHTML="")}function Lh(){Nr(),ln=null,Xe("modalBackdrop").classList.remove("active"),Xe("modalBody").innerHTML="",_a()}function Br(r,e,t){ln={type:r,title:e,renderFn:t},Xe("modalTitle").textContent=e,Xe("modalBackdrop").classList.add("active"),t()}function Or(){ln&&typeof ln.renderFn=="function"&&ln.renderFn()}var Ur="sweet_potato";function hp(){let r=ge.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09";Br("farm",r,()=>{let e=ge.getUnlockedPlotCount(),t=ge.hasGreenhouse(),n=Date.now(),i=Xe("modalBody"),s=Object.values(_t).map(o=>{let l=ge.camp.bag[`seed_${o.id}`]||0,c=o.seedPrice===0?"\u514D\u8CBB\u7121\u9650":l>0?`\u5EAB\u5B58 ${l}`:`\u{1F4B0}${o.seedPrice}`,h=t?o.growSec*.65:o.growSec;return`
          <button type="button" class="seed-pill ${Ur===o.id?"active":""}" data-crop="${o.id}">
            <span>${o.icon} ${o.name}</span>
            <small>${Nt(h)} \xB7 ${c}</small>
          </button>
        `}).join(""),a=ge.camp.plots.map((o,l)=>{if(l>=e)return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!o.cropId)return`
            <button type="button" class="plot-card empty" data-plant="${l}">
              <div class="plot-icon">\u{1F7EB}</div>
              <div class="plot-title">\u7A7A\u5730 #${l+1}</div>
              <small>\u9EDE\u6B64\u7A2E\u690D</small>
            </button>
          `;let c=_t[o.cropId],h=ge.getPlotProgress(o,n);return h.state==="ready"?`
            <button type="button" class="plot-card ready" data-harvest="${l}">
              <div class="plot-icon">${c.icon}</div>
              <div class="plot-title">${c.name}</div>
              <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
            </button>
          `:`
          <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${l}">
            <div class="plot-icon">${c.icon}</div>
            <div class="plot-title">${c.name}</div>
            <div class="mini-bar"><span data-plot-bar="${l}" style="width:${Math.round(h.pct*100)}%"></span></div>
            <small data-plot-rem="${l}">${Nt(h.remSec)}</small>
            ${o.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${l}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
          </div>
        `}).join("");i.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${s}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${_t[Ur].name}\u300D</button>
      </div>
      <div class="plots-grid">${a}</div>
    `,i.querySelectorAll("[data-crop]").forEach(o=>{o.onclick=()=>{Ur=o.dataset.crop,Or()}}),i.querySelectorAll("[data-plant]").forEach(o=>{o.onclick=()=>ge.plantPlot(Number(o.dataset.plant),Ur)}),i.querySelectorAll("[data-water]").forEach(o=>{o.onclick=()=>ge.waterPlot(Number(o.dataset.water))}),i.querySelectorAll("[data-harvest]").forEach(o=>{o.onclick=()=>ge.harvestPlot(Number(o.dataset.harvest))}),Xe("btnHarvestAll").onclick=()=>ge.harvestAllReady(),Xe("btnPlantAll").onclick=()=>{let o=0;for(let l=0;l<e;l++)if(!ge.camp.plots[l].cropId)if(ge.plantPlot(l,Ur))o++;else break;o===0&&va("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}function _a(){Dr&&Dr.raf&&cancelAnimationFrame(Dr.raf),Dr=null}function up(r){_a();let e=gi.find(a=>a.id===r);if(!e||!ge.canCook(e)){ge.cookRecipe(r,!1);return}let t=Xe("cookMiniGame");if(!t){ge.cookRecipe(r,!1);return}t.innerHTML=`
    <div class="fire-game-box">
      <div class="fire-game-title">\u{1F525} \u6293\u6E96\u706B\u5019\u70F9\u8ABF\u300C${e.name}\u300D\uFF08\u7DA0\u8272\u5340 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01\uFF09</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <button type="button" class="btn-gold full" id="btnHitFire">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
    </div>
  `;let n=performance.now(),i={pos:0,raf:0};Dr=i;let s=a=>{i.pos=(Math.sin((a-n)/1e3*1.45*Math.PI)+1)/2;let o=Xe("fireCursor");o&&(o.style.left=`${i.pos*100}%`),i.raf=requestAnimationFrame(s)};i.raf=requestAnimationFrame(s),Xe("btnHitFire").onclick=()=>{let a=i.pos>=.38&&i.pos<=.62;_a(),ge.cookRecipe(r,a)}}function dp(){ge.hasUpgrade("kitchen")||(er="campfire"),Br("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let r=Xe("modalBody"),e=ge.hasUpgrade("kitchen"),t=gi.filter(i=>i.station===er);r.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${er==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${er==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${er==="kitchen"&&!e?'<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} 100 \u5E63\uFF09</button></div>':""}
      <div id="cookMiniGame"></div>
      <div class="recipe-list">
        ${t.map(i=>{let s=Object.entries(i.ingredients).map(([o,l])=>`<span class="${(ge.camp.bag[o]||0)>=l?"ok":"lack"}">${tt[o].icon}${tt[o].name} ${ge.camp.bag[o]||0}/${l}</span>`).join(" \uFF0B "),a=ge.canCook(i);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${i.icon} ${i.name} <span class="price-tag">\u8CE3 \u{1F4B0}${i.sellPrice}</span></div>
                  <div class="recipe-desc">${i.desc}</div>
                  <div class="recipe-ing">${s}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${i.id}" ${a?"":"disabled"}>\u4E00\u9375\u505A</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${i.id}" ${a?"":"disabled"}>\u{1F525}\u6293\u706B\u5019</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `,r.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{er=i.dataset.st,_a(),Or()}});let n=Xe("btnQuickUnlockKitchen");n&&(n.onclick=()=>ge.buyUpgrade("kitchen")),r.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>ge.cookRecipe(i.dataset.cook,!1)}),r.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>up(i.dataset.fire)})})}function pp(){Br("animals","\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let r=Xe("modalBody"),e=Date.now(),t=Object.values(pt).map(n=>({a:n,count:ge.camp.bag[`egg_${n.id}`]||0})).filter(n=>n.count>0);r.innerHTML=`
      <div class="panel-tip">\u7267\u5834\u7A7A\u9593\uFF1A<b>${ge.getCurrentAnimalSlotsUsed()} / ${ge.getPenCapacity()}</b>\u3002\u9935\u98DF\u8FB2\u4F5C\u7269\u53EF\u52A0\u901F\u6210\u9577\uFF08<b>\u6700\u611B\u98FC\u6599\u4EAB 1.5 \u500D\u52A0\u6210</b>\uFF09\uFF1B\u96DE\u3001\u9D28\u3001\u7F8A\u3001\u725B\u9577\u5927\u5F8C\u53EF\u6301\u7E8C\u7522\u51FA\u526F\u7522\u7269\uFF01</div>
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      <div class="chip-row wrap">
        ${t.length>0?t.map(({a:n,count:i})=>`<button type="button" class="btn-secondary" data-incubate="${n.id}">${n.icon} \u5B75\u5316 ${n.eggName}\uFF08\u6301\u6709 ${i}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u23F3 \u5B75\u5316\u4E2D\uFF08${ge.camp.incubators.length}\uFF09</div>
      <div class="card-list">
        ${ge.camp.incubators.length===0?'<div class="muted">\u5B75\u86CB\u5DE2\u76EE\u524D\u7A7A\u7A7A\u7684\u3002</div>':ge.camp.incubators.map(n=>{let i=pt[n.animalId],s=ge.getEggProgress(n,e);return`
                    <div class="item-row">
                      <div>
                        <b>${i.icon} ${i.eggName}</b>
                        <div class="mini-bar"><span data-egg-bar="${n.uid}" style="width:${Math.round(s.pct*100)}%"></span></div>
                        <small data-egg-rem="${n.uid}">${s.ready?"\u2728 \u5DF2\u6E96\u5099\u7834\u6BBC\uFF01":`\u5269\u9918 ${Nt(s.remSec)}`}</small>
                      </div>
                      <button type="button" class="btn-gold btn-sm" data-hatch="${n.uid}" ${s.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                    </div>
                  `}).join("")}
      </div>
      <div class="section-head">\u{1F43E} \u7267\u5834\u98FC\u990A\u4E2D\uFF08${ge.camp.animals.length}\uFF09</div>
      <div class="card-list">
        ${ge.camp.animals.length===0?'<div class="muted">\u570D\u6B04\u88E1\u9084\u6C92\u6709\u52D5\u7269\u5594\uFF0C\u5FEB\u53BB\u5B75\u4E00\u9846\u86CB\u5427\uFF01</div>':ge.camp.animals.map(n=>{let i=pt[n.animalId],s=ge.getAnimalProgress(n,e),a=ge.getByproductProgress(n,e),o=Math.round((s.boost||0)*100),l=n.fedCropId?_t[n.fedCropId]:null,c=i.favCrop?_t[i.favCrop]:null;return`
                    <div class="item-row">
                      <div>
                        <b>${i.animalIcon} ${i.name}</b>
                        ${c&&!s.ready?`<span class="muted">\uFF08\u{1F496} \u6700\u611B\uFF1A${c.icon}${c.name}\uFF09</span>`:""}
                        ${n.fedCount>0?`<span class="tag-boost">${n.fedFav?"\u{1F496}":l?l.icon:"\u{1F955}"}\u52A0\u901F ${o}%</span>`:""}
                        <div class="mini-bar"><span data-ani-bar="${n.uid}" style="width:${Math.round(s.pct*100)}%"></span></div>
                        <small data-ani-rem="${n.uid}">${s.ready?`\u2728 \u5DF2\u6210\u5E74\uFF01\u53EF\u52A0\u5DE5\u70BA ${i.meatIcon}${i.meatName}\uFF08${i.meatSellPrice} \u5E63\uFF09`:`\u6210\u9577\u5269\u9918 ${Nt(s.remSec)}`}</small>
                        ${a?`<div class="mini-bar" style="margin-top:4px;"><span data-prod-bar="${n.uid}" style="width:${Math.round(a.pct*100)}%;background:#f59e0b;"></span></div>
                               <small data-prod-rem="${n.uid}">${a.ready?`\u2728 ${a.byproduct.icon}${a.byproduct.name} \u5DF2\u53EF\u63A1\u6536\uFF08${a.byproduct.sellPrice} \u5E63\uFF09`:`${a.byproduct.icon}${a.byproduct.name} \u7522\u51FA\u5269\u9918 ${Nt(a.remSec)}`}</small>`:""}
                      </div>
                      <div class="row-actions">
                        ${!s.ready&&n.fedCount===0?`<button type="button" class="btn-secondary btn-sm" data-feed="${n.uid}">\u{1F955}\u9935\u4F5C\u7269</button>`:""}
                        ${a?`<button type="button" class="btn-gold btn-sm" data-prod="${n.uid}" ${a.ready?"":"disabled"}>\u{1F9FA}\u63A1\u6536${a.byproduct.icon}</button>`:""}
                        <button type="button" class="btn-primary btn-sm" data-meat="${n.uid}" ${s.ready?"":"disabled"}>\u{1F4E6}\u52A0\u5DE5\u8089\u54C1</button>
                      </div>
                    </div>
                  `}).join("")}
      </div>
    `,r.querySelectorAll("[data-incubate]").forEach(n=>{n.onclick=()=>ge.startIncubate(n.dataset.incubate)}),r.querySelectorAll("[data-hatch]").forEach(n=>{n.onclick=()=>ge.hatchEgg(n.dataset.hatch)}),r.querySelectorAll("[data-feed]").forEach(n=>{n.onclick=()=>mp(n.dataset.feed)}),r.querySelectorAll("[data-prod]").forEach(n=>{n.onclick=()=>ge.collectByproduct(n.dataset.prod)}),r.querySelectorAll("[data-meat]").forEach(n=>{n.onclick=()=>ge.processAnimalToMeat(n.dataset.meat)})})}function mp(r){let e=ge.camp.animals.find(h=>h.uid===r);if(!e||e.fedCount>0)return;let t=Date.now(),n=ge.getAnimalProgress(e,t);if(n.ready)return;let i=Object.values(_t).filter(h=>(ge.camp.bag[`crop_${h.id}`]||0)>0);if(i.length===0){ge.toast("\u{1F331} \u80CC\u5305\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let s=pt[e.animalId],a=Math.max(0,(t-e.bornAt)/1e3);Xe("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${s.animalIcon} ${s.name}`;let o=Xe("feedPromptBody"),l=s.favCrop?_t[s.favCrop]:null;o.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${l?`<b>${s.animalIcon} ${s.name} \u6700\u611B ${l.icon}${l.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Nt(n.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${i.map(h=>{let u=ge.camp.bag[`crop_${h.id}`]||0,d=s.favCrop===h.id,p=d?Math.min(.9,(h.feedBoost||0)*1.5):h.feedBoost||0,g=Math.round(p*100),v=s.growSec*Math.max(.1,1-p),f=Math.max(0,v-a),x=f<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Nt(f)}`;return`
            <div class="item-row">
              <div>
                <b>${h.icon} ${h.name}</b> ${d?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${u} \xB7 \u50F9\u503C \u{1F4B0}${h.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${g}%</span> \xB7 \u9935\u98DF\u5F8C ${x}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${h.id}">\u9935\u98DF ${h.icon}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,o.querySelectorAll("[data-feed-crop]").forEach(h=>{h.onclick=()=>{ge.feedAnimal(r,h.dataset.feedCrop),Nr()}});let c=Xe("feedPromptCancel");c&&(c.onclick=Nr),Xe("feedPromptBackdrop").classList.add("active")}function fp(){Br("merchant","\u2693 \u78BC\u982D\u5546\u5E97\u30FB\u6536\u8CFC\u8207\u5546\u5E97",()=>{let r=Xe("modalBody"),e="";if(Qi==="sell"){let n=Object.entries(ge.camp.bag).filter(([s,a])=>a>0&&tt[s]&&tt[s].sellPrice>0).map(([s,a])=>({item:tt[s],qty:a})),i=n.reduce((s,a)=>s+a.item.sellPrice*a.qty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${i>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\u4F5C\u7269\uFF0F\u8089\u54C1\uFF0F\u6599\u7406\uFF08\u5171 +${i} \u5E63\uFF09</button>
        </div>
        <div class="card-list">
          ${n.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':n.map(({item:s,qty:a})=>`
                  <div class="item-row">
                    <div><b>${s.icon} ${s.name}</b> <small>x${a} \xB7 \u55AE\u50F9 \u{1F4B0}${s.sellPrice}</small></div>
                    <div class="row-actions">
                      <button type="button" class="btn-secondary btn-sm" data-sell1="${s.id}">\u8CE3 1</button>
                      <button type="button" class="btn-gold btn-sm" data-sellall="${s.id}">\u5168\u8CE3 (+${s.sellPrice*a})</button>
                    </div>
                  </div>
                `).join("")}
        </div>
      `}else Qi==="eggs"?e=`
        <div class="section-head">\u{1F95A} \u8CFC\u8CB7\u52D5\u7269\u86CB</div>
        <div class="card-list">
          ${Object.values(pt).map(n=>`
            <div class="item-row">
              <div><b>${n.icon} ${n.eggName}</b> <span class="price-tag">\u{1F4B0}${n.eggPrice}</span><small>\u5B75 ${Nt(n.hatchSec)} \uFF0B \u990A ${Nt(n.growSec)} \u2192 ${n.meatName}(${n.meatSellPrice}\u5E63)</small></div>
              <button type="button" class="btn-primary btn-sm" data-buy="egg_${n.id}">\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
        <div class="section-head">\u{1F331} \u8CFC\u8CB7\u4F5C\u7269\u7A2E\u5B50</div>
        <div class="card-list">
          ${Object.values(_t).map(n=>`
            <div class="item-row">
              <div><b>${n.icon} ${n.seedName}</b> <span class="price-tag">${n.seedPrice===0?"\u514D\u8CBB":`\u{1F4B0}${n.seedPrice}`}</span><small>\u6210\u9577 ${Nt(n.growSec)} \xB7 \u751F\u83DC ${n.sellPrice} \u5E63</small></div>
              <button type="button" class="btn-secondary btn-sm" data-buy="seed_${n.id}">\u9818\u53D6/\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
      `:e=`
        <div class="card-list">
          ${Gr.map(n=>{let i=ge.hasUpgrade(n.id),s=n.requires&&!ge.hasUpgrade(n.requires);return`
              <div class="item-row">
                <div><b>${n.icon} ${n.name}</b><small>${n.desc}</small></div>
                <button type="button" class="${i?"btn-secondary":"btn-gold"} btn-sm" data-up="${n.id}" ${i||s?"disabled":""}>
                  ${i?"\u2705 \u5DF2\u5B8C\u6210":s?"\u{1F512} \u9700\u524D\u7F6E":`\u{1F4B0} ${n.price}`}
                </button>
              </div>
            `}).join("")}
        </div>
      `;r.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Qi==="sell"?"active":""}" data-mtab="sell">\u{1F4B0} \u8CE3\u51FA\u8B8A\u73FE</button>
        <button type="button" class="subtab ${Qi==="eggs"?"active":""}" data-mtab="eggs">\u{1F95A} \u86CB\u8207\u7A2E\u5B50</button>
        <button type="button" class="subtab ${Qi==="upgrades"?"active":""}" data-mtab="upgrades">\u{1F528} \u71DF\u5730\u5347\u7D1A</button>
      </div>
      ${e}
    `,r.querySelectorAll("[data-mtab]").forEach(n=>{n.onclick=()=>{Qi=n.dataset.mtab,Or()}});let t=Xe("btnSellAll");t&&(t.onclick=()=>ge.sellAllProduce()),r.querySelectorAll("[data-sell1]").forEach(n=>{n.onclick=()=>ge.sellItem(n.dataset.sell1,1)}),r.querySelectorAll("[data-sellall]").forEach(n=>{n.onclick=()=>ge.sellItem(n.dataset.sellall,ge.camp.bag[n.dataset.sellall]||0)}),r.querySelectorAll("[data-buy]").forEach(n=>{n.onclick=()=>ge.buyItem(n.dataset.buy,1)}),r.querySelectorAll("[data-up]").forEach(n=>{n.onclick=()=>ge.buyUpgrade(n.dataset.up)})})}function gp(){Br("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let r=Xe("modalBody"),e=Object.entries(ge.camp.bag).filter(([n,i])=>i>0&&tt[n]),t=ge.camp.stats;r.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([n,i])=>`<div class="item-row"><span>${tt[n].icon} <b>${tt[n].name}</b> x${i}</span><span class="muted">${tt[n].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${tt[n].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function vp(r){r==="farm"?hp():r==="campfire"?dp():r==="animals"?pp():r==="merchant"&&fp()}window.addEventListener("DOMContentLoaded",()=>{Ki=new ga(Xe("campCanvas"),Xe("worldLabels"),ge,{onZoneInteract:vp}),Ph(),Xe("btnBackLobby").onclick=()=>ge.exitToLobby(),Xe("btnOpenBag").onclick=()=>gp(),Xe("modalClose").onclick=Lh,Xe("modalBackdrop").addEventListener("click",e=>{e.target===Xe("modalBackdrop")&&Lh()}),Xe("feedPromptClose").onclick=Nr,Xe("feedPromptBackdrop").addEventListener("click",e=>{e.target===Xe("feedPromptBackdrop")&&Nr()}),ge.onChange(()=>{Ph(),Ki&&(Ki.applySkyMode(ge.skyMode),Ki.syncFromState()),Or()});let r="";setInterval(()=>{let e=Date.now(),t=ge.getUnlockedPlotCount(),n=ge.camp.plots.slice(0,t).map(l=>l.cropId&&ge.getPlotProgress(l,e).state==="ready"?l.index:-1).filter(l=>l>=0),i=ge.camp.incubators.filter(l=>ge.getEggProgress(l,e).ready).map(l=>l.uid),s=ge.camp.animals.filter(l=>ge.getAnimalProgress(l,e).ready).map(l=>l.uid),a=ge.camp.animals.filter(l=>ge.getByproductProgress(l,e)?.ready).map(l=>l.uid),o=`${n.join(",")}|${i.join(",")}|${s.join(",")}|${a.join(",")}`;if(o!==r&&(r=o,Ki&&Ki.syncFromState(),ln&&["farm","animals"].includes(ln.type))){Or();return}if(ln&&ln.type==="farm")for(let l=0;l<t;l++){let c=ge.camp.plots[l];if(!c||!c.cropId)continue;let h=ge.getPlotProgress(c,e),u=document.querySelector(`[data-plot-bar="${l}"]`),d=document.querySelector(`[data-plot-rem="${l}"]`);u&&(u.style.width=`${Math.round(h.pct*100)}%`),d&&(d.textContent=Nt(h.remSec))}else ln&&ln.type==="animals"&&(ge.camp.incubators.forEach(l=>{let c=ge.getEggProgress(l,e),h=document.querySelector(`[data-egg-bar="${l.uid}"]`),u=document.querySelector(`[data-egg-rem="${l.uid}"]`);h&&(h.style.width=`${Math.round(c.pct*100)}%`),u&&!c.ready&&(u.textContent=`\u5269\u9918 ${Nt(c.remSec)}`)}),ge.camp.animals.forEach(l=>{let c=ge.getAnimalProgress(l,e),h=document.querySelector(`[data-ani-bar="${l.uid}"]`),u=document.querySelector(`[data-ani-rem="${l.uid}"]`);h&&(h.style.width=`${Math.round(c.pct*100)}%`),u&&!c.ready&&(u.textContent=`\u6210\u9577\u5269\u9918 ${Nt(c.remSec)}`);let d=ge.getByproductProgress(l,e);if(d){let p=document.querySelector(`[data-prod-bar="${l.uid}"]`),g=document.querySelector(`[data-prod-rem="${l.uid}"]`);p&&(p.style.width=`${Math.round(d.pct*100)}%`),g&&!d.ready&&(g.textContent=`${d.byproduct.icon}${d.byproduct.name} \u7522\u51FA\u5269\u9918 ${Nt(d.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
