(()=>{var R=[{id:"fair",name:"\u767D\u7699",hex:"#fde4d0"},{id:"ivory",name:"\u8C61\u7259",hex:"#f5cfa8"},{id:"natural",name:"\u81EA\u7136",hex:"#e8b48a"},{id:"wheat",name:"\u5C0F\u9EA5",hex:"#d19564"},{id:"bronze",name:"\u53E4\u9285",hex:"#a86d42"},{id:"deep",name:"\u6DF1\u68D5",hex:"#6f4428"}],Z=[{id:"jet",name:"\u6975\u591C\u9ED1",hex:"#1f222b"},{id:"espresso",name:"\u6DF1\u7119\u68D5",hex:"#4a3123"},{id:"milktea",name:"\u5976\u8336\u4E9E\u9EBB",hex:"#bfa181"},{id:"honey",name:"\u8702\u871C\u91D1",hex:"#dfb469"},{id:"mistblue",name:"\u9727\u7070\u85CD",hex:"#5a728c"},{id:"berry",name:"\u8393\u679C\u9152\u7D05",hex:"#7d2940"},{id:"lavender",name:"\u7159\u71FB\u7D2B",hex:"#7e6a9c"},{id:"silver",name:"\u6708\u5149\u9280",hex:"#cfd6e0"}],X=[{id:"hush_cut",name:"\u5C64\u6B21\u9396\u9AA8\u526A",tag:"2026\u4EBA\u6C23",style:"medium"},{id:"butterfly_cut",name:"\u8774\u8776\u5C64\u6B21\u9577\u9AEE",tag:"\u98C4\u9038",style:"long"},{id:"french_bob",name:"\u6CD5\u5F0F\u6175\u61F6\u9B91\u4F2F",tag:"\u6C23\u8CEA",style:"short"},{id:"high_bun",name:"\u4FD0\u843D\u9AD8\u4E38\u5B50\u982D",tag:"\u6D3B\u529B",style:"updo"},{id:"sleek_bob",name:"\u4E00\u5200\u5207\u77ED\u9AEE",tag:"\u4FD0\u843D",style:"short"},{id:"textured_fringe",name:"\u97D3\u7CFB\u5FAE\u5206\u788E\u84CB",tag:"2026\u4EBA\u6C23",style:"short"},{id:"comma_curtain",name:"\u9017\u865F\u4E2D\u5206\u700F\u6D77",tag:"\u97D3\u7CFB",style:"short"},{id:"soft_mullet",name:"\u6F6E\u6D41\u8F15\u72FC\u5C3E",tag:"\u500B\u6027",style:"medium"},{id:"crop_fade",name:"\u7F8E\u5F0F\u6F38\u5C64\u77ED\u5BF8",tag:"\u7387\u6027",style:"short"}],L={top:[{id:"top_tee_amber",name:"\u5192\u96AA\u8005\u77ED\u8896",color:"#e88b38",accent:"#fff3d6",price:0},{id:"top_vest_olive",name:"\u9732\u71DF\u5DE5\u88DD\u80CC\u5FC3",color:"#4d6b47",accent:"#c9a86a",price:0},{id:"top_hoodie_sky",name:"\u6D77\u98A8\u9023\u5E3DT",color:"#3b82b8",accent:"#e2f1ff",price:0},{id:"top_shirt_coral",name:"\u6D77\u5CF6\u82B1\u896F\u886B",color:"#d95d5d",accent:"#ffd685",price:0},{id:"top_jacket_noir",name:"\u6697\u591C\u6A5F\u80FD\u5916\u5957",color:"#272c3a",accent:"#5eead4",price:90},{id:"top_chef_white",name:"\u71DF\u5730\u4E3B\u5EDA\u670D",color:"#f4f5f7",accent:"#d94848",price:140},{id:"top_royal_gold",name:"\u6D6E\u7A7A\u63A2\u96AA\u79AE\u88DD",color:"#5e3c8c",accent:"#f5c451",price:220}],bottom:[{id:"bot_shorts_khaki",name:"\u5361\u5176\u6C42\u751F\u77ED\u8932",color:"#b59563",price:0},{id:"bot_jeans_denim",name:"\u4E39\u5BE7\u9577\u8932",color:"#36537a",price:0},{id:"bot_cargo_charcoal",name:"\u70AD\u7070\u5DE5\u88DD\u8932",color:"#3a3f47",price:0},{id:"bot_skirt_cream",name:"\u5976\u6CB9\u767E\u8936\u88D9",color:"#e6dcc8",price:0},{id:"bot_pants_forest",name:"\u79D8\u5883\u7375\u4EBA\u8932",color:"#2e4a38",price:70},{id:"bot_pants_royal",name:"\u661F\u7D0B\u9577\u8932",color:"#2d254a",price:130}],shoes:[{id:"shoe_boots_brown",name:"\u7126\u7CD6\u767B\u5C71\u9774",color:"#6e472b",price:0},{id:"shoe_sneaker_white",name:"\u7D14\u767D\u5E06\u5E03\u978B",color:"#e8edf2",price:0},{id:"shoe_sandal_tan",name:"\u6D77\u5CF6\u7DE8\u7E54\u6DBC\u978B",color:"#b07d4f",price:0},{id:"shoe_neon_runner",name:"\u9713\u8679\u6A5F\u80FD\u8DD1\u978B",color:"#1f2937",accent:"#38bdf8",price:85}],hat:[{id:"hat_none",name:"\u7121\u982D\u98FE",color:null,price:0},{id:"hat_straw",name:"\u8FB2\u592B\u8349\u5E3D",color:"#e0be6e",accent:"#b84339",price:60},{id:"hat_beanie",name:"\u9732\u71DF\u91DD\u7E54\u6BDB\u5E3D",color:"#c2593f",price:75},{id:"hat_explorer",name:"\u63A2\u96AA\u5BB6\u5BEC\u6CBF\u5E3D",color:"#6b4c35",accent:"#e5b85c",price:120},{id:"hat_crown",name:"\u9B3C\u5CF6\u9EC3\u91D1\u5C0F\u7687\u51A0",color:"#f5c451",accent:"#ef4444",price:260}],back:[{id:"back_none",name:"\u7121\u80CC\u98FE",color:null,price:0},{id:"back_pack_canvas",name:"\u6C42\u751F\u5E06\u5E03\u80CC\u5305",color:"#8c6239",accent:"#d4b483",price:0},{id:"back_pack_tech",name:"\u6A5F\u80FD\u6230\u8853\u80CC\u5305",color:"#2f3e46",accent:"#38bdf8",price:110},{id:"back_cape_sunset",name:"\u5915\u967D\u65C5\u4EBA\u62AB\u98A8",color:"#c94c4c",accent:"#f7c873",price:180}]},T={gender:"female",skin:"natural",hairStyle:"hush_cut",hairColor:"espresso",top:"top_tee_amber",bottom:"bot_shorts_khaki",shoes:"shoe_boots_brown",hat:"hat_none",back:"back_pack_canvas"},$={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,color:"#a84a7a",leafColor:"#4da34d"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,color:"#f2c94c",leafColor:"#54a847"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,color:"#e64833",leafColor:"#3e8e41"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,color:"#eb3b6a",leafColor:"#499c4a"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,color:"#f28c28",leafColor:"#3f7d3a"}},g={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.82},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:1.05},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.28}},M=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u4EBA\u6700\u611B\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],u={};Object.values($).forEach(o=>{u[`seed_${o.id}`]={id:`seed_${o.id}`,name:o.seedName,icon:`${o.icon}\u{1F331}`,category:"seed",cropId:o.id,buyPrice:o.seedPrice,sellPrice:0},u[`crop_${o.id}`]={id:`crop_${o.id}`,name:o.name,icon:o.icon,category:"crop",cropId:o.id,sellPrice:o.sellPrice}});Object.values(g).forEach(o=>{u[`egg_${o.id}`]={id:`egg_${o.id}`,name:o.eggName,icon:o.icon,category:"egg",animalId:o.id,buyPrice:o.eggPrice,sellPrice:Math.floor(o.eggPrice*.5)},u[o.meatId]={id:o.meatId,name:o.meatName,icon:o.meatIcon,category:"meat",animalId:o.id,sellPrice:o.meatSellPrice}});M.forEach(o=>{u[o.id]={id:o.id,name:o.name,icon:o.icon,category:"dish",sellPrice:o.sellPrice}});var U=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:100,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:120,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:250,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:180,desc:"\u64F4\u5927\u7267\u5834\u7A7A\u9593\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:80,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"}];function x(o){let e=Math.max(0,Math.ceil(o));if(e<=0)return"\u5DF2\u5B8C\u6210";let s=Math.floor(e/3600),t=Math.floor(e%3600/60),a=e%60;return s>0?`${s}\u6642${t>0?t+"\u5206":""}`:t>0?`${t}\u5206${a>0&&t<5?a+"\u79D2":""}`:`${a}\u79D2`}var at="tower_camp_v1_";function rt(){let o=[];return Object.values(L).forEach(e=>{e.forEach(s=>{s.price===0&&o.push(s.id)})}),o}function tt(){return{version:1,created:!1,avatar:{...T},ownedOutfits:rt(),upgrades:[],plots:Array.from({length:12},(o,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0}}}function z(o){let e=tt();if(!o||typeof o!="object")return e;let s=Array.from({length:12},(a,i)=>{let c=Array.isArray(o.plots)&&o.plots[i]?o.plots[i]:null;return{index:i,cropId:c&&$[c.cropId]?c.cropId:null,plantedAt:c&&Number(c.plantedAt)||0,watered:!!(c&&c.watered)}}),t=new Set([...e.ownedOutfits,...Array.isArray(o.ownedOutfits)?o.ownedOutfits:[]]);return{version:1,created:!!o.created,avatar:{...T,...o.avatar||{}},ownedOutfits:[...t],upgrades:Array.isArray(o.upgrades)?[...new Set(o.upgrades)]:[],plots:s,incubators:Array.isArray(o.incubators)?o.incubators.filter(a=>a&&g[a.animalId]):[],animals:Array.isArray(o.animals)?o.animals.filter(a=>a&&g[a.animalId]):[],bag:o.bag&&typeof o.bag=="object"?{...o.bag}:{...e.bag},chest:o.chest&&typeof o.chest=="object"?{...o.chest}:{},stats:{...e.stats,...o.stats||{}}}}var B=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.camp=tt(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${at}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let s=JSON.parse(e);s.camp&&(this.camp=z(s.camp)),Number.isFinite(Number(s.coins))&&(this.coins=Math.max(0,Math.round(Number(s.coins)))),s.nickname&&(this.nickname=String(s.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){if(window.addEventListener("message",e=>{let s=e&&e.data;if(!(!s||typeof s!="object")&&s.type==="TOWER_SESSION_SNAPSHOT"){this.isAuthenticated=!!s.isAuthenticated,this.playerId=s.playerId||"",this.guestId=s.guestId||"guest";let t=s.playerData||{};Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname)),Array.isArray(t.logs)&&(this.logs=t.logs.slice(0,30)),t.camp?this.camp=z(t.camp):this._loadLocalFallback(),this._saveLocal(),this.emit()}}),this.isEmbedded)try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(s=>s(e))}emit(){this.listeners.forEach(e=>e(this))}persist(e=""){this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>{try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,persistCloud:!0,reason:e},"*")}catch{}},120))}exitToLobby(){this.persist("\u96E2\u958B\u6C42\u751F\u71DF\u5730"),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"1F"},"*"):window.location.href="../index.html"}addLog(e,s){let t={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:s};this.logs=[t,...this.logs||[]].slice(0,30)}mutateCoins(e,s=""){let t=Math.round(this.coins+e);return t<0?!1:(this.coins=t,e>0&&(this.camp.stats.totalEarned+=e),s&&this.addLog(e,s),this.persist(s),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}getUnlockedPlotCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getPenCapacity(){return this.hasUpgrade("pen_6")?6:3}getChestCapacity(){return this.hasUpgrade("chest_40")?40:20}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,s)=>e+(Number(s)||0),0)}addItem(e,s,t=1){let a=e==="chest"?this.camp.chest:this.camp.bag;a[s]=(a[s]||0)+t,a[s]<=0&&delete a[s]}getItemCount(e,s=!1){return(this.camp.bag[e]||0)+(s&&this.camp.chest[e]||0)}saveAvatar(e,s=!0){this.camp.avatar={...this.camp.avatar,...e},s&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,s){let a=(L[e]||[]).find(c=>c.id===s);if(!a)return!1;let i=this.camp.ownedOutfits.includes(s);if(!i){if(this.coins<a.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${a.price} \u5E63`),!1;this.mutateCoins(-a.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${a.name}`),this.camp.ownedOutfits.push(s)}return this.camp.avatar[e]=s,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(i?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${a.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${a.name}\u300D\uFF01`),!0}getPlotProgress(e,s=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let t=$[e.cropId],a=e.watered?t.growSec*.8:t.growSec,i=Math.max(0,(s-e.plantedAt)/1e3),c=Math.min(1,i/a),n=Math.max(0,a-i);return{state:c>=1?"ready":"growing",pct:c,remSec:n}}plantPlot(e,s){if(e>=this.getUnlockedPlotCount())return this.toast("\u{1F512} \u5C1A\u672A\u89E3\u9396\u6B64\u8FB2\u5730\uFF0C\u8ACB\u81F3\u78BC\u982D\u5546\u4EBA\u8655\u64F4\u5145\uFF01"),!1;let t=this.camp.plots[e],a=$[s];if(!t||!a||t.cropId)return!1;let i=`seed_${s}`;if((this.camp.bag[i]||0)>0)this.addItem("bag",i,-1);else if(a.seedPrice!==0)if(this.coins>=a.seedPrice)this.mutateCoins(-a.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${a.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${a.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u4EE5\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return t.cropId=s,t.plantedAt=Date.now(),t.watered=!1,this.persist(`\u7A2E\u690D ${a.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${a.icon} ${a.name}\uFF01`),!0}waterPlot(e){let s=this.camp.plots[e];return!s||!s.cropId?!1:s.watered?(this.toast("\u{1F4A7} \u9019\u584A\u5730\u5DF2\u7D93\u6F86\u904E\u6C34\u56C9\uFF01"),!1):(s.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let s=this.camp.plots[e];if(!s||!s.cropId||this.getPlotProgress(s).state!=="ready")return!1;let a=$[s.cropId];return this.addItem("bag",`crop_${a.id}`,1),s.cropId=null,s.plantedAt=0,s.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${a.name}`),this.toast(`\u{1F389} \u6536\u6210 ${a.icon} ${a.name} x1\uFF01`),!0}harvestAllReady(){let e=0,s=Date.now();for(let t=0;t<this.getUnlockedPlotCount();t++){let a=this.camp.plots[t];if(a.cropId&&this.getPlotProgress(a,s).state==="ready"){let i=$[a.cropId];this.addItem("bag",`crop_${i.id}`,1),a.cropId=null,a.plantedAt=0,a.watered=!1,this.camp.stats.harvestedCrops+=1,e++}}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([s,t])=>(this.camp.bag[s]||0)>=t)}cookRecipe(e,s=!1){let t=M.find(a=>a.id===e);if(!t)return!1;if(t.station==="kitchen"&&!this.hasUpgrade("kitchen"))return this.toast("\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u4EBA\u8655\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08100 \u5E63\uFF09\uFF01"),!1;if(!this.canCook(t))return this.toast("\u{1F9FA} \u80CC\u5305\u98DF\u6750\u4E0D\u8DB3\uFF08\u82E5\u653E\u5728\u5132\u7269\u7BB1\u8ACB\u5148\u53D6\u51FA\uFF09"),!1;if(Object.entries(t.ingredients).forEach(([a,i])=>{this.addItem("bag",a,-i)}),this.addItem("bag",t.id,1),this.camp.stats.cookedDishes+=1,s){let a=Math.max(5,Math.round(t.sellPrice*.25));this.mutateCoins(a,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${t.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${t.icon} ${t.name}\uFF0C\u984D\u5916\u7372\u5F97 +${a} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${t.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${t.icon} ${t.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}startIncubate(e){let s=g[e];if(!s)return!1;if(this.getCurrentAnimalSlotsUsed()>=this.getPenCapacity())return this.toast(`\u{1F3E1} \u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getPenCapacity()} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let t=`egg_${e}`;return(this.camp.bag[t]||0)<=0?(this.toast(`\u{1F95A} \u80CC\u5305\u6C92\u6709 ${s.eggName}\uFF0C\u8ACB\u5148\u5230\u78BC\u982D\u5546\u5E97\u8CFC\u8CB7\uFF01`),!1):(this.addItem("bag",t,-1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${s.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${s.eggName} \u653E\u9032\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,s=Date.now()){let t=g[e.animalId],a=Math.max(0,(s-e.startAt)/1e3),i=Math.min(1,a/t.hatchSec);return{ready:i>=1,pct:i,remSec:Math.max(0,t.hatchSec-a)}}hatchEgg(e){let s=this.camp.incubators.findIndex(i=>i.uid===e);if(s<0)return!1;let t=this.camp.incubators[s];if(!this.getEggProgress(t).ready)return!1;let a=g[t.animalId];return this.camp.incubators.splice(s,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:t.animalId,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${a.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${a.animalIcon} ${a.name} \u9032\u5165\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,s=Date.now()){let t=g[e.animalId],a=e.fedCount>0?t.growSec*.5:t.growSec,i=Math.max(0,(s-e.bornAt)/1e3),c=Math.min(1,i/a);return{ready:c>=1,pct:c,remSec:Math.max(0,a-i)}}feedAnimal(e){let s=this.camp.animals.find(a=>a.uid===e);if(!s)return!1;if(s.fedCount>0)return this.toast("\u{1F49B} \u9019\u96BB\u52D5\u7269\u5DF2\u7D93\u5403\u98FD\u52A0\u901F\u4E2D\u56C9\uFF01"),!1;let t=Object.keys(this.camp.bag).find(a=>a.startsWith("crop_")&&this.camp.bag[a]>0);return t?(this.addItem("bag",t,-1),s.fedCount=1,this.persist("\u9935\u98DF\u52D5\u7269"),this.toast(`\u{1F955} \u9935\u98DF ${u[t].name} \u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F 50%\uFF01`),!0):(this.toast("\u{1F331} \u80CC\u5305\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1)}processAnimalToMeat(e){let s=this.camp.animals.findIndex(i=>i.uid===e);if(s<0)return!1;let t=this.camp.animals[s];if(!this.getAnimalProgress(t).ready)return!1;let a=g[t.animalId];return this.camp.animals.splice(s,1),this.addItem("bag",a.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${a.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${a.meatIcon} ${a.meatName} x1\uFF08\u62FF\u53BB\u6599\u7406\u53F0\u52A0\u5DE5\u8CE3\u66F4\u8CB4\uFF01\uFF09`),!0}buyItem(e,s=1){let t=u[e];if(!t||typeof t.buyPrice!="number")return!1;let a=t.buyPrice*s;return a>0&&this.coins<a?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${a} \u5E63`),!1):(a>0&&this.mutateCoins(-a,`\u8CFC\u8CB7 ${t.name} x${s}`),this.addItem("bag",e,s),this.persist(`\u8CFC\u8CB7 ${t.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${t.icon} ${t.name} x${s}`),!0)}sellItem(e,s=1){let t=u[e],a=this.camp.bag[e]||0;if(!t||!t.sellPrice||a<s)return!1;this.addItem("bag",e,-s);let i=t.sellPrice*s;return this.mutateCoins(i,`\u8CA9\u8CE3 ${t.name} x${s}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${t.name} x${s}\uFF0C\u7372\u5F97 +${i} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,s=0;return Object.entries({...this.camp.bag}).forEach(([t,a])=>{let i=u[t];!i||!i.sellPrice||a<=0||(i.category==="crop"||i.category==="meat"||i.category==="dish")&&(this.addItem("bag",t,-a),e+=i.sellPrice*a,s+=a)}),s===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${s} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u4EBA\u6536\u8CFC\u4E86 ${s} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let s=U.find(t=>t.id===e);return!s||this.hasUpgrade(e)?!1:s.requires&&!this.hasUpgrade(s.requires)?(this.toast("\u{1F512} \u8ACB\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF01"),!1):this.coins<s.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${s.price} \u5E63`),!1):(this.camp.upgrades.push(e),this.mutateCoins(-s.price,`\u5347\u7D1A\uFF1A${s.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${s.name}\uFF01`),!0)}moveToChest(e,s=1){return(this.camp.bag[e]||0)<s?!1:this.getTotalChestCount()+s>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-s),this.addItem("chest",e,s),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,s=1){return(this.camp.chest[e]||0)<s?!1:(this.addItem("chest",e,-s),this.addItem("bag",e,s),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}};function et(o,e,s){let t=o.find(a=>a.id===e);return t?t.hex||t.color:s}function E(o,e){let s=L[o]||[];return s.find(t=>t.id===e)||s[0]||{}}function w(o,e=.82){let s=(o||"#888888").replace("#",""),t=parseInt(s.length===3?s.split("").map(n=>n+n).join(""):s,16),a=Math.max(0,Math.min(255,Math.round((t>>16&255)*e))),i=Math.max(0,Math.min(255,Math.round((t>>8&255)*e))),c=Math.max(0,Math.min(255,Math.round((t&255)*e)));return`#${((1<<24)+(a<<16)+(i<<8)+c).toString(16).slice(1)}`}function nt(o){if(!o||!o.color)return"";if(o.id==="back_cape_sunset")return`
      <g class="pd-back">
        <path d="M72 132 L48 232 Q100 246 152 232 L128 132 Z" fill="${o.color}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
        <path d="M51 220 Q100 234 149 220 L152 232 Q100 246 48 232 Z" fill="${o.accent||"#f7c873"}" stroke="#2b2420" stroke-width="2.5"/>
      </g>
    `;let e=o.color,s=o.accent||"#d4b483";return`
    <g class="pd-back">
      <!-- \u7761\u588A\u6372 -->
      <rect x="58" y="122" width="84" height="22" rx="11" fill="${s}" stroke="#2b2420" stroke-width="3"/>
      <circle cx="64" cy="133" r="8" fill="${w(s,.85)}" stroke="#2b2420" stroke-width="2"/>
      <!-- \u80CC\u5305\u4E3B\u9AD4 -->
      <rect x="64" y="136" width="72" height="58" rx="14" fill="${e}" stroke="#2b2420" stroke-width="3"/>
      <rect x="57" y="152" width="12" height="26" rx="5" fill="${w(e,.85)}" stroke="#2b2420" stroke-width="2.5"/>
      <rect x="131" y="152" width="12" height="26" rx="5" fill="${w(e,.85)}" stroke="#2b2420" stroke-width="2.5"/>
    </g>
  `}function ct(o,e){let s=w(e,.78);return o==="hush_cut"?`<path d="M56 76 Q46 122 52 152 Q72 162 100 160 Q128 162 148 152 Q154 122 144 76 Z" fill="${s}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`:o==="butterfly_cut"?`
      <path d="M52 74 Q36 124 44 176 Q70 190 100 186 Q130 190 156 176 Q164 124 148 74 Z" fill="${s}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
      <path d="M48 134 Q36 156 48 172" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round"/>
      <path d="M152 134 Q164 156 152 172" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round"/>
    `:o==="french_bob"?`<path d="M54 74 Q42 114 54 134 Q78 142 100 140 Q122 142 146 134 Q158 114 146 74 Z" fill="${s}" stroke="#2b2420" stroke-width="3"/>`:o==="sleek_bob"?`<path d="M55 72 L49 138 Q100 144 151 138 L145 72 Z" fill="${s}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`:o==="high_bun"?`
      <circle cx="100" cy="30" r="20" fill="${e}" stroke="#2b2420" stroke-width="3"/>
      <rect x="84" y="42" width="32" height="8" rx="4" fill="#e85d5d" stroke="#2b2420" stroke-width="2.5"/>
    `:o==="soft_mullet"?`<path d="M60 88 L48 146 L70 138 L100 150 L130 138 L152 146 L140 88 Z" fill="${s}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`:""}function lt(o,e){let s=w(e,1.18),t=`<path d="M54 84 Q54 36 100 36 Q146 36 146 84 Q138 64 100 62 Q62 64 54 84 Z" fill="${e}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`,a=`<path d="M74 52 Q100 44 126 52" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,i="";return o==="hush_cut"?i=`
      <path d="M56 76 Q66 92 78 72 Q90 92 100 70 Q110 92 122 72 Q134 92 144 76 Q132 56 100 56 Q68 56 56 76 Z" fill="${e}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M54 80 Q50 116 62 134" fill="none" stroke="${e}" stroke-width="8" stroke-linecap="round"/>
      <path d="M146 80 Q150 116 138 134" fill="none" stroke="${e}" stroke-width="8" stroke-linecap="round"/>
    `:o==="butterfly_cut"?i=`
      <path d="M56 80 Q74 86 98 62 Q100 54 100 54 Q102 62 126 86 Q144 80 144 80 Q136 52 100 50 Q64 52 56 80 Z" fill="${e}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>
    `:o==="french_bob"?i=`<path d="M58 76 Q80 86 100 78 Q120 86 142 76 Q134 54 100 54 Q66 54 58 76 Z" fill="${e}" stroke="#2b2420" stroke-width="2.6"/>`:o==="sleek_bob"?i=`<path d="M58 78 L142 78 Q138 52 100 52 Q62 52 58 78 Z" fill="${e}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>`:o==="high_bun"?i=`
      <path d="M58 78 Q72 64 100 60 Q128 64 142 78 Q134 48 100 48 Q66 48 58 78 Z" fill="${e}" stroke="#2b2420" stroke-width="2.6"/>
      <path d="M58 84 Q54 104 62 114" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
      <path d="M142 84 Q146 104 138 114" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
    `:o==="textured_fringe"?i=`<path d="M54 78 L66 88 L78 72 L92 90 L104 72 L118 89 L132 74 L146 78 Q138 42 100 40 Q62 42 54 78 Z" fill="${e}" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>`:o==="comma_curtain"?i=`
      <path d="M56 80 Q68 92 86 78 Q94 64 100 58 Q106 64 114 78 Q132 92 144 80 Q138 46 100 44 Q62 46 56 80 Z" fill="${e}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>
    `:o==="soft_mullet"?i=`<path d="M56 76 L72 84 L96 72 L116 84 L144 76 Q136 44 100 44 Q64 44 56 76 Z" fill="${e}" stroke="#2b2420" stroke-width="2.6" stroke-linejoin="round"/>`:i=`<path d="M58 68 Q100 58 142 68 Q134 38 100 38 Q66 38 58 68 Z" fill="${e}" stroke="#2b2420" stroke-width="2.8"/>`,`<g class="pd-hair-front">${t}${i}${a}</g>`}function dt(o,e){let s=o.color||"#e88b38",t=o.accent||"#fff3d6",a=e?72:67,i=e?128:133,c=e?76:71,n=e?124:129,h=`<path d="M${a} 134 Q100 128 ${i} 134 L${n} 192 Q100 197 ${c} 192 Z" fill="${s}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`,d="";return o.id==="top_tee_amber"?d=`
      <path d="M84 134 Q100 148 116 134 L106 154 L100 144 L94 154 Z" fill="#d9483b" stroke="#2b2420" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="114" cy="158" r="5" fill="#f5c451" stroke="#2b2420" stroke-width="2"/>
    `:o.id==="top_vest_olive"?d=`
      <path d="M88 134 L100 148 L112 134 Z" fill="#f0eadc" stroke="#2b2420" stroke-width="2.2"/>
      <line x1="100" y1="146" x2="100" y2="192" stroke="#cbd5e1" stroke-width="2.5"/>
      <rect x="78" y="148" width="14" height="14" rx="3" fill="${t}" stroke="#2b2420" stroke-width="2"/>
      <rect x="108" y="148" width="14" height="14" rx="3" fill="${t}" stroke="#2b2420" stroke-width="2"/>
      <rect x="78" y="168" width="15" height="15" rx="3" fill="${t}" stroke="#2b2420" stroke-width="2"/>
      <rect x="107" y="168" width="15" height="15" rx="3" fill="${t}" stroke="#2b2420" stroke-width="2"/>
    `:o.id==="top_hoodie_sky"?d=`
      <path d="M80 134 Q100 146 120 134" fill="none" stroke="${w(s,.8)}" stroke-width="6" stroke-linecap="round"/>
      <line x1="93" y1="138" x2="93" y2="158" stroke="${t}" stroke-width="3" stroke-linecap="round"/>
      <line x1="107" y1="138" x2="107" y2="158" stroke="${t}" stroke-width="3" stroke-linecap="round"/>
      <path d="M80 168 L120 168 L124 188 L76 188 Z" fill="${t}" stroke="#2b2420" stroke-width="2.2" stroke-linejoin="round"/>
    `:o.id==="top_shirt_coral"?d=`
      <path d="M88 134 L100 156 L112 134 Z" fill="#ffffff" stroke="#2b2420" stroke-width="2.2"/>
      <circle cx="100" cy="166" r="2.6" fill="#8c5e35"/>
      <circle cx="100" cy="178" r="2.6" fill="#8c5e35"/>
      <circle cx="84" cy="168" r="5" fill="${t}" opacity="0.85"/>
      <circle cx="116" cy="154" r="4.5" fill="${t}" opacity="0.85"/>
    `:o.id==="top_jacket_noir"?d=`
      <rect x="84" y="124" width="32" height="14" rx="4" fill="#1e222d" stroke="#2b2420" stroke-width="2.5"/>
      <line x1="92" y1="138" x2="106" y2="191" stroke="${t}" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="74" y1="150" x2="126" y2="150" stroke="${t}" stroke-width="2.5" opacity="0.75"/>
    `:o.id==="top_chef_white"?d=`
      <path d="M86 134 Q100 144 114 134 L106 148 L94 148 Z" fill="${t}" stroke="#2b2420" stroke-width="2.2"/>
      <circle cx="91" cy="158" r="2.8" fill="#334155"/><circle cx="109" cy="158" r="2.8" fill="#334155"/>
      <circle cx="91" cy="172" r="2.8" fill="#334155"/><circle cx="109" cy="172" r="2.8" fill="#334155"/>
    `:o.id==="top_royal_gold"&&(d=`
      <rect x="${a-6}" y="130" width="16" height="9" rx="4" fill="${t}" stroke="#2b2420" stroke-width="2.2"/>
      <rect x="${i-10}" y="130" width="16" height="9" rx="4" fill="${t}" stroke="#2b2420" stroke-width="2.2"/>
      <path d="M${a+4} 136 L${n-4} 188" stroke="${t}" stroke-width="7" stroke-linecap="round"/>
    `),`<g class="pd-top">${h}${d}</g>`}function ht(o,e,s,t){let a=o.color||"#b59563",i=e.color||"#6e472b",c=o.id==="bot_shorts_khaki",n=o.id==="bot_skirt_cream",h="";if(n)h=`
      <rect x="78" y="218" width="16" height="36" rx="7" fill="${s}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="106" y="218" width="16" height="36" rx="7" fill="${s}" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M74 190 L126 190 L138 228 Q100 236 62 228 Z" fill="${a}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
      <line x1="88" y1="192" x2="82" y2="230" stroke="${w(a,.82)}" stroke-width="2"/>
      <line x1="100" y1="192" x2="100" y2="232" stroke="${w(a,.82)}" stroke-width="2"/>
      <line x1="112" y1="192" x2="118" y2="230" stroke="${w(a,.82)}" stroke-width="2"/>
    `;else if(c)h=`
      <rect x="78" y="216" width="16" height="38" rx="7" fill="${s}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="106" y="216" width="16" height="38" rx="7" fill="${s}" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M74 190 L126 190 L128 222 L104 222 L100 208 L96 222 L72 222 Z" fill="${a}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
    `;else{let m=t?17:19;h=`
      <rect x="76" y="190" width="${m}" height="64" rx="8" fill="${a}" stroke="#2b2420" stroke-width="3"/>
      <rect x="${124-m}" y="190" width="${m}" height="64" rx="8" fill="${a}" stroke="#2b2420" stroke-width="3"/>
      <rect x="75" y="188" width="50" height="16" rx="6" fill="${a}" stroke="#2b2420" stroke-width="2.6"/>
      ${o.id==="bot_cargo_charcoal"?`<rect x="71" y="212" width="8" height="16" rx="2" fill="${w(a,.82)}" stroke="#2b2420" stroke-width="2"/><rect x="121" y="212" width="8" height="16" rx="2" fill="${w(a,.82)}" stroke="#2b2420" stroke-width="2"/>`:""}
      ${o.id==="bot_pants_royal"?'<line x1="78" y1="196" x2="78" y2="246" stroke="#f5c451" stroke-width="3"/><line x1="122" y1="196" x2="122" y2="246" stroke="#f5c451" stroke-width="3"/>':""}
    `}let d=`
    <rect x="73" y="186" width="54" height="9" rx="4" fill="#5a3b24" stroke="#2b2420" stroke-width="2.4"/>
    <rect x="94" y="185" width="12" height="11" rx="2" fill="#f5c451" stroke="#2b2420" stroke-width="2"/>
  `,p=e.id==="shoe_neon_runner"?"#38bdf8":"#2b2420",f=`
    <g class="pd-shoes">
      <rect x="71" y="246" width="25" height="16" rx="7" fill="${i}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="104" y="246" width="25" height="16" rx="7" fill="${i}" stroke="#2b2420" stroke-width="2.8"/>
      <rect x="70" y="257" width="27" height="5" rx="2.5" fill="${p}"/>
      <rect x="103" y="257" width="27" height="5" rx="2.5" fill="${p}"/>
    </g>
  `;return`${h}${d}${f}`}function pt(o){return!o||!o.color?"":o.id==="hat_straw"?`
      <g class="pd-hat">
        <ellipse cx="100" cy="46" rx="54" ry="12" fill="${o.color}" stroke="#2b2420" stroke-width="3"/>
        <path d="M70 46 Q74 18 100 18 Q126 18 130 46 Z" fill="${o.color}" stroke="#2b2420" stroke-width="3"/>
        <rect x="71" y="37" width="58" height="8" rx="3" fill="${o.accent||"#b84339"}" stroke="#2b2420" stroke-width="2.2"/>
      </g>
    `:o.id==="hat_beanie"?`
      <g class="pd-hat">
        <circle cx="100" cy="18" r="10" fill="#f5efe6" stroke="#2b2420" stroke-width="2.6"/>
        <path d="M58 54 Q62 20 100 20 Q138 20 142 54 Z" fill="${o.color}" stroke="#2b2420" stroke-width="3"/>
        <rect x="54" y="48" width="92" height="14" rx="7" fill="${w(o.color,.9)}" stroke="#2b2420" stroke-width="2.8"/>
      </g>
    `:o.id==="hat_explorer"?`
      <g class="pd-hat">
        <ellipse cx="100" cy="46" rx="52" ry="11" fill="${o.color}" stroke="#2b2420" stroke-width="3"/>
        <path d="M72 45 L78 20 Q100 16 122 20 L128 45 Z" fill="${o.color}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
        <rect x="73" y="38" width="54" height="7" fill="#2a2420"/>
        <rect x="95" y="37" width="10" height="9" rx="2" fill="#f5c451" stroke="#2b2420" stroke-width="1.8"/>
      </g>
    `:o.id==="hat_crown"?`
      <g class="pd-hat">
        <path d="M74 44 L72 20 L88 32 L100 14 L112 32 L128 20 L126 44 Z" fill="${o.color}" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="100" cy="34" r="4.5" fill="${o.accent||"#ef4444"}" stroke="#2b2420" stroke-width="1.8"/>
      </g>
    `:""}function W(o={},e="paperdoll-svg"){let s={...T,...o},t=s.gender==="female",a=et(R,s.skin,"#e8b48a"),i=et(Z,s.hairColor,"#4a3123"),c=E("top",s.top),n=E("bottom",s.bottom),h=E("shoes",s.shoes),d=E("hat",s.hat),p=E("back",s.back),f=["top_hoodie_sky","top_jacket_noir","top_chef_white","top_royal_gold"].includes(c.id),m=c.color||"#e88b38",_=t?54:49,v=t?130:135,N=`
    <g class="pd-arms">
      <!-- \u5DE6\u624B -->
      <rect x="${_}" y="138" width="16" height="48" rx="8" fill="${f?m:a}" stroke="#2b2420" stroke-width="2.8" transform="rotate(10 ${_+8} 140)"/>
      <rect x="${_-1}" y="136" width="18" height="22" rx="8" fill="${m}" stroke="#2b2420" stroke-width="2.8" transform="rotate(10 ${_+8} 140)"/>
      <circle cx="${_+2}" cy="186" r="7" fill="${a}" stroke="#2b2420" stroke-width="2.5"/>
      <!-- \u53F3\u624B -->
      <rect x="${v}" y="138" width="16" height="48" rx="8" fill="${f?m:a}" stroke="#2b2420" stroke-width="2.8" transform="rotate(-10 ${v+8} 140)"/>
      <rect x="${v-1}" y="136" width="18" height="22" rx="8" fill="${m}" stroke="#2b2420" stroke-width="2.8" transform="rotate(-10 ${v+8} 140)"/>
      <circle cx="${v+14}" cy="186" r="7" fill="${a}" stroke="#2b2420" stroke-width="2.5"/>
    </g>
  `,S=t?`
      <ellipse cx="83" cy="92" rx="6.5" ry="7.5" fill="#1e1b24"/>
      <ellipse cx="117" cy="92" rx="6.5" ry="7.5" fill="#1e1b24"/>
      <circle cx="80.5" cy="89" r="2.5" fill="#ffffff"/>
      <circle cx="114.5" cy="89" r="2.5" fill="#ffffff"/>
      <path d="M74 86 L78 88 M126 86 L122 88" stroke="#1e1b24" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M76 80 Q83 76 90 80" fill="none" stroke="${i}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M110 80 Q117 76 124 80" fill="none" stroke="${i}" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="73" cy="102" rx="6.5" ry="3.5" fill="#f48c94" opacity="0.52"/>
      <ellipse cx="127" cy="102" rx="6.5" ry="3.5" fill="#f48c94" opacity="0.52"/>
      <path d="M94 107 Q100 113 106 107" fill="none" stroke="#c85a64" stroke-width="2.5" stroke-linecap="round"/>
    `:`
      <ellipse cx="83" cy="93" rx="6" ry="5.5" fill="#1e1b24"/>
      <ellipse cx="117" cy="93" rx="6" ry="5.5" fill="#1e1b24"/>
      <circle cx="81" cy="91" r="2.1" fill="#ffffff"/>
      <circle cx="115" cy="91" r="2.1" fill="#ffffff"/>
      <line x1="75" y1="82" x2="91" y2="83" stroke="${i}" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="109" y1="83" x2="125" y2="82" stroke="${i}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M93 108 Q100 112 107 108" fill="none" stroke="#8c4e44" stroke-width="2.5" stroke-linecap="round"/>
    `,b=t?`<path d="M60 80 Q60 44 100 44 Q140 44 140 80 Q140 120 100 124 Q60 120 60 80 Z" fill="${a}" stroke="#2b2420" stroke-width="3"/>`:`<path d="M58 80 Q58 44 100 44 Q142 44 142 80 L138 110 Q124 125 100 125 Q76 125 62 110 Z" fill="${a}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>`;return`
    <svg viewBox="0 0 200 275" class="${e}" xmlns="http://www.w3.org/2000/svg">
      <!-- \u67D4\u548C\u5730\u9762\u9670\u5F71 -->
      <ellipse cx="100" cy="262" rx="44" ry="9" fill="rgba(15, 23, 42, 0.28)"/>
      <!-- \u80CC\u5F8C\u9AEE\u5C64 & \u80CC\u98FE -->
      ${nt(p)}
      ${ct(s.hairStyle,i)}
      <!-- \u96D9\u817F\u8207\u978B\u5B50 -->
      ${ht(n,h,a,t)}
      <!-- \u624B\u81C2\u8207\u4E0A\u8863 -->
      ${N}
      ${dt(c,t)}
      <!-- \u8116\u5B50\u8207\u96D9\u8033 -->
      <rect x="91" y="118" width="18" height="18" rx="7" fill="${a}" stroke="#2b2420" stroke-width="2.6"/>
      <circle cx="58" cy="92" r="8" fill="${a}" stroke="#2b2420" stroke-width="2.6"/>
      <circle cx="142" cy="92" r="8" fill="${a}" stroke="#2b2420" stroke-width="2.6"/>
      <!-- \u982D\u90E8\u8207\u4E94\u5B98 -->
      ${b}
      ${S}
      <!-- \u524D\u9AEE\u8207\u5E3D\u5B50 -->
      ${lt(s.hairStyle,i)}
      ${pt(d)}
    </svg>
  `}var Y={tent:`
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#fef3c7" stroke="#2b2420" stroke-width="3"/>
      <path d="M12 46 L32 14 L52 46 Z" fill="#f59e0b" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/>
      <path d="M23 46 L32 28 L41 46 Z" fill="#451a03" stroke="#2b2420" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="32" y1="10" x2="32" y2="16" stroke="#2b2420" stroke-width="3" stroke-linecap="round"/>
      <circle cx="48" cy="24" r="5" fill="#fde047" stroke="#2b2420" stroke-width="2"/>
    </svg>
  `,farm:`
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#dcfce7" stroke="#2b2420" stroke-width="3"/>
      <rect x="12" y="38" width="40" height="12" rx="5" fill="#854d0e" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M32 40 L32 22" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
      <path d="M32 30 Q18 28 18 18 Q28 16 32 26 Z" fill="#4ade80" stroke="#2b2420" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M32 26 Q46 24 46 14 Q36 12 32 22 Z" fill="#22c55e" stroke="#2b2420" stroke-width="2.4" stroke-linejoin="round"/>
    </svg>
  `,campfire:`
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#ffedd5" stroke="#2b2420" stroke-width="3"/>
      <rect x="16" y="42" width="32" height="7" rx="3.5" fill="#78350f" stroke="#2b2420" stroke-width="2.5" transform="rotate(-10 32 45)"/>
      <rect x="16" y="42" width="32" height="7" rx="3.5" fill="#92400e" stroke="#2b2420" stroke-width="2.5" transform="rotate(10 32 45)"/>
      <path d="M32 13 Q45 25 42 38 Q38 44 32 44 Q24 44 22 36 Q20 26 32 13 Z" fill="#f97316" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M32 24 Q39 32 36 40 Q32 43 28 39 Q26 32 32 24 Z" fill="#fde047"/>
    </svg>
  `,animals:`
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#fce7f3" stroke="#2b2420" stroke-width="3"/>
      <path d="M18 40 Q18 26 32 26 Q46 26 46 40 L44 48 Q32 52 20 48 Z" fill="#d97706" stroke="#2b2420" stroke-width="2.6"/>
      <path d="M32 14 Q43 16 43 29 Q43 40 32 40 Q21 40 21 29 Q21 16 32 14 Z" fill="#fef3c7" stroke="#2b2420" stroke-width="2.8"/>
      <path d="M24 27 L30 30 L34 26 L40 29" fill="none" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,merchant:`
    <svg viewBox="0 0 64 64" class="loc-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="#e0f2fe" stroke="#2b2420" stroke-width="3"/>
      <path d="M14 26 L18 16 L46 16 L50 26 Z" fill="#ef4444" stroke="#2b2420" stroke-width="2.8" stroke-linejoin="round"/>
      <rect x="18" y="26" width="28" height="22" rx="3" fill="#b45309" stroke="#2b2420" stroke-width="2.8"/>
      <circle cx="32" cy="37" r="7" fill="#fbbf24" stroke="#2b2420" stroke-width="2.2"/>
      <text x="32" y="40.5" text-anchor="middle" font-size="9" font-weight="900" fill="#78350f">$</text>
    </svg>
  `};function st(){return`
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" class="camp-bg-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60b6f7"/>
          <stop offset="65%" stop-color="#9be0ff"/>
          <stop offset="100%" stop-color="#dcf4ff"/>
        </linearGradient>
        <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7cd465"/>
          <stop offset="100%" stop-color="#53ab47"/>
        </linearGradient>
        <linearGradient id="cliffGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9b6a44"/>
          <stop offset="45%" stop-color="#765138"/>
          <stop offset="100%" stop-color="#4e4652"/>
        </linearGradient>
      </defs>

      <!-- \u5929\u7A7A\u8207\u592A\u967D -->
      <rect width="1200" height="800" fill="url(#skyGrad)"/>
      <circle cx="170" cy="140" r="56" fill="#fef08a" opacity="0.88"/>
      <circle cx="170" cy="140" r="82" fill="#fef08a" opacity="0.22"/>

      <!-- \u6F02\u6D6E\u96F2\u6735 -->
      <g fill="#ffffff" opacity="0.9">
        <ellipse cx="340" cy="150" rx="70" ry="26"/><ellipse cx="380" cy="136" rx="45" ry="26"/>
        <ellipse cx="940" cy="130" rx="80" ry="28"/><ellipse cx="900" cy="116" rx="50" ry="24"/>
        <ellipse cx="140" cy="640" rx="95" ry="30"/><ellipse cx="1060" cy="660" rx="100" ry="32"/>
      </g>

      <!-- \u6D6E\u7A7A\u5CF6\u4E0B\u65B9\u5CA9\u9AD4 -->
      <path d="M160 470 L1040 470 L930 620 L700 760 L470 730 L260 600 Z" fill="url(#cliffGrad)" stroke="#3d2c22" stroke-width="4" stroke-linejoin="round"/>
      <path d="M160 470 L380 560 L600 520 L860 580 L1040 470 Z" fill="#6b4428" opacity="0.45"/>

      <!-- \u6D6E\u7A7A\u5CF6\u8349\u5730\u8868\u9762 -->
      <ellipse cx="600" cy="450" rx="470" ry="190" fill="url(#grassGrad)" stroke="#387a32" stroke-width="5"/>
      <ellipse cx="600" cy="444" rx="430" ry="165" fill="#84db6d" opacity="0.42"/>

      <!-- \u77F3\u677F\u5C0F\u5F91 -->
      <g fill="#dfd3ba" stroke="#a6977a" stroke-width="2">
        <ellipse cx="460" cy="430" rx="34" ry="15"/>
        <ellipse cx="540" cy="462" rx="38" ry="16"/>
        <ellipse cx="635" cy="482" rx="36" ry="15"/>
        <ellipse cx="745" cy="442" rx="32" ry="14"/>
        <ellipse cx="785" cy="540" rx="34" ry="15"/>
        <ellipse cx="420" cy="525" rx="32" ry="14"/>
      </g>

      <!-- \u88DD\u98FE\u677E\u6A39 -->
      <g>
        <rect x="242" y="292" width="16" height="44" fill="#6b4423"/>
        <polygon points="250,210 206,298 294,298" fill="#2e7d47" stroke="#1e5631" stroke-width="3"/>
        <polygon points="250,175 214,252 286,252" fill="#3a9656" stroke="#1e5631" stroke-width="3"/>

        <rect x="942" y="278" width="16" height="44" fill="#6b4423"/>
        <polygon points="950,196 906,284 994,284" fill="#2e7d47" stroke="#1e5631" stroke-width="3"/>
        <polygon points="950,162 914,240 986,240" fill="#3a9656" stroke="#1e5631" stroke-width="3"/>
      </g>

      <!-- \u78BC\u982D\u6728\u68E7\u677F\u88DD\u98FE -->
      <g transform="translate(820, 545)">
        <rect x="0" y="0" width="110" height="54" rx="8" fill="#a87544" stroke="#4a2e16" stroke-width="3"/>
        <line x1="28" y1="2" x2="28" y2="52" stroke="#6e4724" stroke-width="3"/>
        <line x1="56" y1="2" x2="56" y2="52" stroke="#6e4724" stroke-width="3"/>
        <line x1="84" y1="2" x2="84" y2="52" stroke="#6e4724" stroke-width="3"/>
      </g>
    </svg>
  `}var l=o=>document.getElementById(o),r=new B,y=null,k=null,C="top",A="sell",Q="campfire",I=null;function q(o){let e=l("toast");e&&(e.textContent=o,e.classList.add("show"),clearTimeout(q._t),q._t=setTimeout(()=>e.classList.remove("show"),2600))}r.onToast(q);function it(){l("hudCoins").textContent=r.coins.toLocaleString(),l("hudName").textContent=r.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let o=Object.values(r.camp.bag).reduce((e,s)=>e+(Number(s)||0),0);l("hudBagCount").textContent=String(o)}function F(){y=null,l("modalBackdrop").classList.remove("active"),l("modalBody").innerHTML="",H()}function P(o,e,s){y={type:o,title:e,renderFn:s},l("modalTitle").textContent=e,l("modalBackdrop").classList.add("active"),s()}function O(){y&&typeof y.renderFn=="function"&&y.type!=="avatar"&&y.renderFn()}function D(o=!1){k={...r.camp.avatar},C="top",P("avatar",o?"\u2728 \u5EFA\u7ACB\u4F60\u7684\u6C42\u751F\u89D2\u8272":"\u{1FA9E} \u5E33\u7BF7\u8863\u6AC3\u30FB\u9020\u578B\u8207\u670D\u88DD",()=>{let e=l("modalBody");e.innerHTML=`
      <div class="avatar-editor">
        <div class="avatar-preview-wrap">
          <div id="avatarPreviewStage" class="avatar-preview-stage"></div>
          <div class="preview-hint">2D \u7D19\u5A03\u5A03\u5373\u6642\u9810\u89BD</div>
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
              ${o?"\u26FA \u5B8C\u6210\u5275\u89D2\uFF0C\u958B\u59CB\u6C42\u751F\uFF01":"\u{1F4BE} \u5132\u5B58\u9020\u578B"}
            </button>
          </div>
        </div>
      </div>
    `;let s=l("avatarPreviewStage"),t=()=>{s.innerHTML=W(k,"paperdoll-svg preview-svg"),a()},a=()=>{l("genderRow").innerHTML=[{id:"female",label:"\u2640 \u5973\u751F"},{id:"male",label:"\u2642 \u7537\u751F"}].map(n=>`<button type="button" class="chip ${k.gender===n.id?"active":""}" data-gender="${n.id}">${n.label}</button>`).join(""),l("genderRow").querySelectorAll("button").forEach(n=>{n.onclick=()=>{k.gender=n.dataset.gender,t()}}),l("skinRow").innerHTML=R.map(n=>`<button type="button" class="swatch ${k.skin===n.id?"active":""}" style="background:${n.hex}" title="${n.name}" data-skin="${n.id}"></button>`).join(""),l("skinRow").querySelectorAll("button").forEach(n=>{n.onclick=()=>{k.skin=n.dataset.skin,t()}}),l("hairStyleRow").innerHTML=X.map(n=>`<button type="button" class="chip ${k.hairStyle===n.id?"active":""}" data-hair="${n.id}">${n.name}</button>`).join(""),l("hairStyleRow").querySelectorAll("button").forEach(n=>{n.onclick=()=>{k.hairStyle=n.dataset.hair,t()}}),l("hairColorRow").innerHTML=Z.map(n=>`<button type="button" class="swatch ${k.hairColor===n.id?"active":""}" style="background:${n.hex}" title="${n.name}" data-hcolor="${n.id}"></button>`).join(""),l("hairColorRow").querySelectorAll("button").forEach(n=>{n.onclick=()=>{k.hairColor=n.dataset.hcolor,t()}});let i={top:"\u4E0A\u8863",bottom:"\u4E0B\u88DD",shoes:"\u978B\u5B50",hat:"\u982D\u98FE",back:"\u80CC\u98FE"};l("outfitSlotTabs").innerHTML=Object.entries(i).map(([n,h])=>`<button type="button" class="subtab ${C===n?"active":""}" data-slot="${n}">${h}</button>`).join(""),l("outfitSlotTabs").querySelectorAll("button").forEach(n=>{n.onclick=()=>{C=n.dataset.slot,a()}});let c=L[C]||[];l("outfitGrid").innerHTML=c.map(n=>{let h=r.camp.ownedOutfits.includes(n.id),d=k[C]===n.id;return`
            <button type="button" class="outfit-card ${d?"active":""}" data-oid="${n.id}">
              <span class="outfit-dot" style="background:${n.color||"transparent"};border:${n.color?"none":"1px dashed #94a3b8"}"></span>
              <span class="outfit-name">${n.name}</span>
              <span class="outfit-price">${h?d?"\u5DF2\u7A7F\u8457":"\u5DF2\u64C1\u6709":`\u{1F4B0} ${n.price}`}</span>
            </button>
          `}).join(""),l("outfitGrid").querySelectorAll("button").forEach(n=>{n.onclick=()=>{let h=n.dataset.oid;!r.camp.ownedOutfits.includes(h)&&!r.buyOrEquipOutfit(C,h)||(k[C]=h,t())}})};t(),l("btnSaveAvatar").onclick=()=>{r.saveAvatar(k,!0),K(),F()}})}var j="sweet_potato";function ft(){P("farm","\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let o=r.getUnlockedPlotCount(),e=Date.now(),s=l("modalBody"),t=Object.values($).map(i=>{let c=r.camp.bag[`seed_${i.id}`]||0,n=i.seedPrice===0?"\u514D\u8CBB\u7121\u9650":c>0?`\u5EAB\u5B58 ${c}`:`\u{1F4B0}${i.seedPrice}`;return`
          <button type="button" class="seed-pill ${j===i.id?"active":""}" data-crop="${i.id}">
            <span>${i.icon} ${i.name}</span>
            <small>${x(i.growSec)} \xB7 ${n}</small>
          </button>
        `}).join(""),a=r.camp.plots.map((i,c)=>{if(c>=o)return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!i.cropId)return`
            <button type="button" class="plot-card empty" data-plant="${c}">
              <div class="plot-icon">\u{1F7EB}</div>
              <div class="plot-title">\u7A7A\u5730 #${c+1}</div>
              <small>\u9EDE\u6B64\u7A2E\u690D</small>
            </button>
          `;let n=$[i.cropId],h=r.getPlotProgress(i,e);return h.state==="ready"?`
            <button type="button" class="plot-card ready" data-harvest="${c}">
              <div class="plot-icon">${n.icon}</div>
              <div class="plot-title">${n.name}</div>
              <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
            </button>
          `:`
          <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${c}">
            <div class="plot-icon">${n.icon}</div>
            <div class="plot-title">${n.name}</div>
            <div class="mini-bar"><span data-plot-bar="${c}" style="width:${Math.round(h.pct*100)}%"></span></div>
            <small data-plot-rem="${c}">${x(h.remSec)}</small>
            ${i.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${c}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
          </div>
        `}).join("");s.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${t}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${$[j].name}\u300D</button>
      </div>
      <div class="plots-grid">${a}</div>
    `,s.querySelectorAll("[data-crop]").forEach(i=>{i.onclick=()=>{j=i.dataset.crop,O()}}),s.querySelectorAll("[data-plant]").forEach(i=>{i.onclick=()=>{r.plantPlot(Number(i.dataset.plant),j)}}),s.querySelectorAll("[data-water]").forEach(i=>{i.onclick=()=>{r.waterPlot(Number(i.dataset.water))}}),s.querySelectorAll("[data-harvest]").forEach(i=>{i.onclick=()=>{r.harvestPlot(Number(i.dataset.harvest))}}),l("btnHarvestAll").onclick=()=>r.harvestAllReady(),l("btnPlantAll").onclick=()=>{let i=0;for(let c=0;c<o;c++)if(!r.camp.plots[c].cropId)if(r.plantPlot(c,j))i++;else break;i===0&&q("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}function H(){I&&I.raf&&cancelAnimationFrame(I.raf),I=null}function ut(o){H();let e=M.find(c=>c.id===o);if(!e||!r.canCook(e)){r.cookRecipe(o,!1);return}let s=l("cookMiniGame");if(!s){r.cookRecipe(o,!1);return}s.innerHTML=`
    <div class="fire-game-box">
      <div class="fire-game-title">\u{1F525} \u6293\u6E96\u706B\u5019\u70F9\u8ABF\u300C${e.name}\u300D\uFF08\u7DA0\u8272\u5340 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01\uFF09</div>
      <div class="fire-track">
        <div class="fire-sweet"></div>
        <div class="fire-cursor" id="fireCursor"></div>
      </div>
      <button type="button" class="btn-gold full" id="btnHitFire">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
    </div>
  `;let t=performance.now(),a={pos:0,raf:0};I=a;let i=c=>{let n=(c-t)/1e3*1.45;a.pos=(Math.sin(n*Math.PI)+1)/2;let h=l("fireCursor");h&&(h.style.left=`${a.pos*100}%`),a.raf=requestAnimationFrame(i)};a.raf=requestAnimationFrame(i),l("btnHitFire").onclick=()=>{let c=a.pos>=.38&&a.pos<=.62;H(),r.cookRecipe(o,c)}}function mt(){r.hasUpgrade("kitchen")||(Q="campfire"),P("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let e=l("modalBody"),s=r.hasUpgrade("kitchen"),t=M.filter(i=>i.station===Q);e.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Q==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${Q==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${s?"":"\u{1F512}"}</button>
      </div>
      ${Q==="kitchen"&&!s?`<div class="lock-banner">
              <div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div>
              <button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} 100 \u5E63\uFF09</button>
            </div>`:""}
      <div id="cookMiniGame"></div>
      <div class="recipe-list">
        ${t.map(i=>{let c=Object.entries(i.ingredients).map(([h,d])=>{let p=u[h],f=r.camp.bag[h]||0;return`<span class="${f>=d?"ok":"lack"}">${p.icon}${p.name} ${f}/${d}</span>`}).join(" \uFF0B "),n=r.canCook(i);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${i.icon} ${i.name} <span class="price-tag">\u8CE3 \u{1F4B0}${i.sellPrice}</span></div>
                  <div class="recipe-desc">${i.desc}</div>
                  <div class="recipe-ing">${c}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${i.id}" ${n?"":"disabled"}>\u4E00\u9375\u505A</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${i.id}" ${n?"":"disabled"}>\u{1F525}\u6293\u706B\u5019</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{Q=i.dataset.st,H(),O()}});let a=l("btnQuickUnlockKitchen");a&&(a.onclick=()=>r.buyUpgrade("kitchen")),e.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>r.cookRecipe(i.dataset.cook,!1)}),e.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>ut(i.dataset.fire)})})}function bt(){P("animals","\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let o=l("modalBody"),e=Date.now(),s=r.getPenCapacity(),t=r.getCurrentAnimalSlotsUsed(),a=Object.values(g).map(i=>({a:i,count:r.camp.bag[`egg_${i.id}`]||0})).filter(i=>i.count>0);o.innerHTML=`
      <div class="panel-tip">
        \u7267\u5834\u7A7A\u9593\uFF1A<b>${t} / ${s}</b>\uFF08\u5305\u542B\u5B75\u5316\u4E2D\u8207\u98FC\u990A\u4E2D\uFF09\u3002\u9935\u98DF\u8FB2\u4F5C\u7269\u53EF\u8B93\u52D5\u7269<b>\u6210\u9577\u52A0\u901F 50%</b>\uFF01
      </div>

      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      <div class="chip-row wrap">
        ${a.length>0?a.map(({a:i,count:c})=>`<button type="button" class="btn-secondary" data-incubate="${i.id}">${i.icon} \u5B75\u5316 ${i.eggName}\uFF08\u6301\u6709 ${c}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u4EBA\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>

      <div class="section-head">\u23F3 \u5B75\u5316\u4E2D\uFF08${r.camp.incubators.length}\uFF09</div>
      <div class="card-list">
        ${r.camp.incubators.length===0?'<div class="muted">\u5B75\u86CB\u5DE2\u76EE\u524D\u7A7A\u7A7A\u7684\u3002</div>':r.camp.incubators.map(i=>{let c=g[i.animalId],n=r.getEggProgress(i,e);return`
                    <div class="item-row">
                      <div>
                        <b>${c.icon} ${c.eggName}</b>
                        <div class="mini-bar"><span data-egg-bar="${i.uid}" style="width:${Math.round(n.pct*100)}%"></span></div>
                        <small data-egg-rem="${i.uid}">${n.ready?"\u2728 \u5DF2\u6E96\u5099\u7834\u6BBC\uFF01":`\u5269\u9918 ${x(n.remSec)}`}</small>
                      </div>
                      <button type="button" class="btn-gold btn-sm" data-hatch="${i.uid}" ${n.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                    </div>
                  `}).join("")}
      </div>

      <div class="section-head">\u{1F43E} \u7267\u5834\u98FC\u990A\u4E2D\uFF08${r.camp.animals.length}\uFF09</div>
      <div class="card-list">
        ${r.camp.animals.length===0?'<div class="muted">\u570D\u6B04\u88E1\u9084\u6C92\u6709\u52D5\u7269\u5594\uFF0C\u5FEB\u53BB\u5B75\u4E00\u9846\u86CB\u5427\uFF01</div>':r.camp.animals.map(i=>{let c=g[i.animalId],n=r.getAnimalProgress(i,e);return`
                    <div class="item-row">
                      <div>
                        <b>${c.animalIcon} ${c.name}</b> ${i.fedCount>0?'<span class="tag-boost">\u{1F955}\u52A0\u901F\u4E2D</span>':""}
                        <div class="mini-bar"><span data-ani-bar="${i.uid}" style="width:${Math.round(n.pct*100)}%"></span></div>
                        <small data-ani-rem="${i.uid}">${n.ready?`\u2728 \u5DF2\u9577\u5927\uFF01\u53EF\u52A0\u5DE5\u70BA ${c.meatIcon}${c.meatName}\uFF08\u76F4\u8CE3 ${c.meatSellPrice} \u5E63\uFF09`:`\u6210\u9577\u5269\u9918 ${x(n.remSec)}`}</small>
                      </div>
                      <div class="row-actions">
                        ${!n.ready&&i.fedCount===0?`<button type="button" class="btn-secondary btn-sm" data-feed="${i.uid}">\u{1F955}\u9935\u4F5C\u7269</button>`:""}
                        <button type="button" class="btn-primary btn-sm" data-meat="${i.uid}" ${n.ready?"":"disabled"}>\u{1F4E6}\u52A0\u5DE5\u8089\u54C1</button>
                      </div>
                    </div>
                  `}).join("")}
      </div>
    `,o.querySelectorAll("[data-incubate]").forEach(i=>{i.onclick=()=>r.startIncubate(i.dataset.incubate)}),o.querySelectorAll("[data-hatch]").forEach(i=>{i.onclick=()=>r.hatchEgg(i.dataset.hatch)}),o.querySelectorAll("[data-feed]").forEach(i=>{i.onclick=()=>r.feedAnimal(i.dataset.feed)}),o.querySelectorAll("[data-meat]").forEach(i=>{i.onclick=()=>r.processAnimalToMeat(i.dataset.meat)})})}function gt(){P("merchant","\u2693 \u78BC\u982D\u5546\u4EBA\u30FB\u6536\u8CFC\u8207\u5546\u5E97",()=>{let o=l("modalBody"),e="";if(A==="sell"){let t=Object.entries(r.camp.bag).filter(([i,c])=>c>0&&u[i]&&u[i].sellPrice>0).map(([i,c])=>({item:u[i],qty:c})),a=t.reduce((i,c)=>i+c.item.sellPrice*c.qty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>
            \u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\u4F5C\u7269\uFF0F\u8089\u54C1\uFF0F\u6599\u7406\uFF08\u5171 +${a} \u5E63\uFF09
          </button>
        </div>
        <div class="card-list">
          ${t.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':t.map(({item:i,qty:c})=>`
                  <div class="item-row">
                    <div><b>${i.icon} ${i.name}</b> <small>x${c} \xB7 \u55AE\u50F9 \u{1F4B0}${i.sellPrice}</small></div>
                    <div class="row-actions">
                      <button type="button" class="btn-secondary btn-sm" data-sell1="${i.id}">\u8CE3 1</button>
                      <button type="button" class="btn-gold btn-sm" data-sellall="${i.id}">\u5168\u8CE3 (+${i.sellPrice*c})</button>
                    </div>
                  </div>
                `).join("")}
        </div>
      `}else A==="eggs"?e=`
        <div class="section-head">\u{1F95A} \u8CFC\u8CB7\u52D5\u7269\u86CB</div>
        <div class="card-list">
          ${Object.values(g).map(t=>`
            <div class="item-row">
              <div>
                <b>${t.icon} ${t.eggName}</b> <span class="price-tag">\u{1F4B0}${t.eggPrice}</span>
                <small>\u5B75 ${x(t.hatchSec)} \uFF0B \u990A ${x(t.growSec)} \u2192 ${t.meatName}(${t.meatSellPrice}\u5E63)</small>
              </div>
              <button type="button" class="btn-primary btn-sm" data-buy="egg_${t.id}">\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
        <div class="section-head">\u{1F331} \u8CFC\u8CB7\u4F5C\u7269\u7A2E\u5B50</div>
        <div class="card-list">
          ${Object.values($).map(t=>`
            <div class="item-row">
              <div>
                <b>${t.icon} ${t.seedName}</b> <span class="price-tag">${t.seedPrice===0?"\u514D\u8CBB":`\u{1F4B0}${t.seedPrice}`}</span>
                <small>\u6210\u9577 ${x(t.growSec)} \xB7 \u751F\u83DC ${t.sellPrice} \u5E63</small>
              </div>
              <button type="button" class="btn-secondary btn-sm" data-buy="seed_${t.id}">\u9818\u53D6/\u8CFC\u8CB7</button>
            </div>
          `).join("")}
        </div>
      `:e=`
        <div class="card-list">
          ${U.map(t=>{let a=r.hasUpgrade(t.id),i=t.requires&&!r.hasUpgrade(t.requires);return`
              <div class="item-row">
                <div>
                  <b>${t.icon} ${t.name}</b>
                  <small>${t.desc}</small>
                </div>
                <button type="button" class="${a?"btn-secondary":"btn-gold"} btn-sm" data-up="${t.id}" ${a||i?"disabled":""}>
                  ${a?"\u2705 \u5DF2\u5B8C\u6210":i?"\u{1F512} \u9700\u524D\u7F6E":`\u{1F4B0} ${t.price}`}
                </button>
              </div>
            `}).join("")}
        </div>
      `;o.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${A==="sell"?"active":""}" data-mtab="sell">\u{1F4B0} \u8CE3\u51FA\u8B8A\u73FE</button>
        <button type="button" class="subtab ${A==="eggs"?"active":""}" data-mtab="eggs">\u{1F95A} \u86CB\u8207\u7A2E\u5B50</button>
        <button type="button" class="subtab ${A==="upgrades"?"active":""}" data-mtab="upgrades">\u{1F528} \u71DF\u5730\u5347\u7D1A</button>
      </div>
      ${e}
    `,o.querySelectorAll("[data-mtab]").forEach(t=>{t.onclick=()=>{A=t.dataset.mtab,O()}});let s=l("btnSellAll");s&&(s.onclick=()=>r.sellAllProduce()),o.querySelectorAll("[data-sell1]").forEach(t=>{t.onclick=()=>r.sellItem(t.dataset.sell1,1)}),o.querySelectorAll("[data-sellall]").forEach(t=>{t.onclick=()=>{let a=t.dataset.sellall;r.sellItem(a,r.camp.bag[a]||0)}}),o.querySelectorAll("[data-buy]").forEach(t=>{t.onclick=()=>r.buyItem(t.dataset.buy,1)}),o.querySelectorAll("[data-up]").forEach(t=>{t.onclick=()=>r.buyUpgrade(t.dataset.up)})})}function kt(){P("chest",`\u{1F4E6} \u5E33\u7BF7\u5132\u7269\u7BB1\uFF08${r.getTotalChestCount()} / ${r.getChestCapacity()}\uFF09`,()=>{let o=l("modalBody"),e=Object.entries(r.camp.bag).filter(([t,a])=>a>0&&u[t]),s=Object.entries(r.camp.chest).filter(([t,a])=>a>0&&u[t]);o.innerHTML=`
      <div class="two-col">
        <div>
          <div class="section-head">\u{1F392} \u96A8\u8EAB\u80CC\u5305\uFF08\u9EDE\u64CA\u5B58\u5165\uFF09</div>
          <div class="card-list">
            ${e.length===0?'<div class="muted">\u80CC\u5305\u7A7A\u7A7A\u7684</div>':e.map(([t,a])=>{let i=u[t];return i?`<div class="item-row"><span>${i.icon} ${i.name} x${a}</span><button type="button" class="btn-secondary btn-sm" data-put="${t}">\u5B58\u5165 \u2192</button></div>`:""}).join("")}
          </div>
        </div>
        <div>
          <div class="section-head">\u{1F4E6} \u5132\u7269\u7BB1\uFF08\u9EDE\u64CA\u53D6\u51FA\uFF09</div>
          <div class="card-list">
            ${s.length===0?'<div class="muted">\u5132\u7269\u7BB1\u76EE\u524D\u6C92\u6709\u7269\u54C1</div>':s.map(([t,a])=>{let i=u[t];return i?`<div class="item-row"><span>${i.icon} ${i.name} x${a}</span><button type="button" class="btn-primary btn-sm" data-take="${t}">\u2190 \u53D6\u51FA</button></div>`:""}).join("")}
          </div>
        </div>
      </div>
    `,o.querySelectorAll("[data-put]").forEach(t=>{t.onclick=()=>r.moveToChest(t.dataset.put,1)}),o.querySelectorAll("[data-take]").forEach(t=>{t.onclick=()=>r.takeFromChest(t.dataset.take,1)})})}function yt(){P("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let o=l("modalBody"),e=Object.entries(r.camp.bag).filter(([t,a])=>a>0&&u[t]),s=r.camp.stats;o.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${s.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${s.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${s.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${s.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([t,a])=>{let i=u[t];return`
                    <div class="item-row">
                      <span>${i.icon} <b>${i.name}</b> x${a}</span>
                      <span class="muted">${i.sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${i.sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span>
                    </div>
                  `}).join("")}
      </div>
    `})}function $t(o){o==="tent"?wt():o==="farm"?ft():o==="campfire"?mt():o==="animals"?bt():o==="merchant"&&gt()}function wt(){l("mapPins").classList.add("hidden"),l("tentRoom").classList.add("active"),K(),G()}function vt(){l("tentRoom").classList.remove("active"),l("mapPins").classList.remove("hidden")}function K(){let o=W(r.camp.avatar,"paperdoll-svg stage-svg"),e=l("heroStageChar"),s=l("tentHeroChar");e&&(e.innerHTML=o),s&&(s.innerHTML=o)}function G(){let o=Date.now(),e=r.camp,s=r.getUnlockedPlotCount(),t=r.getTotalChestCount(),a=r.getChestCapacity(),i=l("badgeTent");i&&(i.textContent=`\u{1F4E6} ${t}/${a}`,i.className="pin-badge show");let c=l("tentChestSub");c&&(c.textContent=`${t} / ${a}`);let n=e.plots.slice(0,s).filter(b=>b.cropId&&r.getPlotProgress(b,o).state==="ready").length,h=e.plots.slice(0,s).filter(b=>b.cropId&&r.getPlotProgress(b,o).state==="growing").length,d=l("badgeFarm");d&&(n>0?(d.textContent=`\u2728 ${n} \u53EF\u6536\u6210`,d.className="pin-badge show ready"):h>0?(d.textContent=`\u{1F331} ${h} \u6210\u9577\u4E2D`,d.className="pin-badge show"):(d.textContent="\u53EF\u64AD\u7A2E",d.className="pin-badge show"));let p=M.filter(b=>r.canCook(b)).length,f=l("badgeCampfire");f&&(p>0?(f.textContent=`\u{1F373} ${p} \u53EF\u6599\u7406`,f.className="pin-badge show ready"):(f.textContent=r.hasUpgrade("kitchen")?"\u6599\u7406\u53F0\u5DF2\u958B":"\u71DF\u706B\u76F4\u70E4",f.className="pin-badge show"));let m=e.incubators.filter(b=>r.getEggProgress(b,o).ready).length,_=e.animals.filter(b=>r.getAnimalProgress(b,o).ready).length,v=l("badgeAnimals");if(v){let b=m+_;b>0?(v.textContent=`\u2728 ${b} \u5C31\u7DD2`,v.className="pin-badge show ready"):(v.textContent=`${r.getCurrentAnimalSlotsUsed()}/${r.getPenCapacity()} \u96BB`,v.className="pin-badge show")}let N=Object.entries(e.bag).reduce((b,[ot,J])=>{let V=u[ot];return b+(V&&V.sellPrice>0&&J>0?V.sellPrice*J:0)},0),S=l("badgeMerchant");S&&(N>0?(S.textContent=`\u{1F4B0} \u53EF\u8CE3 +${N}`,S.className="pin-badge show ready"):(S.textContent="\u5546\u5E97\u30FB\u5347\u7D1A",S.className="pin-badge show"))}window.addEventListener("DOMContentLoaded",()=>{let o=l("campBackdrop");o&&(o.innerHTML=st()),document.querySelectorAll(".pin-icon[data-icon]").forEach(t=>{let a=t.dataset.icon;Y[a]&&(t.innerHTML=Y[a])}),document.querySelectorAll(".map-pin[data-zone]").forEach(t=>{t.onclick=()=>$t(t.dataset.zone)}),l("heroStageChar").onclick=()=>D(!1),it(),K(),G(),l("btnBackLobby").onclick=()=>r.exitToLobby(),l("btnOpenBag").onclick=()=>yt(),l("btnOpenWardrobe").onclick=()=>D(!1),l("modalClose").onclick=F,l("modalBackdrop").addEventListener("click",t=>{t.target===l("modalBackdrop")&&F()}),l("btnTentChest").onclick=()=>kt(),l("btnTentWardrobe").onclick=()=>D(!1),l("btnTentExit").onclick=()=>vt();let e=JSON.stringify(r.camp.avatar);r.onChange(()=>{it(),G();let t=JSON.stringify(r.camp.avatar);t!==e&&(e=t,K()),y&&y.type==="avatar"&&r.camp.created&&!k?F():O()});let s="";setInterval(()=>{let t=Date.now(),a=r.getUnlockedPlotCount(),i=r.camp.plots.slice(0,a).map(d=>d.cropId&&r.getPlotProgress(d,t).state==="ready"?d.index:-1).filter(d=>d>=0),c=r.camp.incubators.filter(d=>r.getEggProgress(d,t).ready).map(d=>d.uid),n=r.camp.animals.filter(d=>r.getAnimalProgress(d,t).ready).map(d=>d.uid),h=`${i.join(",")}|${c.join(",")}|${n.join(",")}`;if(h!==s&&(s=h,G(),y&&["farm","animals"].includes(y.type))){O();return}if(y&&y.type==="farm")for(let d=0;d<a;d++){let p=r.camp.plots[d];if(!p||!p.cropId)continue;let f=r.getPlotProgress(p,t),m=document.querySelector(`[data-plot-bar="${d}"]`),_=document.querySelector(`[data-plot-rem="${d}"]`);m&&(m.style.width=`${Math.round(f.pct*100)}%`),_&&(_.textContent=x(f.remSec))}else y&&y.type==="animals"&&(r.camp.incubators.forEach(d=>{let p=r.getEggProgress(d,t),f=document.querySelector(`[data-egg-bar="${d.uid}"]`),m=document.querySelector(`[data-egg-rem="${d.uid}"]`);f&&(f.style.width=`${Math.round(p.pct*100)}%`),m&&!p.ready&&(m.textContent=`\u5269\u9918 ${x(p.remSec)}`)}),r.camp.animals.forEach(d=>{let p=r.getAnimalProgress(d,t),f=document.querySelector(`[data-ani-bar="${d.uid}"]`),m=document.querySelector(`[data-ani-rem="${d.uid}"]`);f&&(f.style.width=`${Math.round(p.pct*100)}%`),m&&!p.ready&&(m.textContent=`\u6210\u9577\u5269\u9918 ${x(p.remSec)}`)}))},1e3),setTimeout(()=>{r.camp.created||D(!0)},320)});})();
