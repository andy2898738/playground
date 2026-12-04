(()=>{var Tr=[{id:"fair",name:"\u767D\u7699",hex:"#fde4d0"},{id:"ivory",name:"\u8C61\u7259",hex:"#f5cfa8"},{id:"natural",name:"\u81EA\u7136",hex:"#e8b48a"},{id:"wheat",name:"\u5C0F\u9EA5",hex:"#d19564"},{id:"bronze",name:"\u53E4\u9285",hex:"#a86d42"},{id:"deep",name:"\u6DF1\u68D5",hex:"#6f4428"}],Ar=[{id:"jet",name:"\u6975\u591C\u9ED1",hex:"#1f222b"},{id:"espresso",name:"\u6DF1\u7119\u68D5",hex:"#4a3123"},{id:"milktea",name:"\u5976\u8336\u4E9E\u9EBB",hex:"#bfa181"},{id:"honey",name:"\u8702\u871C\u91D1",hex:"#dfb469"},{id:"mistblue",name:"\u9727\u7070\u85CD",hex:"#5a728c"},{id:"berry",name:"\u8393\u679C\u9152\u7D05",hex:"#7d2940"},{id:"lavender",name:"\u7159\u71FB\u7D2B",hex:"#7e6a9c"},{id:"silver",name:"\u6708\u5149\u9280",hex:"#cfd6e0"}],tl=[{id:"hush_cut",name:"\u5C64\u6B21\u9396\u9AA8\u526A",tag:"2026\u4EBA\u6C23",style:"medium"},{id:"butterfly_cut",name:"\u8774\u8776\u5C64\u6B21\u9577\u9AEE",tag:"\u98C4\u9038",style:"long"},{id:"french_bob",name:"\u6CD5\u5F0F\u6175\u61F6\u9B91\u4F2F",tag:"\u6C23\u8CEA",style:"short"},{id:"high_bun",name:"\u4FD0\u843D\u9AD8\u4E38\u5B50\u982D",tag:"\u6D3B\u529B",style:"updo"},{id:"sleek_bob",name:"\u4E00\u5200\u5207\u77ED\u9AEE",tag:"\u4FD0\u843D",style:"short"},{id:"textured_fringe",name:"\u97D3\u7CFB\u5FAE\u5206\u788E\u84CB",tag:"2026\u4EBA\u6C23",style:"short"},{id:"comma_curtain",name:"\u9017\u865F\u4E2D\u5206\u700F\u6D77",tag:"\u97D3\u7CFB",style:"short"},{id:"soft_mullet",name:"\u6F6E\u6D41\u8F15\u72FC\u5C3E",tag:"\u500B\u6027",style:"medium"},{id:"crop_fade",name:"\u7F8E\u5F0F\u6F38\u5C64\u77ED\u5BF8",tag:"\u7387\u6027",style:"short"}],Ci={top:[{id:"top_tee_amber",name:"\u5192\u96AA\u8005\u77ED\u8896",color:"#e88b38",accent:"#fff3d6",price:0},{id:"top_vest_olive",name:"\u9732\u71DF\u5DE5\u88DD\u80CC\u5FC3",color:"#4d6b47",accent:"#c9a86a",price:0},{id:"top_hoodie_sky",name:"\u6D77\u98A8\u9023\u5E3DT",color:"#3b82b8",accent:"#e2f1ff",price:0},{id:"top_shirt_coral",name:"\u6D77\u5CF6\u82B1\u896F\u886B",color:"#d95d5d",accent:"#ffd685",price:0},{id:"top_jacket_noir",name:"\u6697\u591C\u6A5F\u80FD\u5916\u5957",color:"#272c3a",accent:"#5eead4",price:90},{id:"top_chef_white",name:"\u71DF\u5730\u4E3B\u5EDA\u670D",color:"#f4f5f7",accent:"#d94848",price:140},{id:"top_royal_gold",name:"\u6D6E\u7A7A\u63A2\u96AA\u79AE\u88DD",color:"#5e3c8c",accent:"#f5c451",price:220}],bottom:[{id:"bot_shorts_khaki",name:"\u5361\u5176\u6C42\u751F\u77ED\u8932",color:"#b59563",price:0},{id:"bot_jeans_denim",name:"\u4E39\u5BE7\u9577\u8932",color:"#36537a",price:0},{id:"bot_cargo_charcoal",name:"\u70AD\u7070\u5DE5\u88DD\u8932",color:"#3a3f47",price:0},{id:"bot_skirt_cream",name:"\u5976\u6CB9\u767E\u8936\u88D9",color:"#e6dcc8",price:0},{id:"bot_pants_forest",name:"\u79D8\u5883\u7375\u4EBA\u8932",color:"#2e4a38",price:70},{id:"bot_pants_royal",name:"\u661F\u7D0B\u9577\u8932",color:"#2d254a",price:130}],shoes:[{id:"shoe_boots_brown",name:"\u7126\u7CD6\u767B\u5C71\u9774",color:"#6e472b",price:0},{id:"shoe_sneaker_white",name:"\u7D14\u767D\u5E06\u5E03\u978B",color:"#e8edf2",price:0},{id:"shoe_sandal_tan",name:"\u6D77\u5CF6\u7DE8\u7E54\u6DBC\u978B",color:"#b07d4f",price:0},{id:"shoe_neon_runner",name:"\u9713\u8679\u6A5F\u80FD\u8DD1\u978B",color:"#1f2937",accent:"#38bdf8",price:85}],hat:[{id:"hat_none",name:"\u7121\u982D\u98FE",color:null,price:0},{id:"hat_straw",name:"\u8FB2\u592B\u8349\u5E3D",color:"#e0be6e",accent:"#b84339",price:60},{id:"hat_beanie",name:"\u9732\u71DF\u91DD\u7E54\u6BDB\u5E3D",color:"#c2593f",price:75},{id:"hat_explorer",name:"\u63A2\u96AA\u5BB6\u5BEC\u6CBF\u5E3D",color:"#6b4c35",accent:"#e5b85c",price:120},{id:"hat_crown",name:"\u9B3C\u5CF6\u9EC3\u91D1\u5C0F\u7687\u51A0",color:"#f5c451",accent:"#ef4444",price:260}],back:[{id:"back_none",name:"\u7121\u80CC\u98FE",color:null,price:0},{id:"back_pack_canvas",name:"\u6C42\u751F\u5E06\u5E03\u80CC\u5305",color:"#8c6239",accent:"#d4b483",price:0},{id:"back_pack_tech",name:"\u6A5F\u80FD\u6230\u8853\u80CC\u5305",color:"#2f3e46",accent:"#38bdf8",price:110},{id:"back_cape_sunset",name:"\u5915\u967D\u65C5\u4EBA\u62AB\u98A8",color:"#c94c4c",accent:"#f7c873",price:180}]},kn={gender:"female",skin:"natural",hairStyle:"hush_cut",hairColor:"espresso",top:"top_tee_amber",bottom:"bot_shorts_khaki",shoes:"shoe_boots_brown",hat:"hat_none",back:"back_pack_canvas"},bt={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,color:"#a84a7a",leafColor:"#4da34d"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,color:"#f2c94c",leafColor:"#54a847"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,color:"#e64833",leafColor:"#3e8e41"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,color:"#eb3b6a",leafColor:"#499c4a"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,color:"#f28c28",leafColor:"#3f7d3a"}},rt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.82},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:1.05},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.28}},en=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u4EBA\u6700\u611B\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],Ze={};Object.values(bt).forEach(r=>{Ze[`seed_${r.id}`]={id:`seed_${r.id}`,name:r.seedName,icon:`${r.icon}\u{1F331}`,category:"seed",cropId:r.id,buyPrice:r.seedPrice,sellPrice:0},Ze[`crop_${r.id}`]={id:`crop_${r.id}`,name:r.name,icon:r.icon,category:"crop",cropId:r.id,sellPrice:r.sellPrice}});Object.values(rt).forEach(r=>{Ze[`egg_${r.id}`]={id:`egg_${r.id}`,name:r.eggName,icon:r.icon,category:"egg",animalId:r.id,buyPrice:r.eggPrice,sellPrice:Math.floor(r.eggPrice*.5)},Ze[r.meatId]={id:r.meatId,name:r.meatName,icon:r.meatIcon,category:"meat",animalId:r.id,sellPrice:r.meatSellPrice}});en.forEach(r=>{Ze[r.id]={id:r.id,name:r.name,icon:r.icon,category:"dish",sellPrice:r.sellPrice}});var Rr=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:100,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:120,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:250,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:180,desc:"\u64F4\u5927\u7267\u5834\u7A7A\u9593\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:80,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"}];function Ft(r){let e=Math.max(0,Math.ceil(r));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),i=Math.floor(e%3600/60),n=e%60;return t>0?`${t}\u6642${i>0?i+"\u5206":""}`:i>0?`${i}\u5206${n>0&&i<5?n+"\u79D2":""}`:`${n}\u79D2`}var ph="tower_camp_v1_";function mh(){let r=[];return Object.values(Ci).forEach(e=>{e.forEach(t=>{t.price===0&&r.push(t.id)})}),r}function nl(){return{version:1,created:!1,avatar:{...kn},ownedOutfits:mh(),upgrades:[],plots:Array.from({length:12},(r,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0}}}function il(r){let e=nl();if(!r||typeof r!="object")return e;let t=Array.from({length:12},(n,s)=>{let a=Array.isArray(r.plots)&&r.plots[s]?r.plots[s]:null;return{index:s,cropId:a&&bt[a.cropId]?a.cropId:null,plantedAt:a&&Number(a.plantedAt)||0,watered:!!(a&&a.watered)}}),i=new Set([...e.ownedOutfits,...Array.isArray(r.ownedOutfits)?r.ownedOutfits:[]]);return{version:1,created:!!r.created,avatar:{...kn,...r.avatar||{}},ownedOutfits:[...i],upgrades:Array.isArray(r.upgrades)?[...new Set(r.upgrades)]:[],plots:t,incubators:Array.isArray(r.incubators)?r.incubators.filter(n=>n&&rt[n.animalId]):[],animals:Array.isArray(r.animals)?r.animals.filter(n=>n&&rt[n.animalId]):[],bag:r.bag&&typeof r.bag=="object"?{...r.bag}:{...e.bag},chest:r.chest&&typeof r.chest=="object"?{...r.chest}:{},stats:{...e.stats,...r.stats||{}}}}var Cr=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.camp=nl(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${ph}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=il(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object")&&t.type==="TOWER_SESSION_SNAPSHOT"){this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this.guestId=t.guestId||"guest";let i=t.playerData||{};Number.isFinite(Number(i.coins))&&(this.coins=Math.max(0,Math.round(Number(i.coins)))),i.nickname&&(this.nickname=String(i.nickname)),Array.isArray(i.logs)&&(this.logs=i.logs.slice(0,30)),i.camp?this.camp=il(i.camp):this._loadLocalFallback(),this._saveLocal(),this.emit()}}),this.isEmbedded)try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}persist(e=""){this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>{try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,persistCloud:!0,reason:e},"*")}catch{}},120))}exitToLobby(){this.persist("\u96E2\u958B\u6C42\u751F\u71DF\u5730"),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"1F"},"*"):window.location.href="../index.html"}addLog(e,t){let i={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[i,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let i=Math.round(this.coins+e);return i<0?!1:(this.coins=i,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}getUnlockedPlotCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getPenCapacity(){return this.hasUpgrade("pen_6")?6:3}getChestCapacity(){return this.hasUpgrade("chest_40")?40:20}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}addItem(e,t,i=1){let n=e==="chest"?this.camp.chest:this.camp.bag;n[t]=(n[t]||0)+i,n[t]<=0&&delete n[t]}getItemCount(e,t=!1){return(this.camp.bag[e]||0)+(t&&this.camp.chest[e]||0)}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let n=(Ci[e]||[]).find(a=>a.id===t);if(!n)return!1;let s=this.camp.ownedOutfits.includes(t);if(!s){if(this.coins<n.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n.price} \u5E63`),!1;this.mutateCoins(-n.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${n.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(s?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${n.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${n.name}\u300D\uFF01`),!0}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let i=bt[e.cropId],n=e.watered?i.growSec*.8:i.growSec,s=Math.max(0,(t-e.plantedAt)/1e3),a=Math.min(1,s/n),o=Math.max(0,n-s);return{state:a>=1?"ready":"growing",pct:a,remSec:o}}plantPlot(e,t){if(e>=this.getUnlockedPlotCount())return this.toast("\u{1F512} \u5C1A\u672A\u89E3\u9396\u6B64\u8FB2\u5730\uFF0C\u8ACB\u81F3\u78BC\u982D\u5546\u4EBA\u8655\u64F4\u5145\uFF01"),!1;let i=this.camp.plots[e],n=bt[t];if(!i||!n||i.cropId)return!1;let s=`seed_${t}`;if((this.camp.bag[s]||0)>0)this.addItem("bag",s,-1);else if(n.seedPrice!==0)if(this.coins>=n.seedPrice)this.mutateCoins(-n.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${n.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${n.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u4EE5\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return i.cropId=t,i.plantedAt=Date.now(),i.watered=!1,this.persist(`\u7A2E\u690D ${n.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${n.icon} ${n.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId?!1:t.watered?(this.toast("\u{1F4A7} \u9019\u584A\u5730\u5DF2\u7D93\u6F86\u904E\u6C34\u56C9\uFF01"),!1):(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=bt[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let i=0;i<this.getUnlockedPlotCount();i++){let n=this.camp.plots[i];if(n.cropId&&this.getPlotProgress(n,t).state==="ready"){let s=bt[n.cropId];this.addItem("bag",`crop_${s.id}`,1),n.cropId=null,n.plantedAt=0,n.watered=!1,this.camp.stats.harvestedCrops+=1,e++}}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,i])=>(this.camp.bag[t]||0)>=i)}cookRecipe(e,t=!1){let i=en.find(n=>n.id===e);if(!i)return!1;if(i.station==="kitchen"&&!this.hasUpgrade("kitchen"))return this.toast("\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u4EBA\u8655\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08100 \u5E63\uFF09\uFF01"),!1;if(!this.canCook(i))return this.toast("\u{1F9FA} \u80CC\u5305\u98DF\u6750\u4E0D\u8DB3\uFF08\u82E5\u653E\u5728\u5132\u7269\u7BB1\u8ACB\u5148\u53D6\u51FA\uFF09"),!1;if(Object.entries(i.ingredients).forEach(([n,s])=>{this.addItem("bag",n,-s)}),this.addItem("bag",i.id,1),this.camp.stats.cookedDishes+=1,t){let n=Math.max(5,Math.round(i.sellPrice*.25));this.mutateCoins(n,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${i.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${i.icon} ${i.name}\uFF0C\u984D\u5916\u7372\u5F97 +${n} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${i.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${i.icon} ${i.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}startIncubate(e){let t=rt[e];if(!t)return!1;if(this.getCurrentAnimalSlotsUsed()>=this.getPenCapacity())return this.toast(`\u{1F3E1} \u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getPenCapacity()} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let i=`egg_${e}`;return(this.camp.bag[i]||0)<=0?(this.toast(`\u{1F95A} \u80CC\u5305\u6C92\u6709 ${t.eggName}\uFF0C\u8ACB\u5148\u5230\u78BC\u982D\u5546\u5E97\u8CFC\u8CB7\uFF01`),!1):(this.addItem("bag",i,-1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${t.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${t.eggName} \u653E\u9032\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let i=rt[e.animalId],n=Math.max(0,(t-e.startAt)/1e3),s=Math.min(1,n/i.hatchSec);return{ready:s>=1,pct:s,remSec:Math.max(0,i.hatchSec-n)}}hatchEgg(e){let t=this.camp.incubators.findIndex(s=>s.uid===e);if(t<0)return!1;let i=this.camp.incubators[t];if(!this.getEggProgress(i).ready)return!1;let n=rt[i.animalId];return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:i.animalId,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${n.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${n.animalIcon} ${n.name} \u9032\u5165\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let i=rt[e.animalId],n=e.fedCount>0?i.growSec*.5:i.growSec,s=Math.max(0,(t-e.bornAt)/1e3),a=Math.min(1,s/n);return{ready:a>=1,pct:a,remSec:Math.max(0,n-s)}}feedAnimal(e){let t=this.camp.animals.find(n=>n.uid===e);if(!t)return!1;if(t.fedCount>0)return this.toast("\u{1F49B} \u9019\u96BB\u52D5\u7269\u5DF2\u7D93\u5403\u98FD\u52A0\u901F\u4E2D\u56C9\uFF01"),!1;let i=Object.keys(this.camp.bag).find(n=>n.startsWith("crop_")&&this.camp.bag[n]>0);return i?(this.addItem("bag",i,-1),t.fedCount=1,this.persist("\u9935\u98DF\u52D5\u7269"),this.toast(`\u{1F955} \u9935\u98DF ${Ze[i].name} \u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F 50%\uFF01`),!0):(this.toast("\u{1F331} \u80CC\u5305\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(s=>s.uid===e);if(t<0)return!1;let i=this.camp.animals[t];if(!this.getAnimalProgress(i).ready)return!1;let n=rt[i.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",n.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${n.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${n.meatIcon} ${n.meatName} x1\uFF08\u62FF\u53BB\u6599\u7406\u53F0\u52A0\u5DE5\u8CE3\u66F4\u8CB4\uFF01\uFF09`),!0}buyItem(e,t=1){let i=Ze[e];if(!i||typeof i.buyPrice!="number")return!1;let n=i.buyPrice*t;return n>0&&this.coins<n?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n} \u5E63`),!1):(n>0&&this.mutateCoins(-n,`\u8CFC\u8CB7 ${i.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${i.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${i.icon} ${i.name} x${t}`),!0)}sellItem(e,t=1){let i=Ze[e],n=this.camp.bag[e]||0;if(!i||!i.sellPrice||n<t)return!1;this.addItem("bag",e,-t);let s=i.sellPrice*t;return this.mutateCoins(s,`\u8CA9\u8CE3 ${i.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${i.name} x${t}\uFF0C\u7372\u5F97 +${s} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([i,n])=>{let s=Ze[i];!s||!s.sellPrice||n<=0||(s.category==="crop"||s.category==="meat"||s.category==="dish")&&(this.addItem("bag",i,-n),e+=s.sellPrice*n,t+=n)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u4EBA\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=Rr.find(i=>i.id===e);return!t||this.hasUpgrade(e)?!1:t.requires&&!this.hasUpgrade(t.requires)?(this.toast("\u{1F512} \u8ACB\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF01"),!1):this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}};var Pc=1,Io=2,ai=3,Ei=0,pt=1,Lc=2;var Ni=100;var Ua=204,Da=205;var Ic=0,fh=1,gh=2,Mi=0,vh=1,_h=2,yh=3,dr=4,xh=5,Mh=6;var Uc=300,En=301,Sn=302,Na=303,Oa=304,Bs=306,Ba=1e3,li=1001,Ha=1002,gt=1003,rl=1004;var Js=1005;var Vt=1006,bh=1007;var ss=1008;var Fi=1009;var Uo=1012,Dc=1013,yi=1014,xi=1015,er=1016,Nc=1017,Oc=1018,zi=1020;var Yt=1023;var ki=1026,wn=1027;var Bc=1029;var Hc=1031,Fc=1033,Ks=33776,Qs=33777,ea=33778,ta=33779,sl=35840,al=35841,ol=35842,ll=35843,zc=36196,cl=37492,hl=37496,ul=37808,dl=37809,pl=37810,ml=37811,fl=37812,gl=37813,vl=37814,_l=37815,yl=37816,xl=37817,Ml=37818,bl=37819,El=37820,Sl=37821,ia=36492,wl=36494,Tl=36495;var Al=36284,Rl=36285,Cl=36286;var as=2300,os=2301,na=2302,Pl=2400,Ll=2401,Il=2402;var kc=3e3,Gi=3001;var $t="",at="srgb",ci="srgb-linear",Do="display-p3",Hs="display-p3-linear",ls="linear",Xe="srgb",cs="rec709",hs="p3";var tn=7680;var Ul=35044;var Dl="300 es",Fa=1035,Tn=2e3,us=2001,Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nl=1234567,xn=Math.PI/180,tr=180/Math.PI;function $i(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ut[255&r]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]+"-"+ut[255&e]+ut[e>>8&255]+"-"+ut[e>>16&15|64]+ut[e>>24&255]+"-"+ut[63&t|128]+ut[t>>8&255]+"-"+ut[t>>16&255]+ut[t>>24&255]+ut[255&i]+ut[i>>8&255]+ut[i>>16&255]+ut[i>>24&255]).toLowerCase()}function ot(r,e,t){return Math.max(e,Math.min(t,r))}function za(r,e){return(r%e+e)%e}function Yn(r,e,t){return(1-t)*r+t*e}function ka(r){return(r&r-1)==0&&r!==0}function ds(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function _n(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Gc={DEG2RAD:xn,RAD2DEG:tr,generateUUID:$i,clamp:ot,euclideanModulo:za,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Yn,damp:function(r,e,t,i){return Yn(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(za(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Nl=r);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*xn},radToDeg:function(r){return r*tr},isPowerOfTwo:ka,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:ds,setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":r.set(o*h,c*d,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*f,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*f,o*l);break;case"ZYZ":r.set(c*f,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:mt,denormalize:_n},oe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class r{constructor(e,t,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l)}set(e,t,i,n,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],g=n[0],m=n[3],y=n[6],v=n[1],_=n[4],S=n[7],R=n[2],w=n[5],T=n[8];return s[0]=a*g+o*v+c*R,s[3]=a*m+o*_+c*w,s[6]=a*y+o*S+c*T,s[1]=l*g+h*v+d*R,s[4]=l*m+h*_+d*w,s[7]=l*y+h*S+d*T,s[2]=u*g+p*v+f*R,s[5]=u*m+p*_+f*w,s[8]=u*y+p*S+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*s,p=l*s-a*c,f=t*d+i*u+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(n*l-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=u*g,e[4]=(h*t-n*c)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ra=new Ue;function Vc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ps(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Eh(){let r=ps("canvas");return r.style.display="block",r}var Ol={};function $n(r){r in Ol||(Ol[r]=!0,console.warn(r))}var Bl=new Ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hl=new Ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pr={[ci]:{transfer:ls,primaries:cs,toReference:r=>r,fromReference:r=>r},[at]:{transfer:Xe,primaries:cs,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Hs]:{transfer:ls,primaries:hs,toReference:r=>r.applyMatrix3(Hl),fromReference:r=>r.applyMatrix3(Bl)},[Do]:{transfer:Xe,primaries:hs,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Hl),fromReference:r=>r.applyMatrix3(Bl).convertLinearToSRGB()}},Sh=new Set([ci,Hs]),Ve={enabled:!0,_workingColorSpace:ci,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Sh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Pr[e].toReference;return(0,Pr[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Pr[r].primaries},getTransfer:function(r){return r===$t?ls:Pr[r].transfer}};function Mn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function sa(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var nn,ms=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nn===void 0&&(nn=ps("canvas")),nn.width=e.width,nn.height=e.height;let i=nn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=nn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ps("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Mn(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Mn(t[i]/255)):t[i]=Mn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wh=0,fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=$i(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(aa(n[a].image)):s.push(aa(n[a]))}else s=aa(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function aa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ms.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Th=0,Wt=class r extends Si{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=$i(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:($n("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Gi?at:$t),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $n("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===at?Gi:kc}set encoding(e){$n("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Gi?at:$t}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=Uc,Wt.DEFAULT_ANISOTROPY=1;var We=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],f=c[9],g=c[2],m=c[6],y=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,S=(p+1)/2,R=(y+1)/2,w=(h+u)/4,T=(d+g)/4,O=(f+m)/4;return _>S&&_>R?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=w/i,s=T/i):S>R?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=w/n,s=O/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=T/s,n=O/s),this.set(i,n,s,t),this}let v=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(d-g)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Si{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&($n("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Gi?at:$t),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Wt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Ga{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gs=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Va=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(d!==g||c!==u||l!==p||h!==f){let m=1-o,y=c*u+l*p+h*f+d*g,v=y>=0?1:-1,_=1-y*y;if(_>Number.EPSILON){let R=Math.sqrt(_),w=Math.atan2(R,y*v);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}let S=o*v;if(c=c*m+u*S,l=l*m+p*S,h=h*m+f*S,d=d*m+g*S,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+c*p-l*u,e[t+1]=c*f+h*u+l*d-o*p,e[t+2]=l*f+h*p+o*u-c*d,e[t+3]=h*f-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(s/2),u=c(i/2),p=c(n/2),f=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d+u*p*f;break;case"YZX":this._x=u*h*d+l*p*f,this._y=l*p*d+u*h*f,this._z=l*h*f-u*p*d,this._w=l*h*d-u*p*f;break;case"XZY":this._x=u*h*d-l*p*f,this._y=l*p*d-u*h*f,this._z=l*h*f+u*p*d,this._w=l*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-s*d,this.z=n+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oa=new E,Fl=new Zt,Jt=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zt):zt.fromBufferAttribute(s,a),zt.applyMatrix4(e.matrixWorld),this.expandByPoint(zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lr.copy(i.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,zt),zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gn),Ir.subVectors(this.max,Gn),rn.subVectors(e.a,Gn),sn.subVectors(e.b,Gn),an.subVectors(e.c,Gn),mi.subVectors(sn,rn),fi.subVectors(an,sn),Pi.subVectors(rn,an);let t=[0,-mi.z,mi.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,mi.z,0,-mi.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-mi.y,mi.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return!!la(t,rn,sn,an,Ir)&&(t=[1,0,0,0,1,0,0,0,1],!!la(t,rn,sn,an,Ir)&&(Ur.crossVectors(mi,fi),t=[Ur.x,Ur.y,Ur.z],la(t,rn,sn,an,Ir)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(zt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new E,new E,new E,new E,new E,new E,new E,new E],zt=new E,Lr=new Jt,rn=new E,sn=new E,an=new E,mi=new E,fi=new E,Pi=new E,Gn=new E,Ir=new E,Ur=new E,Li=new E;function la(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Li.fromArray(r,s);let o=n.x*Math.abs(Li.x)+n.y*Math.abs(Li.y)+n.z*Math.abs(Li.z),c=e.dot(Li),l=t.dot(Li),h=i.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ah=new Jt,Vn=new E,ca=new E,Kt=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ah.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vn.subVectors(e,this.center);let t=Vn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Vn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vn.copy(e.center).add(ca)),this.expandByPoint(Vn.copy(e.center).sub(ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new E,ha=new E,Dr=new E,gi=new E,ua=new E,Nr=new E,da=new E,Vi=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ha.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(ha);let s=.5*e.distanceTo(t),a=-this.direction.dot(Dr),o=gi.dot(this.direction),c=-gi.dot(Dr),l=gi.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*c-o,u=a*o-c,f=s*h,d>=0)if(u>=-f)if(u<=f){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l):u<=f?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ha).addScaledVector(Dr,u),p}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let i=ii.dot(this.direction),n=ii.dot(ii)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,i,n,s){ua.subVectors(t,e),Nr.subVectors(i,e),da.crossVectors(ua,Nr);let a,o=this.direction.dot(da);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}gi.subVectors(this.origin,e);let c=a*this.direction.dot(Nr.crossVectors(gi,Nr));if(c<0)return null;let l=a*this.direction.dot(ua.cross(gi));if(l<0||c+l>o)return null;let h=-a*gi.dot(da);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class r{constructor(e,t,i,n,s,a,o,c,l,h,d,u,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l,h,d,u,p,f,g,m)}set(e,t,i,n,s,a,o,c,l,h,d,u,p,f,g,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=n,y[1]=s,y[5]=a,y[9]=o,y[13]=c,y[2]=l,y[6]=h,y[10]=d,y[14]=u,y[3]=p,y[7]=f,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/on.setFromMatrixColumn(e,0).length(),s=1/on.setFromMatrixColumn(e,1).length(),a=1/on.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+f*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=f+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,f=l*h,g=l*d;t[0]=u+g*o,t[4]=f*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,f=l*h,g=l*d;t[0]=u-g*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=c*h,t[4]=f*l-p,t[8]=u*l+g,t[1]=c*d,t[5]=g*l+u,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=g-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+f,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+g,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rh,e,Ch)}lookAt(e,t,i){let n=this.elements;return At.subVectors(e,t),At.lengthSq()===0&&(At.z=1),At.normalize(),vi.crossVectors(i,At),vi.lengthSq()===0&&(Math.abs(i.z)===1?At.x+=1e-4:At.z+=1e-4,At.normalize(),vi.crossVectors(i,At)),vi.normalize(),Or.crossVectors(At,vi),n[0]=vi.x,n[4]=Or.x,n[8]=At.x,n[1]=vi.y,n[5]=Or.y,n[9]=At.y,n[2]=vi.z,n[6]=Or.z,n[10]=At.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],g=i[6],m=i[10],y=i[14],v=i[3],_=i[7],S=i[11],R=i[15],w=n[0],T=n[4],O=n[8],L=n[12],B=n[1],Z=n[5],C=n[9],W=n[13],X=n[2],ae=n[6],pe=n[10],ie=n[14],J=n[3],te=n[7],F=n[11],K=n[15];return s[0]=a*w+o*B+c*X+l*J,s[4]=a*T+o*Z+c*ae+l*te,s[8]=a*O+o*C+c*pe+l*F,s[12]=a*L+o*W+c*ie+l*K,s[1]=h*w+d*B+u*X+p*J,s[5]=h*T+d*Z+u*ae+p*te,s[9]=h*O+d*C+u*pe+p*F,s[13]=h*L+d*W+u*ie+p*K,s[2]=f*w+g*B+m*X+y*J,s[6]=f*T+g*Z+m*ae+y*te,s[10]=f*O+g*C+m*pe+y*F,s[14]=f*L+g*W+m*ie+y*K,s[3]=v*w+_*B+S*X+R*J,s[7]=v*T+_*Z+S*ae+R*te,s[11]=v*O+_*C+S*pe+R*F,s[15]=v*L+_*W+S*ie+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*c*d-n*l*d-s*o*u+i*l*u+n*o*p-i*c*p)+e[7]*(+t*c*p-t*l*u+s*a*u-n*a*p+n*l*h-s*c*h)+e[11]*(+t*l*d-t*o*p-s*a*d+i*a*p+s*o*h-i*l*h)+e[15]*(-n*o*h-t*c*d+t*o*u+n*a*d-i*a*u+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],g=e[13],m=e[14],y=e[15],v=d*m*l-g*u*l+g*c*p-o*m*p-d*c*y+o*u*y,_=f*u*l-h*m*l-f*c*p+a*m*p+h*c*y-a*u*y,S=h*g*l-f*d*l+f*o*p-a*g*p-h*o*y+a*d*y,R=f*d*c-h*g*c-f*o*u+a*g*u+h*o*m-a*d*m,w=t*v+i*_+n*S+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=v*T,e[1]=(g*u*s-d*m*s-g*n*p+i*m*p+d*n*y-i*u*y)*T,e[2]=(o*m*s-g*c*s+g*n*l-i*m*l-o*n*y+i*c*y)*T,e[3]=(d*c*s-o*u*s-d*n*l+i*u*l+o*n*p-i*c*p)*T,e[4]=_*T,e[5]=(h*m*s-f*u*s+f*n*p-t*m*p-h*n*y+t*u*y)*T,e[6]=(f*c*s-a*m*s-f*n*l+t*m*l+a*n*y-t*c*y)*T,e[7]=(a*u*s-h*c*s+h*n*l-t*u*l-a*n*p+t*c*p)*T,e[8]=S*T,e[9]=(f*d*s-h*g*s-f*i*p+t*g*p+h*i*y-t*d*y)*T,e[10]=(a*g*s-f*o*s+f*i*l-t*g*l-a*i*y+t*o*y)*T,e[11]=(h*o*s-a*d*s-h*i*l+t*d*l+a*i*p-t*o*p)*T,e[12]=R*T,e[13]=(h*g*n-f*d*n+f*i*u-t*g*u-h*i*m+t*d*m)*T,e[14]=(f*o*n-a*g*n-f*i*c+t*g*c+a*i*m-t*o*m)*T,e[15]=(a*d*n-h*o*n+h*i*c-t*d*c-a*i*u+t*o*u)*T,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,u=s*l,p=s*h,f=s*d,g=a*h,m=a*d,y=o*d,v=c*l,_=c*h,S=c*d,R=i.x,w=i.y,T=i.z;return n[0]=(1-(g+y))*R,n[1]=(p+S)*R,n[2]=(f-_)*R,n[3]=0,n[4]=(p-S)*w,n[5]=(1-(u+y))*w,n[6]=(m+v)*w,n[7]=0,n[8]=(f+_)*T,n[9]=(m-v)*T,n[10]=(1-(u+g))*T,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=on.set(n[0],n[1],n[2]).length(),a=on.set(n[4],n[5],n[6]).length(),o=on.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],kt.copy(this);let c=1/s,l=1/a,h=1/o;return kt.elements[0]*=c,kt.elements[1]*=c,kt.elements[2]*=c,kt.elements[4]*=l,kt.elements[5]*=l,kt.elements[6]*=l,kt.elements[8]*=h,kt.elements[9]*=h,kt.elements[10]*=h,t.setFromRotationMatrix(kt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,f;if(o===Tn)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==us)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(i-n),d=1/(a-s),u=(t+e)*l,p=(i+n)*h,f,g;if(o===Tn)f=(a+s)*d,g=-2*d;else{if(o!==us)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,g=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},on=new E,kt=new Le,Rh=new E(0,0,0),Ch=new E(1,1,1),vi=new E,Or=new E,At=new E,zl=new Le,kl=new Zt,vs=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kl.setFromEuler(this),this.setFromQuaternion(kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Ph=0,Gl=new E,ln=new Zt,ni=new Le,Br=new E,Wn=new E,Lh=new E,Ih=new Zt,Vl=new E(1,0,0),Wl=new E(0,1,0),Xl=new E(0,0,1),Uh={type:"added"},Dh={type:"removed"},vt=class r extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new vs,i=new Zt,n=new E(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ue}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.multiply(ln),this}rotateOnWorldAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.premultiply(ln),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Br.copy(e):Br.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Wn,Br,this.up):ni.lookAt(Br,Wn,this.up),this.quaternion.setFromRotationMatrix(ni),n&&(ni.extractRotation(n.matrixWorld),ln.setFromRotationMatrix(ni),this.quaternion.premultiply(ln.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Uh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,e,Lh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,Ih,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};vt.DEFAULT_UP=new E(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=new E,ri=new E,pa=new E,si=new E,cn=new E,hn=new E,jl=new E,ma=new E,fa=new E,ga=new E,Hr=!1,Hi=class r{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Gt.subVectors(e,t),n.cross(Gt);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Gt.subVectors(n,t),ri.subVectors(i,t),pa.subVectors(e,t);let a=Gt.dot(Gt),o=Gt.dot(ri),c=Gt.dot(pa),l=ri.dot(ri),h=ri.dot(pa),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,f=(a*h-o*c)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,si)!==null&&si.x>=0&&si.y>=0&&si.x+si.y<=1}static getUV(e,t,i,n,s,a,o,c){return Hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hr=!0),this.getInterpolation(e,t,i,n,s,a,o,c)}static getInterpolation(e,t,i,n,s,a,o,c){return this.getBarycoord(e,t,i,n,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static isFrontFacing(e,t,i,n){return Gt.subVectors(i,t),ri.subVectors(e,t),Gt.cross(ri).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gt.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),.5*Gt.cross(ri).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return Hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;cn.subVectors(n,i),hn.subVectors(s,i),ma.subVectors(e,i);let c=cn.dot(ma),l=hn.dot(ma);if(c<=0&&l<=0)return t.copy(i);fa.subVectors(e,n);let h=cn.dot(fa),d=hn.dot(fa);if(h>=0&&d<=h)return t.copy(n);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(cn,a);ga.subVectors(e,s);let p=cn.dot(ga),f=hn.dot(ga);if(f>=0&&p<=f)return t.copy(s);let g=p*l-c*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(hn,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return jl.subVectors(s,n),o=(d-h)/(d-h+(p-f)),t.copy(n).addScaledVector(jl,o);let y=1/(m+g+u);return a=g*y,o=u*y,t.copy(i).addScaledVector(cn,a).addScaledVector(hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function va(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ve.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ve.workingColorSpace){if(e=za(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=va(a,s,e+1/3),this.g=va(a,s,e),this.b=va(a,s,e-1/3)}return Ve.toWorkingColorSpace(this,n),this}setStyle(e,t=at){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let i=Wc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return Ve.fromWorkingColorSpace(dt.copy(this),e),65536*Math.round(ot(255*dt.r,0,255))+256*Math.round(ot(255*dt.g,0,255))+Math.round(ot(255*dt.b,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(dt.copy(this),t);let i=dt.r,n=dt.g,s=dt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-s)/d+(n<s?6:0);break;case n:c=(s-i)/d+2;break;case s:c=(i-n)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(dt.copy(this),t),e.r=dt.r,e.g=dt.g,e.b=dt.b,e}getStyle(e=at){Ve.fromWorkingColorSpace(dt.copy(this),e);let t=dt.r,i=dt.g,n=dt.b;return e!==at?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Fr);let i=Yn(_i.h,Fr.h,t),n=Yn(_i.s,Fr.s,t),s=Yn(_i.l,Fr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dt=new Ee;Ee.NAMES=Wc;var Nh=0,Wi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=1,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Da,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tn,this.stencilZFail=tn,this.stencilZPass=tn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ua&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Et=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zd=Oh();function Oh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var Ke=new E,zr=new oe,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ke.fromBufferAttribute(this,t),Ke.applyMatrix3(e),this.setXYZ(t,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ke.fromBufferAttribute(this,t),Ke.applyMatrix4(e),this.setXYZ(t,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ke.fromBufferAttribute(this,t),Ke.applyNormalMatrix(e),this.setXYZ(t,Ke.x,Ke.y,Ke.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ke.fromBufferAttribute(this,t),Ke.transformDirection(e),this.setXYZ(t,Ke.x,Ke.y,Ke.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}};var _s=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ys=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bh=0,It=new Le,_a=new vt,un=new E,Rt=new Jt,Xn=new Jt,st=new E,Qe=class r extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vc(e)?ys:_s)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ue().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return It.makeRotationFromQuaternion(e),this.applyMatrix4(It),this}rotateX(e){return It.makeRotationX(e),this.applyMatrix4(It),this}rotateY(e){return It.makeRotationY(e),this.applyMatrix4(It),this}rotateZ(e){return It.makeRotationZ(e),this.applyMatrix4(It),this}translate(e,t,i){return It.makeTranslation(e,t,i),this.applyMatrix4(It),this}scale(e,t,i){return It.makeScale(e,t,i),this.applyMatrix4(It),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(un).negate(),this.translate(un.x,un.y,un.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Te(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Rt.setFromBufferAttribute(s),this.morphTargetsRelative?(st.addVectors(this.boundingBox.min,Rt.min),this.boundingBox.expandByPoint(st),st.addVectors(this.boundingBox.max,Rt.max),this.boundingBox.expandByPoint(st)):(this.boundingBox.expandByPoint(Rt.min),this.boundingBox.expandByPoint(Rt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new E,1/0);if(e){let i=this.boundingSphere.center;if(Rt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(st.addVectors(Rt.min,Xn.min),Rt.expandByPoint(st),st.addVectors(Rt.max,Xn.max),Rt.expandByPoint(st)):(Rt.expandByPoint(Xn.min),Rt.expandByPoint(Xn.max))}Rt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)st.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(st));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)st.fromBufferAttribute(o,l),c&&(un.fromBufferAttribute(e,l),st.add(un)),n=Math.max(n,i.distanceToSquared(st))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let B=0;B<o;B++)l[B]=new E,h[B]=new E;let d=new E,u=new E,p=new E,f=new oe,g=new oe,m=new oe,y=new E,v=new E;function _(B,Z,C){d.fromArray(n,3*B),u.fromArray(n,3*Z),p.fromArray(n,3*C),f.fromArray(a,2*B),g.fromArray(a,2*Z),m.fromArray(a,2*C),u.sub(d),p.sub(d),g.sub(f),m.sub(f);let W=1/(g.x*m.y-m.x*g.y);isFinite(W)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(W),v.copy(p).multiplyScalar(g.x).addScaledVector(u,-m.x).multiplyScalar(W),l[B].add(y),l[Z].add(y),l[C].add(y),h[B].add(v),h[Z].add(v),h[C].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let B=0,Z=S.length;B<Z;++B){let C=S[B],W=C.start;for(let X=W,ae=W+C.count;X<ae;X+=3)_(i[X+0],i[X+1],i[X+2])}let R=new E,w=new E,T=new E,O=new E;function L(B){T.fromArray(s,3*B),O.copy(T);let Z=l[B];R.copy(Z),R.sub(T.multiplyScalar(T.dot(Z))).normalize(),w.crossVectors(O,Z);let C=w.dot(h[B])<0?-1:1;c[4*B]=R.x,c[4*B+1]=R.y,c[4*B+2]=R.z,c[4*B+3]=C}for(let B=0,Z=S.length;B<Z;++B){let C=S[B],W=C.start;for(let X=W,ae=W+C.count;X<ae;X+=3)L(i[X+0]),L(i[X+1]),L(i[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new E,s=new E,a=new E,o=new E,c=new E,l=new E,h=new E,d=new E;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)st.fromBufferAttribute(e,t),st.normalize(),e.setXYZ(t,st.x,st.y,st.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,f=0;for(let g=0,m=c.length;g<m;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let y=0;y<h;y++)u[f++]=l[p++]}return new Ut(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let u=e(l[h],i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=new Le,Ii=new Vi,kr=new Kt,Yl=new E,dn=new E,pn=new E,mn=new E,ya=new E,Gr=new E,Vr=new oe,Wr=new oe,Xr=new oe,$l=new E,Zl=new E,Jl=new E,jr=new E,qr=new E,N=class extends vt{constructor(e=new Qe,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Gr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(ya.fromBufferAttribute(d,e),a?Gr.addScaledVector(ya,h):Gr.addScaledVector(ya.sub(t),h))}t.add(Gr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(s),Ii.copy(e.ray).recast(e.near),kr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(kr,Yl)===null||Ii.origin.distanceToSquared(Yl)>(e.far-e.near)**2))return;ql.copy(s).invert(),Ii.copy(e.ray).applyMatrix4(ql),i.boundingBox!==null&&Ii.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ii)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],y=a[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)n=Yr(this,y,e,i,l,h,d,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)n=Yr(this,a,e,i,l,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(c!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],y=a[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)n=Yr(this,y,e,i,l,h,d,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);f<g;f+=3)n=Yr(this,a,e,i,l,h,d,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Yr(r,e,t,i,n,s,a,o,c,l){r.getVertexPosition(o,dn),r.getVertexPosition(c,pn),r.getVertexPosition(l,mn);let h=(function(d,u,p,f,g,m,y,v){let _;if(_=u.side===pt?f.intersectTriangle(y,m,g,!0,v):f.intersectTriangle(g,m,y,u.side===Ei,v),_===null)return null;qr.copy(v),qr.applyMatrix4(d.matrixWorld);let S=p.ray.origin.distanceTo(qr);return S<p.near||S>p.far?null:{distance:S,point:qr.clone(),object:d}})(r,e,t,i,dn,pn,mn,jr);if(h){n&&(Vr.fromBufferAttribute(n,o),Wr.fromBufferAttribute(n,c),Xr.fromBufferAttribute(n,l),h.uv=Hi.getInterpolation(jr,dn,pn,mn,Vr,Wr,Xr,new oe)),s&&(Vr.fromBufferAttribute(s,o),Wr.fromBufferAttribute(s,c),Xr.fromBufferAttribute(s,l),h.uv1=Hi.getInterpolation(jr,dn,pn,mn,Vr,Wr,Xr,new oe),h.uv2=h.uv1),a&&($l.fromBufferAttribute(a,o),Zl.fromBufferAttribute(a,c),Jl.fromBufferAttribute(a,l),h.normal=Hi.getInterpolation(jr,dn,pn,mn,$l,Zl,Jl,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new E,materialIndex:0};Hi.getNormal(dn,pn,mn,d.normal),h.face=d}return h}var me=class r extends Qe{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;function f(g,m,y,v,_,S,R,w,T,O,L){let B=S/T,Z=R/O,C=S/2,W=R/2,X=w/2,ae=T+1,pe=O+1,ie=0,J=0,te=new E;for(let F=0;F<pe;F++){let K=F*Z-W;for(let he=0;he<ae;he++){let b=he*B-C;te[g]=b*v,te[m]=K*_,te[y]=X,l.push(te.x,te.y,te.z),te[g]=0,te[m]=0,te[y]=w>0?1:-1,h.push(te.x,te.y,te.z),d.push(he/T),d.push(1-F/O),ie+=1}}for(let F=0;F<O;F++)for(let K=0;K<T;K++){let he=u+K+ae*F,b=u+K+ae*(F+1),M=u+(K+1)+ae*(F+1),U=u+(K+1)+ae*F;c.push(he,b,U),c.push(b,M,U),J+=6}o.addGroup(p,J,L),p+=J,u+=ie}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function An(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function ft(r){let e={};for(let t=0;t<r.length;t++){let i=An(r[t]);for(let n in i)e[n]=i[n]}return e}function Xc(r){return r.getRenderTarget()===null?r.outputColorSpace:Ve.workingColorSpace}var Hh={clone:An,merge:ft},ui=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=An(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},nr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Tn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},lt=class extends nr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*tr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*xn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*tr*Math.atan(Math.tan(.5*xn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*xn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fn=-90,Wa=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new lt(fn,1,e,t);n.layers=this.layers,this.add(n);let s=new lt(fn,1,e,t);s.layers=this.layers,this.add(s);let a=new lt(fn,1,e,t);a.layers=this.layers,this.add(a);let o=new lt(fn,1,e,t);o.layers=this.layers,this.add(o);let c=new lt(fn,1,e,t);c.layers=this.layers,this.add(c);let l=new lt(fn,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==us)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},xs=class extends Wt{constructor(e,t,i,n,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:En,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&($n("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Gi?at:$t),this.texture=new xs(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new me(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:An(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pt,blending:0});s.uniforms.tEquirect.value=t;let a=new N(n,s),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=Vt),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},xa=new E,Fh=new E,zh=new Ue,oi=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=xa.subVectors(i,t).cross(Fh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zh.getNormalMatrix(e),n=this.coplanarPoint(xa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Kt,$r=new E,Rn=class{constructor(e=new oi,t=new oi,i=new oi,n=new oi,s=new oi,a=new oi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],c=n[3],l=n[4],h=n[5],d=n[6],u=n[7],p=n[8],f=n[9],g=n[10],m=n[11],y=n[12],v=n[13],_=n[14],S=n[15];if(i[0].setComponents(c-s,u-l,m-p,S-y).normalize(),i[1].setComponents(c+s,u+l,m+p,S+y).normalize(),i[2].setComponents(c+a,u+h,m+f,S+v).normalize(),i[3].setComponents(c-a,u-h,m-f,S-v).normalize(),i[4].setComponents(c-o,u-d,m-g,S-_).normalize(),t===Tn)i[5].setComponents(c+o,u+d,m+g,S+_).normalize();else{if(t!==us)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if($r.x=n.normal.x>0?e.max.x:e.min.x,$r.y=n.normal.y>0?e.max.y:e.min.y,$r.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jc(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function kh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=r.createBuffer(),p;if(r.bindBuffer(c,u),r.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)p=r.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=r.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,d=c._updateRange,u=c.updateRanges;if(r.bindBuffer(l,o),d.count===-1&&u.length===0&&r.bufferSubData(l,0,h),u.length!==0){for(let p=0,f=u.length;p<f;p++){let g=u[p];t?r.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):r.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}c.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var Ms=class r extends Qe{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=e/o,u=t/c,p=[],f=[],g=[],m=[];for(let y=0;y<h;y++){let v=y*u-a;for(let _=0;_<l;_++){let S=_*d-s;f.push(S,-v,0),g.push(0,0,1),m.push(_/o),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let v=0;v<o;v++){let _=v+l*y,S=v+l*(y+1),R=v+1+l*(y+1),w=v+1+l*y;p.push(_,S,w),p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(g,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Re={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ce={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},qt={basic:{uniforms:ft([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:ft([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:ft([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:ft([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:ft([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:ft([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:ft([ce.points,ce.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:ft([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:ft([ce.common,ce.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:ft([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:ft([ce.sprite,ce.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:ft([ce.common,ce.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:ft([ce.lights,ce.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};qt.physical={uniforms:ft([qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Zr={r:0,b:0,g:0};function Gh(r,e,t,i,n,s,a){let o=new Ee(0),c,l,h=s===!0?0:1,d=null,u=0,p=null;function f(g,m){g.getRGB(Zr,Xc(r)),i.buffers.color.setClear(Zr.r,Zr.g,Zr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,f(o,h)},render:function(g,m){let y=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?f(o,h):v&&v.isColor&&(f(v,1),y=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Bs)?(l===void 0&&(l=new N(new me(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:An(qt.backgroundCube.uniforms),vertexShader:qt.backgroundCube.vertexShader,fragmentShader:qt.backgroundCube.fragmentShader,side:pt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(v.colorSpace)!==Xe,d===v&&u===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=v,u=v.version,p=r.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new N(new Ms(2,2),new ui({name:"BackgroundMaterial",uniforms:An(qt.background.uniforms),vertexShader:qt.background.vertexShader,fragmentShader:qt.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(v.colorSpace)!==Xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),d===v&&u===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=v,u=v.version,p=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}}}function Vh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},c=p(null),l=c,h=!1;function d(R){return i.isWebGL2?r.bindVertexArray(R):s.bindVertexArrayOES(R)}function u(R){return i.isWebGL2?r.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function p(R){let w=[],T=[],O=[];for(let L=0;L<n;L++)w[L]=0,T[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:T,attributeDivisors:O,object:R,attributes:{},index:null}}function f(){let R=l.newAttributes;for(let w=0,T=R.length;w<T;w++)R[w]=0}function g(R){m(R,0)}function m(R,w){let T=l.newAttributes,O=l.enabledAttributes,L=l.attributeDivisors;T[R]=1,O[R]===0&&(r.enableVertexAttribArray(R),O[R]=1),L[R]!==w&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,w),L[R]=w)}function y(){let R=l.newAttributes,w=l.enabledAttributes;for(let T=0,O=w.length;T<O;T++)w[T]!==R[T]&&(r.disableVertexAttribArray(T),w[T]=0)}function v(R,w,T,O,L,B,Z){Z===!0?r.vertexAttribIPointer(R,w,T,L,B):r.vertexAttribPointer(R,w,T,O,L,B)}function _(){S(),h=!0,l!==c&&(l=c,d(l.object))}function S(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(R,w,T,O,L){let B=!1;if(a){let Z=(function(C,W,X){let ae=X.wireframe===!0,pe=o[C.id];pe===void 0&&(pe={},o[C.id]=pe);let ie=pe[W.id];ie===void 0&&(ie={},pe[W.id]=ie);let J=ie[ae];return J===void 0&&(J=p(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ie[ae]=J),J})(O,T,w);l!==Z&&(l=Z,d(l.object)),B=(function(C,W,X,ae){let pe=l.attributes,ie=W.attributes,J=0,te=X.getAttributes();for(let F in te)if(te[F].location>=0){let K=pe[F],he=ie[F];if(he===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),K===void 0||K.attribute!==he||he&&K.data!==he.data)return!0;J++}return l.attributesNum!==J||l.index!==ae})(R,O,T,L),B&&(function(C,W,X,ae){let pe={},ie=W.attributes,J=0,te=X.getAttributes();for(let F in te)if(te[F].location>=0){let K=ie[F];K===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let he={};he.attribute=K,K&&K.data&&(he.data=K.data),pe[F]=he,J++}l.attributes=pe,l.attributesNum=J,l.index=ae})(R,O,T,L)}else{let Z=w.wireframe===!0;l.geometry===O.id&&l.program===T.id&&l.wireframe===Z||(l.geometry=O.id,l.program=T.id,l.wireframe=Z,B=!0)}L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,(function(Z,C,W,X){if(i.isWebGL2===!1&&(Z.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let ae=X.attributes,pe=W.getAttributes(),ie=C.defaultAttributeValues;for(let J in pe){let te=pe[J];if(te.location>=0){let F=ae[J];if(F===void 0&&(J==="instanceMatrix"&&Z.instanceMatrix&&(F=Z.instanceMatrix),J==="instanceColor"&&Z.instanceColor&&(F=Z.instanceColor)),F!==void 0){let K=F.normalized,he=F.itemSize,b=t.get(F);if(b===void 0)continue;let M=b.buffer,U=b.type,Y=b.bytesPerElement,P=i.isWebGL2===!0&&(U===r.INT||U===r.UNSIGNED_INT||F.gpuType===Dc);if(F.isInterleavedBufferAttribute){let G=F.data,I=G.stride,D=F.offset;if(G.isInstancedInterleavedBuffer){for(let H=0;H<te.locationSize;H++)m(te.location+H,G.meshPerAttribute);Z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let H=0;H<te.locationSize;H++)g(te.location+H);r.bindBuffer(r.ARRAY_BUFFER,M);for(let H=0;H<te.locationSize;H++)v(te.location+H,he/te.locationSize,U,K,I*Y,(D+he/te.locationSize*H)*Y,P)}else{if(F.isInstancedBufferAttribute){for(let G=0;G<te.locationSize;G++)m(te.location+G,F.meshPerAttribute);Z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let G=0;G<te.locationSize;G++)g(te.location+G);r.bindBuffer(r.ARRAY_BUFFER,M);for(let G=0;G<te.locationSize;G++)v(te.location+G,he/te.locationSize,U,K,he*Y,he/te.locationSize*G*Y,P)}}else if(ie!==void 0){let K=ie[J];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(te.location,K);break;case 3:r.vertexAttrib3fv(te.location,K);break;case 4:r.vertexAttrib4fv(te.location,K);break;default:r.vertexAttrib1fv(te.location,K)}}}}y()})(R,w,T,O),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:_,resetDefaultState:S,dispose:function(){_();for(let R in o){let w=o[R];for(let T in w){let O=w[T];for(let L in O)u(O[L].object),delete O[L];delete w[T]}delete o[R]}},releaseStatesOfGeometry:function(R){if(o[R.id]===void 0)return;let w=o[R.id];for(let T in w){let O=w[T];for(let L in O)u(O[L].object),delete O[L];delete w[T]}delete o[R.id]},releaseStatesOfProgram:function(R){for(let w in o){let T=o[w];if(T[R.id]===void 0)continue;let O=T[R.id];for(let L in O)u(O[L].object),delete O[L];delete T[R.id]}},initAttributes:f,enableAttribute:g,disableUnusedAttributes:y}}function Wh(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(n)l=r,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(s,a,0,o,0,c);let h=0;for(let d=0;d<c;d++)h+=o[d];t.update(h,s,1)}}}function Xh(r,e,t){let i;function n(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),g=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,_=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:v&&_,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function jh(r){let e=this,t=null,i=0,n=!1,s=!1,a=new oi,o=new Ue,c={value:null,needsUpdate:!1};function l(h,d,u,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=c.value,p!==!0||g===null){let m=u+4*f,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=u;v!==f;++v,_+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,v=4*y,_=m.clippingState||null;c.value=_,_=l(p,d,v,u);for(let S=0;S!==v;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function qh(r){let e=new WeakMap;function t(n,s){return s===Na?n.mapping=En:s===Oa&&(n.mapping=Sn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Na||s===Oa){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Xa(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var bs=class extends nr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kl=[.125,.215,.35,.446,.526,.582],jn=20,Ma=new bs,Ql=new Ee,ba=null,Ea=0,Sa=0,Di=(1+Math.sqrt(5))/2,gn=1/Di,ec=[new E(1,1,1),new E(-1,1,1),new E(1,1,-1),new E(-1,1,-1),new E(0,Di,gn),new E(0,Di,-gn),new E(gn,0,Di),new E(-gn,0,Di),new E(Di,gn,0),new E(-Di,gn,0)],Es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,Ea,Sa),e.scissorTest=!1,Jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===En||e.mapping===Sn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:er,format:Yt,colorSpace:ci,depthBuffer:!1},n=tc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+Kl.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let f=1/p;u>a-4?f=Kl[u-a+4-1]:u===0&&(f=0),l.push(f);let g=1/(p-2),m=-g,y=1+g,v=[m,m,y,m,y,y,m,m,y,y,m,y],_=6,S=6,R=3,w=2,T=1,O=new Float32Array(R*S*_),L=new Float32Array(w*S*_),B=new Float32Array(T*S*_);for(let C=0;C<_;C++){let W=C%3*2/3-1,X=C>2?0:-1,ae=[W,X,0,W+2/3,X,0,W+2/3,X+1,0,W,X,0,W+2/3,X+1,0,W,X+1,0];O.set(ae,R*S*C),L.set(v,w*S*C);let pe=[C,C,C,C,C,C];B.set(pe,T*S*C)}let Z=new Qe;Z.setAttribute("position",new Ut(O,R)),Z.setAttribute("uv",new Ut(L,w)),Z.setAttribute("faceIndex",new Ut(B,T)),o.push(Z),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(jn),h=new E(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:No(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new N(this._lodPlanes[0],e);this._renderer.compile(t,Ma)}_sceneToCubeUV(e,t,i,n){let s=new lt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Ql),c.toneMapping=Mi,c.autoClear=!1;let d=new Et({name:"PMREM.Background",side:pt,depthWrite:!1,depthTest:!1}),u=new N(new me,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Ql),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let y=this._cubeSize;Jr(n,m*y,g>2?y:0,y,y),c.setRenderTarget(n),p&&c.render(u,s),c.render(e,s)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===En||e.mapping===Sn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ic());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new N(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Jr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ma)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=ec[(n-1)%ec.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new N(this._lodPlanes[n],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):jn;g>jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],y=0;for(let S=0;S<jn;++S){let R=S/f,w=Math.exp(-R*R/2);m.push(w),S===0?y+=w:S<g&&(y+=2*w)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let _=this._sizeLods[n];Jr(t,3*_*(n>v-4?n-v+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Ma)}};function tc(r,e,t){let i=new hi(r,e,t);return i.texture.mapping=Bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function ic(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nc(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function No(){return`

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
	`}function Yh(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Na||s===Oa,o=s===En||s===Sn;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let c=e.get(n);return t===null&&(t=new Es(r)),c=a?t.fromEquirectangular(n,c):t.fromCubemap(n,c),e.set(n,c),c.texture}if(e.has(n))return e.get(n).texture;{let c=n.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,d=6;for(let u=0;u<d;u++)l[u]!==void 0&&h++;return h===d})(c)){t===null&&(t=new Es(r));let l=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,l),n.addEventListener("dispose",i),l.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function $h(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Zh(r,e,t,i){let n={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let u=l.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}l.removeEventListener("dispose",a),delete n[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let m=0,y=g.length;m<y;m+=3){let v=g[m+0],_=g[m+1],S=g[m+2];l.push(v,_,_,S,S,v)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let m=0,y=g.length/3-1;m<y;m+=3){let v=m+0,_=m+1,S=m+2;l.push(v,_,_,S,S,v)}}}let p=new(Vc(l)?ys:_s)(l,1);p.version=u;let f=s.get(c);f&&e.remove(f),s.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Jh(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){r.drawElements(s,l,a,c*o),t.update(l,s,1)},this.renderInstances=function(c,l,h){if(h===0)return;let d,u;if(n)d=r,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,l,a,c*o,h),t.update(l,s,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(c[u]/o,l[u]);else{d.multiDrawElementsWEBGL(s,l,0,a,c,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,s,1)}}}function Kh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Qh(r,e){return r[0]-e[0]}function eu(r,e){return Math.abs(e[1])-Math.abs(r[1])}function tu(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new We,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=u!==void 0?u.length:0,f=s.get(l);if(f===void 0||f.count!==p){let W=function(){Z.dispose(),s.delete(l),l.removeEventListener("dispose",W)};f!==void 0&&f.texture.dispose();let y=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,S=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],T=0;y===!0&&(T=1),v===!0&&(T=2),_===!0&&(T=3);let O=l.attributes.position.count*T,L=1;O>e.maxTextureSize&&(L=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);let B=new Float32Array(O*L*4*p),Z=new gs(B,O,L,p);Z.type=xi,Z.needsUpdate=!0;let C=4*T;for(let X=0;X<p;X++){let ae=S[X],pe=R[X],ie=w[X],J=O*L*4*X;for(let te=0;te<ae.count;te++){let F=te*C;y===!0&&(a.fromBufferAttribute(ae,te),B[J+F+0]=a.x,B[J+F+1]=a.y,B[J+F+2]=a.z,B[J+F+3]=0),v===!0&&(a.fromBufferAttribute(pe,te),B[J+F+4]=a.x,B[J+F+5]=a.y,B[J+F+6]=a.z,B[J+F+7]=0),_===!0&&(a.fromBufferAttribute(ie,te),B[J+F+8]=a.x,B[J+F+9]=a.y,B[J+F+10]=a.z,B[J+F+11]=ie.itemSize===4?a.w:1)}}f={count:p,texture:Z,size:new oe(O,L)},s.set(l,f),l.addEventListener("dispose",W)}let g=0;for(let y=0;y<d.length;y++)g+=d[y];let m=l.morphTargetsRelative?1:1-g;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let u=d===void 0?0:d.length,p=i[l.id];if(p===void 0||p.length!==u){p=[];for(let v=0;v<u;v++)p[v]=[v,0];i[l.id]=p}for(let v=0;v<u;v++){let _=p[v];_[0]=v,_[1]=d[v]}p.sort(eu);for(let v=0;v<8;v++)v<u&&p[v][1]?(o[v][0]=p[v][0],o[v][1]=p[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Qh);let f=l.morphAttributes.position,g=l.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let _=o[v],S=_[0],R=_[1];S!==Number.MAX_SAFE_INTEGER&&R?(f&&l.getAttribute("morphTarget"+v)!==f[S]&&l.setAttribute("morphTarget"+v,f[S]),g&&l.getAttribute("morphNormal"+v)!==g[S]&&l.setAttribute("morphNormal"+v,g[S]),n[v]=R,m+=R):(f&&l.hasAttribute("morphTarget"+v)===!0&&l.deleteAttribute("morphTarget"+v),g&&l.hasAttribute("morphNormal"+v)===!0&&l.deleteAttribute("morphNormal"+v),n[v]=0)}let y=l.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function iu(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=e.get(a,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var Ss=class extends Wt{constructor(e,t,i,n,s,a,o,c,l,h){if((h=h!==void 0?h:ki)!==ki&&h!==wn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ki&&(i=yi),i===void 0&&h===wn&&(i=zi),super(null,n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:gt,this.minFilter=c!==void 0?c:gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qc=new Wt,Yc=new Ss(1,1);Yc.compareFunction=515;var $c=new gs,Zc=new Va,Jc=new xs,rc=[],sc=[],ac=new Float32Array(16),oc=new Float32Array(9),lc=new Float32Array(4);function Un(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=rc[n];if(s===void 0&&(s=new Float32Array(n),rc[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function tt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function it(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Fs(r,e){let t=sc[e];t===void 0&&(t=new Int32Array(e),sc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function nu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2fv(this.addr,e),it(t,e)}}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tt(t,e))return;r.uniform3fv(this.addr,e),it(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4fv(this.addr,e),it(t,e)}}function ou(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),it(t,e)}else{if(tt(t,i))return;lc.set(i),r.uniformMatrix2fv(this.addr,!1,lc),it(t,i)}}function lu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),it(t,e)}else{if(tt(t,i))return;oc.set(i),r.uniformMatrix3fv(this.addr,!1,oc),it(t,i)}}function cu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),it(t,e)}else{if(tt(t,i))return;ac.set(i),r.uniformMatrix4fv(this.addr,!1,ac),it(t,i)}}function hu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function uu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2iv(this.addr,e),it(t,e)}}function du(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tt(t,e))return;r.uniform3iv(this.addr,e),it(t,e)}}function pu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4iv(this.addr,e),it(t,e)}}function mu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function fu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tt(t,e))return;r.uniform2uiv(this.addr,e),it(t,e)}}function gu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tt(t,e))return;r.uniform3uiv(this.addr,e),it(t,e)}}function vu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tt(t,e))return;r.uniform4uiv(this.addr,e),it(t,e)}}function _u(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?Yc:qc;t.setTexture2D(e||s,n)}function yu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Zc,n)}function xu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Jc,n)}function Mu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||$c,n)}function bu(r,e){r.uniform1fv(this.addr,e)}function Eu(r,e){let t=Un(e,this.size,2);r.uniform2fv(this.addr,t)}function Su(r,e){let t=Un(e,this.size,3);r.uniform3fv(this.addr,t)}function wu(r,e){let t=Un(e,this.size,4);r.uniform4fv(this.addr,t)}function Tu(r,e){let t=Un(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Au(r,e){let t=Un(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ru(r,e){let t=Un(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Cu(r,e){r.uniform1iv(this.addr,e)}function Pu(r,e){r.uniform2iv(this.addr,e)}function Lu(r,e){r.uniform3iv(this.addr,e)}function Iu(r,e){r.uniform4iv(this.addr,e)}function Uu(r,e){r.uniform1uiv(this.addr,e)}function Du(r,e){r.uniform2uiv(this.addr,e)}function Nu(r,e){r.uniform3uiv(this.addr,e)}function Ou(r,e){r.uniform4uiv(this.addr,e)}function Bu(r,e,t){let i=this.cache,n=e.length,s=Fs(t,n);tt(i,s)||(r.uniform1iv(this.addr,s),it(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||qc,s[a])}function Hu(r,e,t){let i=this.cache,n=e.length,s=Fs(t,n);tt(i,s)||(r.uniform1iv(this.addr,s),it(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Zc,s[a])}function Fu(r,e,t){let i=this.cache,n=e.length,s=Fs(t,n);tt(i,s)||(r.uniform1iv(this.addr,s),it(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Jc,s[a])}function zu(r,e,t){let i=this.cache,n=e.length,s=Fs(t,n);tt(i,s)||(r.uniform1iv(this.addr,s),it(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||$c,s[a])}var ja=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return nu;case 35664:return ru;case 35665:return su;case 35666:return au;case 35674:return ou;case 35675:return lu;case 35676:return cu;case 5124:case 35670:return hu;case 35667:case 35671:return uu;case 35668:case 35672:return du;case 35669:case 35673:return pu;case 5125:return mu;case 36294:return fu;case 36295:return gu;case 36296:return vu;case 35678:case 36198:case 36298:case 36306:case 35682:return _u;case 35679:case 36299:case 36307:return yu;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return Mu}})(t.type)}},qa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return bu;case 35664:return Eu;case 35665:return Su;case 35666:return wu;case 35674:return Tu;case 35675:return Au;case 35676:return Ru;case 5124:case 35670:return Cu;case 35667:case 35671:return Pu;case 35668:case 35672:return Lu;case 35669:case 35673:return Iu;case 5125:return Uu;case 36294:return Du;case 36295:return Nu;case 36296:return Ou;case 35678:case 36198:case 36298:case 36306:case 35682:return Bu;case 35679:case 36299:case 36307:return Hu;case 35680:case 36300:case 36308:case 36293:return Fu;case 36289:case 36303:case 36311:case 36292:return zu}})(t.type)}},Ya=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},wa=/(\w+)(\])?(\[|\.)?/g;function cc(r,e){r.seq.push(e),r.map[e.id]=e}function ku(r,e,t){let i=r.name,n=i.length;for(wa.lastIndex=0;;){let s=wa.exec(i),a=wa.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){cc(t,l===void 0?new ja(o,r,e):new qa(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Ya(o),cc(t,h)),t=h}}}var bn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);ku(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function hc(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Gu=37297,Vu=0;function uc(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Wu(r,e){let t=(function(i){let n=Ve.getPrimaries(Ve.workingColorSpace),s=Ve.getPrimaries(i),a;switch(n===s?a="":n===hs&&s===cs?a="LinearDisplayP3ToLinearSRGB":n===cs&&s===hs&&(a="LinearSRGBToLinearDisplayP3"),i){case ci:case Hs:return[a,"LinearTransferOETF"];case at:case Do:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Xu(r,e){let t;switch(e){case vh:t="Linear";break;case _h:t="Reinhard";break;case yh:t="OptimizedCineon";break;case dr:t="ACESFilmic";break;case Mh:t="AgX";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vn(r){return r!==""}function dc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ju=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(r){return r.replace(ju,Yu)}var qu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Yu(r,e){let t=Re[e];if(t===void 0){let i=qu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return $a(t)}var $u=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(r){return r.replace($u,Zu)}function Zu(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function fc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ju(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(C){let W="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===Pc?W="SHADOWMAP_TYPE_PCF":C.shadowMapType===Io?W="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===ai&&(W="SHADOWMAP_TYPE_VSM"),W})(t),l=(function(C){let W="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case En:case Sn:W="ENVMAP_TYPE_CUBE";break;case Bs:W="ENVMAP_TYPE_CUBE_UV"}return W})(t),h=(function(C){let W="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===Sn&&(W="ENVMAP_MODE_REFRACTION"),W})(t),d=(function(C){let W="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Ic:W="ENVMAP_BLENDING_MULTIPLY";break;case fh:W="ENVMAP_BLENDING_MIX";break;case gh:W="ENVMAP_BLENDING_ADD"}return W})(t),u=(function(C){let W=C.envMapCubeUVHeight;if(W===null)return null;let X=Math.log2(W)-2,ae=1/W;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:ae,maxMip:X}})(t),p=t.isWebGL2?"":(function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vn).join(`
`)})(t),f=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vn).join(`
`)})(t),g=(function(C){let W=[];for(let X in C){let ae=C[X];ae!==!1&&W.push("#define "+X+" "+ae)}return W.join(`
`)})(s),m=n.createProgram(),y,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vn).join(`
`),y.length>0&&(y+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vn).join(`
`),v.length>0&&(v+=`
`)):(y=[fc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vn).join(`
`),v=[p,fc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Re.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Xu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Wu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vn).join(`
`)),a=$a(a),a=dc(a,t),a=pc(a,t),o=$a(o),o=dc(o,t),o=pc(o,t),a=mc(a),o=mc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=_+y+a,R=_+v+o,w=hc(n,n.VERTEX_SHADER,S),T=hc(n,n.FRAGMENT_SHADER,R);function O(C){if(r.debug.checkShaderErrors){let W=n.getProgramInfoLog(m).trim(),X=n.getShaderInfoLog(w).trim(),ae=n.getShaderInfoLog(T).trim(),pe=!0,ie=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(pe=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,w,T);else{let J=uc(n,w,"vertex"),te=uc(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+W+`
`+J+`
`+te)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):X!==""&&ae!==""||(ie=!1);ie&&(C.diagnostics={runnable:pe,programLog:W,vertexShader:{log:X,prefix:y},fragmentShader:{log:ae,prefix:v}})}n.deleteShader(w),n.deleteShader(T),L=new bn(n,m),B=(function(W,X){let ae={},pe=W.getProgramParameter(X,W.ACTIVE_ATTRIBUTES);for(let ie=0;ie<pe;ie++){let J=W.getActiveAttrib(X,ie),te=J.name,F=1;J.type===W.FLOAT_MAT2&&(F=2),J.type===W.FLOAT_MAT3&&(F=3),J.type===W.FLOAT_MAT4&&(F=4),ae[te]={type:J.type,location:W.getAttribLocation(X,te),locationSize:F}}return ae})(n,m)}let L,B;n.attachShader(m,w),n.attachShader(m,T),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return L===void 0&&O(this),L},this.getAttributes=function(){return B===void 0&&O(this),B};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=n.getProgramParameter(m,Gu)),Z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vu++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var Ku=0,Za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ja(e),t.set(e,i)),i}},Ja=class{constructor(e){this.id=Ku++,this.code=e,this.usedTimes=0}};function Qu(r,e,t,i,n,s,a){let o=new ir,c=new Za,l=[],h=n.isWebGL2,d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,y,v,_,S){let R=_.fog,w=S.geometry,T=m.isMeshStandardMaterial?_.environment:null,O=(m.isMeshStandardMaterial?t:e).get(m.envMap||T),L=O&&O.mapping===Bs?O.image.height:null,B=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let Z=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,C=Z!==void 0?Z.length:0,W,X,ae,pe,ie=0;if(w.morphAttributes.position!==void 0&&(ie=1),w.morphAttributes.normal!==void 0&&(ie=2),w.morphAttributes.color!==void 0&&(ie=3),B){let ct=qt[B];W=ct.vertexShader,X=ct.fragmentShader}else W=m.vertexShader,X=m.fragmentShader,c.update(m),ae=c.getVertexShaderID(m),pe=c.getFragmentShaderID(m);let J=r.getRenderTarget(),te=S.isInstancedMesh===!0,F=S.isBatchedMesh===!0,K=!!m.map,he=!!m.matcap,b=!!O,M=!!m.aoMap,U=!!m.lightMap,Y=!!m.bumpMap,P=!!m.normalMap,G=!!m.displacementMap,I=!!m.emissiveMap,D=!!m.metalnessMap,H=!!m.roughnessMap,$=m.anisotropy>0,j=m.clearcoat>0,x=m.iridescence>0,ne=m.sheen>0,z=m.transmission>0,k=$&&!!m.anisotropyMap,re=j&&!!m.clearcoatMap,ue=j&&!!m.clearcoatNormalMap,fe=j&&!!m.clearcoatRoughnessMap,ge=x&&!!m.iridescenceMap,we=x&&!!m.iridescenceThicknessMap,ve=ne&&!!m.sheenColorMap,_e=ne&&!!m.sheenRoughnessMap,Pe=!!m.specularMap,nt=!!m.specularColorMap,Me=!!m.specularIntensityMap,Fe=z&&!!m.transmissionMap,Ne=z&&!!m.thicknessMap,xr=!!m.gradientMap,Ki=!!m.alphaMap,Mr=m.alphaTest>0,Ct=!!m.alphaHash,Tt=!!m.extensions,Qi=!!w.attributes.uv1,q=!!w.attributes.uv2,br=!!w.attributes.uv3,Hn=Mi;return m.toneMapped&&(J!==null&&J.isXRRenderTarget!==!0||(Hn=r.toneMapping)),{isWebGL2:h,shaderID:B,shaderType:m.type,shaderName:m.name,vertexShader:W,fragmentShader:X,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:F,instancing:te,instancingColor:te&&S.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ci,map:K,matcap:he,envMap:b,envMapMode:b&&O.mapping,envMapCubeUVHeight:L,aoMap:M,lightMap:U,bumpMap:Y,normalMap:P,displacementMap:u&&G,emissiveMap:I,normalMapObjectSpace:P&&m.normalMapType===1,normalMapTangentSpace:P&&m.normalMapType===0,metalnessMap:D,roughnessMap:H,anisotropy:$,anisotropyMap:k,clearcoat:j,clearcoatMap:re,clearcoatNormalMap:ue,clearcoatRoughnessMap:fe,iridescence:x,iridescenceMap:ge,iridescenceThicknessMap:we,sheen:ne,sheenColorMap:ve,sheenRoughnessMap:_e,specularMap:Pe,specularColorMap:nt,specularIntensityMap:Me,transmission:z,transmissionMap:Fe,thicknessMap:Ne,gradientMap:xr,opaque:m.transparent===!1&&m.blending===1,alphaMap:Ki,alphaTest:Mr,alphaHash:Ct,combine:m.combine,mapUv:K&&g(m.map.channel),aoMapUv:M&&g(m.aoMap.channel),lightMapUv:U&&g(m.lightMap.channel),bumpMapUv:Y&&g(m.bumpMap.channel),normalMapUv:P&&g(m.normalMap.channel),displacementMapUv:G&&g(m.displacementMap.channel),emissiveMapUv:I&&g(m.emissiveMap.channel),metalnessMapUv:D&&g(m.metalnessMap.channel),roughnessMapUv:H&&g(m.roughnessMap.channel),anisotropyMapUv:k&&g(m.anisotropyMap.channel),clearcoatMapUv:re&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:we&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(m.sheenRoughnessMap.channel),specularMapUv:Pe&&g(m.specularMap.channel),specularColorMapUv:nt&&g(m.specularColorMap.channel),specularIntensityMapUv:Me&&g(m.specularIntensityMap.channel),transmissionMapUv:Fe&&g(m.transmissionMap.channel),thicknessMapUv:Ne&&g(m.thicknessMap.channel),alphaMapUv:Ki&&g(m.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(P||$),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,vertexUv1s:Qi,vertexUv2s:q,vertexUv3s:br,pointsUvs:S.isPoints===!0&&!!w.attributes.uv&&(K||Ki),fog:!!R,useFog:m.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:S.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:Hn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&Ve.getTransfer(m.map.colorSpace)===Xe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===pt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Tt&&m.extensions.derivatives===!0,extensionFragDepth:Tt&&m.extensions.fragDepth===!0,extensionDrawBuffers:Tt&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Tt&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Tt&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)y.push(v),y.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(y,m),(function(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(y,m),y.push(r.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=f[m.type],v;if(y){let _=qt[y];v=Hh.clone(_.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,y){let v;for(let _=0,S=l.length;_<S;_++){let R=l[_];if(R.cacheKey===y){v=R,++v.usedTimes;break}}return v===void 0&&(v=new Ju(r,y,m,s),l.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let y=l.indexOf(m);l[y]=l[l.length-1],l.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:l,dispose:function(){c.dispose()}}}function ed(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function td(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function gc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function vc(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,c,l,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?i.push(u):c.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?i.unshift(u):c.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||td),i.length>1&&i.sort(o||gc),n.length>1&&n.sort(o||gc)}}}function id(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new vc,r.set(e,[n])):t>=i.length?(n=new vc,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function nd(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Ee};break;case"SpotLight":t={position:new E,direction:new E,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new E,halfWidth:new E,halfHeight:new E}}return r[e.id]=t,t}}}var rd=0;function sd(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ad(r,e){let t=new nd,i=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);let s=new E,a=new Le,o=new Le;return{setup:function(c,l){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,f=0,g=0,m=0,y=0,v=0,_=0,S=0,R=0,w=0,T=0;c.sort(sd);let O=l===!0?Math.PI:1;for(let B=0,Z=c.length;B<Z;B++){let C=c[B],W=C.color,X=C.intensity,ae=C.distance,pe=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=W.r*X*O,d+=W.g*X*O,u+=W.b*X*O;else if(C.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(C.sh.coefficients[ie],X);T++}else if(C.isDirectionalLight){let ie=t.get(C);if(ie.color.copy(C.color).multiplyScalar(C.intensity*O),C.castShadow){let J=C.shadow,te=i.get(C);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=pe,n.directionalShadowMatrix[p]=C.shadow.matrix,v++}n.directional[p]=ie,p++}else if(C.isSpotLight){let ie=t.get(C);ie.position.setFromMatrixPosition(C.matrixWorld),ie.color.copy(W).multiplyScalar(X*O),ie.distance=ae,ie.coneCos=Math.cos(C.angle),ie.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),ie.decay=C.decay,n.spot[g]=ie;let J=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,J.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[g]=J.matrix,C.castShadow){let te=i.get(C);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.spotShadow[g]=te,n.spotShadowMap[g]=pe,S++}g++}else if(C.isRectAreaLight){let ie=t.get(C);ie.color.copy(W).multiplyScalar(X),ie.halfWidth.set(.5*C.width,0,0),ie.halfHeight.set(0,.5*C.height,0),n.rectArea[m]=ie,m++}else if(C.isPointLight){let ie=t.get(C);if(ie.color.copy(C.color).multiplyScalar(C.intensity*O),ie.distance=C.distance,ie.decay=C.decay,C.castShadow){let J=C.shadow,te=i.get(C);te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,n.pointShadow[f]=te,n.pointShadowMap[f]=pe,n.pointShadowMatrix[f]=C.shadow.matrix,_++}n.point[f]=ie,f++}else if(C.isHemisphereLight){let ie=t.get(C);ie.skyColor.copy(C.color).multiplyScalar(X*O),ie.groundColor.copy(C.groundColor).multiplyScalar(X*O),n.hemi[y]=ie,y++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;L.directionalLength===p&&L.pointLength===f&&L.spotLength===g&&L.rectAreaLength===m&&L.hemiLength===y&&L.numDirectionalShadows===v&&L.numPointShadows===_&&L.numSpotShadows===S&&L.numSpotMaps===R&&L.numLightProbes===T||(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=f,n.hemi.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,L.directionalLength=p,L.pointLength=f,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=y,L.numDirectionalShadows=v,L.numPointShadows=_,L.numSpotShadows=S,L.numSpotMaps=R,L.numLightProbes=T,n.version=rd++)},setupView:function(c,l){let h=0,d=0,u=0,p=0,f=0,g=l.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let v=c[m];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(v.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),a.copy(v.matrixWorld),a.premultiply(g),o.extractRotation(a),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let _=n.hemi[f];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),f++}}},state:n}}function _c(r,e){let t=new ad(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function od(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new _c(r,e),t.set(i,[a])):n>=s.length?(a=new _c(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var Ka=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ld(r,e,t){let i=new Rn,n=new oe,s=new oe,a=new We,o=new Ka({depthPacking:3201}),c=new Qa,l={},h=t.maxTextureSize,d={[Ei]:pt,[pt]:Ei,2:2},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Qe;f.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new N(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let y=this.type;function v(w,T){let O=e.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hi(n.x,n.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(T,null,O,u,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(T,null,O,p,g,null)}function _(w,T,O,L){let B=null,Z=O.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(Z!==void 0)B=Z;else if(B=O.isPointLight===!0?c:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let C=B.uuid,W=T.uuid,X=l[C];X===void 0&&(X={},l[C]=X);let ae=X[W];ae===void 0&&(ae=B.clone(),X[W]=ae,T.addEventListener("dispose",R)),B=ae}return B.visible=T.visible,B.wireframe=T.wireframe,B.side=L===ai?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:d[T.side],B.alphaMap=T.alphaMap,B.alphaTest=T.alphaTest,B.map=T.map,B.clipShadows=T.clipShadows,B.clippingPlanes=T.clippingPlanes,B.clipIntersection=T.clipIntersection,B.displacementMap=T.displacementMap,B.displacementScale=T.displacementScale,B.displacementBias=T.displacementBias,B.wireframeLinewidth=T.wireframeLinewidth,B.linewidth=T.linewidth,O.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(r.properties.get(B).light=O),B}function S(w,T,O,L,B){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===ai)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld);let C=e.update(w),W=w.material;if(Array.isArray(W)){let X=C.groups;for(let ae=0,pe=X.length;ae<pe;ae++){let ie=X[ae],J=W[ie.materialIndex];if(J&&J.visible){let te=_(w,J,L,B);w.onBeforeShadow(r,w,T,O,C,te,ie),r.renderBufferDirect(O,null,C,te,w,ie),w.onAfterShadow(r,w,T,O,C,te,ie)}}}else if(W.visible){let X=_(w,W,L,B);w.onBeforeShadow(r,w,T,O,C,X,null),r.renderBufferDirect(O,null,C,X,w,null),w.onAfterShadow(r,w,T,O,C,X,null)}}let Z=w.children;for(let C=0,W=Z.length;C<W;C++)S(Z[C],T,O,L,B)}function R(w){w.target.removeEventListener("dispose",R);for(let T in l){let O=l[T],L=w.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}this.render=function(w,T,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let L=r.getRenderTarget(),B=r.getActiveCubeFace(),Z=r.getActiveMipmapLevel(),C=r.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let W=y!==ai&&this.type===ai,X=y===ai&&this.type!==ai;for(let ae=0,pe=w.length;ae<pe;ae++){let ie=w[ae],J=ie.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;n.copy(J.mapSize);let te=J.getFrameExtents();if(n.multiply(te),s.copy(J.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/te.x),n.x=s.x*te.x,J.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/te.y),n.y=s.y*te.y,J.mapSize.y=s.y)),J.map===null||W===!0||X===!0){let K=this.type!==ai?{minFilter:gt,magFilter:gt}:{};J.map!==null&&J.map.dispose(),J.map=new hi(n.x,n.y,K),J.map.texture.name=ie.name+".shadowMap",J.camera.updateProjectionMatrix()}r.setRenderTarget(J.map),r.clear();let F=J.getViewportCount();for(let K=0;K<F;K++){let he=J.getViewport(K);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),C.viewport(a),J.updateMatrices(ie,K),i=J.getFrustum(),S(T,O,J.camera,ie,this.type)}J.isPointLightShadow!==!0&&this.type===ai&&v(J,O),J.needsUpdate=!1}y=this.type,m.needsUpdate=!1,r.setRenderTarget(L,B,Z)}}function cd(r,e,t){let i=t.isWebGL2,n=new function(){let x=!1,ne=new We,z=null,k=new We(0,0,0,0);return{setMask:function(re){z===re||x||(r.colorMask(re,re,re,re),z=re)},setLocked:function(re){x=re},setClear:function(re,ue,fe,ge,we){we===!0&&(re*=ge,ue*=ge,fe*=ge),ne.set(re,ue,fe,ge),k.equals(ne)===!1&&(r.clearColor(re,ue,fe,ge),k.copy(ne))},reset:function(){x=!1,z=null,k.set(-1,0,0,0)}}},s=new function(){let x=!1,ne=null,z=null,k=null;return{setTest:function(re){re?Y(r.DEPTH_TEST):P(r.DEPTH_TEST)},setMask:function(re){ne===re||x||(r.depthMask(re),ne=re)},setFunc:function(re){if(z!==re){switch(re){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}z=re}},setLocked:function(re){x=re},setClear:function(re){k!==re&&(r.clearDepth(re),k=re)},reset:function(){x=!1,ne=null,z=null,k=null}}},a=new function(){let x=!1,ne=null,z=null,k=null,re=null,ue=null,fe=null,ge=null,we=null;return{setTest:function(ve){x||(ve?Y(r.STENCIL_TEST):P(r.STENCIL_TEST))},setMask:function(ve){ne===ve||x||(r.stencilMask(ve),ne=ve)},setFunc:function(ve,_e,Pe){z===ve&&k===_e&&re===Pe||(r.stencilFunc(ve,_e,Pe),z=ve,k=_e,re=Pe)},setOp:function(ve,_e,Pe){ue===ve&&fe===_e&&ge===Pe||(r.stencilOp(ve,_e,Pe),ue=ve,fe=_e,ge=Pe)},setLocked:function(ve){x=ve},setClear:function(ve){we!==ve&&(r.clearStencil(ve),we=ve)},reset:function(){x=!1,ne=null,z=null,k=null,re=null,ue=null,fe=null,ge=null,we=null}}},o=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,u=[],p=null,f=!1,g=null,m=null,y=null,v=null,_=null,S=null,R=null,w=new Ee(0,0,0),T=0,O=!1,L=null,B=null,Z=null,C=null,W=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,pe=0,ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ae=pe>=1):ie.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ae=pe>=2);let J=null,te={},F=r.getParameter(r.SCISSOR_BOX),K=r.getParameter(r.VIEWPORT),he=new We().fromArray(F),b=new We().fromArray(K);function M(x,ne,z,k){let re=new Uint8Array(4),ue=r.createTexture();r.bindTexture(x,ue),r.texParameteri(x,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(x,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let fe=0;fe<z;fe++)!i||x!==r.TEXTURE_3D&&x!==r.TEXTURE_2D_ARRAY?r.texImage2D(ne+fe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,re):r.texImage3D(ne,0,r.RGBA,1,1,k,0,r.RGBA,r.UNSIGNED_BYTE,re);return ue}let U={};function Y(x){l[x]!==!0&&(r.enable(x),l[x]=!0)}function P(x){l[x]!==!1&&(r.disable(x),l[x]=!1)}U[r.TEXTURE_2D]=M(r.TEXTURE_2D,r.TEXTURE_2D,1),U[r.TEXTURE_CUBE_MAP]=M(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(U[r.TEXTURE_2D_ARRAY]=M(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),U[r.TEXTURE_3D]=M(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Y(r.DEPTH_TEST),s.setFunc(3),H(!1),$(1),Y(r.CULL_FACE),D(0);let G={[Ni]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)G[103]=r.MIN,G[104]=r.MAX;else{let x=e.get("EXT_blend_minmax");x!==null&&(G[103]=x.MIN_EXT,G[104]=x.MAX_EXT)}let I={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ua]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Da]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function D(x,ne,z,k,re,ue,fe,ge,we,ve){if(x!==0){if(f===!1&&(Y(r.BLEND),f=!0),x===5)re=re||ne,ue=ue||z,fe=fe||k,ne===m&&re===_||(r.blendEquationSeparate(G[ne],G[re]),m=ne,_=re),z===y&&k===v&&ue===S&&fe===R||(r.blendFuncSeparate(I[z],I[k],I[ue],I[fe]),y=z,v=k,S=ue,R=fe),ge.equals(w)!==!1&&we===T||(r.blendColor(ge.r,ge.g,ge.b,we),w.copy(ge),T=we),g=x,O=!1;else if(x!==g||ve!==O){if(m===Ni&&_===Ni||(r.blendEquation(r.FUNC_ADD),m=Ni,_=Ni),ve)switch(x){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}else switch(x){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",x)}y=null,v=null,S=null,R=null,w.set(0,0,0),T=0,g=x,O=ve}}else f===!0&&(P(r.BLEND),f=!1)}function H(x){L!==x&&(x?r.frontFace(r.CW):r.frontFace(r.CCW),L=x)}function $(x){x!==0?(Y(r.CULL_FACE),x!==B&&(x===1?r.cullFace(r.BACK):x===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):P(r.CULL_FACE),B=x}function j(x,ne,z){x?(Y(r.POLYGON_OFFSET_FILL),C===ne&&W===z||(r.polygonOffset(ne,z),C=ne,W=z)):P(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:Y,disable:P,bindFramebuffer:function(x,ne){return h[x]!==ne&&(r.bindFramebuffer(x,ne),h[x]=ne,i&&(x===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ne),x===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ne)),!0)},drawBuffers:function(x,ne){let z=u,k=!1;if(x)if(z=d.get(ne),z===void 0&&(z=[],d.set(ne,z)),x.isWebGLMultipleRenderTargets){let re=x.texture;if(z.length!==re.length||z[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,fe=re.length;ue<fe;ue++)z[ue]=r.COLOR_ATTACHMENT0+ue;z.length=re.length,k=!0}}else z[0]!==r.COLOR_ATTACHMENT0&&(z[0]=r.COLOR_ATTACHMENT0,k=!0);else z[0]!==r.BACK&&(z[0]=r.BACK,k=!0);k&&(t.isWebGL2?r.drawBuffers(z):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(z))},useProgram:function(x){return p!==x&&(r.useProgram(x),p=x,!0)},setBlending:D,setMaterial:function(x,ne){x.side===2?P(r.CULL_FACE):Y(r.CULL_FACE);let z=x.side===pt;ne&&(z=!z),H(z),x.blending===1&&x.transparent===!1?D(0):D(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),s.setFunc(x.depthFunc),s.setTest(x.depthTest),s.setMask(x.depthWrite),n.setMask(x.colorWrite);let k=x.stencilWrite;a.setTest(k),k&&(a.setMask(x.stencilWriteMask),a.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),a.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),j(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?Y(r.SAMPLE_ALPHA_TO_COVERAGE):P(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:$,setLineWidth:function(x){x!==Z&&(ae&&r.lineWidth(x),Z=x)},setPolygonOffset:j,setScissorTest:function(x){x?Y(r.SCISSOR_TEST):P(r.SCISSOR_TEST)},activeTexture:function(x){x===void 0&&(x=r.TEXTURE0+X-1),J!==x&&(r.activeTexture(x),J=x)},bindTexture:function(x,ne,z){z===void 0&&(z=J===null?r.TEXTURE0+X-1:J);let k=te[z];k===void 0&&(k={type:void 0,texture:void 0},te[z]=k),k.type===x&&k.texture===ne||(J!==z&&(r.activeTexture(z),J=z),r.bindTexture(x,ne||U[x]),k.type=x,k.texture=ne)},unbindTexture:function(){let x=te[J];x!==void 0&&x.type!==void 0&&(r.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},updateUBOMapping:function(x,ne){let z=c.get(ne);z===void 0&&(z=new WeakMap,c.set(ne,z));let k=z.get(x);k===void 0&&(k=r.getUniformBlockIndex(ne,x.name),z.set(x,k))},uniformBlockBinding:function(x,ne){let z=c.get(ne).get(x);o.get(ne)!==z&&(r.uniformBlockBinding(ne,z,x.__bindingPointIndex),o.set(ne,z))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(x){console.error("THREE.WebGLState:",x)}},scissor:function(x){he.equals(x)===!1&&(r.scissor(x.x,x.y,x.z,x.w),he.copy(x))},viewport:function(x){b.equals(x)===!1&&(r.viewport(x.x,x.y,x.z,x.w),b.copy(x))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),l={},J=null,te={},h={},d=new WeakMap,u=[],p=null,f=!1,g=null,m=null,y=null,v=null,_=null,S=null,R=null,w=new Ee(0,0,0),T=0,O=!1,L=null,B=null,Z=null,C=null,W=null,he.set(0,0,r.canvas.width,r.canvas.height),b.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function hd(r,e,t,i,n,s,a){let o=n.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,M){return p?new OffscreenCanvas(b,M):ps("canvas")}function g(b,M,U,Y){let P=1;if((b.width>Y||b.height>Y)&&(P=Y/Math.max(b.width,b.height)),P<1||M===!0){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let G=M?ds:Math.floor,I=G(P*b.width),D=G(P*b.height);d===void 0&&(d=f(I,D));let H=U?f(I,D):d;return H.width=I,H.height=D,H.getContext("2d").drawImage(b,0,0,I,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+I+"x"+D+")."),H}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b}return b}function m(b){return ka(b.width)&&ka(b.height)}function y(b,M){return b.generateMipmaps&&M&&b.minFilter!==gt&&b.minFilter!==Vt}function v(b){r.generateMipmap(b)}function _(b,M,U,Y,P=!1){if(o===!1)return M;if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=M;if(M===r.RED&&(U===r.FLOAT&&(G=r.R32F),U===r.HALF_FLOAT&&(G=r.R16F),U===r.UNSIGNED_BYTE&&(G=r.R8)),M===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(G=r.R8UI),U===r.UNSIGNED_SHORT&&(G=r.R16UI),U===r.UNSIGNED_INT&&(G=r.R32UI),U===r.BYTE&&(G=r.R8I),U===r.SHORT&&(G=r.R16I),U===r.INT&&(G=r.R32I)),M===r.RG&&(U===r.FLOAT&&(G=r.RG32F),U===r.HALF_FLOAT&&(G=r.RG16F),U===r.UNSIGNED_BYTE&&(G=r.RG8)),M===r.RGBA){let I=P?ls:Ve.getTransfer(Y);U===r.FLOAT&&(G=r.RGBA32F),U===r.HALF_FLOAT&&(G=r.RGBA16F),U===r.UNSIGNED_BYTE&&(G=I===Xe?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT_4_4_4_4&&(G=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(G=r.RGB5_A1)}return G!==r.R16F&&G!==r.R32F&&G!==r.RG16F&&G!==r.RG32F&&G!==r.RGBA16F&&G!==r.RGBA32F||e.get("EXT_color_buffer_float"),G}function S(b,M,U){return y(b,U)===!0||b.isFramebufferTexture&&b.minFilter!==gt&&b.minFilter!==Vt?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function R(b){return b===gt||b===rl||b===Js?r.NEAREST:r.LINEAR}function w(b){let M=b.target;M.removeEventListener("dispose",w),(function(U){let Y=i.get(U);if(Y.__webglInit===void 0)return;let P=U.source,G=u.get(P);if(G){let I=G[Y.__cacheKey];I.usedTimes--,I.usedTimes===0&&O(U),Object.keys(G).length===0&&u.delete(P)}i.remove(U)})(M),M.isVideoTexture&&h.delete(M)}function T(b){let M=b.target;M.removeEventListener("dispose",T),(function(U){let Y=U.texture,P=i.get(U),G=i.get(Y);if(G.__webglTexture!==void 0&&(r.deleteTexture(G.__webglTexture),a.memory.textures--),U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(P.__webglFramebuffer[I]))for(let D=0;D<P.__webglFramebuffer[I].length;D++)r.deleteFramebuffer(P.__webglFramebuffer[I][D]);else r.deleteFramebuffer(P.__webglFramebuffer[I]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[I])}else{if(Array.isArray(P.__webglFramebuffer))for(let I=0;I<P.__webglFramebuffer.length;I++)r.deleteFramebuffer(P.__webglFramebuffer[I]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let I=0;I<P.__webglColorRenderbuffer.length;I++)P.__webglColorRenderbuffer[I]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[I]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(U.isWebGLMultipleRenderTargets)for(let I=0,D=Y.length;I<D;I++){let H=i.get(Y[I]);H.__webglTexture&&(r.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(Y[I])}i.remove(Y),i.remove(U)})(M)}function O(b){let M=i.get(b);r.deleteTexture(M.__webglTexture);let U=b.source;delete u.get(U)[M.__cacheKey],a.memory.textures--}let L=0;function B(b,M){let U=i.get(b);if(b.isVideoTexture&&(function(Y){let P=a.render.frame;h.get(Y)!==P&&(h.set(Y,P),Y.update())})(b),b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){let Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Y.complete!==!1)return void pe(U,b,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+M)}let Z={[Ba]:r.REPEAT,[li]:r.CLAMP_TO_EDGE,[Ha]:r.MIRRORED_REPEAT},C={[gt]:r.NEAREST,[rl]:r.NEAREST_MIPMAP_NEAREST,[Js]:r.NEAREST_MIPMAP_LINEAR,[Vt]:r.LINEAR,[bh]:r.LINEAR_MIPMAP_NEAREST,[ss]:r.LINEAR_MIPMAP_LINEAR},W={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function X(b,M,U){if(U?(r.texParameteri(b,r.TEXTURE_WRAP_S,Z[M.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,Z[M.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,Z[M.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,C[M.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,C[M.minFilter])):(r.texParameteri(b,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(b,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),M.wrapS===li&&M.wrapT===li||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(b,r.TEXTURE_MAG_FILTER,R(M.magFilter)),r.texParameteri(b,r.TEXTURE_MIN_FILTER,R(M.minFilter)),M.minFilter!==gt&&M.minFilter!==Vt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,W[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Y=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===gt||M.minFilter!==Js&&M.minFilter!==ss||M.type===xi&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===er&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(r.texParameterf(b,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function ae(b,M){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",w));let Y=M.source,P=u.get(Y);P===void 0&&(P={},u.set(Y,P));let G=(function(I){let D=[];return D.push(I.wrapS),D.push(I.wrapT),D.push(I.wrapR||0),D.push(I.magFilter),D.push(I.minFilter),D.push(I.anisotropy),D.push(I.internalFormat),D.push(I.format),D.push(I.type),D.push(I.generateMipmaps),D.push(I.premultiplyAlpha),D.push(I.flipY),D.push(I.unpackAlignment),D.push(I.colorSpace),D.join()})(M);if(G!==b.__cacheKey){P[G]===void 0&&(P[G]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,U=!0),P[G].usedTimes++;let I=P[b.__cacheKey];I!==void 0&&(P[b.__cacheKey].usedTimes--,I.usedTimes===0&&O(M)),b.__cacheKey=G,b.__webglTexture=P[G].texture}return U}function pe(b,M,U){let Y=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=r.TEXTURE_3D);let P=ae(b,M),G=M.source;t.bindTexture(Y,b.__webglTexture,r.TEXTURE0+U);let I=i.get(G);if(G.version!==I.__version||P===!0){t.activeTexture(r.TEXTURE0+U);let D=Ve.getPrimaries(Ve.workingColorSpace),H=M.colorSpace===$t?null:Ve.getPrimaries(M.colorSpace),$=M.colorSpace===$t||D===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let j=(function(_e){return!o&&(_e.wrapS!==li||_e.wrapT!==li||_e.minFilter!==gt&&_e.minFilter!==Vt)})(M)&&m(M.image)===!1,x=g(M.image,j,!1,n.maxTextureSize);x=he(M,x);let ne=m(x)||o,z=s.convert(M.format,M.colorSpace),k,re=s.convert(M.type),ue=_(M.internalFormat,z,re,M.colorSpace,M.isVideoTexture);X(Y,M,ne);let fe=M.mipmaps,ge=o&&M.isVideoTexture!==!0&&ue!==zc,we=I.__version===void 0||P===!0,ve=S(M,x,ne);if(M.isDepthTexture)ue=r.DEPTH_COMPONENT,o?ue=M.type===xi?r.DEPTH_COMPONENT32F:M.type===yi?r.DEPTH_COMPONENT24:M.type===zi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:M.type===xi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===ki&&ue===r.DEPTH_COMPONENT&&M.type!==Uo&&M.type!==yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=yi,re=s.convert(M.type)),M.format===wn&&ue===r.DEPTH_COMPONENT&&(ue=r.DEPTH_STENCIL,M.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=zi,re=s.convert(M.type))),we&&(ge?t.texStorage2D(r.TEXTURE_2D,1,ue,x.width,x.height):t.texImage2D(r.TEXTURE_2D,0,ue,x.width,x.height,0,z,re,null));else if(M.isDataTexture)if(fe.length>0&&ne){ge&&we&&t.texStorage2D(r.TEXTURE_2D,ve,ue,fe[0].width,fe[0].height);for(let _e=0,Pe=fe.length;_e<Pe;_e++)k=fe[_e],ge?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,k.width,k.height,z,re,k.data):t.texImage2D(r.TEXTURE_2D,_e,ue,k.width,k.height,0,z,re,k.data);M.generateMipmaps=!1}else ge?(we&&t.texStorage2D(r.TEXTURE_2D,ve,ue,x.width,x.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,z,re,x.data)):t.texImage2D(r.TEXTURE_2D,0,ue,x.width,x.height,0,z,re,x.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ge&&we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,ue,fe[0].width,fe[0].height,x.depth);for(let _e=0,Pe=fe.length;_e<Pe;_e++)k=fe[_e],M.format!==Yt?z!==null?ge?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,k.width,k.height,x.depth,z,k.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,_e,ue,k.width,k.height,x.depth,0,k.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?t.texSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,k.width,k.height,x.depth,z,re,k.data):t.texImage3D(r.TEXTURE_2D_ARRAY,_e,ue,k.width,k.height,x.depth,0,z,re,k.data)}else{ge&&we&&t.texStorage2D(r.TEXTURE_2D,ve,ue,fe[0].width,fe[0].height);for(let _e=0,Pe=fe.length;_e<Pe;_e++)k=fe[_e],M.format!==Yt?z!==null?ge?t.compressedTexSubImage2D(r.TEXTURE_2D,_e,0,0,k.width,k.height,z,k.data):t.compressedTexImage2D(r.TEXTURE_2D,_e,ue,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,k.width,k.height,z,re,k.data):t.texImage2D(r.TEXTURE_2D,_e,ue,k.width,k.height,0,z,re,k.data)}else if(M.isDataArrayTexture)ge?(we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,ue,x.width,x.height,x.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,x.width,x.height,x.depth,z,re,x.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ue,x.width,x.height,x.depth,0,z,re,x.data);else if(M.isData3DTexture)ge?(we&&t.texStorage3D(r.TEXTURE_3D,ve,ue,x.width,x.height,x.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,x.width,x.height,x.depth,z,re,x.data)):t.texImage3D(r.TEXTURE_3D,0,ue,x.width,x.height,x.depth,0,z,re,x.data);else if(M.isFramebufferTexture){if(we)if(ge)t.texStorage2D(r.TEXTURE_2D,ve,ue,x.width,x.height);else{let _e=x.width,Pe=x.height;for(let nt=0;nt<ve;nt++)t.texImage2D(r.TEXTURE_2D,nt,ue,_e,Pe,0,z,re,null),_e>>=1,Pe>>=1}}else if(fe.length>0&&ne){ge&&we&&t.texStorage2D(r.TEXTURE_2D,ve,ue,fe[0].width,fe[0].height);for(let _e=0,Pe=fe.length;_e<Pe;_e++)k=fe[_e],ge?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,z,re,k):t.texImage2D(r.TEXTURE_2D,_e,ue,z,re,k);M.generateMipmaps=!1}else ge?(we&&t.texStorage2D(r.TEXTURE_2D,ve,ue,x.width,x.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,z,re,x)):t.texImage2D(r.TEXTURE_2D,0,ue,z,re,x);y(M,ne)&&v(Y),I.__version=G.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function ie(b,M,U,Y,P,G){let I=s.convert(U.format,U.colorSpace),D=s.convert(U.type),H=_(U.internalFormat,I,D,U.colorSpace);if(!i.get(M).__hasExternalTextures){let $=Math.max(1,M.width>>G),j=Math.max(1,M.height>>G);P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?t.texImage3D(P,G,H,$,j,M.depth,0,I,D,null):t.texImage2D(P,G,H,$,j,0,I,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),K(M)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,P,i.get(U).__webglTexture,0,F(M)):(P===r.TEXTURE_2D||P>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,P,i.get(U).__webglTexture,G),t.bindFramebuffer(r.FRAMEBUFFER,null)}function J(b,M,U){if(r.bindRenderbuffer(r.RENDERBUFFER,b),M.depthBuffer&&!M.stencilBuffer){let Y=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(U||K(M)){let P=M.depthTexture;P&&P.isDepthTexture&&(P.type===xi?Y=r.DEPTH_COMPONENT32F:P.type===yi&&(Y=r.DEPTH_COMPONENT24));let G=F(M);K(M)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,G,Y,M.width,M.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,G,Y,M.width,M.height)}else r.renderbufferStorage(r.RENDERBUFFER,Y,M.width,M.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,b)}else if(M.depthBuffer&&M.stencilBuffer){let Y=F(M);U&&K(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,r.DEPTH24_STENCIL8,M.width,M.height):K(M)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Y,r.DEPTH24_STENCIL8,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,b)}else{let Y=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let P=0;P<Y.length;P++){let G=Y[P],I=s.convert(G.format,G.colorSpace),D=s.convert(G.type),H=_(G.internalFormat,I,D,G.colorSpace),$=F(M);U&&K(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$,H,M.width,M.height):K(M)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$,H,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,H,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function te(b){let M=i.get(b),U=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");(function(Y,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,Y),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(P.depthTexture).__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),B(P.depthTexture,0);let G=i.get(P.depthTexture).__webglTexture,I=F(P);if(P.depthTexture.format===ki)K(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,G,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,G,0);else{if(P.depthTexture.format!==wn)throw new Error("Unknown depthTexture format");K(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,G,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,G,0)}})(M.__webglFramebuffer,b)}else if(U){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]=r.createRenderbuffer(),J(M.__webglDepthbuffer[Y],b,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=r.createRenderbuffer(),J(M.__webglDepthbuffer,b,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function F(b){return Math.min(n.maxSamples,b.samples)}function K(b){let M=i.get(b);return o&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function he(b,M){let U=b.colorSpace,Y=b.format,P=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Fa||U!==ci&&U!==$t&&(Ve.getTransfer(U)===Xe?o===!1?e.has("EXT_sRGB")===!0&&Y===Yt?(b.format=Fa,b.minFilter=Vt,b.generateMipmaps=!1):M=ms.sRGBToLinear(M):Y===Yt&&P===Fi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}this.allocateTextureUnit=function(){let b=L;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),L+=1,b},this.resetTextureUnits=function(){L=0},this.setTexture2D=B,this.setTexture2DArray=function(b,M){let U=i.get(b);b.version>0&&U.__version!==b.version?pe(U,b,M):t.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+M)},this.setTexture3D=function(b,M){let U=i.get(b);b.version>0&&U.__version!==b.version?pe(U,b,M):t.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+M)},this.setTextureCube=function(b,M){let U=i.get(b);b.version>0&&U.__version!==b.version?(function(Y,P,G){if(P.image.length!==6)return;let I=ae(Y,P),D=P.source;t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+G);let H=i.get(D);if(D.version!==H.__version||I===!0){t.activeTexture(r.TEXTURE0+G);let $=Ve.getPrimaries(Ve.workingColorSpace),j=P.colorSpace===$t?null:Ve.getPrimaries(P.colorSpace),x=P.colorSpace===$t||$===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,x);let ne=P.isCompressedTexture||P.image[0].isCompressedTexture,z=P.image[0]&&P.image[0].isDataTexture,k=[];for(let Me=0;Me<6;Me++)k[Me]=ne||z?z?P.image[Me].image:P.image[Me]:g(P.image[Me],!1,!0,n.maxCubemapSize),k[Me]=he(P,k[Me]);let re=k[0],ue=m(re)||o,fe=s.convert(P.format,P.colorSpace),ge=s.convert(P.type),we=_(P.internalFormat,fe,ge,P.colorSpace),ve=o&&P.isVideoTexture!==!0,_e=H.__version===void 0||I===!0,Pe,nt=S(P,re,ue);if(X(r.TEXTURE_CUBE_MAP,P,ue),ne){ve&&_e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,we,re.width,re.height);for(let Me=0;Me<6;Me++){Pe=k[Me].mipmaps;for(let Fe=0;Fe<Pe.length;Fe++){let Ne=Pe[Fe];P.format!==Yt?fe!==null?ve?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,Ne.width,Ne.height,fe,Ne.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,we,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,Ne.width,Ne.height,fe,ge,Ne.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,we,Ne.width,Ne.height,0,fe,ge,Ne.data)}}}else{Pe=P.mipmaps,ve&&_e&&(Pe.length>0&&nt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,we,k[0].width,k[0].height));for(let Me=0;Me<6;Me++)if(z){ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,k[Me].width,k[Me].height,fe,ge,k[Me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,we,k[Me].width,k[Me].height,0,fe,ge,k[Me].data);for(let Fe=0;Fe<Pe.length;Fe++){let Ne=Pe[Fe].image[Me].image;ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,Ne.width,Ne.height,fe,ge,Ne.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,we,Ne.width,Ne.height,0,fe,ge,Ne.data)}}else{ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,ge,k[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,we,fe,ge,k[Me]);for(let Fe=0;Fe<Pe.length;Fe++){let Ne=Pe[Fe];ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,fe,ge,Ne.image[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,we,fe,ge,Ne.image[Me])}}}y(P,ue)&&v(r.TEXTURE_CUBE_MAP),H.__version=D.version,P.onUpdate&&P.onUpdate(P)}Y.__version=P.version})(U,b,M):t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+M)},this.rebindTextures=function(b,M,U){let Y=i.get(b);M!==void 0&&ie(Y.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&te(b)},this.setupRenderTarget=function(b){let M=b.texture,U=i.get(b),Y=i.get(M);b.addEventListener("dispose",T),b.isWebGLMultipleRenderTargets!==!0&&(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=M.version,a.memory.textures++);let P=b.isWebGLCubeRenderTarget===!0,G=b.isWebGLMultipleRenderTargets===!0,I=m(b)||o;if(P){U.__webglFramebuffer=[];for(let D=0;D<6;D++)if(o&&M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[D]=[];for(let H=0;H<M.mipmaps.length;H++)U.__webglFramebuffer[D][H]=r.createFramebuffer()}else U.__webglFramebuffer[D]=r.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let D=0;D<M.mipmaps.length;D++)U.__webglFramebuffer[D]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(G)if(n.drawBuffers){let D=b.texture;for(let H=0,$=D.length;H<$;H++){let j=i.get(D[H]);j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&K(b)===!1){let D=G?M:[M];U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let H=0;H<D.length;H++){let $=D[H];U.__webglColorRenderbuffer[H]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[H]);let j=s.convert($.format,$.colorSpace),x=s.convert($.type),ne=_($.internalFormat,j,x,$.colorSpace,b.isXRRenderTarget===!0),z=F(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,z,ne,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,U.__webglColorRenderbuffer[H])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),J(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(P){t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),X(r.TEXTURE_CUBE_MAP,M,I);for(let D=0;D<6;D++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ie(U.__webglFramebuffer[D][H],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,H);else ie(U.__webglFramebuffer[D],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(M,I)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){let D=b.texture;for(let H=0,$=D.length;H<$;H++){let j=D[H],x=i.get(j);t.bindTexture(r.TEXTURE_2D,x.__webglTexture),X(r.TEXTURE_2D,j,I),ie(U.__webglFramebuffer,b,j,r.COLOR_ATTACHMENT0+H,r.TEXTURE_2D,0),y(j,I)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?D=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(D,Y.__webglTexture),X(D,M,I),o&&M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)ie(U.__webglFramebuffer[H],b,M,r.COLOR_ATTACHMENT0,D,H);else ie(U.__webglFramebuffer,b,M,r.COLOR_ATTACHMENT0,D,0);y(M,I)&&v(D),t.unbindTexture()}b.depthBuffer&&te(b)},this.updateRenderTargetMipmap=function(b){let M=m(b)||o,U=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let Y=0,P=U.length;Y<P;Y++){let G=U[Y];if(y(G,M)){let I=b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,D=i.get(G).__webglTexture;t.bindTexture(I,D),v(I),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(o&&b.samples>0&&K(b)===!1){let M=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],U=b.width,Y=b.height,P=r.COLOR_BUFFER_BIT,G=[],I=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=i.get(b),H=b.isWebGLMultipleRenderTargets===!0;if(H)for(let $=0;$<M.length;$++)t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let $=0;$<M.length;$++){G.push(r.COLOR_ATTACHMENT0+$),b.depthBuffer&&G.push(I);let j=D.__ignoreDepthValues!==void 0&&D.__ignoreDepthValues;if(j===!1&&(b.depthBuffer&&(P|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&(P|=r.STENCIL_BUFFER_BIT)),H&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,D.__webglColorRenderbuffer[$]),j===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[I]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[I])),H){let x=i.get(M[$]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,x,0)}r.blitFramebuffer(0,0,U,Y,0,0,U,Y,P,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,G)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),H)for(let $=0;$<M.length;$++){t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,D.__webglColorRenderbuffer[$]);let j=i.get(M[$]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,j,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=K}function ud(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=Ve.getTransfer(s);if(n===Fi)return r.UNSIGNED_BYTE;if(n===Nc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===Uo)return r.UNSIGNED_SHORT;if(n===Dc)return r.INT;if(n===yi)return r.UNSIGNED_INT;if(n===xi)return r.FLOAT;if(n===er)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===Yt)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===ki)return r.DEPTH_COMPONENT;if(n===wn)return r.DEPTH_STENCIL;if(n===Fa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===Bc)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===Hc)return r.RG_INTEGER;if(n===Fc)return r.RGBA_INTEGER;if(n===Ks||n===Qs||n===ea||n===ta)if(o===Xe){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===Ks)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===Ks)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===sl||n===al||n===ol||n===ll){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===sl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===zc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===cl||n===hl){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===cl)return o===Xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===hl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===ul||n===dl||n===pl||n===ml||n===fl||n===gl||n===vl||n===_l||n===yl||n===xl||n===Ml||n===bl||n===El||n===Sl){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===ul)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===Xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===ia||n===wl||n===Tl){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===ia)return o===Xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===Al||n===Rl||n===Cl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===ia)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===zi?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var eo=class extends lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ke=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dd={type:"move"},Zn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),y=this._getHandJoint(l,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;l.inputState.pinching&&u>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},to=class extends Si{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,f=null,g=t.getContextAttributes(),m=null,y=null,v=[],_=[],S=new oe,R=null,w=new lt;w.layers.enable(1),w.viewport=new We;let T=new lt;T.layers.enable(2),T.viewport=new We;let O=[w,T],L=new eo;L.layers.enable(1),L.layers.enable(2);let B=null,Z=null;function C(F){let K=_.indexOf(F.inputSource);if(K===-1)return;let he=v[K];he!==void 0&&(he.update(F.inputSource,F.frame,l||a),he.dispatchEvent({type:F.type,data:F.inputSource}))}function W(){n.removeEventListener("select",C),n.removeEventListener("selectstart",C),n.removeEventListener("selectend",C),n.removeEventListener("squeeze",C),n.removeEventListener("squeezestart",C),n.removeEventListener("squeezeend",C),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",X);for(let F=0;F<v.length;F++){let K=_[F];K!==null&&(_[F]=null,v[F].disconnect(K))}B=null,Z=null,e.setRenderTarget(m),p=null,u=null,d=null,n=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}function X(F){for(let K=0;K<F.removed.length;K++){let he=F.removed[K],b=_.indexOf(he);b>=0&&(_[b]=null,v[b].disconnect(he))}for(let K=0;K<F.added.length;K++){let he=F.added[K],b=_.indexOf(he);if(b===-1){for(let U=0;U<v.length;U++){if(U>=_.length){_.push(he),b=U;break}if(_[U]===null){_[U]=he,b=U;break}}if(b===-1)break}let M=v[b];M&&M.connect(he)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let K=v[F];return K===void 0&&(K=new Zn,v[F]=K),K.getTargetRaySpace()},this.getControllerGrip=function(F){let K=v[F];return K===void 0&&(K=new Zn,v[F]=K),K.getGripSpace()},this.getHand=function(F){let K=v[F];return K===void 0&&(K=new Zn,v[F]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(F){if(n=F,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",C),n.addEventListener("selectstart",C),n.addEventListener("selectend",C),n.addEventListener("squeeze",C),n.addEventListener("squeezestart",C),n.addEventListener("squeezeend",C),n.addEventListener("end",W),n.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:n.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,K),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new hi(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,he=null,b=null;g.depth&&(b=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?wn:ki,he=g.stencil?zi:yi);let M={colorFormat:t.RGBA8,depthFormat:b,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(M),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new hi(u.textureWidth,u.textureHeight,{format:Yt,type:Fi,depthTexture:new Ss(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),te.setContext(n),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let ae=new E,pe=new E;function ie(F,K){K===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(K.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(n===null)return;L.near=T.near=w.near=F.near,L.far=T.far=w.far=F.far,B===L.near&&Z===L.far||(n.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,Z=L.far);let K=F.parent,he=L.cameras;ie(L,K);for(let b=0;b<he.length;b++)ie(he[b],K);he.length===2?(function(b,M,U){ae.setFromMatrixPosition(M.matrixWorld),pe.setFromMatrixPosition(U.matrixWorld);let Y=ae.distanceTo(pe),P=M.projectionMatrix.elements,G=U.projectionMatrix.elements,I=P[14]/(P[10]-1),D=P[14]/(P[10]+1),H=(P[9]+1)/P[5],$=(P[9]-1)/P[5],j=(P[8]-1)/P[0],x=(G[8]+1)/G[0],ne=I*j,z=I*x,k=Y/(-j+x),re=k*-j;M.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(re),b.translateZ(k),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert();let ue=I+k,fe=D+k,ge=ne-re,we=z+(Y-re),ve=H*D/fe*ue,_e=$*D/fe*ue;b.projectionMatrix.makePerspective(ge,we,ve,_e,ue,fe),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()})(L,w,T):L.projectionMatrix.copy(w.projectionMatrix),(function(b,M,U){U===null?b.matrix.copy(M.matrixWorld):(b.matrix.copy(U.matrixWorld),b.matrix.invert(),b.matrix.multiply(M.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*tr*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(F,L,K)},this.getCamera=function(){return L},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)};let J=null,te=new jc;te.setAnimationLoop((function(F,K){if(h=K.getViewerPose(l||a),f=K,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let b=!1;he.length!==L.cameras.length&&(L.cameras.length=0,b=!0);for(let M=0;M<he.length;M++){let U=he[M],Y=null;if(p!==null)Y=p.getViewport(U);else{let G=d.getViewSubImage(u,U);Y=G.viewport,M===0&&(e.setRenderTargetTextures(y,G.colorTexture,u.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(y))}let P=O[M];P===void 0&&(P=new lt,P.layers.enable(M),P.viewport=new We,O[M]=P),P.matrix.fromArray(U.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(U.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Y.x,Y.y,Y.width,Y.height),M===0&&(L.matrix.copy(P.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),b===!0&&L.cameras.push(P)}}for(let he=0;he<v.length;he++){let b=_[he],M=v[he];b!==null&&M!==void 0&&M.update(b,K,l||a)}J&&J(F,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),f=null})),this.setAnimationLoop=function(F){J=F},this.dispose=function(){}}};function pd(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===pt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===pt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Xc(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,s,c)):s.isMeshMatcapMaterial?(i(n,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function md(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,u,p,f){let g=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let y=f[m];if(typeof g=="number"||typeof g=="boolean"){if(y!==g)return f[m]=g,!0}else if(y.equals(g)===!1)return y.copy(g),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(m){let y=m.uniforms,v=0,_=16;for(let R=0,w=y.length;R<w;R++){let T=Array.isArray(y[R])?y[R]:[y[R]];for(let O=0,L=T.length;O<L;O++){let B=T[O],Z=Array.isArray(B.value)?B.value:[B.value];for(let C=0,W=Z.length;C<W;C++){let X=l(Z[C]),ae=v%_;ae!==0&&_-ae<X.boundary&&(v+=_-ae),B.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=X.storage}}}let S=v%_;S>0&&(v+=_-S),m.__size=v,m.__cache={}})(d),p=(function(m){let y=(function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let v=r.createBuffer(),_=m.__size,S=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v})(d),n[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let g=e.render.frame;s[d.id]!==g&&((function(m){let y=n[m.id],v=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,R=v.length;S<R;S++){let w=Array.isArray(v[S])?v[S]:[v[S]];for(let T=0,O=w.length;T<O;T++){let L=w[T];if(c(L,S,T,_)===!0){let B=L.__offset,Z=Array.isArray(L.value)?L.value:[L.value],C=0;for(let W=0;W<Z.length;W++){let X=Z[W],ae=l(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,B+C,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,C),C+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var Xi=class{constructor(e={}){let{canvas:t=Eh(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=at,this._useLegacyLights=!1,this.toneMapping=Mi,this.toneMappingExposure=1;let _=this,S=!1,R=0,w=0,T=null,O=-1,L=null,B=new We,Z=new We,C=null,W=new Ee(0),X=0,ae=t.width,pe=t.height,ie=1,J=null,te=null,F=new We(0,0,ae,pe),K=new We(0,0,ae,pe),he=!1,b=new Rn,M=!1,U=!1,Y=null,P=new Le,G=new oe,I=new E,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function H(){return T===null?ie:1}let $,j,x,ne,z,k,re,ue,fe,ge,we,ve,_e,Pe,nt,Me,Fe,Ne,xr,Ki,Mr,Ct,Tt,Qi,q=i;function br(A,V){for(let Q=0;Q<A.length;Q++){let se=A[Q],ee=t.getContext(se,V);if(ee!==null)return ee}return null}try{let A={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Fo,!1),t.addEventListener("webglcontextrestored",zo,!1),t.addEventListener("webglcontextcreationerror",ko,!1),q===null){let V=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&V.shift(),q=br(V,A),q===null)throw br(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Hn(){$=new $h(q),j=new Xh(q,$,e),$.init(j),Ct=new ud(q,$,j),x=new cd(q,$,j),ne=new Kh(q),z=new ed,k=new hd(q,$,x,z,j,Ct,ne),re=new qh(_),ue=new Yh(_),fe=new kh(q,j),Tt=new Vh(q,$,fe,j),ge=new Zh(q,fe,ne,Tt),we=new iu(q,ge,fe,ne),xr=new tu(q,j,k),Me=new jh(z),ve=new Qu(_,re,ue,$,j,Tt,Me),_e=new pd(_,z),Pe=new id,nt=new od($,j),Ne=new Gh(_,re,ue,x,we,u,c),Fe=new ld(_,we,j),Qi=new md(q,ne,j,x),Ki=new Wh(q,$,ne,j),Mr=new Jh(q,$,ne,j),ne.programs=ve.programs,_.capabilities=j,_.extensions=$,_.properties=z,_.renderLists=Pe,_.shadowMap=Fe,_.state=x,_.info=ne}Hn();let ct=new to(_,q);function Fo(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function zo(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=ne.autoReset,V=Fe.enabled,Q=Fe.autoUpdate,se=Fe.needsUpdate,ee=Fe.type;Hn(),ne.autoReset=A,Fe.enabled=V,Fe.autoUpdate=Q,Fe.needsUpdate=se,Fe.type=ee}function ko(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Go(A){let V=A.target;V.removeEventListener("dispose",Go),(function(Q){(function(se){let ee=z.get(se).programs;ee!==void 0&&(ee.forEach((function(de){ve.releaseProgram(de)})),se.isShaderMaterial&&ve.releaseShaderCache(se))})(Q),z.remove(Q)})(V)}function Vo(A,V,Q){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=pt,A.needsUpdate=!0,Sr(A,V,Q),A.side=Ei,A.needsUpdate=!0,Sr(A,V,Q),A.side=2):Sr(A,V,Q)}this.xr=ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=$.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=$.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(ae,pe,!1))},this.getSize=function(A){return A.set(ae,pe)},this.setSize=function(A,V,Q=!0){ct.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ae=A,pe=V,t.width=Math.floor(A*ie),t.height=Math.floor(V*ie),Q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V))},this.getDrawingBufferSize=function(A){return A.set(ae*ie,pe*ie).floor()},this.setDrawingBufferSize=function(A,V,Q){ae=A,pe=V,ie=Q,t.width=Math.floor(A*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(F)},this.setViewport=function(A,V,Q,se){A.isVector4?F.set(A.x,A.y,A.z,A.w):F.set(A,V,Q,se),x.viewport(B.copy(F).multiplyScalar(ie).floor())},this.getScissor=function(A){return A.copy(K)},this.setScissor=function(A,V,Q,se){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,V,Q,se),x.scissor(Z.copy(K).multiplyScalar(ie).floor())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){x.setScissorTest(he=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(A=!0,V=!0,Q=!0){let se=0;if(A){let ee=!1;if(T!==null){let de=T.texture.format;ee=de===Fc||de===Hc||de===Bc}if(ee){let de=T.texture.type,be=de===Fi||de===yi||de===Uo||de===zi||de===Nc||de===Oc,Se=Ne.getClearColor(),Ie=Ne.getClearAlpha(),De=Se.r,Oe=Se.g,Be=Se.b;be?(p[0]=De,p[1]=Oe,p[2]=Be,p[3]=Ie,q.clearBufferuiv(q.COLOR,0,p)):(f[0]=De,f[1]=Oe,f[2]=Be,f[3]=Ie,q.clearBufferiv(q.COLOR,0,f))}else se|=q.COLOR_BUFFER_BIT}V&&(se|=q.DEPTH_BUFFER_BIT),Q&&(se|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fo,!1),t.removeEventListener("webglcontextrestored",zo,!1),t.removeEventListener("webglcontextcreationerror",ko,!1),Pe.dispose(),nt.dispose(),z.dispose(),re.dispose(),ue.dispose(),we.dispose(),Tt.dispose(),Qi.dispose(),ve.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Wo),ct.removeEventListener("sessionend",Xo),Y&&(Y.dispose(),Y=null),wi.stop()},this.renderBufferDirect=function(A,V,Q,se,ee,de){V===null&&(V=D);let be=ee.isMesh&&ee.matrixWorld.determinant()<0,Se=(function(et,Pt,Mt,He,ze){Pt.isScene!==!0&&(Pt=D),k.resetTextureUnits();let Fn=Pt.fog,qs=He.isMeshStandardMaterial?Pt.environment:null,rh=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ci,wr=(He.isMeshStandardMaterial?ue:re).get(He.envMap||qs),sh=He.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,ah=!!Mt.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),oh=!!Mt.morphAttributes.position,lh=!!Mt.morphAttributes.normal,ch=!!Mt.morphAttributes.color,Jo=Mi;He.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Jo=_.toneMapping));let Ko=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,hh=Ko!==void 0?Ko.length:0,Ge=z.get(He),uh=m.state.lights;if(M===!0&&(U===!0||et!==L)){let Lt=et===L&&He.id===O;Me.setState(He,et,Lt)}let Bt=!1;He.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==uh.state.version||Ge.outputColorSpace!==rh||ze.isBatchedMesh&&Ge.batching===!1?Bt=!0:ze.isBatchedMesh||Ge.batching!==!0?ze.isInstancedMesh&&Ge.instancing===!1?Bt=!0:ze.isInstancedMesh||Ge.instancing!==!0?ze.isSkinnedMesh&&Ge.skinning===!1?Bt=!0:ze.isSkinnedMesh||Ge.skinning!==!0?ze.isInstancedMesh&&Ge.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Ge.instancingColor===!1&&ze.instanceColor!==null||Ge.envMap!==wr||He.fog===!0&&Ge.fog!==Fn?Bt=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===Me.numPlanes&&Ge.numIntersection===Me.numIntersection?(Ge.vertexAlphas!==sh||Ge.vertexTangents!==ah||Ge.morphTargets!==oh||Ge.morphNormals!==lh||Ge.morphColors!==ch||Ge.toneMapping!==Jo||j.isWebGL2===!0&&Ge.morphTargetsCount!==hh)&&(Bt=!0):Bt=!0:Bt=!0:Bt=!0:Bt=!0:(Bt=!0,Ge.__version=He.version);let Ai=Ge.currentProgram;Bt===!0&&(Ai=Sr(He,Pt,ze));let Qo=!1,zn=!1,Ys=!1,ht=Ai.getUniforms(),Ri=Ge.uniforms;if(x.useProgram(Ai.program)&&(Qo=!0,zn=!0,Ys=!0),He.id!==O&&(O=He.id,zn=!0),Qo||L!==et){ht.setValue(q,"projectionMatrix",et.projectionMatrix),ht.setValue(q,"viewMatrix",et.matrixWorldInverse);let Lt=ht.map.cameraPosition;Lt!==void 0&&Lt.setValue(q,I.setFromMatrixPosition(et.matrixWorld)),j.logarithmicDepthBuffer&&ht.setValue(q,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&ht.setValue(q,"isOrthographic",et.isOrthographicCamera===!0),L!==et&&(L=et,zn=!0,Ys=!0)}if(ze.isSkinnedMesh){ht.setOptional(q,ze,"bindMatrix"),ht.setOptional(q,ze,"bindMatrixInverse");let Lt=ze.skeleton;Lt&&(j.floatVertexTextures?(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(q,"boneTexture",Lt.boneTexture,k)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ze.isBatchedMesh&&(ht.setOptional(q,ze,"batchingTexture"),ht.setValue(q,"batchingTexture",ze._matricesTexture,k));let $s=Mt.morphAttributes;($s.position!==void 0||$s.normal!==void 0||$s.color!==void 0&&j.isWebGL2===!0)&&xr.update(ze,Mt,Ai),(zn||Ge.receiveShadow!==ze.receiveShadow)&&(Ge.receiveShadow=ze.receiveShadow,ht.setValue(q,"receiveShadow",ze.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(Ri.envMap.value=wr,Ri.flipEnvMap.value=wr.isCubeTexture&&wr.isRenderTargetTexture===!1?-1:1),zn&&(ht.setValue(q,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&(Ht=Ys,(jt=Ri).ambientLightColor.needsUpdate=Ht,jt.lightProbe.needsUpdate=Ht,jt.directionalLights.needsUpdate=Ht,jt.directionalLightShadows.needsUpdate=Ht,jt.pointLights.needsUpdate=Ht,jt.pointLightShadows.needsUpdate=Ht,jt.spotLights.needsUpdate=Ht,jt.spotLightShadows.needsUpdate=Ht,jt.rectAreaLights.needsUpdate=Ht,jt.hemisphereLights.needsUpdate=Ht),Fn&&He.fog===!0&&_e.refreshFogUniforms(Ri,Fn),_e.refreshMaterialUniforms(Ri,He,ie,pe,Y),bn.upload(q,$o(Ge),Ri,k));var jt,Ht;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(bn.upload(q,$o(Ge),Ri,k),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&ht.setValue(q,"center",ze.center),ht.setValue(q,"modelViewMatrix",ze.modelViewMatrix),ht.setValue(q,"normalMatrix",ze.normalMatrix),ht.setValue(q,"modelMatrix",ze.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){let Lt=He.uniformsGroups;for(let Zs=0,dh=Lt.length;Zs<dh;Zs++)if(j.isWebGL2){let el=Lt[Zs];Qi.update(el,Ai),Qi.bind(el,Ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ai})(A,V,Q,se,ee);x.setMaterial(se,be);let Ie=Q.index,De=1;if(se.wireframe===!0){if(Ie=ge.getWireframeAttribute(Q),Ie===void 0)return;De=2}let Oe=Q.drawRange,Be=Q.attributes.position,qe=Oe.start*De,Ot=(Oe.start+Oe.count)*De;de!==null&&(qe=Math.max(qe,de.start*De),Ot=Math.min(Ot,(de.start+de.count)*De)),Ie!==null?(qe=Math.max(qe,0),Ot=Math.min(Ot,Ie.count)):Be!=null&&(qe=Math.max(qe,0),Ot=Math.min(Ot,Be.count));let ei=Ot-qe;if(ei<0||ei===1/0)return;let Ti;Tt.setup(ee,se,Se,Q,Ie);let Ye=Ki;if(Ie!==null&&(Ti=fe.get(Ie),Ye=Mr,Ye.setIndex(Ti)),ee.isMesh)se.wireframe===!0?(x.setLineWidth(se.wireframeLinewidth*H()),Ye.setMode(q.LINES)):Ye.setMode(q.TRIANGLES);else if(ee.isLine){let et=se.linewidth;et===void 0&&(et=1),x.setLineWidth(et*H()),ee.isLineSegments?Ye.setMode(q.LINES):ee.isLineLoop?Ye.setMode(q.LINE_LOOP):Ye.setMode(q.LINE_STRIP)}else ee.isPoints?Ye.setMode(q.POINTS):ee.isSprite&&Ye.setMode(q.TRIANGLES);if(ee.isBatchedMesh)Ye.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else if(ee.isInstancedMesh)Ye.renderInstances(qe,ei,ee.count);else if(Q.isInstancedBufferGeometry){let et=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Pt=Math.min(Q.instanceCount,et);Ye.renderInstances(qe,ei,Pt)}else Ye.render(qe,ei)},this.compile=function(A,V,Q=null){Q===null&&(Q=A),m=nt.get(Q),m.init(),v.push(m),Q.traverseVisible((function(ee){ee.isLight&&ee.layers.test(V.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))})),A!==Q&&A.traverseVisible((function(ee){ee.isLight&&ee.layers.test(V.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))})),m.setupLights(_._useLegacyLights);let se=new Set;return A.traverse((function(ee){let de=ee.material;if(de)if(Array.isArray(de))for(let be=0;be<de.length;be++){let Se=de[be];Vo(Se,Q,ee),se.add(Se)}else Vo(de,Q,ee),se.add(de)})),v.pop(),m=null,se},this.compileAsync=function(A,V,Q=null){let se=this.compile(A,V,Q);return new Promise((ee=>{function de(){se.forEach((function(be){z.get(be).currentProgram.isReady()&&se.delete(be)})),se.size!==0?setTimeout(de,10):ee(A)}$.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)}))};let js=null;function Wo(){wi.stop()}function Xo(){wi.start()}let wi=new jc;function jo(A,V,Q,se){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||b.intersectsSprite(A)){se&&I.setFromMatrixPosition(A.matrixWorld).applyMatrix4(P);let de=we.update(A),be=A.material;be.visible&&g.push(A,de,be,Q,I.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||b.intersectsObject(A))){let de=we.update(A),be=A.material;if(se&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),I.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),I.copy(de.boundingSphere.center)),I.applyMatrix4(A.matrixWorld).applyMatrix4(P)),Array.isArray(be)){let Se=de.groups;for(let Ie=0,De=Se.length;Ie<De;Ie++){let Oe=Se[Ie],Be=be[Oe.materialIndex];Be&&Be.visible&&g.push(A,de,Be,Q,I.z,Oe)}}else be.visible&&g.push(A,de,be,Q,I.z,null)}}let ee=A.children;for(let de=0,be=ee.length;de<be;de++)jo(ee[de],V,Q,se)}function qo(A,V,Q,se){let ee=A.opaque,de=A.transmissive,be=A.transparent;m.setupLightsView(Q),M===!0&&Me.setGlobalState(_.clippingPlanes,Q),de.length>0&&(function(Se,Ie,De,Oe){if((De.isScene===!0?De.overrideMaterial:null)!==null)return;let qe=j.isWebGL2;Y===null&&(Y=new hi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?er:Fi,minFilter:ss,samples:qe?4:0})),_.getDrawingBufferSize(G),qe?Y.setSize(G.x,G.y):Y.setSize(ds(G.x),ds(G.y));let Ot=_.getRenderTarget();_.setRenderTarget(Y),_.getClearColor(W),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear();let ei=_.toneMapping;_.toneMapping=Mi,Er(Se,De,Oe),k.updateMultisampleRenderTarget(Y),k.updateRenderTargetMipmap(Y);let Ti=!1;for(let Ye=0,et=Ie.length;Ye<et;Ye++){let Pt=Ie[Ye],Mt=Pt.object,He=Pt.geometry,ze=Pt.material,Fn=Pt.group;if(ze.side===2&&Mt.layers.test(Oe.layers)){let qs=ze.side;ze.side=pt,ze.needsUpdate=!0,Yo(Mt,De,Oe,He,ze,Fn),ze.side=qs,ze.needsUpdate=!0,Ti=!0}}Ti===!0&&(k.updateMultisampleRenderTarget(Y),k.updateRenderTargetMipmap(Y)),_.setRenderTarget(Ot),_.setClearColor(W,X),_.toneMapping=ei})(ee,de,V,Q),se&&x.viewport(B.copy(se)),ee.length>0&&Er(ee,V,Q),de.length>0&&Er(de,V,Q),be.length>0&&Er(be,V,Q),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Er(A,V,Q){let se=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,de=A.length;ee<de;ee++){let be=A[ee],Se=be.object,Ie=be.geometry,De=se===null?be.material:se,Oe=be.group;Se.layers.test(Q.layers)&&Yo(Se,V,Q,Ie,De,Oe)}}function Yo(A,V,Q,se,ee,de){A.onBeforeRender(_,V,Q,se,ee,de),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(_,V,Q,se,A,de),ee.transparent===!0&&ee.side===2&&ee.forceSinglePass===!1?(ee.side=pt,ee.needsUpdate=!0,_.renderBufferDirect(Q,V,se,ee,A,de),ee.side=Ei,ee.needsUpdate=!0,_.renderBufferDirect(Q,V,se,ee,A,de),ee.side=2):_.renderBufferDirect(Q,V,se,ee,A,de),A.onAfterRender(_,V,Q,se,ee,de)}function Sr(A,V,Q){V.isScene!==!0&&(V=D);let se=z.get(A),ee=m.state.lights,de=m.state.shadowsArray,be=ee.state.version,Se=ve.getParameters(A,ee.state,de,V,Q),Ie=ve.getProgramCacheKey(Se),De=se.programs;se.environment=A.isMeshStandardMaterial?V.environment:null,se.fog=V.fog,se.envMap=(A.isMeshStandardMaterial?ue:re).get(A.envMap||se.environment),De===void 0&&(A.addEventListener("dispose",Go),De=new Map,se.programs=De);let Oe=De.get(Ie);if(Oe!==void 0){if(se.currentProgram===Oe&&se.lightsStateVersion===be)return Zo(A,Se),Oe}else Se.uniforms=ve.getUniforms(A),A.onBuild(Q,Se,_),A.onBeforeCompile(Se,_),Oe=ve.acquireProgram(Se,Ie),De.set(Ie,Oe),se.uniforms=Se.uniforms;let Be=se.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Be.clippingPlanes=Me.uniform),Zo(A,Se),se.needsLights=(function(qe){return qe.isMeshLambertMaterial||qe.isMeshToonMaterial||qe.isMeshPhongMaterial||qe.isMeshStandardMaterial||qe.isShadowMaterial||qe.isShaderMaterial&&qe.lights===!0})(A),se.lightsStateVersion=be,se.needsLights&&(Be.ambientLightColor.value=ee.state.ambient,Be.lightProbe.value=ee.state.probe,Be.directionalLights.value=ee.state.directional,Be.directionalLightShadows.value=ee.state.directionalShadow,Be.spotLights.value=ee.state.spot,Be.spotLightShadows.value=ee.state.spotShadow,Be.rectAreaLights.value=ee.state.rectArea,Be.ltc_1.value=ee.state.rectAreaLTC1,Be.ltc_2.value=ee.state.rectAreaLTC2,Be.pointLights.value=ee.state.point,Be.pointLightShadows.value=ee.state.pointShadow,Be.hemisphereLights.value=ee.state.hemi,Be.directionalShadowMap.value=ee.state.directionalShadowMap,Be.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Be.spotShadowMap.value=ee.state.spotShadowMap,Be.spotLightMatrix.value=ee.state.spotLightMatrix,Be.spotLightMap.value=ee.state.spotLightMap,Be.pointShadowMap.value=ee.state.pointShadowMap,Be.pointShadowMatrix.value=ee.state.pointShadowMatrix),se.currentProgram=Oe,se.uniformsList=null,Oe}function $o(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=bn.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Zo(A,V){let Q=z.get(A);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}wi.setAnimationLoop((function(A){js&&js(A)})),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){js=A,ct.setAnimationLoop(A),A===null?wi.stop():wi.start()},ct.addEventListener("sessionstart",Wo),ct.addEventListener("sessionend",Xo),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(V),V=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,V,T),m=nt.get(A,v.length),m.init(),v.push(m),P.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),b.setFromProjectionMatrix(P),U=this.localClippingEnabled,M=Me.init(this.clippingPlanes,U),g=Pe.get(A,y.length),g.init(),y.push(g),jo(A,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(J,te),this.info.render.frame++,M===!0&&Me.beginShadows();let Q=m.state.shadowsArray;if(Fe.render(Q,A,V),M===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ne.render(g,A),m.setupLights(_._useLegacyLights),V.isArrayCamera){let se=V.cameras;for(let ee=0,de=se.length;ee<de;ee++){let be=se[ee];qo(g,A,be,be.viewport)}}else qo(g,A,V);T!==null&&(k.updateMultisampleRenderTarget(T),k.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(_,A,V),Tt.resetDefaultState(),O=-1,L=null,v.pop(),m=v.length>0?v[v.length-1]:null,y.pop(),g=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,V,Q){z.get(A.texture).__webglTexture=V,z.get(A.depthTexture).__webglTexture=Q;let se=z.get(A);se.__hasExternalTextures=!0,se.__hasExternalTextures&&(se.__autoAllocateDepthBuffer=Q===void 0,se.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,V){let Q=z.get(A);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,Q=0){T=A,R=V,w=Q;let se=!0,ee=null,de=!1,be=!1;if(A){let Se=z.get(A);Se.__useDefaultFramebuffer!==void 0?(x.bindFramebuffer(q.FRAMEBUFFER,null),se=!1):Se.__webglFramebuffer===void 0?k.setupRenderTarget(A):Se.__hasExternalTextures&&k.rebindTextures(A,z.get(A.texture).__webglTexture,z.get(A.depthTexture).__webglTexture);let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let De=z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ee=Array.isArray(De[V])?De[V][Q]:De[V],de=!0):ee=j.isWebGL2&&A.samples>0&&k.useMultisampledRTT(A)===!1?z.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?De[Q]:De,B.copy(A.viewport),Z.copy(A.scissor),C=A.scissorTest}else B.copy(F).multiplyScalar(ie).floor(),Z.copy(K).multiplyScalar(ie).floor(),C=he;if(x.bindFramebuffer(q.FRAMEBUFFER,ee)&&j.drawBuffers&&se&&x.drawBuffers(A,ee),x.viewport(B),x.scissor(Z),x.setScissorTest(C),de){let Se=z.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,Q)}else if(be){let Se=z.get(A.texture),Ie=V||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,Q||0,Ie)}O=-1},this.readRenderTargetPixels=function(A,V,Q,se,ee,de,be){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be]),Se){x.bindFramebuffer(q.FRAMEBUFFER,Se);try{let Ie=A.texture,De=Ie.format,Oe=Ie.type;if(De!==Yt&&Ct.convert(De)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Be=Oe===er&&($.has("EXT_color_buffer_half_float")||j.isWebGL2&&$.has("EXT_color_buffer_float"));if(!(Oe===Fi||Ct.convert(Oe)===q.getParameter(q.IMPLEMENTATION_COLOR_READ_TYPE)||Oe===xi&&(j.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float"))||Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=A.width-se&&Q>=0&&Q<=A.height-ee&&q.readPixels(V,Q,se,ee,Ct.convert(De),Ct.convert(Oe),de)}finally{let Ie=T!==null?z.get(T).__webglFramebuffer:null;x.bindFramebuffer(q.FRAMEBUFFER,Ie)}}},this.copyFramebufferToTexture=function(A,V,Q=0){let se=Math.pow(2,-Q),ee=Math.floor(V.image.width*se),de=Math.floor(V.image.height*se);k.setTexture2D(V,0),q.copyTexSubImage2D(q.TEXTURE_2D,Q,0,0,A.x,A.y,ee,de),x.unbindTexture()},this.copyTextureToTexture=function(A,V,Q,se=0){let ee=V.image.width,de=V.image.height,be=Ct.convert(Q.format),Se=Ct.convert(Q.type);k.setTexture2D(Q,0),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment),V.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,se,A.x,A.y,ee,de,be,Se,V.image.data):V.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,se,A.x,A.y,V.mipmaps[0].width,V.mipmaps[0].height,be,V.mipmaps[0].data):q.texSubImage2D(q.TEXTURE_2D,se,A.x,A.y,be,Se,V.image),se===0&&Q.generateMipmaps&&q.generateMipmap(q.TEXTURE_2D),x.unbindTexture()},this.copyTextureToTexture3D=function(A,V,Q,se,ee=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let de=A.max.x-A.min.x+1,be=A.max.y-A.min.y+1,Se=A.max.z-A.min.z+1,Ie=Ct.convert(se.format),De=Ct.convert(se.type),Oe;if(se.isData3DTexture)k.setTexture3D(se,0),Oe=q.TEXTURE_3D;else{if(!se.isDataArrayTexture&&!se.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");k.setTexture2DArray(se,0),Oe=q.TEXTURE_2D_ARRAY}q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,se.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,se.unpackAlignment);let Be=q.getParameter(q.UNPACK_ROW_LENGTH),qe=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ot=q.getParameter(q.UNPACK_SKIP_PIXELS),ei=q.getParameter(q.UNPACK_SKIP_ROWS),Ti=q.getParameter(q.UNPACK_SKIP_IMAGES),Ye=Q.isCompressedTexture?Q.mipmaps[ee]:Q.image;q.pixelStorei(q.UNPACK_ROW_LENGTH,Ye.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ye.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,A.min.x),q.pixelStorei(q.UNPACK_SKIP_ROWS,A.min.y),q.pixelStorei(q.UNPACK_SKIP_IMAGES,A.min.z),Q.isDataTexture||Q.isData3DTexture?q.texSubImage3D(Oe,ee,V.x,V.y,V.z,de,be,Se,Ie,De,Ye.data):Q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(Oe,ee,V.x,V.y,V.z,de,be,Se,Ie,Ye.data)):q.texSubImage3D(Oe,ee,V.x,V.y,V.z,de,be,Se,Ie,De,Ye),q.pixelStorei(q.UNPACK_ROW_LENGTH,Be),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,qe),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ot),q.pixelStorei(q.UNPACK_SKIP_ROWS,ei),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ti),ee===0&&se.generateMipmaps&&q.generateMipmap(Oe),x.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?k.setTextureCube(A,0):A.isData3DTexture?k.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?k.setTexture2DArray(A,0):k.setTexture2D(A,0),x.unbindTexture()},this.resetState=function(){R=0,w=0,T=null,x.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Do?"display-p3":"srgb",t.unpackColorSpace=Ve.workingColorSpace===Hs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===at?Gi:kc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Gi?at:ci}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},io=class extends Xi{};io.prototype.isWebGL1Renderer=!0;var ws=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cn=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Jd=new E;var Kd=new E,Qd=new E,ep=new E,tp=new oe,ip=new oe,np=new Le,rp=new E,sp=new E,ap=new E,op=new oe,lp=new oe,cp=new oe;var hp=new E,up=new E;var dp=new E,pp=new We,mp=new We,fp=new E,gp=new Le,vp=new E,_p=new Kt,yp=new Le,xp=new Vi;var Mp=new Le,bp=new Le;var Ep=new Le,Sp=new Le;var wp=new Jt,Tp=new Le,Ap=new N,Rp=new Kt;var no=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Cp=new Le,Pp=new Le,Lp=new Le,Ip=new Le,Up=new Rn,Dp=new Jt,Np=new Kt,Op=new E,Bp=new no,Hp=new N;var Fp=new E,zp=new E,kp=new Le,Gp=new Vi,Vp=new Kt;var Wp=new E,Xp=new E;var jp=new Le,qp=new Vi,Yp=new Kt,$p=new E;var Dt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,c=0,l=s-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=t||(a.isVector2?new oe:new E);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new E,n=[],s=[],a=[],o=new E,c=new Le;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new E)}s[0]=new E,a[0]=new E;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ot(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,f))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(ot(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rr=class extends Dt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new oe,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ro=class extends rr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oo(){let r=0,e=0,t=0,i=0;function n(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,n(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Kr=new E,Ta=new Oo,Aa=new Oo,Ra=new Oo,so=class extends Dt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new E){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=n[(l-1)%s]:(Kr.subVectors(n[0],n[1]).add(n[0]),o=Kr);let d=n[l%s],u=n[(l+1)%s];if(this.closed||l+2<s?c=n[(l+2)%s]:(Kr.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(c),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Ta.initNonuniformCatmullRom(o.x,d.x,u.x,c.x,f,g,m),Aa.initNonuniformCatmullRom(o.y,d.y,u.y,c.y,f,g,m),Ra.initNonuniformCatmullRom(o.z,d.z,u.z,c.z,f,g,m)}else this.curveType==="catmullrom"&&(Ta.initCatmullRom(o.x,d.x,u.x,c.x,this.tension),Aa.initCatmullRom(o.y,d.y,u.y,c.y,this.tension),Ra.initCatmullRom(o.z,d.z,u.z,c.z,this.tension));return i.set(Ta.calc(h),Aa.calc(h),Ra.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new E().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yc(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function Jn(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function Kn(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Ts=class extends Dt{constructor(e=new oe,t=new oe,i=new oe,n=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new oe){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Kn(e,n.x,s.x,a.x,o.x),Kn(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends Dt{constructor(e=new E,t=new E,i=new E,n=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new E){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Kn(e,n.x,s.x,a.x,o.x),Kn(e,n.y,s.y,a.y,o.y),Kn(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},As=class extends Dt{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Dt{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends Dt{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Jn(e,n.x,s.x,a.x),Jn(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Dt{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Jn(e,n.x,s.x,a.x),Jn(e,n.y,s.y,a.y),Jn(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ps=class extends Dt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(yc(o,c.x,l.x,h.x,d.x),yc(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new oe().fromArray(n))}return this}},Ls=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:so,CubicBezierCurve:Ts,CubicBezierCurve3:ao,EllipseCurve:rr,LineCurve:As,LineCurve3:oo,QuadraticBezierCurve:Rs,QuadraticBezierCurve3:Cs,SplineCurve:Ps}),lo=class extends Dt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ls[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Ls[n.type]().fromJSON(n))}return this}},sr=class extends lo{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new As(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Rs(this.currentPoint.clone(),new oe(e,t),new oe(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Ts(this.currentPoint.clone(),new oe(e,t),new oe(i,n),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ps(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,n,s,a,o,c),this}absellipse(e,t,i,n,s,a,o,c){let l=new rr(e,t,i,n,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Is=class r extends Qe{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ot(n,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new E,u=new oe,p=new E,f=new E,g=new E,m=0,y=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-m,p.z=0*y,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-m,p.z=0*y,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(f)}for(let v=0;v<=t;v++){let _=i+v*h*n,S=Math.sin(_),R=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*S,d.y=e[w].y,d.z=e[w].x*R,a.push(d.x,d.y,d.z),u.x=v/t,u.y=w/(e.length-1),o.push(u.x,u.y);let T=c[3*w+0]*S,O=c[3*w+1],L=c[3*w+0]*R;l.push(T,O,L)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let S=_+v*e.length,R=S,w=S+e.length,T=S+e.length+1,O=S+1;s.push(R,w,O),s.push(T,O,w)}this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ar=class r extends Is{constructor(e=1,t=1,i=4,n=8){let s=new sr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},di=class r extends Qe{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new E,h=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ye=class r extends Qe{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,g=[],m=i/2,y=0;function v(_){let S=f,R=new oe,w=new E,T=0,O=_===!0?e:t,L=_===!0?1:-1;for(let Z=1;Z<=n;Z++)d.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),f++;let B=f;for(let Z=0;Z<=n;Z++){let C=Z/n*c+o,W=Math.cos(C),X=Math.sin(C);w.x=O*X,w.y=m*L,w.z=O*W,d.push(w.x,w.y,w.z),u.push(0,L,0),R.x=.5*W+.5,R.y=.5*X*L+.5,p.push(R.x,R.y),f++}for(let Z=0;Z<n;Z++){let C=S+Z,W=B+Z;_===!0?h.push(W,W+1,C):h.push(W+1,W,C),T+=3}l.addGroup(y,T,_===!0?1:2),y+=T}(function(){let _=new E,S=new E,R=0,w=(t-e)/i;for(let T=0;T<=s;T++){let O=[],L=T/s,B=L*(t-e)+e;for(let Z=0;Z<=n;Z++){let C=Z/n,W=C*c+o,X=Math.sin(W),ae=Math.cos(W);S.x=B*X,S.y=-L*i+m,S.z=B*ae,d.push(S.x,S.y,S.z),_.set(X,w,ae).normalize(),u.push(_.x,_.y,_.z),p.push(C,1-L),O.push(f++)}g.push(O)}for(let T=0;T<n;T++)for(let O=0;O<s;O++){let L=g[O][T],B=g[O+1][T],Z=g[O+1][T+1],C=g[O][T+1];h.push(L,B,C),h.push(B,Z,C),R+=6}l.addGroup(y,R,0),y+=R})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Je=class r extends ye{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ji=class r extends Qe{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,p,f,g){let m=g+1,y=[];for(let v=0;v<=m;v++){y[v]=[];let _=u.clone().lerp(f,v/m),S=p.clone().lerp(f,v/m),R=m-v;for(let w=0;w<=R;w++)y[v][w]=w===0&&v===m?_:_.clone().lerp(S,w/R)}for(let v=0;v<m;v++)for(let _=0;_<2*(m-v)-1;_++){let S=Math.floor(_/2);_%2==0?(c(y[v][S+1]),c(y[v+1][S]),c(y[v][S])):(c(y[v][S+1]),c(y[v+1][S+1]),c(y[v+1][S]))}}function c(u){s.push(u.x,u.y,u.z)}function l(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,g){g<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new E,f=new E,g=new E;for(let m=0;m<t.length;m+=3)l(t[m+0],p),l(t[m+1],f),l(t[m+2],g),o(p,f,g,u)})(n),(function(u){let p=new E;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let u=new E;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let g=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new E,g=new E,m=new E,y=new E,v=new oe,_=new oe,S=new oe;for(let R=0,w=0;R<s.length;R+=9,w+=6){f.set(s[R+0],s[R+1],s[R+2]),g.set(s[R+3],s[R+4],s[R+5]),m.set(s[R+6],s[R+7],s[R+8]),v.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),y.copy(f).add(g).add(m).divideScalar(3);let T=d(y);h(v,w+0,f,T),h(_,w+2,g,T),h(S,w+4,m,T)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],y=a[f+4],v=Math.max(g,m,y),_=Math.min(g,m,y);v>.9&&_<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(s.slice(),3)),this.setAttribute("uv",new Te(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},_t=class r extends ji{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Qr=new E,es=new E,Ca=new E,ts=new Hi,co=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(xn*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:g,b:m,c:y}=ts;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),y.fromBufferAttribute(o,l[2]),ts.getNormal(Ca),d[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let v=0;v<3;v++){let _=(v+1)%3,S=d[v],R=d[_],w=ts[h[v]],T=ts[h[_]],O=`${S}_${R}`,L=`${R}_${S}`;L in u&&u[L]?(Ca.dot(u[L].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(T.x,T.y,T.z)),u[L]=null):O in u||(u[O]={index0:l[v],index1:l[_],normal:Ca.clone()})}}for(let f in u)if(u[f]){let{index0:g,index1:m}=u[f];Qr.fromBufferAttribute(o,g),es.fromBufferAttribute(o,m),p.push(Qr.x,Qr.y,Qr.z),p.push(es.x,es.y,es.z)}this.setAttribute("position",new Te(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Us=class extends sr{constructor(e){super(e),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new sr().fromJSON(n))}return this}},fd=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=xc(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,u,p;if(i&&(s=(function(f,g,m,y){let v=[],_,S,R,w,T;for(_=0,S=g.length;_<S;_++)R=g[_]*y,w=_<S-1?g[_+1]*y:f.length,T=xc(f,R,w,y,!1),T===T.next&&(T.steiner=!0),v.push(Ed(T));for(v.sort(xd),_=0;_<v.length;_++)m=Md(v[_],m);return m})(r,e,s,t)),r.length>80*t){o=l=r[0],c=h=r[1];for(let f=t;f<n;f+=t)d=r[f],u=r[f+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return or(s,a,t,o,c,p,0),a};function xc(r,e,t,i,n){let s,a;if(n===(function(o,c,l,h){let d=0;for(let u=c,p=l-h;u<l;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Mc(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Mc(s,r[s],r[s+1],a);return a&&zs(a,a.next)&&(cr(a),a=a.next),a}function qi(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!zs(i,i.next)&&$e(i.prev,i,i.next)!==0)i=i.next;else{if(cr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function or(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=ho(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,y,v,_,S,R,w,T,O=1;do{for(y=g,g=null,S=null,R=0;y;){for(R++,v=y,w=0,m=0;m<O&&(w++,v=v.nextZ,v);m++);for(T=O;w>0||T>0&&v;)w!==0&&(T===0||!v||y.z<=v.z)?(_=y,y=y.nextZ,w--):(_=v,v=v.nextZ,T--),S?S.nextZ=_:g=_,_.prevZ=S,S=_;y=v}S.nextZ=null,O*=2}while(R>1)})(f)})(r,i,n,s);let o,c,l=r;for(;r.prev!==r.next;)if(o=r.prev,c=r.next,s?vd(r,i,n,s):gd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),cr(r),r=c.next,l=c.next;else if((r=c)===l){a?a===1?or(r=_d(qi(r),e,t),e,t,i,n,s,2):a===2&&yd(r,e,t,i,n,s):or(qi(r),e,t,i,n,s,1);break}}function gd(r){let e=r.prev,t=r,i=r.next;if($e(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,u=n>s?n>a?n:a:s>a?s:a,p=o>c?o>l?o:l:c>l?c:l,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&yn(n,o,s,c,a,l,f.x,f.y)&&$e(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function vd(r,e,t,i){let n=r.prev,s=r,a=r.next;if($e(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,d=s.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,f=h<d?h<u?h:u:d<u?d:u,g=o>c?o>l?o:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,y=ho(p,f,e,t,i),v=ho(g,m,e,t,i),_=r.prevZ,S=r.nextZ;for(;_&&_.z>=y&&S&&S.z<=v;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==n&&_!==a&&yn(o,h,c,d,l,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==n&&S!==a&&yn(o,h,c,d,l,u,S.x,S.y)&&$e(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=y;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==n&&_!==a&&yn(o,h,c,d,l,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==n&&S!==a&&yn(o,h,c,d,l,u,S.x,S.y)&&$e(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function _d(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!zs(n,s)&&Kc(n,i,i.next,s)&&lr(n,s)&&lr(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),cr(i),cr(i.next),i=r=s),i=i.next}while(i!==r);return qi(i)}function yd(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sd(a,o)){let c=Qc(a,o);return a=qi(a,a.next),c=qi(c,c.next),or(a,e,t,i,n,s,0),void or(c,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function xd(r,e){return r.x-e.x}function Md(r,e){let t=(function(n,s){let a,o=s,c=-1/0,l=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=l&&m>c&&(c=m,a=o.x<o.next.x?o:o.next,m===l))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,g=1/0;o=a;do l>=o.x&&o.x>=u&&l!==o.x&&yn(h<p?l:c,h,u,p,h<p?c:l,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(l-o.x),lr(o,n)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&bd(a,o)))&&(a=o,g=f)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=Qc(t,r);return qi(i,i.next),qi(t,t.next)}function bd(r,e){return $e(r.prev,r,e.prev)<0&&$e(e.next,r,r.next)<0}function ho(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Ed(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function yn(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function Sd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Kc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(lr(r,e)&&lr(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&($e(r.prev,r,e.prev)||$e(r,e.prev,e))||zs(r,e)&&$e(r.prev,r,r.next)>0&&$e(e.prev,e,e.next)>0)}function $e(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function zs(r,e){return r.x===e.x&&r.y===e.y}function Kc(r,e,t,i){let n=ns($e(r,e,t)),s=ns($e(r,e,i)),a=ns($e(t,i,r)),o=ns($e(t,i,e));return n!==s&&a!==o||!(n!==0||!is(r,t,e))||!(s!==0||!is(r,i,e))||!(a!==0||!is(t,r,i))||!(o!==0||!is(t,e,i))}function is(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ns(r){return r>0?1:r<0?-1:0}function lr(r,e){return $e(r.prev,r,r.next)<0?$e(r,e,r.next)>=0&&$e(r,r.prev,e)>=0:$e(r,e,r.prev)<0||$e(r,r.next,e)<0}function Qc(r,e){let t=new uo(r.i,r.x,r.y),i=new uo(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Mc(r,e,t,i){let n=new uo(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function cr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function uo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var bi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];bc(e),Ec(i,e);let a=e.length;t.forEach(bc);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Ec(i,t[c]);let o=fd(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function bc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Ec(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var po=class r extends Qe{constructor(e=new Us([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:wd,_,S,R,w,T,O=!1;y&&(_=y.getSpacedPoints(h),O=!0,u=!1,S=y.computeFrenetFrames(h,!1),R=new E,w=new E,T=new E),u||(m=0,p=0,f=0,g=0);let L=o.extractPoints(l),B=L.shape,Z=L.holes;if(!bi.isClockWise(B)){B=B.reverse();for(let I=0,D=Z.length;I<D;I++){let H=Z[I];bi.isClockWise(H)&&(Z[I]=H.reverse())}}let C=bi.triangulateShape(B,Z),W=B;for(let I=0,D=Z.length;I<D;I++){let H=Z[I];B=B.concat(H)}function X(I,D,H){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(D,H)}let ae=B.length,pe=C.length;function ie(I,D,H){let $,j,x,ne=I.x-D.x,z=I.y-D.y,k=H.x-I.x,re=H.y-I.y,ue=ne*ne+z*z,fe=ne*re-z*k;if(Math.abs(fe)>Number.EPSILON){let ge=Math.sqrt(ue),we=Math.sqrt(k*k+re*re),ve=D.x-z/ge,_e=D.y+ne/ge,Pe=((H.x-re/we-ve)*re-(H.y+k/we-_e)*k)/(ne*re-z*k);$=ve+ne*Pe-I.x,j=_e+z*Pe-I.y;let nt=$*$+j*j;if(nt<=2)return new oe($,j);x=Math.sqrt(nt/2)}else{let ge=!1;ne>Number.EPSILON?k>Number.EPSILON&&(ge=!0):ne<-Number.EPSILON?k<-Number.EPSILON&&(ge=!0):Math.sign(z)===Math.sign(re)&&(ge=!0),ge?($=-z,j=ne,x=Math.sqrt(ue)):($=ne,j=z,x=Math.sqrt(ue/2))}return new oe($/x,j/x)}let J=[];for(let I=0,D=W.length,H=D-1,$=I+1;I<D;I++,H++,$++)H===D&&(H=0),$===D&&($=0),J[I]=ie(W[I],W[H],W[$]);let te=[],F,K=J.concat();for(let I=0,D=Z.length;I<D;I++){let H=Z[I];F=[];for(let $=0,j=H.length,x=j-1,ne=$+1;$<j;$++,x++,ne++)x===j&&(x=0),ne===j&&(ne=0),F[$]=ie(H[$],H[x],H[ne]);te.push(F),K=K.concat(F)}for(let I=0;I<m;I++){let D=I/m,H=p*Math.cos(D*Math.PI/2),$=f*Math.sin(D*Math.PI/2)+g;for(let j=0,x=W.length;j<x;j++){let ne=X(W[j],J[j],$);M(ne.x,ne.y,-H)}for(let j=0,x=Z.length;j<x;j++){let ne=Z[j];F=te[j];for(let z=0,k=ne.length;z<k;z++){let re=X(ne[z],F[z],$);M(re.x,re.y,-H)}}}let he=f+g;for(let I=0;I<ae;I++){let D=u?X(B[I],K[I],he):B[I];O?(w.copy(S.normals[0]).multiplyScalar(D.x),R.copy(S.binormals[0]).multiplyScalar(D.y),T.copy(_[0]).add(w).add(R),M(T.x,T.y,T.z)):M(D.x,D.y,0)}for(let I=1;I<=h;I++)for(let D=0;D<ae;D++){let H=u?X(B[D],K[D],he):B[D];O?(w.copy(S.normals[I]).multiplyScalar(H.x),R.copy(S.binormals[I]).multiplyScalar(H.y),T.copy(_[I]).add(w).add(R),M(T.x,T.y,T.z)):M(H.x,H.y,d/h*I)}for(let I=m-1;I>=0;I--){let D=I/m,H=p*Math.cos(D*Math.PI/2),$=f*Math.sin(D*Math.PI/2)+g;for(let j=0,x=W.length;j<x;j++){let ne=X(W[j],J[j],$);M(ne.x,ne.y,d+H)}for(let j=0,x=Z.length;j<x;j++){let ne=Z[j];F=te[j];for(let z=0,k=ne.length;z<k;z++){let re=X(ne[z],F[z],$);O?M(re.x,re.y+_[h-1].y,_[h-1].x+H):M(re.x,re.y,d+H)}}}function b(I,D){let H=I.length;for(;--H>=0;){let $=H,j=H-1;j<0&&(j=I.length-1);for(let x=0,ne=h+2*m;x<ne;x++){let z=ae*x,k=ae*(x+1);Y(D+$+z,D+j+z,D+j+k,D+$+k)}}}function M(I,D,H){c.push(I),c.push(D),c.push(H)}function U(I,D,H){P(I),P(D),P(H);let $=n.length/3,j=v.generateTopUV(i,n,$-3,$-2,$-1);G(j[0]),G(j[1]),G(j[2])}function Y(I,D,H,$){P(I),P(D),P($),P(D),P(H),P($);let j=n.length/3,x=v.generateSideWallUV(i,n,j-6,j-3,j-2,j-1);G(x[0]),G(x[1]),G(x[3]),G(x[1]),G(x[2]),G(x[3])}function P(I){n.push(c[3*I+0]),n.push(c[3*I+1]),n.push(c[3*I+2])}function G(I){s.push(I.x),s.push(I.y)}(function(){let I=n.length/3;if(u){let D=0,H=ae*D;for(let $=0;$<pe;$++){let j=C[$];U(j[2]+H,j[1]+H,j[0]+H)}D=h+2*m,H=ae*D;for(let $=0;$<pe;$++){let j=C[$];U(j[0]+H,j[1]+H,j[2]+H)}}else{for(let D=0;D<pe;D++){let H=C[D];U(H[2],H[1],H[0])}for(let D=0;D<pe;D++){let H=C[D];U(H[0]+ae*h,H[1]+ae*h,H[2]+ae*h)}}i.addGroup(I,n.length/3-I,0)})(),(function(){let I=n.length/3,D=0;b(W,D),D+=W.length;for(let H=0,$=Z.length;H<$;H++){let j=Z[H];b(j,D),D+=j.length}i.addGroup(I,n.length/3-I,1)})()}this.setAttribute("position",new Te(n,3)),this.setAttribute("uv",new Te(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Ls[n.type]().fromJSON(n)),new r(i,e.options)}},wd={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],h=e[3*n+1];return[new oe(s,a),new oe(o,c),new oe(l,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],f=e[3*n+2],g=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new oe(a,1-c),new oe(l,1-d),new oe(u,1-f),new oe(g,1-y)]:[new oe(o,1-c),new oe(h,1-d),new oe(p,1-f),new oe(m,1-y)]}},mo=class r extends ji{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},pi=class r extends ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},hr=class r extends Qe{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new E,f=new oe;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let y=s+m/i*a;p.x=d*Math.cos(y),p.y=d*Math.sin(y),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<n;g++){let m=g*(i+1);for(let y=0;y<i;y++){let v=y+m,_=v,S=v+i+1,R=v+i+2,w=v+1;o.push(_,S,w),o.push(S,R,w)}}this.setIndex(o),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fo=class r extends Qe{constructor(e=new Us([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;bi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=f.length;m<y;m++){let v=f[m];bi.isClockWise(v)===!0&&(f[m]=v.reverse())}let g=bi.triangulateShape(p,f);for(let m=0,y=f.length;m<y;m++){let v=f[m];p=p.concat(v)}for(let m=0,y=p.length;m<y;m++){let v=p[m];n.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let m=0,y=g.length;m<y;m++){let v=g[m],_=v[0]+d,S=v[1]+d,R=v[2]+d;i.push(_,S,R),c+=3}}this.setIndex(i),this.setAttribute("position",new Te(n,3)),this.setAttribute("normal",new Te(s,3)),this.setAttribute("uv",new Te(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},St=class r extends Qe{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new E,u=new E,p=[],f=[],g=[],m=[];for(let y=0;y<=i;y++){let v=[],_=y/i,S=0;y===0&&a===0?S=.5/t:y===i&&c===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){let w=R/t;d.x=-e*Math.cos(n+w*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(n+w*s)*Math.sin(a+_*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(w+S,1-_),v.push(l++)}h.push(v)}for(let y=0;y<i;y++)for(let v=0;v<t;v++){let _=h[y][v+1],S=h[y][v],R=h[y+1][v],w=h[y+1][v+1];(y!==0||a>0)&&p.push(_,S,w),(y!==i-1||c<Math.PI)&&p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(g,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},go=class r extends ji{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Nt=class r extends Qe{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new E,d=new E,u=new E;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let g=f/n*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(f/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let g=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,y=(n+1)*(p-1)+f,v=(n+1)*p+f;a.push(g,m,v),a.push(m,y,v)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},vo=class r extends Qe{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],d=new E,u=new E,p=new E,f=new E,g=new E,m=new E,y=new E;for(let _=0;_<=i;++_){let S=_/i*s*Math.PI*2;v(S,s,a,e,p),v(S+.01,s,a,e,f),m.subVectors(f,p),y.addVectors(f,p),g.crossVectors(m,y),y.crossVectors(g,m),g.normalize(),y.normalize();for(let R=0;R<=n;++R){let w=R/n*Math.PI*2,T=-t*Math.cos(w),O=t*Math.sin(w);d.x=p.x+(T*y.x+O*g.x),d.y=p.y+(T*y.y+O*g.y),d.z=p.z+(T*y.z+O*g.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),l.push(u.x,u.y,u.z),h.push(_/i),h.push(R/n)}}for(let _=1;_<=i;_++)for(let S=1;S<=n;S++){let R=(n+1)*(_-1)+(S-1),w=(n+1)*_+(S-1),T=(n+1)*_+S,O=(n+1)*(_-1)+S;o.push(R,w,O),o.push(w,T,O)}function v(_,S,R,w,T){let O=Math.cos(_),L=Math.sin(_),B=R/S*_,Z=Math.cos(B);T.x=w*(2+Z)*.5*O,T.y=w*(2+Z)*L*.5,T.z=w*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},_o=class r extends Qe{constructor(e=new Cs(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,c=new E,l=new oe,h=new E,d=[],u=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let y=a.normals[m],v=a.binormals[m];for(let _=0;_<=n;_++){let S=_/n*Math.PI*2,R=Math.sin(S),w=-Math.cos(S);c.x=w*y.x+R*v.x,c.y=w*y.y+R*v.y,c.z=w*y.z+R*v.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=n;y++)l.x=m/t,l.y=y/n,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=n;y++){let v=(n+1)*(m-1)+(y-1),_=(n+1)*m+(y-1),S=(n+1)*m+y,R=(n+1)*(m-1)+y;f.push(v,_,R),f.push(_,S,R)}})()})(),this.setIndex(f),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ls[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},yo=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new E,s=new E;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),y=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),Sc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Sc(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Te(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Sc(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Zp=Object.freeze({__proto__:null,BoxGeometry:me,CapsuleGeometry:ar,CircleGeometry:di,ConeGeometry:Je,CylinderGeometry:ye,DodecahedronGeometry:_t,EdgesGeometry:co,ExtrudeGeometry:po,IcosahedronGeometry:mo,LatheGeometry:Is,OctahedronGeometry:pi,PlaneGeometry:Ms,PolyhedronGeometry:ji,RingGeometry:hr,ShapeGeometry:fo,SphereGeometry:St,TetrahedronGeometry:go,TorusGeometry:Nt,TorusKnotGeometry:vo,TubeGeometry:_o,WireframeGeometry:yo});var Qt=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function rs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Td(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Pn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends Pn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:s=e,o=2*t-i;break;case Il:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ll:a=e,c=2*i-t;break;case Il:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),g=f*f,m=g*f,y=-u*m+2*u*g-u*f,v=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*f+1,_=(-1-p)*m+(1.5+p)*g+.5*f,S=p*m-p*g;for(let R=0;R!==o;++R)s[R]=y*a[h+R]+v*a[l+R]+_*a[c+R]+S*a[d+R];return s}},Mo=class extends Pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}},bo=class extends Pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Xt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case os:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return os;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Td(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===na,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Xt.prototype.TimeBufferType=Float32Array,Xt.prototype.ValueBufferType=Float32Array,Xt.prototype.DefaultInterpolation=os;var Oi=class extends Xt{};Oi.prototype.ValueTypeName="bool",Oi.prototype.ValueBufferType=Array,Oi.prototype.DefaultInterpolation=as,Oi.prototype.InterpolantFactoryMethodLinear=void 0,Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Xt{};Eo.prototype.ValueTypeName="color";var So=class extends Xt{};So.prototype.ValueTypeName="number";var wo=class extends Pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)Zt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Qn=class extends Xt{InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Qn.prototype.ValueTypeName="quaternion",Qn.prototype.DefaultInterpolation=os,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Xt{};Bi.prototype.ValueTypeName="string",Bi.prototype.ValueBufferType=Array,Bi.prototype.DefaultInterpolation=as,Bi.prototype.InterpolantFactoryMethodLinear=void 0,Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Xt{};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,i){let n=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],f=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Ad=new Ao,Ro=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ln=class extends ur{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pa=new Le,wc=new E,Tc=new E,Ds=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rn,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tc),t.updateMatrixWorld(),Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ac=new Le,qn=new E,La=new E,Co=class extends Ds{constructor(){super(new lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),qn.setFromMatrixPosition(e.matrixWorld),i.position.copy(qn),La.copy(i.position),La.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(La),i.updateMatrixWorld(),n.makeTranslation(-qn.x,-qn.y,-qn.z),Ac.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac)}},Ns=class extends ur{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Co}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Po=class extends Ds{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Po}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jp=new Le,Kp=new Le,Qp=new Le;var In=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Rc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Rc(){return(typeof performance>"u"?Date:performance).now()}var em=new E,tm=new Zt,im=new E,nm=new E;var rm=new E,sm=new Zt,am=new E,om=new E;var Bo="\\[\\]\\.:\\/",Rd=new RegExp("["+Bo+"]","g"),Ia="[^"+Bo+"]",Cd="[^"+Bo.replace("\\.","")+"]",Pd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ia)+/(WCOD+)?/.source.replace("WCOD",Cd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ia)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ia)+"$"),Ld=["material","materials","bones","map"],je=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(e){let t=Pd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Ld.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=class{constructor(r,e,t){let i=t||je.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray],je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lm=new Float32Array(1);var Os=class{constructor(e,t,i=0,n=1/0){this.ray=new Vi(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Lo(e,this,i,t),i.sort(Cc),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)Lo(e[n],this,i,t);return i.sort(Cc),i}};function Cc(r,e){return r.distance-e.distance}function Lo(r,e,t,i){if(r.layers.test(e.layers)&&r.raycast(e,t),i===!0){let n=r.children;for(let s=0,a=n.length;s<a;s++)Lo(n[s],e,t,!0)}}var cm=new oe;var hm=new E,um=new E;var dm=new E;var pm=new E,mm=new Le,fm=new Le;var gm=new E,vm=new Ee,_m=new Ee;var ym=new E,xm=new E,Mm=new E;var bm=new E,Em=new nr;var Sm=new Jt;var wm=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function eh(r,e,t){let i=r.find(n=>n.id===e);return i?i.hex||i.color:t}var Id={top:{id:"top_tee_amber",color:"#e88b38",accent:"#fff3d6"},bottom:{id:"bot_shorts_khaki",color:"#b59563"},shoes:{id:"shoe_boots_brown",color:"#6e472b"},hat:{id:"hat_none",color:null},back:{id:"back_none",color:null}};function pr(r,e){let t=Ci[r]||[];return t.find(i=>i.id===e)||t[0]||Id[r]}function Ae(r,e=.72,t=.06,i={}){return new Qt({color:new Ee(r),roughness:e,metalness:t,flatShading:!0,...i})}function Ud(r,e,t){let i=new ke,n=Ae(e,.62,.08),s=Ae(new Ee(e).multiplyScalar(.84).getStyle(),.68,.06),a=new N(new _t(.228,0),n);a.scale.set(1.02,.88,1.06),a.position.set(0,.065,-.025),a.castShadow=!0,i.add(a);let o=new N(new ye(.195,.215,.2,6),s);o.position.set(0,-.03,-.065),o.rotation.x=.14,o.castShadow=!0,i.add(o);let c=(l,h,d,u,p,f,g=-.04,m=Math.PI*1.05,y=.18)=>{for(let v=0;v<l;v++){let _=l===1?.5:v/(l-1),S=Math.PI-m/2+_*m,R=Math.sin(S)*f,w=Math.cos(S)*f+g,T=new N(new ye(h,d,u,5),v%2===0?n:s);T.position.set(R,p,w),T.rotation.x=Math.cos(S)*-y,T.rotation.z=Math.sin(S)*-y,T.castShadow=!0,i.add(T)}};if(r==="hush_cut"){c(7,.068,.03,.38,-.15,.21,-.03,Math.PI*1.08,.22);for(let l of[-1,1]){let h=new N(new ye(.052,.024,.3,5),n);h.position.set(l*.205,-.07,.065),h.rotation.z=l*.18,h.rotation.x=.08,i.add(h)}for(let l=-2;l<=2;l++){let h=new N(new Je(.04,.15,4),n);h.position.set(l*.052,.13-Math.abs(l)*.01,.2-Math.abs(l)*.018),h.rotation.x=Math.PI*.78,h.rotation.z=-l*.12,i.add(h)}}else if(r==="butterfly_cut"){c(8,.075,.035,.52,-.22,.22,-.04,Math.PI*1.12,.26);for(let l of[-1,1]){let h=new N(new _t(.085,0),n);h.scale.set(.8,1.4,.9),h.position.set(l*.225,-.02,.04),h.rotation.z=-l*.32,i.add(h);let d=new N(new ye(.055,.028,.36,5),s);d.position.set(l*.24,-.22,.01),d.rotation.z=-l*.22,i.add(d);let u=new N(new Je(.046,.16,4),n);u.position.set(l*.095,.125,.195),u.rotation.x=Math.PI*.76,u.rotation.z=l*.45,i.add(u)}}else if(r==="french_bob"){c(7,.072,.052,.24,-.07,.215,-.02,Math.PI*1.1,.14);for(let h of[-1,1]){let d=new N(new _t(.092,0),n);d.scale.set(.9,1.3,.95),d.position.set(h*.21,-.05,.035),i.add(d)}let l=new N(new ye(.048,.048,.22,5),n);l.rotation.z=Math.PI/2,l.position.set(0,.14,.195),i.add(l)}else if(r==="high_bun"){let l=new N(new _t(.135,0),n);l.position.set(0,.29,-.06),l.castShadow=!0,i.add(l);let h=new N(new Nt(.1,.02,5,10),Ae("#e85d5d",.5));h.rotation.x=Math.PI/2,h.position.set(0,.215,-.055),i.add(h);for(let d of[-1,1]){let u=new N(new Je(.03,.14,4),n);u.position.set(d*.19,.01,.09),u.rotation.x=Math.PI*.92,i.add(u)}}else if(r==="sleek_bob"){c(8,.068,.068,.26,-.08,.215,-.02,Math.PI*1.12,.06);for(let h of[-1,1]){let d=new N(new me(.075,.24,.13),n);d.position.set(h*.205,-.05,.04),i.add(d)}let l=new N(new me(.28,.075,.085),n);l.position.set(0,.145,.195),l.rotation.x=-.22,i.add(l)}else if(r==="textured_fringe"){let l=new N(new _t(.235,0),n);l.scale.set(1.04,.72,1.08),l.position.set(0,.135,-.01),l.castShadow=!0,i.add(l);for(let h=-2;h<=2;h++){let d=new N(new Je(.052,.16,4),h%2===0?n:s);d.position.set(h*.055,.145-Math.abs(h)*.008,.205-Math.abs(h)*.018),d.rotation.x=Math.PI*.74,d.rotation.z=-h*.16,i.add(d)}}else if(r==="comma_curtain"){let l=new N(new _t(.23,0),n);l.scale.set(1.06,.68,1.05),l.position.set(0,.135,-.015),i.add(l);for(let h of[-1,1]){let d=new N(new Je(.058,.17,4),n);d.position.set(h*.082,.14,.2),d.rotation.x=Math.PI*.74,d.rotation.z=h*.48,i.add(d)}}else if(r==="soft_mullet"){let l=new N(new _t(.23,0),n);l.scale.set(1.04,.7,1.05),l.position.set(0,.13,-.01),i.add(l),c(5,.058,.025,.28,-.15,.2,-.04,Math.PI*.8,.36);for(let h=-1;h<=1;h++){let d=new N(new Je(.046,.14,4),n);d.position.set(h*.06,.15,.2-Math.abs(h)*.012),d.rotation.x=Math.PI*.75,i.add(d)}}else{let l=new N(new ye(.2,.22,.12,7),n);l.position.set(0,.18,-.01),i.add(l)}return i}function Dd(r){let e=new ke;if(!r||!r.color)return e;if(r.id==="hat_straw"){let t=Ae(r.color,.85),i=new N(new ye(.36,.39,.028,12),t);i.position.y=.17,e.add(i);let n=new N(new ye(.18,.22,.15,10),t);n.position.y=.25,e.add(n);let s=new N(new ye(.215,.222,.045,10),Ae(r.accent||"#b84339",.55));s.position.y=.2,e.add(s)}else if(r.id==="hat_beanie"){let t=Ae(r.color,.88),i=new N(new St(.225,10,7,0,Math.PI*2,0,Math.PI*.55),t);i.position.y=.07,e.add(i);let n=new N(new Nt(.21,.04,6,12),t);n.rotation.x=Math.PI/2,n.position.y=.115,e.add(n);let s=new N(new _t(.06,0),Ae("#f5efe6",.88));s.position.y=.31,e.add(s)}else if(r.id==="hat_explorer"){let t=Ae(r.color,.62,.1),i=new N(new ye(.33,.35,.025,12),t);i.position.y=.165,e.add(i);let n=new N(new ye(.17,.22,.16,10),t);n.position.y=.25,e.add(n);let s=new N(new ye(.215,.222,.038,10),Ae("#2a2420",.5));s.position.y=.195,e.add(s);let a=new N(new me(.05,.045,.03),Ae("#f5c451",.28,.78));a.position.set(.15,.195,.15),a.rotation.y=Math.PI*.25,e.add(a)}else if(r.id==="hat_crown"){let t=Ae(r.color,.25,.82),i=new N(new ye(.13,.115,.08,7),t);i.position.y=.26,e.add(i);for(let s=0;s<5;s++){let a=s/5*Math.PI*2,o=new N(new Je(.03,.085,4),t);o.position.set(Math.cos(a)*.11,.32,Math.sin(a)*.11),e.add(o)}let n=new N(new pi(.032),Ae(r.accent||"#ef4444",.15,.25));n.position.set(0,.27,.12),e.add(n)}return e}function Nd(r,e){let t=new ke;if(!r||!r.color)return t;let i=e?-.17:-.19;if(r.id==="back_cape_sunset"){let n=Ae(r.color,.72),s=new N(new me(.42,.78,.035),n);s.position.set(0,-.05,i-.02),s.rotation.x=.14,s.castShadow=!0,t.add(s);let a=new N(new me(.44,.06,.042),Ae(r.accent||"#f7c873",.38,.5));a.position.set(0,-.42,i-.07),a.rotation.x=.14,t.add(a)}else{let n=r.id==="back_pack_tech",s=Ae(r.color,n?.48:.74,n?.25:.06),a=n?Ae(r.accent||"#38bdf8",.25,.5,{emissive:new Ee(r.accent||"#38bdf8"),emissiveIntensity:.45}):Ae(r.accent||"#d4b483",.75),o=new N(new me(.32,.42,.17),s);o.position.set(0,.02,i),o.castShadow=!0,t.add(o);let c=new N(new me(.24,.15,.065),a);c.position.set(0,-.08,i-.09),t.add(c);let l=new N(new ye(.068,.068,.38,8),Ae(r.accent||"#d4b483",.82));l.rotation.z=Math.PI/2,l.position.set(0,.26,i+.01),l.castShadow=!0,t.add(l);for(let h of[-.11,.11]){let d=new N(new me(.042,.38,.22),Ae("#5a3b24",.7));d.position.set(h,.06,-.02),t.add(d);let u=new N(new me(.046,.04,.03),Ae("#f5c451",.25,.8));u.position.set(h,.12,.1),t.add(u)}}return t}function Od(r,e){let t=new ke,i=e?.185:.245,n=e?.132:.185,s=e?.19:.192,a=Ae(r.color,.7),o=Ae(r.accent||"#ffffff",.62),c=Ae("#f5c451",.28,.78),l=Ae("#232830",.55),h=new N(new ye(i,n,.3,8),a);h.position.y=1.47,h.scale.set(1,1,.76),h.castShadow=!0,t.add(h);let d=new N(new ye(n,s,.24,8),a);if(d.position.y=1.2,d.scale.set(1,1,.8),d.castShadow=!0,t.add(d),e){let u=new N(new _t(.11,0),a);u.scale.set(1.35,.72,.78),u.position.set(0,1.46,.085),t.add(u)}else{let u=new N(new me(.38,.17,.18),a);u.position.set(0,1.5,.055),t.add(u)}if(r.id==="top_tee_amber"){let u=new N(new Nt(.115,.032,6,10),Ae("#d9483b",.68));u.rotation.x=Math.PI/2+.18,u.position.set(0,1.61,.02),t.add(u);let p=new N(new Je(.065,.16,4),Ae("#d9483b",.68));p.rotation.x=Math.PI,p.position.set(0,1.5,.145),t.add(p);let f=new N(new ye(s*.98,s*1.18,.16,8),a);f.scale.set(1,1,.82),f.position.y=1.02,t.add(f)}else if(r.id==="top_vest_olive"){let u=new N(new ye(.105,.135,.09,8),Ae("#f0eadc",.72));u.position.y=1.63,t.add(u);let p=new N(new me(.02,.48,.03),Ae("#c2c7ce",.3,.8));p.position.set(0,1.36,e?.155:.168),t.add(p);for(let f of[-.095,.095]){let g=new N(new me(.085,.09,.045),o);g.position.set(f,1.44,.15),t.add(g);let m=new N(new me(.095,.105,.048),o);m.position.set(f,1.24,.148),t.add(m)}}else if(r.id==="top_hoodie_sky"){let u=new N(new Nt(.14,.06,6,10),a);u.rotation.x=Math.PI/2-.35,u.position.set(0,1.62,-.055),t.add(u);let p=new N(new me(.24,.13,.055),o);p.position.set(0,1.21,.15),t.add(p);for(let f of[-.045,.045]){let g=new N(new ye(.01,.01,.14,5),o);g.position.set(f,1.49,.165),t.add(g)}}else if(r.id==="top_shirt_coral"){let u=new N(new me(.11,.26,.04),Ae("#ffffff",.72));u.position.set(0,1.49,.145),t.add(u);for(let p of[-1,1]){let f=new N(new me(.065,.2,.038),a);f.position.set(p*.072,1.52,.158),f.rotation.z=p*.24,t.add(f)}for(let p=0;p<3;p++){let f=new N(new ye(.014,.014,.018,6),Ae("#8c5e35",.6));f.rotation.x=Math.PI/2,f.position.set(.02,1.36-p*.09,.165),t.add(f)}}else if(r.id==="top_jacket_noir"){let u=Ae(r.accent||"#5eead4",.25,.3,{emissive:new Ee(r.accent||"#5eead4"),emissiveIntensity:.7}),p=new N(new ye(.125,.145,.11,10,1,!0),l);p.position.y=1.65,t.add(p);let f=new N(new Nt(.132,.013,5,10),u);f.rotation.x=Math.PI/2,f.position.y=1.7,t.add(f);let g=new N(new me(.02,.48,.035),u);g.position.set(.03,1.36,.16),g.rotation.z=-.14,t.add(g);for(let m of[-1,1]){let y=new N(new me(.11,.05,.16),l);y.position.set(m*(i+.02),1.58,0),y.rotation.z=-m*.25,t.add(y)}}else if(r.id==="top_chef_white"){let u=new N(new ye(.11,.13,.095,10),a);u.position.y=1.64,t.add(u);let p=new N(new Nt(.115,.028,6,10),o);p.rotation.x=Math.PI/2+.12,p.position.set(0,1.61,.02),t.add(p);for(let f of[-.06,.06])for(let g=0;g<3;g++){let m=new N(new pi(.016),l);m.position.set(f,1.46-g*.105,.16),t.add(m)}}else if(r.id==="top_royal_gold"){for(let f of[-1,1]){let g=new N(new me(.13,.045,.15),c);g.position.set(f*(i+.015),1.6,0),g.rotation.z=-f*.18,t.add(g)}let u=new N(new me(.06,.52,.04),c);u.position.set(0,1.38,.155),u.rotation.z=.42,t.add(u);let p=new N(new ye(s*1,s*1.2,.24,8,1,!1,Math.PI*.55,Math.PI*.9),a);p.position.set(0,.98,-.02),t.add(p)}return{group:t,mainM:a}}function mr(r={}){let e={...kn,...r},t=e.gender==="female",i=Ae(eh(Tr,e.skin,"#e8b48a"),.65,.04),n=eh(Ar,e.hairColor,"#4a3123"),s=pr("top",e.top),a=pr("bottom",e.bottom),o=pr("shoes",e.shoes),c=pr("hat",e.hat),l=pr("back",e.back),h=Ae(a.color,.76),d=Ae(o.color,.58,.1),u=Ae("#5a3b24",.62,.1),p=Ae("#f5c451",.25,.8),f=new ke,g=new ke;f.add(g);let m=new N(new di(.42,16),new Et({color:1054752,transparent:!0,opacity:.28,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.02,f.add(m);let{group:y,mainM:v}=Od(s,t);g.add(y);let _=t?.195:.205,S=new N(new ye(_,_,.06,8),u);S.scale.set(1,1,.82),S.position.y=1.09,g.add(S);let R=new N(new me(.072,.065,.032),p);R.position.set(0,1.09,.165),g.add(R);let w=new N(new me(.075,.095,.085),u);if(w.position.set(t?-.19:-.21,1.06,.03),g.add(w),a.id==="bot_skirt_cream"){let M=new N(new ye(.185,.34,.34,10),h);M.scale.set(1,1,.86),M.position.y=.9,M.castShadow=!0,g.add(M)}else{let M=new N(new ye(_*.96,_*.92,.16,8),h);M.scale.set(1,1,.82),M.position.y=1,g.add(M)}let T=Nd(l,t);T.position.y=1.38,g.add(T);let O=new N(new ye(t?.056:.074,t?.07:.09,.15,6),i);O.position.y=1.68,g.add(O);let L=new ke;L.position.y=1.91,g.add(L);let B=new N(new ye(t?.155:.168,t?.165:.178,.17,6),i);B.scale.set(.92,1,1.06),B.position.y=.05,B.castShadow=!0,L.add(B);let Z=new N(new ye(t?.165:.178,t?.068:.095,.16,6),i);if(Z.scale.set(.9,1,1.04),Z.position.y=-.105,Z.castShadow=!0,L.add(Z),!t){let M=new N(new me(.155,.07,.14),i);M.position.set(0,-.15,.035),L.add(M);let U=new N(new me(.22,.035,.06),i);U.position.set(0,.045,.155),L.add(U)}for(let M of[-1,1]){let U=new N(new ye(.035,.028,.075,5),i);U.position.set(M*(t?.162:.174),-.015,0),U.rotation.z=M*.15,L.add(U)}let C=new N(new Je(.032,.095,4),i);C.rotation.x=Math.PI*.36,C.position.set(0,-.025,.188),C.castShadow=!0,L.add(C),L.add(Ud(e.hairStyle,n,t)),L.add(Dd(c));let W=["top_hoodie_sky","top_jacket_noir","top_chef_white","top_royal_gold"].includes(s.id),X=t?.225:.285;function ae(M){let U=new ke;U.position.set(M*X,1.56,0),U.rotation.z=M*.16;let Y=t?.055:.072,P=t?.044:.056,G=t?.034:.044,I=new N(new ye(Y,P*1.12,.27,7),v);if(I.position.y=-.135,I.castShadow=!0,U.add(I),!W){let $=new N(new ye(P*1.24,P*1.2,.045,7),v);$.position.y=-.25,U.add($)}let D=new N(new ye(P,G,.26,7),W?v:i);D.position.y=-.39,D.castShadow=!0,U.add(D);let H=new N(new me(G*1.5,.085,G*1.8),i);return H.position.y=-.55,U.add(H),U}let pe=ae(-1),ie=ae(1);g.add(pe,ie);let J=a.id==="bot_shorts_khaki",te=a.id==="bot_skirt_cream",F=t?.1:.115;function K(M){let U=new ke;U.position.set(M*F,.94,0);let Y=t?.084:.094,P=t?.062:.072,G=t?.048:.056,I=new N(new ye(Y,P,.38,8),te?i:h);if(I.position.y=-.19,I.castShadow=!0,U.add(I),a.id==="bot_cargo_charcoal"||a.id==="bot_jeans_denim"){let j=new N(new me(.045,.13,.095),Ae(a.color,.8));j.position.set(M*(Y*.92),-.18,0),U.add(j)}else if(a.id==="bot_pants_forest"){let j=new N(new me(.1,.08,.04),u);j.position.set(0,-.38,P*.9),U.add(j)}else if(a.id==="bot_pants_royal"){let j=new N(new me(.02,.72,.025),p);j.position.set(M*(Y*.92),-.38,0),U.add(j)}let D=J?i:te?Ae("#f8fafc",.78):h,H=new N(new ye(P*1.04,G,.4,8),D);H.position.y=-.58,H.castShadow=!0,U.add(H);let $=new ke;if($.position.set(0,-.84,.03),o.id==="shoe_sandal_tan"){let j=new N(new me(.115,.035,.22),d);j.position.y=-.05,$.add(j);let x=new N(new me(.1,.05,.18),i);$.add(x);let ne=new N(new me(.11,.025,.05),d);ne.position.set(0,.025,.03),$.add(ne)}else if(o.id==="shoe_neon_runner"){let j=new N(new me(.125,.09,.24),d);$.add(j);let x=new N(new me(.135,.035,.255),Ae("#38bdf8",.25,.3,{emissive:new Ee("#38bdf8"),emissiveIntensity:.7}));x.position.y=-.05,$.add(x)}else if(o.id==="shoe_sneaker_white"){let j=new N(new me(.12,.085,.23),d);$.add(j);let x=new N(new me(.13,.035,.24),Ae("#cbd5e1",.72));x.position.y=-.05,$.add(x)}else{let j=new N(new ye(G*1.25,G*1.18,.14,7),d);j.position.set(0,.07,-.025),$.add(j);let x=new N(new me(.125,.095,.24),d);x.position.y=-.01,$.add(x);let ne=new N(new me(.136,.04,.255),Ae("#261d17",.85));ne.position.y=-.065,$.add(ne)}return U.add($),U}let he=K(-1),b=K(1);return g.add(he,b),{root:f,bodyPivot:g,headGroup:L,leftArm:pe,rightArm:ie,leftLeg:he,rightLeg:b,walkPhase:0}}function fr(r,e,t,i){if(r)if(t>.12){r.walkPhase+=e*Math.min(13,6+t*1.4);let n=Math.sin(r.walkPhase)*.56;r.leftLeg.rotation.x=n,r.rightLeg.rotation.x=-n,r.leftArm.rotation.x=-n*.72,r.rightArm.rotation.x=n*.72,r.bodyPivot.position.y=Math.abs(Math.sin(r.walkPhase))*.065,r.headGroup.rotation.z=Math.sin(r.walkPhase)*.025}else r.leftLeg.rotation.x*=.82,r.rightLeg.rotation.x*=.82,r.leftArm.rotation.x*=.82,r.rightArm.rotation.x*=.82,r.bodyPivot.position.y=Math.sin(i*2.4)*.018,r.headGroup.rotation.z=Math.sin(i*1.3)*.014}var Dn=[{id:"tent",label:"\u26FA \u6C42\u751F\u5E33\u7BF7",pos:new E(-6.2,0,-5.2),interactPos:new E(-4.6,0,-3.6),radius:3.1},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new E(5.4,0,-3.4),interactPos:new E(2.8,0,-2.8),radius:4.1},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new E(-.6,0,.8),interactPos:new E(-.6,0,2.7),radius:2.7},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new E(-6,0,5.4),interactPos:new E(-3,0,4.4),radius:3.6},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u4EBA",pos:new E(5.2,0,7.6),interactPos:new E(4,0,5.8),radius:3.2}];function Ce(r,e=.8,t=.05){return new Qt({color:r,roughness:e,metalness:t})}function Bd(r,e){let t=rt[r]||rt.chicken,i=new ke,n=Ce(t.bodyColor,.72),s=Ce(t.accentColor,.65),a=Ce(1777192,.2);if(r==="chicken"||r==="duck"){let c=new N(new St(.36,12,10),n);c.scale.set(.95,.9,1.15),c.position.y=.36,c.castShadow=!0,i.add(c);let l=new N(new St(.24,12,10),n);l.position.set(0,.66,.22),i.add(l);let h=new N(r==="duck"?new me(.18,.07,.22):new Je(.07,.16,6),s);if(h.position.set(0,.63,.45),r==="chicken"&&(h.rotation.x=Math.PI/2),i.add(h),r==="chicken"){let d=new N(new me(.06,.12,.16),s);d.position.set(0,.88,.22),i.add(d)}for(let d of[-1,1]){let u=new N(new St(.035,6,6),a);u.position.set(d*.14,.7,.38),i.add(u)}}else{let c=new N(new me(.62,.48,.86),n);c.position.y=.48,c.castShadow=!0,i.add(c);let l=new N(new me(.46,.42,.44),n);l.position.set(0,.66,.54),l.castShadow=!0,i.add(l);let h=new N(new me(.26,.18,.14),s);h.position.set(0,.58,.78),i.add(h);for(let d of[-1,1]){let u=new N(new St(.04,6,6),a);u.position.set(d*.14,.72,.76),i.add(u);let p=new N(new me(.14,.14,.08),s);p.position.set(d*.26,.84,.5),i.add(p);for(let f of[-.26,.26]){let g=new N(new ye(.07,.06,.28,8),s);g.position.set(d*.2,.14,f),i.add(g)}}if(r==="cow"){let d=new N(new me(.64,.22,.3),s);d.position.set(0,.52,-.05),i.add(d)}}let o=t.scale*(e?1:.62);return i.scale.setScalar(o),i}var ks=class{constructor(e,t,i,n={}){this.canvas=e,this.labelsContainer=t,this.store=i,this.callbacks=n,this.mode="island",this.clock=new In,this.elapsed=0,this.playerPos=new E(0,0,3.8),this.playerYaw=Math.PI,this.moveTarget=null,this.pendingZoneInteract=null,this.keys={},this.joy={x:0,y:0},this.camYaw=.22,this.camDist=14.5,this.camHeight=9.2,this.nearbyZoneId=null,this.raycaster=new Os,this.pointer=new oe,this.pointerDownPos=null,this.isDragging=!1,this.plotMeshes=[],this.eggMeshes=[],this.animalActors=[],this.flameParts=[],this.clouds=[],this.zoneLabels={},this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._rebuildPlayer(),this._buildLabels(),this._bindEvents(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new Cn,this.scene.background=new Ee(8964594),this.scene.fog=new ws(10212341,.013),this.camera=new lt(46,window.innerWidth/window.innerHeight,.2,160),this.renderer=new Xi({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Io,this.renderer.toneMapping=dr,this.renderer.toneMappingExposure=1.08}_initLighting(){let e=new Ln(16774885,4945756,.92);this.scene.add(e);let t=new Yi(16773590,1.35);t.position.set(16,24,14),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=2,t.shadow.camera.far=65;let i=18;t.shadow.camera.left=-i,t.shadow.camera.right=i,t.shadow.camera.top=i,t.shadow.camera.bottom=-i,t.shadow.bias=-5e-4,this.scene.add(t),this.fireLight=new Ns(16747579,2.2,9.5),this.fireLight.position.set(-.6,1.3,.8),this.scene.add(this.fireLight)}_buildIslandScene(){this.islandGroup=new ke,this.scene.add(this.islandGroup);let e=new N(new ye(13.2,13.5,.9,14),Ce(6532438,.88));e.position.y=-.45,e.receiveShadow=!0,this.islandGroup.add(e),this.walkPlane=new N(new di(12.2,28),new Et({visible:!1})),this.walkPlane.rotation.x=-Math.PI/2,this.walkPlane.position.y=.01,this.islandGroup.add(this.walkPlane);let t=new N(new ye(13.4,11.2,2.2,14),Ce(9200196,.92));t.position.y=-2,this.islandGroup.add(t);let i=new N(new Je(11.1,8.8,12),Ce(6380902,.94));i.rotation.x=Math.PI,i.position.y=-7.5,this.islandGroup.add(i),[[-4.2,-3.2],[-2.5,-1.6],[-.6,.8],[1.8,-1.2],[3.5,-2.5],[-2.8,3.2],[-4.5,4.4],[1.8,3],[3.8,5.2]].forEach(([a,o],c)=>{let l=new N(new ye(.65+c%2*.15,.72,.08,7),Ce(13221800,.9));l.position.set(a,.02,o),l.receiveShadow=!0,this.islandGroup.add(l)}),this.targetRing=new N(new hr(.28,.45,24),new Et({color:16769126,side:Lc,transparent:!0,opacity:.9})),this.targetRing.rotation.x=-Math.PI/2,this.targetRing.position.y=.06,this.targetRing.visible=!1,this.islandGroup.add(this.targetRing),[[-10.2,-2.2,1.1],[-9.4,-7.2,.95],[-2.2,-9.8,1.15],[2.6,-10.2,.9],[10.4,-5.8,1.05],[10.8,.6,.92],[-10.4,2.4,1],[-1.8,10.2,.95]].forEach(([a,o,c])=>{let l=this._makePineTree();l.position.set(a,0,o),l.scale.setScalar(c),this.islandGroup.add(l)});for(let a=0;a<14;a++){let o=new ke,c=Ce(16777215,.95);for(let d=0;d<3;d++){let u=new N(new St(1.5+d%2*.5,10,8),c);u.position.set((d-1)*1.4,d%2*.4,0),u.scale.set(1.3,.68,1),o.add(u)}let l=a/14*Math.PI*2,h=20+a%3*7;o.position.set(Math.cos(l)*h,-4-a%4*2.2,Math.sin(l)*h),o.userData={angle:l,dist:h,speed:.025+a%3*.01},this.scene.add(o),this.clouds.push(o)}this.zoneHitMeshes=[],this._buildTentZone(),this._buildFarmZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone()}_makePineTree(){let e=new ke,t=new N(new ye(.18,.26,1.1,7),Ce(7358765,.9));t.position.y=.55,t.castShadow=!0,e.add(t);let i=Ce(3046727,.84);for(let n=0;n<3;n++){let s=new N(new Je(1.15-n*.26,1.35,8),i);s.position.y=1.45+n*.78,s.castShadow=!0,e.add(s)}return e}_registerHit(e,t,i={}){e.userData={zoneId:t,...i},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=new ke;e.position.set(-6.2,0,-5.2),e.rotation.y=Math.PI*.25;let t=new N(new me(4.4,.22,4.4),Ce(10909774,.88));t.position.y=.11,t.receiveShadow=!0,e.add(t);let i=new N(new Je(2.25,2.9,6),Ce(16115919,.85));i.position.y=1.65,i.castShadow=!0,i.receiveShadow=!0,e.add(i);let n=new N(new Je(.9,.9,6),Ce(14245699,.78));n.position.y=2.75,e.add(n);let s=new N(new me(1,1.55,.18),Ce(3811870,.9));s.position.set(0,.95,1.52),e.add(s);let a=new N(new ye(.06,.06,1.7,8),Ce(6045222));a.position.set(1.5,.95,1.65),e.add(a);let o=new N(new St(.18,10,8),new Qt({color:16765545,emissive:16754219,emissiveIntensity:1.4}));o.position.set(1.5,1.72,1.65),e.add(o),this._registerHit(i,"tent"),this._registerHit(t,"tent"),this.islandGroup.add(e)}_buildFarmZone(){let e=new ke;e.position.set(5.4,0,-3.4);let t=new N(new me(6.6,.14,5.2),Ce(9068603,.9));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let i=0;i<12;i++){let n=i%4,s=Math.floor(i/4),a=(n-1.5)*1.52,o=(s-1)*1.52,c=new ke;c.position.set(a,.12,o);let l=new N(new me(1.32,.14,1.32),Ce(7029800,.95));l.receiveShadow=!0,c.add(l);let h=new ke;h.position.y=.08,c.add(h),this._registerHit(l,"farm",{plotIndex:i}),e.add(c),this.plotMeshes.push({slotGroup:c,soil:l,cropHolder:h,index:i})}this.islandGroup.add(e)}_buildCampfireZone(){let e=new ke;e.position.set(-.6,0,.8);for(let o=0;o<8;o++){let c=o/8*Math.PI*2,l=new N(new _t(.24,0),Ce(8159367,.92));l.position.set(Math.cos(c)*.85,.16,Math.sin(c)*.85),l.castShadow=!0,e.add(l)}for(let o of[.3,-.8,1.2]){let c=new N(new ye(.09,.1,1.1,7),Ce(6044193,.9));c.rotation.z=Math.PI/2,c.rotation.y=o,c.position.y=.14,e.add(c)}let t=[16739115,16755243,16769126];this.flameParts=[];for(let o=0;o<3;o++){let c=new N(new Je(.36-o*.08,.95-o*.16,7),new Et({color:t[o],transparent:!0,opacity:.92}));c.position.set((o-1)*.08,.55+o*.1,(o-1)*.05),e.add(c),this.flameParts.push(c)}this.kitchenGroup=new ke,this.kitchenGroup.position.set(1.9,0,-.4);let i=new N(new me(1.6,.85,.95),Ce(10383171,.85));i.position.y=.42,i.castShadow=!0,this.kitchenGroup.add(i);let n=new N(new ye(.38,.32,.42,14),Ce(3093821,.45,.6));n.position.set(-.25,1.05,0),n.castShadow=!0,this.kitchenGroup.add(n);let s=new N(new di(.33,14),new Et({color:16096779}));s.rotation.x=-Math.PI/2,s.position.set(-.25,1.25,0),this.kitchenGroup.add(s),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let a=new N(new ye(1.6,1.6,1.2,12),new Et({visible:!1}));a.position.y=.6,e.add(a),this._registerHit(a,"campfire"),this._registerHit(i,"campfire"),this.islandGroup.add(e)}_buildAnimalZone(){let e=new ke;e.position.set(-6,0,5.4);let t=new N(new me(5.6,.08,4.8),Ce(8307299,.9));t.position.y=.04,t.receiveShadow=!0,e.add(t);let i=Ce(10382399,.88),n=(a,o,c,l,h,d)=>{let u=new N(new me(a,o,c),i);u.position.set(l,h,d),u.castShadow=!0,e.add(u)};n(5.6,.14,.12,0,.65,-2.4),n(5.6,.14,.12,0,.65,2.4),n(.12,.14,4.8,-2.8,.65,0),n(.12,.14,1.6,2.8,.65,-1.6),n(.12,.14,1.6,2.8,.65,1.6);for(let a of[-2.8,-1.4,0,1.4,2.8])n(.18,.95,.18,a,.48,-2.4),n(.18,.95,.18,a,.48,2.4);let s=new N(new Nt(.82,.24,8,16),Ce(14464092,.92));s.rotation.x=Math.PI/2,s.position.set(-1.5,.22,-1.2),e.add(s),this.eggsGroup=new ke,this.eggsGroup.position.set(-1.5,.25,-1.2),e.add(this.eggsGroup),this.animalsGroup=new ke,e.add(this.animalsGroup),this._registerHit(t,"animals"),this.islandGroup.add(e)}_buildMerchantZone(){let e=new ke;e.position.set(5.2,0,7.6),e.rotation.y=-Math.PI*.22;let t=new N(new me(3.8,.28,5.2),Ce(10186051,.88));t.position.set(0,.1,.6),t.receiveShadow=!0,e.add(t);let i=new N(new me(2.6,1,1.1),Ce(8146989,.88));i.position.set(0,.68,-.4),i.castShadow=!0,e.add(i);let n=new N(new me(2.9,.18,1.6),Ce(14241358,.72));n.position.set(0,2.45,-.35),n.rotation.x=.18,n.castShadow=!0,e.add(n);for(let s of[-1.25,1.25]){let a=new N(new ye(.07,.07,2.3,8),Ce(6175778));a.position.set(s,1.3,-.85),e.add(a)}this.merchantRig=mr({gender:"male",skin:"wheat",hairStyle:"comma_curtain",hairColor:"espresso",top:"top_vest_olive",bottom:"bot_cargo_charcoal",shoes:"shoe_boots_brown",hat:"hat_explorer",back:"back_none"}),this.merchantRig.root.position.set(0,.24,-1.25),e.add(this.merchantRig.root),this._registerHit(i,"merchant"),this._registerHit(n,"merchant"),this._registerHit(t,"merchant"),this.islandGroup.add(e)}_buildTentInteriorScene(){this.tentGroup=new ke,this.tentGroup.visible=!1,this.scene.add(this.tentGroup);let e=new N(new ye(5.6,5.6,.2,24),Ce(10120517,.88));e.position.y=-.1,e.receiveShadow=!0,this.tentGroup.add(e);let t=new N(new di(2.4,24),Ce(13130312,.92));t.rotation.x=-Math.PI/2,t.position.y=.02,this.tentGroup.add(t);let i=new N(new ye(4.4,5.6,4.8,24,1,!0),new Qt({color:16049868,roughness:.9,side:pt}));i.position.y=2.3,this.tentGroup.add(i);let n=new N(new me(1.6,.34,2.4),Ce(4947624,.88));n.position.set(-2.6,.17,-1.4),this.tentGroup.add(n);let s=new N(new me(1.1,.22,.55),Ce(16775144,.9));s.position.set(-2.6,.4,-2.2),this.tentGroup.add(s);let a=new N(new me(1.4,.95,.95),Ce(9197608,.78));a.position.set(2.4,.48,-1.6),a.castShadow=!0;let o=new N(new me(1.44,.14,.99),Ce(13935672,.4,.6));o.position.set(2.4,.72,-1.6),this.tentGroup.add(a,o);let c=new N(new me(1.5,2.4,.9),Ce(7227179,.82));c.position.set(0,1.2,-3.2),c.castShadow=!0;let l=new N(new me(.68,1.45,.06),Ce(12314367,.15,.7));l.position.set(0,1.35,-2.74),this.tentGroup.add(c,l),this.tentHitMeshes=[Object.assign(a,{userData:{tentObj:"chest"}}),Object.assign(c,{userData:{tentObj:"wardrobe"}})]}_rebuildPlayer(){this.playerRig&&this.scene.remove(this.playerRig.root),this.playerRig=mr(this.store.camp.avatar),this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,this.scene.add(this.playerRig.root)}refreshAvatar(){this._rebuildPlayer()}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},Dn.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",i=>{i.stopPropagation(),this.walkToZoneAndInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.tentGroup.visible=t,this.clouds.forEach(i=>i.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.moveTarget=null,this.pendingZoneInteract=null,this.targetRing.visible=!1,t?(this.savedIslandPos=this.playerPos.clone(),this.playerPos.set(0,0,1.4),this.playerYaw=Math.PI):this.savedIslandPos&&this.playerPos.copy(this.savedIslandPos),this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw}walkToZoneAndInteract(e){if(this.mode!=="island")return;let t=Dn.find(n=>n.id===e);if(!t)return;this.playerPos.distanceTo(t.interactPos)<1.8?this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e):(this.moveTarget=t.interactPos.clone(),this.pendingZoneInteract=e,this.targetRing.position.set(t.interactPos.x,.06,t.interactPos.z),this.targetRing.visible=!0)}setJoystick(e,t){this.joy.x=e,this.joy.y=t,Math.hypot(e,t)>.1&&(this.moveTarget=null,this.pendingZoneInteract=null,this.targetRing.visible=!1)}syncFromState(){let e=this.store.camp,t=Date.now();this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen"));let i=this.store.getUnlockedPlotCount();for(this.plotMeshes.forEach(o=>{let c=o.index<i,l=e.plots[o.index];for(o.soil.material.color.setHex(c?l.watered?4927260:7029800:5590344);o.cropHolder.children.length;)o.cropHolder.remove(o.cropHolder.children[0]);if(!c){let m=new N(new me(.12,.45,.12),Ce(8945010));m.position.y=.22,o.cropHolder.add(m);return}if(!l||!l.cropId)return;let h=bt[l.cropId],d=this.store.getPlotProgress(l,t),u=.35+d.pct*.72,p=new ke,f=Ce(h.leafColor,.78),g=Ce(h.color,.55);for(let m=0;m<4;m++){let y=m/4*Math.PI*2,v=new N(new Je(.2,.48,5),f);v.position.set(Math.cos(y)*.18,.24,Math.sin(y)*.18),v.rotation.z=Math.cos(y)*.4,v.rotation.x=Math.sin(y)*.4,p.add(v)}if(d.pct>.45){let m=new N(l.cropId==="corn"?new ar(.14,.32,5,8):new St(.24,10,8),g);m.position.y=l.cropId==="corn"?.52:.34,p.add(m)}if(d.state==="ready"){let m=new N(new pi(.14),new Et({color:16769126}));m.position.y=.95,m.userData.bob=!0,p.add(m)}p.scale.setScalar(u),o.cropHolder.add(p)});this.eggsGroup.children.length;)this.eggsGroup.remove(this.eggsGroup.children[0]);for(e.incubators.forEach((o,c)=>{let l=rt[o.animalId],h=this.store.getEggProgress(o,t),d=new N(new St(.22,12,10),Ce(h.ready?16769126:l.bodyColor,.45));d.scale.set(.85,1.18,.85);let u=c/Math.max(1,e.incubators.length)*Math.PI*2;d.position.set(Math.cos(u)*.3,.22,Math.sin(u)*.3),d.userData.wobble=h.ready?6:1.5,this.eggsGroup.add(d)});this.animalsGroup.children.length;)this.animalsGroup.remove(this.animalsGroup.children[0]);this.animalActors=[],e.animals.forEach((o,c)=>{let l=this.store.getAnimalProgress(o,t),h=Bd(o.animalId,l.ready),d=c/Math.max(1,e.animals.length)*Math.PI*2;if(h.position.set(Math.cos(d)*1.3+.4,.08,Math.sin(d)*1.1+.4),l.ready){let u=new N(new pi(.16),new Et({color:16769126}));u.position.y=1.4,h.add(u)}this.animalsGroup.add(h),this.animalActors.push({mesh:h,target:new E(.4,.08,.4),wait:Math.random()*2})});let n=e.plots.slice(0,i).filter(o=>o.cropId&&this.store.getPlotProgress(o,t).state==="ready").length,s=e.incubators.filter(o=>this.store.getEggProgress(o,t).ready).length,a=e.animals.filter(o=>this.store.getAnimalProgress(o,t).ready).length;if(this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=n>0?`\u{1F331} \u8FB2\u5730 (\u2728${n}\u53EF\u6536)`:"\u{1F331} \u6236\u5916\u8FB2\u5730"),this.zoneLabels.animals){let o=s+a;this.zoneLabels.animals.textContent=o>0?`\u{1F95A} \u7267\u5834 (\u2728${o}\u5C31\u7DD2)`:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834"}}_bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",e=>{e.target&&["INPUT","TEXTAREA","SELECT"].includes(e.target.tagName)||(this.keys[e.code]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&(this.moveTarget=null,this.pendingZoneInteract=null,this.targetRing.visible=!1),(e.code==="KeyE"||e.code==="Space")&&this.mode==="island"&&this.nearbyZoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(this.nearbyZoneId))}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),this.canvas.addEventListener("pointerdown",e=>{this.pointerDownPos={x:e.clientX,y:e.clientY},this.lastDragX=e.clientX,this.isDragging=!1}),this.canvas.addEventListener("pointermove",e=>{if(!this.pointerDownPos)return;let t=e.clientX-this.pointerDownPos.x,i=e.clientY-this.pointerDownPos.y;if(Math.hypot(t,i)>8&&(this.isDragging=!0),this.isDragging){let n=e.clientX-this.lastDragX;this.lastDragX=e.clientX,this.camYaw-=n*.0065}}),this.canvas.addEventListener("pointerup",e=>{if(!this.pointerDownPos)return;let t=this.isDragging;this.pointerDownPos=null,this.isDragging=!1,!t&&this._handleTap(e.clientX,e.clientY)}),this.canvas.addEventListener("wheel",e=>{this.camDist=Gc.clamp(this.camDist+e.deltaY*.008,9.5,22)},{passive:!0})}_handleTap(e,t){let i=this.canvas.getBoundingClientRect();if(this.pointer.x=(e-i.left)/i.width*2-1,this.pointer.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let a=this.raycaster.intersectObjects(this.tentHitMeshes,!0);if(a.length>0){let o=a[0].object.userData.tentObj;o&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(o)}return}let n=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);if(n.length>0){let{zoneId:a}=n[0].object.userData;if(a){this.walkToZoneAndInteract(a);return}}let s=this.raycaster.intersectObject(this.walkPlane,!1);if(s.length>0){let a=s[0].point.clone(),o=Math.hypot(a.x,a.z);o>11.4&&(a.x=a.x/o*11.4,a.z=a.z/o*11.4),a.y=0,this.moveTarget=a,this.pendingZoneInteract=null,this.targetRing.position.set(a.x,.06,a.z),this.targetRing.visible=!0}}_updateMovement(e){let i=0,n=0,s=this.joy.x,a=this.joy.y;(this.keys.KeyW||this.keys.ArrowUp)&&(a-=1),(this.keys.KeyS||this.keys.ArrowDown)&&(a+=1),(this.keys.KeyA||this.keys.ArrowLeft)&&(s-=1),(this.keys.KeyD||this.keys.ArrowRight)&&(s+=1);let o=Math.hypot(s,a);if(o>.08){let l=s/Math.max(1,o),h=a/Math.max(1,o),d=Math.cos(this.camYaw),u=Math.sin(this.camYaw);i=(l*d+h*u)*5.4,n=(-l*u+h*d)*5.4}else if(this.moveTarget){let l=this.moveTarget.x-this.playerPos.x,h=this.moveTarget.z-this.playerPos.z,d=Math.hypot(l,h);if(d<.32){if(this.moveTarget=null,this.targetRing.visible=!1,this.pendingZoneInteract){let u=this.pendingZoneInteract;this.pendingZoneInteract=null,this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(u)}}else i=l/d*5.4,n=h/d*5.4}let c=Math.hypot(i,n);if(c>.05){this.playerPos.x+=i*e,this.playerPos.z+=n*e;let l=this.mode==="tent"?4.2:11.4,h=Math.hypot(this.playerPos.x,this.playerPos.z);h>l&&(this.playerPos.x=this.playerPos.x/h*l,this.playerPos.z=this.playerPos.z/h*l);let u=Math.atan2(i,n)-this.playerYaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;this.playerYaw+=u*Math.min(1,e*12)}if(this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,fr(this.playerRig,e,c,this.elapsed),this.mode==="island"){let l=null,h=1/0;for(let d of Dn){let u=this.playerPos.distanceTo(d.pos);u<d.radius+1.6&&u<h&&(l=d.id,h=u)}l!==this.nearbyZoneId&&(this.nearbyZoneId=l,this.callbacks.onNearbyChange&&this.callbacks.onNearbyChange(l))}}_updateAnimations(e){if(this.flameParts.forEach((t,i)=>{let n=.88+Math.sin(this.elapsed*(9+i*3)+i)*.16;t.scale.set(1,n,1)}),this.fireLight.intensity=2+Math.sin(this.elapsed*11)*.35,this.clouds.forEach(t=>{t.userData.angle+=t.userData.speed*e,t.position.x=Math.cos(t.userData.angle)*t.userData.dist,t.position.z=Math.sin(t.userData.angle)*t.userData.dist}),this.targetRing.visible){let t=1+Math.sin(this.elapsed*7)*.18;this.targetRing.scale.setScalar(t)}this.eggsGroup.children.forEach((t,i)=>{let n=t.userData.wobble||1.5;t.rotation.z=Math.sin(this.elapsed*n+i)*.16}),this.animalActors.forEach(t=>{t.wait-=e,t.wait<=0&&(t.target.set((Math.random()-.5)*3.8+.3,.08,(Math.random()-.5)*3.2+.3),t.wait=2.5+Math.random()*3.5);let i=t.target.x-t.mesh.position.x,n=t.target.z-t.mesh.position.z,s=Math.hypot(i,n);s>.15&&(t.mesh.position.x+=i/s*e*.9,t.mesh.position.z+=n/s*e*.9,t.mesh.rotation.y=Math.atan2(i,n),t.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7))*.07)}),this.merchantRig&&(fr(this.merchantRig,e,0,this.elapsed),this.merchantRig.rightArm.rotation.z=-2.4+Math.sin(this.elapsed*4.5)*.28)}_updateCamera(e){if(this.mode==="tent"){let s=new E(0,4.6,7.2);this.camera.position.lerp(s,Math.min(1,e*6)),this.camera.lookAt(0,1.1,-.8);return}let t=this.playerPos.x+Math.sin(this.camYaw)*this.camDist,i=this.playerPos.z+Math.cos(this.camYaw)*this.camDist,n=new E(t,this.camHeight*(this.camDist/14.5),i);this.camera.position.lerp(n,Math.min(1,e*7)),this.camera.lookAt(this.playerPos.x,this.playerPos.y+1,this.playerPos.z)}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;Dn.forEach(i=>{let n=this.zoneLabels[i.id];if(!n)return;let s=new E(i.pos.x,3,i.pos.z).project(this.camera);if(s.z>1)n.style.opacity="0",n.style.pointerEvents="none";else{let a=(s.x*.5+.5)*e,o=(-s.y*.5+.5)*t;n.style.opacity="1",n.style.pointerEvents="auto",n.style.transform=`translate(-50%, -50%) translate(${a}px, ${o}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());this.elapsed+=e,this._updateMovement(e),this._updateAnimations(e),this._updateCamera(e),this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}};var Gs=class{constructor(e){this.canvas=e,this.scene=new Cn,this.scene.background=new Ee(1779768),this.camera=new lt(36,1,.1,30),this.camera.position.set(0,1.32,3.95),this.camera.lookAt(0,1.12,0),this.renderer=new Xi({canvas:e,antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=dr,this.renderer.toneMappingExposure=1.1;let t=new Ln(16774628,2899541,.95);this.scene.add(t);let i=new Yi(16774888,1.45);i.position.set(3.2,5.2,4.2),this.scene.add(i);let n=new Yi(8246268,.9);n.position.set(-3.5,3.2,-3.5),this.scene.add(n);let s=new N(new ye(.85,.95,.14,24),new Qt({color:3360604,roughness:.65}));s.position.y=-.07,this.scene.add(s),this.rig=null,this.yaw=.35,this.dragging=!1,this.lastX=0,this.running=!1,this.elapsed=0,this.clock=new In,e.addEventListener("pointerdown",a=>{this.dragging=!0,this.lastX=a.clientX}),window.addEventListener("pointermove",a=>{this.dragging&&(this.yaw+=(a.clientX-this.lastX)*.015,this.lastX=a.clientX)}),window.addEventListener("pointerup",()=>{this.dragging=!1})}setAvatar(e){this.rig&&this.scene.remove(this.rig.root),this.rig=mr(e),this.rig.root.rotation.y=this.yaw,this.scene.add(this.rig.root),this.resize()}resize(){let e=this.canvas.clientWidth||220,t=this.canvas.clientHeight||220;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}start(){if(this.running)return;this.running=!0,this.clock.start();let e=()=>{if(!this.running)return;requestAnimationFrame(e);let t=Math.min(.05,this.clock.getDelta());this.elapsed+=t,this.rig&&(this.dragging||(this.yaw+=t*.55),this.rig.root.rotation.y=this.yaw,fr(this.rig,t,0,this.elapsed)),this.renderer.render(this.scene,this.camera)};e()}stop(){this.running=!1}};var xe=r=>document.getElementById(r),le=new Cr,xt=null,Bn=null,wt=null,yt=null,Zi="top",Nn="sell",On="campfire",vr=null;function _r(r){let e=xe("toast");e&&(e.textContent=r,e.classList.add("show"),clearTimeout(_r._t),_r._t=setTimeout(()=>e.classList.remove("show"),2600))}le.onToast(_r);function th(){xe("hudCoins").textContent=le.coins.toLocaleString(),xe("hudName").textContent=le.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let r=Object.values(le.camp.bag).reduce((e,t)=>e+(Number(t)||0),0);xe("hudBagCount").textContent=String(r)}function Ws(){wt=null,xe("modalBackdrop").classList.remove("active"),xe("modalBody").innerHTML="",Bn&&Bn.stop(),Xs()}function Ji(r,e,t){wt={type:r,title:e,renderFn:t},xe("modalTitle").textContent=e,xe("modalBackdrop").classList.add("active"),t()}function yr(){wt&&typeof wt.renderFn=="function"&&wt.type!=="avatar"&&wt.renderFn()}function Vs(r=!1){yt={...le.camp.avatar},Zi="top",Ji("avatar",r?"\u2728 \u5EFA\u7ACB\u4F60\u7684\u6C42\u751F\u89D2\u8272":"\u{1FA9E} \u5E33\u7BF7\u8863\u6AC3\u30FB\u9020\u578B\u8207\u670D\u88DD",()=>{let e=xe("modalBody");e.innerHTML=`
      <div class="avatar-editor">
        <div class="avatar-preview-wrap">
          <canvas id="avatarPreviewCanvas"></canvas>
          <div class="preview-hint">\u5DE6\u53F3\u62D6\u66F3\u65CB\u8F49\u89D2\u8272</div>
        </div>
        <div class="avatar-controls">
          <div class="ctrl-section">
            <div class="ctrl-label">\u6027\u5225\u8207\u9AD4\u578B</div>
            <div class="chip-row" id="genderRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">\u819A\u8272</div>
            <div class="swatch-row" id="skinRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">2026 \u6D41\u884C\u9AEE\u578B</div>
            <div class="chip-row wrap" id="hairStyleRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">\u9AEE\u8272</div>
            <div class="swatch-row" id="hairColorRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">\u670D\u88DD\u7CFB\u7D71\uFF08\u57FA\u790E\u514D\u8CBB\uFF0B\u5546\u5E97\u89E3\u9396\uFF09</div>
            <div class="subtabs" id="outfitSlotTabs"></div>
            <div class="outfit-grid" id="outfitGrid"></div>
          </div>
          <div class="modal-footer-actions">
            <button type="button" class="btn-primary full" id="btnSaveAvatar">
              ${r?"\u26FA \u5B8C\u6210\u5275\u89D2\uFF0C\u958B\u59CB\u6C42\u751F\uFF01":"\u{1F4BE} \u5132\u5B58\u9020\u578B"}
            </button>
          </div>
        </div>
      </div>
    `;let t=xe("avatarPreviewCanvas");Bn=new Gs(t),Bn.setAvatar(yt),Bn.start();let i=()=>{Bn.setAvatar(yt),n()},n=()=>{xe("genderRow").innerHTML=[{id:"female",label:"\u2640 \u5973\u751F"},{id:"male",label:"\u2642 \u7537\u751F"}].map(o=>`<button type="button" class="chip ${yt.gender===o.id?"active":""}" data-gender="${o.id}">${o.label}</button>`).join(""),xe("genderRow").querySelectorAll("button").forEach(o=>{o.onclick=()=>{yt.gender=o.dataset.gender,i()}}),xe("skinRow").innerHTML=Tr.map(o=>`<button type="button" class="swatch ${yt.skin===o.id?"active":""}" style="background:${o.hex}" title="${o.name}" data-skin="${o.id}"></button>`).join(""),xe("skinRow").querySelectorAll("button").forEach(o=>{o.onclick=()=>{yt.skin=o.dataset.skin,i()}}),xe("hairStyleRow").innerHTML=tl.map(o=>`<button type="button" class="chip ${yt.hairStyle===o.id?"active":""}" data-hair="${o.id}">${o.name}</button>`).join(""),xe("hairStyleRow").querySelectorAll("button").forEach(o=>{o.onclick=()=>{yt.hairStyle=o.dataset.hair,i()}}),xe("hairColorRow").innerHTML=Ar.map(o=>`<button type="button" class="swatch ${yt.hairColor===o.id?"active":""}" style="background:${o.hex}" title="${o.name}" data-hcolor="${o.id}"></button>`).join(""),xe("hairColorRow").querySelectorAll("button").forEach(o=>{o.onclick=()=>{yt.hairColor=o.dataset.hcolor,i()}});let s={top:"\u4E0A\u8863",bottom:"\u4E0B\u88DD",shoes:"\u978B\u5B50",hat:"\u982D\u98FE",back:"\u80CC\u98FE"};xe("outfitSlotTabs").innerHTML=Object.entries(s).map(([o,c])=>`<button type="button" class="subtab ${Zi===o?"active":""}" data-slot="${o}">${c}</button>`).join(""),xe("outfitSlotTabs").querySelectorAll("button").forEach(o=>{o.onclick=()=>{Zi=o.dataset.slot,n()}});let a=Ci[Zi]||[];xe("outfitGrid").innerHTML=a.map(o=>{let c=le.camp.ownedOutfits.includes(o.id),l=yt[Zi]===o.id;return`
            <button type="button" class="outfit-card ${l?"active":""}" data-oid="${o.id}">
              <span class="outfit-dot" style="background:${o.color||"transparent"};border:${o.color?"none":"1px dashed #94a3b8"}"></span>
              <span class="outfit-name">${o.name}</span>
              <span class="outfit-price">${c?l?"\u5DF2\u7A7F\u8457":"\u5DF2\u64C1\u6709":`\u{1F4B0} ${o.price}`}</span>
            </button>
          `}).join(""),xe("outfitGrid").querySelectorAll("button").forEach(o=>{o.onclick=()=>{let c=o.dataset.oid;!le.camp.ownedOutfits.includes(c)&&!le.buyOrEquipOutfit(Zi,c)||(yt[Zi]=c,i())}})};n(),xe("btnSaveAvatar").onclick=()=>{le.saveAvatar(yt,!0),xt&&xt.refreshAvatar(),Ws()}})}var gr="sweet_potato";function Hd(){Ji("farm","\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let r=le.getUnlockedPlotCount(),e=Date.now(),t=xe("modalBody"),i=Object.values(bt).map(s=>{let a=le.camp.bag[`seed_${s.id}`]||0,o=s.seedPrice===0?"\u514D\u8CBB\u7121\u9650":a>0?`\u5EAB\u5B58 ${a}`:`\u{1F4B0}${s.seedPrice}`;return`
          <button type="button" class="seed-pill ${gr===s.id?"active":""}" data-crop="${s.id}">
            <span>${s.icon} ${s.name}</span>
            <small>${Ft(s.growSec)} \xB7 ${o}</small>
          </button>
        `}).join(""),n=le.camp.plots.map((s,a)=>{if(a>=r)return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!s.cropId)return`
            <button type="button" class="plot-card empty" data-plant="${a}">
              <div class="plot-icon">\u{1F7EB}</div>
              <div class="plot-title">\u7A7A\u5730 #${a+1}</div>
              <small>\u9EDE\u6B64\u7A2E\u690D</small>
            </button>
          `;let o=bt[s.cropId],c=le.getPlotProgress(s,e);return c.state==="ready"?`
            <button type="button" class="plot-card ready" data-harvest="${a}">
              <div class="plot-icon">${o.icon}</div>
              <div class="plot-title">${o.name}</div>
              <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
            </button>
          `:`
          <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${a}">
            <div class="plot-icon">${o.icon}</div>
            <div class="plot-title">${o.name}</div>
            <div class="mini-bar"><span data-plot-bar="${a}" style="width:${Math.round(c.pct*100)}%"></span></div>
            <small data-plot-rem="${a}">${Ft(c.remSec)}</small>
            ${s.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${a}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
          </div>
        `}).join("");t.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${i}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${bt[gr].name}\u300D</button>
      </div>
      <div class="plots-grid">${n}</div>
    `,t.querySelectorAll("[data-crop]").forEach(s=>{s.onclick=()=>{gr=s.dataset.crop,yr()}}),t.querySelectorAll("[data-plant]").forEach(s=>{s.onclick=()=>{le.plantPlot(Number(s.dataset.plant),gr)}}),t.querySelectorAll("[data-water]").forEach(s=>{s.onclick=()=>{le.waterPlot(Number(s.dataset.water))}}),t.querySelectorAll("[data-harvest]").forEach(s=>{s.onclick=()=>{le.harvestPlot(Number(s.dataset.harvest))}}),xe("btnHarvestAll").onclick=()=>le.harvestAllReady(),xe("btnPlantAll").onclick=()=>{let s=0;for(let a=0;a<r;a++)if(!le.camp.plots[a].cropId)if(le.plantPlot(a,gr))s++;else break;s===0&&_r("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}function Xs(){vr&&vr.raf&&cancelAnimationFrame(vr.raf),vr=null}function Fd(r){Xs();let e=en.find(a=>a.id===r);if(!e||!le.canCook(e)){le.cookRecipe(r,!1);return}let t=xe("cookMiniGame");if(!t){le.cookRecipe(r,!1);return}t.innerHTML=`
    <div class="fire-game-box">
      <div class="fire-game-title">\u{1F525} \u6293\u6E96\u706B\u5019\u70F9\u8ABF\u300C${e.name}\u300D\uFF08\u7DA0\u8272\u5340 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01\uFF09</div>
      <div class="fire-track">
        <div class="fire-sweet"></div>
        <div class="fire-cursor" id="fireCursor"></div>
      </div>
      <button type="button" class="btn-gold full" id="btnHitFire">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
    </div>
  `;let i=performance.now(),n={pos:0,raf:0};vr=n;let s=a=>{let o=(a-i)/1e3*1.45;n.pos=(Math.sin(o*Math.PI)+1)/2;let c=xe("fireCursor");c&&(c.style.left=`${n.pos*100}%`),n.raf=requestAnimationFrame(s)};n.raf=requestAnimationFrame(s),xe("btnHitFire").onclick=()=>{let a=n.pos>=.38&&n.pos<=.62;Xs(),le.cookRecipe(r,a)}}function zd(){le.hasUpgrade("kitchen")||(On="campfire"),Ji("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let e=xe("modalBody"),t=le.hasUpgrade("kitchen"),i=en.filter(s=>s.station===On);e.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${On==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${On==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${t?"":"\u{1F512}"}</button>
      </div>
      ${On==="kitchen"&&!t?`<div class="lock-banner">
              <div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div>
              <button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} 100 \u5E63\uFF09</button>
            </div>`:""}
      <div id="cookMiniGame"></div>
      <div class="recipe-list">
        ${i.map(s=>{let a=Object.entries(s.ingredients).map(([c,l])=>{let h=Ze[c],d=le.camp.bag[c]||0;return`<span class="${d>=l?"ok":"lack"}">${h.icon}${h.name} ${d}/${l}</span>`}).join(" \uFF0B "),o=le.canCook(s);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${s.icon} ${s.name} <span class="price-tag">\u8CE3 \u{1F4B0}${s.sellPrice}</span></div>
                  <div class="recipe-desc">${s.desc}</div>
                  <div class="recipe-ing">${a}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${s.id}" ${o?"":"disabled"}>\u4E00\u9375\u505A</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${s.id}" ${o?"":"disabled"}>\u{1F525}\u6293\u706B\u5019</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-st]").forEach(s=>{s.onclick=()=>{On=s.dataset.st,Xs(),yr()}});let n=xe("btnQuickUnlockKitchen");n&&(n.onclick=()=>le.buyUpgrade("kitchen")),e.querySelectorAll("[data-cook]").forEach(s=>{s.onclick=()=>le.cookRecipe(s.dataset.cook,!1)}),e.querySelectorAll("[data-fire]").forEach(s=>{s.onclick=()=>Fd(s.dataset.fire)})})}function kd(){Ji("animals","\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let r=xe("modalBody"),e=Date.now(),t=le.getPenCapacity(),i=le.getCurrentAnimalSlotsUsed(),n=Object.values(rt).map(s=>({a:s,count:le.camp.bag[`egg_${s.id}`]||0})).filter(s=>s.count>0);r.innerHTML=`
      <div class="panel-tip">
        \u7267\u5834\u7A7A\u9593\uFF1A<b>${i} / ${t}</b>\uFF08\u5305\u542B\u5B75\u5316\u4E2D\u8207\u98FC\u990A\u4E2D\uFF09\u3002\u9935\u98DF\u8FB2\u4F5C\u7269\u53EF\u8B93\u52D5\u7269<b>\u6210\u9577\u52A0\u901F 50%</b>\uFF01
      </div>

      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      <div class="chip-row wrap">
        ${n.length>0?n.map(({a:s,count:a})=>`<button type="button" class="btn-secondary" data-incubate="${s.id}">${s.icon} \u5B75\u5316 ${s.eggName}\uFF08\u6301\u6709 ${a}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u4EBA\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>

      <div class="section-head">\u23F3 \u5B75\u5316\u4E2D\uFF08${le.camp.incubators.length}\uFF09</div>
      <div class="card-list">
        ${le.camp.incubators.length===0?'<div class="muted">\u5B75\u86CB\u5DE2\u76EE\u524D\u7A7A\u7A7A\u7684\u3002</div>':le.camp.incubators.map(s=>{let a=rt[s.animalId],o=le.getEggProgress(s,e);return`
                    <div class="item-row">
                      <div>
                        <b>${a.icon} ${a.eggName}</b>
                        <div class="mini-bar"><span data-egg-bar="${s.uid}" style="width:${Math.round(o.pct*100)}%"></span></div>
                        <small data-egg-rem="${s.uid}">${o.ready?"\u2728 \u5DF2\u6E96\u5099\u7834\u6BBC\uFF01":`\u5269\u9918 ${Ft(o.remSec)}`}</small>
                      </div>
                      <button type="button" class="btn-gold btn-sm" data-hatch="${s.uid}" ${o.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                    </div>
                  `}).join("")}
      </div>

      <div class="section-head">\u{1F43E} \u7267\u5834\u98FC\u990A\u4E2D\uFF08${le.camp.animals.length}\uFF09</div>
      <div class="card-list">
        ${le.camp.animals.length===0?'<div class="muted">\u570D\u6B04\u88E1\u9084\u6C92\u6709\u52D5\u7269\u5594\uFF0C\u5FEB\u53BB\u5B75\u4E00\u9846\u86CB\u5427\uFF01</div>':le.camp.animals.map(s=>{let a=rt[s.animalId],o=le.getAnimalProgress(s,e);return`
                    <div class="item-row">
                      <div>
                        <b>${a.animalIcon} ${a.name}</b> ${s.fedCount>0?'<span class="tag-boost">\u{1F955}\u52A0\u901F\u4E2D</span>':""}
                        <div class="mini-bar"><span data-ani-bar="${s.uid}" style="width:${Math.round(o.pct*100)}%"></span></div>
                        <small data-ani-rem="${s.uid}">${o.ready?`\u2728 \u5DF2\u9577\u5927\uFF01\u53EF\u52A0\u5DE5\u70BA ${a.meatIcon}${a.meatName}\uFF08\u76F4\u8CE3 ${a.meatSellPrice} \u5E63\uFF09`:`\u6210\u9577\u5269\u9918 ${Ft(o.remSec)}`}</small>
                      </div>
                      <div class="row-actions">
                        ${!o.ready&&s.fedCount===0?`<button type="button" class="btn-secondary btn-sm" data-feed="${s.uid}">\u{1F955}\u9935\u4F5C\u7269</button>`:""}
                        <button type="button" class="btn-primary btn-sm" data-meat="${s.uid}" ${o.ready?"":"disabled"}>\u{1F4E6}\u52A0\u5DE5\u8089\u54C1</button>
                      </div>
                    </div>
                  `}).join("")}
      </div>
    `,r.querySelectorAll("[data-incubate]").forEach(s=>{s.onclick=()=>le.startIncubate(s.dataset.incubate)}),r.querySelectorAll("[data-hatch]").forEach(s=>{s.onclick=()=>le.hatchEgg(s.dataset.hatch)}),r.querySelectorAll("[data-feed]").forEach(s=>{s.onclick=()=>le.feedAnimal(s.dataset.feed)}),r.querySelectorAll("[data-meat]").forEach(s=>{s.onclick=()=>le.processAnimalToMeat(s.dataset.meat)})})}function Gd(){Ji("merchant","\u2693 \u78BC\u982D\u5546\u4EBA\u30FB\u6536\u8CFC\u8207\u5546\u5E97",()=>{let r=xe("modalBody"),e="";if(Nn==="sell"){let i=Object.entries(le.camp.bag).filter(([s,a])=>a>0&&Ze[s]&&Ze[s].sellPrice>0).map(([s,a])=>({item:Ze[s],qty:a})),n=i.reduce((s,a)=>s+a.item.sellPrice*a.qty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${n>0?"":"disabled"}>
            \u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\u4F5C\u7269\uFF0F\u8089\u54C1\uFF0F\u6599\u7406\uFF08\u5171 +${n} \u5E63\uFF09
          </button>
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
      `}else Nn==="eggs"?e=`
        <div class="section-head">\u{1F95A} \u8CFC\u8CB7\u52D5\u7269\u86CB</div>
        <div class="card-list">
          ${Object.values(rt).map(i=>`
            <div class="item-row">
              <div>
                <b>${i.icon} ${i.eggName}</b> <span class="price-tag">\u{1F4B0}${i.eggPrice}</span>
                <small>\u5B75 ${Ft(i.hatchSec)} \uFF0B \u990A ${Ft(i.growSec)} \u2192 ${i.meatName}(${i.meatSellPrice}\u5E63)</small>
              </div>
              <button type="button" class="btn-primary btn-sm" data-buy="egg_${i.id}">\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
        <div class="section-head">\u{1F331} \u8CFC\u8CB7\u4F5C\u7269\u7A2E\u5B50</div>
        <div class="card-list">
          ${Object.values(bt).map(i=>`
            <div class="item-row">
              <div>
                <b>${i.icon} ${i.seedName}</b> <span class="price-tag">${i.seedPrice===0?"\u514D\u8CBB":`\u{1F4B0}${i.seedPrice}`}</span>
                <small>\u6210\u9577 ${Ft(i.growSec)} \xB7 \u751F\u83DC ${i.sellPrice} \u5E63</small>
              </div>
              <button type="button" class="btn-secondary btn-sm" data-buy="seed_${i.id}">\u9818\u53D6/\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
      `:e=`
        <div class="card-list">
          ${Rr.map(i=>{let n=le.hasUpgrade(i.id),s=i.requires&&!le.hasUpgrade(i.requires);return`
              <div class="item-row">
                <div>
                  <b>${i.icon} ${i.name}</b>
                  <small>${i.desc}</small>
                </div>
                <button type="button" class="${n?"btn-secondary":"btn-gold"} btn-sm" data-up="${i.id}" ${n||s?"disabled":""}>
                  ${n?"\u2705 \u5DF2\u5B8C\u6210":s?"\u{1F512} \u9700\u524D\u7F6E":`\u{1F4B0} ${i.price}`}
                </button>
              </div>
            `}).join("")}
        </div>
      `;r.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Nn==="sell"?"active":""}" data-mtab="sell">\u{1F4B0} \u8CE3\u51FA\u8B8A\u73FE</button>
        <button type="button" class="subtab ${Nn==="eggs"?"active":""}" data-mtab="eggs">\u{1F95A} \u86CB\u8207\u7A2E\u5B50</button>
        <button type="button" class="subtab ${Nn==="upgrades"?"active":""}" data-mtab="upgrades">\u{1F528} \u71DF\u5730\u5347\u7D1A</button>
      </div>
      ${e}
    `,r.querySelectorAll("[data-mtab]").forEach(i=>{i.onclick=()=>{Nn=i.dataset.mtab,yr()}});let t=xe("btnSellAll");t&&(t.onclick=()=>le.sellAllProduce()),r.querySelectorAll("[data-sell1]").forEach(i=>{i.onclick=()=>le.sellItem(i.dataset.sell1,1)}),r.querySelectorAll("[data-sellall]").forEach(i=>{i.onclick=()=>{let n=i.dataset.sellall;le.sellItem(n,le.camp.bag[n]||0)}}),r.querySelectorAll("[data-buy]").forEach(i=>{i.onclick=()=>le.buyItem(i.dataset.buy,1)}),r.querySelectorAll("[data-up]").forEach(i=>{i.onclick=()=>le.buyUpgrade(i.dataset.up)})})}function ih(){Ji("chest",`\u{1F4E6} \u5E33\u7BF7\u5132\u7269\u7BB1\uFF08${le.getTotalChestCount()} / ${le.getChestCapacity()}\uFF09`,()=>{let r=xe("modalBody"),e=Object.entries(le.camp.bag).filter(([i,n])=>n>0&&Ze[i]),t=Object.entries(le.camp.chest).filter(([i,n])=>n>0&&Ze[i]);r.innerHTML=`
      <div class="two-col">
        <div>
          <div class="section-head">\u{1F392} \u96A8\u8EAB\u80CC\u5305\uFF08\u9EDE\u64CA\u5B58\u5165\uFF09</div>
          <div class="card-list">
            ${e.length===0?'<div class="muted">\u80CC\u5305\u7A7A\u7A7A\u7684</div>':e.map(([i,n])=>{let s=Ze[i];return s?`<div class="item-row"><span>${s.icon} ${s.name} x${n}</span><button type="button" class="btn-secondary btn-sm" data-put="${i}">\u5B58\u5165 \u2192</button></div>`:""}).join("")}
          </div>
        </div>
        <div>
          <div class="section-head">\u{1F4E6} \u5132\u7269\u7BB1\uFF08\u9EDE\u64CA\u53D6\u51FA\uFF09</div>
          <div class="card-list">
            ${t.length===0?'<div class="muted">\u5132\u7269\u7BB1\u76EE\u524D\u6C92\u6709\u7269\u54C1</div>':t.map(([i,n])=>{let s=Ze[i];return s?`<div class="item-row"><span>${s.icon} ${s.name} x${n}</span><button type="button" class="btn-primary btn-sm" data-take="${i}">\u2190 \u53D6\u51FA</button></div>`:""}).join("")}
          </div>
        </div>
      </div>
    `,r.querySelectorAll("[data-put]").forEach(i=>{i.onclick=()=>le.moveToChest(i.dataset.put,1)}),r.querySelectorAll("[data-take]").forEach(i=>{i.onclick=()=>le.takeFromChest(i.dataset.take,1)})})}function Vd(){Ji("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let r=xe("modalBody"),e=Object.entries(le.camp.bag).filter(([i,n])=>n>0&&Ze[i]),t=le.camp.stats;r.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([i,n])=>{let s=Ze[i];return`
                    <div class="item-row">
                      <span>${s.icon} <b>${s.name}</b> x${n}</span>
                      <span class="muted">${s.sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${s.sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span>
                    </div>
                  `}).join("")}
      </div>
    `})}function nh(r){r==="tent"?Wd():r==="farm"?Hd():r==="campfire"?zd():r==="animals"?kd():r==="merchant"&&Gd()}function Wd(){xt.setMode("tent"),xe("tentOverlayBar").classList.add("active"),xe("interactBtn").classList.remove("show"),_r("\u26FA \u9032\u5165\u6C42\u751F\u5E33\u7BF7\uFF01\u53EF\u9EDE\u64CA 3D \u5132\u7269\u7BB1\u3001\u8863\u6AC3\uFF0C\u6216\u4F7F\u7528\u4E0B\u65B9\u6309\u9215\u3002")}function Xd(){xt.setMode("island"),xe("tentOverlayBar").classList.remove("active")}function jd(){let r=xe("joyBase"),e=xe("joyKnob");if(!r||!e)return;let t=null,i=36,n=(a,o)=>{let c=r.getBoundingClientRect(),l=c.left+c.width/2,h=c.top+c.height/2,d=a-l,u=o-h,p=Math.hypot(d,u);p>i&&(d=d/p*i,u=u/p*i),e.style.transform=`translate(${d}px, ${u}px)`,xt&&xt.setJoystick(d/i,u/i)};r.addEventListener("pointerdown",a=>{a.stopPropagation(),t=a.pointerId,r.setPointerCapture(t),n(a.clientX,a.clientY)}),r.addEventListener("pointermove",a=>{a.pointerId===t&&(a.stopPropagation(),n(a.clientX,a.clientY))});let s=a=>{a.pointerId===t&&(t=null,e.style.transform="translate(0px, 0px)",xt&&xt.setJoystick(0,0))};r.addEventListener("pointerup",s),r.addEventListener("pointercancel",s)}window.addEventListener("DOMContentLoaded",()=>{xt=new ks(xe("campCanvas"),xe("worldLabels"),le,{onZoneInteract:nh,onNearbyChange:t=>{let i=xe("interactBtn");if(!t){i.classList.remove("show"),i.dataset.zone="";return}let n=Dn.find(s=>s.id===t);i.textContent=`\u4E92\u52D5\uFF1A${n?n.label:t}`,i.dataset.zone=t,i.classList.add("show")},onTentObjectClick:t=>{t==="chest"?ih():t==="wardrobe"&&Vs(!1)}}),jd(),th(),xe("btnBackLobby").onclick=()=>le.exitToLobby(),xe("btnOpenBag").onclick=()=>Vd(),xe("btnOpenWardrobe").onclick=()=>Vs(!1),xe("modalClose").onclick=Ws,xe("modalBackdrop").addEventListener("click",t=>{t.target===xe("modalBackdrop")&&Ws()}),xe("interactBtn").onclick=()=>{let t=xe("interactBtn").dataset.zone;t&&nh(t)},xe("btnTentChest").onclick=()=>ih(),xe("btnTentWardrobe").onclick=()=>Vs(!1),xe("btnTentExit").onclick=()=>Xd();let r=JSON.stringify(le.camp.avatar);le.onChange(()=>{th();let t=JSON.stringify(le.camp.avatar);t!==r&&(r=t,xt&&xt.refreshAvatar()),xt&&xt.syncFromState(),wt&&wt.type==="avatar"&&le.camp.created&&!yt?Ws():yr()});let e="";setInterval(()=>{let t=Date.now(),i=le.getUnlockedPlotCount(),n=le.camp.plots.slice(0,i).map(c=>c.cropId&&le.getPlotProgress(c,t).state==="ready"?c.index:-1).filter(c=>c>=0),s=le.camp.incubators.filter(c=>le.getEggProgress(c,t).ready).map(c=>c.uid),a=le.camp.animals.filter(c=>le.getAnimalProgress(c,t).ready).map(c=>c.uid),o=`${n.join(",")}|${s.join(",")}|${a.join(",")}`;if(o!==e&&(e=o,xt&&xt.syncFromState(),wt&&["farm","animals"].includes(wt.type))){yr();return}if(wt&&wt.type==="farm")for(let c=0;c<i;c++){let l=le.camp.plots[c];if(!l||!l.cropId)continue;let h=le.getPlotProgress(l,t),d=document.querySelector(`[data-plot-bar="${c}"]`),u=document.querySelector(`[data-plot-rem="${c}"]`);d&&(d.style.width=`${Math.round(h.pct*100)}%`),u&&(u.textContent=Ft(h.remSec))}else wt&&wt.type==="animals"&&(le.camp.incubators.forEach(c=>{let l=le.getEggProgress(c,t),h=document.querySelector(`[data-egg-bar="${c.uid}"]`),d=document.querySelector(`[data-egg-rem="${c.uid}"]`);h&&(h.style.width=`${Math.round(l.pct*100)}%`),d&&!l.ready&&(d.textContent=`\u5269\u9918 ${Ft(l.remSec)}`)}),le.camp.animals.forEach(c=>{let l=le.getAnimalProgress(c,t),h=document.querySelector(`[data-ani-bar="${c.uid}"]`),d=document.querySelector(`[data-ani-rem="${c.uid}"]`);h&&(h.style.width=`${Math.round(l.pct*100)}%`),d&&!l.ready&&(d.textContent=`\u6210\u9577\u5269\u9918 ${Ft(l.remSec)}`)}))},1e3),setTimeout(()=>{le.camp.created||Vs(!0)},380)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
