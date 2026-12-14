(()=>{var _r=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],It={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},vt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Wn=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],_t={pine:{id:"pine",name:"\u677E\u6A39",seedlingName:"\u677E\u6A39\u82D7",icon:"\u{1F332}",seedPrice:12,growSec:720,woodId:"wood_pine",woodName:"\u677E\u6728\u539F\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_pine",decorName:"\u88DD\u98FE\u677E\u6A39",sellPrice:12},oak:{id:"oak",name:"\u6A61\u6A39",seedlingName:"\u6A61\u6A39\u82D7",icon:"\u{1F333}",seedPrice:35,growSec:2100,woodId:"wood_oak",woodName:"\u6A61\u6728\u539A\u677F",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_oak",decorName:"\u88DD\u98FE\u6A61\u6A39",sellPrice:35},sakura:{id:"sakura",name:"\u6AFB\u82B1\u6A39",seedlingName:"\u6AFB\u82B1\u6A39\u82D7",icon:"\u{1F338}",seedPrice:80,growSec:5400,woodId:"wood_sakura",woodName:"\u73CD\u7A00\u6AFB\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_sakura",decorName:"\u88DD\u98FE\u6AFB\u82B1\u6A39",sellPrice:75}},Xn=[{id:"craft_chair",name:"\u539F\u6728\u4F11\u9592\u6905",icon:"\u{1FA91}",ingredients:{wood_pine:2},sellPrice:36,desc:"\u677E\u6728\u88FD\u6210\u7684\u8F15\u5DE7\u4F11\u9592\u6728\u6905\uFF0C\u5BA4\u5167\u5916\u7686\u53EF\u64FA\u653E\u3002"},{id:"craft_bench",name:"\u7F8A\u6BDB\u9577\u6905",icon:"\u{1F6CB}\uFE0F",ingredients:{wood_pine:2,prod_wool:1},sellPrice:120,desc:"\u92EA\u4E0A\u84EC\u9B06\u7F8A\u6BDB\u5750\u588A\u7684\u96D9\u4EBA\u9577\u6905\uFF0C\u67D4\u8EDF\u8212\u9069\u3002"},{id:"craft_fence",name:"\u6A61\u6728\u82B1\u67B6\u6B04",icon:"\u{1FAB4}",ingredients:{wood_oak:2},sellPrice:85,desc:"\u8CEA\u611F\u539A\u5BE6\u7684\u6A61\u6728\u82B1\u69FD\u570D\u6B04\uFF0C\u70BA\u71DF\u5730\u589E\u6DFB\u751F\u6C23\u3002"},{id:"craft_carpet",name:"\u6696\u5FC3\u7F8A\u6BDB\u6BEF",icon:"\u{1F9F6}",ingredients:{prod_wool:2},sellPrice:190,desc:"\u7D14\u624B\u5DE5\u7DE8\u7E54\u7684\u539A\u5BE6\u7F8A\u6BDB\u5730\u6BEF\uFF0C\u6EAB\u6696\u53C8\u6C23\u6D3E\u3002"},{id:"craft_table",name:"\u6A61\u6728\u5713\u9910\u684C",icon:"\u{1FAB5}",ingredients:{wood_oak:3,wood_pine:1},sellPrice:140,desc:"\u539A\u5BE6\u6A61\u6728\u62FC\u63A5\u7684\u5713\u5F62\u9910\u684C\uFF0C\u805A\u6703\u91CE\u9910\u5FC5\u5099\u3002"},{id:"craft_swing",name:"\u6AFB\u82B1\u96D9\u4EBA\u97A6\u97C6",icon:"\u{1F338}",ingredients:{wood_sakura:2,prod_wool:1},sellPrice:260,desc:"\u5922\u5E7B\u6AFB\u6728\u6253\u9020\u7684\u96D9\u4EBA\u5EAD\u5712\u97A6\u97C6\uFF0C\u5CF6\u5DBC\u4EBA\u6C23\u9020\u666F\u3002"},{id:"craft_gazebo",name:"\u6AFB\u6728\u548C\u98A8\u6DBC\u4EAD",icon:"\u{1F3EE}",ingredients:{wood_sakura:3,wood_oak:2,prod_wool:2},sellPrice:520,desc:"\u73CD\u7A00\u6AFB\u6728\u8207\u7F8A\u6BDB\u7E54\u5E33\u6253\u9020\u7684\u5962\u83EF\u6D77\u5CF6\u6DBC\u4EAD\uFF01"}],xr=[{id:"shop_tv",name:"\u5FA9\u53E4\u6620\u50CF\u7BA1\u96FB\u8996",icon:"\u{1F4FA}",price:4800,desc:"\u5546\u8239\u5E36\u4F86\u7684\u5F69\u8272\u96FB\u8996\uFF0C\u5929\u7DDA\u9084\u6536\u5F97\u5230\u6D77\u5CF6\u983B\u9053\uFF01"},{id:"shop_fridge",name:"\u96D9\u9580\u5C0F\u51B0\u7BB1",icon:"\u{1F9CA}",price:6800,desc:"\u5FA9\u53E4\u8584\u8377\u7DA0\u96FB\u51B0\u7BB1\uFF0C\u51B0\u93AE\u679C\u6C41\u8207\u98DF\u6750\u5FC5\u5099\u3002"},{id:"shop_gramophone",name:"\u9ED1\u81A0\u7559\u8072\u6A5F",icon:"\u{1F4FB}",price:3500,desc:"\u9EC3\u9285\u5587\u53ED\u7559\u8072\u6A5F\uFF0C\u70BA\u71DF\u5730\u8207\u5C0F\u5C4B\u64AD\u653E\u7235\u58EB\u6A02\u3002"},{id:"shop_coffee",name:"\u7FA9\u5F0F\u5496\u5561\u6A5F",icon:"\u2615",price:5600,desc:"\u4E0D\u93FD\u92FC\u6FC3\u7E2E\u5496\u5561\u6A5F\uFF0C\u65E9\u6668\u4F86\u676F\u9999\u9187\u6D77\u5CF6\u62FF\u9435\u3002"},{id:"shop_arcade",name:"\u8FF7\u4F60\u8857\u6A5F\u53F0",icon:"\u{1F579}\uFE0F",price:9500,desc:"\u61F7\u820A\u50CF\u7D20\u98A8\u904A\u6232\u6A5F\u53F0\uFF0C\u87A2\u5E55\u9583\u720D\u9713\u8679\u5149\u5F69\uFF01"},{id:"shop_aquarium",name:"\u73CA\u745A\u71B1\u5E36\u9B5A\u7F38",icon:"\u{1F420}",price:12e3,desc:"\u767C\u5149\u85CD\u6D77\u73BB\u7483\u6C34\u65CF\u7BB1\uFF0C\u88E1\u9762\u6709\u71B1\u5E36\u9B5A\u60A0\u6E38\u3002"}],Ki=[...Xn,...xr],Ge={};Object.values(It).forEach(s=>{Ge[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},Ge[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(_t).forEach(s=>{Ge[`seedling_${s.id}`]={id:`seedling_${s.id}`,name:s.seedlingName,icon:`${s.icon}\u{1F331}`,category:"seedling",treeId:s.id,buyPrice:s.seedPrice,sellPrice:0},Ge[s.woodId]={id:s.woodId,name:s.woodName,icon:s.woodIcon,category:"wood",treeId:s.id,sellPrice:s.sellPrice},Ge[s.decorId]={id:s.decorId,name:s.decorName,icon:s.icon,category:"decor_tree",treeId:s.id,sellPrice:s.sellPrice*2}});Xn.forEach(s=>{Ge[s.id]={id:s.id,name:s.name,icon:s.icon,category:"craft_furn",furnId:s.id,sellPrice:s.sellPrice}});xr.forEach(s=>{Ge[s.id]={id:s.id,name:s.name,icon:s.icon,category:"shop_furn",furnId:s.id,buyPrice:s.price,sellPrice:Math.floor(s.price*.5)}});Object.values(vt).forEach(s=>{Ge[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},Ge[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&(Ge[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Wn.forEach(s=>{Ge[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var Qi=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"forest_6",name:"\u64F4\u5EFA\u6797\u5834\uFF084 \u2192 6 \u683C\uFF09",icon:"\u{1F332}",price:600,desc:"\u64F4\u5927\u5CF6\u5DBC\u6797\u5834\u9762\u7A4D\uFF0C\u540C\u6642\u683D\u7A2E\u6700\u591A 6 \u68F5\u6A39\u6728\u3002"},{id:"forest_9",name:"\u6649\u7D1A\u5927\u578B\u6797\u5834\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F333}",price:1500,requires:"forest_6",desc:"\u5C07\u6797\u5834\u64F4\u5EFA\u81F3 9 \u683C\u6EFF\u7DE8\uFF0C\u7A69\u5B9A\u7522\u51FA\u5927\u91CF\u9AD8\u7D1A\u6728\u6750\u8207\u88DD\u98FE\u6A39\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],ic=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"forest_group",name:"\u5CF6\u5DBC\u6797\u5834\u64F4\u5EFA",icon:"\u{1F332}",steps:["forest_6","forest_9"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function Ht(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),i=Math.floor(e%3600/60),n=e%60;return t>0?`${t}\u6642${i>0?i+"\u5206":""}`:i>0?`${i}\u5206${n>0&&i<5?n+"\u79D2":""}`:`${n}\u79D2`}var Ad="tower_camp_v3_";function sc(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),forestPlots:Array.from({length:9},(s,e)=>({index:e,treeId:null,plantedAt:0,watered:!1})),placedDecors:[],incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function nc(s){let e=sc();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(o,c)=>{let l=Array.isArray(s.plots)&&s.plots[c]?s.plots[c]:null;return{index:c,cropId:l&&It[l.cropId]?l.cropId:null,plantedAt:l&&Number(l.plantedAt)||0,watered:!!(l&&l.watered)}}),i=Array.from({length:9},(o,c)=>{let l=Array.isArray(s.forestPlots)&&s.forestPlots[c]?s.forestPlots[c]:null;return{index:c,treeId:l&&_t[l.treeId]?l.treeId:null,plantedAt:l&&Number(l.plantedAt)||0,watered:!!(l&&l.watered)}}),n=Array.isArray(s.placedDecors)?s.placedDecors.filter(o=>o&&typeof o=="object"&&o.uid&&(_t[o.treeId]||Ki.some(c=>c.id===o.furnId))).map(o=>{let c=!!_t[o.treeId];return{uid:String(o.uid),itemId:String(o.itemId||(c?_t[o.treeId].decorId:o.furnId)),...c?{treeId:String(o.treeId)}:{furnId:String(o.furnId)},x:Number(o.x)||0,z:Number(o.z)||0,rot:Number(o.rot)||0}}):[],r=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),a=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(o=>_r.some(c=>c.id===o)):[...e.placedFurniture];return{version:3,ownedFurniture:[...r],placedFurniture:a,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,forestPlots:i,placedDecors:n,incubators:Array.isArray(s.incubators)?s.incubators.filter(o=>o&&vt[o.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(o=>o&&vt[o.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?s.tentLayout:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,updatedAt:Number(s.updatedAt)||0}}var Er=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=sc(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${Ad}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=nc(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||i!==n;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let a=t.playerData||{};if(Number.isFinite(Number(a.coins))&&(this.coins=Math.max(0,Math.round(Number(a.coins)))),a.nickname&&(this.nickname=String(a.nickname)),typeof a.lastClaimDate=="string"&&(this.lastClaimDate=a.lastClaimDate),Array.isArray(a.logs)&&(this.logs=a.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&(r&&this._loadLocalFallback(),a.camp)){let c=nc(a.camp),l=Number(this.camp&&this.camp.updatedAt)||0,h=Number(c.updatedAt)||0;l===0||h>=l?this.camp=c:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let i={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[i,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let i=Math.round(this.coins+e);return i<0?!1:(this.coins=i,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let i=Number(this.camp.lastTentClaimAt)||e,n=Math.min(t.maxHours,Math.max(0,(e-i)/36e5));return{coins:Math.floor(n*t.incomePerHour),hours:n,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let i=this.camp.bag[e]||0,n=Math.min(i,t),r=t-n;return n>0&&this.addItem("bag",e,-n),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,i=1){let n=e==="chest"?this.camp.chest:this.camp.bag;n[t]=(n[t]||0)+i,n[t]<=0&&delete n[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let n=(OUTFIT_SLOTS[e]||[]).find(a=>a.id===t);if(!n)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<n.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n.price} \u5E63`),!1;this.mutateCoins(-n.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${n.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${n.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${n.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=_r.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let n=this.camp.placedFurniture.indexOf(e);return n>=0?(this.camp.placedFurniture.splice(n,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let i=It[e.cropId],n=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;n&&(r*=.65),e.watered&&(r*=.8);let a=i.growSec*r,o=Math.max(0,(t-e.plantedAt)/1e3),c=Math.min(1,o/a);return{state:c>=1?"ready":"growing",pct:c,remSec:Math.max(0,a-o)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let i=this.camp.plots[e],n=It[t];if(!i||!n||i.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(n.seedPrice!==0)if(this.coins>=n.seedPrice)this.mutateCoins(-n.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${n.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${n.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return i.cropId=t,i.plantedAt=Date.now(),i.watered=!1,this.persist(`\u7A2E\u690D ${n.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${n.icon} ${n.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let i=It[t.cropId];return this.addItem("bag",`crop_${i.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${i.name}`),this.toast(`\u{1F389} \u6536\u6210 ${i.icon} ${i.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let i=0;i<24;i++){if(!this.isPlotUnlocked(i))continue;let n=this.camp.plots[i];n.cropId&&this.getPlotProgress(n,t).state==="ready"&&(this.addItem("bag",`crop_${It[n.cropId].id}`,1),n.cropId=null,n.plantedAt=0,n.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,i])=>this.getTotalItemCount(t)>=i)}cookRecipe(e,t=!1){let i=Wn.find(n=>n.id===e);if(!i)return!1;if(i.station==="kitchen"&&!this.hasUpgrade("kitchen")){let n=Qi.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${n} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(i))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(i.ingredients).forEach(([n,r])=>this.consumeItem(n,r)),this.addItem("bag",i.id,1),this.camp.stats.cookedDishes+=1,t){let n=Math.max(5,Math.round(i.sellPrice*.25));this.mutateCoins(n,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${i.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${i.icon} ${i.name}\uFF0C\u984D\u5916\u7372\u5F97 +${n} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${i.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${i.icon} ${i.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=i=>(i.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let i=vt[e];if(!i)return!1;let n=t===2?2:t===1?1:null;if(n||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?n=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?n=2:n=1),n===2&&!this.hasSecondPen())return!1;let r=n===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(n)>=r)return this.toast(`\u{1F3E1} \u7B2C${n===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let a=`egg_${e}`;return this.getTotalItemCount(a)<=0?!1:(this.consumeItem(a,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:n,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${i.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${i.eggName} \u653E\u9032\u7B2C${n===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let i=vt[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,a=i.hatchSec*r,o=Math.max(0,(t-e.startAt)/1e3),c=Math.min(1,o/a);return{ready:c>=1,pct:c,remSec:Math.max(0,a-o)}}hatchEgg(e){let t=this.camp.incubators.findIndex(a=>a.uid===e);if(t<0)return!1;let i=this.camp.incubators[t];if(!this.getEggProgress(i).ready)return!1;let n=vt[i.animalId],r=i.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:i.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${n.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${n.animalIcon} ${n.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let i=vt[e.animalId],n=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,a=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n>0?Math.max(.1,1-n):1,c=i.growSec*a*o,l=Math.max(0,(t-e.bornAt)/1e3),h=Math.min(1,l/c);return{ready:h>=1,pct:h,remSec:Math.max(0,c-l),boost:n,effectiveGrowSec:c}}feedAnimal(e,t=null){let i=this.camp.animals.find(u=>u.uid===e);if(!i||i.fedCount>0||this.getAnimalProgress(i).ready)return!1;let n=null;if(t){let u=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(u)>0&&Ge[u]?.category==="crop"&&(n=u)}else n=Object.keys(Ge).find(u=>u.startsWith("crop_")&&Ge[u]?.category==="crop"&&this.getTotalItemCount(u)>0);if(!n)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=vt[i.animalId],a=It[Ge[n].cropId],o=a?.feedBoost??.5,c=!!(a&&r?.favCrop===a.id),l=c?Math.min(.9,o*1.5):o,h=Math.round(l*100);return this.consumeItem(n,1),i.fedCount=1,i.fedCropId=a?.id||null,i.fedBoost=l,i.fedFav=c,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${a?a.name:Ge[n].name}`),this.toast(c?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${a.icon}${a.name} \u6210\u9577\u52A0\u901F ${h}%\uFF01`:`${a?a.icon:"\u{1F955}"} \u9935\u98DF ${Ge[n].name}\uFF08\u50F9\u503C ${a?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${h}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let i=vt[e.animalId];if(!i?.byproduct)return null;let n=this.getAnimalProgress(e,t);if(!n.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+n.effectiveGrowSec*1e3,a=Math.max(0,(t-r)/1e3),o=Math.min(1,a/i.byproduct.intervalSec);return{ready:o>=1,pct:o,remSec:Math.max(0,i.byproduct.intervalSec-a),byproduct:i.byproduct}}collectByproduct(e){let t=this.camp.animals.find(n=>n.uid===e);if(!t)return!1;let i=this.getByproductProgress(t);return!i||!i.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",i.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${i.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${i.byproduct.icon} ${i.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let i=this.camp.animals[t];if(!this.getAnimalProgress(i).ready)return!1;let n=vt[i.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",n.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${n.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${n.meatIcon} ${n.meatName} x1\uFF01`),!0}buyItem(e,t=1){let i=Ge[e];if(!i||typeof i.buyPrice!="number")return!1;let n=i.buyPrice*t;return n>0&&this.coins<n?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n} \u5E63`),!1):(n>0&&this.mutateCoins(-n,`\u8CFC\u8CB7 ${i.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${i.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${i.icon} ${i.name} x${t}`),!0)}sellItem(e,t=1){let i=Ge[e],n=this.camp.bag[e]||0;if(!i||!i.sellPrice||n<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(i.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${i.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${i.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([i,n])=>{let r=Ge[i];!r||!r.sellPrice||n<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",i,-n),e+=this.getSellPriceWithBuff(r.sellPrice)*n,t+=n)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=Qi.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let n=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(n.length>0){let r=n.map(a=>Qi.find(o=>o.id===a)?.name||a).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}getUnlockedForestCount(){return this.hasUpgrade("forest_9")?9:this.hasUpgrade("forest_6")?6:4}isForestPlotUnlocked(e){return e>=0&&e<this.getUnlockedForestCount()}getForestProgress(e,t=Date.now()){if(!e||!e.treeId||!_t[e.treeId])return{state:"empty",pct:0,remSec:0};let n=_t[e.treeId].growSec*(e.watered?.8:1),r=Math.max(0,(t-e.plantedAt)/1e3),a=Math.min(1,r/n);return{state:a>=1?"ready":"growing",pct:a,remSec:Math.max(0,n-r),effectiveGrowSec:n}}plantTree(e,t){if(!this.isForestPlotUnlocked(e))return!1;let i=this.camp.forestPlots[e],n=_t[t];if(!i||i.treeId||!n)return!1;let r=`seedling_${n.id}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(n.seedPrice>0){if(this.coins<n.seedPrice)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n.seedPrice.toLocaleString()} \u5E63\u8CFC\u8CB7${n.seedlingName}`),!1;this.mutateCoins(-n.seedPrice,`\u8CFC\u8CB7${n.seedlingName}`)}return i.treeId=t,i.plantedAt=Date.now(),i.watered=!1,this.persist(`\u6797\u5834\u683D\u7A2E\uFF1A${n.name}`),!0}waterForestPlot(e){let t=this.camp.forestPlots[e];return!t||!t.treeId||t.watered?!1:(t.watered=!0,this.persist("\u6797\u5834\u6F86\u6C34"),!0)}chopForestPlot(e,t=!1){let i=this.camp.forestPlots[e];if(!i||!i.treeId||this.getForestProgress(i).state!=="ready")return!1;let r=_t[i.treeId];return this.addItem("bag",r.woodId,r.woodQty),i.treeId=null,i.plantedAt=0,i.watered=!1,t||(this.persist(`\u780D\u4F10${r.name}`),this.toast(`\u{1FA93} \u780D\u4F10\u5B8C\u6210\uFF01\u7372\u5F97 ${r.woodIcon} ${r.woodName} \xD7${r.woodQty}`)),!0}transplantForestPlot(e){let t=this.camp.forestPlots[e];if(!t||!t.treeId||this.getForestProgress(t).state!=="ready")return!1;let n=_t[t.treeId];return this.addItem("bag",n.decorId,1),t.treeId=null,t.plantedAt=0,t.watered=!1,this.persist(`\u79FB\u690D\u88DD\u98FE\u6A39\uFF1A${n.decorName}`),this.toast(`\u{1F332} \u5DF2\u79FB\u690D\u300C${n.decorName}\u300D\u9032\u80CC\u5305\uFF0C\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u64FA\u653E\uFF01`),!0}chopAllForestReady(){let e=0,t=Date.now();for(let i=0;i<9;i++){if(!this.isForestPlotUnlocked(i))continue;let n=this.camp.forestPlots[i];n&&n.treeId&&this.getForestProgress(n,t).state==="ready"&&this.chopForestPlot(i,!0)&&e++}return e>0?(this.persist(`\u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728`),this.toast(`\u{1FA93} \u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728\uFF0C\u6728\u6750\u5DF2\u5B58\u5165\u80CC\u5305\uFF01`)):this.toast("\u{1F332} \u76EE\u524D\u6C92\u6709\u6210\u719F\u7684\u6A39\u6728\u53EF\u780D\u4F10"),e}chopNativePine(){this.addItem("bag","wood_pine",2),this.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF01\u7372\u5F97 \u{1FAB5} \u677E\u6728\u539F\u6728 \xD72")}canCraftFurniture(e){return!e||!e.ingredients?!1:Object.entries(e.ingredients).every(([t,i])=>this.getTotalItemCount(t)>=i)}craftFurniture(e){let t=Xn.find(i=>i.id===e);return t?this.canCraftFurniture(t)?(Object.entries(t.ingredients).forEach(([i,n])=>{this.consumeItem(i,n)}),this.addItem("bag",t.id,1),this.persist(`\u88FD\u4F5C\u5BB6\u5177\uFF1A${t.name}`),this.toast(`\u{1F528} \u6210\u529F\u88FD\u4F5C\u300C${t.icon} ${t.name}\u300D\uFF01\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u6216\u5E33\u7BF7\u5167\u64FA\u653E`),!0):(this.toast("\u{1FAB5} \u6750\u6599\u4E0D\u8DB3\uFF01\u8ACB\u5148\u53BB\u6797\u5834\u780D\u4F10\u6728\u6750\u6216\u7267\u5834\u63A1\u96C6\u7F8A\u6BDB"),!1):!1}placeDecorTree(e,t,i,n=0){let r=Ge[e],a=!!(r&&r.category==="decor_tree"&&_t[r.treeId]),o=!!(r&&(r.category==="craft_furn"||r.category==="shop_furn")&&r.furnId);if(!a&&!o)return null;if((this.camp.placedDecors||[]).length>=50)return this.toast("\u26A0\uFE0F \u5CF6\u4E0A\u88DD\u98FE\u7269\u8207\u5BB6\u5177\u5DF2\u9054\u4E0A\u9650\uFF0850 \u4EF6\uFF09\uFF0C\u8ACB\u5148\u6536\u8D77\u90E8\u5206\u64FA\u8A2D"),null;if(this.getTotalItemCount(e)<=0)return this.toast(`\u80CC\u5305\u6C92\u6709\u300C${r.name}\u300D`),null;this.consumeItem(e,1);let l={uid:`${a?"decor":"cfurn"}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,itemId:e,...a?{treeId:r.treeId}:{furnId:r.furnId},x:Math.round(t*100)/100,z:Math.round(i*100)/100,rot:Math.round(n*1e3)/1e3};return Array.isArray(this.camp.placedDecors)||(this.camp.placedDecors=[]),this.camp.placedDecors.push(l),this.persist(`\u64FA\u653E\u88DD\u98FE\uFF1A${r.name}`),l}updateDecorTreeTransform(e,t,i,n){let r=(this.camp.placedDecors||[]).find(a=>a.uid===e);return r?(r.x=Math.round(t*100)/100,r.z=Math.round(i*100)/100,r.rot=Math.round(n*1e3)/1e3,this.persist("\u8ABF\u6574\u88DD\u98FE\u7269\u4F4D\u7F6E"),!0):!1}storeDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(n=>n.uid===e);if(t<0)return!1;let i=this.camp.placedDecors[t];return this.camp.placedDecors.splice(t,1),this.addItem("bag",i.itemId,1),this.persist(`\u6536\u56DE\u64FA\u8A2D\uFF1A${Ge[i.itemId]?.name||"\u88DD\u98FE\u7269"}`),this.toast(`\u{1F4E6} \u5DF2\u5C07\u300C${Ge[i.itemId]?.name||"\u88DD\u98FE\u7269"}\u300D\u6536\u56DE\u80CC\u5305`),!0}chopDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(r=>r.uid===e);if(t<0)return!1;let i=this.camp.placedDecors[t],n=_t[i.treeId];return this.camp.placedDecors.splice(t,1),n&&(this.addItem("bag",n.woodId,n.woodQty),this.persist(`\u780D\u4F10\u88DD\u98FE\u6A39\uFF1A${n.name}`),this.toast(`\u{1FA93} \u5DF2\u780D\u9664\uFF01\u7372\u5F97 ${n.woodIcon} ${n.woodName} \xD7${n.woodQty}`)),!0}};var Wt={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var kh=1,Fl=2,zi=3,dn=0,Vt=1,Hi=2;var zl=2;var An=100;var Go=204,Fo=205;var Gh=0,Cd=1,Pd=2,cn=0,Ld=1,Id=2,Hd=3,Vl=4,Dd=5,Ud=6;var Fh=300,gs=301,ys=302,zo=303,Vo=304,za=306,un=1e3,Vi=1001,Wo=1002,$t=1003,rc=1004;var to=1005;var Kt=1006,Nd=1007;var na=1008;var Ln=1009;var Wl=1012,zh=1013,an=1014,on=1015,Ys=1016,Vh=1017,Wh=1018,In=1020;var Ti=1023;var Hn=1026,vs=1027,Xh=1028,jh=1029;var $h=1031,qh=1033,io=33776,no=33777,so=33778,ro=33779,ac=35840,oc=35841,lc=35842,cc=35843,Yh=36196,hc=37492,dc=37496,uc=37808,pc=37809,fc=37810,mc=37811,gc=37812,yc=37813,vc=37814,_c=37815,xc=37816,Ec=37817,Mc=37818,bc=37819,wc=37820,Sc=37821,ao=36492,Tc=36494,Rc=36495;var Ac=36284,Cc=36285,Pc=36286;var sa=2300,ra=2301,oo=2302,Lc=2400,Ic=2401,Hc=2402;var Zh=3e3,Dn=3001;var Ri="",xt="srgb",Wi="srgb-linear",Xl="display-p3",Va="display-p3-linear",aa="linear",dt="srgb",oa="rec709",la="p3";var jn=7680;var Xo=35044;var Dc="300 es",jo=1035,_s=2e3,ca=2001,Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uc=1234567,ps=Math.PI/180,Zs=180/Math.PI;function Ci(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Gt[255&s]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function $o(s,e){return(s%e+e)%e}function Vs(s,e,t){return(1-t)*s+t*e}function qo(s){return(s&s-1)==0&&s!==0}function ha(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ai(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function st(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Et={DEG2RAD:ps,RAD2DEG:Zs,generateUUID:Ci,clamp:wt,euclideanModulo:$o,mapLinear:function(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:Vs,damp:function(s,e,t,i){return Vs(s,e,1-Math.exp(-t*i))},pingpong:function(s,e=1){return e-Math.abs($o(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Uc=s);let e=Uc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*ps},radToDeg:function(s){return s*Zs},isPowerOfTwo:qo,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:ha,setQuaternionFromProperEuler:function(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*f,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*f,o*l);break;case"ZYZ":s.set(c*f,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:st,denormalize:Ai},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class s{constructor(e,t,i,n,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=n[0],m=n[3],x=n[6],v=n[1],y=n[4],E=n[7],M=n[2],_=n[5],b=n[8];return r[0]=a*g+o*v+c*M,r[3]=a*m+o*y+c*_,r[6]=a*x+o*E+c*b,r[1]=l*g+h*v+u*M,r[4]=l*m+h*y+u*_,r[7]=l*x+h*E+u*b,r[2]=d*g+p*v+f*M,r[5]=d*m+p*y+f*_,r[8]=d*x+p*E+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(n*l-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(h*t-n*c)*g,e[5]=(n*r-o*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lo=new qe;function Jh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){let s=da("canvas");return s.style.display="block",s}var Nc={};function Ws(s){s in Nc||(Nc[s]=!0,console.warn(s))}var Bc=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Oc=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mr={[Wi]:{transfer:aa,primaries:oa,toReference:s=>s,fromReference:s=>s},[xt]:{transfer:dt,primaries:oa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Va]:{transfer:aa,primaries:la,toReference:s=>s.applyMatrix3(Oc),fromReference:s=>s.applyMatrix3(Bc)},[Xl]:{transfer:dt,primaries:la,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Oc),fromReference:s=>s.applyMatrix3(Bc).convertLinearToSRGB()}},Od=new Set([Wi,Va]),rt={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Od.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let i=Mr[e].toReference;return(0,Mr[t].fromReference)(i(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Mr[s].primaries},getTransfer:function(s){return s===Ri?aa:Mr[s].transfer}};function fs(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function co(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var $n,ua=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$n===void 0&&($n=da("canvas")),$n.width=e.width,$n.height=e.height;let i=$n.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=$n}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*fs(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*fs(t[i]/255)):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ci(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ho(n[a].image)):r.push(ho(n[a]))}else r=ho(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,si=class s extends Pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,c=1009,l=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ci(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Dn?xt:Ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?Dn:Zh}set encoding(e){Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Dn?xt:Ri}};si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=Fh,si.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],g=c[2],m=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,E=(p+1)/2,M=(x+1)/2,_=(h+d)/4,b=(u+g)/4,I=(f+m)/4;return y>E&&y>M?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=_/i,r=b/i):E>M?E<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),i=_/n,r=I/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=b/r,n=I/r),this.set(i,n,r,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Pi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(Ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Dn?xt:Ri),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new si(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends Yo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fa=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=$t,this.minFilter=$t,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=$t,this.minFilter=$t,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],g=r[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||c!==d||l!==p||h!==f){let m=1-o,x=c*d+l*p+h*f+u*g,v=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let M=Math.sqrt(y),_=Math.atan2(M,x*v);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M}let E=o*v;if(c=c*m+d*E,l=l*m+p*E,h=h*m+f*E,u=u*m+g*E,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*u+c*p-l*d,e[t+1]=c*f+h*d+l*u-o*p,e[t+2]=l*f+h*p+o*d-c*u,e[t+3]=h*f-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),p=c(n/2),f=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(r),i*Math.cos(r),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new P,kc=new ri,Li=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),wr.subVectors(this.max,Ds),qn.subVectors(e.a,Ds),Yn.subVectors(e.b,Ds),Zn.subVectors(e.c,Ds),en.subVectors(Yn,qn),tn.subVectors(Zn,Yn),bn.subVectors(qn,Zn);let t=[0,-en.z,en.y,0,-tn.z,tn.y,0,-bn.z,bn.y,en.z,0,-en.x,tn.z,0,-tn.x,bn.z,0,-bn.x,-en.y,en.x,0,-tn.y,tn.x,0,-bn.y,bn.x,0];return!!po(t,qn,Yn,Zn,wr)&&(t=[1,0,0,0,1,0,0,0,1],!!po(t,qn,Yn,Zn,wr)&&(Sr.crossVectors(en,tn),t=[Sr.x,Sr.y,Sr.z],po(t,qn,Yn,Zn,wr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(gi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new P,new P,new P,new P,new P,new P,new P,new P],gi=new P,br=new Li,qn=new P,Yn=new P,Zn=new P,en=new P,tn=new P,bn=new P,Ds=new P,wr=new P,Sr=new P,wn=new P;function po(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){wn.fromArray(s,r);let o=n.x*Math.abs(wn.x)+n.y*Math.abs(wn.y)+n.z*Math.abs(wn.z),c=e.dot(wn),l=t.dot(wn),h=i.dot(wn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fd=new Li,Us=new P,fo=new P,Ii=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Us,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(fo)),this.expandByPoint(Us.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new P,mo=new P,Tr=new P,nn=new P,go=new P,Rr=new P,yo=new P,ji=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){mo.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),nn.copy(this.origin).sub(mo);let r=.5*e.distanceTo(t),a=-this.direction.dot(Tr),o=nn.dot(this.direction),c=-nn.dot(Tr),l=nn.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*c-o,d=a*o-c,f=r*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(mo).addScaledVector(Tr,d),p}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),n=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,n,r){go.subVectors(t,e),Rr.subVectors(i,e),yo.crossVectors(go,Rr);let a,o=this.direction.dot(yo);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}nn.subVectors(this.origin,e);let c=a*this.direction.dot(Rr.crossVectors(nn,Rr));if(c<0)return null;let l=a*this.direction.dot(go.cross(nn));if(l<0||c+l>o)return null;let h=-a*nn.dot(yo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class s{constructor(e,t,i,n,r,a,o,c,l,h,u,d,p,f,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l,h,u,d,p,f,g,m)}set(e,t,i,n,r,a,o,c,l,h,u,d,p,f,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=n,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=f,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Jn.setFromMatrixColumn(e,0).length(),r=1/Jn.setFromMatrixColumn(e,1).length(),a=1/Jn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+f*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=f+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,f=l*h,g=l*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,f=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=f*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,Vd)}lookAt(e,t,i){let n=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),sn.crossVectors(i,ii),sn.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),sn.crossVectors(i,ii)),sn.normalize(),Ar.crossVectors(ii,sn),n[0]=sn.x,n[4]=Ar.x,n[8]=ii.x,n[1]=sn.y,n[5]=Ar.y,n[9]=ii.y,n[2]=sn.z,n[6]=Ar.z,n[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],x=i[14],v=i[3],y=i[7],E=i[11],M=i[15],_=n[0],b=n[4],I=n[8],L=n[12],U=n[1],W=n[5],S=n[9],H=n[13],D=n[2],X=n[6],le=n[10],Z=n[14],G=n[3],O=n[7],k=n[11],j=n[15];return r[0]=a*_+o*U+c*D+l*G,r[4]=a*b+o*W+c*X+l*O,r[8]=a*I+o*S+c*le+l*k,r[12]=a*L+o*H+c*Z+l*j,r[1]=h*_+u*U+d*D+p*G,r[5]=h*b+u*W+d*X+p*O,r[9]=h*I+u*S+d*le+p*k,r[13]=h*L+u*H+d*Z+p*j,r[2]=f*_+g*U+m*D+x*G,r[6]=f*b+g*W+m*X+x*O,r[10]=f*I+g*S+m*le+x*k,r[14]=f*L+g*H+m*Z+x*j,r[3]=v*_+y*U+E*D+M*G,r[7]=v*b+y*W+E*X+M*O,r[11]=v*I+y*S+E*le+M*k,r[15]=v*L+y*H+E*Z+M*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*c*u-n*l*u-r*o*d+i*l*d+n*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+r*a*d-n*a*p+n*l*h-r*c*h)+e[11]*(+t*l*u-t*o*p-r*a*u+i*a*p+r*o*h-i*l*h)+e[15]*(-n*o*h-t*c*u+t*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],x=e[15],v=u*m*l-g*d*l+g*c*p-o*m*p-u*c*x+o*d*x,y=f*d*l-h*m*l-f*c*p+a*m*p+h*c*x-a*d*x,E=h*g*l-f*u*l+f*o*p-a*g*p-h*o*x+a*u*x,M=f*u*c-h*g*c-f*o*d+a*g*d+h*o*m-a*u*m,_=t*v+i*y+n*E+r*M;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=v*b,e[1]=(g*d*r-u*m*r-g*n*p+i*m*p+u*n*x-i*d*x)*b,e[2]=(o*m*r-g*c*r+g*n*l-i*m*l-o*n*x+i*c*x)*b,e[3]=(u*c*r-o*d*r-u*n*l+i*d*l+o*n*p-i*c*p)*b,e[4]=y*b,e[5]=(h*m*r-f*d*r+f*n*p-t*m*p-h*n*x+t*d*x)*b,e[6]=(f*c*r-a*m*r-f*n*l+t*m*l+a*n*x-t*c*x)*b,e[7]=(a*d*r-h*c*r+h*n*l-t*d*l-a*n*p+t*c*p)*b,e[8]=E*b,e[9]=(f*u*r-h*g*r-f*i*p+t*g*p+h*i*x-t*u*x)*b,e[10]=(a*g*r-f*o*r+f*i*l-t*g*l-a*i*x+t*o*x)*b,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*p-t*o*p)*b,e[12]=M*b,e[13]=(h*g*n-f*u*n+f*i*d-t*g*d-h*i*m+t*u*m)*b,e[14]=(f*o*n-a*g*n-f*i*c+t*g*c+a*i*m-t*o*m)*b,e[15]=(a*u*n-h*o*n+h*i*c-t*u*c-a*i*d+t*o*d)*b,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,f=r*u,g=a*h,m=a*u,x=o*u,v=c*l,y=c*h,E=c*u,M=i.x,_=i.y,b=i.z;return n[0]=(1-(g+x))*M,n[1]=(p+E)*M,n[2]=(f-y)*M,n[3]=0,n[4]=(p-E)*_,n[5]=(1-(d+x))*_,n[6]=(m+v)*_,n[7]=0,n[8]=(f+y)*b,n[9]=(m-v)*b,n[10]=(1-(d+g))*b,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Jn.set(n[0],n[1],n[2]).length(),a=Jn.set(n[4],n[5],n[6]).length(),o=Jn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],yi.copy(this);let c=1/r,l=1/a,h=1/o;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=l,yi.elements[5]*=l,yi.elements[6]*=l,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3){let c=this.elements,l=2*r/(t-e),h=2*r/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,f;if(o===_s)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==ca)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),f=-a*r/(a-r)}return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(i-n),u=1/(a-r),d=(t+e)*l,p=(i+n)*h,f,g;if(o===_s)f=(a+r)*u,g=-2*u;else{if(o!==ca)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=r*u,g=-1*u}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Jn=new P,yi=new je,zd=new P(0,0,0),Vd=new P(1,1,1),sn=new P,Ar=new P,ii=new P,Gc=new je,Fc=new ri,ma=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ma.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Wd=0,zc=new P,Kn=new ri,ki=new je,Cr=new P,Ns=new P,Xd=new P,jd=new ri,Vc=new P(1,0,0),Wc=new P(0,1,0),Xc=new P(0,0,1),$d={type:"added"},qd={type:"removed"},Ut=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new ma,i=new ri,n=new P(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new je},normalMatrix:{value:new qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kn.setFromAxisAngle(e,t),this.quaternion.multiply(Kn),this}rotateOnWorldAxis(e,t){return Kn.setFromAxisAngle(e,t),this.quaternion.premultiply(Kn),this}rotateX(e){return this.rotateOnAxis(Vc,e)}rotateY(e){return this.rotateOnAxis(Wc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vc,e)}translateY(e){return this.translateOnAxis(Wc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cr.copy(e):Cr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Ns,Cr,this.up):ki.lookAt(Cr,Ns,this.up),this.quaternion.setFromRotationMatrix(ki),n&&(ki.extractRotation(n.matrixWorld),Kn.setFromRotationMatrix(ki),this.quaternion.premultiply(Kn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent($d)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let r=t[i];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++){let o=n[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Ut.DEFAULT_UP=new P(0,1,0),Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new P,Gi=new P,vo=new P,Fi=new P,Qn=new P,es=new P,jc=new P,_o=new P,xo=new P,Eo=new P,Pr=!1,ln=class s{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),vi.subVectors(e,t),n.cross(vi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){vi.subVectors(n,t),Gi.subVectors(i,t),vo.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Gi),c=vi.dot(vo),l=Gi.dot(Gi),h=Gi.dot(vo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,f=(a*h-o*c)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Fi)!==null&&Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getUV(e,t,i,n,r,a,o,c){return Pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pr=!0),this.getInterpolation(e,t,i,n,r,a,o,c)}static getInterpolation(e,t,i,n,r,a,o,c){return this.getBarycoord(e,t,i,n,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static isFrontFacing(e,t,i,n){return vi.subVectors(i,t),Gi.subVectors(e,t),vi.cross(Gi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),.5*vi.cross(Gi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,r){return Pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Qn.subVectors(n,i),es.subVectors(r,i),_o.subVectors(e,i);let c=Qn.dot(_o),l=es.dot(_o);if(c<=0&&l<=0)return t.copy(i);xo.subVectors(e,n);let h=Qn.dot(xo),u=es.dot(xo);if(h>=0&&u<=h)return t.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Qn,a);Eo.subVectors(e,r);let p=Qn.dot(Eo),f=es.dot(Eo);if(f>=0&&p<=f)return t.copy(r);let g=p*l-c*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(es,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return jc.subVectors(r,n),o=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(jc,o);let x=1/(m+g+d);return a=g*x,o=d*x,t.copy(i).addScaledVector(Qn,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Mo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=rt.workingColorSpace){if(e=$o(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Mo(a,r,e+1/3),this.g=Mo(a,r,e),this.b=Mo(a,r,e-1/3)}return rt.toWorkingColorSpace(this,n),this}setStyle(e,t=xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=Kh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return rt.fromWorkingColorSpace(Ft.copy(this),e),65536*Math.round(wt(255*Ft.r,0,255))+256*Math.round(wt(255*Ft.g,0,255))+Math.round(wt(255*Ft.b,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Ft.copy(this),t);let i=Ft.r,n=Ft.g,r=Ft.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=xt){rt.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,n=Ft.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(rn),this.setHSL(rn.h+e,rn.s+t,rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rn),e.getHSL(Lr);let i=Vs(rn.h,Lr.h,t),n=Vs(rn.s,Lr.s,t),r=Vs(rn.l,Lr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Ie;Ie.NAMES=Kh;var Yd=0,xi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=1,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Fo,this.blendEquation=An,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Go&&(i.blendSrc=this.blendSrc),this.blendDst!==Fo&&(i.blendDst=this.blendDst),this.blendEquation!==An&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mf=Zd();function Zd(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var bt=new P,Ir=new ve,St=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xo&&(e.usage=this.usage),e}};var ga=class extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ya=class extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Oe=class extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Jd=0,hi=new je,bo=new Ut,ts=new P,ni=new Li,Bs=new Li,Dt=new P,it=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?ya:ga)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Oe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new P,1/0);if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(ni.min,Bs.min),ni.expandByPoint(Dt),Dt.addVectors(ni.max,Bs.max),ni.expandByPoint(Dt)):(ni.expandByPoint(Bs.min),ni.expandByPoint(Bs.max))}ni.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Dt.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(e,l),Dt.add(ts)),n=Math.max(n,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,r=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let U=0;U<o;U++)l[U]=new P,h[U]=new P;let u=new P,d=new P,p=new P,f=new ve,g=new ve,m=new ve,x=new P,v=new P;function y(U,W,S){u.fromArray(n,3*U),d.fromArray(n,3*W),p.fromArray(n,3*S),f.fromArray(a,2*U),g.fromArray(a,2*W),m.fromArray(a,2*S),d.sub(u),p.sub(u),g.sub(f),m.sub(f);let H=1/(g.x*m.y-m.x*g.y);isFinite(H)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(H),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(H),l[U].add(x),l[W].add(x),l[S].add(x),h[U].add(v),h[W].add(v),h[S].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let U=0,W=E.length;U<W;++U){let S=E[U],H=S.start;for(let D=H,X=H+S.count;D<X;D+=3)y(i[D+0],i[D+1],i[D+2])}let M=new P,_=new P,b=new P,I=new P;function L(U){b.fromArray(r,3*U),I.copy(b);let W=l[U];M.copy(W),M.sub(b.multiplyScalar(b.dot(W))).normalize(),_.crossVectors(I,W);let S=_.dot(h[U])<0?-1:1;c[4*U]=M.x,c[4*U+1]=M.y,c[4*U+2]=M.z,c[4*U+3]=S}for(let U=0,W=E.length;U<W;++U){let S=E[U],H=S.start;for(let D=H,X=H+S.count;D<X;D+=3)L(i[D+0]),L(i[D+1]),L(i[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new St(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let g=0,m=c.length;g<m;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let x=0;x<h;x++)d[f++]=l[p++]}return new St(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new je,Sn=new ji,Hr=new Ii,qc=new P,is=new P,ns=new P,ss=new P,wo=new P,Dr=new P,Ur=new ve,Nr=new ve,Br=new ve,Yc=new P,Zc=new P,Jc=new P,Or=new P,kr=new P,w=class extends Ut{constructor(e=new it,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(wo.fromBufferAttribute(u,e),a?Dr.addScaledVector(wo,h):Dr.addScaledVector(wo.sub(t),h))}t.add(Dr)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(r),Sn.copy(e.ray).recast(e.near),Hr.containsPoint(Sn.origin)===!1&&(Sn.intersectSphere(Hr,qc)===null||Sn.origin.distanceToSquared(qc)>(e.far-e.near)**2))return;$c.copy(r).invert(),Sn.copy(e.ray).applyMatrix4($c),i.boundingBox!==null&&Sn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Sn)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],x=a[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)n=Gr(this,x,e,i,l,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)n=Gr(this,a,e,i,l,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(c!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],x=a[m.materialIndex];for(let v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));v<y;v+=3)n=Gr(this,x,e,i,l,h,u,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);f<g;f+=3)n=Gr(this,a,e,i,l,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Gr(s,e,t,i,n,r,a,o,c,l){s.getVertexPosition(o,is),s.getVertexPosition(c,ns),s.getVertexPosition(l,ss);let h=(function(u,d,p,f,g,m,x,v){let y;if(y=d.side===Vt?f.intersectTriangle(x,m,g,!0,v):f.intersectTriangle(g,m,x,d.side===dn,v),y===null)return null;kr.copy(v),kr.applyMatrix4(u.matrixWorld);let E=p.ray.origin.distanceTo(kr);return E<p.near||E>p.far?null:{distance:E,point:kr.clone(),object:u}})(s,e,t,i,is,ns,ss,Or);if(h){n&&(Ur.fromBufferAttribute(n,o),Nr.fromBufferAttribute(n,c),Br.fromBufferAttribute(n,l),h.uv=ln.getInterpolation(Or,is,ns,ss,Ur,Nr,Br,new ve)),r&&(Ur.fromBufferAttribute(r,o),Nr.fromBufferAttribute(r,c),Br.fromBufferAttribute(r,l),h.uv1=ln.getInterpolation(Or,is,ns,ss,Ur,Nr,Br,new ve),h.uv2=h.uv1),a&&(Yc.fromBufferAttribute(a,o),Zc.fromBufferAttribute(a,c),Jc.fromBufferAttribute(a,l),h.normal=ln.getInterpolation(Or,is,ns,ss,Yc,Zc,Jc,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};ln.getNormal(is,ns,ss,u.normal),h.face=u}return h}var q=class s extends it{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function f(g,m,x,v,y,E,M,_,b,I,L){let U=E/b,W=M/I,S=E/2,H=M/2,D=_/2,X=b+1,le=I+1,Z=0,G=0,O=new P;for(let k=0;k<le;k++){let j=k*W-H;for(let pe=0;pe<X;pe++){let R=pe*U-S;O[g]=R*v,O[m]=j*y,O[x]=D,l.push(O.x,O.y,O.z),O[g]=0,O[m]=0,O[x]=_>0?1:-1,h.push(O.x,O.y,O.z),u.push(pe/b),u.push(1-k/I),Z+=1}}for(let k=0;k<I;k++)for(let j=0;j<b;j++){let pe=d+j+X*k,R=d+j+X*(k+1),C=d+(j+1)+X*(k+1),F=d+(j+1)+X*k;c.push(pe,R,F),c.push(R,C,F),G+=6}o.addGroup(p,G,L),p+=G,d+=Z}f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,r,4),f("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let i=xs(s[t]);for(let n in i)e[n]=i[n]}return e}function Qh(s){return s.getRenderTarget()===null?s.outputColorSpace:rt.workingColorSpace}var Kd={clone:xs,merge:jt},$i=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ks=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=_s}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zt=class extends Ks{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Zs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ps*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Zs*Math.atan(Math.tan(.5*ps*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ps*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,Jo=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new zt(rs,1,e,t);n.layers=this.layers,this.add(n);let r=new zt(rs,1,e,t);r.layers=this.layers,this.add(r);let a=new zt(rs,1,e,t);a.layers=this.layers,this.add(a);let o=new zt(rs,1,e,t);o.layers=this.layers,this.add(o);let c=new zt(rs,1,e,t);c.layers=this.layers,this.add(c);let l=new zt(rs,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===_s)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ca)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},va=class extends si{constructor(e,t,i,n,r,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:gs,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(Ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Dn?xt:Ri),this.texture=new va(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new q(5,5,5),r=new $i({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:0});r.uniforms.tEquirect.value=t;let a=new w(n,r),o=t.minFilter;return t.minFilter===na&&(t.minFilter=Kt),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},So=new P,Qd=new P,eu=new qe,qt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=So.subVectors(i,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(So),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||eu.getNormalMatrix(e),n=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tn=new Ii,Fr=new P,Es=class{constructor(e=new qt,t=new qt,i=new qt,n=new qt,r=new qt,a=new qt){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],c=n[3],l=n[4],h=n[5],u=n[6],d=n[7],p=n[8],f=n[9],g=n[10],m=n[11],x=n[12],v=n[13],y=n[14],E=n[15];if(i[0].setComponents(c-r,d-l,m-p,E-x).normalize(),i[1].setComponents(c+r,d+l,m+p,E+x).normalize(),i[2].setComponents(c+a,d+h,m+f,E+v).normalize(),i[3].setComponents(c-a,d-h,m-f,E-v).normalize(),i[4].setComponents(c-o,d-u,m-g,E-y).normalize(),t===_s)i[5].setComponents(c+o,d+u,m+g,E+y).normalize();else{if(t!==ca)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(e){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Fr.x=n.normal.x>0?e.max.x:e.min.x,Fr.y=n.normal.y>0?e.max.y:e.min.y,Fr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ed(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function tu(s,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=i.get(n);r&&(s.deleteBuffer(r.buffer),i.delete(n))},update:function(n,r){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer(),p;if(s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=s.HALF_FLOAT}else p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=s.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}})(n,r));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,u=c._updateRange,d=c.updateRanges;if(s.bindBuffer(l,o),u.count===-1&&d.length===0&&s.bufferSubData(l,0,h),d.length!==0){for(let p=0,f=d.length;p<f;p++){let g=d[p];t?s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}c.clearUpdateRanges()}u.count!==-1&&(t?s.bufferSubData(l,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):s.bufferSubData(l,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),c.onUploadCallback()})(a.buffer,n,r),a.version=n.version}}}}var Qt=class s extends it{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=e/o,d=t/c,p=[],f=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let y=0;y<l;y++){let E=y*u-r;f.push(E,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let v=0;v<o;v++){let y=v+l*x,E=v+l*(x+1),M=v+1+l*(x+1),_=v+1+l*x;p.push(y,E,_),p.push(E,M,_)}this.setIndex(p),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},We={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Si={basic:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:jt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:jt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:jt([Ae.points,Ae.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:jt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:jt([Ae.common,Ae.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:jt([Ae.sprite,Ae.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:jt([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:jt([Ae.lights,Ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Si.physical={uniforms:jt([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var zr={r:0,b:0,g:0};function iu(s,e,t,i,n,r,a){let o=new Ie(0),c,l,h=r===!0?0:1,u=null,d=0,p=null;function f(g,m){g.getRGB(zr,Qh(s)),i.buffers.color.setClear(zr.r,zr.g,zr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,f(o,h)},render:function(g,m){let x=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?f(o,h):v&&v.isColor&&(f(v,1),x=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===za)?(l===void 0&&(l=new w(new q(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:xs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=rt.getTransfer(v.colorSpace)!==dt,u===v&&d===v.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new w(new Qt(2,2),new $i({name:"BackgroundMaterial",uniforms:xs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=rt.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===s.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}}}function nu(s,e,t,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function u(M){return i.isWebGL2?s.bindVertexArray(M):r.bindVertexArrayOES(M)}function d(M){return i.isWebGL2?s.deleteVertexArray(M):r.deleteVertexArrayOES(M)}function p(M){let _=[],b=[],I=[];for(let L=0;L<n;L++)_[L]=0,b[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:b,attributeDivisors:I,object:M,attributes:{},index:null}}function f(){let M=l.newAttributes;for(let _=0,b=M.length;_<b;_++)M[_]=0}function g(M){m(M,0)}function m(M,_){let b=l.newAttributes,I=l.enabledAttributes,L=l.attributeDivisors;b[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),L[M]!==_&&((i.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,_),L[M]=_)}function x(){let M=l.newAttributes,_=l.enabledAttributes;for(let b=0,I=_.length;b<I;b++)_[b]!==M[b]&&(s.disableVertexAttribArray(b),_[b]=0)}function v(M,_,b,I,L,U,W){W===!0?s.vertexAttribIPointer(M,_,b,L,U):s.vertexAttribPointer(M,_,b,I,L,U)}function y(){E(),h=!0,l!==c&&(l=c,u(l.object))}function E(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(M,_,b,I,L){let U=!1;if(a){let W=(function(S,H,D){let X=D.wireframe===!0,le=o[S.id];le===void 0&&(le={},o[S.id]=le);let Z=le[H.id];Z===void 0&&(Z={},le[H.id]=Z);let G=Z[X];return G===void 0&&(G=p(i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),Z[X]=G),G})(I,b,_);l!==W&&(l=W,u(l.object)),U=(function(S,H,D,X){let le=l.attributes,Z=H.attributes,G=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let j=le[k],pe=Z[k];if(pe===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),j===void 0||j.attribute!==pe||pe&&j.data!==pe.data)return!0;G++}return l.attributesNum!==G||l.index!==X})(M,I,b,L),U&&(function(S,H,D,X){let le={},Z=H.attributes,G=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let j=Z[k];j===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));let pe={};pe.attribute=j,j&&j.data&&(pe.data=j.data),le[k]=pe,G++}l.attributes=le,l.attributesNum=G,l.index=X})(M,I,b,L)}else{let W=_.wireframe===!0;l.geometry===I.id&&l.program===b.id&&l.wireframe===W||(l.geometry=I.id,l.program=b.id,l.wireframe=W,U=!0)}L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,(function(W,S,H,D){if(i.isWebGL2===!1&&(W.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let X=D.attributes,le=H.getAttributes(),Z=S.defaultAttributeValues;for(let G in le){let O=le[G];if(O.location>=0){let k=X[G];if(k===void 0&&(G==="instanceMatrix"&&W.instanceMatrix&&(k=W.instanceMatrix),G==="instanceColor"&&W.instanceColor&&(k=W.instanceColor)),k!==void 0){let j=k.normalized,pe=k.itemSize,R=t.get(k);if(R===void 0)continue;let C=R.buffer,F=R.type,re=R.bytesPerElement,N=i.isWebGL2===!0&&(F===s.INT||F===s.UNSIGNED_INT||k.gpuType===zh);if(k.isInterleavedBufferAttribute){let se=k.data,z=se.stride,V=k.offset;if(se.isInstancedInterleavedBuffer){for(let ie=0;ie<O.locationSize;ie++)m(O.location+ie,se.meshPerAttribute);W.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<O.locationSize;ie++)g(O.location+ie);s.bindBuffer(s.ARRAY_BUFFER,C);for(let ie=0;ie<O.locationSize;ie++)v(O.location+ie,pe/O.locationSize,F,j,z*re,(V+pe/O.locationSize*ie)*re,N)}else{if(k.isInstancedBufferAttribute){for(let se=0;se<O.locationSize;se++)m(O.location+se,k.meshPerAttribute);W.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let se=0;se<O.locationSize;se++)g(O.location+se);s.bindBuffer(s.ARRAY_BUFFER,C);for(let se=0;se<O.locationSize;se++)v(O.location+se,pe/O.locationSize,F,j,pe*re,pe/O.locationSize*se*re,N)}}else if(Z!==void 0){let j=Z[G];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(O.location,j);break;case 3:s.vertexAttrib3fv(O.location,j);break;case 4:s.vertexAttrib4fv(O.location,j);break;default:s.vertexAttrib1fv(O.location,j)}}}}x()})(M,_,b,I),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:y,resetDefaultState:E,dispose:function(){y();for(let M in o){let _=o[M];for(let b in _){let I=_[b];for(let L in I)d(I[L].object),delete I[L];delete _[b]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let _=o[M.id];for(let b in _){let I=_[b];for(let L in I)d(I[L].object),delete I[L];delete _[b]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let _ in o){let b=o[_];if(b[M.id]===void 0)continue;let I=b[M.id];for(let L in I)d(I[L].object),delete I[L];delete b[M.id]}},initAttributes:f,enableAttribute:g,disableUnusedAttributes:x}}function su(s,e,t,i){let n=i.isWebGL2,r;this.setMode=function(a){r=a},this.render=function(a,o){s.drawArrays(r,a,o),t.update(o,r,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(n)l=s,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](r,a,o,c),t.update(o,r,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(r,a,0,o,0,c);let h=0;for(let u=0;u<c;u++)h+=o[u];t.update(h,r,1)}}}function ru(s,e,t){let i;function n(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=r||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,y=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:v&&y,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function au(s){let e=this,t=null,i=0,n=!1,r=!1,a=new qt,o=new qe,c={value:null,needsUpdate:!1};function l(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=c.value,p!==!0||g===null){let m=d+4*f,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==f;++v,y+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!n||p===null||p.length===0||r&&!g)r?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let x=r?0:i,v=4*x,y=m.clippingState||null;c.value=y,y=l(p,u,v,d);for(let E=0;E!==v;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=x}}}function ou(s){let e=new WeakMap;function t(n,r){return r===zo?n.mapping=gs:r===Vo&&(n.mapping=ys),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===zo||r===Vo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Ko(a.height/2);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var _a=class extends Ks{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=[.125,.215,.35,.446,.526,.582],Os=20,To=new _a,Qc=new Ie,Ro=null,Ao=0,Co=0,Rn=(1+Math.sqrt(5))/2,as=1/Rn,eh=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Rn,as),new P(0,Rn,-as),new P(as,0,Rn),new P(-as,0,Rn),new P(Rn,as,0),new P(-Rn,as,0)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ro=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ro,Ao,Co),e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ro=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Ys,format:Ti,colorSpace:Wi,depthBuffer:!1},n=th(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Kc.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let f=1/p;d>a-4?f=Kc[d-a+4-1]:d===0&&(f=0),l.push(f);let g=1/(p-2),m=-g,x=1+g,v=[m,m,x,m,x,x,m,m,x,x,m,x],y=6,E=6,M=3,_=2,b=1,I=new Float32Array(M*E*y),L=new Float32Array(_*E*y),U=new Float32Array(b*E*y);for(let S=0;S<y;S++){let H=S%3*2/3-1,D=S>2?0:-1,X=[H,D,0,H+2/3,D,0,H+2/3,D+1,0,H,D,0,H+2/3,D+1,0,H,D+1,0];I.set(X,M*E*S),L.set(v,_*E*S);let le=[S,S,S,S,S,S];U.set(le,b*E*S)}let W=new it;W.setAttribute("position",new St(I,M)),W.setAttribute("uv",new St(L,_)),W.setAttribute("faceIndex",new St(U,b)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(r)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Os),h=new P(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:jl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new w(this._lodPlanes[0],e);this._renderer.compile(t,To)}_sceneToCubeUV(e,t,i,n){let r=new zt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Qc),c.toneMapping=cn,c.autoClear=!1;let u=new Nt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),d=new w(new q,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Qc),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(r.up.set(0,a[g],0),r.lookAt(o[g],0,0)):m===1?(r.up.set(0,0,a[g]),r.lookAt(0,o[g],0)):(r.up.set(0,a[g],0),r.lookAt(0,0,o[g]));let x=this._cubeSize;Vr(n,m*x,g>2?x:0,x,x),c.setRenderTarget(n),p&&c.render(d,r),c.render(e,r)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===gs||e.mapping===ys;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new w(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Vr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,To)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=eh[(n-1)%eh.length];this._blur(e,n-1,n,r,a)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new w(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,g=isFinite(r)?1+Math.floor(3*f):Os;g>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],x=0;for(let E=0;E<Os;++E){let M=E/f,_=Math.exp(-M*M/2);m.push(_),E===0?x+=_:E<g&&(x+=2*_)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let y=this._sizeLods[n];Vr(t,3*y*(n>v-4?n-v+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(t),c.render(h,To)}};function th(s,e,t){let i=new Xi(s,e,t);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function ih(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nh(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function jl(){return`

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
	`}function lu(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===zo||r===Vo,o=r===gs||r===ys;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let c=e.get(n);return t===null&&(t=new xa(s)),c=a?t.fromEquirectangular(n,c):t.fromCubemap(n,c),e.set(n,c),c.texture}if(e.has(n))return e.get(n).texture;{let c=n.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,u=6;for(let d=0;d<u;d++)l[d]!==void 0&&h++;return h===u})(c)){t===null&&(t=new xa(s));let l=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,l),n.addEventListener("dispose",i),l.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function cu(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function hu(s,e,t,i){let n={},r=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);for(let u in l.morphAttributes){let d=l.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}l.removeEventListener("dispose",a),delete n[l.id];let h=r.get(l);h&&(e.remove(h),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,x=g.length;m<x;m+=3){let v=g[m+0],y=g[m+1],E=g[m+2];l.push(v,y,y,E,E,v)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,x=g.length/3-1;m<x;m+=3){let v=m+0,y=m+1,E=m+2;l.push(v,y,y,E,E,v)}}}let p=new(Jh(l)?ya:ga)(l,1);p.version=d;let f=r.get(c);f&&e.remove(f),r.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let u in l)e.update(l[u],s.ARRAY_BUFFER);let h=c.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=r.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return r.get(c)}}}function du(s,e,t,i){let n=i.isWebGL2,r,a,o;this.setMode=function(c){r=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){s.drawElements(r,l,a,c*o),t.update(l,r,1)},this.renderInstances=function(c,l,h){if(h===0)return;let u,d;if(n)u=s,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](r,l,a,c*o,h),t.update(l,r,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(c[d]/o,l[d]);else{u.multiDrawElementsWEBGL(r,l,0,a,c,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];t.update(d,r,1)}}}function uu(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function pu(s,e){return s[0]-e[0]}function fu(s,e){return Math.abs(e[1])-Math.abs(s[1])}function mu(s,e,t){let i={},n=new Float32Array(8),r=new WeakMap,a=new ct,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,f=r.get(l);if(f===void 0||f.count!==p){let H=function(){W.dispose(),r.delete(l),l.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let x=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,E=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],b=0;x===!0&&(b=1),v===!0&&(b=2),y===!0&&(b=3);let I=l.attributes.position.count*b,L=1;I>e.maxTextureSize&&(L=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let U=new Float32Array(I*L*4*p),W=new fa(U,I,L,p);W.type=on,W.needsUpdate=!0;let S=4*b;for(let D=0;D<p;D++){let X=E[D],le=M[D],Z=_[D],G=I*L*4*D;for(let O=0;O<X.count;O++){let k=O*S;x===!0&&(a.fromBufferAttribute(X,O),U[G+k+0]=a.x,U[G+k+1]=a.y,U[G+k+2]=a.z,U[G+k+3]=0),v===!0&&(a.fromBufferAttribute(le,O),U[G+k+4]=a.x,U[G+k+5]=a.y,U[G+k+6]=a.z,U[G+k+7]=0),y===!0&&(a.fromBufferAttribute(Z,O),U[G+k+8]=a.x,U[G+k+9]=a.y,U[G+k+10]=a.z,U[G+k+11]=Z.itemSize===4?a.w:1)}}f={count:p,texture:W,size:new ve(I,L)},r.set(l,f),l.addEventListener("dispose",H)}let g=0;for(let x=0;x<u.length;x++)g+=u[x];let m=l.morphTargetsRelative?1:1-g;h.getUniforms().setValue(s,"morphTargetBaseInfluence",m),h.getUniforms().setValue(s,"morphTargetInfluences",u),h.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{let d=u===void 0?0:u.length,p=i[l.id];if(p===void 0||p.length!==d){p=[];for(let v=0;v<d;v++)p[v]=[v,0];i[l.id]=p}for(let v=0;v<d;v++){let y=p[v];y[0]=v,y[1]=u[v]}p.sort(fu);for(let v=0;v<8;v++)v<d&&p[v][1]?(o[v][0]=p[v][0],o[v][1]=p[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(pu);let f=l.morphAttributes.position,g=l.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let y=o[v],E=y[0],M=y[1];E!==Number.MAX_SAFE_INTEGER&&M?(f&&l.getAttribute("morphTarget"+v)!==f[E]&&l.setAttribute("morphTarget"+v,f[E]),g&&l.getAttribute("morphNormal"+v)!==g[E]&&l.setAttribute("morphNormal"+v,g[E]),n[v]=M,m+=M):(f&&l.hasAttribute("morphTarget"+v)===!0&&l.deleteAttribute("morphTarget"+v),g&&l.hasAttribute("morphNormal"+v)===!0&&l.deleteAttribute("morphNormal"+v),n[v]=0)}let x=l.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",x),h.getUniforms().setValue(s,"morphTargetInfluences",n)}}}}function gu(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=e.get(a,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var Ea=class extends si{constructor(e,t,i,n,r,a,o,c,l,h){if((h=h!==void 0?h:Hn)!==Hn&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hn&&(i=an),i===void 0&&h===vs&&(i=In),super(null,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},td=new si,id=new Ea(1,1);id.compareFunction=515;var nd=new fa,sd=new Zo,rd=new va,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function ws(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=sh[n];if(r===void 0&&(r=new Float32Array(n),sh[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Wa(s,e){let t=rh[e];t===void 0&&(t=new Int32Array(e),rh[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function yu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function _u(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function xu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function Eu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;lh.set(i),s.uniformMatrix2fv(this.addr,!1,lh),Pt(t,i)}}function Mu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;oh.set(i),s.uniformMatrix3fv(this.addr,!1,oh),Pt(t,i)}}function bu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;ah.set(i),s.uniformMatrix4fv(this.addr,!1,ah),Pt(t,i)}}function wu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Su(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function Tu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function Ru(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function Au(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Cu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function Pu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function Lu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function Iu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r=this.type===s.SAMPLER_2D_SHADOW?id:td;t.setTexture2D(e||r,n)}function Hu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||sd,n)}function Du(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||rd,n)}function Uu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||nd,n)}function Nu(s,e){s.uniform1fv(this.addr,e)}function Bu(s,e){let t=ws(e,this.size,2);s.uniform2fv(this.addr,t)}function Ou(s,e){let t=ws(e,this.size,3);s.uniform3fv(this.addr,t)}function ku(s,e){let t=ws(e,this.size,4);s.uniform4fv(this.addr,t)}function Gu(s,e){let t=ws(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Fu(s,e){let t=ws(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function zu(s,e){let t=ws(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vu(s,e){s.uniform1iv(this.addr,e)}function Wu(s,e){s.uniform2iv(this.addr,e)}function Xu(s,e){s.uniform3iv(this.addr,e)}function ju(s,e){s.uniform4iv(this.addr,e)}function $u(s,e){s.uniform1uiv(this.addr,e)}function qu(s,e){s.uniform2uiv(this.addr,e)}function Yu(s,e){s.uniform3uiv(this.addr,e)}function Zu(s,e){s.uniform4uiv(this.addr,e)}function Ju(s,e,t){let i=this.cache,n=e.length,r=Wa(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||td,r[a])}function Ku(s,e,t){let i=this.cache,n=e.length,r=Wa(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||sd,r[a])}function Qu(s,e,t){let i=this.cache,n=e.length,r=Wa(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||rd,r[a])}function ep(s,e,t){let i=this.cache,n=e.length,r=Wa(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||nd,r[a])}var Qo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return yu;case 35664:return vu;case 35665:return _u;case 35666:return xu;case 35674:return Eu;case 35675:return Mu;case 35676:return bu;case 5124:case 35670:return wu;case 35667:case 35671:return Su;case 35668:case 35672:return Tu;case 35669:case 35673:return Ru;case 5125:return Au;case 36294:return Cu;case 36295:return Pu;case 36296:return Lu;case 35678:case 36198:case 36298:case 36306:case 35682:return Iu;case 35679:case 36299:case 36307:return Hu;case 35680:case 36300:case 36308:case 36293:return Du;case 36289:case 36303:case 36311:case 36292:return Uu}})(t.type)}},el=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Nu;case 35664:return Bu;case 35665:return Ou;case 35666:return ku;case 35674:return Gu;case 35675:return Fu;case 35676:return zu;case 5124:case 35670:return Vu;case 35667:case 35671:return Wu;case 35668:case 35672:return Xu;case 35669:case 35673:return ju;case 5125:return $u;case 36294:return qu;case 36295:return Yu;case 36296:return Zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ju;case 35679:case 36299:case 36307:return Ku;case 35680:case 36300:case 36308:case 36293:return Qu;case 36289:case 36303:case 36311:case 36292:return ep}})(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Po=/(\w+)(\])?(\[|\.)?/g;function ch(s,e){s.seq.push(e),s.map[e.id]=e}function tp(s,e,t){let i=s.name,n=i.length;for(Po.lastIndex=0;;){let r=Po.exec(i),a=Po.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){ch(t,l===void 0?new Qo(o,s,e):new el(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new tl(o),ch(t,h)),t=h}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);tp(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function hh(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var ip=37297,np=0;function dh(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===c?">":" "} ${f}: ${l[p]}`)}return h.join(`
`)})(s.getShaderSource(e),a)}return n}function sp(s,e){let t=(function(i){let n=rt.getPrimaries(rt.workingColorSpace),r=rt.getPrimaries(i),a;switch(n===r?a="":n===la&&r===oa?a="LinearDisplayP3ToLinearSRGB":n===oa&&r===la&&(a="LinearSRGBToLinearDisplayP3"),i){case Wi:case Va:return[a,"LinearTransferOETF"];case xt:case Xl:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function rp(s,e){let t;switch(e){case Ld:t="Linear";break;case Id:t="Reinhard";break;case Hd:t="OptimizedCineon";break;case Vl:t="ACESFilmic";break;case Ud:t="AgX";break;case Dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function os(s){return s!==""}function uh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ph(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(s){return s.replace(ap,lp)}var op=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function lp(s,e){let t=We[e];if(t===void 0){let i=op.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return il(t)}var cp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(s){return s.replace(cp,hp)}function hp(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function mh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dp(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(S){let H="SHADOWMAP_TYPE_BASIC";return S.shadowMapType===kh?H="SHADOWMAP_TYPE_PCF":S.shadowMapType===Fl?H="SHADOWMAP_TYPE_PCF_SOFT":S.shadowMapType===zi&&(H="SHADOWMAP_TYPE_VSM"),H})(t),l=(function(S){let H="ENVMAP_TYPE_CUBE";if(S.envMap)switch(S.envMapMode){case gs:case ys:H="ENVMAP_TYPE_CUBE";break;case za:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(S){let H="ENVMAP_MODE_REFLECTION";return S.envMap&&S.envMapMode===ys&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(S){let H="ENVMAP_BLENDING_NONE";if(S.envMap)switch(S.combine){case Gh:H="ENVMAP_BLENDING_MULTIPLY";break;case Cd:H="ENVMAP_BLENDING_MIX";break;case Pd:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(S){let H=S.envMapCubeUVHeight;if(H===null)return null;let D=Math.log2(H)-2,X=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:X,maxMip:D}})(t),p=t.isWebGL2?"":(function(S){return[S.extensionDerivatives||S.envMapCubeUVHeight||S.bumpMap||S.normalMapTangentSpace||S.clearcoatNormalMap||S.flatShading||S.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(S.extensionFragDepth||S.logarithmicDepthBuffer)&&S.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",S.extensionDrawBuffers&&S.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(S.extensionShaderTextureLOD||S.envMap||S.transmission)&&S.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(os).join(`
`)})(t),f=(function(S){return[S.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(os).join(`
`)})(t),g=(function(S){let H=[];for(let D in S){let X=S[D];X!==!1&&H.push("#define "+D+" "+X)}return H.join(`
`)})(r),m=n.createProgram(),x,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),x.length>0&&(x+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),v.length>0&&(v+=`
`)):(x=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),v=[p,mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cn?"#define TONE_MAPPING":"",t.toneMapping!==cn?We.tonemapping_pars_fragment:"",t.toneMapping!==cn?rp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,sp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=il(a),a=uh(a,t),a=ph(a,t),o=il(o),o=uh(o,t),o=ph(o,t),a=fh(a),o=fh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=y+x+a,M=y+v+o,_=hh(n,n.VERTEX_SHADER,E),b=hh(n,n.FRAGMENT_SHADER,M);function I(S){if(s.debug.checkShaderErrors){let H=n.getProgramInfoLog(m).trim(),D=n.getShaderInfoLog(_).trim(),X=n.getShaderInfoLog(b).trim(),le=!0,Z=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(le=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,_,b);else{let G=dh(n,_,"vertex"),O=dh(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+G+`
`+O)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):D!==""&&X!==""||(Z=!1);Z&&(S.diagnostics={runnable:le,programLog:H,vertexShader:{log:D,prefix:x},fragmentShader:{log:X,prefix:v}})}n.deleteShader(_),n.deleteShader(b),L=new ms(n,m),U=(function(H,D){let X={},le=H.getProgramParameter(D,H.ACTIVE_ATTRIBUTES);for(let Z=0;Z<le;Z++){let G=H.getActiveAttrib(D,Z),O=G.name,k=1;G.type===H.FLOAT_MAT2&&(k=2),G.type===H.FLOAT_MAT3&&(k=3),G.type===H.FLOAT_MAT4&&(k=4),X[O]={type:G.type,location:H.getAttribLocation(D,O),locationSize:k}}return X})(n,m)}let L,U;n.attachShader(m,_),n.attachShader(m,b),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return L===void 0&&I(this),L},this.getAttributes=function(){return U===void 0&&I(this),U};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=n.getProgramParameter(m,ip)),W},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=np++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=b,this}var up=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sl(e),t.set(e,i)),i}},sl=class{constructor(e){this.id=up++,this.code=e,this.usedTimes=0}};function pp(s,e,t,i,n,r,a){let o=new Js,c=new nl,l=[],h=n.isWebGL2,u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,x,v,y,E){let M=y.fog,_=E.geometry,b=m.isMeshStandardMaterial?y.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||b),L=I&&I.mapping===za?I.image.height:null,U=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let W=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,S=W!==void 0?W.length:0,H,D,X,le,Z=0;if(_.morphAttributes.position!==void 0&&(Z=1),_.morphAttributes.normal!==void 0&&(Z=2),_.morphAttributes.color!==void 0&&(Z=3),U){let lt=Si[U];H=lt.vertexShader,D=lt.fragmentShader}else H=m.vertexShader,D=m.fragmentShader,c.update(m),X=c.getVertexShaderID(m),le=c.getFragmentShaderID(m);let G=s.getRenderTarget(),O=E.isInstancedMesh===!0,k=E.isBatchedMesh===!0,j=!!m.map,pe=!!m.matcap,R=!!I,C=!!m.aoMap,F=!!m.lightMap,re=!!m.bumpMap,N=!!m.normalMap,se=!!m.displacementMap,z=!!m.emissiveMap,V=!!m.metalnessMap,ie=!!m.roughnessMap,fe=m.anisotropy>0,te=m.clearcoat>0,A=m.iridescence>0,ue=m.sheen>0,K=m.transmission>0,Q=fe&&!!m.anisotropyMap,ge=te&&!!m.clearcoatMap,Se=te&&!!m.clearcoatNormalMap,Te=te&&!!m.clearcoatRoughnessMap,Ce=A&&!!m.iridescenceMap,ke=A&&!!m.iridescenceThicknessMap,He=ue&&!!m.sheenColorMap,J=ue&&!!m.sheenRoughnessMap,_e=!!m.specularMap,Pe=!!m.specularColorMap,ye=!!m.specularIntensityMap,xe=K&&!!m.transmissionMap,we=K&&!!m.thicknessMap,ut=!!m.gradientMap,nt=!!m.alphaMap,B=m.alphaTest>0,Re=!!m.alphaHash,De=!!m.extensions,Be=!!_.attributes.uv1,ne=!!_.attributes.uv2,Qe=!!_.attributes.uv3,tt=cn;return m.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(tt=s.toneMapping)),{isWebGL2:h,shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:H,fragmentShader:D,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:k,instancing:O,instancingColor:O&&E.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Wi,map:j,matcap:pe,envMap:R,envMapMode:R&&I.mapping,envMapCubeUVHeight:L,aoMap:C,lightMap:F,bumpMap:re,normalMap:N,displacementMap:d&&se,emissiveMap:z,normalMapObjectSpace:N&&m.normalMapType===1,normalMapTangentSpace:N&&m.normalMapType===0,metalnessMap:V,roughnessMap:ie,anisotropy:fe,anisotropyMap:Q,clearcoat:te,clearcoatMap:ge,clearcoatNormalMap:Se,clearcoatRoughnessMap:Te,iridescence:A,iridescenceMap:Ce,iridescenceThicknessMap:ke,sheen:ue,sheenColorMap:He,sheenRoughnessMap:J,specularMap:_e,specularColorMap:Pe,specularIntensityMap:ye,transmission:K,transmissionMap:xe,thicknessMap:we,gradientMap:ut,opaque:m.transparent===!1&&m.blending===1,alphaMap:nt,alphaTest:B,alphaHash:Re,combine:m.combine,mapUv:j&&g(m.map.channel),aoMapUv:C&&g(m.aoMap.channel),lightMapUv:F&&g(m.lightMap.channel),bumpMapUv:re&&g(m.bumpMap.channel),normalMapUv:N&&g(m.normalMap.channel),displacementMapUv:se&&g(m.displacementMap.channel),emissiveMapUv:z&&g(m.emissiveMap.channel),metalnessMapUv:V&&g(m.metalnessMap.channel),roughnessMapUv:ie&&g(m.roughnessMap.channel),anisotropyMapUv:Q&&g(m.anisotropyMap.channel),clearcoatMapUv:ge&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(m.sheenRoughnessMap.channel),specularMapUv:_e&&g(m.specularMap.channel),specularColorMapUv:Pe&&g(m.specularColorMap.channel),specularIntensityMapUv:ye&&g(m.specularIntensityMap.channel),transmissionMapUv:xe&&g(m.transmissionMap.channel),thicknessMapUv:we&&g(m.thicknessMap.channel),alphaMapUv:nt&&g(m.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(N||fe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:ne,vertexUv3s:Qe,pointsUvs:E.isPoints===!0&&!!_.attributes.uv&&(j||nt),fog:!!M,useFog:m.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:E.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:Z,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&v.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:j&&m.map.isVideoTexture===!0&&rt.getTransfer(m.map.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Vt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:De&&m.extensions.derivatives===!0,extensionFragDepth:De&&m.extensions.fragDepth===!0,extensionDrawBuffers:De&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:De&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:De&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)x.push(v),x.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)})(x,m),(function(v,y){o.disableAll(),y.isWebGL2&&o.enable(0),y.supportsVertexTextures&&o.enable(1),y.instancing&&o.enable(2),y.instancingColor&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.skinning&&o.enable(4),y.morphTargets&&o.enable(5),y.morphNormals&&o.enable(6),y.morphColors&&o.enable(7),y.premultipliedAlpha&&o.enable(8),y.shadowMapEnabled&&o.enable(9),y.useLegacyLights&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(x,m),x.push(s.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){let x=f[m.type],v;if(x){let y=Si[x];v=Kd.clone(y.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,x){let v;for(let y=0,E=l.length;y<E;y++){let M=l[y];if(M.cacheKey===x){v=M,++v.usedTimes;break}}return v===void 0&&(v=new dp(s,x,m,r),l.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let x=l.indexOf(m);l[x]=l[l.length-1],l.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:l,dispose:function(){c.dispose()}}}function fp(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function mp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function gh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function yh(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,c,l,h,u){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,u){let d=r(a,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=r(a,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let c=s[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||mp),i.length>1&&i.sort(o||gh),n.length>1&&n.sort(o||gh)}}}function gp(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new yh,s.set(e,[n])):t>=i.length?(n=new yh,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function yp(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ie};break;case"SpotLight":t={position:new P,direction:new P,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new P,halfWidth:new P,halfHeight:new P}}return s[e.id]=t,t}}}var vp=0;function _p(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function xp(s,e){let t=new yp,i=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let r=new P,a=new je,o=new je;return{setup:function(c,l){let h=0,u=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,f=0,g=0,m=0,x=0,v=0,y=0,E=0,M=0,_=0,b=0;c.sort(_p);let I=l===!0?Math.PI:1;for(let U=0,W=c.length;U<W;U++){let S=c[U],H=S.color,D=S.intensity,X=S.distance,le=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=H.r*D*I,u+=H.g*D*I,d+=H.b*D*I;else if(S.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(S.sh.coefficients[Z],D);b++}else if(S.isDirectionalLight){let Z=t.get(S);if(Z.color.copy(S.color).multiplyScalar(S.intensity*I),S.castShadow){let G=S.shadow,O=i.get(S);O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=S.shadow.matrix,v++}n.directional[p]=Z,p++}else if(S.isSpotLight){let Z=t.get(S);Z.position.setFromMatrixPosition(S.matrixWorld),Z.color.copy(H).multiplyScalar(D*I),Z.distance=X,Z.coneCos=Math.cos(S.angle),Z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),Z.decay=S.decay,n.spot[g]=Z;let G=S.shadow;if(S.map&&(n.spotLightMap[M]=S.map,M++,G.updateMatrices(S),S.castShadow&&_++),n.spotLightMatrix[g]=G.matrix,S.castShadow){let O=i.get(S);O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=le,E++}g++}else if(S.isRectAreaLight){let Z=t.get(S);Z.color.copy(H).multiplyScalar(D),Z.halfWidth.set(.5*S.width,0,0),Z.halfHeight.set(0,.5*S.height,0),n.rectArea[m]=Z,m++}else if(S.isPointLight){let Z=t.get(S);if(Z.color.copy(S.color).multiplyScalar(S.intensity*I),Z.distance=S.distance,Z.decay=S.decay,S.castShadow){let G=S.shadow,O=i.get(S);O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[f]=O,n.pointShadowMap[f]=le,n.pointShadowMatrix[f]=S.shadow.matrix,y++}n.point[f]=Z,f++}else if(S.isHemisphereLight){let Z=t.get(S);Z.skyColor.copy(S.color).multiplyScalar(D*I),Z.groundColor.copy(S.groundColor).multiplyScalar(D*I),n.hemi[x]=Z,x++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;L.directionalLength===p&&L.pointLength===f&&L.spotLength===g&&L.rectAreaLength===m&&L.hemiLength===x&&L.numDirectionalShadows===v&&L.numPointShadows===y&&L.numSpotShadows===E&&L.numSpotMaps===M&&L.numLightProbes===b||(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=f,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=E+M-_,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=b,L.directionalLength=p,L.pointLength=f,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=x,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=E,L.numSpotMaps=M,L.numLightProbes=b,n.version=vp++)},setupView:function(c,l){let h=0,u=0,d=0,p=0,f=0,g=l.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let v=c[m];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),a.copy(v.matrixWorld),a.premultiply(g),o.extractRotation(a),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let y=n.hemi[f];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),f++}}},state:n}}function vh(s,e){let t=new xp(s,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(r){t.setup(i,r)},setupLightsView:function(r){t.setupView(i,r)},pushLight:function(r){i.push(r)},pushShadow:function(r){n.push(r)}}}function Ep(s,e){let t=new WeakMap;return{get:function(i,n=0){let r=t.get(i),a;return r===void 0?(a=new vh(s,e),t.set(i,[a])):n>=r.length?(a=new vh(s,e),r.push(a)):a=r[n],a},dispose:function(){t=new WeakMap}}}var rl=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mp(s,e,t){let i=new Es,n=new ve,r=new ve,a=new ct,o=new rl({depthPacking:3201}),c=new al,l={},h=t.maxTextureSize,u={[dn]:Vt,[Vt]:dn,2:2},d=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new it;f.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new w(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let x=this.type;function v(_,b){let I=e.update(g);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Xi(n.x,n.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(b,null,I,d,g,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(b,null,I,p,g,null)}function y(_,b,I,L){let U=null,W=I.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(W!==void 0)U=W;else if(U=I.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let S=U.uuid,H=b.uuid,D=l[S];D===void 0&&(D={},l[S]=D);let X=D[H];X===void 0&&(X=U.clone(),D[H]=X,b.addEventListener("dispose",M)),U=X}return U.visible=b.visible,U.wireframe=b.wireframe,U.side=L===zi?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:u[b.side],U.alphaMap=b.alphaMap,U.alphaTest=b.alphaTest,U.map=b.map,U.clipShadows=b.clipShadows,U.clippingPlanes=b.clippingPlanes,U.clipIntersection=b.clipIntersection,U.displacementMap=b.displacementMap,U.displacementScale=b.displacementScale,U.displacementBias=b.displacementBias,U.wireframeLinewidth=b.wireframeLinewidth,U.linewidth=b.linewidth,I.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(s.properties.get(U).light=I),U}function E(_,b,I,L,U){if(_.visible===!1)return;if(_.layers.test(b.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===zi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,_.matrixWorld);let S=e.update(_),H=_.material;if(Array.isArray(H)){let D=S.groups;for(let X=0,le=D.length;X<le;X++){let Z=D[X],G=H[Z.materialIndex];if(G&&G.visible){let O=y(_,G,L,U);_.onBeforeShadow(s,_,b,I,S,O,Z),s.renderBufferDirect(I,null,S,O,_,Z),_.onAfterShadow(s,_,b,I,S,O,Z)}}}else if(H.visible){let D=y(_,H,L,U);_.onBeforeShadow(s,_,b,I,S,D,null),s.renderBufferDirect(I,null,S,D,_,null),_.onAfterShadow(s,_,b,I,S,D,null)}}let W=_.children;for(let S=0,H=W.length;S<H;S++)E(W[S],b,I,L,U)}function M(_){_.target.removeEventListener("dispose",M);for(let b in l){let I=l[b],L=_.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}this.render=function(_,b,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let L=s.getRenderTarget(),U=s.getActiveCubeFace(),W=s.getActiveMipmapLevel(),S=s.state;S.setBlending(0),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let H=x!==zi&&this.type===zi,D=x===zi&&this.type!==zi;for(let X=0,le=_.length;X<le;X++){let Z=_[X],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let O=G.getFrameExtents();if(n.multiply(O),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,G.mapSize.y=r.y)),G.map===null||H===!0||D===!0){let j=this.type!==zi?{minFilter:$t,magFilter:$t}:{};G.map!==null&&G.map.dispose(),G.map=new Xi(n.x,n.y,j),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let k=G.getViewportCount();for(let j=0;j<k;j++){let pe=G.getViewport(j);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),S.viewport(a),G.updateMatrices(Z,j),i=G.getFrustum(),E(b,I,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===zi&&v(G,I),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(L,U,W)}}function bp(s,e,t){let i=t.isWebGL2,n=new function(){let A=!1,ue=new ct,K=null,Q=new ct(0,0,0,0);return{setMask:function(ge){K===ge||A||(s.colorMask(ge,ge,ge,ge),K=ge)},setLocked:function(ge){A=ge},setClear:function(ge,Se,Te,Ce,ke){ke===!0&&(ge*=Ce,Se*=Ce,Te*=Ce),ue.set(ge,Se,Te,Ce),Q.equals(ue)===!1&&(s.clearColor(ge,Se,Te,Ce),Q.copy(ue))},reset:function(){A=!1,K=null,Q.set(-1,0,0,0)}}},r=new function(){let A=!1,ue=null,K=null,Q=null;return{setTest:function(ge){ge?re(s.DEPTH_TEST):N(s.DEPTH_TEST)},setMask:function(ge){ue===ge||A||(s.depthMask(ge),ue=ge)},setFunc:function(ge){if(K!==ge){switch(ge){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}K=ge}},setLocked:function(ge){A=ge},setClear:function(ge){Q!==ge&&(s.clearDepth(ge),Q=ge)},reset:function(){A=!1,ue=null,K=null,Q=null}}},a=new function(){let A=!1,ue=null,K=null,Q=null,ge=null,Se=null,Te=null,Ce=null,ke=null;return{setTest:function(He){A||(He?re(s.STENCIL_TEST):N(s.STENCIL_TEST))},setMask:function(He){ue===He||A||(s.stencilMask(He),ue=He)},setFunc:function(He,J,_e){K===He&&Q===J&&ge===_e||(s.stencilFunc(He,J,_e),K=He,Q=J,ge=_e)},setOp:function(He,J,_e){Se===He&&Te===J&&Ce===_e||(s.stencilOp(He,J,_e),Se=He,Te=J,Ce=_e)},setLocked:function(He){A=He},setClear:function(He){ke!==He&&(s.clearStencil(He),ke=He)},reset:function(){A=!1,ue=null,K=null,Q=null,ge=null,Se=null,Te=null,Ce=null,ke=null}}},o=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,x=null,v=null,y=null,E=null,M=null,_=new Ie(0,0,0),b=0,I=!1,L=null,U=null,W=null,S=null,H=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,le=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=le>=1):Z.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=le>=2);let G=null,O={},k=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),pe=new ct().fromArray(k),R=new ct().fromArray(j);function C(A,ue,K,Q){let ge=new Uint8Array(4),Se=s.createTexture();s.bindTexture(A,Se),s.texParameteri(A,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(A,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Te=0;Te<K;Te++)!i||A!==s.TEXTURE_3D&&A!==s.TEXTURE_2D_ARRAY?s.texImage2D(ue+Te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage3D(ue,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Se}let F={};function re(A){l[A]!==!0&&(s.enable(A),l[A]=!0)}function N(A){l[A]!==!1&&(s.disable(A),l[A]=!1)}F[s.TEXTURE_2D]=C(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=C(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(F[s.TEXTURE_2D_ARRAY]=C(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=C(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),re(s.DEPTH_TEST),r.setFunc(3),ie(!1),fe(1),re(s.CULL_FACE),V(0);let se={[An]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(i)se[103]=s.MIN,se[104]=s.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(se[103]=A.MIN_EXT,se[104]=A.MAX_EXT)}let z={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Go]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Fo]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function V(A,ue,K,Q,ge,Se,Te,Ce,ke,He){if(A!==0){if(f===!1&&(re(s.BLEND),f=!0),A===5)ge=ge||ue,Se=Se||K,Te=Te||Q,ue===m&&ge===y||(s.blendEquationSeparate(se[ue],se[ge]),m=ue,y=ge),K===x&&Q===v&&Se===E&&Te===M||(s.blendFuncSeparate(z[K],z[Q],z[Se],z[Te]),x=K,v=Q,E=Se,M=Te),Ce.equals(_)!==!1&&ke===b||(s.blendColor(Ce.r,Ce.g,Ce.b,ke),_.copy(Ce),b=ke),g=A,I=!1;else if(A!==g||He!==I){if(m===An&&y===An||(s.blendEquation(s.FUNC_ADD),m=An,y=An),He)switch(A){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}x=null,v=null,E=null,M=null,_.set(0,0,0),b=0,g=A,I=He}}else f===!0&&(N(s.BLEND),f=!1)}function ie(A){L!==A&&(A?s.frontFace(s.CW):s.frontFace(s.CCW),L=A)}function fe(A){A!==0?(re(s.CULL_FACE),A!==U&&(A===1?s.cullFace(s.BACK):A===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):N(s.CULL_FACE),U=A}function te(A,ue,K){A?(re(s.POLYGON_OFFSET_FILL),S===ue&&H===K||(s.polygonOffset(ue,K),S=ue,H=K)):N(s.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:a},enable:re,disable:N,bindFramebuffer:function(A,ue){return h[A]!==ue&&(s.bindFramebuffer(A,ue),h[A]=ue,i&&(A===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ue),A===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ue)),!0)},drawBuffers:function(A,ue){let K=d,Q=!1;if(A)if(K=u.get(ue),K===void 0&&(K=[],u.set(ue,K)),A.isWebGLMultipleRenderTargets){let ge=A.texture;if(K.length!==ge.length||K[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Te=ge.length;Se<Te;Se++)K[Se]=s.COLOR_ATTACHMENT0+Se;K.length=ge.length,Q=!0}}else K[0]!==s.COLOR_ATTACHMENT0&&(K[0]=s.COLOR_ATTACHMENT0,Q=!0);else K[0]!==s.BACK&&(K[0]=s.BACK,Q=!0);Q&&(t.isWebGL2?s.drawBuffers(K):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(K))},useProgram:function(A){return p!==A&&(s.useProgram(A),p=A,!0)},setBlending:V,setMaterial:function(A,ue){A.side===2?N(s.CULL_FACE):re(s.CULL_FACE);let K=A.side===Vt;ue&&(K=!K),ie(K),A.blending===1&&A.transparent===!1?V(0):V(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),n.setMask(A.colorWrite);let Q=A.stencilWrite;a.setTest(Q),Q&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),te(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):N(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:fe,setLineWidth:function(A){A!==W&&(X&&s.lineWidth(A),W=A)},setPolygonOffset:te,setScissorTest:function(A){A?re(s.SCISSOR_TEST):N(s.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=s.TEXTURE0+D-1),G!==A&&(s.activeTexture(A),G=A)},bindTexture:function(A,ue,K){K===void 0&&(K=G===null?s.TEXTURE0+D-1:G);let Q=O[K];Q===void 0&&(Q={type:void 0,texture:void 0},O[K]=Q),Q.type===A&&Q.texture===ue||(G!==K&&(s.activeTexture(K),G=K),s.bindTexture(A,ue||F[A]),Q.type=A,Q.texture=ue)},unbindTexture:function(){let A=O[G];A!==void 0&&A.type!==void 0&&(s.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,ue){let K=c.get(ue);K===void 0&&(K=new WeakMap,c.set(ue,K));let Q=K.get(A);Q===void 0&&(Q=s.getUniformBlockIndex(ue,A.name),K.set(A,Q))},uniformBlockBinding:function(A,ue){let K=c.get(ue).get(A);o.get(ue)!==K&&(s.uniformBlockBinding(ue,K,A.__bindingPointIndex),o.set(ue,K))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){pe.equals(A)===!1&&(s.scissor(A.x,A.y,A.z,A.w),pe.copy(A))},viewport:function(A){R.equals(A)===!1&&(s.viewport(A.x,A.y,A.z,A.w),R.copy(A))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},G=null,O={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,x=null,v=null,y=null,E=null,M=null,_=new Ie(0,0,0),b=0,I=!1,L=null,U=null,W=null,S=null,H=null,pe.set(0,0,s.canvas.width,s.canvas.height),R.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),a.reset()}}}function wp(s,e,t,i,n,r,a){let o=n.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,C){return p?new OffscreenCanvas(R,C):da("canvas")}function g(R,C,F,re){let N=1;if((R.width>re||R.height>re)&&(N=re/Math.max(R.width,R.height)),N<1||C===!0){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let se=C?ha:Math.floor,z=se(N*R.width),V=se(N*R.height);u===void 0&&(u=f(z,V));let ie=F?f(z,V):u;return ie.width=z,ie.height=V,ie.getContext("2d").drawImage(R,0,0,z,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+z+"x"+V+")."),ie}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R}return R}function m(R){return qo(R.width)&&qo(R.height)}function x(R,C){return R.generateMipmaps&&C&&R.minFilter!==$t&&R.minFilter!==Kt}function v(R){s.generateMipmap(R)}function y(R,C,F,re,N=!1){if(o===!1)return C;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=C;if(C===s.RED&&(F===s.FLOAT&&(se=s.R32F),F===s.HALF_FLOAT&&(se=s.R16F),F===s.UNSIGNED_BYTE&&(se=s.R8)),C===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(se=s.R8UI),F===s.UNSIGNED_SHORT&&(se=s.R16UI),F===s.UNSIGNED_INT&&(se=s.R32UI),F===s.BYTE&&(se=s.R8I),F===s.SHORT&&(se=s.R16I),F===s.INT&&(se=s.R32I)),C===s.RG&&(F===s.FLOAT&&(se=s.RG32F),F===s.HALF_FLOAT&&(se=s.RG16F),F===s.UNSIGNED_BYTE&&(se=s.RG8)),C===s.RGBA){let z=N?aa:rt.getTransfer(re);F===s.FLOAT&&(se=s.RGBA32F),F===s.HALF_FLOAT&&(se=s.RGBA16F),F===s.UNSIGNED_BYTE&&(se=z===dt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return se!==s.R16F&&se!==s.R32F&&se!==s.RG16F&&se!==s.RG32F&&se!==s.RGBA16F&&se!==s.RGBA32F||e.get("EXT_color_buffer_float"),se}function E(R,C,F){return x(R,F)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==Kt?Math.log2(Math.max(C.width,C.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?C.mipmaps.length:1}function M(R){return R===$t||R===rc||R===to?s.NEAREST:s.LINEAR}function _(R){let C=R.target;C.removeEventListener("dispose",_),(function(F){let re=i.get(F);if(re.__webglInit===void 0)return;let N=F.source,se=d.get(N);if(se){let z=se[re.__cacheKey];z.usedTimes--,z.usedTimes===0&&I(F),Object.keys(se).length===0&&d.delete(N)}i.remove(F)})(C),C.isVideoTexture&&h.delete(C)}function b(R){let C=R.target;C.removeEventListener("dispose",b),(function(F){let re=F.texture,N=i.get(F),se=i.get(re);if(se.__webglTexture!==void 0&&(s.deleteTexture(se.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(N.__webglFramebuffer[z]))for(let V=0;V<N.__webglFramebuffer[z].length;V++)s.deleteFramebuffer(N.__webglFramebuffer[z][V]);else s.deleteFramebuffer(N.__webglFramebuffer[z]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[z])}else{if(Array.isArray(N.__webglFramebuffer))for(let z=0;z<N.__webglFramebuffer.length;z++)s.deleteFramebuffer(N.__webglFramebuffer[z]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let z=0;z<N.__webglColorRenderbuffer.length;z++)N.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[z]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let z=0,V=re.length;z<V;z++){let ie=i.get(re[z]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),i.remove(re[z])}i.remove(re),i.remove(F)})(C)}function I(R){let C=i.get(R);s.deleteTexture(C.__webglTexture);let F=R.source;delete d.get(F)[C.__cacheKey],a.memory.textures--}let L=0;function U(R,C){let F=i.get(R);if(R.isVideoTexture&&(function(re){let N=a.render.frame;h.get(re)!==N&&(h.set(re,N),re.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){let re=R.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(re.complete!==!1)return void le(F,R,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+C)}let W={[un]:s.REPEAT,[Vi]:s.CLAMP_TO_EDGE,[Wo]:s.MIRRORED_REPEAT},S={[$t]:s.NEAREST,[rc]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[Kt]:s.LINEAR,[Nd]:s.LINEAR_MIPMAP_NEAREST,[na]:s.LINEAR_MIPMAP_LINEAR},H={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function D(R,C,F){if(F?(s.texParameteri(R,s.TEXTURE_WRAP_S,W[C.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,W[C.wrapT]),R!==s.TEXTURE_3D&&R!==s.TEXTURE_2D_ARRAY||s.texParameteri(R,s.TEXTURE_WRAP_R,W[C.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,S[C.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,S[C.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),R!==s.TEXTURE_3D&&R!==s.TEXTURE_2D_ARRAY||s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),C.wrapS===Vi&&C.wrapT===Vi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,M(C.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,M(C.minFilter)),C.minFilter!==$t&&C.minFilter!==Kt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,H[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===$t||C.minFilter!==to&&C.minFilter!==na||C.type===on&&e.has("OES_texture_float_linear")===!1||o===!1&&C.type===Ys&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||i.get(C).__currentAnisotropy)&&(s.texParameterf(R,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy)}}function X(R,C){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,C.addEventListener("dispose",_));let re=C.source,N=d.get(re);N===void 0&&(N={},d.set(re,N));let se=(function(z){let V=[];return V.push(z.wrapS),V.push(z.wrapT),V.push(z.wrapR||0),V.push(z.magFilter),V.push(z.minFilter),V.push(z.anisotropy),V.push(z.internalFormat),V.push(z.format),V.push(z.type),V.push(z.generateMipmaps),V.push(z.premultiplyAlpha),V.push(z.flipY),V.push(z.unpackAlignment),V.push(z.colorSpace),V.join()})(C);if(se!==R.__cacheKey){N[se]===void 0&&(N[se]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),N[se].usedTimes++;let z=N[R.__cacheKey];z!==void 0&&(N[R.__cacheKey].usedTimes--,z.usedTimes===0&&I(C)),R.__cacheKey=se,R.__webglTexture=N[se].texture}return F}function le(R,C,F){let re=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=s.TEXTURE_3D);let N=X(R,C),se=C.source;t.bindTexture(re,R.__webglTexture,s.TEXTURE0+F);let z=i.get(se);if(se.version!==z.__version||N===!0){t.activeTexture(s.TEXTURE0+F);let V=rt.getPrimaries(rt.workingColorSpace),ie=C.colorSpace===Ri?null:rt.getPrimaries(C.colorSpace),fe=C.colorSpace===Ri||V===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let te=(function(J){return!o&&(J.wrapS!==Vi||J.wrapT!==Vi||J.minFilter!==$t&&J.minFilter!==Kt)})(C)&&m(C.image)===!1,A=g(C.image,te,!1,n.maxTextureSize);A=pe(C,A);let ue=m(A)||o,K=r.convert(C.format,C.colorSpace),Q,ge=r.convert(C.type),Se=y(C.internalFormat,K,ge,C.colorSpace,C.isVideoTexture);D(re,C,ue);let Te=C.mipmaps,Ce=o&&C.isVideoTexture!==!0&&Se!==Yh,ke=z.__version===void 0||N===!0,He=E(C,A,ue);if(C.isDepthTexture)Se=s.DEPTH_COMPONENT,o?Se=C.type===on?s.DEPTH_COMPONENT32F:C.type===an?s.DEPTH_COMPONENT24:C.type===In?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:C.type===on&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===Hn&&Se===s.DEPTH_COMPONENT&&C.type!==Wl&&C.type!==an&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=an,ge=r.convert(C.type)),C.format===vs&&Se===s.DEPTH_COMPONENT&&(Se=s.DEPTH_STENCIL,C.type!==In&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=In,ge=r.convert(C.type))),ke&&(Ce?t.texStorage2D(s.TEXTURE_2D,1,Se,A.width,A.height):t.texImage2D(s.TEXTURE_2D,0,Se,A.width,A.height,0,K,ge,null));else if(C.isDataTexture)if(Te.length>0&&ue){Ce&&ke&&t.texStorage2D(s.TEXTURE_2D,He,Se,Te[0].width,Te[0].height);for(let J=0,_e=Te.length;J<_e;J++)Q=Te[J],Ce?t.texSubImage2D(s.TEXTURE_2D,J,0,0,Q.width,Q.height,K,ge,Q.data):t.texImage2D(s.TEXTURE_2D,J,Se,Q.width,Q.height,0,K,ge,Q.data);C.generateMipmaps=!1}else Ce?(ke&&t.texStorage2D(s.TEXTURE_2D,He,Se,A.width,A.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,K,ge,A.data)):t.texImage2D(s.TEXTURE_2D,0,Se,A.width,A.height,0,K,ge,A.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ce&&ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,Se,Te[0].width,Te[0].height,A.depth);for(let J=0,_e=Te.length;J<_e;J++)Q=Te[J],C.format!==Ti?K!==null?Ce?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Q.width,Q.height,A.depth,K,Q.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Se,Q.width,Q.height,A.depth,0,Q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Q.width,Q.height,A.depth,K,ge,Q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,Se,Q.width,Q.height,A.depth,0,K,ge,Q.data)}else{Ce&&ke&&t.texStorage2D(s.TEXTURE_2D,He,Se,Te[0].width,Te[0].height);for(let J=0,_e=Te.length;J<_e;J++)Q=Te[J],C.format!==Ti?K!==null?Ce?t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,Q.width,Q.height,K,Q.data):t.compressedTexImage2D(s.TEXTURE_2D,J,Se,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?t.texSubImage2D(s.TEXTURE_2D,J,0,0,Q.width,Q.height,K,ge,Q.data):t.texImage2D(s.TEXTURE_2D,J,Se,Q.width,Q.height,0,K,ge,Q.data)}else if(C.isDataArrayTexture)Ce?(ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,Se,A.width,A.height,A.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,K,ge,A.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,A.width,A.height,A.depth,0,K,ge,A.data);else if(C.isData3DTexture)Ce?(ke&&t.texStorage3D(s.TEXTURE_3D,He,Se,A.width,A.height,A.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,K,ge,A.data)):t.texImage3D(s.TEXTURE_3D,0,Se,A.width,A.height,A.depth,0,K,ge,A.data);else if(C.isFramebufferTexture){if(ke)if(Ce)t.texStorage2D(s.TEXTURE_2D,He,Se,A.width,A.height);else{let J=A.width,_e=A.height;for(let Pe=0;Pe<He;Pe++)t.texImage2D(s.TEXTURE_2D,Pe,Se,J,_e,0,K,ge,null),J>>=1,_e>>=1}}else if(Te.length>0&&ue){Ce&&ke&&t.texStorage2D(s.TEXTURE_2D,He,Se,Te[0].width,Te[0].height);for(let J=0,_e=Te.length;J<_e;J++)Q=Te[J],Ce?t.texSubImage2D(s.TEXTURE_2D,J,0,0,K,ge,Q):t.texImage2D(s.TEXTURE_2D,J,Se,K,ge,Q);C.generateMipmaps=!1}else Ce?(ke&&t.texStorage2D(s.TEXTURE_2D,He,Se,A.width,A.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,K,ge,A)):t.texImage2D(s.TEXTURE_2D,0,Se,K,ge,A);x(C,ue)&&v(re),z.__version=se.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function Z(R,C,F,re,N,se){let z=r.convert(F.format,F.colorSpace),V=r.convert(F.type),ie=y(F.internalFormat,z,V,F.colorSpace);if(!i.get(C).__hasExternalTextures){let fe=Math.max(1,C.width>>se),te=Math.max(1,C.height>>se);N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?t.texImage3D(N,se,ie,fe,te,C.depth,0,z,V,null):t.texImage2D(N,se,ie,fe,te,0,z,V,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),j(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,N,i.get(F).__webglTexture,0,k(C)):(N===s.TEXTURE_2D||N>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,N,i.get(F).__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function G(R,C,F){if(s.bindRenderbuffer(s.RENDERBUFFER,R),C.depthBuffer&&!C.stencilBuffer){let re=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(F||j(C)){let N=C.depthTexture;N&&N.isDepthTexture&&(N.type===on?re=s.DEPTH_COMPONENT32F:N.type===an&&(re=s.DEPTH_COMPONENT24));let se=k(C);j(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,re,C.width,C.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,se,re,C.width,C.height)}else s.renderbufferStorage(s.RENDERBUFFER,re,C.width,C.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(C.depthBuffer&&C.stencilBuffer){let re=k(C);F&&j(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,s.DEPTH24_STENCIL8,C.width,C.height):j(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,s.DEPTH24_STENCIL8,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{let re=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let N=0;N<re.length;N++){let se=re[N],z=r.convert(se.format,se.colorSpace),V=r.convert(se.type),ie=y(se.internalFormat,z,V,se.colorSpace),fe=k(C);F&&j(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,ie,C.width,C.height):j(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,ie,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ie,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function O(R){let C=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!C.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(re,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,re),!N.depthTexture||!N.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(N.depthTexture).__webglTexture&&N.depthTexture.image.width===N.width&&N.depthTexture.image.height===N.height||(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),U(N.depthTexture,0);let se=i.get(N.depthTexture).__webglTexture,z=k(N);if(N.depthTexture.format===Hn)j(N)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else{if(N.depthTexture.format!==vs)throw new Error("Unknown depthTexture format");j(N)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0)}})(C.__webglFramebuffer,R)}else if(F){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]=s.createRenderbuffer(),G(C.__webglDepthbuffer[re],R,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=s.createRenderbuffer(),G(C.__webglDepthbuffer,R,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function k(R){return Math.min(n.maxSamples,R.samples)}function j(R){let C=i.get(R);return o&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pe(R,C){let F=R.colorSpace,re=R.format,N=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===jo||F!==Wi&&F!==Ri&&(rt.getTransfer(F)===dt?o===!1?e.has("EXT_sRGB")===!0&&re===Ti?(R.format=jo,R.minFilter=Kt,R.generateMipmaps=!1):C=ua.sRGBToLinear(C):re===Ti&&N===Ln||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),C}this.allocateTextureUnit=function(){let R=L;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),L+=1,R},this.resetTextureUnits=function(){L=0},this.setTexture2D=U,this.setTexture2DArray=function(R,C){let F=i.get(R);R.version>0&&F.__version!==R.version?le(F,R,C):t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+C)},this.setTexture3D=function(R,C){let F=i.get(R);R.version>0&&F.__version!==R.version?le(F,R,C):t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+C)},this.setTextureCube=function(R,C){let F=i.get(R);R.version>0&&F.__version!==R.version?(function(re,N,se){if(N.image.length!==6)return;let z=X(re,N),V=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture,s.TEXTURE0+se);let ie=i.get(V);if(V.version!==ie.__version||z===!0){t.activeTexture(s.TEXTURE0+se);let fe=rt.getPrimaries(rt.workingColorSpace),te=N.colorSpace===Ri?null:rt.getPrimaries(N.colorSpace),A=N.colorSpace===Ri||fe===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let ue=N.isCompressedTexture||N.image[0].isCompressedTexture,K=N.image[0]&&N.image[0].isDataTexture,Q=[];for(let ye=0;ye<6;ye++)Q[ye]=ue||K?K?N.image[ye].image:N.image[ye]:g(N.image[ye],!1,!0,n.maxCubemapSize),Q[ye]=pe(N,Q[ye]);let ge=Q[0],Se=m(ge)||o,Te=r.convert(N.format,N.colorSpace),Ce=r.convert(N.type),ke=y(N.internalFormat,Te,Ce,N.colorSpace),He=o&&N.isVideoTexture!==!0,J=ie.__version===void 0||z===!0,_e,Pe=E(N,ge,Se);if(D(s.TEXTURE_CUBE_MAP,N,Se),ue){He&&J&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,ke,ge.width,ge.height);for(let ye=0;ye<6;ye++){_e=Q[ye].mipmaps;for(let xe=0;xe<_e.length;xe++){let we=_e[xe];N.format!==Ti?Te!==null?He?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe,ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe,0,0,we.width,we.height,Te,Ce,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe,ke,we.width,we.height,0,Te,Ce,we.data)}}}else{_e=N.mipmaps,He&&J&&(_e.length>0&&Pe++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,ke,Q[0].width,Q[0].height));for(let ye=0;ye<6;ye++)if(K){He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Q[ye].width,Q[ye].height,Te,Ce,Q[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ke,Q[ye].width,Q[ye].height,0,Te,Ce,Q[ye].data);for(let xe=0;xe<_e.length;xe++){let we=_e[xe].image[ye].image;He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe+1,0,0,we.width,we.height,Te,Ce,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe+1,ke,we.width,we.height,0,Te,Ce,we.data)}}else{He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Te,Ce,Q[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ke,Te,Ce,Q[ye]);for(let xe=0;xe<_e.length;xe++){let we=_e[xe];He?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe+1,0,0,Te,Ce,we.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xe+1,ke,Te,Ce,we.image[ye])}}}x(N,Se)&&v(s.TEXTURE_CUBE_MAP),ie.__version=V.version,N.onUpdate&&N.onUpdate(N)}re.__version=N.version})(F,R,C):t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+C)},this.rebindTextures=function(R,C,F){let re=i.get(R);C!==void 0&&Z(re.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&O(R)},this.setupRenderTarget=function(R){let C=R.texture,F=i.get(R),re=i.get(C);R.addEventListener("dispose",b),R.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=C.version,a.memory.textures++);let N=R.isWebGLCubeRenderTarget===!0,se=R.isWebGLMultipleRenderTargets===!0,z=m(R)||o;if(N){F.__webglFramebuffer=[];for(let V=0;V<6;V++)if(o&&C.mipmaps&&C.mipmaps.length>0){F.__webglFramebuffer[V]=[];for(let ie=0;ie<C.mipmaps.length;ie++)F.__webglFramebuffer[V][ie]=s.createFramebuffer()}else F.__webglFramebuffer[V]=s.createFramebuffer()}else{if(o&&C.mipmaps&&C.mipmaps.length>0){F.__webglFramebuffer=[];for(let V=0;V<C.mipmaps.length;V++)F.__webglFramebuffer[V]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(se)if(n.drawBuffers){let V=R.texture;for(let ie=0,fe=V.length;ie<fe;ie++){let te=i.get(V[ie]);te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&j(R)===!1){let V=se?C:[C];F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ie=0;ie<V.length;ie++){let fe=V[ie];F.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);let te=r.convert(fe.format,fe.colorSpace),A=r.convert(fe.type),ue=y(fe.internalFormat,te,A,fe.colorSpace,R.isXRRenderTarget===!0),K=k(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,ue,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,F.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),G(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(N){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),D(s.TEXTURE_CUBE_MAP,C,z);for(let V=0;V<6;V++)if(o&&C.mipmaps&&C.mipmaps.length>0)for(let ie=0;ie<C.mipmaps.length;ie++)Z(F.__webglFramebuffer[V][ie],R,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie);else Z(F.__webglFramebuffer[V],R,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);x(C,z)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let V=R.texture;for(let ie=0,fe=V.length;ie<fe;ie++){let te=V[ie],A=i.get(te);t.bindTexture(s.TEXTURE_2D,A.__webglTexture),D(s.TEXTURE_2D,te,z),Z(F.__webglFramebuffer,R,te,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,0),x(te,z)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let V=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?V=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(V,re.__webglTexture),D(V,C,z),o&&C.mipmaps&&C.mipmaps.length>0)for(let ie=0;ie<C.mipmaps.length;ie++)Z(F.__webglFramebuffer[ie],R,C,s.COLOR_ATTACHMENT0,V,ie);else Z(F.__webglFramebuffer,R,C,s.COLOR_ATTACHMENT0,V,0);x(C,z)&&v(V),t.unbindTexture()}R.depthBuffer&&O(R)},this.updateRenderTargetMipmap=function(R){let C=m(R)||o,F=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let re=0,N=F.length;re<N;re++){let se=F[re];if(x(se,C)){let z=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,V=i.get(se).__webglTexture;t.bindTexture(z,V),v(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(o&&R.samples>0&&j(R)===!1){let C=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],F=R.width,re=R.height,N=s.COLOR_BUFFER_BIT,se=[],z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=i.get(R),ie=R.isWebGLMultipleRenderTargets===!0;if(ie)for(let fe=0;fe<C.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let fe=0;fe<C.length;fe++){se.push(s.COLOR_ATTACHMENT0+fe),R.depthBuffer&&se.push(z);let te=V.__ignoreDepthValues!==void 0&&V.__ignoreDepthValues;if(te===!1&&(R.depthBuffer&&(N|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(N|=s.STENCIL_BUFFER_BIT)),ie&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,V.__webglColorRenderbuffer[fe]),te===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[z]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[z])),ie){let A=i.get(C[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,A,0)}s.blitFramebuffer(0,0,F,re,0,0,F,re,N,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let fe=0;fe<C.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let te=i.get(C[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=j}function Sp(s,e,t){let i=t.isWebGL2;return{convert:function(n,r=""){let a,o=rt.getTransfer(r);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Vh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===Wl)return s.UNSIGNED_SHORT;if(n===zh)return s.INT;if(n===an)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Ys)return i?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return s.ALPHA;if(n===Ti)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===Hn)return s.DEPTH_COMPONENT;if(n===vs)return s.DEPTH_STENCIL;if(n===jo)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return s.RED;if(n===jh)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===$h)return s.RG_INTEGER;if(n===qh)return s.RGBA_INTEGER;if(n===io||n===no||n===so||n===ro)if(o===dt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===ac||n===oc||n===lc||n===cc){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===ac)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Yh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===hc||n===dc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===hc)return o===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===dc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===uc||n===pc||n===fc||n===mc||n===gc||n===yc||n===vc||n===_c||n===xc||n===Ec||n===Mc||n===bc||n===wc||n===Sc){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===uc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===ao||n===Tc||n===Rc){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===ao)return o===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===Ac||n===Cc||n===Pc){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===ao)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===In?i?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[n]!==void 0?s[n]:null}}}var ol=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Le=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),x=this._getHandJoint(l,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ll=class extends Pi{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,g=t.getContextAttributes(),m=null,x=null,v=[],y=[],E=new ve,M=null,_=new zt;_.layers.enable(1),_.viewport=new ct;let b=new zt;b.layers.enable(2),b.viewport=new ct;let I=[_,b],L=new ol;L.layers.enable(1),L.layers.enable(2);let U=null,W=null;function S(k){let j=y.indexOf(k.inputSource);if(j===-1)return;let pe=v[j];pe!==void 0&&(pe.update(k.inputSource,k.frame,l||a),pe.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){n.removeEventListener("select",S),n.removeEventListener("selectstart",S),n.removeEventListener("selectend",S),n.removeEventListener("squeeze",S),n.removeEventListener("squeezestart",S),n.removeEventListener("squeezeend",S),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",D);for(let k=0;k<v.length;k++){let j=y[k];j!==null&&(y[k]=null,v[k].disconnect(j))}U=null,W=null,e.setRenderTarget(m),p=null,d=null,u=null,n=null,x=null,O.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function D(k){for(let j=0;j<k.removed.length;j++){let pe=k.removed[j],R=y.indexOf(pe);R>=0&&(y[R]=null,v[R].disconnect(pe))}for(let j=0;j<k.added.length;j++){let pe=k.added[j],R=y.indexOf(pe);if(R===-1){for(let F=0;F<v.length;F++){if(F>=y.length){y.push(pe),R=F;break}if(y[F]===null){y[F]=pe,R=F;break}}if(R===-1)break}let C=v[R];C&&C.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=v[k];return j===void 0&&(j=new Xs,v[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=v[k];return j===void 0&&(j=new Xs,v[k]=j),j.getGripSpace()},this.getHand=function(k){let j=v[k];return j===void 0&&(j=new Xs,v[k]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(k){if(n=k,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",S),n.addEventListener("selectstart",S),n.addEventListener("selectend",S),n.addEventListener("squeeze",S),n.addEventListener("squeezestart",S),n.addEventListener("squeezeend",S),n.addEventListener("end",H),n.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let j={antialias:n.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,j),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Xi(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,pe=null,R=null;g.depth&&(R=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=g.stencil?vs:Hn,pe=g.stencil?In:an);let C={colorFormat:t.RGBA8,depthFormat:R,scaleFactor:r};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(C),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Xi(d.textureWidth,d.textureHeight,{format:Ti,type:Ln,depthTexture:new Ea(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),O.setContext(n),O.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let X=new P,le=new P;function Z(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(n===null)return;L.near=b.near=_.near=k.near,L.far=b.far=_.far=k.far,U===L.near&&W===L.far||(n.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,W=L.far);let j=k.parent,pe=L.cameras;Z(L,j);for(let R=0;R<pe.length;R++)Z(pe[R],j);pe.length===2?(function(R,C,F){X.setFromMatrixPosition(C.matrixWorld),le.setFromMatrixPosition(F.matrixWorld);let re=X.distanceTo(le),N=C.projectionMatrix.elements,se=F.projectionMatrix.elements,z=N[14]/(N[10]-1),V=N[14]/(N[10]+1),ie=(N[9]+1)/N[5],fe=(N[9]-1)/N[5],te=(N[8]-1)/N[0],A=(se[8]+1)/se[0],ue=z*te,K=z*A,Q=re/(-te+A),ge=Q*-te;C.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(ge),R.translateZ(Q),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert();let Se=z+Q,Te=V+Q,Ce=ue-ge,ke=K+(re-ge),He=ie*V/Te*Se,J=fe*V/Te*Se;R.projectionMatrix.makePerspective(Ce,ke,He,J,Se,Te),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()})(L,_,b):L.projectionMatrix.copy(_.projectionMatrix),(function(R,C,F){F===null?R.matrix.copy(C.matrixWorld):(R.matrix.copy(F.matrixWorld),R.matrix.invert(),R.matrix.multiply(C.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Zs*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(k,L,j)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)};let G=null,O=new ed;O.setAnimationLoop((function(k,j){if(h=j.getViewerPose(l||a),f=j,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let R=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,R=!0);for(let C=0;C<pe.length;C++){let F=pe[C],re=null;if(p!==null)re=p.getViewport(F);else{let se=u.getViewSubImage(d,F);re=se.viewport,C===0&&(e.setRenderTargetTextures(x,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(x))}let N=I[C];N===void 0&&(N=new zt,N.layers.enable(C),N.viewport=new ct,I[C]=N),N.matrix.fromArray(F.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(F.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(re.x,re.y,re.width,re.height),C===0&&(L.matrix.copy(N.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),R===!0&&L.cameras.push(N)}}for(let pe=0;pe<v.length;pe++){let R=y[pe],C=v[pe];R!==null&&C!==void 0&&C.update(R,j,l||a)}G&&G(k,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),f=null})),this.setAnimationLoop=function(k){G=k},this.dispose=function(){}}};function Rp(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===Vt&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===Vt&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap){n.lightMap.value=r.lightMap;let o=s._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=r.lightMapIntensity*o,t(r.lightMap,n.lightMapTransform)}r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,Qh(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,c){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,r,c)):r.isMeshMatcapMaterial?(i(n,r),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,r)):r.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Ap(s,e,t,i){let n={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let x=f[m];if(typeof g=="number"||typeof g=="boolean"){if(x!==g)return f[m]=g,!0}else if(x.equals(g)===!1)return x.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(m){let x=m.uniforms,v=0,y=16;for(let M=0,_=x.length;M<_;M++){let b=Array.isArray(x[M])?x[M]:[x[M]];for(let I=0,L=b.length;I<L;I++){let U=b[I],W=Array.isArray(U.value)?U.value:[U.value];for(let S=0,H=W.length;S<H;S++){let D=l(W[S]),X=v%y;X!==0&&y-X<D.boundary&&(v+=y-X),U.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=D.storage}}}let E=v%y;E>0&&(v+=y-E),m.__size=v,m.__cache={}})(u),p=(function(m){let x=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;let v=s.createBuffer(),y=m.__size,E=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v})(u),n[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let g=e.render.frame;r[u.id]!==g&&((function(m){let x=n[m.id],v=m.uniforms,y=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,M=v.length;E<M;E++){let _=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,I=_.length;b<I;b++){let L=_[b];if(c(L,E,b,y)===!0){let U=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],S=0;for(let H=0;H<W.length;H++){let D=W[H],X=l(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,U+S,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,S),S+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=g)},dispose:function(){for(let u in n)s.deleteBuffer(n[u]);a=[],n={},r={}}}}var Qs=class{constructor(e={}){let{canvas:t=Bd(),context:i=null,depth:n=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=cn,this.toneMappingExposure=1;let y=this,E=!1,M=0,_=0,b=null,I=-1,L=null,U=new ct,W=new ct,S=null,H=new Ie(0),D=0,X=t.width,le=t.height,Z=1,G=null,O=null,k=new ct(0,0,X,le),j=new ct(0,0,X,le),pe=!1,R=new Es,C=!1,F=!1,re=null,N=new je,se=new ve,z=new P,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ie(){return b===null?Z:1}let fe,te,A,ue,K,Q,ge,Se,Te,Ce,ke,He,J,_e,Pe,ye,xe,we,ut,nt,B,Re,De,Be,ne=i;function Qe(T,$){for(let Y=0;Y<T.length;Y++){let ce=T[Y],de=t.getContext(ce,$);if(de!==null)return de}return null}try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ti,!1),t.addEventListener("webglcontextrestored",Zt,!1),t.addEventListener("webglcontextcreationerror",Tt,!1),ne===null){let $=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&$.shift(),ne=Qe($,T),ne===null)throw Qe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function tt(){fe=new cu(ne),te=new ru(ne,fe,e),fe.init(te),Re=new Sp(ne,fe,te),A=new bp(ne,fe,te),ue=new uu(ne),K=new fp,Q=new wp(ne,fe,A,K,te,Re,ue),ge=new ou(y),Se=new lu(y),Te=new tu(ne,te),De=new nu(ne,fe,Te,te),Ce=new hu(ne,Te,ue,De),ke=new gu(ne,Ce,Te,ue),ut=new mu(ne,te,Q),ye=new au(K),He=new pp(y,ge,Se,fe,te,De,ye),J=new Rp(y,K),_e=new gp,Pe=new Ep(fe,te),we=new iu(y,ge,Se,A,ke,d,c),xe=new Mp(y,ke,te),Be=new Ap(ne,ue,te,A),nt=new su(ne,fe,ue,te),B=new du(ne,fe,ue,te),ue.programs=He.programs,y.capabilities=te,y.extensions=fe,y.properties=K,y.renderLists=_e,y.shadowMap=xe,y.state=A,y.info=ue}tt();let lt=new ll(y,ne);function ti(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Zt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=ue.autoReset,$=xe.enabled,Y=xe.autoUpdate,ce=xe.needsUpdate,de=xe.type;tt(),ue.autoReset=T,xe.enabled=$,xe.autoUpdate=Y,xe.needsUpdate=ce,xe.type=de}function Tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rt(T){let $=T.target;$.removeEventListener("dispose",Rt),(function(Y){(function(ce){let de=K.get(ce).programs;de!==void 0&&(de.forEach((function(Ee){He.releaseProgram(Ee)})),ce.isShaderMaterial&&He.releaseShaderCache(ce))})(Y),K.remove(Y)})($)}function Ui(T,$,Y){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=Vt,T.needsUpdate=!0,ee(T,$,Y),T.side=dn,T.needsUpdate=!0,ee(T,$,Y),T.side=2):ee(T,$,Y)}this.xr=lt,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(X,le,!1))},this.getSize=function(T){return T.set(X,le)},this.setSize=function(T,$,Y=!0){lt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=T,le=$,t.width=Math.floor(T*Z),t.height=Math.floor($*Z),Y===!0&&(t.style.width=T+"px",t.style.height=$+"px"),this.setViewport(0,0,T,$))},this.getDrawingBufferSize=function(T){return T.set(X*Z,le*Z).floor()},this.setDrawingBufferSize=function(T,$,Y){X=T,le=$,Z=Y,t.width=Math.floor(T*Y),t.height=Math.floor($*Y),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(k)},this.setViewport=function(T,$,Y,ce){T.isVector4?k.set(T.x,T.y,T.z,T.w):k.set(T,$,Y,ce),A.viewport(U.copy(k).multiplyScalar(Z).floor())},this.getScissor=function(T){return T.copy(j)},this.setScissor=function(T,$,Y,ce){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,$,Y,ce),A.scissor(W.copy(j).multiplyScalar(Z).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){A.setScissorTest(pe=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){O=T},this.getClearColor=function(T){return T.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(T=!0,$=!0,Y=!0){let ce=0;if(T){let de=!1;if(b!==null){let Ee=b.texture.format;de=Ee===qh||Ee===$h||Ee===jh}if(de){let Ee=b.texture.type,Ue=Ee===Ln||Ee===an||Ee===Wl||Ee===In||Ee===Vh||Ee===Wh,ze=we.getClearColor(),Ve=we.getClearAlpha(),Xe=ze.r,$e=ze.g,Ye=ze.b;Ue?(p[0]=Xe,p[1]=$e,p[2]=Ye,p[3]=Ve,ne.clearBufferuiv(ne.COLOR,0,p)):(f[0]=Xe,f[1]=$e,f[2]=Ye,f[3]=Ve,ne.clearBufferiv(ne.COLOR,0,f))}else ce|=ne.COLOR_BUFFER_BIT}$&&(ce|=ne.DEPTH_BUFFER_BIT),Y&&(ce|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ti,!1),t.removeEventListener("webglcontextrestored",Zt,!1),t.removeEventListener("webglcontextcreationerror",Tt,!1),_e.dispose(),Pe.dispose(),K.dispose(),ge.dispose(),Se.dispose(),ke.dispose(),De.dispose(),Be.dispose(),He.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ui),lt.removeEventListener("sessionend",Mi),re&&(re.dispose(),re=null),bi.stop()},this.renderBufferDirect=function(T,$,Y,ce,de,Ee){$===null&&($=V);let Ue=de.isMesh&&de.matrixWorld.determinant()<0,ze=(function(At,li,Jt,Ze,Ke){li.isScene!==!0&&(li=V),Q.resetTextureUnits();let Is=li.fog,Ja=Ze.isMeshStandardMaterial?li.environment:null,_d=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Wi,vr=(Ze.isMeshStandardMaterial?Se:ge).get(Ze.envMap||Ja),xd=Ze.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,Ed=!!Jt.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),Md=!!Jt.morphAttributes.position,bd=!!Jt.morphAttributes.normal,wd=!!Jt.morphAttributes.color,Kl=cn;Ze.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Kl=y.toneMapping));let Ql=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,Sd=Ql!==void 0?Ql.length:0,et=K.get(Ze),Td=m.state.lights;if(C===!0&&(F===!0||At!==L)){let ci=At===L&&Ze.id===I;ye.setState(Ze,At,ci)}let fi=!1;Ze.version===et.__version?et.needsLights&&et.lightsStateVersion!==Td.state.version||et.outputColorSpace!==_d||Ke.isBatchedMesh&&et.batching===!1?fi=!0:Ke.isBatchedMesh||et.batching!==!0?Ke.isInstancedMesh&&et.instancing===!1?fi=!0:Ke.isInstancedMesh||et.instancing!==!0?Ke.isSkinnedMesh&&et.skinning===!1?fi=!0:Ke.isSkinnedMesh||et.skinning!==!0?Ke.isInstancedMesh&&et.instancingColor===!0&&Ke.instanceColor===null||Ke.isInstancedMesh&&et.instancingColor===!1&&Ke.instanceColor!==null||et.envMap!==vr||Ze.fog===!0&&et.fog!==Is?fi=!0:et.numClippingPlanes===void 0||et.numClippingPlanes===ye.numPlanes&&et.numIntersection===ye.numIntersection?(et.vertexAlphas!==xd||et.vertexTangents!==Ed||et.morphTargets!==Md||et.morphNormals!==bd||et.morphColors!==wd||et.toneMapping!==Kl||te.isWebGL2===!0&&et.morphTargetsCount!==Sd)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,et.__version=Ze.version);let En=et.currentProgram;fi===!0&&(En=ee(Ze,li,Ke));let ec=!1,Hs=!1,Ka=!1,kt=En.getUniforms(),Mn=et.uniforms;if(A.useProgram(En.program)&&(ec=!0,Hs=!0,Ka=!0),Ze.id!==I&&(I=Ze.id,Hs=!0),ec||L!==At){kt.setValue(ne,"projectionMatrix",At.projectionMatrix),kt.setValue(ne,"viewMatrix",At.matrixWorldInverse);let ci=kt.map.cameraPosition;ci!==void 0&&ci.setValue(ne,z.setFromMatrixPosition(At.matrixWorld)),te.logarithmicDepthBuffer&&kt.setValue(ne,"logDepthBufFC",2/(Math.log(At.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&kt.setValue(ne,"isOrthographic",At.isOrthographicCamera===!0),L!==At&&(L=At,Hs=!0,Ka=!0)}if(Ke.isSkinnedMesh){kt.setOptional(ne,Ke,"bindMatrix"),kt.setOptional(ne,Ke,"bindMatrixInverse");let ci=Ke.skeleton;ci&&(te.floatVertexTextures?(ci.boneTexture===null&&ci.computeBoneTexture(),kt.setValue(ne,"boneTexture",ci.boneTexture,Q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ke.isBatchedMesh&&(kt.setOptional(ne,Ke,"batchingTexture"),kt.setValue(ne,"batchingTexture",Ke._matricesTexture,Q));let Qa=Jt.morphAttributes;(Qa.position!==void 0||Qa.normal!==void 0||Qa.color!==void 0&&te.isWebGL2===!0)&&ut.update(Ke,Jt,En),(Hs||et.receiveShadow!==Ke.receiveShadow)&&(et.receiveShadow=Ke.receiveShadow,kt.setValue(ne,"receiveShadow",Ke.receiveShadow)),Ze.isMeshGouraudMaterial&&Ze.envMap!==null&&(Mn.envMap.value=vr,Mn.flipEnvMap.value=vr.isCubeTexture&&vr.isRenderTargetTexture===!1?-1:1),Hs&&(kt.setValue(ne,"toneMappingExposure",y.toneMappingExposure),et.needsLights&&(mi=Ka,(wi=Mn).ambientLightColor.needsUpdate=mi,wi.lightProbe.needsUpdate=mi,wi.directionalLights.needsUpdate=mi,wi.directionalLightShadows.needsUpdate=mi,wi.pointLights.needsUpdate=mi,wi.pointLightShadows.needsUpdate=mi,wi.spotLights.needsUpdate=mi,wi.spotLightShadows.needsUpdate=mi,wi.rectAreaLights.needsUpdate=mi,wi.hemisphereLights.needsUpdate=mi),Is&&Ze.fog===!0&&J.refreshFogUniforms(Mn,Is),J.refreshMaterialUniforms(Mn,Ze,Z,le,re),ms.upload(ne,he(et),Mn,Q));var wi,mi;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(ms.upload(ne,he(et),Mn,Q),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&kt.setValue(ne,"center",Ke.center),kt.setValue(ne,"modelViewMatrix",Ke.modelViewMatrix),kt.setValue(ne,"normalMatrix",Ke.normalMatrix),kt.setValue(ne,"modelMatrix",Ke.matrixWorld),Ze.isShaderMaterial||Ze.isRawShaderMaterial){let ci=Ze.uniformsGroups;for(let eo=0,Rd=ci.length;eo<Rd;eo++)if(te.isWebGL2){let tc=ci[eo];Be.update(tc,En),Be.bind(tc,En)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return En})(T,$,Y,ce,de);A.setMaterial(ce,Ue);let Ve=Y.index,Xe=1;if(ce.wireframe===!0){if(Ve=Ce.getWireframeAttribute(Y),Ve===void 0)return;Xe=2}let $e=Y.drawRange,Ye=Y.attributes.position,ft=$e.start*Xe,pi=($e.start+$e.count)*Xe;Ee!==null&&(ft=Math.max(ft,Ee.start*Xe),pi=Math.min(pi,(Ee.start+Ee.count)*Xe)),Ve!==null?(ft=Math.max(ft,0),pi=Math.min(pi,Ve.count)):Ye!=null&&(ft=Math.max(ft,0),pi=Math.min(pi,Ye.count));let Ni=pi-ft;if(Ni<0||Ni===1/0)return;let xn;De.setup(de,ce,ze,Y,Ve);let mt=nt;if(Ve!==null&&(xn=Te.get(Ve),mt=B,mt.setIndex(xn)),de.isMesh)ce.wireframe===!0?(A.setLineWidth(ce.wireframeLinewidth*ie()),mt.setMode(ne.LINES)):mt.setMode(ne.TRIANGLES);else if(de.isLine){let At=ce.linewidth;At===void 0&&(At=1),A.setLineWidth(At*ie()),de.isLineSegments?mt.setMode(ne.LINES):de.isLineLoop?mt.setMode(ne.LINE_LOOP):mt.setMode(ne.LINE_STRIP)}else de.isPoints?mt.setMode(ne.POINTS):de.isSprite&&mt.setMode(ne.TRIANGLES);if(de.isBatchedMesh)mt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else if(de.isInstancedMesh)mt.renderInstances(ft,Ni,de.count);else if(Y.isInstancedBufferGeometry){let At=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,li=Math.min(Y.instanceCount,At);mt.renderInstances(ft,Ni,li)}else mt.render(ft,Ni)},this.compile=function(T,$,Y=null){Y===null&&(Y=T),m=Pe.get(Y),m.init(),v.push(m),Y.traverseVisible((function(de){de.isLight&&de.layers.test($.layers)&&(m.pushLight(de),de.castShadow&&m.pushShadow(de))})),T!==Y&&T.traverseVisible((function(de){de.isLight&&de.layers.test($.layers)&&(m.pushLight(de),de.castShadow&&m.pushShadow(de))})),m.setupLights(y._useLegacyLights);let ce=new Set;return T.traverse((function(de){let Ee=de.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let ze=Ee[Ue];Ui(ze,Y,de),ce.add(ze)}else Ui(Ee,Y,de),ce.add(Ee)})),v.pop(),m=null,ce},this.compileAsync=function(T,$,Y=null){let ce=this.compile(T,$,Y);return new Promise((de=>{function Ee(){ce.forEach((function(Ue){K.get(Ue).currentProgram.isReady()&&ce.delete(Ue)})),ce.size!==0?setTimeout(Ee,10):de(T)}fe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)}))};let oi=null;function ui(){bi.stop()}function Mi(){bi.start()}let bi=new ed;function Vn(T,$,Y,ce){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||R.intersectsSprite(T)){ce&&z.setFromMatrixPosition(T.matrixWorld).applyMatrix4(N);let Ee=ke.update(T),Ue=T.material;Ue.visible&&g.push(T,Ee,Ue,Y,z.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||R.intersectsObject(T))){let Ee=ke.update(T),Ue=T.material;if(ce&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),z.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),z.copy(Ee.boundingSphere.center)),z.applyMatrix4(T.matrixWorld).applyMatrix4(N)),Array.isArray(Ue)){let ze=Ee.groups;for(let Ve=0,Xe=ze.length;Ve<Xe;Ve++){let $e=ze[Ve],Ye=Ue[$e.materialIndex];Ye&&Ye.visible&&g.push(T,Ee,Ye,Y,z.z,$e)}}else Ue.visible&&g.push(T,Ee,Ue,Y,z.z,null)}}let de=T.children;for(let Ee=0,Ue=de.length;Ee<Ue;Ee++)Vn(de[Ee],$,Y,ce)}function Ps(T,$,Y,ce){let de=T.opaque,Ee=T.transmissive,Ue=T.transparent;m.setupLightsView(Y),C===!0&&ye.setGlobalState(y.clippingPlanes,Y),Ee.length>0&&(function(ze,Ve,Xe,$e){if((Xe.isScene===!0?Xe.overrideMaterial:null)!==null)return;let ft=te.isWebGL2;re===null&&(re=new Xi(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?Ys:Ln,minFilter:na,samples:ft?4:0})),y.getDrawingBufferSize(se),ft?re.setSize(se.x,se.y):re.setSize(ha(se.x),ha(se.y));let pi=y.getRenderTarget();y.setRenderTarget(re),y.getClearColor(H),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear();let Ni=y.toneMapping;y.toneMapping=cn,_n(ze,Xe,$e),Q.updateMultisampleRenderTarget(re),Q.updateRenderTargetMipmap(re);let xn=!1;for(let mt=0,At=Ve.length;mt<At;mt++){let li=Ve[mt],Jt=li.object,Ze=li.geometry,Ke=li.material,Is=li.group;if(Ke.side===2&&Jt.layers.test($e.layers)){let Ja=Ke.side;Ke.side=Vt,Ke.needsUpdate=!0,Ls(Jt,Xe,$e,Ze,Ke,Is),Ke.side=Ja,Ke.needsUpdate=!0,xn=!0}}xn===!0&&(Q.updateMultisampleRenderTarget(re),Q.updateRenderTargetMipmap(re)),y.setRenderTarget(pi),y.setClearColor(H,D),y.toneMapping=Ni})(de,Ee,$,Y),ce&&A.viewport(U.copy(ce)),de.length>0&&_n(de,$,Y),Ee.length>0&&_n(Ee,$,Y),Ue.length>0&&_n(Ue,$,Y),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function _n(T,$,Y){let ce=$.isScene===!0?$.overrideMaterial:null;for(let de=0,Ee=T.length;de<Ee;de++){let Ue=T[de],ze=Ue.object,Ve=Ue.geometry,Xe=ce===null?Ue.material:ce,$e=Ue.group;ze.layers.test(Y.layers)&&Ls(ze,$,Y,Ve,Xe,$e)}}function Ls(T,$,Y,ce,de,Ee){T.onBeforeRender(y,$,Y,ce,de,Ee),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),de.onBeforeRender(y,$,Y,ce,T,Ee),de.transparent===!0&&de.side===2&&de.forceSinglePass===!1?(de.side=Vt,de.needsUpdate=!0,y.renderBufferDirect(Y,$,ce,de,T,Ee),de.side=dn,de.needsUpdate=!0,y.renderBufferDirect(Y,$,ce,de,T,Ee),de.side=2):y.renderBufferDirect(Y,$,ce,de,T,Ee),T.onAfterRender(y,$,Y,ce,de,Ee)}function ee(T,$,Y){$.isScene!==!0&&($=V);let ce=K.get(T),de=m.state.lights,Ee=m.state.shadowsArray,Ue=de.state.version,ze=He.getParameters(T,de.state,Ee,$,Y),Ve=He.getProgramCacheKey(ze),Xe=ce.programs;ce.environment=T.isMeshStandardMaterial?$.environment:null,ce.fog=$.fog,ce.envMap=(T.isMeshStandardMaterial?Se:ge).get(T.envMap||ce.environment),Xe===void 0&&(T.addEventListener("dispose",Rt),Xe=new Map,ce.programs=Xe);let $e=Xe.get(Ve);if($e!==void 0){if(ce.currentProgram===$e&&ce.lightsStateVersion===Ue)return ae(T,ze),$e}else ze.uniforms=He.getUniforms(T),T.onBuild(Y,ze,y),T.onBeforeCompile(ze,y),$e=He.acquireProgram(ze,Ve),Xe.set(Ve,$e),ce.uniforms=ze.uniforms;let Ye=ce.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Ye.clippingPlanes=ye.uniform),ae(T,ze),ce.needsLights=(function(ft){return ft.isMeshLambertMaterial||ft.isMeshToonMaterial||ft.isMeshPhongMaterial||ft.isMeshStandardMaterial||ft.isShadowMaterial||ft.isShaderMaterial&&ft.lights===!0})(T),ce.lightsStateVersion=Ue,ce.needsLights&&(Ye.ambientLightColor.value=de.state.ambient,Ye.lightProbe.value=de.state.probe,Ye.directionalLights.value=de.state.directional,Ye.directionalLightShadows.value=de.state.directionalShadow,Ye.spotLights.value=de.state.spot,Ye.spotLightShadows.value=de.state.spotShadow,Ye.rectAreaLights.value=de.state.rectArea,Ye.ltc_1.value=de.state.rectAreaLTC1,Ye.ltc_2.value=de.state.rectAreaLTC2,Ye.pointLights.value=de.state.point,Ye.pointLightShadows.value=de.state.pointShadow,Ye.hemisphereLights.value=de.state.hemi,Ye.directionalShadowMap.value=de.state.directionalShadowMap,Ye.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Ye.spotShadowMap.value=de.state.spotShadowMap,Ye.spotLightMatrix.value=de.state.spotLightMatrix,Ye.spotLightMap.value=de.state.spotLightMap,Ye.pointShadowMap.value=de.state.pointShadowMap,Ye.pointShadowMatrix.value=de.state.pointShadowMatrix),ce.currentProgram=$e,ce.uniformsList=null,$e}function he(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=ms.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function ae(T,$){let Y=K.get(T);Y.outputColorSpace=$.outputColorSpace,Y.batching=$.batching,Y.instancing=$.instancing,Y.instancingColor=$.instancingColor,Y.skinning=$.skinning,Y.morphTargets=$.morphTargets,Y.morphNormals=$.morphNormals,Y.morphColors=$.morphColors,Y.morphTargetsCount=$.morphTargetsCount,Y.numClippingPlanes=$.numClippingPlanes,Y.numIntersection=$.numClipIntersection,Y.vertexAlphas=$.vertexAlphas,Y.vertexTangents=$.vertexTangents,Y.toneMapping=$.toneMapping}bi.setAnimationLoop((function(T){oi&&oi(T)})),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(T){oi=T,lt.setAnimationLoop(T),T===null?bi.stop():bi.start()},lt.addEventListener("sessionstart",ui),lt.addEventListener("sessionend",Mi),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera($),$=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,$,b),m=Pe.get(T,v.length),m.init(),v.push(m),N.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),R.setFromProjectionMatrix(N),F=this.localClippingEnabled,C=ye.init(this.clippingPlanes,F),g=_e.get(T,x.length),g.init(),x.push(g),Vn(T,$,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(G,O),this.info.render.frame++,C===!0&&ye.beginShadows();let Y=m.state.shadowsArray;if(xe.render(Y,T,$),C===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),we.render(g,T),m.setupLights(y._useLegacyLights),$.isArrayCamera){let ce=$.cameras;for(let de=0,Ee=ce.length;de<Ee;de++){let Ue=ce[de];Ps(g,T,Ue,Ue.viewport)}}else Ps(g,T,$);b!==null&&(Q.updateMultisampleRenderTarget(b),Q.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(y,T,$),De.resetDefaultState(),I=-1,L=null,v.pop(),m=v.length>0?v[v.length-1]:null,x.pop(),g=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,$,Y){K.get(T.texture).__webglTexture=$,K.get(T.depthTexture).__webglTexture=Y;let ce=K.get(T);ce.__hasExternalTextures=!0,ce.__hasExternalTextures&&(ce.__autoAllocateDepthBuffer=Y===void 0,ce.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,$){let Y=K.get(T);Y.__webglFramebuffer=$,Y.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,Y=0){b=T,M=$,_=Y;let ce=!0,de=null,Ee=!1,Ue=!1;if(T){let ze=K.get(T);ze.__useDefaultFramebuffer!==void 0?(A.bindFramebuffer(ne.FRAMEBUFFER,null),ce=!1):ze.__webglFramebuffer===void 0?Q.setupRenderTarget(T):ze.__hasExternalTextures&&Q.rebindTextures(T,K.get(T.texture).__webglTexture,K.get(T.depthTexture).__webglTexture);let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ue=!0);let Xe=K.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(de=Array.isArray(Xe[$])?Xe[$][Y]:Xe[$],Ee=!0):de=te.isWebGL2&&T.samples>0&&Q.useMultisampledRTT(T)===!1?K.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?Xe[Y]:Xe,U.copy(T.viewport),W.copy(T.scissor),S=T.scissorTest}else U.copy(k).multiplyScalar(Z).floor(),W.copy(j).multiplyScalar(Z).floor(),S=pe;if(A.bindFramebuffer(ne.FRAMEBUFFER,de)&&te.drawBuffers&&ce&&A.drawBuffers(T,de),A.viewport(U),A.scissor(W),A.setScissorTest(S),Ee){let ze=K.get(T.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,Y)}else if(Ue){let ze=K.get(T.texture),Ve=$||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ze.__webglTexture,Y||0,Ve)}I=-1},this.readRenderTargetPixels=function(T,$,Y,ce,de,Ee,Ue){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=K.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){A.bindFramebuffer(ne.FRAMEBUFFER,ze);try{let Ve=T.texture,Xe=Ve.format,$e=Ve.type;if(Xe!==Ti&&Re.convert(Xe)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ye=$e===Ys&&(fe.has("EXT_color_buffer_half_float")||te.isWebGL2&&fe.has("EXT_color_buffer_float"));if(!($e===Ln||Re.convert($e)===ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)||$e===on&&(te.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float"))||Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=T.width-ce&&Y>=0&&Y<=T.height-de&&ne.readPixels($,Y,ce,de,Re.convert(Xe),Re.convert($e),Ee)}finally{let Ve=b!==null?K.get(b).__webglFramebuffer:null;A.bindFramebuffer(ne.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(T,$,Y=0){let ce=Math.pow(2,-Y),de=Math.floor($.image.width*ce),Ee=Math.floor($.image.height*ce);Q.setTexture2D($,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,Y,0,0,T.x,T.y,de,Ee),A.unbindTexture()},this.copyTextureToTexture=function(T,$,Y,ce=0){let de=$.image.width,Ee=$.image.height,Ue=Re.convert(Y.format),ze=Re.convert(Y.type);Q.setTexture2D(Y,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,Y.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,Y.unpackAlignment),$.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,ce,T.x,T.y,de,Ee,Ue,ze,$.image.data):$.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,ce,T.x,T.y,$.mipmaps[0].width,$.mipmaps[0].height,Ue,$.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,ce,T.x,T.y,Ue,ze,$.image),ce===0&&Y.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),A.unbindTexture()},this.copyTextureToTexture3D=function(T,$,Y,ce,de=0){if(y.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ee=T.max.x-T.min.x+1,Ue=T.max.y-T.min.y+1,ze=T.max.z-T.min.z+1,Ve=Re.convert(ce.format),Xe=Re.convert(ce.type),$e;if(ce.isData3DTexture)Q.setTexture3D(ce,0),$e=ne.TEXTURE_3D;else{if(!ce.isDataArrayTexture&&!ce.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Q.setTexture2DArray(ce,0),$e=ne.TEXTURE_2D_ARRAY}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ce.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,ce.unpackAlignment);let Ye=ne.getParameter(ne.UNPACK_ROW_LENGTH),ft=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),pi=ne.getParameter(ne.UNPACK_SKIP_PIXELS),Ni=ne.getParameter(ne.UNPACK_SKIP_ROWS),xn=ne.getParameter(ne.UNPACK_SKIP_IMAGES),mt=Y.isCompressedTexture?Y.mipmaps[de]:Y.image;ne.pixelStorei(ne.UNPACK_ROW_LENGTH,mt.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,mt.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,T.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,T.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,T.min.z),Y.isDataTexture||Y.isData3DTexture?ne.texSubImage3D($e,de,$.x,$.y,$.z,Ee,Ue,ze,Ve,Xe,mt.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ne.compressedTexSubImage3D($e,de,$.x,$.y,$.z,Ee,Ue,ze,Ve,mt.data)):ne.texSubImage3D($e,de,$.x,$.y,$.z,Ee,Ue,ze,Ve,Xe,mt),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Ye),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,ft),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,pi),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,Ni),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,xn),de===0&&ce.generateMipmaps&&ne.generateMipmap($e),A.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?Q.setTextureCube(T,0):T.isData3DTexture?Q.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Q.setTexture2DArray(T,0):Q.setTexture2D(T,0),A.unbindTexture()},this.resetState=function(){M=0,_=0,b=null,A.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Xl?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===Va?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?Dn:Zh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Dn?xt:Wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},cl=class extends Qs{};cl.prototype.isWebGL1Renderer=!0;var Ma=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ba=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},hl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new P,wa=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},er=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,ks=new P,cs=new P,hs=new P,ds=new ve,Gs=new ve,ad=new je,Wr=new P,Fs=new P,Xr=new P,_h=new ve,Lo=new ve,xh=new ve,Sa=class extends Ut{constructor(e=new er){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hl(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new wa(i,3,0,!1)),ls.setAttribute("uv",new wa(i,2,3,!1))}this.geometry=ls,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;jr(Wr.set(-.5,-.5,0),hs,a,cs,n,r),jr(Fs.set(.5,-.5,0),hs,a,cs,n,r),jr(Xr.set(.5,.5,0),hs,a,cs,n,r),_h.set(0,0),Lo.set(1,0),xh.set(1,1);let o=e.ray.intersectTriangle(Wr,Fs,Xr,!1,ks);if(o===null&&(jr(Fs.set(-.5,.5,0),hs,a,cs,n,r),Lo.set(0,1),o=e.ray.intersectTriangle(Wr,Xr,Fs,!1,ks),o===null))return;let c=e.ray.origin.distanceTo(ks);c<e.near||c>e.far||t.push({distance:c,point:ks.clone(),uv:ln.getInterpolation(ks,Wr,Fs,Xr,_h,Lo,xh,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function jr(s,e,t,i,n,r){ds.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Gs.x=r*ds.x-n*ds.y,Gs.y=n*ds.x+r*ds.y):Gs.copy(ds),s.copy(e),s.x+=Gs.x,s.y+=Gs.y,s.applyMatrix4(ad)}var gf=new P,yf=new P;var vf=new P,_f=new ct,xf=new ct,Ef=new P,Mf=new je,bf=new P,wf=new Ii,Sf=new je,Tf=new ji;var Ta=class extends si{constructor(e=null,t=1,i=1,n,r,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new je,Af=new je;var Cf=new je,Pf=new je;var Lf=new Li,If=new je,Hf=new w,Df=new Ii;var dl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let r=i[this.index];n.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var Uf=new je,Nf=new je,Bf=new je,Of=new je,kf=new Es,Gf=new Li,Ff=new Ii,zf=new P,Vf=new dl,Wf=new w;var Ra=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eh=new P,Mh=new P,bh=new je,Io=new ji,$r=new Ii,ul=class extends Ut{constructor(e=new it,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Eh.fromBufferAttribute(t,n-1),Mh.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Eh.distanceTo(Mh);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(n),$r.radius+=r,e.ray.intersectsSphere($r)===!1)return;bh.copy(n).invert(),Io.copy(e.ray).applyMatrix4(bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new P,h=new P,u=new P,d=new P,p=this.isLineSegments?2:1,f=i.index,g=i.attributes.position;if(f!==null)for(let m=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count)-1;m<x;m+=p){let v=f.getX(m),y=f.getX(m+1);if(l.fromBufferAttribute(g,v),h.fromBufferAttribute(g,y),Io.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count)-1;m<x;m+=p){if(l.fromBufferAttribute(g,m),h.fromBufferAttribute(g,m+1),Io.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(d);v<e.near||v>e.far||t.push({distance:v,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}},wh=new P,Sh=new P,pl=class extends ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)wh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+wh.distanceTo(Sh);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pn=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new je,fl=new ji,qr=new Ii,Yr=new P,Un=class extends Ut{constructor(e=new it,t=new pn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(n),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;Th.copy(n).invert(),fl.copy(e.ray).applyMatrix4(Th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);Yr.fromBufferAttribute(h,p),Rh(Yr,p,c,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Yr.fromBufferAttribute(h,u),Rh(Yr,u,c,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Rh(s,e,t,i,n,r,a){let o=fl.distanceSqToPoint(s);if(o<t){let c=new P;fl.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Nn=class extends si{constructor(e,t,i,n,r,a,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,c=0,l=r-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(r-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),c=t||(a.isVector2?new ve:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,n=[],r=[],a=[],o=new P,c=new je;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(wt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,f))}a[p].crossVectors(n[p],r[p])}if(t===!0){let p=Math.acos(wt(r[0].dot(r[e]),-1,1));p/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(c.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},tr=class extends di{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new ve,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ml=class extends tr{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $l(){let s=0,e=0,t=0,i=0;function n(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var Zr=new P,Ho=new $l,Do=new $l,Uo=new $l,gl=class extends di{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new P){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1),this.closed||l>0?o=n[(l-1)%r]:(Zr.subVectors(n[0],n[1]).add(n[0]),o=Zr);let u=n[l%r],d=n[(l+1)%r];if(this.closed||l+2<r?c=n[(l+2)%r]:(Zr.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Ho.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,f,g,m),Do.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,f,g,m),Uo.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,f,g,m)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Do.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Uo.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(Ho.calc(h),Do.calc(h),Uo.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ah(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function js(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function $s(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Aa=class extends di{constructor(e=new ve,t=new ve,i=new ve,n=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ve){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($s(e,n.x,r.x,a.x,o.x),$s(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends di{constructor(e=new P,t=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new P){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($s(e,n.x,r.x,a.x,o.x),$s(e,n.y,r.y,a.y,o.y),$s(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends di{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends di{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends di{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(js(e,n.x,r.x,a.x),js(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends di{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(js(e,n.x,r.x,a.x),js(e,n.y,r.y,a.y),js(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Ah(o,c.x,l.x,h.x,u.x),Ah(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ve().fromArray(n))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:gl,CubicBezierCurve:Aa,CubicBezierCurve3:yl,EllipseCurve:tr,LineCurve:Ca,LineCurve3:vl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:La,SplineCurve:Ia}),_l=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Ha[n.type]().fromJSON(n))}return this}},ir=class extends _l{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ca(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new Pa(this.currentPoint.clone(),new ve(e,t),new ve(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new Aa(this.currentPoint.clone(),new ve(e,t),new ve(i,n),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ia(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,n,r,a,o,c),this}absellipse(e,t,i,n,r,a,o,c){let l=new tr(e,t,i,n,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Da=class s extends it{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=wt(n,0,2*Math.PI);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,d=new ve,p=new P,f=new P,g=new P,m=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-m,p.z=0*x,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-m,p.z=0*x,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(f)}for(let v=0;v<=t;v++){let y=i+v*h*n,E=Math.sin(y),M=Math.cos(y);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*E,u.y=e[_].y,u.z=e[_].x*M,a.push(u.x,u.y,u.z),d.x=v/t,d.y=_/(e.length-1),o.push(d.x,d.y);let b=c[3*_+0]*E,I=c[3*_+1],L=c[3*_+0]*M;l.push(b,I,L)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let E=y+v*e.length,M=E,_=E+e.length,b=E+e.length+1,I=E+1;r.push(M,_,I),r.push(b,I,_)}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},nr=class s extends Da{constructor(e=1,t=1,i=4,n=8){let r=new ir;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},xl=class s extends it{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,h=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Me=class s extends it{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,g=[],m=i/2,x=0;function v(y){let E=f,M=new ve,_=new P,b=0,I=y===!0?e:t,L=y===!0?1:-1;for(let W=1;W<=n;W++)u.push(0,m*L,0),d.push(0,L,0),p.push(.5,.5),f++;let U=f;for(let W=0;W<=n;W++){let S=W/n*c+o,H=Math.cos(S),D=Math.sin(S);_.x=I*D,_.y=m*L,_.z=I*H,u.push(_.x,_.y,_.z),d.push(0,L,0),M.x=.5*H+.5,M.y=.5*D*L+.5,p.push(M.x,M.y),f++}for(let W=0;W<n;W++){let S=E+W,H=U+W;y===!0?h.push(H,H+1,S):h.push(H+1,H,S),b+=3}l.addGroup(x,b,y===!0?1:2),x+=b}(function(){let y=new P,E=new P,M=0,_=(t-e)/i;for(let b=0;b<=r;b++){let I=[],L=b/r,U=L*(t-e)+e;for(let W=0;W<=n;W++){let S=W/n,H=S*c+o,D=Math.sin(H),X=Math.cos(H);E.x=U*D,E.y=-L*i+m,E.z=U*X,u.push(E.x,E.y,E.z),y.set(D,_,X).normalize(),d.push(y.x,y.y,y.z),p.push(S,1-L),I.push(f++)}g.push(I)}for(let b=0;b<n;b++)for(let I=0;I<r;I++){let L=g[I][b],U=g[I+1][b],W=g[I+1][b+1],S=g[I][b+1];h.push(L,U,S),h.push(U,W,S),M+=6}l.addGroup(x,M,0),x+=M})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ht=class s extends Me{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bn=class s extends it{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(d,p,f,g){let m=g+1,x=[];for(let v=0;v<=m;v++){x[v]=[];let y=d.clone().lerp(f,v/m),E=p.clone().lerp(f,v/m),M=m-v;for(let _=0;_<=M;_++)x[v][_]=_===0&&v===m?y:y.clone().lerp(E,_/M)}for(let v=0;v<m;v++)for(let y=0;y<2*(m-v)-1;y++){let E=Math.floor(y/2);y%2==0?(c(x[v][E+1]),c(x[v+1][E]),c(x[v][E])):(c(x[v][E+1]),c(x[v+1][E+1]),c(x[v+1][E]))}}function c(d){r.push(d.x,d.y,d.z)}function l(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new P,f=new P,g=new P;for(let m=0;m<t.length;m+=3)l(t[m+0],p),l(t[m+1],f),l(t[m+2],g),o(p,f,g,d)})(n),(function(d){let p=new P;for(let f=0;f<r.length;f+=3)p.x=r[f+0],p.y=r[f+1],p.z=r[f+2],p.normalize().multiplyScalar(d),r[f+0]=p.x,r[f+1]=p.y,r[f+2]=p.z})(i),(function(){let d=new P;for(let f=0;f<r.length;f+=3){d.x=r[f+0],d.y=r[f+1],d.z=r[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new P,g=new P,m=new P,x=new P,v=new ve,y=new ve,E=new ve;for(let M=0,_=0;M<r.length;M+=9,_+=6){f.set(r[M+0],r[M+1],r[M+2]),g.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),v.set(a[_+0],a[_+1]),y.set(a[_+2],a[_+3]),E.set(a[_+4],a[_+5]),x.copy(f).add(g).add(m).divideScalar(3);let b=u(x);h(v,_+0,f,b),h(y,_+2,g,b),h(E,_+4,m,b)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],x=a[f+4],v=Math.max(g,m,x),y=Math.min(g,m,x);v>.9&&y<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),x<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Mt=class s extends Bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Jr=new P,Kr=new P,No=new P,Qr=new ln,El=class extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(ps*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<c;f+=3){a?(l[0]=a.getX(f),l[1]=a.getX(f+1),l[2]=a.getX(f+2)):(l[0]=f,l[1]=f+1,l[2]=f+2);let{a:g,b:m,c:x}=Qr;if(g.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),x.fromBufferAttribute(o,l[2]),Qr.getNormal(No),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let y=(v+1)%3,E=u[v],M=u[y],_=Qr[h[v]],b=Qr[h[y]],I=`${E}_${M}`,L=`${M}_${E}`;L in d&&d[L]?(No.dot(d[L].normal)<=r&&(p.push(_.x,_.y,_.z),p.push(b.x,b.y,b.z)),d[L]=null):I in d||(d[I]={index0:l[v],index1:l[y],normal:No.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Jr.fromBufferAttribute(o,g),Kr.fromBufferAttribute(o,m),p.push(Jr.x,Jr.y,Jr.z),p.push(Kr.x,Kr.y,Kr.z)}this.setAttribute("position",new Oe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qi=class extends ir{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ir().fromJSON(n))}return this}},Cp=function(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Ch(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(i&&(r=(function(f,g,m,x){let v=[],y,E,M,_,b;for(y=0,E=g.length;y<E;y++)M=g[y]*x,_=y<E-1?g[y+1]*x:f.length,b=Ch(f,M,_,x,!1),b===b.next&&(b.steiner=!0),v.push(Bp(b));for(v.sort(Dp),y=0;y<v.length;y++)m=Up(v[y],m);return m})(s,e,r,t)),s.length>80*t){o=l=s[0],c=h=s[1];for(let f=t;f<n;f+=t)u=s[f],d=s[f+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return sr(r,a,t,o,c,p,0),a};function Ch(s,e,t,i,n){let r,a;if(n===(function(o,c,l,h){let u=0;for(let d=c,p=l-h;d<l;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(s,e,t,i)>0)for(r=e;r<t;r+=i)a=Ph(r,s[r],s[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ph(r,s[r],s[r+1],a);return a&&Xa(a,a.next)&&(ar(a),a=a.next),a}function On(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!Xa(i,i.next)&&gt(i.prev,i,i.next)!==0)i=i.next;else{if(ar(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function sr(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Ml(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,x,v,y,E,M,_,b,I=1;do{for(x=g,g=null,E=null,M=0;x;){for(M++,v=x,_=0,m=0;m<I&&(_++,v=v.nextZ,v);m++);for(b=I;_>0||b>0&&v;)_!==0&&(b===0||!v||x.z<=v.z)?(y=x,x=x.nextZ,_--):(y=v,v=v.nextZ,b--),E?E.nextZ=y:g=y,y.prevZ=E,E=y;x=v}E.nextZ=null,I*=2}while(M>1)})(f)})(s,i,n,r);let o,c,l=s;for(;s.prev!==s.next;)if(o=s.prev,c=s.next,r?Lp(s,i,n,r):Pp(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),ar(s),s=c.next,l=c.next;else if((s=c)===l){a?a===1?sr(s=Ip(On(s),e,t),e,t,i,n,r,2):a===2&&Hp(s,e,t,i,n,r):sr(On(s),e,t,i,n,r,1);break}}function Pp(s){let e=s.prev,t=s,i=s.next;if(gt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=n<r?n<a?n:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=n>r?n>a?n:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&us(n,o,r,c,a,l,f.x,f.y)&&gt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Lp(s,e,t,i){let n=s.prev,r=s,a=s.next;if(gt(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,f=h<u?h<d?h:d:u<d?u:d,g=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,x=Ml(p,f,e,t,i),v=Ml(g,m,e,t,i),y=s.prevZ,E=s.nextZ;for(;y&&y.z>=x&&E&&E.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&us(o,h,c,u,l,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0||(y=y.prevZ,E.x>=p&&E.x<=g&&E.y>=f&&E.y<=m&&E!==n&&E!==a&&us(o,h,c,u,l,d,E.x,E.y)&&gt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&us(o,h,c,u,l,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;E&&E.z<=v;){if(E.x>=p&&E.x<=g&&E.y>=f&&E.y<=m&&E!==n&&E!==a&&us(o,h,c,u,l,d,E.x,E.y)&&gt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Ip(s,e,t){let i=s;do{let n=i.prev,r=i.next.next;!Xa(n,r)&&od(n,i,i.next,r)&&rr(n,r)&&rr(r,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ar(i),ar(i.next),i=s=r),i=i.next}while(i!==s);return On(i)}function Hp(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Op(a,o)){let c=ld(a,o);return a=On(a,a.next),c=On(c,c.next),sr(a,e,t,i,n,r,0),void sr(c,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function Dp(s,e){return s.x-e.x}function Up(s,e){let t=(function(n,r){let a,o=r,c=-1/0,l=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=l&&m>c&&(c=m,a=o.x<o.next.x?o:o.next,m===l))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do l>=o.x&&o.x>=d&&l!==o.x&&us(h<p?l:c,h,d,p,h<p?c:l,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(l-o.x),rr(o,n)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&Np(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(s,e);if(!t)return e;let i=ld(t,s);return On(i,i.next),On(t,t.next)}function Np(s,e){return gt(s.prev,s,e.prev)<0&&gt(e.next,s,s.next)<0}function Ml(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Bp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function us(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function Op(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&od(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(rr(s,e)&&rr(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(gt(s.prev,s,e.prev)||gt(s,e.prev,e))||Xa(s,e)&&gt(s.prev,s,s.next)>0&&gt(e.prev,e,e.next)>0)}function gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Xa(s,e){return s.x===e.x&&s.y===e.y}function od(s,e,t,i){let n=ta(gt(s,e,t)),r=ta(gt(s,e,i)),a=ta(gt(t,i,s)),o=ta(gt(t,i,e));return n!==r&&a!==o||!(n!==0||!ea(s,t,e))||!(r!==0||!ea(s,i,e))||!(a!==0||!ea(t,s,i))||!(o!==0||!ea(t,e,i))}function ea(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ta(s){return s>0?1:s<0?-1:0}function rr(s,e){return gt(s.prev,s,s.next)<0?gt(s,e,s.next)>=0&&gt(s,s.prev,e)>=0:gt(s,e,s.prev)<0||gt(s,s.next,e)<0}function ld(s,e){let t=new bl(s.i,s.x,s.y),i=new bl(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ph(s,e,t,i){let n=new bl(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ar(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var hn=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Lh(e),Ih(i,e);let a=e.length;t.forEach(Lh);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Ih(i,t[c]);let o=Cp(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Lh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ih(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var fn=class s extends it{constructor(e=new qi([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:kp,y,E,M,_,b,I=!1;x&&(y=x.getSpacedPoints(h),I=!0,d=!1,E=x.computeFrenetFrames(h,!1),M=new P,_=new P,b=new P),d||(m=0,p=0,f=0,g=0);let L=o.extractPoints(l),U=L.shape,W=L.holes;if(!hn.isClockWise(U)){U=U.reverse();for(let z=0,V=W.length;z<V;z++){let ie=W[z];hn.isClockWise(ie)&&(W[z]=ie.reverse())}}let S=hn.triangulateShape(U,W),H=U;for(let z=0,V=W.length;z<V;z++){let ie=W[z];U=U.concat(ie)}function D(z,V,ie){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(V,ie)}let X=U.length,le=S.length;function Z(z,V,ie){let fe,te,A,ue=z.x-V.x,K=z.y-V.y,Q=ie.x-z.x,ge=ie.y-z.y,Se=ue*ue+K*K,Te=ue*ge-K*Q;if(Math.abs(Te)>Number.EPSILON){let Ce=Math.sqrt(Se),ke=Math.sqrt(Q*Q+ge*ge),He=V.x-K/Ce,J=V.y+ue/Ce,_e=((ie.x-ge/ke-He)*ge-(ie.y+Q/ke-J)*Q)/(ue*ge-K*Q);fe=He+ue*_e-z.x,te=J+K*_e-z.y;let Pe=fe*fe+te*te;if(Pe<=2)return new ve(fe,te);A=Math.sqrt(Pe/2)}else{let Ce=!1;ue>Number.EPSILON?Q>Number.EPSILON&&(Ce=!0):ue<-Number.EPSILON?Q<-Number.EPSILON&&(Ce=!0):Math.sign(K)===Math.sign(ge)&&(Ce=!0),Ce?(fe=-K,te=ue,A=Math.sqrt(Se)):(fe=ue,te=K,A=Math.sqrt(Se/2))}return new ve(fe/A,te/A)}let G=[];for(let z=0,V=H.length,ie=V-1,fe=z+1;z<V;z++,ie++,fe++)ie===V&&(ie=0),fe===V&&(fe=0),G[z]=Z(H[z],H[ie],H[fe]);let O=[],k,j=G.concat();for(let z=0,V=W.length;z<V;z++){let ie=W[z];k=[];for(let fe=0,te=ie.length,A=te-1,ue=fe+1;fe<te;fe++,A++,ue++)A===te&&(A=0),ue===te&&(ue=0),k[fe]=Z(ie[fe],ie[A],ie[ue]);O.push(k),j=j.concat(k)}for(let z=0;z<m;z++){let V=z/m,ie=p*Math.cos(V*Math.PI/2),fe=f*Math.sin(V*Math.PI/2)+g;for(let te=0,A=H.length;te<A;te++){let ue=D(H[te],G[te],fe);C(ue.x,ue.y,-ie)}for(let te=0,A=W.length;te<A;te++){let ue=W[te];k=O[te];for(let K=0,Q=ue.length;K<Q;K++){let ge=D(ue[K],k[K],fe);C(ge.x,ge.y,-ie)}}}let pe=f+g;for(let z=0;z<X;z++){let V=d?D(U[z],j[z],pe):U[z];I?(_.copy(E.normals[0]).multiplyScalar(V.x),M.copy(E.binormals[0]).multiplyScalar(V.y),b.copy(y[0]).add(_).add(M),C(b.x,b.y,b.z)):C(V.x,V.y,0)}for(let z=1;z<=h;z++)for(let V=0;V<X;V++){let ie=d?D(U[V],j[V],pe):U[V];I?(_.copy(E.normals[z]).multiplyScalar(ie.x),M.copy(E.binormals[z]).multiplyScalar(ie.y),b.copy(y[z]).add(_).add(M),C(b.x,b.y,b.z)):C(ie.x,ie.y,u/h*z)}for(let z=m-1;z>=0;z--){let V=z/m,ie=p*Math.cos(V*Math.PI/2),fe=f*Math.sin(V*Math.PI/2)+g;for(let te=0,A=H.length;te<A;te++){let ue=D(H[te],G[te],fe);C(ue.x,ue.y,u+ie)}for(let te=0,A=W.length;te<A;te++){let ue=W[te];k=O[te];for(let K=0,Q=ue.length;K<Q;K++){let ge=D(ue[K],k[K],fe);I?C(ge.x,ge.y+y[h-1].y,y[h-1].x+ie):C(ge.x,ge.y,u+ie)}}}function R(z,V){let ie=z.length;for(;--ie>=0;){let fe=ie,te=ie-1;te<0&&(te=z.length-1);for(let A=0,ue=h+2*m;A<ue;A++){let K=X*A,Q=X*(A+1);re(V+fe+K,V+te+K,V+te+Q,V+fe+Q)}}}function C(z,V,ie){c.push(z),c.push(V),c.push(ie)}function F(z,V,ie){N(z),N(V),N(ie);let fe=n.length/3,te=v.generateTopUV(i,n,fe-3,fe-2,fe-1);se(te[0]),se(te[1]),se(te[2])}function re(z,V,ie,fe){N(z),N(V),N(fe),N(V),N(ie),N(fe);let te=n.length/3,A=v.generateSideWallUV(i,n,te-6,te-3,te-2,te-1);se(A[0]),se(A[1]),se(A[3]),se(A[1]),se(A[2]),se(A[3])}function N(z){n.push(c[3*z+0]),n.push(c[3*z+1]),n.push(c[3*z+2])}function se(z){r.push(z.x),r.push(z.y)}(function(){let z=n.length/3;if(d){let V=0,ie=X*V;for(let fe=0;fe<le;fe++){let te=S[fe];F(te[2]+ie,te[1]+ie,te[0]+ie)}V=h+2*m,ie=X*V;for(let fe=0;fe<le;fe++){let te=S[fe];F(te[0]+ie,te[1]+ie,te[2]+ie)}}else{for(let V=0;V<le;V++){let ie=S[V];F(ie[2],ie[1],ie[0])}for(let V=0;V<le;V++){let ie=S[V];F(ie[0]+X*h,ie[1]+X*h,ie[2]+X*h)}}i.addGroup(z,n.length/3-z,0)})(),(function(){let z=n.length/3,V=0;R(H,V),V+=H.length;for(let ie=0,fe=W.length;ie<fe;ie++){let te=W[ie];R(te,V),V+=te.length}i.addGroup(z,n.length/3-z,1)})()}this.setAttribute("position",new Oe(n,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Ha[n.type]().fromJSON(n)),new s(i,e.options)}},kp={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],h=e[3*n+1];return[new ve(r,a),new ve(o,c),new ve(l,h)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],f=e[3*n+2],g=e[3*r],m=e[3*r+1],x=e[3*r+2];return Math.abs(o-h)<Math.abs(a-l)?[new ve(a,1-c),new ve(l,1-u),new ve(d,1-f),new ve(g,1-x)]:[new ve(o,1-c),new ve(h,1-u),new ve(p,1-f),new ve(m,1-x)]}},mn=class s extends Bn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Lt=class s extends Bn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},or=class s extends it{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new P,f=new ve;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let x=r+m/i*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<n;g++){let m=g*(i+1);for(let x=0;x<i;x++){let v=x+m,y=v,E=v+i+1,M=v+i+2,_=v+1;o.push(y,E,_),o.push(E,M,_)}}this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wl=class s extends it{constructor(e=new qi([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;hn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=f.length;m<x;m++){let v=f[m];hn.isClockWise(v)===!0&&(f[m]=v.reverse())}let g=hn.triangulateShape(p,f);for(let m=0,x=f.length;m<x;m++){let v=f[m];p=p.concat(v)}for(let m=0,x=p.length;m<x;m++){let v=p[m];n.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],y=v[0]+u,E=v[1]+u,M=v[2]+u;i.push(y,E,M),c+=3}}this.setIndex(i),this.setAttribute("position",new Oe(n,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},at=class s extends it{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,p=[],f=[],g=[],m=[];for(let x=0;x<=i;x++){let v=[],y=x/i,E=0;x===0&&a===0?E=.5/t:x===i&&c===Math.PI&&(E=-.5/t);for(let M=0;M<=t;M++){let _=M/t;u.x=-e*Math.cos(n+_*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(n+_*r)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(_+E,1-y),v.push(l++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<t;v++){let y=h[x][v+1],E=h[x][v],M=h[x+1][v],_=h[x+1][v+1];(x!==0||a>0)&&p.push(y,E,_),(x!==i-1||c<Math.PI)&&p.push(E,M,_)}this.setIndex(p),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Sl=class s extends Bn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ei=class s extends it{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new P,u=new P,d=new P;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let g=f/n*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(f/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let g=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,x=(n+1)*(p-1)+f,v=(n+1)*p+f;a.push(g,m,v),a.push(m,x,v)}this.setIndex(a),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Tl=class s extends it{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],u=new P,d=new P,p=new P,f=new P,g=new P,m=new P,x=new P;for(let y=0;y<=i;++y){let E=y/i*r*Math.PI*2;v(E,r,a,e,p),v(E+.01,r,a,e,f),m.subVectors(f,p),x.addVectors(f,p),g.crossVectors(m,x),x.crossVectors(g,m),g.normalize(),x.normalize();for(let M=0;M<=n;++M){let _=M/n*Math.PI*2,b=-t*Math.cos(_),I=t*Math.sin(_);u.x=p.x+(b*x.x+I*g.x),u.y=p.y+(b*x.y+I*g.y),u.z=p.z+(b*x.z+I*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(y/i),h.push(M/n)}}for(let y=1;y<=i;y++)for(let E=1;E<=n;E++){let M=(n+1)*(y-1)+(E-1),_=(n+1)*y+(E-1),b=(n+1)*y+E,I=(n+1)*(y-1)+E;o.push(M,_,I),o.push(_,b,I)}function v(y,E,M,_,b){let I=Math.cos(y),L=Math.sin(y),U=M/E*y,W=Math.cos(U);b.x=_*(2+W)*.5*I,b.y=_*(2+W)*L*.5,b.z=_*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Rl=class s extends it{constructor(e=new La(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new ve,h=new P,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let x=a.normals[m],v=a.binormals[m];for(let y=0;y<=n;y++){let E=y/n*Math.PI*2,M=Math.sin(E),_=-Math.cos(E);c.x=_*x.x+M*v.x,c.y=_*x.y+M*v.y,c.z=_*x.z+M*v.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let x=0;x<=n;x++)l.x=m/t,l.y=x/n,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let x=1;x<=n;x++){let v=(n+1)*(m-1)+(x-1),y=(n+1)*m+(x-1),E=(n+1)*m+x,M=(n+1)*(m-1)+x;f.push(v,y,M),f.push(y,E,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Al=class extends it{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),x=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,m),r.fromBufferAttribute(a,x),Hh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Hh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Hh(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Xf=Object.freeze({__proto__:null,BoxGeometry:q,CapsuleGeometry:nr,CircleGeometry:xl,ConeGeometry:ht,CylinderGeometry:Me,DodecahedronGeometry:Mt,EdgesGeometry:El,ExtrudeGeometry:fn,IcosahedronGeometry:mn,LatheGeometry:Da,OctahedronGeometry:Lt,PlaneGeometry:Qt,PolyhedronGeometry:Bn,RingGeometry:or,ShapeGeometry:wl,SphereGeometry:at,TetrahedronGeometry:Sl,TorusGeometry:Ei,TorusKnotGeometry:Tl,TubeGeometry:Rl,WireframeGeometry:Al});var Bt=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ua=class extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Na=class extends xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ia(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Gp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ms=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break t}a=t.length;break i}if(e>=r)break e;{let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break t}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends Ms{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,o=2*t-i;break;case Hc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:a=e,c=2*i-t;break;case Hc:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),g=f*f,m=g*f,x=-d*m+2*d*g-d*f,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,E=p*m-p*g;for(let M=0;M!==o;++M)r[M]=x*a[h+M]+v*a[l+M]+y*a[c+M]+E*a[u+M];return r}},Pl=class extends Ms{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ll=class extends Ms{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Gp(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===oo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};_i.prototype.TimeBufferType=Float32Array,_i.prototype.ValueBufferType=Float32Array,_i.prototype.DefaultInterpolation=ra;var Cn=class extends _i{};Cn.prototype.ValueTypeName="bool",Cn.prototype.ValueBufferType=Array,Cn.prototype.DefaultInterpolation=sa,Cn.prototype.InterpolantFactoryMethodLinear=void 0,Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends _i{};Il.prototype.ValueTypeName="color";var Hl=class extends _i{};Hl.prototype.ValueTypeName="number";var Dl=class extends Ms{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)ri.slerpFlat(r,0,a,l-o,a,l,c);return r}},qs=class extends _i{InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion",qs.prototype.DefaultInterpolation=ra,qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends _i{};Pn.prototype.ValueTypeName="string",Pn.prototype.ValueBufferType=Array,Pn.prototype.DefaultInterpolation=sa,Pn.prototype.InterpolantFactoryMethodLinear=void 0,Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends _i{};Ul.prototype.ValueTypeName="vector";var Nl=class{constructor(e,t,i){let n=this,r,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Fp=new Nl,Bl=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,r){i.load(e,n,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ba=class extends lr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bo=new je,Dh=new P,Uh=new P,Oa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dh),Uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uh),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nh=new je,zs=new P,Oo=new P,Ol=class extends Oa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zs.setFromMatrixPosition(e.matrixWorld),i.position.copy(zs),Oo.copy(i.position),Oo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Oo),i.updateMatrixWorld(),n.makeTranslation(-zs.x,-zs.y,-zs.z),Nh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh)}},ka=class extends lr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ol}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},kl=class extends Oa{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ga=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jf=new je,$f=new je,qf=new je;var Fa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Bh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Bh(){return(typeof performance>"u"?Date:performance).now()}var Yf=new P,Zf=new ri,Jf=new P,Kf=new P;var Qf=new P,em=new ri,tm=new P,im=new P;var ql="\\[\\]\\.:\\/",zp=new RegExp("["+ql+"]","g"),ko="[^"+ql+"]",Vp="[^"+ql.replace("\\.","")+"]",Wp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ko)+/(WCOD+)?/.source.replace("WCOD",Vp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ko)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ko)+"$"),Xp=["material","materials","bones","map"],pt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){let t=Wp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Xp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=class{constructor(s,e,t){let i=t||pt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nm=new Float32Array(1);var bs=class{constructor(e,t,i=0,n=1/0){this.ray=new ji(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Gl(e,this,i,t),i.sort(Oh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Gl(e[n],this,i,t);return i.sort(Oh),i}};function Oh(s,e){return s.distance-e.distance}function Gl(s,e,t,i){if(s.layers.test(e.layers)&&s.raycast(e,t),i===!0){let n=s.children;for(let r=0,a=n.length;r<a;r++)Gl(n[r],e,t,!0)}}var cr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(wt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sm=new ve;var rm=new P,am=new P;var om=new P;var lm=new P,cm=new je,hm=new je;var dm=new P,um=new Ie,pm=new Ie;var hr=class extends pl{constructor(e=10,t=10,i=4473924,n=8947848){i=new Ie(i),n=new Ie(n);let r=t/2,a=e/t,o=e/2,c=[],l=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){c.push(-o,0,p,o,0,p),c.push(p,0,-o,p,0,o);let f=u===r?i:n;f.toArray(l,d),d+=3,f.toArray(l,d),d+=3,f.toArray(l,d),d+=3,f.toArray(l,d),d+=3}let h=new it;h.setAttribute("position",new Oe(c,3)),h.setAttribute("color",new Oe(l,3)),super(h,new Ra({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var fm=new P,mm=new P,gm=new P;var ym=new P,vm=new Ks;var _m=new Li;var xm=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var cd={type:"change"},Zl={type:"start"},hd={type:"end"},ja=new ji,dd=new qt,jp=Math.cos(70*Et.DEG2RAD),$a=class extends Pi{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wt.ROTATE,MIDDLE:Wt.DOLLY,RIGHT:Wt.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(B){B.addEventListener("keydown",J),this._domElementKeyEvents=B},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",J),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(cd),i.update(),r=n.NONE},this.update=(function(){let B=new P,Re=new ri().setFromUnitVectors(e.up,new P(0,1,0)),De=Re.clone().invert(),Be=new P,ne=new ri,Qe=new P,tt=2*Math.PI;return function(ti=null){let Zt=i.object.position;B.copy(Zt).sub(i.target),B.applyQuaternion(Re),o.setFromVector3(B),i.autoRotate&&r===n.NONE&&W(L(ti)),i.enableDamping?(o.theta+=c.theta*i.dampingFactor,o.phi+=c.phi*i.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let Tt=i.minAzimuthAngle,Rt=i.maxAzimuthAngle;isFinite(Tt)&&isFinite(Rt)&&(Tt<-Math.PI?Tt+=tt:Tt>Math.PI&&(Tt-=tt),Rt<-Math.PI?Rt+=tt:Rt>Math.PI&&(Rt-=tt),Tt<=Rt?o.theta=Math.max(Tt,Math.min(Rt,o.theta)):o.theta=o.theta>(Tt+Rt)/2?Math.max(Tt,o.theta):Math.min(Rt,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&_||i.object.isOrthographicCamera?o.radius=O(o.radius):o.radius=O(o.radius*l),B.setFromSpherical(o),B.applyQuaternion(De),Zt.copy(i.target).add(B),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Ui=!1;if(i.zoomToCursor&&_){let oi=null;if(i.object.isPerspectiveCamera){let ui=B.length();oi=O(ui*l);let Mi=ui-oi;i.object.position.addScaledVector(E,Mi),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let ui=new P(M.x,M.y,0);ui.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Ui=!0;let Mi=new P(M.x,M.y,0);Mi.unproject(i.object),i.object.position.sub(Mi).add(ui),i.object.updateMatrixWorld(),oi=B.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;oi!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(oi).add(i.object.position):(ja.origin.copy(i.object.position),ja.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(ja.direction))<jp?e.lookAt(i.target):(dd.setFromNormalAndCoplanarPoint(i.object.up,i.target),ja.intersectPlane(dd,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Ui=!0);return l=1,_=!1,Ui||Be.distanceToSquared(i.object.position)>a||8*(1-ne.dot(i.object.quaternion))>a||Qe.distanceToSquared(i.target)>0?(i.dispatchEvent(cd),Be.copy(i.object.position),ne.copy(i.object.quaternion),Qe.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",ye),i.domElement.removeEventListener("pointerdown",ge),i.domElement.removeEventListener("pointercancel",Te),i.domElement.removeEventListener("wheel",He),i.domElement.removeEventListener("pointermove",Se),i.domElement.removeEventListener("pointerup",Te),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",J),i._domElementKeyEvents=null)};let i=this,n={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=n.NONE,a=1e-6,o=new cr,c=new cr,l=1,h=new P,u=new ve,d=new ve,p=new ve,f=new ve,g=new ve,m=new ve,x=new ve,v=new ve,y=new ve,E=new P,M=new ve,_=!1,b=[],I={};function L(B){return B!==null?2*Math.PI/60*i.autoRotateSpeed*B:2*Math.PI/60/60*i.autoRotateSpeed}function U(B){let Re=Math.abs(B)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*Re)}function W(B){c.theta-=B}function S(B){c.phi-=B}let H=(function(){let B=new P;return function(De,Be){B.setFromMatrixColumn(Be,0),B.multiplyScalar(-De),h.add(B)}})(),D=(function(){let B=new P;return function(De,Be){i.screenSpacePanning===!0?B.setFromMatrixColumn(Be,1):(B.setFromMatrixColumn(Be,0),B.crossVectors(i.object.up,B)),B.multiplyScalar(De),h.add(B)}})(),X=(function(){let B=new P;return function(De,Be){let ne=i.domElement;if(i.object.isPerspectiveCamera){let Qe=i.object.position;B.copy(Qe).sub(i.target);let tt=B.length();tt*=Math.tan(i.object.fov/2*Math.PI/180),H(2*De*tt/ne.clientHeight,i.object.matrix),D(2*Be*tt/ne.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(H(De*(i.object.right-i.object.left)/i.object.zoom/ne.clientWidth,i.object.matrix),D(Be*(i.object.top-i.object.bottom)/i.object.zoom/ne.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function le(B){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=B:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function Z(B){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=B:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function G(B,Re){if(!i.zoomToCursor)return;_=!0;let De=i.domElement.getBoundingClientRect(),Be=B-De.left,ne=Re-De.top,Qe=De.width,tt=De.height;M.x=Be/Qe*2-1,M.y=-(ne/tt)*2+1,E.set(M.x,M.y,1).unproject(i.object).sub(i.object.position).normalize()}function O(B){return Math.max(i.minDistance,Math.min(i.maxDistance,B))}function k(B){u.set(B.clientX,B.clientY)}function j(B){G(B.clientX,B.clientX),x.set(B.clientX,B.clientY)}function pe(B){f.set(B.clientX,B.clientY)}function R(B){d.set(B.clientX,B.clientY),p.subVectors(d,u).multiplyScalar(i.rotateSpeed);let Re=i.domElement;W(2*Math.PI*p.x/Re.clientHeight),S(2*Math.PI*p.y/Re.clientHeight),u.copy(d),i.update()}function C(B){v.set(B.clientX,B.clientY),y.subVectors(v,x),y.y>0?le(U(y.y)):y.y<0&&Z(U(y.y)),x.copy(v),i.update()}function F(B){g.set(B.clientX,B.clientY),m.subVectors(g,f).multiplyScalar(i.panSpeed),X(m.x,m.y),f.copy(g),i.update()}function re(B){G(B.clientX,B.clientY),B.deltaY<0?Z(U(B.deltaY)):B.deltaY>0&&le(U(B.deltaY)),i.update()}function N(B){let Re=!1;switch(B.code){case i.keys.UP:B.ctrlKey||B.metaKey||B.shiftKey?S(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(0,i.keyPanSpeed),Re=!0;break;case i.keys.BOTTOM:B.ctrlKey||B.metaKey||B.shiftKey?S(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(0,-i.keyPanSpeed),Re=!0;break;case i.keys.LEFT:B.ctrlKey||B.metaKey||B.shiftKey?W(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(i.keyPanSpeed,0),Re=!0;break;case i.keys.RIGHT:B.ctrlKey||B.metaKey||B.shiftKey?W(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(-i.keyPanSpeed,0),Re=!0;break}Re&&(B.preventDefault(),i.update())}function se(B){if(b.length===1)u.set(B.pageX,B.pageY);else{let Re=nt(B),De=.5*(B.pageX+Re.x),Be=.5*(B.pageY+Re.y);u.set(De,Be)}}function z(B){if(b.length===1)f.set(B.pageX,B.pageY);else{let Re=nt(B),De=.5*(B.pageX+Re.x),Be=.5*(B.pageY+Re.y);f.set(De,Be)}}function V(B){let Re=nt(B),De=B.pageX-Re.x,Be=B.pageY-Re.y,ne=Math.sqrt(De*De+Be*Be);x.set(0,ne)}function ie(B){i.enableZoom&&V(B),i.enablePan&&z(B)}function fe(B){i.enableZoom&&V(B),i.enableRotate&&se(B)}function te(B){if(b.length==1)d.set(B.pageX,B.pageY);else{let De=nt(B),Be=.5*(B.pageX+De.x),ne=.5*(B.pageY+De.y);d.set(Be,ne)}p.subVectors(d,u).multiplyScalar(i.rotateSpeed);let Re=i.domElement;W(2*Math.PI*p.x/Re.clientHeight),S(2*Math.PI*p.y/Re.clientHeight),u.copy(d)}function A(B){if(b.length===1)g.set(B.pageX,B.pageY);else{let Re=nt(B),De=.5*(B.pageX+Re.x),Be=.5*(B.pageY+Re.y);g.set(De,Be)}m.subVectors(g,f).multiplyScalar(i.panSpeed),X(m.x,m.y),f.copy(g)}function ue(B){let Re=nt(B),De=B.pageX-Re.x,Be=B.pageY-Re.y,ne=Math.sqrt(De*De+Be*Be);v.set(0,ne),y.set(0,Math.pow(v.y/x.y,i.zoomSpeed)),le(y.y),x.copy(v);let Qe=(B.pageX+Re.x)*.5,tt=(B.pageY+Re.y)*.5;G(Qe,tt)}function K(B){i.enableZoom&&ue(B),i.enablePan&&A(B)}function Q(B){i.enableZoom&&ue(B),i.enableRotate&&te(B)}function ge(B){i.enabled!==!1&&(b.length===0&&(i.domElement.setPointerCapture(B.pointerId),i.domElement.addEventListener("pointermove",Se),i.domElement.addEventListener("pointerup",Te)),xe(B),B.pointerType==="touch"?_e(B):Ce(B))}function Se(B){i.enabled!==!1&&(B.pointerType==="touch"?Pe(B):ke(B))}function Te(B){we(B),b.length===0&&(i.domElement.releasePointerCapture(B.pointerId),i.domElement.removeEventListener("pointermove",Se),i.domElement.removeEventListener("pointerup",Te)),i.dispatchEvent(hd),r=n.NONE}function Ce(B){let Re;switch(B.button){case 0:Re=i.mouseButtons.LEFT;break;case 1:Re=i.mouseButtons.MIDDLE;break;case 2:Re=i.mouseButtons.RIGHT;break;default:Re=-1}switch(Re){case Wt.DOLLY:if(i.enableZoom===!1)return;j(B),r=n.DOLLY;break;case Wt.ROTATE:if(B.ctrlKey||B.metaKey||B.shiftKey){if(i.enablePan===!1)return;pe(B),r=n.PAN}else{if(i.enableRotate===!1)return;k(B),r=n.ROTATE}break;case Wt.PAN:if(B.ctrlKey||B.metaKey||B.shiftKey){if(i.enableRotate===!1)return;k(B),r=n.ROTATE}else{if(i.enablePan===!1)return;pe(B),r=n.PAN}break;default:r=n.NONE}r!==n.NONE&&i.dispatchEvent(Zl)}function ke(B){switch(r){case n.ROTATE:if(i.enableRotate===!1)return;R(B);break;case n.DOLLY:if(i.enableZoom===!1)return;C(B);break;case n.PAN:if(i.enablePan===!1)return;F(B);break}}function He(B){i.enabled===!1||i.enableZoom===!1||r!==n.NONE||(B.preventDefault(),i.dispatchEvent(Zl),re(B),i.dispatchEvent(hd))}function J(B){i.enabled===!1||i.enablePan===!1||N(B)}function _e(B){switch(ut(B),b.length){case 1:switch(i.touches.ONE){case ei.ROTATE:if(i.enableRotate===!1)return;se(B),r=n.TOUCH_ROTATE;break;case ei.PAN:if(i.enablePan===!1)return;z(B),r=n.TOUCH_PAN;break;default:r=n.NONE}break;case 2:switch(i.touches.TWO){case ei.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;ie(B),r=n.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;fe(B),r=n.TOUCH_DOLLY_ROTATE;break;default:r=n.NONE}break;default:r=n.NONE}r!==n.NONE&&i.dispatchEvent(Zl)}function Pe(B){switch(ut(B),r){case n.TOUCH_ROTATE:if(i.enableRotate===!1)return;te(B),i.update();break;case n.TOUCH_PAN:if(i.enablePan===!1)return;A(B),i.update();break;case n.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;K(B),i.update();break;case n.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Q(B),i.update();break;default:r=n.NONE}}function ye(B){i.enabled!==!1&&B.preventDefault()}function xe(B){b.push(B.pointerId)}function we(B){delete I[B.pointerId];for(let Re=0;Re<b.length;Re++)if(b[Re]==B.pointerId){b.splice(Re,1);return}}function ut(B){let Re=I[B.pointerId];Re===void 0&&(Re=new ve,I[B.pointerId]=Re),Re.set(B.pageX,B.pageY)}function nt(B){let Re=B.pointerId===b[0]?b[1]:b[0];return I[Re]}i.domElement.addEventListener("contextmenu",ye),i.domElement.addEventListener("pointerdown",ge),i.domElement.addEventListener("pointercancel",Te),i.domElement.addEventListener("wheel",He,{passive:!1}),this.update()}};var $p={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},qp={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},Ss={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Ts(s,e,t,i,n=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),a=Date.UTC(e,t-1,i);return Math.abs(r-a)/864e5<=n}function ud(s=new Date){try{if(typeof window<"u"){let i=[];try{window.location&&window.location.search&&i.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&i.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&i.push(window.top.location.search)}catch{}for(let n of i){let r=new URLSearchParams(n).get("festival");if(r==="none")return null;if(r&&Ss[r])return Ss[r]}}}catch{}let e=s.getFullYear();if(Ts(s,e,12,25,10)||Ts(s,e-1,12,25,10)||Ts(s,e+1,12,25,10))return Ss.christmas;for(let i of[e-1,e,e+1]){let n=$p[i];if(n&&Ts(s,i,n[0],n[1],10))return Ss.lunar_new_year}let t=qp[e];return t&&Ts(s,e,t[0],t[1],10)?Ss.mid_autumn:Ts(s,e,10,31,10)?Ss.halloween:null}var Je=(s,e={})=>new Bt({color:s,roughness:e.roughness??.82,metalness:e.metalness??.06,...e}),Rs={craft_chair:{halfW:.42,halfD:.42,radius:.72},craft_bench:{halfW:.78,halfD:.42,radius:.95},craft_fence:{halfW:.65,halfD:.34,radius:.85},craft_carpet:{halfW:1.05,halfD:.82,radius:1.15},craft_table:{halfW:.68,halfD:.68,radius:.92},craft_swing:{halfW:.95,halfD:.62,radius:1.15},craft_gazebo:{halfW:1.25,halfD:1.25,radius:1.55},shop_tv:{halfW:.48,halfD:.36,radius:.72},shop_fridge:{halfW:.42,halfD:.4,radius:.72},shop_gramophone:{halfW:.36,halfD:.36,radius:.62},shop_coffee:{halfW:.38,halfD:.34,radius:.62},shop_arcade:{halfW:.44,halfD:.44,radius:.75},shop_aquarium:{halfW:.68,halfD:.38,radius:.88}};function dr(s){let e=new Le,t=Je(13935475,{roughness:.82}),i=Je(9263922,{roughness:.8}),n=Je(15902648,{roughness:.78}),r=Je(10312803,{roughness:.82}),a=Je(16710127,{roughness:.94}),o=Je(16020150,{roughness:.9}),c=Je(5086040,{roughness:.85});if(s==="craft_chair"){let l=new q(.08,.42,.08);[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([d,p])=>{let f=new w(l,t);f.position.set(d,.21,p),f.castShadow=!0,e.add(f)});let h=new w(new q(.62,.07,.6),t);h.position.y=.44,h.castShadow=!0;let u=new w(new q(.62,.48,.07),t);u.position.set(0,.7,-.26),u.castShadow=!0,e.add(h,u)}else if(s==="craft_bench"){let l=new q(.1,.36,.56);[-.58,.58].forEach(p=>{let f=new w(l,t);f.position.set(p,.18,0),f.castShadow=!0,e.add(f)});let h=new w(new q(1.36,.09,.62),t);h.position.y=.38,h.castShadow=!0;let u=new w(new q(1.24,.1,.52),a);u.position.y=.46,u.castShadow=!0;let d=new w(new q(1.36,.4,.08),t);d.position.set(0,.62,-.27),d.castShadow=!0,e.add(h,u,d)}else if(s==="craft_fence"){let l=new w(new q(1.16,.44,.44),i);l.position.y=.22,l.castShadow=!0;let h=new w(new q(1.04,.08,.34),Je(5978916,{roughness:.95}));h.position.y=.44,e.add(l,h),[-.32,0,.32].forEach((u,d)=>{let p=new w(new Mt(.19,0),c);p.position.set(u,.58,0),p.castShadow=!0;let f=new w(new at(.06,6,6),d===1?Je(16498468):o);f.position.set(u,.74,.04),e.add(p,f)})}else if(s==="craft_carpet"){let l=new w(new q(1.9,.04,1.45),a);l.position.y=.02,l.receiveShadow=!0;let h=new w(new q(1.56,.045,1.12),Je(16096779,{roughness:.92}));h.position.y=.022;let u=new w(new q(.86,.05,.56),Je(16708551,{roughness:.92}));u.position.y=.025,e.add(l,h,u)}else if(s==="craft_table"){let l=new w(new Me(.62,.62,.09,16),i);l.position.y=.64,l.castShadow=!0;let h=new w(new Me(.12,.16,.58,10),i);h.position.y=.32,h.castShadow=!0;let u=new w(new Me(.36,.42,.08,12),i);u.position.y=.04;let d=new w(new Me(.07,.06,.12,8),a);d.position.set(.18,.74,.1),e.add(l,h,u,d)}else if(s==="craft_swing"){let l=new Me(.06,.07,1.75,8);[[-.82,-.35],[-.82,.35],[.82,-.35],[.82,.35]].forEach(([f,g])=>{let m=new w(l,r);m.position.set(f,.85,g),m.rotation.z=f<0?-.14:.14,m.rotation.x=g<0?.16:-.16,m.castShadow=!0,e.add(m)});let h=new w(new Me(.065,.065,1.85,8),r);h.rotation.z=Math.PI/2,h.position.y=1.66,h.castShadow=!0;let u=new w(new q(1.05,.08,.46),n);u.position.y=.52,u.castShadow=!0;let d=new w(new q(.95,.08,.38),a);d.position.y=.58;let p=new Me(.018,.018,1.14,6);[-.44,.44].forEach(f=>{let g=new w(p,Je(14078929));g.position.set(f,1.09,0),e.add(g)}),e.add(h,u,d)}else if(s==="craft_gazebo"){let l=new w(new Me(1.18,1.24,.14,8),i);l.position.y=.07,l.receiveShadow=!0,e.add(l);let h=new Me(.065,.075,1.65,8);for(let f=0;f<4;f++){let g=f/4*Math.PI*2+Math.PI/4,m=new w(h,r);m.position.set(Math.cos(g)*.88,.9,Math.sin(g)*.88),m.castShadow=!0,e.add(m)}let u=new w(new ht(1.42,.82,8),n);u.position.y=2.08,u.castShadow=!0;let d=new w(new at(.11,8,8),Je(16498468,{metalness:.45}));d.position.y=2.52;let p=new w(new Me(.92,.95,.24,8,1,!0),a);p.position.y=1.62,e.add(u,d,p)}else if(s==="shop_tv"){let l=new w(new q(.84,.3,.5),i);l.position.y=.15,l.castShadow=!0;let h=new w(new q(.76,.56,.44),Je(8138002,{roughness:.7}));h.position.y=.58,h.castShadow=!0;let u=new w(new q(.54,.4,.04),Je(988970,{emissive:3718648,emissiveIntensity:.7,roughness:.2}));u.position.set(-.06,.59,.21);let d=new w(new Me(.04,.04,.04,8),Je(16498468,{metalness:.6}));d.rotation.x=Math.PI/2,d.position.set(.29,.68,.22);let p=d.clone();p.position.y=.54;let f=new w(new Me(.012,.012,.42,6),Je(13358561,{metalness:.8}));f.position.set(-.1,1.02,0),f.rotation.z=.45;let g=f.clone();g.position.x=.1,g.rotation.z=-.45,e.add(l,h,u,d,p,f,g)}else if(s==="shop_fridge"){let l=Je(7268279,{roughness:.38,metalness:.15}),h=new w(new q(.72,1.32,.66),l);h.position.y=.68,h.castShadow=!0;let u=new w(new q(.74,.03,.68),Je(3359061));u.position.y=.92;let d=new w(new q(.04,.22,.06),Je(14870768,{metalness:.7}));d.position.set(.24,1.12,.35);let p=new w(new q(.04,.34,.06),Je(14870768,{metalness:.7}));p.position.set(.24,.62,.35),e.add(h,u,d,p)}else if(s==="shop_gramophone"){let l=new w(new q(.56,.34,.56),i);l.position.y=.17,l.castShadow=!0;let h=new w(new Me(.2,.2,.03,16),Je(988970,{roughness:.35}));h.position.set(0,.355,0);let u=new w(new Me(.035,.045,.32,8),Je(14251782,{metalness:.75,roughness:.3}));u.position.set(-.14,.5,-.14);let d=new w(new ht(.24,.38,14,1,!0),Je(16498468,{metalness:.72,roughness:.28,side:Hi}));d.position.set(-.02,.74,-.02),d.rotation.x=Math.PI*.62,d.rotation.z=-.35,e.add(l,h,u,d)}else if(s==="shop_coffee"){let l=new w(new q(.68,.52,.54),i);l.position.y=.26,l.castShadow=!0;let h=new w(new q(.48,.44,.38),Je(13751771,{metalness:.68,roughness:.28}));h.position.y=.74,h.castShadow=!0;let u=new w(new q(.5,.08,.4),Je(10033947,{roughness:.4}));u.position.y=.96;let d=new w(new Me(.055,.045,.1,8),a);d.position.set(-.1,.57,.16);let p=d.clone();p.position.x=.1,e.add(l,h,u,d,p)}else if(s==="shop_arcade"){let l=new w(new q(.74,1.42,.72),Je(3223169,{roughness:.5}));l.position.y=.71,l.castShadow=!0;let h=new w(new q(.56,.44,.04),Je(132631,{emissive:15485081,emissiveIntensity:.85,roughness:.2}));h.position.set(0,1.04,.35),h.rotation.x=-.18;let u=new w(new q(.74,.1,.32),Je(5195493,{roughness:.45}));u.position.set(0,.78,.44);let d=new w(new Me(.02,.02,.1,6),Je(14870768));d.position.set(-.14,.87,.46);let p=new w(new at(.045,8,8),Je(15680580));p.position.set(-.14,.93,.46);let f=new w(new q(.66,.16,.06),Je(16436245,{emissive:16096779,emissiveIntensity:.6}));f.position.set(0,1.35,.36),e.add(l,h,u,d,p,f)}else if(s==="shop_aquarium"){let l=new w(new q(1.18,.48,.6),i);l.position.y=.24,l.castShadow=!0;let h=new w(new q(1.12,.68,.54),Je(165063,{emissive:959977,emissiveIntensity:.42,transparent:!0,opacity:.72,roughness:.15}));h.position.y=.82;let u=new w(new Mt(.14,0),o);u.position.set(-.28,.62,0);let d=new w(new at(.07,8,8),Je(16347926,{emissive:15357964,emissiveIntensity:.35}));d.scale.set(1.4,.8,.6),d.position.set(.18,.88,.05);let p=d.clone();p.position.set(-.08,.96,-.06);let f=new w(new q(1.16,.07,.58),Je(1976635));f.position.y=1.18,e.add(l,h,u,d,p,f)}return e}function Gn(s,e=1,t=1){let i=document.createElement("canvas");i.width=256,i.height=256,s(i.getContext("2d"),256);let n=new Nn(i);return n.wrapS=n.wrapT=un,n.repeat.set(e,t),n.colorSpace=xt,n}var Fe=(s,e={})=>new Bt({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function pd(s){let e=new Le;e.position.set(1.2,0,-11);let t=(l=.72,h=.68,u=5387035)=>{let d=new Le,p=Fe(u,{roughness:.85}),f=new w(new q(l,h,.1),p),g=new w(new q(l-.14,h-.14,.12),Fe(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),m=new w(new q(l-.1,.05,.13),p),x=new w(new q(.05,h-.1,.13),p);return d.add(f,g,m,x),d},i=(l=16498468,h=16096779)=>{let u=new Le,d=new w(new Me(.06,.11,.06,6),Fe(3359061,{metalness:.6}));d.position.y=.11;let p=new w(new Me(.08,.07,.16,6),Fe(l,{emissive:h,emissiveIntensity:1.5,roughness:.2}));return u.add(d,p),u},n=new Le;{let l=Fe(15786436,{roughness:.9,side:Hi}),h=Fe(14205851,{roughness:.9}),u=Fe(8146219,{roughness:.85}),d=new w(new q(3.2,.14,3.2),Fe(9263922,{roughness:.88}));d.position.y=.07,d.receiveShadow=!0;let p=new qi;p.moveTo(-1.25,0),p.lineTo(1.25,0),p.lineTo(0,1.85),p.closePath();let f=new fn(p,{depth:2.5,bevelEnabled:!1});f.translate(0,.12,-1.25);let g=new w(f,l);g.castShadow=!0,g.receiveShadow=!0;let m=new w(new Me(.045,.045,2.85,8),u);m.rotation.x=Math.PI/2,m.position.set(0,1.98,0);let x=new w(new Me(.04,.05,1.95,8),u);x.position.set(0,1.04,1.32);let v=new w(new ht(.55,1.28,3),Fe(1976635,{roughness:.95}));v.scale.set(.95,1,.15),v.position.set(0,.76,1.24);let y=new w(new Me(.11,.13,1.15,8),h);y.position.set(-.46,.7,1.28),y.rotation.z=-.35;let E=y.clone();E.position.x=.46,E.rotation.z=.35;let M=i(6220500,1357990);M.position.set(0,1.7,1.38);let _=new w(new q(.46,.38,.46),u);_.position.set(1.38,.31,.55),_.castShadow=!0,n.add(d,g,m,x,v,y,E,M,_)}let r=new Le;{let l=Fe(15918799,{roughness:.9}),h=Fe(5401919,{roughness:.85,side:Hi}),u=Fe(14337699,{roughness:.9}),d=Fe(7029286,{roughness:.85}),p=new w(new q(3.2,.14,3.4),Fe(9263922,{roughness:.85}));p.position.set(0,.07,.16),p.receiveShadow=!0,p.castShadow=!0;let f=new qi;f.moveTo(-1.38,0),f.lineTo(1.38,0),f.lineTo(1.18,.82),f.lineTo(0,2.02),f.lineTo(-1.18,.82),f.closePath();let g=new fn(f,{depth:2.35,bevelEnabled:!1});g.translate(0,.14,-1.35);let m=new w(g,l);m.castShadow=!0,m.receiveShadow=!0;let x=new w(new q(1.75,.06,3.25),h);x.position.set(-.72,1.6,.12),x.rotation.z=.78,x.castShadow=!0;let v=new w(new q(1.75,.06,3.25),h);v.position.set(.72,1.6,.12),v.rotation.z=-.78,v.castShadow=!0;let y=new w(new Me(.045,.045,3.35,8),d);y.rotation.x=Math.PI/2,y.position.set(0,2.22,.12);let E=new w(new Me(.04,.045,2.15,8),d);E.position.set(0,1.16,1.68);let M=new w(new q(.76,1.25,.08),Fe(1976635,{roughness:.95}));M.position.set(0,.78,1);let _=new w(new Me(.11,.13,1.25,8),u);_.position.set(-.46,.78,1.05),_.rotation.z=-.18;let b=_.clone();b.position.x=.46,b.rotation.z=.18;let I=i();I.position.set(0,1.93,1.56),r.add(p,m,x,v,y,E,M,_,b,I),[-1.12,1.12].forEach(L=>{let U=new w(new Me(.035,.04,1.15,8),d);U.position.set(L,.66,1.62),U.castShadow=!0,r.add(U)})}let a=new Le;{let l=Gn((D,X)=>{D.fillStyle="#b68456",D.fillRect(0,0,X,X);for(let le=0;le<8;le++)D.fillStyle=le%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",D.fillRect(0,le*32,X,29),D.fillStyle="#6b4226",D.fillRect(0,le*32+29,X,3)}),h=Gn((D,X)=>{D.fillStyle="#6d3a24",D.fillRect(0,0,X,X);for(let le=0;le<10;le++)D.fillStyle="#432214",D.fillRect(0,le*25.6+22,X,3)}),u=Fe(16777215,{map:l,roughness:.84}),d=Fe(5123865,{roughness:.86}),p=Fe(16777215,{map:h,roughness:.82}),f=Fe(7898779,{roughness:.9,flatShading:!0}),g=new w(new q(3.4,.24,3.4),f);g.position.set(0,.12,0),g.receiveShadow=!0,g.castShadow=!0;let m=new w(new q(2.9,1.65,2.8),u);m.position.set(0,1.06,0),m.castShadow=!0,m.receiveShadow=!0,a.add(g,m),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([D,X])=>{let le=new w(new q(.18,1.7,.18),d);le.position.set(D,1.06,X),le.castShadow=!0,a.add(le)});let x=new w(new q(3.08,.12,.14),d);x.position.set(0,1.88,1.4);let v=new w(new q(2.05,.16,3.3),p);v.position.set(-.85,2.34,0),v.rotation.z=.56,v.castShadow=!0;let y=new w(new q(2.05,.16,3.3),p);y.position.set(.85,2.34,0),y.rotation.z=-.56,y.castShadow=!0;let E=new qi;E.moveTo(-1.45,0),E.lineTo(1.45,0),E.lineTo(0,.96),E.closePath();let M=new fn(E,{depth:2.78,bevelEnabled:!1});M.translate(0,1.88,-1.39);let _=new w(M,Fe(14202249,{roughness:.85})),b=new w(new q(.58,2.75,.58),f);b.position.set(1.22,1.61,-.55),b.castShadow=!0;let I=new w(new q(.7,.14,.7),f);I.position.set(1.22,3.01,-.55);let L=new w(new q(.78,1.24,.12),d);L.position.set(-.45,.86,1.42);let U=new w(new q(1.1,.14,.5),d);U.position.set(-.45,.14,1.65);let W=t(.76,.68,5387035);W.position.set(.65,1.11,1.41);let S=t(.84,.72,5387035);S.rotation.y=Math.PI/2,S.position.set(-1.46,1.11,0);let H=i();H.position.set(-.98,1.31,1.48),a.add(x,v,y,_,b,I,L,U,W,S,H)}let o=new Le;{let l=Fe(6583435,{roughness:.9,flatShading:!0}),h=Fe(9741240,{roughness:.85}),u=Fe(15195336,{roughness:.88}),d=Fe(4138516,{roughness:.86}),p=Fe(3359061,{roughness:.75}),f=new w(new q(4,.3,4),l);f.position.set(0,.15,0),f.receiveShadow=!0,f.castShadow=!0;let g=new w(new q(1.4,.14,.55),h);g.position.set(0,.08,2.2);let m=new w(new q(3.5,1.45,3.2),l);m.position.set(0,1.02,-.1),m.castShadow=!0,m.receiveShadow=!0;let x=new w(new q(3.4,.85,3.1),u);x.position.set(0,2.16,-.1),x.castShadow=!0,o.add(f,g,m,x),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([le,Z])=>{let G=new w(new q(.22,2.35,.22),d);G.position.set(le,1.46,Z),G.castShadow=!0,o.add(G)});let v=new w(new q(3.62,.14,3.32),d);v.position.set(0,1.76,-.1);let y=new qi;y.moveTo(-1.82,0),y.lineTo(1.82,0),y.lineTo(0,1.35),y.closePath();let E=new fn(y,{depth:3.14,bevelEnabled:!1});E.translate(0,2.58,-1.67);let M=new w(E,u),_=new w(new q(2.55,.18,3.65),p);_.position.set(-1.05,3.2,-.1),_.rotation.z=.65,_.castShadow=!0;let b=new w(new q(2.55,.18,3.65),p);b.position.set(1.05,3.2,-.1),b.rotation.z=-.65,b.castShadow=!0;let I=new w(new q(.76,2.4,.76),l);I.position.set(1.52,1.34,-.65),I.castShadow=!0;let L=new w(new q(.58,1.85,.58),l);L.position.set(1.52,3.14,-.65),L.castShadow=!0;let U=new w(new q(.74,.14,.74),h);U.position.set(1.52,4.09,-.65);let W=new w(new q(.92,1.36,.14),d);W.position.set(0,.99,1.51);let S=new w(new q(1.45,.12,.65),p);S.position.set(0,1.8,1.76),S.rotation.x=.22;let H=t(.68,.74,4138516);H.position.set(-1.05,1.09,1.52);let D=t(.68,.74,4138516);D.position.set(1.05,1.09,1.52);let X=t(.64,.64,4138516);X.position.set(0,2.19,1.46),o.add(v,M,_,b,I,L,U,W,S,H,D,X),[-.78,.78].forEach(le=>{let Z=i(16707722,16096779);Z.position.set(le,1.39,1.62);let G=new w(new Me(.18,.14,.26,8),h);G.position.set(le*1.15,.44,1.75);let O=new w(new Mt(.24,0),Fe(1483594));O.position.set(le*1.15,.66,1.75),o.add(Z,G,O)})}let c={1:n,2:r,3:a,4:o};return Object.values(c).forEach(l=>{l.visible=!1,l.traverse(h=>{h.isMesh&&s(h,"tent")}),e.add(l)}),n.visible=!0,{group:e,levels:c}}var kn=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],ur=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function fd({scene:s,camera:e,controls:t,canvas:i,store:n,onOpenChest:r,onExit:a}){let o={woodFloor:Gn((ee,he)=>{ee.fillStyle="#b78352",ee.fillRect(0,0,he,he);for(let ae=0;ae<he;ae+=32)ee.fillStyle=ae/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",ee.fillRect(0,ae,he,30),ee.fillStyle="rgba(65,34,12,0.35)",ee.fillRect(0,ae+30,he,2),ee.fillRect(ae*7%180+36,ae,2,30)},3,3),stoneFloor:Gn((ee,he)=>{ee.fillStyle="#64748b",ee.fillRect(0,0,he,he);for(let ae=0;ae<he;ae+=64)for(let T=0;T<he;T+=64)ee.fillStyle=(T+ae)/64%2===0?"#7c8ea3":"#6c7e93",ee.fillRect(T+2,ae+2,60,60)},3,3),wallWood:Gn((ee,he)=>{ee.fillStyle="#d9b991",ee.fillRect(0,0,he,he);for(let ae=0;ae<he;ae+=32)ee.fillStyle=ae/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",ee.fillRect(ae,0,30,he),ee.fillStyle="rgba(92,55,25,0.22)",ee.fillRect(ae+30,0,2,he)},3,1.5),wallCanvas:Gn((ee,he)=>{ee.fillStyle="#efe2cc",ee.fillRect(0,0,he,he),ee.strokeStyle="rgba(140,105,65,0.12)";for(let ae=0;ae<he;ae+=16)ee.beginPath(),ee.moveTo(ae,0),ee.lineTo(ae,he),ee.stroke(),ee.beginPath(),ee.moveTo(0,ae),ee.lineTo(he,ae),ee.stroke()},3,2.5),rug:Gn((ee,he)=>{ee.fillStyle="#ea580c",ee.fillRect(0,0,he,he),ee.strokeStyle="#fde68a",ee.lineWidth=10,ee.strokeRect(18,18,he-36,he-36),ee.fillStyle="#fed7aa",ee.beginPath(),ee.moveTo(he/2,48),ee.lineTo(he-48,he/2),ee.lineTo(he/2,he-48),ee.lineTo(48,he/2),ee.closePath(),ee.fill()},1,1)},c=new Le;c.visible=!1,s.add(c);let l=Fe(6044193,{roughness:.9}),h=new w(new q(1,.4,1),l);h.position.y=-.2,h.receiveShadow=!0,c.add(h);let u=Fe(16777215,{map:o.woodFloor,roughness:.78}),d=new w(new q(1,.04,1),u);d.position.y=.02,d.receiveShadow=!0,c.add(d);let p=new hr(8,8,6220500,9741240);p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=!1,c.add(p);let f=Fe(16777215,{map:o.wallWood,roughness:.85}),g=new w(new q(1,1,.2),f);g.receiveShadow=!0,g.castShadow=!0;let m=new w(new q(.2,1,1),f);m.receiveShadow=!0,m.castShadow=!0,c.add(g,m);let x=Fe(7029286,{roughness:.85}),v=new w(new q(.26,1,.26),x),y=new w(new q(1,.16,.26),x),E=new w(new q(.26,.16,1),x),M=new w(new q(1,.36,.08),x),_=new w(new q(.08,.36,1),x);c.add(v,y,E,M,_);let b=()=>{let ee=new Le,he=new w(new q(1.8,1.55,.24),x),ae=new w(new q(1.48,1.26,.26),Fe(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),T=new w(new q(1.52,.07,.28),x),$=new w(new q(.07,1.28,.28),x);return ee.add(he,ae,T,$),ee},I=b(),L=b();L.rotation.y=Math.PI/2,c.add(I,L);let U=new Le,W=new Nt({color:16498468,side:Hi}),S=new w(new Qt(1,.08),W);S.rotation.x=-Math.PI/2;let H=new w(new Qt(1,.08),W);H.rotation.x=-Math.PI/2;let D=new w(new Qt(.08,1),W);D.rotation.x=-Math.PI/2;let X=new w(new Qt(.08,1),W);X.rotation.x=-Math.PI/2,U.add(S,H,D,X),U.position.y=.065,U.visible=!1,c.add(U);let le=[];function Z(ee){let he=new Le,ae=Fe(9263922,{roughness:.85}),T=Fe(5387035,{roughness:.88}),$=Fe(4674921,{roughness:.35,metalness:.8});if(ee==="bed"){let Y=new w(new q(1.5,.26,2.1),T);Y.position.y=.2,Y.castShadow=!0;let ce=new w(new q(1.5,.72,.14),T);ce.position.set(0,.52,-.98),ce.castShadow=!0;let de=new w(new q(1.36,.2,1.92),Fe(16317180));de.position.y=.4;let Ee=new w(new q(1.4,.22,1.3),Fe(165063,{roughness:.85}));Ee.position.set(0,.42,.32),Ee.castShadow=!0;let Ue=new w(new q(.86,.14,.42),Fe(16708551));Ue.position.set(0,.54,-.68),he.add(Y,ce,de,Ee,Ue)}else if(ee==="rug"){let Y=new w(new q(2.6,.03,2),Fe(16777215,{map:o.rug,roughness:.95}));Y.position.y=.045,Y.receiveShadow=!0,he.add(Y)}else if(ee==="lantern"){let Y=new w(new Me(.24,.3,.14,8),T);Y.position.y=.1;let ce=new w(new Me(.05,.06,1.7,8),T);ce.position.y=.95,ce.castShadow=!0;let de=new w(new q(.45,.06,.06),T);de.position.set(.18,1.75,0);let Ee=new w(new Lt(.18,0),Fe(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.2}));Ee.position.set(.36,1.52,0),he.add(Y,ce,de,Ee),le.push({type:"spin",mesh:Ee})}else if(ee==="table"){let Y=new w(new Me(.68,.68,.08,16),ae);Y.position.y=.62,Y.castShadow=!0;let ce=new w(new Me(.08,.14,.58,8),T);ce.position.y=.31,ce.castShadow=!0;let de=new w(new Me(.09,.08,.16,10),Fe(3718648));de.position.set(.18,.74,.12);let Ee=new w(new q(.34,.06,.24),Fe(11817737));Ee.position.set(-.18,.69,-.08),Ee.rotation.y=.35,he.add(Y,ce,de,Ee)}else if(ee==="plant"){let Y=new w(new Me(.28,.2,.36,12),Fe(11817737));Y.position.y=.21,Y.castShadow=!0,he.add(Y);for(let ce=0;ce<6;ce++){let de=ce/6*Math.PI*2,Ee=new w(new ht(.16,.56,5),Fe(ce%2===0?2278750:1483594));Ee.position.set(Math.cos(de)*.12,.54,Math.sin(de)*.12),Ee.rotation.z=-Math.cos(de)*.45,Ee.rotation.x=Math.sin(de)*.45,Ee.castShadow=!0,he.add(Ee)}}else if(ee==="trophy"){let Y=new w(new Me(.28,.34,.62,8),Fe(4674921));Y.position.y=.33,Y.castShadow=!0;let ce=new w(new Lt(.24,0),Fe(16436245,{emissive:16096779,emissiveIntensity:1.2,metalness:.4,roughness:.18}));ce.position.y=.94,he.add(Y,ce),le.push({type:"spin",mesh:ce})}else if(ee==="hearth"){let Y=Fe(6583435,{roughness:.92,flatShading:!0}),ce=new w(new q(1.5,1.35,.72),Y);ce.position.y=.7,ce.castShadow=!0;let de=new w(new q(.75,2.1,.55),Y);de.position.y=2.3,de.castShadow=!0;let Ee=new w(new q(.85,.65,.25),Fe(988970));Ee.position.set(0,.42,.28);let Ue=new w(new ht(.24,.46,7),new Nt({color:16747039}));Ue.position.set(0,.36,.32),he.add(ce,de,Ee,Ue),le.push({type:"flame",mesh:Ue})}else if(ee==="chest"){let Y=new w(new q(.95,.56,.62),T);Y.position.y=.31,Y.castShadow=!0;let ce=new w(new q(.97,.1,.64),$);ce.position.y=.44;let de=new w(new q(.14,.18,.06),Fe(16436245,{metalness:.7,roughness:.3}));de.position.set(0,.42,.32),he.add(Y,ce,de)}return he}let G=0,O=kn[0].size,k=kn[0].wallH,j=O/2,pe=!1,R=null,C=null,F=new Map;function re(ee){let he=F.get(ee);if(he&&he.customFurnId){let ae=Ki.find($=>$.id===he.customFurnId),T=Rs[he.customFurnId]||{halfW:.6,halfD:.6};return ae?{id:ae.id,name:ae.name,icon:ae.icon,halfW:T.halfW,halfD:T.halfD}:null}return ur.find(ae=>ae.id===ee)||null}function N(ee,he=0){let ae=re(ee);if(!ae)return{hw:.6,hd:.6};let T=Math.abs(Math.cos(he)),$=Math.abs(Math.sin(he));return{hw:ae.halfW*T+ae.halfD*$,hd:ae.halfW*$+ae.halfD*T}}function se(ee,he,ae,T,$=!1){let{hw:Y,hd:ce}=N(ee,he),Ee=kn[G].showBaseboard?.08:.04,Ue=-j+Ee+Y,ze=j-.04-Y,Ve=-j+Ee+ce,Xe=j-.04-ce,$e=$?Math.round(ae*2)/2:ae,Ye=$?Math.round(T*2)/2:T;return{x:Et.clamp($e,Ue,ze),z:Et.clamp(Ye,Ve,Xe)}}let z="";function V(){let ee={},he=[];F.forEach((T,$)=>{let Y={x:Math.round(T.group.position.x*1e3)/1e3,z:Math.round(T.group.position.z*1e3)/1e3,rotRad:Math.round((Number(T.rotRad)||0)*1e4)/1e4};T.customFurnId?he.push({uid:$,furnId:T.customFurnId,...Y}):ee[$]=Y});let ae={placed:ee,customPlaced:he,themeIdx:C};z=JSON.stringify(ae),n.saveTentLayout(ae)}function ie(){if(!R||!F.has(R)){U.visible=!1;return}let ee=F.get(R),{hw:he,hd:ae}=N(R,ee.rotRad),T=he*2,$=ae*2;S.scale.set(T+.08,1,1),S.position.set(0,0,-ae),H.scale.set(T+.08,1,1),H.position.set(0,0,ae),D.scale.set(1,$+.08,1),D.position.set(-he,0,0),X.scale.set(1,$+.08,1),X.position.set(he,0,0),U.position.set(ee.group.position.x,.065,ee.group.position.z),U.visible=!0}let fe=document.getElementById("tentFurnCatalog"),te=document.getElementById("tentSelBar"),A=document.getElementById("tentSelTitle"),ue=document.getElementById("tentLevelBadge"),K=document.getElementById("btnRotateFloat"),Q=document.getElementById("tentRotSlider"),ge=document.getElementById("tentRotDeg");function Se(){if(!R||!F.has(R))return;let ee=F.get(R),he=(Math.round((Number(ee.rotRad)||0)*180/Math.PI)%360+360)%360;Q&&document.activeElement!==Q&&(Q.value=String(he)),ge&&(ge.textContent=`${he}\xB0`)}function Te(){if(!fe)return;let ee=ur.map(T=>{let $=F.has(T.id),Y=R===T.id;return`<button type="button" class="tent-furn-chip ${$?"placed":""} ${Y?"selected":""}" data-fid="${T.id}"><span>${T.icon}</span><small>${T.name}</small></button>`}).join(""),he=n.camp?.bag||{},ae=Ki.filter(T=>(he[T.id]||0)>0).map(T=>`<button type="button" class="tent-furn-chip" data-cfurn="${T.id}"><span>${T.icon}</span><small>${T.name} \xD7${he[T.id]}</small></button>`).join("");if(fe.innerHTML=ee+ae,fe.querySelectorAll("[data-fid]").forEach(T=>{T.onclick=()=>He(T.dataset.fid)}),fe.querySelectorAll("[data-cfurn]").forEach(T=>{T.onclick=()=>ke(T.dataset.cfurn)}),R&&F.has(R)){let T=re(R);te.classList.add("show"),A.textContent=T?`${T.icon} ${T.name}`:"\u5BB6\u5177",Se()}else te.classList.remove("show")}function Ce(ee){R=ee,p.visible=!!ee,ie(),Te()}function ke(ee){let he=Ki.find(Y=>Y.id===ee);if(!he)return;if(n.getTotalItemCount(ee)<=0){n.toast(`\u80CC\u5305\u6C92\u6709\u300C${he.name}\u300D`);return}n.consumeItem(ee,1);let ae=`cfurn_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,T=dr(ee);T.traverse(Y=>{Y.isMesh&&(Y.userData.furnId=ae)}),c.add(T),F.set(ae,{group:T,rotRad:0,customFurnId:ee});let $=se(ae,0,0,0,!1);T.position.set($.x,0,$.z),Ce(ae),V(),n.toast(`\u5DF2\u64FA\u653E\u300C${he.name}\u300D`)}function He(ee){let he=ur.find(ae=>ae.id===ee);if(he)if(F.has(ee))Ce(ee),n.toast(`\u5DF2\u9078\u53D6\u300C${he.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let ae=Z(ee),T=se(ee,0,he.defaultX,he.defaultZ,!1);ae.position.set(T.x,0,T.z),ae.traverse($=>{$.isMesh&&($.userData.furnId=ee)}),c.add(ae),F.set(ee,{group:ae,rotRad:0}),Ce(ee),V(),n.toast(`\u5DF2\u64FA\u653E\u300C${he.name}\u300D`)}}function J(){F.forEach(he=>c.remove(he.group)),F.clear();let ee=n.camp.tentLayout||null;z=JSON.stringify(ee),ee&&ee.placed&&typeof ee.placed=="object"?(C=typeof ee.themeIdx=="number"?ee.themeIdx:null,Object.entries(ee.placed).forEach(([he,ae])=>{if(!ur.some(ce=>ce.id===he))return;let T=Z(he),$=Number.isFinite(Number(ae.rotRad))?Number(ae.rotRad):(Number(ae.rotIdx)||0)*(Math.PI/2),Y=se(he,$,Number(ae.x)||0,Number(ae.z)||0,!1);T.position.set(Y.x,0,Y.z),T.rotation.y=$,T.traverse(ce=>{ce.isMesh&&(ce.userData.furnId=he)}),c.add(T),F.set(he,{group:T,rotRad:$})}),Array.isArray(ee.customPlaced)&&ee.customPlaced.forEach(he=>{if(!he||!he.uid||!CRAFT_FURNITURE.some(Y=>Y.id===he.furnId))return;let ae=dr(he.furnId),T=Number(he.rotRad)||0;ae.traverse(Y=>{Y.isMesh&&(Y.userData.furnId=he.uid)}),c.add(ae),F.set(he.uid,{group:ae,rotRad:T,customFurnId:he.furnId});let $=se(he.uid,T,Number(he.x)||0,Number(he.z)||0,!1);ae.position.set($.x,0,$.z),ae.rotation.y=T})):(C=null,["rug","bed","table","lantern","plant","chest"].forEach(he=>{let ae=ur.find(Y=>Y.id===he),T=Z(he),$=se(he,0,ae.defaultX,ae.defaultZ,!1);T.position.set($.x,0,$.z),T.traverse(Y=>{Y.isMesh&&(Y.userData.furnId=he)}),c.add(T),F.set(he,{group:T,rotRad:0})})),Te()}function _e(){let ee=kn[G],ae=window.innerWidth/Math.max(1,window.innerHeight)<1?ee.camD:ee.camD*.76;t.target.set(0,ee.targetY,0),e.position.set(ae*.58,ee.targetY+ae*.58,ae*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function Pe(ee){ee===0?(u.map=o.woodFloor,f.map=o.wallWood):ee===1?(u.map=o.woodFloor,f.map=o.wallCanvas):(u.map=o.stoneFloor,f.map=o.wallWood),u.map.repeat.set(O/2.6,O/2.6),f.map.repeat.set(O/2.6,k/3),u.needsUpdate=!0,f.needsUpdate=!0}let ye=-1;function xe(ee){let he=Math.max(0,Math.min(kn.length-1,(ee||1)-1));if(he===ye)return;ye=he,G=he;let ae=kn[he];O=ae.size,k=ae.wallH,j=O/2,h.scale.set(O+.4,1,O+.4),l.color.setHex(ae.floorBaseColor),d.scale.set(O,1,O),u.map=o[ae.floorTex],u.map.repeat.set(O/2.6,O/2.6),u.needsUpdate=!0,g.scale.set(O+.2,k,1),g.position.set(0,k/2,-j-.1),m.scale.set(1,k,O+.2),m.position.set(-j-.1,k/2,0),f.map=o[ae.wallTex],f.map.repeat.set(O/2.6,k/3),f.needsUpdate=!0,C!==null&&Pe(C),x.color.setHex(ae.trimColor),v.scale.set(1,k+.12,1),v.position.set(-j-.09,k/2+.04,-j-.09),y.scale.set(O+.28,1,1),y.position.set(0,k+.04,-j-.1),E.scale.set(1,1,O+.28),E.position.set(-j-.1,k+.04,0),M.visible=ae.showBaseboard,_.visible=ae.showBaseboard,M.scale.set(O,1,1),M.position.set(0,.2,-j+.02),_.scale.set(1,1,O),_.position.set(-j+.02,.2,0),I.visible=ae.showBackWin,ae.showBackWin&&I.position.set(-1,2.6,-j-.09),L.visible=ae.showSideWin,ae.showSideWin&&L.position.set(-j-.09,2.6,.8);let T=p.visible;c.remove(p),p=new hr(O,Math.round(O),6220500,9741240),p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=T,c.add(p),F.forEach(($,Y)=>{let ce=se(Y,$.rotRad,$.group.position.x,$.group.position.z,!1);$.group.position.set(ce.x,0,ce.z)}),ie(),ue&&(ue.textContent=`\u26FA Lv.${ae.lv} ${ae.name} (${ae.size}\xD7${ae.size})`)}let we=new bs,ut=new ve,nt=new qt(new P(0,1,0),-.04),B=new P,Re=new P,De=null,Be=null,ne=!1,Qe=ee=>{ut.x=ee.clientX/window.innerWidth*2-1,ut.y=-(ee.clientY/window.innerHeight)*2+1,we.setFromCamera(ut,e)},tt=()=>{let ee=[];return F.forEach(he=>he.group.traverse(ae=>{ae.isMesh&&ee.push(ae)})),ee};i.addEventListener("pointerdown",ee=>{if(pe&&(De={x:ee.clientX,y:ee.clientY},ne=!1,R&&F.has(R))){Qe(ee);let he=we.intersectObjects(tt(),!1);if(he.length>0&&he[0].object.userData.furnId===R){Be=R,t.enabled=!1;let ae=F.get(Be);we.ray.intersectPlane(nt,B)?Re.set(ae.group.position.x-B.x,0,ae.group.position.z-B.z):Re.set(0,0,0);try{i.setPointerCapture(ee.pointerId)}catch{}ee.stopPropagation()}}},{capture:!0}),i.addEventListener("pointermove",ee=>{if(!(!pe||!Be||!F.has(Be))&&(Qe(ee),we.ray.intersectPlane(nt,B))){let he=F.get(Be),ae=se(Be,he.rotRad,B.x+Re.x,B.z+Re.z,!0);(he.group.position.x!==ae.x||he.group.position.z!==ae.z)&&(he.group.position.set(ae.x,0,ae.z),U.position.set(ae.x,.065,ae.z),ne=!0)}});let lt=ee=>{if(!pe)return;if(Be){Be=null,t.enabled=!0;try{i.releasePointerCapture(ee.pointerId)}catch{}ne&&(V(),n.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),De=null;return}if(!De||Math.hypot(ee.clientX-De.x,ee.clientY-De.y)>8){De=null;return}De=null,Qe(ee);let he=we.intersectObjects(tt(),!1);if(he.length>0&&he[0].object.userData.furnId){let ae=he[0].object.userData.furnId;if(ae!==R){let T=re(ae);Ce(ae),T&&n.toast(`\u5DF2\u9078\u53D6\u300C${T.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else R&&Ce(null)};i.addEventListener("pointerup",lt),i.addEventListener("pointercancel",()=>{Be&&(Be=null,t.enabled=!0),De=null});let ti=(ee,he=!0)=>{if(!R||!F.has(R))return;let ae=F.get(R),T=(Math.round(Number(ee)||0)%360+360)%360;ae.rotRad=T*(Math.PI/180),ae.group.rotation.y=ae.rotRad;let $=se(R,ae.rotRad,ae.group.position.x,ae.group.position.z,!1);ae.group.position.set($.x,0,$.z),ie(),Q&&document.activeElement!==Q&&(Q.value=String(T)),ge&&(ge.textContent=`${T}\xB0`),he&&V()},Zt=0,Tt=ee=>{ee&&(ee.stopPropagation(),ee.preventDefault());let he=Date.now();if(he-Zt<140||(Zt=he,!R||!F.has(R)))return;let ae=F.get(R),T=Math.round((Number(ae.rotRad)||0)*180/Math.PI);ti(T+15,!0)};Q&&(Q.addEventListener("pointerdown",ee=>ee.stopPropagation()),Q.addEventListener("input",()=>ti(Q.value,!1)),Q.addEventListener("change",()=>ti(Q.value,!0))),K&&(K.addEventListener("pointerdown",ee=>ee.stopPropagation()),K.addEventListener("pointerup",Tt),K.onclick=Tt);let Rt=document.getElementById("btnTentStore");Rt&&(Rt.onclick=()=>{if(!R||!F.has(R))return;let ee=F.get(R);c.remove(ee.group),F.delete(R),ee.customFurnId?(n.addItem("bag",ee.customFurnId,1),n.toast("\u{1F4E6} \u5DF2\u5C07\u81EA\u88FD\u5BB6\u5177\u6536\u56DE\u80CC\u5305")):n.toast("\u5DF2\u6536\u8D77\u50A2\u4FF1"),Ce(null),V()});let Ui=document.getElementById("btnTentDone");Ui&&(Ui.onclick=()=>Ce(null));let oi=document.getElementById("btnTentResetCam");oi&&(oi.onclick=()=>_e());let ui=document.getElementById("btnTentTheme");ui&&(ui.onclick=()=>{C=((C??0)+1)%3,Pe(C),V(),n.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][C])});let Mi=document.getElementById("btnExitTent");Mi&&(Mi.onclick=()=>{Ce(null),a&&a()});let bi=document.getElementById("btnTentChest");bi&&(bi.onclick=()=>r&&r()),xe(n.getTentLevel()),J();let Vn=new P,Ps=-9999,_n=-9999;function Ls(){if(Be)return;xe(n.getTentLevel()),JSON.stringify(n.camp.tentLayout||null)!==z&&(J(),Pe(C!==null?C:kn[G].theme))}return{tentGroup:c,applyLevel:xe,resetCamera:_e,syncFromState:Ls,setActive(ee){pe=ee,c.visible=ee;let he=document.getElementById("tentDecorOverlay");he&&he.classList.toggle("show",ee);let ae=document.querySelector(".top-hud");ae&&(ae.style.display=ee?"none":"");let T=document.querySelector(".control-hint");T&&(T.style.display=ee?"none":""),ee?(xe(n.getTentLevel()),Ls(),_e()):(Ce(null),t.enablePan=!0,K&&K.classList.remove("show"))},update(ee,he){if(pe&&(le.forEach(ae=>{ae.type==="spin"&&(ae.mesh.rotation.y+=ee*1.4),ae.type==="flame"&&ae.mesh.scale.set(1,.85+Math.sin(he*10)*.2,1)}),K))if(R&&F.has(R)&&!Be){let ae=F.get(R);Vn.set(ae.group.position.x,.06,ae.group.position.z).project(e);let T=Math.round((Vn.x*.5+.5)*window.innerWidth),$=Math.round((-Vn.y*.5+.5)*window.innerHeight+42);(Math.abs(T-Ps)>=1||Math.abs($-_n)>=1)&&(Ps=T,_n=$,K.style.left=`${T}px`,K.style.top=`${$}px`),K.classList.add("show")}else K.classList.remove("show")}}}var gn=[{id:"tent",label:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",pos:new P(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new P(-2.4,0,-1.8),labelY:3.3},{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",pos:new P(6.6,0,5.2),labelY:2.8},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new P(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new P(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new P(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new P(7.5,.2,-1.6),labelY:2.9}];function Yp(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{i&&(e.isSprite&&i.map&&typeof i.map.dispose=="function"&&i.map.dispose(),typeof i.dispose=="function"&&i.dispose())})})}function Yi(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),Yp(e)}}function Ot(s,e,t=1,i=1){let n=document.createElement("canvas");n.width=s,n.height=s;let r=n.getContext("2d");e(r,s);let a=new Nn(n);return a.wrapS=un,a.wrapT=un,a.repeat.set(t,i),a.colorSpace=xt,a.needsUpdate=!0,a}var Ne=(()=>{let s=(E,M,_,b,I,L)=>{let U=E.createRadialGradient(M,_,0,M,_,b);U.addColorStop(0,I),U.addColorStop(1,L),E.fillStyle=U,E.beginPath(),E.arc(M,_,b,0,Math.PI*2),E.fill()},e=(E,M,_,b,I,L,U)=>{let W=[0],S=[0];_-I<0&&W.push(M),_+I>M&&W.push(-M),b-I<0&&S.push(M),b+I>M&&S.push(-M);for(let H of W)for(let D of S)s(E,_+H,b+D,I,L,U)},t=Ot(1024,(E,M)=>{E.fillStyle="#3f8258",E.fillRect(0,0,M,M);for(let _=0;_<140;_++){let b=(Math.sin(_*12.9898)*43758.5453%1+1)%1*M,I=(Math.sin(_*78.233)*19283.13%1+1)%1*M,L=48+_%64;e(E,M,b,I,L,_%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let _=0;_<520;_++){let b=(Math.sin(_*45.1)*9182.3%1+1)%1*M,I=(Math.sin(_*91.7)*3719.7%1+1)%1*M,L=6+_%10;e(E,M,b,I,L,_%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}E.lineCap="round";for(let _=0;_<900;_++){let b=(Math.sin(_*27.3+.7)*51823.7%1+1)%1*M,I=(Math.sin(_*63.9+1.9)*29173.3%1+1)%1*M,L=7+_%9,U=((Math.sin(_*11.1)+1)*.5-.5)*6,W=_%3===0?"rgba(134,239,172,0.22)":_%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",S=[0],H=[0];b-L<0&&S.push(M),b+L>M&&S.push(-M),I-L<0&&H.push(M),I+L>M&&H.push(-M),E.strokeStyle=W,E.lineWidth=1.6+_%2*.8;for(let D of S)for(let X of H)E.beginPath(),E.moveTo(b+D,I+X),E.lineTo(b+D+U,I+X-L),E.stroke()}},4,4);t.anisotropy=4;let i=Ot(256,(E,M)=>{E.fillStyle="#cfd8e3",E.fillRect(0,0,M,M);for(let _=0;_<80;_++){let b=(Math.sin(_*19.7)*24182.3%1+1)%1*M,I=(Math.sin(_*53.3)*17192.7%1+1)%1*M,L=16+_%28;s(E,b,I,L,_%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let _=0;_<140;_++){let b=(Math.sin(_*31.3)*11923.1%1+1)%1*M,I=(Math.sin(_*67.1)*28192.7%1+1)%1*M;s(E,b,I,4+_%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),n=Ot(256,(E,M)=>{E.fillStyle="#9b6d43",E.fillRect(0,0,M,M);let _=32;for(let b=0;b<M/_;b++){let I=b*_,L=E.createLinearGradient(0,I,0,I+_);L.addColorStop(0,"rgba(69,26,3,0.16)"),L.addColorStop(.15,b%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),L.addColorStop(.85,"rgba(0,0,0,0)"),L.addColorStop(1,"rgba(45,20,6,0.26)"),E.fillStyle=L,E.fillRect(0,I,M,_);for(let U=0;U<10;U++)s(E,(U*37+b*23)%M,I+8+U*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=Ot(256,(E,M)=>{let b=M/8;for(let I=0;I<8;I++){let L=E.createLinearGradient(I*b,0,(I+1)*b,0),U=I%2===0?"#dc2626":"#fef3c7",W=I%2===0?"#b91c1c":"#fde68a";L.addColorStop(0,W),L.addColorStop(.5,U),L.addColorStop(1,W),E.fillStyle=L,E.fillRect(I*b,0,b+1,M)}},1,1),a=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let _=0;_<M;_+=20){let b=E.createLinearGradient(0,_,0,_+20);b.addColorStop(0,"rgba(0,0,0,0.14)"),b.addColorStop(.5,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(0,0,0,0.14)"),E.fillStyle=b,E.fillRect(0,_,M,20)}for(let _=0;_<40;_++)s(E,_*37%M,_*53%M,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),o=Ot(256,(E,M)=>{let _=E.createLinearGradient(0,0,0,M);_.addColorStop(0,"#d6c5b8"),_.addColorStop(.6,"#c2ac9b"),_.addColorStop(1,"#a68e7c"),E.fillStyle=_,E.fillRect(0,0,M,M);for(let b=0;b<M;b+=64)E.fillStyle="rgba(80,60,45,0.12)",E.fillRect(b,0,2,M);for(let b=0;b<40;b++)s(E,b*41%M,b*67%M,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),c=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let _=0;_<55;_++){let b=(Math.sin(_*19.1)*19283.7%1+1)%1*M,I=(Math.sin(_*47.7)*43758.5%1+1)%1*M;s(E,b,I,14,_%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),l=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let _=0;_<65;_++){let b=(Math.sin(_*23.1)*19283.7%1+1)%1*M,I=(Math.sin(_*61.7)*43758.5%1+1)%1*M;s(E,b,I,12,_%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),h=Ot(128,(E,M)=>{E.fillStyle="#f8fafc",E.fillRect(0,0,M,M),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([b,I,L])=>{s(E,b,I,L,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),u=Ot(128,(E,M)=>{E.clearRect(0,0,M,M);let _=E.createRadialGradient(M*.5,M*.72,4,M*.5,M*.52,M*.48);_.addColorStop(0,"rgba(255,255,235,1)"),_.addColorStop(.32,"rgba(253,224,71,0.92)"),_.addColorStop(.62,"rgba(249,115,22,0.58)"),_.addColorStop(.88,"rgba(239,68,68,0.14)"),_.addColorStop(1,"rgba(239,68,68,0)"),E.fillStyle=_,E.fillRect(0,0,M,M)},1,1),d=Ot(128,(E,M)=>{E.fillStyle="#6d3b1a",E.fillRect(0,0,M,M);for(let _=0;_<M;_+=12){let b=E.createLinearGradient(_,0,_+12,0);b.addColorStop(0,"rgba(30,15,5,0.22)"),b.addColorStop(.5,"rgba(180,110,60,0.12)"),b.addColorStop(1,"rgba(30,15,5,0.22)"),E.fillStyle=b,E.fillRect(_,0,12,M)}},1,1),p=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let _=0;_<70;_++){let b=(Math.sin(_*15.7)*29182.3%1+1)%1*M,I=(Math.sin(_*49.3)*18293.7%1+1)%1*M;s(E,b,I,16,_%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),f=Ot(128,(E,M)=>{let _=E.createLinearGradient(0,0,M,M);_.addColorStop(0,"#d4dce6"),_.addColorStop(.5,"#eef2f6"),_.addColorStop(1,"#bfc9d6"),E.fillStyle=_,E.fillRect(0,0,M,M);for(let b=0;b<M;b+=2)E.fillStyle=b%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",E.fillRect(0,b,M,1)},1,1),g=Ot(128,(E,M)=>{let _=E.createLinearGradient(0,0,0,M);_.addColorStop(0,"#ffffff"),_.addColorStop(1,"#e2e8f0"),E.fillStyle=_,E.fillRect(0,0,M,M);for(let b=0;b<160;b++){let I=(Math.sin(b*31.7)*19283.7%1+1)%1*M,L=(Math.sin(b*73.1)*43758.5%1+1)%1*M;E.fillStyle=b%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",E.fillRect(I,L,2,2)}},1,1),m=Ot(256,(E,M)=>{E.fillStyle="#e3b57c",E.fillRect(0,0,M,M);let _=8,b=M/_;for(let I=0;I<_;I++){let L=I*b,U=E.createLinearGradient(0,L,0,L+b);U.addColorStop(0,"rgba(120,53,15,0.18)"),U.addColorStop(.14,I%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),U.addColorStop(.88,"rgba(0,0,0,0)"),U.addColorStop(1,"rgba(92,45,14,0.24)"),E.fillStyle=U,E.fillRect(0,L,M,b);for(let W=0;W<6;W++)E.fillStyle="rgba(120,53,15,0.12)",E.fillRect((W*43+I*29)%(M-18),L+b*.45,16,1.5)}},1,1),x=Ot(128,(E,M)=>{E.fillStyle="#262c36",E.fillRect(0,0,M,M);for(let _=0;_<220;_++){let b=(Math.sin(_*17.3)*29182.3%1+1)%1*M,I=(Math.sin(_*53.9)*18293.7%1+1)%1*M;E.fillStyle=_%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",E.fillRect(b,I,2,2)}},1,1),v=Ot(128,(E,M)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,M,M);for(let _=0;_<16;_++)E.fillStyle=_%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",E.fillRect(_*19%(M-8),_*23%M,5,24)},1,2),y=Ot(128,(E,M)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,M,M);for(let _=0;_<24;_++){let b=(Math.sin(_*17.1)*19283.7%1+1)%1*M,I=(Math.sin(_*43.3)*43758.5%1+1)%1*M;s(E,b,I,12+_%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:i,wood:n,awning:r,soil:a,tent:o,feather:c,fur:l,cowSpots:h,flame:u,bark:d,foliage:p,metalBrushed:f,enamelCoat:g,bambooTop:m,castIron:x,water:v,poolWater:y}})(),Zp=(()=>{let s=new Uint8Array([122,168,216,255]),e=new Ta(s,4,1,Xh);return e.minFilter=Kt,e.magFilter=Kt,e.needsUpdate=!0,e})();function me(s,e=.82,t=.06,i={}){if(t>=.38||i.transparent)return new Bt({color:s,roughness:e,metalness:t,flatShading:!1,...i});let n={...i};return delete n.roughness,delete n.metalness,new Na({color:s,gradientMap:Zp,...n})}function Jp(s,e=1.035,t=2498870){if(!s||!s.geometry)return s;let i=new w(s.geometry,new Nt({color:t,side:Vt}));return i.scale.setScalar(e),s.add(i),s}var Jl=new Map;function Kp(s){if(!Jl.has(s)){let i=document.createElement("canvas");i.width=128,i.height=128;let n=i.getContext("2d");n.fillStyle="rgba(15, 23, 42, 0.78)",n.beginPath(),n.arc(64,58,44,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.75)",n.lineWidth=4,n.stroke(),n.beginPath(),n.moveTo(52,98),n.lineTo(64,118),n.lineTo(76,98),n.closePath(),n.fill(),n.font="54px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,64,60);let r=new Nn(i);r.colorSpace=xt,Jl.set(s,r)}let e=new er({map:Jl.get(s),transparent:!0,depthTest:!1}),t=new Sa(e);return t.scale.set(.46,.46,1),t}function Qp(s,e){let t=vt[s]||vt.chicken,i=new Le,n=s==="chicken"||s==="duck",r=n?Ne.feather:s==="cow"?Ne.cowSpots:Ne.fur,a=me(s==="cow"?16777215:t.bodyColor,.74,.04,{map:r}),o=me(t.accentColor,.65,.05),c=me(1777192,.2),l=null,h=null;if(n){let u=new w(new Mt(.28,0),a);u.scale.set(.95,.88,1.2),u.position.y=.28,u.castShadow=!0,i.add(u);for(let g of[-1,1]){let m=new w(new q(.08,.18,.34),a);m.position.set(g*.24,.3,-.02),m.rotation.z=g*-.18,m.rotation.x=.12,m.castShadow=!0,i.add(m);let x=new w(new Me(.025,.025,.14,5),o);x.position.set(g*.09,.07,.02),i.add(x)}let d=new w(new ht(.11,.22,5),a);d.position.set(0,.37,-.3),d.rotation.x=-.65,i.add(d),h=d,l=new Le,l.position.set(0,.44,.14),i.add(l);let p=new w(new Mt(.18,0),a);if(p.position.set(0,.08,.03),p.castShadow=!0,l.add(p),s==="chicken"){let g=new w(new q(.05,.1,.14),me(14427686,.6));g.position.set(0,.24,.03),l.add(g)}let f=new w(s==="duck"?new q(.14,.05,.16):new ht(.05,.12,5),o);f.position.set(0,.06,.21),s==="chicken"&&(f.rotation.x=Math.PI/2),l.add(f);for(let g of[-1,1]){let m=new w(new q(.036,.036,.036),c);m.position.set(g*.1,.11,.16),l.add(m)}}else{let u=new w(new q(.48,.36,.68),a);if(u.position.y=.36,u.castShadow=!0,i.add(u),s==="sheep"){let g=me(16777215,.92,.02);[[0,.42,.05,.32],[-.18,.38,-.1,.24],[.18,.38,-.1,.24],[0,.4,-.24,.25],[0,.56,.35,.14]].forEach(([m,x,v,y])=>{let E=new w(new Mt(y,1),g);E.position.set(m,x,v),E.castShadow=!0,i.add(E)})}l=new Le,l.position.set(0,.46,.28),i.add(l);let d=new w(new q(.35,.32,.34),s==="sheep"?me(3359061,.8):a);d.position.set(0,.04,.14),d.castShadow=!0,l.add(d);let p=new w(new q(.22,.14,.11),o);p.position.set(0,-.02,.32),l.add(p);for(let g of[-1,1]){let m=new w(new q(.12,.08,.1),a);if(m.position.set(g*.21,.14,.1),m.rotation.z=g*-.35,l.add(m),s==="cow"){let v=new w(new ht(.04,.14,5),me(16708551,.5));v.position.set(g*.13,.25,.14),v.rotation.z=g*-.35,l.add(v)}let x=new w(new q(.04,.04,.04),c);x.position.set(g*.1,.08,.31),l.add(x);for(let v of[-.2,.2]){let y=new w(new Me(.052,.046,.22,6),a);y.position.set(g*.15,.11,v),i.add(y);let E=new w(new Me(.05,.052,.05,6),o);E.position.set(g*.15,.025,v),i.add(E)}}let f=new w(new Me(.025,.018,.22,5),o);f.position.set(0,.4,-.38),f.rotation.x=.55,i.add(f),h=f}return i.userData={animalId:s,headGroup:l,tail:h},i.scale.setScalar(t.scale*(e?.92:.56)),i}var qa=class{constructor(e,t,i,n={}){this.canvas=e,this.labelsContainer=t,this.store=i,this.callbacks=n,this.mode="island",this.clock=new Fa,this.elapsed=0,this.raycaster=new bs,this.pointer=new ve,this.plotMeshes=[],this.forestMeshes=[],this.placedDecorGroups=new Map,this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=ud(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new qt(new P(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new ba,this.scene.background=new Ie(727340),this.scene.fog=new Ma(13101307,36,98),this.camera=new zt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new Qs({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Fl,this.renderer.toneMapping=Vl,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new $a(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this.mode!=="tent"&&this.controls&&(this.controls.target.x=Et.clamp(this.controls.target.x,-14,14),this.controls.target.z=Et.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:Wt.ROTATE,MIDDLE:Wt.DOLLY,RIGHT:Wt.PAN},this.controls.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?Wt.ROTATE:Wt.PAN,MIDDLE:Wt.DOLLY,RIGHT:t?Wt.PAN:Wt.ROTATE},this.controls.touches={ONE:t?ei.ROTATE:ei.PAN,TWO:t?ei.DOLLY_PAN:ei.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Ba(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new Ga(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=21;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new ka(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let t=new it,i=[];for(let n=0;n<180;n++)i.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new Oe(i,3)),this.stars=new Un(t,new pn({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,i=e/t;if(this.camera.aspect=i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let n=0,r=0,a=-.5,o=i<1?46:34;this.camera.position.set(n+o*.56,r+o*.68,a+o*.56),this.controls?(this.controls.target.set(n,r,a),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(n,r,a),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new Le,this.scene.add(this.islandGroup);let e=J=>1+.11*Math.sin(J*2+.4)+.08*Math.cos(J*3-.9)+.05*Math.sin(J*5+1.2),t=16.5;this._islandScaleFn=e;let i=-2.1,n=t*e(i),r=Math.cos(i)*n,a=Math.sin(i)*n;this.airshipDockMeta={x:r,z:a,ang:i};let o=gn.find(J=>J.id==="airship");o&&(o.pos.set(r+Math.cos(i)*3.5,.2,a+Math.sin(i)*3.5),o.labelY=8.8);let c=r-Math.cos(i)*2.2+Math.sin(i)*3.1,l=a-Math.sin(i)*2.2-Math.cos(i)*3.1;this.merchantMeta={x:c,z:l};let h=gn.find(J=>J.id==="merchant");h&&h.pos.set(c,0,l);let u=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:6.6,z:5.2,rx:2.4,rz:2.4},{x:c,z:l,rx:2.2,rz:2},{x:r,z:a,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],d=(J,_e,Pe)=>{let ye=Pe>.86?Et.clamp((1-Pe)/.14,0,1):1;for(let xe of u){let we=Math.hypot((J-xe.x)/xe.rx,(_e-xe.z)/xe.rz);we<1.35&&(ye*=Et.clamp((we-.85)/.5,0,1))}return ye},p=48,f=14,g=4,m=[],x=[],v=[],y=[],E=new Ie(16777215),M=new Ie(16187368),_=new Ie(13823446),b=new Ie(7049054),I=new Ie(2972236),L=new Ie,U=(J,_e,Pe,ye)=>(m.push(J,_e,Pe),x.push(J/32+.5,Pe/32+.5),v.push(ye.r,ye.g,ye.b),m.length/3-1),W=(J,_e,Pe=Math.hypot(J,_e)/t)=>{let ye=d(J,_e,Pe);return(.24*Math.sin(J*.48+.5)*Math.cos(_e*.45-.3)+.14*Math.sin((J+_e)*.65)+.08*Math.cos((J-_e)*.9))*ye},S=U(0,0,0,E),H=[];for(let J=1;J<=f;J++){H.push(m.length/3);let _e=J/f;for(let Pe=0;Pe<p;Pe++){let ye=Pe/p*Math.PI*2,xe=t*_e*e(ye),we=Math.cos(ye)*xe,ut=Math.sin(ye)*xe,nt=W(we,ut,_e);L.copy(E),nt>.02?L.lerp(M,Math.min(1,nt*2.5)):nt<-.02&&L.lerp(_,Math.min(1,-nt*3)),U(we,nt,ut,L)}}for(let J=0;J<p;J++){let _e=(J+1)%p;y.push(S,H[0]+_e,H[0]+J)}for(let J=0;J<f-1;J++){let _e=H[J],Pe=H[J+1];for(let ye=0;ye<p;ye++){let xe=(ye+1)%p;y.push(_e+ye,_e+xe,Pe+xe),y.push(_e+ye,Pe+xe,Pe+ye)}}let D=[];for(let J=0;J<=g;J++){D.push(m.length/3);let _e=J/g,Pe=Et.lerp(1,.92,_e);for(let ye=0;ye<p;ye++){let xe=ye/p*Math.PI*2,we=t*e(xe)*Pe,ut=Math.cos(xe)*we,nt=Math.sin(xe)*we,B=.16*Math.sin(xe*5+.7)+.1*Math.cos(xe*9-.4)+.06*Math.sin(xe*13+1.1),Re=-.82*_e+B*_e;L.copy(E).lerp(b,_e),U(ut,Re,nt,L)}}for(let J=0;J<g;J++){let _e=D[J],Pe=D[J+1];for(let ye=0;ye<p;ye++){let xe=(ye+1)%p;y.push(_e+ye,Pe+xe,_e+xe),y.push(_e+ye,Pe+ye,Pe+xe)}}let X=new it;X.setAttribute("position",new Oe(m,3)),X.setAttribute("uv",new Oe(x,2)),X.setAttribute("color",new Oe(v,3)),X.setIndex(y),X.computeVertexNormals();let le=new w(X,me(16777215,.88,.04,{map:Ne.grass,vertexColors:!0}));le.receiveShadow=!0,this.islandGroup.add(le);let Z=[11187910,10135738,12635096],G=14,O=new ht(t+.1,G,48,12),k=O.attributes.position,j=new Float32Array(k.count*3),pe=new P,R=new Ie(6589538),C=new Ie(10137764),F=new Ie(12109524),re=new Ie(8294307),N=new Ie;for(let J=0;J<k.count;J++){pe.fromBufferAttribute(k,J);let _e=Math.hypot(pe.x,pe.z),Pe=1-Et.clamp((pe.y+G*.5)/G,0,1);if(_e>.15){let ye=Math.atan2(-pe.z,pe.x),xe=1+(e(ye)-1)*(.25+.75*Pe),we=Math.atan2(pe.z,pe.x),ut=1-Math.pow(Pe,3)*.72,nt=(Math.sin(we*4+pe.y*.45)*.58+Math.cos(we*7-pe.y*.6)*.28)*ut,B=Math.sin(pe.y*1.15+we*2)*.32*Math.sin(Pe*Math.PI),Re=Math.max(.42,xe*((_e+nt+B)/_e));pe.x*=Re,pe.z*=Re,k.setXYZ(J,pe.x,pe.y,pe.z)}Pe>.88?N.copy(C).lerp(R,(Pe-.88)/.12):Pe>.5?N.copy(F).lerp(C,(Pe-.5)/.38):N.copy(re).lerp(F,Pe/.5),j[J*3]=N.r,j[J*3+1]=N.g,j[J*3+2]=N.b}O.setAttribute("color",new St(j,3)),O.computeVertexNormals();let se=new w(O,me(16777215,.92,.04,{map:Ne.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));se.rotation.x=Math.PI,se.position.y=-7.18,se.castShadow=!0,se.receiveShadow=!1,this.islandGroup.add(se);for(let J=0;J<3;J++){let _e=J/3*Math.PI*2+.5,Pe=new ht(1.25,3.6,12,4),ye=new w(Pe,me(Z[(J+1)%3],.92,.04,{map:Ne.rock}));ye.rotation.x=Math.PI+(J%2===0?.08:-.08),ye.rotation.z=J%2===0?-.08:.08,ye.position.set(Math.cos(_e)*1.95,-12.6-J%2*.35,Math.sin(_e)*1.95),this.islandGroup.add(ye);let xe=new w(new mn(.46+J%2*.16,1),me(Z[J%3],.9,.04,{map:Ne.rock}));xe.scale.set(1.15,.85,1),xe.position.set(Math.cos(_e+.6)*(4.8+J%2*1.4),-12.8-J%3*.5,Math.sin(_e+.6)*(4.8+J%2*1.4)),this.islandGroup.add(xe)}let z=me(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let J=0;J<8;J++){let _e=J/8*Math.PI*2+.35,Pe=new w(new Lt(.9,0),z);Pe.scale.set(.62,1.7,.62);let ye=J%2===0?10.6:7.4,xe=J%2===0?-4.4:-7.6;Pe.position.set(Math.cos(_e)*ye,xe,Math.sin(_e)*ye),Pe.rotation.set(Math.sin(_e)*.45,_e,Math.cos(_e)*.45),this.islandGroup.add(Pe),this.crystals.push(Pe)}this.getGrassHeight=W,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let V=me(5021279,.86,.02),ie=me(6601332,.86,.02),fe=me(4164178,.9,.02),A=[16707722,16622767,16317180,14202110].map(J=>me(J,.68,.02)),ue=[],K=[],Q=(J,_e)=>{let Pe=Math.atan2(_e,J),ye=Math.hypot(J,_e);if(ye<.8||ye>15*e(Pe))return!1;for(let xe of u)if(Math.hypot((J-xe.x)/(xe.rx+.42),(_e-xe.z)/(xe.rz+.42))<1)return!1;for(let[xe,we]of K)if(Math.hypot(J-xe,_e-we)<.98)return!1;for(let[xe,we]of ue)if(Math.hypot(J-xe,_e-we)<.68)return!1;return!0},ge=new ht(.068,.34,4);ge.translate(0,.16,0);let Se=new Mt(.15,0),Te=new Mt(.062,0);for(let J=0;J<750&&ue.length<96;J++){let _e=Math.sin(J*12.9898+1.7)*43758.5453%1,Pe=Math.sin(J*78.233+3.1)*19283.13%1,ye=((_e+1)%1-.5)*32,xe=((Pe+1)%1-.5)*32;if(!Q(ye,xe))continue;ue.push([ye,xe]);let we=new Le,ut=W(ye,xe);we.position.set(ye,ut-.025,xe);let nt=.88+J%4*.16;we.scale.setScalar(nt);let B=new w(Se,fe);B.scale.set(1.45,.34,1.35),B.position.y=.02,we.add(B);let Re=10+J%4;for(let De=0;De<Re;De++){let Be=De/Re*Math.PI*2+J*.37+De%2*.2,ne=De%2===0,Qe=new w(ge,De%3===0?ie:V),tt=ne?.09:.035,lt=ne?.52+De%3*.08:.18+De%3*.06;Qe.position.set(Math.cos(Be)*tt,0,Math.sin(Be)*tt),Qe.rotation.order="YXZ",Qe.rotation.y=-Be,Qe.rotation.x=lt;let ti=ne?.68+De%3*.14:.92+De%3*.18;Qe.scale.set(1+De%2*.25,ti,.72),we.add(Qe)}if(J%3===0){let De=A[J%A.length],Be=A[(J+2)%A.length],ne=4+J%3;for(let Qe=0;Qe<ne;Qe++){let tt=Qe/ne*Math.PI*2+J*.7,lt=.06+Qe%2*.08,ti=.17+Qe%3*.065,Zt=new w(ge,V);Zt.scale.set(.42,ti/.32,.42),Zt.position.set(Math.cos(tt)*lt,0,Math.sin(tt)*lt),Zt.rotation.z=Math.cos(tt)*.12,Zt.rotation.x=Math.sin(tt)*.12;let Tt=new w(Te,Qe%3===0?Be:De),Rt=.75+Qe%3*.22;Tt.scale.set(Rt*1.15,Rt*.62,Rt*1.15),Tt.position.set(Math.cos(tt)*(lt+.015),ti,Math.sin(tt)*(lt+.015)),we.add(Zt,Tt)}}this.islandGroup.add(we),this.swayingFlora.push({group:we,phase:ye*.45+xe*.35+J*.2,amp:.075+J%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([J,_e,Pe],ye)=>{let xe=this._makePineTree();xe.position.set(J,0,_e),xe.scale.setScalar(Pe);let we=new w(new Me(1,1,2.8,8),new Nt({visible:!1}));we.position.y=1.4,xe.add(we),this.islandGroup.add(xe),this.pineTrees.push({id:`tree_${ye}`,label:`\u{1F332} \u677E\u6A39 #${ye+1}`,group:xe,hitMesh:we,defaultPos:{x:J,z:_e,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([J,_e,Pe,ye],xe)=>{let we=new w(new Lt(.52,0),z);we.scale.set(.62,1.7,.62),we.position.set(J,_e,Pe),we.rotation.set(.35,ye,(xe%2===0?1:-1)*.25),this.islandGroup.add(we),this.crystals.push(we)});let ke=me(16775920,.95),He=me(14675196,.95);for(let J=0;J<22;J++){let _e=new Le,Pe=4+J%2;for(let we=0;we<Pe;we++){let ut=new w(new Mt(1.35+we%3*.42,1),we===0?He:ke);ut.position.set((we-Pe*.5)*1.15,we%2*.32-(we===0?.35:0),(we*37%3-1)*.55),ut.scale.set(1.45,.62,1.15),_e.add(ut)}let ye=J/22*Math.PI*2,xe=15.2+J%4*5.2;_e.position.set(Math.cos(ye)*xe,-3.2-J%3*1.35,Math.sin(ye)*xe),_e.userData={angle:ye,dist:xe,speed:.015+J%3*.008},this.scene.add(_e),this.clouds.push(_e)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(J=>{this._registerHit(J.hitMesh,null,{buildId:J.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildForestZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(W,S,H,D=3.2,X=3.8,le=.5)=>{let Z=new Le,G=te=>1+.13*Math.sin(te*2+le)+.09*Math.cos(te*3-le*1.4)+.05*Math.sin(te*5+le*.7),O=new Me(D,D*1.05,.42,24,2),k=O.attributes.position,j=new P;for(let te=0;te<k.count;te++){if(j.fromBufferAttribute(k,te),Math.hypot(j.x,j.z)>.2){let A=G(Math.atan2(j.z,j.x));j.x*=A,j.z*=A}k.setXYZ(te,j.x,j.y,j.z)}O.computeVertexNormals();let pe=new w(O,me(W,.88,.04,{map:Ne.grass}));pe.position.y=-.2,Z.add(pe);let R=new ht(D*.98,X,24,6),C=R.attributes.position,F=new Float32Array(C.count*3),re=new P,N=new Ie(S).lerp(new Ie(11583183),.35),se=new Ie(S).lerp(new Ie(8096670),.35),z=new Ie;for(let te=0;te<C.count;te++){re.fromBufferAttribute(C,te);let A=Math.atan2(re.z,re.x),ue=Et.clamp((re.y+X*.5)/X,0,1),K=1+Math.sin(A*4+ue*3.5+le)*.09*(1-ue*.4),Q=G(A);re.x*=Q*K,re.z*=Q*K,C.setXYZ(te,re.x,re.y,re.z),z.copy(se).lerp(N,ue),F[te*3]=z.r,F[te*3+1]=z.g,F[te*3+2]=z.b}R.setAttribute("color",new St(F,3)),R.computeVertexNormals();let V=new w(R,me(16777215,.92,.04,{map:Ne.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));V.rotation.x=Math.PI,V.position.y=-.38-X*.5,Z.add(V);let ie=me(H,.22,.25,{emissive:H,emissiveIntensity:1.05});for(let te=0;te<3;te++){let A=te/3*Math.PI*2+le,ue=new w(new Lt(.32,0),ie);ue.scale.set(.58,1.55,.58),ue.rotation.z=te%2===0?.25:-.25,ue.position.set(Math.cos(A)*D*.65,-1.35-te%2*.35,Math.sin(A)*D*.65),Z.add(ue)}let fe=me(S,.92,.04,{map:Ne.rock});for(let te=0;te<3;te++){let A=te/3*Math.PI*2+le+.9,ue=new w(new Mt(.28+te%2*.12,0),fe);ue.scale.set(1.1,.75,.95),ue.position.set(Math.cos(A)*(D+.85),-.9-te*.45,Math.sin(A)*(D+.85)),Z.add(ue)}return Z},t=e(3436620,4674921,3003583,3.2,3.8,.4),i=new w(new q(1.75,.12,1.45),me(9263922,.88,.04,{map:Ne.wood}));i.position.set(-.55,.06,-.25);let n=new w(new q(1.35,.88,1.05),me(10186051,.85,.04,{map:Ne.wood}));n.position.set(-.55,.52,-.25);let r=new w(new ht(1.12,.78,4),me(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let a=me(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),o=new w(new q(.32,.3,.06),a);o.position.set(-.55,.56,.28),t.add(i,n,r,o);let c=this._makePineTree();c.scale.setScalar(.46),c.position.set(-1.65,0,.85);let l=this._makePineTree();l.scale.setScalar(.36),l.position.set(.35,0,-1.35),t.add(c,l);let h=new Le;h.position.set(1.05,0,.55);let u=new w(new Lt(.34,0),me(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));u.position.y=.82;let d=new w(new Ei(.56,.035,6,18),me(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));d.rotation.x=Math.PI/2,d.position.y=.82,h.add(u,d),this.distantSpinners.push({mesh:u,speed:.9});for(let W=0;W<5;W++){let S=W/5*Math.PI*2,H=new w(new q(.16,.48+W%2*.16,.16),me(6583435,.9));H.position.set(Math.cos(S)*.85,.24,Math.sin(S)*.85),H.rotation.y=-S,h.add(H)}t.add(h),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let p=e(5781052,3879738,16347926,3.4,4.1,1.8),f=me(4674921,.88,.05),g=new w(new q(3.2,.18,1.9),f);g.position.set(0,.09,0);let m=new w(new q(2.6,.16,1.35),f);m.position.set(0,.26,0),p.add(g,m);let x=me(12131356,.6,.18),v=me(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let W of[-.95,.95]){let S=new w(new Me(.34,.38,.26,8),f);S.position.set(W,.45,0);let H=new w(new Me(.21,.26,2.25,10),x);H.position.set(W,1.55,0);let D=new w(new Lt(.28,0),v);D.position.set(W,2.82,0);let X=new w(new at(.14,8,8),me(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));X.position.set(W*.65,1.82,.22),p.add(S,H,D,X)}let y=new w(new q(2.55,.2,.38),x);y.position.set(0,2.15,0);let E=new w(new q(2.95,.22,.48),v);E.position.set(0,2.52,0);let M=new w(new Lt(.28,1),v);M.position.set(0,1.48,0),this.distantSpinners.push({mesh:M,speed:1.1}),p.add(y,E,M),p.position.set(11.8,0,-24),p.rotation.y=-.35,p.userData={baseY:0,phase:1.9},this.islandGroup.add(p),this.distantIslands.push(p);let _=e(3029838,2568255,11032055,3.6,4.5,3.1),b=me(4148320,.88,.08),I=me(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let W=0;W<4;W++){let S=W/4*Math.PI*2+.35,H=Math.cos(S)*1.45,D=Math.sin(S)*1.45,X=1.7+W%2*.45,le=new w(new Me(.12,.28,X,4),b);le.position.set(H,X*.5,D),le.rotation.y=S+Math.PI/4,le.rotation.z=W%2===0?.06:-.06;let Z=new w(new q(.32,.1,.32),I);Z.position.set(H,X*.58,D),Z.rotation.y=S,_.add(le,Z)}let L=new w(new Ei(.75,.06,8,22),me(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));L.position.set(0,1.15,0),this.distantSpinners.push({mesh:L,speed:.7}),_.add(L);let U=me(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let W=0;W<6;W++){let S=W/6*Math.PI*2,H=new w(new Mt(1.1,1),U);H.scale.set(1.85,.32,1.45),H.position.set(Math.cos(S)*2.25,.1+W%2*.22,Math.sin(S)*2.25),_.add(H)}_.position.set(13.5,2.6,-46),_.userData={baseY:2.6,phase:3.4},this.islandGroup.add(_),this.distantIslands.push(_)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new Le,i=new w(new Me(.13,.24,.95,10),me(10115890,.9,.04,{map:Ne.bark}));i.position.y=.48,i.castShadow=!0,t.add(i);let n=new mn(1,2),r=n.attributes.position,a=new Float32Array(r.count*3),o=new P,c=new Ie(e==="halloween"?3874130:e==="christmas"?1723702:2381888),l=new Ie(e==="halloween"?12730636:e==="christmas"?3046741:5024121),h=new Ie(15857145),u=new Ie;for(let p=0;p<r.count;p++){o.fromBufferAttribute(r,p);let f=Et.clamp((o.y+1)*.5,0,1),g=1.15-f*.88,m=1+Math.sin(Math.atan2(o.z,o.x)*4+f*3)*.08;o.x*=g*m,o.z*=g*m,o.y=(o.y+.5)*1.35+.55,r.setXYZ(p,o.x,o.y,o.z),u.copy(c).lerp(l,f),e==="christmas"&&f>.68&&u.lerp(h,(f-.68)/.32*.72),a[p*3]=u.r,a[p*3+1]=u.g,a[p*3+2]=u.b}n.setAttribute("color",new St(a,3)),n.computeVertexNormals();let d=new w(n,me(16777215,.86,.03,{map:Ne.foliage,vertexColors:!0}));if(d.castShadow=!0,d.receiveShadow=!0,Jp(d,1.032,1914152),t.add(d),e==="christmas"){let p=new Bt({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),f=new w(new Lt(.22,0),p);f.position.y=2.66,f.scale.set(1,1.2,.5),t.add(f);let g=[15680580,16498468,3718648,16020150];for(let m=0;m<8;m++){let x=.22+m/7*.56,v=m*2.35,y=(1.15-x*.88)*1.02,E=(x*2-.5)*1.35+.55,M=g[m%g.length],_=new w(new at(.095,8,8),new Bt({color:M,emissive:M,emissiveIntensity:.55,roughness:.22,metalness:.35}));_.position.set(Math.cos(v)*y,E,Math.sin(v)*y),t.add(_)}}else if(e==="lunar_new_year"){let p=new Bt({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let f=0;f<4;f++){let g=.28+f%2*.22,m=f*(Math.PI*.5)+.4,x=(1.15-g*.88)*1.06,v=(g*2-.5)*1.35+.55,y=new w(new at(.11,8,8),p);y.scale.set(1,1.25,1),y.position.set(Math.cos(m)*x,v,Math.sin(m)*x),t.add(y)}}return t}_makeOakTree(){let e=new Le,t=new w(new Me(.15,.28,1.05,10),me(8145446,.9,.04,{map:Ne.bark}));t.position.y=.52,t.castShadow=!0,e.add(t);let i=me(4165454,.85,.03,{map:Ne.foliage}),n=me(5680485,.84,.03,{map:Ne.foliage});return[[0,1.48,0,.72,i],[-.44,1.28,.22,.5,n],[.44,1.32,-.18,.52,i],[.12,1.36,.42,.46,n],[-.14,1.72,-.14,.48,n]].forEach(([a,o,c,l,h])=>{let u=new w(new mn(l,1),h);u.position.set(a,o,c),u.castShadow=!0,u.receiveShadow=!0,e.add(u)}),e}_makeSakuraTree(){let e=new Le,t=new w(new Me(.12,.24,1.05,10),me(6044206,.9,.04,{map:Ne.bark}));t.position.y=.52,t.castShadow=!0,e.add(t);let i=me(16361684,.76,.03,{map:Ne.foliage}),n=me(16502760,.72,.03,{map:Ne.foliage});return[[0,1.48,0,.7,i],[-.45,1.32,.2,.48,n],[.45,1.34,-.18,.5,i],[.1,1.36,.42,.45,n],[-.1,1.7,-.12,.46,n]].forEach(([a,o,c,l,h])=>{let u=new w(new mn(l,1),h);u.position.set(a,o,c),u.castShadow=!0,u.receiveShadow=!0,e.add(u)}),e}_makeTreeById(e){return e==="oak"?this._makeOakTree():e==="sakura"?this._makeSakuraTree():this._makePineTree()}_buildFestivalScenery(){if(!this.activeFestival)return;let e=this.activeFestival.id,t=new Le;this.festivalGroup=t,this.islandGroup.add(t);let i=this.airshipDockMeta||{x:-7.1,z:-12.1},n=[...this.getBuildLayoutOccupiedPads(),{x:i.x,z:i.z,rx:2.9,rz:2.5}],r=(a,o)=>{if(Math.hypot(a,o)>12.6)return!1;for(let c of n)if(Math.hypot((a-c.x)/c.rx,(o-c.z)/c.rz)<1)return!1;return!0};if(e==="christmas"){let o=new Float32Array(630),c=new Float32Array(210);for(let f=0;f<210;f++)o[f*3]=(Math.random()-.5)*32,o[f*3+1]=-2+Math.random()*18,o[f*3+2]=-18+Math.random()*30,c[f]=1.1+Math.random()*1.4;let l=new it;l.setAttribute("position",new St(o,3));let h=new pn({color:16777215,size:.28,transparent:!0,opacity:.88,depthWrite:!1});this.festivalPoints=new Un(l,h),this.festivalPoints.userData={mode:"fall",speeds:c,count:210},this.scene.add(this.festivalPoints);let u=(f,g,m,x=1)=>{if(!r(f,g))return;let v=new Le,y=me(16317180,.85,.02),E=new w(new at(.42,12,10),y);E.position.y=.36,E.castShadow=!0;let M=new w(new at(.28,12,10),y);M.position.y=.88,M.castShadow=!0;let _=new w(new Ei(.24,.06,6,12),me(15680580,.7));_.rotation.x=Math.PI*.5,_.position.y=.66;let b=new w(new ht(.05,.22,6),me(16347926,.6));b.rotation.x=Math.PI*.5,b.position.set(0,.88,.31);let I=new w(new Me(.28,.28,.04,12),me(1976635,.7));I.position.y=1.12;let L=new w(new Me(.18,.2,.26,12),me(1976635,.7));L.position.y=1.26,v.add(E,M,_,b,I,L),v.position.set(f,.02,g),v.rotation.y=m,v.scale.setScalar(x),t.add(v)};u(-1.3,-1.4,.35,1),u(5.4,2.3,-.55,.92),[{x:-1.85,z:-1.85,s:.4,box:15680580,rib:16638023,r:.3},{x:-.78,z:-1.95,s:.32,box:2450411,rib:16317180,r:-.4},{x:-1.35,z:-5.8,s:.42,box:1096065,rib:16707722,r:.6},{x:-1.85,z:-5.5,s:.3,box:15680580,rib:16317180,r:-.2},{x:.4,z:-10.4,s:.44,box:2450411,rib:16638023,r:.45},{x:.95,z:-10.1,s:.32,box:16096779,rib:16777215,r:-.5}].forEach(f=>{if(!r(f.x,f.z))return;let g=new Le,m=new w(new q(f.s,f.s*.85,f.s),me(f.box,.5,.1));m.position.y=f.s*.425,m.castShadow=!0;let x=new w(new q(f.s*1.05,f.s*.88,f.s*.18),me(f.rib,.35,.25));x.position.y=f.s*.425;let v=new w(new q(f.s*.18,f.s*.88,f.s*1.05),me(f.rib,.35,.25));v.position.y=f.s*.425,g.add(m,x,v),g.position.set(f.x,.02,f.z),g.rotation.y=f.r,t.add(g)});let p=(f,g)=>{if(!r(f,g))return;let m=new Le,x=new w(new Me(.06,.08,1.5,8),me(16777215,.5));x.position.y=.75,x.castShadow=!0;let v=new w(new Me(.065,.065,.35,8),me(15680580,.5));v.position.y=.95;let y=new w(new Me(.068,.068,.28,8),me(15680580,.5));y.position.y=.42;let E=new w(new at(.17,10,8),new Bt({color:16707722,emissive:16498468,emissiveIntensity:1,roughness:.25}));E.position.y=1.62,m.add(x,v,y,E),m.position.set(f,.02,g),t.add(m)};p(-8.4,-5.6),p(6.4,4.4),p(-4.2,10.6)}else if(e==="lunar_new_year"){let o=new Float32Array(420),c=new Float32Array(140);for(let f=0;f<140;f++)o[f*3]=(Math.random()-.5)*30,o[f*3+1]=-1+Math.random()*16,o[f*3+2]=-17+Math.random()*28,c[f]=.7+Math.random()*.9;let l=new it;l.setAttribute("position",new St(o,3));let h=new pn({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Un(l,h),this.festivalPoints.userData={mode:"fall",speeds:c,count:140},this.scene.add(this.festivalPoints);let u=me(10033947,.75),d=new Bt({color:14427686,emissive:15680580,emissiveIntensity:.85,roughness:.35}),p=me(16498468,.4,.4);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-4.2,10.6],[.4,-10.4]].forEach(([f,g])=>{if(!r(f,g))return;let m=new Le,x=new w(new Me(.06,.08,1.65,8),u);x.position.y=.825,x.castShadow=!0;let v=new w(new at(.22,10,8),d);v.scale.set(1.05,1.25,1.05),v.position.y=1.75;let y=new w(new Me(.14,.14,.06,8),p);y.position.y=2.02,m.add(x,v,y),m.position.set(f,.02,g),t.add(m)})}else if(e==="halloween"){let o=new Float32Array(330),c=new Float32Array(110);for(let p=0;p<110;p++)o[p*3]=(Math.random()-.5)*28,o[p*3+1]=-1+Math.random()*14,o[p*3+2]=-16+Math.random()*26,c[p]=.6+Math.random()*.8;let l=new it;l.setAttribute("position",new St(o,3));let h=new pn({color:12616956,size:.26,transparent:!0,opacity:.82,depthWrite:!1});this.festivalPoints=new Un(l,h),this.festivalPoints.userData={mode:"rise",speeds:c,count:110},this.scene.add(this.festivalPoints);let u=new Bt({color:15357964,emissive:16347926,emissiveIntensity:.55,roughness:.55}),d=me(1467700,.85);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-1.4,-5.8],[-4.2,10.6],[.4,-10.4]].forEach(([p,f])=>{if(!r(p,f))return;let g=new Le,m=new w(new at(.32,10,8),u);m.scale.set(1.15,.82,1.15),m.position.y=.24,m.castShadow=!0;let x=new w(new Me(.035,.055,.16,6),d);x.position.y=.5,g.add(m,x),g.position.set(p,.02,f),t.add(g)})}else if(e==="mid_autumn"){let a=new Bt({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.4});for(let l=0;l<12;l++){let h=new w(new Me(.2,.14,.34,6),a);h.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),h.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:h.position.x},this.scene.add(h),this.festivalSkyLanterns.push(h)}let o=me(16317180,.85),c=new Bt({color:16707722,emissive:16638023,emissiveIntensity:.8,roughness:.3});[[-1.3,-1.6],[5.3,2.2],[-4.2,10.6]].forEach(([l,h])=>{if(!r(l,h))return;let u=new Le,d=new w(new at(.24,10,8),o);d.position.y=.2;let p=new w(new at(.16,10,8),o);p.position.set(0,.42,.08);let f=new w(new nr?new Me(.03,.04,.2,6):new Me(.03,.04,.2,6),o);f.position.set(-.06,.6,.06);let g=f.clone();g.position.x=.06;let m=new w(new at(.18,10,8),c);m.position.set(.36,.18,.1),u.add(d,p,f,g,m),u.position.set(l,.02,h),t.add(u)})}}_registerHit(e,t,i={}){e.userData={zoneId:t,...i},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=pd((t,i)=>this._registerHit(t,i,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new Le;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new w(new q(4.8,.14,3.8),me(10120002,.9,.04,{map:Ne.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let m=0;m<12;m++){let x=m%4,v=Math.floor(m/4),y=(x-1.5)*1.1,E=(v-1)*1.1,M=new Le;M.position.set(y,.12,E);let _=new w(new q(.95,.12,.95),me(7029800,.95,.02,{map:Ne.soil}));_.receiveShadow=!0,M.add(_);let b=new Le;b.position.y=.08,M.add(b),this._registerHit(_,"farm",{plotIndex:m,buildId:"farm1"}),e.add(M),this.plotMeshes.push({slotGroup:M,soil:_,cropHolder:b,index:m})}this.greenhouseGroup=new Le;let i=me(14870768,.36,.62,{map:Ne.metalBrushed}),n=new Bt({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:Hi}),r=me(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),a=1.62,o=2.28,c=2.36,l=1.86;[-c,0,c].forEach(m=>{[-l,l].forEach(y=>{let E=new w(new q(.08,a-.1,.08),i);E.position.set(m,(a+.1)*.5,y),E.castShadow=!0,this.greenhouseGroup.add(E)});let x=Math.hypot(l,o-a),v=Math.atan2(o-a,l);[-1,1].forEach(y=>{let E=new w(new q(.06,.06,x),i);E.position.set(m,(a+o)*.5,y*l*.5),E.rotation.x=-y*v,this.greenhouseGroup.add(E)})});let h=new w(new q(c*2+.1,.08,.08),i);h.position.set(0,o,0),this.greenhouseGroup.add(h);let u=new w(new q(c*1.75,.04,.09),r);u.position.set(0,o-.06,0),this.greenhouseGroup.add(u),[-l,l].forEach(m=>{let x=new w(new q(c*2+.08,.07,.07),i);x.position.set(0,a,m),this.greenhouseGroup.add(x)}),[-c,c].forEach(m=>{let x=new w(new q(.07,.07,l*2),i);x.position.set(m,a,0),this.greenhouseGroup.add(x)});let d=Math.hypot(l,o-a),p=Math.atan2(o-a,l);[-1,1].forEach(m=>{let x=new w(new Qt(c*2,d),n);x.position.set(0,(a+o)*.5,m*l*.5),x.rotation.x=Math.PI/2-m*p,this.greenhouseGroup.add(x)}),[-c,c].forEach(m=>{let x=new w(new Qt(l*2,a-.12),n);x.position.set(m,(a+.12)*.5,0),x.rotation.y=Math.PI/2,this.greenhouseGroup.add(x)});let f=new w(new Qt(c*2,a-.12),n);f.position.set(0,(a+.12)*.5,-l),this.greenhouseGroup.add(f),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new Le,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let g=new w(new q(4.8,.14,3.8),me(10120002,.9,.04,{map:Ne.wood}));g.position.y=.04,g.receiveShadow=!0,this.secondFarmGroup.add(g);for(let m=0;m<12;m++){let x=m%4,v=Math.floor(m/4),y=(x-1.5)*1.1,E=(v-1)*1.1,M=new Le;M.position.set(y,.12,E);let _=new w(new q(.95,.12,.95),me(7029800,.95,.02,{map:Ne.soil}));_.receiveShadow=!0,M.add(_);let b=new Le;b.position.y=.08,M.add(b),this._registerHit(_,"farm",{plotIndex:12+m,buildId:"farm2"}),this.secondFarmGroup.add(M),this.plotMeshes.push({slotGroup:M,soil:_,cropHolder:b,index:12+m})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildForestZone(){let e=new Le;e.position.set(6.6,0,5.2),e.rotation.y=0,this.forestGroup=e;let t=me(8147763,.9,.04,{map:Ne.wood}),i=new w(new q(4,.12,4),me(6061128,.92,.02,{map:Ne.grass}));i.position.y=.04,i.receiveShadow=!0,e.add(i),[[4,.1,.1,0,.36,-1.95],[4,.1,.1,0,.36,1.95],[.1,.1,4,-1.95,.36,0],[.1,.1,4,1.95,.36,0]].forEach(([c,l,h,u,d,p])=>{let f=new w(new q(c,l,h),t);f.position.set(u,d,p),f.castShadow=!0,e.add(f)}),[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]].forEach(([c,l])=>{let h=new w(new q(.16,.65,.16),t);h.position.set(c,.32,l),h.castShadow=!0,e.add(h)});let r=new w(new Me(.05,.06,.85,6),t);r.position.set(-1.6,.42,-2.12);let a=new w(new q(.75,.36,.08),me(14066802,.86,.04,{map:Ne.wood}));a.position.set(-1.6,.78,-2.12),e.add(r,a),this.forestMeshes=[];for(let c=0;c<9;c++){let l=c%3,h=Math.floor(c/3),u=(l-1)*1.15,d=(h-1)*1.15,p=new Le;p.position.set(u,.11,d);let f=new w(new Me(.42,.48,.1,10),me(5978916,.95,.02,{map:Ne.soil}));f.receiveShadow=!0,p.add(f);let g=new Le;g.position.y=.05,p.add(g),this._registerHit(f,"forest",{forestIndex:c,buildId:"forest"}),e.add(p),this.forestMeshes.push({slotGroup:p,soil:f,treeHolder:g,index:c})}let o=new w(new q(4,1.2,4),new Nt({visible:!1}));o.position.y=.6,e.add(o),this._registerHit(o,"forest",{buildId:"forest"}),this.islandGroup.add(e)}_buildCampfireZone(){let e=new Le;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let G=0;G<7;G++){let O=G/7*Math.PI*2,k=new w(new Mt(.2,0),me(9741240,.92,.05,{map:Ne.rock}));k.position.set(Math.cos(O)*.72,.13,Math.sin(O)*.72),k.castShadow=!0,e.add(k)}let t=me(7028257,.92,.04,{map:Ne.bark});for(let G=0;G<3;G++){let O=new w(new Me(.085,.1,1.1,6),t),k=G/3*Math.PI;O.position.set(Math.cos(k)*.05,.13+G*.02,Math.sin(k)*.05),O.rotation.z=Math.PI/2-.14,O.rotation.y=k,O.castShadow=!0,e.add(O)}let i=new w(new Me(.38,.44,.09,8),me(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));i.position.y=.07,e.add(i),this.flameParts=[];let n=new Nt({map:Ne.flame,transparent:!0,opacity:.92,blending:zl,depthWrite:!1,side:Hi});for(let G=0;G<3;G++){let O=new w(new Qt(.95,1.18),n);O.position.set(0,.58,0),O.rotation.y=G/3*Math.PI,e.add(O),this.flameParts.push(O)}let r=new w(new at(.18,12,10),new Nt({color:16707722,transparent:!0,opacity:.72,blending:zl,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let G=0;G<4;G++){let O=new w(new Lt(.045,0),me(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));O.position.set((G-1.5)*.1,.6+G*.25,(G%2-.5)*.14),O.userData={baseX:O.position.x,baseZ:O.position.z,phase:G*1.6},e.add(O),this.flameSparks.push(O)}this.kitchenGroup=new Le,this.kitchenGroup.position.set(1.48,0,-.18);let a=me(14410990,.34,.72,{map:Ne.metalBrushed}),o=me(4674921,.42,.65,{map:Ne.metalBrushed}),c=me(5205842,.72,.12,{map:Ne.enamelCoat}),l=me(14074789,.74,.08,{map:Ne.enamelCoat}),h=me(16777215,.68,.04,{map:Ne.bambooTop}),u=me(16777215,.62,.45,{map:Ne.castIron}),d=me(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([G,O])=>{let k=new w(new Me(.028,.028,.72,8),a);k.position.set(G,.36,O),k.castShadow=!0,this.kitchenGroup.add(k);let j=new w(new Me(.04,.044,.05,8),d);j.position.set(G,.025,O),this.kitchenGroup.add(j)}),[-.62,.62].forEach(G=>{let O=new w(new q(.026,.026,.76),o);O.position.set(G,.36,0),O.rotation.x=.62,this.kitchenGroup.add(O);let k=new w(new q(.026,.026,.76),o);k.position.set(G,.36,0),k.rotation.x=-.62,this.kitchenGroup.add(k)});let f=new w(new q(.64,.44,.62),c);f.position.set(-.28,.42,0),f.castShadow=!0,this.kitchenGroup.add(f);let g=new w(new q(.54,.34,.03),l);g.position.set(-.28,.42,.315),this.kitchenGroup.add(g);let m=new w(new q(.16,.03,.03),d);m.position.set(-.28,.5,.335),this.kitchenGroup.add(m);let x=new w(new q(.52,.035,.58),o);x.position.set(.34,.24,0),this.kitchenGroup.add(x);let v=new w(new q(.76,.06,.76),h);v.position.set(-.31,.73,0),v.castShadow=!0,v.receiveShadow=!0,this.kitchenGroup.add(v);let y=new w(new q(.66,.08,.74),a);y.position.set(.36,.74,0),y.castShadow=!0,this.kitchenGroup.add(y);let E=new w(new q(.42,.025,.34),me(16109737,.72,.03,{map:Ne.bambooTop}));E.position.set(-.32,.77,.06),this.kitchenGroup.add(E),[.2,.52].forEach(G=>{let O=new w(new Ei(.085,.016,6,14),me(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));O.rotation.x=Math.PI/2,O.position.set(G,.785,.02),this.kitchenGroup.add(O);let k=new w(new Ei(.125,.014,6,8),u);k.rotation.x=Math.PI/2,k.position.set(G,.805,.02),this.kitchenGroup.add(k);let j=new w(new Me(.028,.028,.03,10),me(14251782,.35,.5));j.rotation.x=Math.PI/2,j.position.set(G,.74,.38),this.kitchenGroup.add(j)});let M=new w(new q(.66,.24,.025),c);M.position.set(.36,.89,-.35),this.kitchenGroup.add(M),[-.32,.32].forEach(G=>{let O=new w(new q(.025,.24,.52),c);O.position.set(.36+G,.89,-.09),this.kitchenGroup.add(O)});let _=new w(new Me(.145,.13,.16,12),u);_.position.set(.2,.89,.02),_.castShadow=!0,this.kitchenGroup.add(_);let b=new w(new Me(.15,.15,.025,12),u);b.position.set(.2,.98,.02),this.kitchenGroup.add(b);let I=new w(new at(.026,8,8),me(16498468,.28,.7));I.position.set(.2,1.01,.02),this.kitchenGroup.add(I);let L=new w(new Me(.13,.11,.05,12),u);L.position.set(.52,.835,.02),this.kitchenGroup.add(L);let U=new w(new q(.03,.025,.22),h);U.position.set(.52,.845,.22),this.kitchenGroup.add(U);let W=new w(new Me(.02,.02,.82,8),a);W.position.set(-.62,1.14,-.32),this.kitchenGroup.add(W);let S=new w(new Me(.02,.02,.82,8),a);S.position.set(.02,1.14,-.32),this.kitchenGroup.add(S);let H=new w(new Me(.016,.016,.72,8),a);H.rotation.z=Math.PI/2,H.position.set(-.3,1.52,-.32),this.kitchenGroup.add(H),[-.44,-.28].forEach((G,O)=>{let k=new w(new Me(.008,.008,.2,6),a);k.position.set(G,1.4,-.32),this.kitchenGroup.add(k);let j=O===0?new w(new at(.032,8,6),a):new w(new q(.055,.07,.012),a);j.position.set(G,1.29,-.32),this.kitchenGroup.add(j)});let D=new w(new ht(.08,.06,8),c);D.position.set(-.08,1.43,-.32),this.kitchenGroup.add(D);let X=new w(new Me(.048,.042,.1,8),me(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));X.position.set(-.08,1.36,-.32),this.kitchenGroup.add(X);let le=new w(new q(1.5,1.5,.9),new Nt({visible:!1}));le.position.set(0,.75,0),this.kitchenGroup.add(le),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let Z=new w(new Me(1.4,1.4,1.2,10),new Nt({visible:!1}));Z.position.y=.6,e.add(Z),this._registerHit(Z,"campfire",{buildId:"campfire"}),this._registerHit(le,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new Le;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new w(new q(4,.08,3.5),me(12121030,.9,.03,{map:Ne.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new Le,e.add(this.pastureFenceGroup);let i=new w(new Ei(.6,.16,6,12),me(14464092,.92));i.rotation.x=Math.PI/2,i.position.set(-1.05,.18,-.85),e.add(i);let n=me(15381256,.92,.02);this.hayStarter=new w(new Me(.24,.28,.24,8),n),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new Le;let r=me(9263922,.88,.04,{map:Ne.wood}),a=me(12745544,.85,.04,{map:Ne.wood});this.pastureShelterGroup=new Le,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([X,le])=>{let Z=new w(new q(.1,1.35,.1),r);Z.position.set(X,.72,le),Z.castShadow=!0,this.pastureShelterGroup.add(Z)});let o=new w(new q(1.75,.1,1.55),a);o.position.set(0,1.42,0),o.rotation.z=-.14,o.castShadow=!0,this.pastureShelterGroup.add(o),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([X,le,Z,G])=>{let O=new w(new Me(.22,.22,.38,10),n);O.rotation.z=Math.PI/2,O.rotation.y=G,O.position.set(X,le,Z),O.castShadow=!0,this.pastureShelterGroup.add(O)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new Le;let c=new w(new q(.85,.22,.38),r);c.position.set(0,.19,0),c.castShadow=!0;let l=new w(new q(.74,.06,.28),new Nt({color:5557494}));l.position.set(0,.28,0),this.pastureTroughGroup.add(c,l),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let h=new w(new Me(.035,.04,1.15,6),r);h.position.set(-1.68,.65,-1.35);let u=new w(new q(.75,.05,.05),r);u.position.set(-1.35,1.2,-1.1),u.rotation.y=-.4;let d=new w(new ht(.18,.18,8),me(14251782,.4,.4));d.position.set(-1.05,1.1,-.85);let p=new w(new at(.08,8,8),me(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));p.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(h,u,d,p),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new Le;let f=me(14251782,.65,.2),g=new Ua({color:16708551,transparent:!0,opacity:.34,roughness:.15,metalness:.05}),m=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([X,le])=>{let Z=new w(new q(.07,1.38,.07),f);Z.position.set(m[0]+X,.72,m[1]+le),Z.castShadow=!0,this.pastureNurseryGroup.add(Z)});let x=new w(new ht(1.08,.48,4),g);x.position.set(m[0],1.62,m[1]),x.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(x);let v=new w(new Lt(.14,0),me(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));v.position.set(m[0],1.88,m[1]),this.pastureNurseryGroup.add(v),this.pastureFeederGroup=new Le;let y=new w(new q(.76,.24,.42),r);y.position.set(0,.16,0),y.castShadow=!0;let E=new w(new q(.64,.08,.3),me(16436245,.85));E.position.set(0,.28,0);let M=new w(new Me(.16,.22,.46,8),me(14251782,.7,.15));M.position.set(-.22,.48,0),M.castShadow=!0,this.pastureFeederGroup.add(y,E,M),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new Le,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new Le,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new Le,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let _=new w(new q(4.8,.08,4.2),me(12121030,.9,.03,{map:Ne.grass}));_.position.y=.04,_.receiveShadow=!0,this.secondPastureGroup.add(_),this.secondPastureMesh=_,this.secondPastureFenceGroup=new Le,this.secondPastureGroup.add(this.secondPastureFenceGroup);let b=i.clone();b.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(b),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let I=me(12093013,.88,.04,{map:Ne.wood});this.secondPastureUpgradeGroup=new Le,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let L=h.clone(),U=u.clone(),W=d.clone(),S=p.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,L,U,W,S),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new Le,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([X,le])=>{let Z=new w(new q(.07,1.38,.07),f);Z.position.set(m[0]+X,.72,m[1]+le),Z.castShadow=!0,this.secondPastureNurseryGroup.add(Z)});let H=x.clone(),D=v.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(H,D,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new Le,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new Le,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(_,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},i=t.w*.5,n=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(i-.38),maxX:i-.38,minZ:-(n-.38),maxZ:n-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=me(12093013,.88,.04,{map:Ne.wood}),a=(l,h,u,d,p,f)=>{let g=new w(new q(l,h,u),r);g.position.set(d,p,f),g.castShadow=!0,this.secondPastureFenceGroup.add(g)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(i-o*.5),.48,-n),a(o,.11,.1,i-o*.5,.48,-n),a(t.w,.11,.1,0,.48,n),a(.1,.11,t.d,-i,.48,0),a(.1,.11,t.d,i,.48,0);let c=e===2?8:e===1?7:5;for(let l=0;l<c;l++){let h=-i+l/(c-1)*t.w;a(.14,.72,.14,h,.36,-n),a(.14,.72,.14,h,.36,n)}if(this.spHayStarter.position.set(i-.52,.2,-(n-.5)),this.spShelter.position.set(i-.95,0,-(n-.92)),this.spTrough.position.set(i-.55,0,n-.5),this.spFeederGroup.position.set(-(i-.78),0,n-.54),this.secondPastureDefaultPos={x:0+i,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+i,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let l=this.secondPastureGroup.position.x,h=this.secondPastureGroup.position.z;[[l,h-(n+1.35)],[l,h-(n+.56)]].forEach(([d,p],f)=>{let g=this.secondPasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(d,p):0;g.position.set(d,m+.03,p)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},i=t.w*.5,n=t.d*.5;if(this.firstPastureDefaultPos={x:0-i,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-i,0,5.2);let l=gn.find(h=>h.id==="animals");l&&l.pos.set(0-i,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(i-.38),maxX:i-.38,minZ:-(n-.38),maxZ:n-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=me(12093013,.88,.04,{map:Ne.wood}),a=(l,h,u,d,p,f)=>{let g=new w(new q(l,h,u),r);g.position.set(d,p,f),g.castShadow=!0,this.pastureFenceGroup.add(g)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(i-o*.5),.48,-n),a(o,.11,.1,i-o*.5,.48,-n),a(t.w,.11,.1,0,.48,n),a(.1,.11,t.d,-i,.48,0),a(.1,.11,t.d,i,.48,0);let c=e===2?8:e===1?7:5;for(let l=0;l<c;l++){let h=-i+l/(c-1)*t.w;a(.14,.72,.14,h,.36,-n),a(.14,.72,.14,h,.36,n)}if(this.hayStarter.position.set(i-.52,.2,-(n-.5)),this.pastureShelterGroup.position.set(i-.95,0,-(n-.92)),this.pastureTroughGroup.position.set(i-.55,0,n-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(i-.78),0,n-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let l=0-i,h=5.2;[[l,h-(n+1.35)],[l,h-(n+.56)]].forEach(([d,p],f)=>{let g=this.pasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(d,p):0;g.position.set(d,m+.03,p)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new Le;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let i=me(14066802,.86,.05,{map:Ne.wood}),n=me(9263922,.88,.05,{map:Ne.wood}),r=new w(new q(2.7,.22,2.8),i);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[p,f]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let g=new w(new Me(.1,.12,.55,7),n);g.position.set(p,.28,f),g.castShadow=!0,t.add(g)}let a=new w(new q(2.05,.78,.85),n);a.position.set(0,.52,-.35),a.castShadow=!0,t.add(a);let o=new w(new q(2.15,.1,.96),i);o.position.set(0,.92,-.35),o.castShadow=!0,t.add(o);let c=new w(new q(2.35,.14,1.3),me(16777215,.74,.04,{map:Ne.awning}));c.position.set(0,1.88,-.25),c.rotation.x=.2,c.castShadow=!0,t.add(c);for(let p of[-.95,.95]){let f=new w(new Me(.055,.06,1.78,6),n);f.position.set(p,1,-.7),f.castShadow=!0,t.add(f)}let l=new w(new Lt(.16,0),me(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));l.position.set(-.75,1.56,.22),t.add(l);let h=new w(new q(.54,.44,.54),i);h.position.set(-.62,1.18,-.35),h.castShadow=!0,t.add(h),[15680580,16498468,2278750].forEach((p,f)=>{let g=new w(new Mt(.13,0),me(p,.55));g.position.set(.25+f*.28,1.08,-.32+f%2*.14),t.add(g)});let d=new w(new q(.76,.36,.06),i);d.position.set(.95,1.45,-.15),d.rotation.y=.25,t.add(d),this._registerHit(a,"merchant",{buildId:"merchant"}),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(c,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new Le;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let i=me(14066802,.86,.05,{map:Ne.wood}),n=me(9263922,.88,.05,{map:Ne.wood}),r=new w(new q(5.2,.26,2.5),i);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[H,D]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let X=new w(new Me(.11,.13,.95,7),n);X.position.set(H,.42,D),X.castShadow=!0,t.add(X)}for(let H of[-1.1,1.1]){let D=new w(new q(4.6,.09,.09),n);D.position.set(.9,.86,H),t.add(D)}for(let H of[-.95,.95]){let D=new w(new Me(.14,.16,.7,8),n);D.position.set(3.05,.56,H),t.add(D)}let a=new w(new Me(.06,.07,2,6),n);a.position.set(-1.1,1.12,-1),t.add(a);let o=new w(new Lt(.24,0),me(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));o.position.set(-1.1,2.18,-1),t.add(o);let c=new w(new q(2.8,.16,1.35),i);c.position.set(4.55,.34,0),c.rotation.z=.08,c.castShadow=!0,t.add(c);let l=me(14870768,.8,.05);for(let H of[-.95,.95]){let D=new w(new Me(.035,.035,3.2,5),l);D.rotation.z=Math.PI/2-.14,D.position.set(4.65,.82,H*.86),t.add(D)}let h=new Le;h.position.set(7.6,5.1,0),h.rotation.y=Math.PI/2-.18,h.scale.setScalar(4.7);let u=new at(.92,24,16);u.scale(1.65,.78,.92);let d=new w(u,me(16708551,.6,.06));d.castShadow=!0,h.add(d);let p=me(14251782,.42,.42),f=new w(new at(.14,12,10),p);f.scale.set(.7,1,1),f.position.set(1.48,0,0),h.add(f),[-.52,.52].forEach(H=>{let D=new w(new Ei(.7,.06,10,24),p);D.rotation.y=Math.PI/2,D.scale.set(.92,.78,1),D.position.set(H,0,0),h.add(D)});let g=me(889992,.56,.12);[-1,1].forEach(H=>{let D=new w(new q(.68,.08,.64),g);D.position.set(-.7,0,H*.88),D.rotation.x=H*.18,h.add(D);let X=new w(new q(.08,.09,.65),p);X.position.set(-.38,0,H*.88),X.rotation.x=H*.18,h.add(X)});let m=me(7877903,.8,.06),x=me(9584654,.72,.1),v=new w(new q(1.45,.44,.7),m);v.position.set(0,-1,0),v.castShadow=!0,h.add(v);let y=new w(new q(1.5,.07,.76),x);y.position.set(0,-.77,0),h.add(y);let E=new w(new q(1.36,.07,.58),x);E.position.set(0,-1.23,0),h.add(E);let M=me(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),_=new w(new q(.04,.16,.44),M);_.position.set(.73,-.95,0),h.add(_),[-.42,0,.42].forEach(H=>{[-1,1].forEach(D=>{let X=new w(new q(.2,.14,.03),M);X.position.set(H,-.96,D*.355),h.add(X)})});let b=me(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([H,D])=>{let X=new w(new Me(.028,.028,.84,8),b);X.position.set(H,-.54,D),h.add(X)});let I=new w(new Me(.11,.14,.12,10),p);I.rotation.z=Math.PI/2,I.position.set(.76,-.92,0),h.add(I);let L=new w(new at(.12,10,10),me(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));L.position.set(.84,-.92,0),h.add(L);let U=new Le;U.position.set(-.82,-.96,0);let W=me(16498468,.3,.6),S=new w(new at(.08,8,8),p);U.add(S,new w(new q(.04,.74,.11),W),new w(new q(.04,.11,.74),W)),h.add(U),t.add(h),this.airshipMesh=h,this.airshipBaseY=5.1,this.airshipProp=U,this.airshipProps=null,t.traverse(H=>{H.isMesh&&this._registerHit(H,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=fd({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},gn.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",i=>{i.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(i=>i.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}syncFromState(){let e=this.store.camp,t=Date.now(),i=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(S=>{this.tentExteriors[S]&&(this.tentExteriors[S].visible=S===i)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(i)),this.zoneLabels&&this.zoneLabels.tent){let S={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},H=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},D=S[i]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=H.coins>0?`${D} (\u{1F4B0}+${H.coins})`:D}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([S,H])=>{H&&(H.visible=e.placedFurniture.includes(S))}),this.plotMeshes.forEach(S=>{if(S.index>=12&&!this.store.hasSecondFarm())return;let H=this.store.isPlotUnlocked(S.index),D=e.plots[S.index];if(S.soil.material.color.setHex(H?D.watered?4927260:7029800:4937059),Yi(S.cropHolder),!H){let pe=new w(new q(.1,.34,.1),me(6583435));pe.position.y=.17,S.cropHolder.add(pe);return}if(!D||!D.cropId)return;let X=It[D.cropId],le=this.store.getPlotProgress(D,t),Z=new Le,G=me(X.leafColor,.8,.03,{map:Ne.foliage}),O=me(X.leafColor,.85,.02,{map:Ne.foliage}),k=me(X.color,.52,.06),j=new w(new Me(.035,.05,.32,5),O);j.position.y=.16,Z.add(j);for(let pe=0;pe<4;pe++){let R=pe/4*Math.PI*2,C=new w(new ht(.14,.36,5),G);C.position.set(Math.cos(R)*.15,.15,Math.sin(R)*.15),C.rotation.z=Math.cos(R)*.55,C.rotation.x=Math.sin(R)*.55,Z.add(C)}for(let pe=0;pe<3;pe++){let R=pe/3*Math.PI*2+.5,C=new w(new ht(.1,.26,5),G);C.position.set(Math.cos(R)*.09,.27,Math.sin(R)*.09),C.rotation.z=Math.cos(R)*.35,C.rotation.x=Math.sin(R)*.35,Z.add(C)}if(le.pct>.45){let pe=new w(new Mt(.17,0),k);pe.position.y=.32,Z.add(pe);let R=new w(new ht(.08,.08,5),O);R.position.y=.47,Z.add(R)}if(le.state==="ready"){let pe=new w(new Lt(.11),me(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));pe.position.y=.78,Z.add(pe)}Z.scale.setScalar(.35+le.pct*.65),S.cropHolder.add(Z)});let n=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(n),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=n>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),a=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(a),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=a>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),Yi(this.eggsGroup),this.secondPastureEggsGroup&&Yi(this.secondPastureEggsGroup);let o=[],c=[];e.incubators.forEach(S=>{r&&this.secondPastureEggsGroup&&S.pen===2?c.push(S):o.push(S)});let l=(S,H)=>{let D=S.length;S.forEach((X,le)=>{let Z=vt[X.animalId],G=this.store.getEggProgress(X,t),O=new w(new Mt(.16,0),me(G.ready?16498468:Z.bodyColor,.5));O.scale.set(.85,1.2,.85);let k=0,j=0;if(D===1)k=0,j=0;else if(D<=5){let pe=le/D*Math.PI*2;k=Math.cos(pe)*.25,j=Math.sin(pe)*.25}else if(le===0)k=0,j=0;else if(le<=4){let pe=(le-1)/Math.min(4,D-1)*Math.PI*2;k=Math.cos(pe)*.24,j=Math.sin(pe)*.24}else{let pe=D-5,R=(le-5)/Math.max(1,pe)*Math.PI*2+.4;k=Math.cos(R)*.44,j=Math.sin(R)*.44}O.position.set(k,.18,j),O.userData.wobble=G.ready?6:1.5,H.add(O)})};l(o,this.eggsGroup),this.secondPastureEggsGroup&&l(c,this.secondPastureEggsGroup);let h=new Map;(this.animalActors||[]).forEach(S=>{S&&S.uid&&h.set(S.uid,S)}),Yi(this.animalsGroup),this.secondPastureAnimalsGroup&&Yi(this.secondPastureAnimalsGroup),this.animalActors=[];let u=this.pastureBounds,d=this.secondPastureBounds||u,p=S=>[[S.maxX*.45,S.minZ*.45],[S.minX*.25,S.maxZ*.45],[S.maxX*.65,S.maxZ*.4],[S.minX*.6,S.maxZ*.35],[.2,-.15],[S.maxX*.72,-.1],[S.minX*.65,S.maxZ*.68],[.1,S.maxZ*.72],[S.maxX*.68,S.maxZ*.66]],f=p(u),g=p(d),m=0,x=0;e.animals.forEach((S,H)=>{let D=vt[S.animalId],X=this.store.getAnimalProgress(S,t),le=this.store.getByproductProgress(S,t),Z=Qp(S.animalId,X.ready),G=r&&this.secondPastureAnimalsGroup&&S.pen===2,O=G?2:1,k=G?this.secondPastureAnimalsGroup:this.animalsGroup,j=G?d:u,pe=G?g:f,R=G?x++:m++,[C,F]=pe[R%pe.length],re=S.uid||`idx_${H}`,N=h.get(re),se=Math.max(.32,Math.min(.62,(D?.scale||.85)*(X.ready?.52:.36))),z=C,V=F,ie,fe;if(N&&N.group===O)z=Et.clamp(N.mesh.position.x,j.minX,j.maxX),V=Et.clamp(N.mesh.position.z,j.minZ,j.maxZ),Z.position.set(z,N.mesh.position.y||.08,V),Z.rotation.y=N.mesh.rotation.y||0,ie=N.target?N.target.clone():new P(z,.08,V),fe=typeof N.wait=="number"?N.wait:1.5;else{Z.position.set(z,.08,V);let A=z,ue=V,K=j.maxX-j.minX,Q=j.maxZ-j.minZ;for(let ge=0;ge<12;ge++){let Se=j.minX+Math.random()*K,Te=j.minZ+Math.random()*Q;if(!(Math.hypot(Se- -1.05,Te- -.85)<.85+se)&&Math.hypot(Se-z,Te-V)>=.7){A=Se,ue=Te;break}}Z.rotation.y=Math.atan2(A-z,ue-V),ie=new P(A,.08,ue),fe=2+Math.random()*2.5}let te=null;if(le?.ready?te=le.byproduct.icon:X.ready?te="\u2728":S.fedFav?te="\u{1F496}":S.fedCount===0&&(te="\u{1F955}"),te){let A=Kp(te);A.position.set(0,1.15,0),Z.add(A),Z.userData.statusSprite=A}k.add(Z),this.animalActors.push({uid:re,mesh:Z,animalId:S.animalId,radius:se,bounds:j,group:O,nestCenter:[-1.05,-.85],target:ie,wait:fe})});let v=e.plots.filter(S=>this.store.isPlotUnlocked(S.index)&&S.cropId&&this.store.getPlotProgress(S,t).state==="ready").length,y=e.incubators.filter(S=>this.store.getEggProgress(S,t).ready).length,E=e.animals.filter(S=>this.store.getAnimalProgress(S,t).ready).length,M=e.animals.filter(S=>this.store.getByproductProgress(S,t)?.ready).length,_=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=v>0?`${_} (\u2728${v}\u53EF\u6536)`:_);let b=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let S=y+E+M;this.zoneLabels.animals.textContent=S>0?`${b} (\u2728${S}\u5C31\u7DD2)`:b}let I=e.forestPlots||[],L=0;for(let S of this.forestMeshes){let H=I[S.index],D=this.store.isForestPlotUnlocked(S.index);if(S.soil.material.color.setHex(D?5978916:3879725),Yi(S.treeHolder),D&&H&&H.treeId){let X=this.store.getForestProgress(H,t);X.state==="ready"&&L++;let le=this._makeTreeById(H.treeId),Z=X.state==="ready"?.62:.24+(X.pct||0)*.36;le.scale.setScalar(Z),S.treeHolder.add(le)}}this.zoneLabels.forest&&(this.zoneLabels.forest.textContent=L>0?`\u{1F332} \u5CF6\u5DBC\u6797\u5834 (\u2728${L}\u53EF\u63A1)`:"\u{1F332} \u5CF6\u5DBC\u6797\u5834");let U=Array.isArray(e.placedDecors)?e.placedDecors:[],W=new Set(U.map(S=>S.uid));for(let[S,H]of this.placedDecorGroups.entries())W.has(S)||(Yi(H.group),this.islandGroup.remove(H.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(D=>D.userData?.buildId!==S),this.placedDecorGroups.delete(S));for(let S of U){let H=this.placedDecorGroups.get(S.uid);if(!H||H.treeId!==S.treeId||H.furnId!==S.furnId){H&&(Yi(H.group),this.islandGroup.remove(H.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(k=>k.userData?.buildId!==S.uid));let X=new Le,le=S.furnId?dr(S.furnId):this._makeTreeById(S.treeId);le.position.set(0,0,0),X.add(le);let Z=S.furnId?Rs[S.furnId]?.radius||.95:1.05,G=S.furnId?1.8:2.8,O=new w(new Me(Z*.92,Z,G,10),new Nt({visible:!1}));O.position.y=G*.5,X.add(O),this._registerHit(O,null,{buildId:S.uid}),this.islandGroup.add(X),H={group:X,treeId:S.treeId||null,furnId:S.furnId||null,hitMesh:O,data:S},this.placedDecorGroups.set(S.uid,H)}else H.data=S}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),i=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),n={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:i,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()},forest:{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",group:this.forestGroup,radius:2.35,defaultPos:{x:6.6,z:5.2,rot:0},zoneId:"forest",visible:()=>!0}};return(this.pineTrees||[]).forEach(r=>{n[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),this.placedDecorGroups.forEach((r,a)=>{if(r.furnId){let o=Ki.find(l=>l.id===r.furnId),c=Rs[r.furnId]?.radius||.95;n[a]={id:a,label:`${o?.icon||"\u{1FA91}"} ${o?.name||"\u81EA\u88FD\u5BB6\u5177"}`,group:r.group,radius:c,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,isPlacedFurn:!0,visible:()=>!0}}else{let o=_t[r.treeId]?.name||"\u88DD\u98FE\u6A39",c=_t[r.treeId]?.icon||"\u{1F332}";n[a]={id:a,label:`${c} ${o}`,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,visible:()=>!0}}}),n}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},i=[];return Object.values(e).forEach(n=>{if(!n.visible())return;let r=n.isPlacedDecor?null:t[n.id],a=r&&Number.isFinite(Number(r.x))?Number(r.x):n.group?n.group.position.x:n.defaultPos.x,o=r&&Number.isFinite(Number(r.z))?Number(r.z):n.group?n.group.position.z:n.defaultPos.z,c=n.radius+.45;i.push({x:a,z:o,rx:c,rz:c})}),i}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};Object.values(e).forEach(i=>{if(!i.group)return;let n=i.isPlacedDecor?null:t[i.id];if(i.isTree&&(i.group.visible=!(n&&n.removed),!i.group.visible))return;let r=n&&Number.isFinite(Number(n.x))?Number(n.x):i.defaultPos.x,a=n&&Number.isFinite(Number(n.z))?Number(n.z):i.defaultPos.z,o=n&&Number.isFinite(Number(n.rot))?Number(n.rot):i.defaultPos.rot,c=this.getGrassHeight?this.getGrassHeight(r,a):0;if(i.group.position.set(r,c,a),i.group.rotation.y=o,i.zoneId){let l=gn.find(h=>h.id===i.zoneId);l&&l.pos.set(r,c,a)}i.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,c+1.2,a)}),this.buildSelectedId&&this._updateBuildHighlight()}setBuildMode(e){this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery()}selectBuildItem(e){let t=this.getBuildSpecs(),i=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=i?i.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let n=i&&i.group?(Math.round((Number(i.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(i?{id:i.id,label:i.label,isTree:!!i.isTree,isPlacedDecor:!!i.isPlacedDecor,isPlacedFurn:!!i.isPlacedFurn,rotDeg:n}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let n=this.getBuildSpecs()[this.buildSelectedId];if(!n||!n.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return n.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let i=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(i+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree&&!t.isPlacedDecor||!t.group||(t.isTree?(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.store.chopNativePine()):t.isPlacedDecor&&(this.store.chopDecorTree(t.id),this.syncFromState()),this.selectBuildItem(null))}storeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isPlacedDecor||(this.store.storeDecorTree(t.id),this.syncFromState(),this.selectBuildItem(null))}placeDecorItemFromCatalog(e){let t=this.getBuildSpecs(),i=this.airshipDockMeta||{x:-7.1,z:-12.1},n=Rs[e]?.radius||1.05,r=(h,u)=>{let d=Math.atan2(u,h),p=this._islandScaleFn?this._islandScaleFn(d):1,f=Math.max(4,14.2*p-n*.45);if(Math.hypot(h,u)>f||Math.hypot(h-i.x,u-i.z)<n+2.4)return!1;for(let g of Object.values(t)){if(!g.visible()||!g.group)continue;let m=(n+g.radius)*.88;if(Math.hypot(h-g.group.position.x,u-g.group.position.z)<m)return!1}return!0},a=0,o=0,c=r(0,0);if(!c)e:for(let h=1.6;h<=12;h+=1.2){let u=Math.max(8,Math.round(2*Math.PI*h/1.4));for(let d=0;d<u;d++){let p=d/u*Math.PI*2,f=Math.round(Math.cos(p)*h*100)/100,g=Math.round(Math.sin(p)*h*100)/100;if(r(f,g)){a=f,o=g,c=!0;break e}}}if(!c)return this.store.toast("\u26A0\uFE0F \u5CF6\u4E0A\u66AB\u7121\u7A7A\u4F4D\u53EF\u653E\u7F6E\u64FA\u8A2D"),null;let l=this.store.placeDecorTree(e,a,o,0);return!l||!l.uid?null:(this.syncFromState(),this.selectBuildItem(l.uid),l.uid)}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,i){let n=this.getBuildSpecs(),r=t,a=i,o=null;if(e.pairGroup){let c=1.05;for(let l of Object.values(n)){if(l.id===e.id||!l.visible()||!l.group||l.pairGroup!==e.pairGroup)continue;let h=l.group.position.x,u=l.group.position.z,d=e.snapStepX||e.radius+l.radius,p=e.snapStepZ||e.radius+l.radius;if(Math.hypot(t-h,i-u)>Math.max(d,p)+1.6)continue;let f=l.group.rotation.y,g=Math.cos(f),m=Math.sin(f),x=[[h+d*g,u-d*m],[h-d*g,u+d*m],[h+p*m,u+p*g],[h-p*m,u-p*g]];for(let[v,y]of x){let E=Math.hypot(t-v,i-y);E<c&&(c=E,r=v,a=y,o=f)}}}if(o===null)for(let c of Object.values(n))c.id===e.id||!c.visible()||!c.group||e.pairGroup&&c.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-c.group.position.x,i-c.group.position.z)>6.5||(Math.abs(r-c.group.position.x)<.32&&(r=c.group.position.x),Math.abs(a-c.group.position.z)<.32&&(a=c.group.position.z));return{x:r,z:a,snappedRot:o}}isBuildSpotValid(e,t,i){let n=this.getBuildSpecs(),r=n[e];if(!r)return!1;let a=Math.atan2(i,t),o=this._islandScaleFn?this._islandScaleFn(a):1,c=Math.max(4,14.2*o-r.radius*.45);if(Math.hypot(t,i)>c)return!1;for(let h of Object.values(n)){if(h.id===e||!h.visible()||!h.group)continue;let u=r.pairGroup&&h.pairGroup===r.pairGroup?.78:.88,d=(r.radius+h.radius)*u;if(Math.hypot(t-h.group.position.x,i-h.group.position.z)<d)return!1}let l=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-l.x,i-l.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),i=this.store?.camp?.campLayout||{},n={};Object.values(t).forEach(r=>{if(!r.group)return;let a=Math.round(r.group.position.x*100)/100,o=Math.round(r.group.position.z*100)/100,c=Math.round(r.group.rotation.y*1e3)/1e3;if(r.isPlacedDecor){this.store.updateDecorTreeTransform(r.id,a,o,c);return}let l=r.isTree&&(r.id===e||!r.group.visible||!!(i[r.id]?.removed&&!r.group.visible));n[r.id]={x:a,z:o,rot:c,...l?{removed:!0}:{}}}),this.store.saveCampLayout(n)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let i=new or(.88,1,36);i.rotateX(-Math.PI/2);let n=new Nt({color:3003583,side:Hi,transparent:!0,opacity:.9});this.buildHighlightMesh=new w(i,n),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this.festivalGroup&&(Yi(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,i=new P;this.canvas.addEventListener("pointerdown",n=>{if(e=n.clientX,t=n.clientY,this.mode!=="build")return;let r=this.canvas.getBoundingClientRect();this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let o=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(c=>c.object.userData.buildId)?.object.userData.buildId||null;if(o){this.buildSelectedId!==o&&this.selectBuildItem(o);let c=this.getBuildSpecs()[o];c&&c.group&&(this.buildDragging=!0,this.buildDragLastValid={x:c.group.position.x,z:c.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",n=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,i))return;let a=this.getBuildSpecs()[this.buildSelectedId];if(!a||!a.group)return;let o=Math.atan2(i.z,i.x),c=this._islandScaleFn?this._islandScaleFn(o):1,l=Math.max(4,14.2*c-a.radius*.45),h=Math.hypot(i.x,i.z),u=h>l?i.x/h*l:i.x,d=h>l?i.z/h*l:i.z,p=this._applyBuildSnap(a,u,d),f=p.x,g=p.z,m=this.getGrassHeight?this.getGrassHeight(f,g):0;if(a.group.position.set(f,m,g),p.snappedRot!==null&&Math.abs(a.group.rotation.y-p.snappedRot)>.001&&(a.group.rotation.y=p.snappedRot,this.callbacks.onBuildSelect)){let v=(Math.round((p.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:a.id,label:a.label,isTree:!!a.isTree,rotDeg:v})}if(a.zoneId){let v=gn.find(y=>y.id===a.zoneId);v&&v.pos.set(f,m,g)}a.id==="campfire"&&this.fireLight&&this.fireLight.position.set(f,m+1.2,g);let x=this.isBuildSpotValid(a.id,f,g);this._updateBuildHighlight(x)}),this.canvas.addEventListener("pointerup",n=>{if(this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let o=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),o&&o.group){if(!this.isBuildSpotValid(o.id,o.group.position.x,o.group.position.z)&&this.buildDragLastValid){let l=this.buildDragLastValid.x,h=this.buildDragLastValid.z,u=this.getGrassHeight?this.getGrassHeight(l,h):0;if(o.group.position.set(l,u,h),o.zoneId){let d=gn.find(p=>p.id===o.zoneId);d&&d.pos.set(l,u,h)}o.id==="campfire"&&this.fireLight&&this.fireLight.position.set(l,u+1.2,h),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(n.clientX-e,n.clientY-t)<=8){let o=this.canvas.getBoundingClientRect();this.pointer.x=(n.clientX-o.left)/o.width*2-1,this.pointer.y=-((n.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let l=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(h=>h.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(l)}return}if(Math.hypot(n.clientX-e,n.clientY-t)>8)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let o=this.raycaster.intersectObjects(this.tentHitMeshes,!0);o.length>0&&o[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(o[0].object.userData.tentObj);return}let a=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);a.length>0&&a[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(a[0].object.userData.zoneId)})}_updateAnimations(e){if(this.flameParts.forEach((i,n)=>{let r=.86+Math.sin(this.elapsed*(8.5+n*2.4)+n*1.3)*.18,a=.94+Math.cos(this.elapsed*(6+n*1.9)+n)*.08;i.scale.set(a,r,a),i.rotation.x=Math.sin(this.elapsed*(4.5+n)+n)*.09}),this.flameSparks&&this.flameSparks.forEach(i=>{let n=(this.elapsed*.9+i.userData.phase)%1.4;i.position.y=.45+n*.95,i.position.x=i.userData.baseX+Math.sin(this.elapsed*5+i.userData.phase)*.08,i.position.z=i.userData.baseZ+Math.cos(this.elapsed*4.5+i.userData.phase)*.08;let r=Math.max(.05,1-n/1.4);i.scale.setScalar(r)}),Ne.water&&(Ne.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(i=>{i.group.rotation.z=Math.sin(this.elapsed*2.1+i.phase)*i.amp,i.group.rotation.x=Math.cos(this.elapsed*1.6+i.phase*.7)*(i.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(i=>{i.position.y=i.userData.baseY+Math.sin(this.elapsed*.75+i.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(i=>{i.mesh.rotation.y+=e*i.speed}),this.festivalPoints&&this.festivalPoints.geometry){let i=this.festivalPoints.geometry.getAttribute("position"),{mode:n,speeds:r,count:a}=this.festivalPoints.userData;for(let o=0;o<a;o++){let c=i.getX(o),l=i.getY(o),h=r[o]||1;n==="rise"?(l+=e*h,l>14&&(l=-1)):(l-=e*h,l<-2&&(l=16)),c+=Math.sin(this.elapsed*.9+o*.7)*e*.25,i.setXY(o,c,l)}i.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(i=>{i.position.y+=e*i.userData.speed,i.position.x=i.userData.baseX+Math.sin(this.elapsed*.7+i.userData.phase)*.45,i.position.y>16&&(i.position.y=.5)}),this.airshipMesh){let i=this.airshipBaseY||2.6;this.airshipMesh.position.y=i+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(i=>{i.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((i,n)=>{i.rotation.y+=e*(.4+n%2*.2)}),this.clouds.forEach(i=>{i.userData.angle+=i.userData.speed*e,i.position.x=Math.cos(i.userData.angle)*i.userData.dist,i.position.z=Math.sin(i.userData.angle)*i.userData.dist}),this.eggsGroup.children.forEach((i,n)=>{i.rotation.z=Math.sin(this.elapsed*(i.userData.wobble||1.5)+n)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((i,n)=>{i.rotation.z=Math.sin(this.elapsed*(i.userData.wobble||1.5)+n)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((i,n)=>{let r=i.bounds||t,a=r.maxX-r.minX,o=r.maxZ-r.minZ;if(i.wait-=e,i.wait<=0){let f=i.mesh.position.x,g=i.mesh.position.z;for(let m=0;m<14;m++){let x=r.minX+Math.random()*a,v=r.minZ+Math.random()*o;if(i.nestCenter&&Math.hypot(x-i.nestCenter[0],v-i.nestCenter[1])<.85+i.radius)continue;let y=!0;for(let E=0;E<this.animalActors.length;E++){if(E===n)continue;let M=this.animalActors[E];if(M.group!==i.group)continue;let _=i.radius+M.radius+.22;if(Math.hypot(x-M.mesh.position.x,v-M.mesh.position.z)<_||Math.hypot(x-M.target.x,v-M.target.z)<_){y=!1;break}}if(y){f=x,g=v;break}}i.target.set(f,.08,g),i.wait=2.4+Math.random()*3.2}let c=i.target.x-i.mesh.position.x,l=i.target.z-i.mesh.position.z,h=Math.hypot(c,l),{headGroup:u,tail:d,statusSprite:p}=i.mesh.userData;if(h>.12){let f=Math.min(h,e*.78);i.mesh.position.x+=c/h*f,i.mesh.position.z+=l/h*f;let m=Math.atan2(c,l)-i.mesh.rotation.y;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;i.mesh.rotation.y+=m*Math.min(1,e*8),i.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7+n))*.06,u&&(u.rotation.x=Math.sin(this.elapsed*7+n)*.08,u.rotation.y=0)}else{i.mesh.position.y=.08;let f=this.elapsed*2.4+n*1.7;if(u)if(i.animalId==="chicken"||i.animalId==="duck"){let g=Math.max(0,Math.sin(f*2.2));u.rotation.x=g>.55?(g-.55)*1.35:0,u.rotation.y=Math.sin(f*.7)*.18}else i.animalId==="pig"?(u.rotation.x=.25+Math.max(0,Math.sin(f*1.8))*.3,u.rotation.y=Math.sin(f*3.1)*.16):(u.rotation.x=Math.max(0,Math.sin(f*.9))*.42,u.rotation.y=Math.sin(f*.5)*.12)}d&&(i.animalId==="cow"||i.animalId==="sheep"||i.animalId==="pig")&&(d.rotation.z=Math.sin(this.elapsed*5.2+n*2.1)*.32),p&&(p.position.y=1.15+Math.sin(this.elapsed*3.4+n)*.06)});for(let i=0;i<this.animalActors.length;i++)for(let n=i+1;n<this.animalActors.length;n++){let r=this.animalActors[i],a=this.animalActors[n];if(r.group!==a.group)continue;let o=a.mesh.position.x-r.mesh.position.x,c=a.mesh.position.z-r.mesh.position.z,l=Math.hypot(o,c),h=r.radius+a.radius+.16;if(l<h){l<.001&&(o=1,c=0,l=1);let u=(h-l)*.5,d=o/l,p=c/l;r.mesh.position.x-=d*u,r.mesh.position.z-=p*u,a.mesh.position.x+=d*u,a.mesh.position.z+=p*u,(Math.hypot(r.target.x-a.mesh.position.x,r.target.z-a.mesh.position.z)<h||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(a.target.x-r.mesh.position.x,a.target.z-r.mesh.position.z)<h||Math.hypot(a.target.x-a.mesh.position.x,a.target.z-a.mesh.position.z)<.35)&&(a.target.set(a.mesh.position.x,.08,a.mesh.position.z),a.wait=Math.max(a.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(i=>{let n=i.bounds||t;if(i.mesh.position.x=Et.clamp(i.mesh.position.x,n.minX,n.maxX),i.mesh.position.z=Et.clamp(i.mesh.position.z,n.minZ,n.maxZ),i.nestCenter){let r=i.mesh.position.x-i.nestCenter[0],a=i.mesh.position.z-i.nestCenter[1],o=Math.hypot(r,a),c=.8+i.radius;o<c&&o>.001&&(i.mesh.position.x=i.nestCenter[0]+r/o*c,i.mesh.position.z=i.nestCenter[1]+a/o*c)}i.target.x=Et.clamp(i.target.x,n.minX,n.maxX),i.target.z=Et.clamp(i.target.z,n.minZ,n.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;gn.forEach(i=>{let n=this.zoneLabels[i.id];if(!n)return;let r=new P(i.pos.x,i.labelY??2.2,i.pos.z).project(this.camera);if(r.z>1)n.style.opacity="0",n.style.pointerEvents="none";else{let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*t;n.style.opacity="1",n.style.pointerEvents="auto",n.style.transform=`translate(-50%, -50%) translate(${a}px, ${o}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());if(!(this._contextLost||document.visibilityState==="hidden")){if(this.elapsed+=e,this._updateAnimations(e),this.tentCtrl&&this.tentCtrl.update(e,this.elapsed),this.controls){if(this.mode!=="tent"){let t=this.controls.target.x,i=this.controls.target.z,n=Et.clamp(t,-11,11),r=Et.clamp(i,-11,11);(n!==t||r!==i)&&(this.camera.position.x+=n-t,this.camera.position.z+=r-i,this.controls.target.x=n,this.controls.target.z=r),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}}};var Ya={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_chk" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="65%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#eab308"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="42" rx="12" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M20 35 V40 M18 40 H22 M27 35 V40 M25 40 H29" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M22 12 Q24 6.5 27 10.5 Q30 6.5 31 12" fill="#f97316" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10 24 Q9 19 14 21 Q17 12 27 12 Q36 12 36 22 Q36 35 23 36 Q12 36 10 24 Z" fill="url(#ic_chk)" stroke="#854d0e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M35 20 L41 22 L35.5 25 Z" fill="#fb923c" stroke="#9a3412" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M17 24 Q22 22 25 27 Q21 31 16 28 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="30" cy="19.5" r="2.1" fill="#1e293b"/>
    <circle cx="30.7" cy="18.8" r="0.75" fill="#fff"/>
    <ellipse cx="27.5" cy="23" rx="2.2" ry="1.2" fill="#fb7185" opacity="0.65"/>
  </svg>`,egg_duck:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_dck" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="65%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#eab308"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="42" rx="13" ry="2.6" fill="#000" opacity="0.22"/>
    <path d="M21 35 V40 M18 40 H23 M28 35 V40 M26 40 H31" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M9 24 Q7 18 13 21 Q16 20 19 22 Q20 11 29 11 Q36 11 36 19 Q36 24 33 26 Q35 35 22 36 Q11 36 9 24 Z" fill="url(#ic_dck)" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="38" cy="20" rx="4.8" ry="2.5" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M16 25 Q22 23 25 28 Q21 32 16 29 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="30.5" cy="16.5" r="2" fill="#1e293b"/>
    <circle cx="31.2" cy="15.8" r="0.75" fill="#fff"/>
    <ellipse cx="28" cy="20" rx="2.1" ry="1.2" fill="#fb7185" opacity="0.6"/>
  </svg>`,egg_pig:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pig" cx="45%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#fce7f3"/>
        <stop offset="55%" stop-color="#f9a8d4"/>
        <stop offset="100%" stop-color="#f472b6"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41.5" rx="14" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M9 22 Q5 19 8 17 Q11 16 9 20" stroke="#db2777" stroke-width="2" stroke-linecap="round" fill="none"/>
    <rect x="13" y="32" width="4.2" height="7" rx="2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <rect x="20" y="33" width="4.2" height="6.5" rx="2" fill="#ec4899" stroke="#9d174d" stroke-width="1.6"/>
    <rect x="28" y="32" width="4.2" height="7" rx="2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <path d="M27 14 L29 8 L34 13 Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" stroke-linejoin="round"/>
    <ellipse cx="23.5" cy="25.5" rx="14" ry="10.5" fill="url(#ic_pig)" stroke="#9d174d" stroke-width="2"/>
    <circle cx="31.5" cy="22.5" r="8.5" fill="url(#ic_pig)" stroke="#9d174d" stroke-width="2"/>
    <ellipse cx="39.5" cy="24.5" rx="3.4" ry="4.4" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
    <circle cx="39.8" cy="23.5" r="1" fill="#831843"/>
    <circle cx="39.8" cy="25.8" r="1" fill="#831843"/>
    <circle cx="32.5" cy="20" r="2" fill="#1e293b"/>
    <circle cx="33.2" cy="19.3" r="0.7" fill="#fff"/>
    <ellipse cx="29.5" cy="23.8" rx="2.1" ry="1.2" fill="#fb7185" opacity="0.65"/>
  </svg>`,egg_sheep:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="14" ry="2.8" fill="#000" opacity="0.22"/>
    <rect x="13" y="32" width="4" height="7" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="20" y="33" width="4" height="6.5" rx="2" fill="#334155" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="28" y="32" width="4" height="7" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
    <path d="M9 24 Q7 17 14 15 Q18 10 25 13 Q32 11 35 18 Q39 23 34 29 Q29 35 21 34 Q13 35 10 29 Q7 27 9 24 Z" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="34.5" cy="23" rx="6.8" ry="6.2" fill="#f3d8bc" stroke="#78350f" stroke-width="1.8"/>
    <ellipse cx="29.5" cy="22" rx="3.4" ry="2" transform="rotate(-35 29.5 22)" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
    <path d="M30 16.5 Q34 13.5 38 17 Q35 19.5 31 18.5 Z" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
    <circle cx="35.5" cy="22" r="1.85" fill="#1e293b"/>
    <circle cx="36.1" cy="21.3" r="0.65" fill="#fff"/>
    <ellipse cx="33" cy="25" rx="1.8" ry="1" fill="#fb7185" opacity="0.6"/>
  </svg>`,egg_cow:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="14.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M9 22 Q5 26 7 31" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <circle cx="7" cy="31.5" r="1.8" fill="#334155"/>
    <rect x="12" y="32" width="4.2" height="7" rx="1.8" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <rect x="19" y="33" width="4.2" height="6.5" rx="1.8" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <rect x="28" y="32" width="4.2" height="7" rx="1.8" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <ellipse cx="22.5" cy="25.5" rx="13.5" ry="10" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <path d="M14 19 Q21 17 20 24 Q15 26 12 22 Z" fill="#334155"/>
    <path d="M23 28 Q27 26 28 31 Q24 33 21 30 Z" fill="#334155"/>
    <path d="M29 14 Q28 9 32 11.5" fill="#fde68a" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M36 14 Q39 9 35 12" fill="#fde68a" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="33" cy="21" r="7.8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="26.5" cy="18.5" rx="3.2" ry="1.8" transform="rotate(-25 26.5 18.5)" fill="#334155"/>
    <ellipse cx="37.5" cy="24.5" rx="4.8" ry="3.8" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>
    <circle cx="36.5" cy="24.5" r="1" fill="#9d174d"/>
    <circle cx="39.2" cy="24.5" r="1" fill="#9d174d"/>
    <circle cx="33.5" cy="19" r="1.9" fill="#0f172a"/>
    <circle cx="34.1" cy="18.3" r="0.65" fill="#fff"/>
  </svg>`,crop_sweet_potato:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_sp" x1="15%" y1="20%" x2="85%" y2="85%">
        <stop offset="0%" stop-color="#db2777"/>
        <stop offset="55%" stop-color="#9d174d"/>
        <stop offset="100%" stop-color="#500724"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="39.5" rx="12" ry="3" fill="#000" opacity="0.22"/>
    <path d="M29 17 Q34 8 41 11 Q38 17 31 19" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M25 18 Q25 10 31 9 Q31 15 27 19" fill="#4ade80" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>
    <ellipse cx="23" cy="27" rx="14.5" ry="9" transform="rotate(-22 23 27)" fill="url(#ic_sp)" stroke="#500724" stroke-width="2"/>
    <ellipse cx="20.5" cy="24" rx="7" ry="2.6" transform="rotate(-22 20.5 24)" fill="#f472b6" opacity="0.45"/>
    <circle cx="15" cy="30" r="1" fill="#fde047" opacity="0.7"/>
    <circle cx="29" cy="26" r="1" fill="#fde047" opacity="0.7"/>
  </svg>`,crop_corn:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_crn" x1="25%" y1="15%" x2="75%" y2="85%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="60%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#ca8a04"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="41.5" rx="10" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="22.5" rx="8.2" ry="14.5" fill="url(#ic_crn)" stroke="#854d0e" stroke-width="2"/>
    <path d="M18 15 H30 M16.8 20 H31.2 M16.8 25 H31.2 M18 30 H30" stroke="#ca8a04" stroke-width="1.4"/>
    <path d="M21 10 V34 M27 10 V34" stroke="#ca8a04" stroke-width="1.2" opacity="0.65"/>
    <ellipse cx="20.5" cy="17" rx="2" ry="6" fill="#fff" opacity="0.35"/>
    <path d="M14 23 Q12 38 24 41.5 Q19 33 18 24 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M34 23 Q36 38 24 41.5 Q29 33 30 24 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,crop_tomato:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_tom" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#fca5a5"/>
        <stop offset="35%" stop-color="#ef4444"/>
        <stop offset="100%" stop-color="#991b1b"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="12.5" ry="3" fill="#000" opacity="0.22"/>
    <circle cx="24" cy="27" r="13.5" fill="url(#ic_tom)" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="18.5" cy="21" rx="4.2" ry="2.2" transform="rotate(-30 18.5 21)" fill="#fff" opacity="0.55"/>
    <path d="M24 14 L18.5 8.5 L24 10.5 L29.5 8.5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16 15.5 Q24 12.5 32 15.5" stroke="#15803d" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,crop_strawberry:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_str" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fda4af"/>
        <stop offset="40%" stop-color="#f43f5e"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="41" rx="10" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M12 20 Q12 13 24 14 Q36 13 36 20 Q35 34 24 40 Q13 34 12 20 Z" fill="url(#ic_str)" stroke="#881337" stroke-width="2"/>
    <ellipse cx="18" cy="20" rx="3" ry="1.8" transform="rotate(-25 18 20)" fill="#fff" opacity="0.42"/>
    <path d="M15.5 14 L24 8 L32.5 14 L24 16.5 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="19" cy="23.5" r="1.25" fill="#fde047"/>
    <circle cx="25" cy="21.5" r="1.25" fill="#fde047"/>
    <circle cx="29.5" cy="25.5" r="1.25" fill="#fde047"/>
    <circle cx="21.5" cy="29.5" r="1.25" fill="#fde047"/>
    <circle cx="26.5" cy="32.5" r="1.25" fill="#fde047"/>
  </svg>`,crop_pumpkin:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="ic_pmp" x1="20%" y1="15%" x2="80%" y2="85%">
        <stop offset="0%" stop-color="#fdba74"/>
        <stop offset="45%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </linearGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <path d="M23 16 Q24 8.5 30 9.5" stroke="#15803d" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="16.5" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="31.5" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="8.2" ry="12" fill="url(#ic_pmp)" stroke="#7c2d12" stroke-width="1.8"/>
    <ellipse cx="22" cy="22" rx="2.4" ry="4.5" fill="#fff" opacity="0.32"/>
  </svg>`,meat_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M15 28 L8.5 34.5" stroke="#fef3c7" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="8" cy="35" r="3.2" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
    <path d="M14 28 Q12 15 24 14 Q35 13 35 23.5 Q35 32.5 23 32.5 Z" fill="#fb923c" stroke="#7c2d12" stroke-width="2"/>
    <ellipse cx="25" cy="20" rx="5.5" ry="2.5" transform="rotate(-15 25 20)" fill="#fed7aa" opacity="0.6"/>
  </svg>`,meat_duck:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M14 30 L8.5 35.5" stroke="#fef3c7" stroke-width="4.8" stroke-linecap="round"/>
    <circle cx="8" cy="36" r="2.8" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
    <ellipse cx="26" cy="23.5" rx="12.5" ry="9.5" transform="rotate(-18 26 23.5)" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="27.5" cy="21" rx="6" ry="3" transform="rotate(-18 27.5 21)" fill="#fca5a5" opacity="0.5"/>
  </svg>`,meat_pig:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="25" rx="14.5" ry="11" fill="#fb7185" stroke="#881337" stroke-width="2"/>
    <ellipse cx="24" cy="25" rx="10" ry="7" fill="#fecdd3"/>
    <circle cx="22" cy="25" r="3" fill="#fef3c7" stroke="#881337" stroke-width="1.4"/>
    <path d="M16 18 Q24 16 32 18" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
  </svg>`,meat_sheep:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="12.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M13 33 L9 37" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="26" cy="24" rx="13" ry="10.5" transform="rotate(-14 26 24)" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <path d="M18 22 Q25 18 33 21" stroke="#fecdd3" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,meat_cow:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13.5" ry="2.8" fill="#000" opacity="0.22"/>
    <path d="M10 25 Q10 14 25 14 Q38 14 38 24 Q38 35 23 35 Q10 35 10 25 Z" fill="#b91c1c" stroke="#450a0a" stroke-width="2"/>
    <path d="M15 20 Q22 23 28 19 M18 28 Q26 26 32 29" stroke="#fecdd3" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="20" cy="23" r="2.2" fill="#fef3c7"/>
  </svg>`,prod_egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pe1" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#fffbeb"/>
        <stop offset="65%" stop-color="#fde68a"/>
        <stop offset="100%" stop-color="#d97706"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="11" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="15" fill="url(#ic_pe1)" stroke="#92400e" stroke-width="2"/>
    <ellipse cx="19" cy="19" rx="3.2" ry="5.5" transform="rotate(-15 19 19)" fill="#fff" opacity="0.65"/>
  </svg>`,prod_egg_duck:`<svg viewBox="0 0 48 48" fill="none">
    <defs>
      <radialGradient id="ic_pe2" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#ecfeff"/>
        <stop offset="65%" stop-color="#a5f3fc"/>
        <stop offset="100%" stop-color="#0891b2"/>
      </radialGradient>
    </defs>
    <ellipse cx="24" cy="40.5" rx="11" ry="2.8" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="15" fill="url(#ic_pe2)" stroke="#155e75" stroke-width="2"/>
    <ellipse cx="19" cy="19" rx="3.2" ry="5.5" transform="rotate(-15 19 19)" fill="#fff" opacity="0.65"/>
  </svg>`,prod_wool:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <circle cx="24" cy="25" r="13.5" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <path d="M13 20 Q24 15 35 20 M12 26 Q24 22 36 26 M15 32 Q24 29 33 32" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    <path d="M32 34 Q38 36 40 31" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,prod_milk:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="9" ry="2.5" fill="#000" opacity="0.22"/>
    <path d="M18 11 H30 L32 19 V38 A3 3 0 0 1 29 41 H19 A3 3 0 0 1 16 38 V19 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
    <rect x="17" y="7" width="14" height="5" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
    <rect x="16.5" y="23" width="15" height="9" fill="#0ea5e9"/>
    <path d="M19 27.5 H29" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_roasted_sweet_potato:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="27" rx="13" ry="7.5" transform="rotate(-12 24 27)" fill="#9d174d" stroke="#500724" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="7" ry="4.2" transform="rotate(-12 24 26)" fill="#facc15"/>
    <path d="M18 14 Q16 10 19 7 M26 13 Q24 9 27 6" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  </svg>`,dish_butter_corn:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="13" ry="6.5" fill="#facc15" stroke="#a16207" stroke-width="1.8"/>
    <path d="M15 24 H33 M15 28 H33" stroke="#ca8a04" stroke-width="1.2"/>
    <rect x="20" y="19" width="8" height="5" rx="1.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>
  </svg>`,dish_grilled_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M14 29 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="25" cy="25" rx="11.5" ry="8" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
    <path d="M19 22 L23 27 M25 21 L29 26" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="32" cy="28" r="2.2" fill="#22c55e"/>
  </svg>`,dish_omelet:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="33" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="27" rx="12.5" ry="7.5" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
    <path d="M16 25 Q24 29 32 25" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="22" cy="24" r="1.4" fill="#22c55e"/>
    <circle cx="27" cy="24.5" r="1.4" fill="#22c55e"/>
  </svg>`,dish_tomato_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
    <path d="M19 24 Q24 26 29 23" stroke="#fef3c7" stroke-width="2" stroke-linecap="round"/>
    <path d="M19 14 Q17 10 20 7 M27 13 Q25 9 28 6" stroke="#fca5a5" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_salted_duck_egg:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="15" ry="5.5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="18" cy="27" rx="7.5" ry="6.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
    <circle cx="18" cy="27" r="3.6" fill="#f97316"/>
    <ellipse cx="30" cy="27" rx="7.5" ry="6.5" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
    <circle cx="30" cy="27" r="3.6" fill="#f97316"/>
  </svg>`,dish_strawberry_jam:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41" rx="10" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="14" y="16" width="20" height="23" rx="5" fill="#f43f5e" stroke="#881337" stroke-width="2"/>
    <rect x="15" y="10" width="18" height="6" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <rect x="17" y="23" width="14" height="9" rx="2" fill="#fff1f2"/>
    <circle cx="24" cy="27.5" r="2.8" fill="#e11d48"/>
  </svg>`,dish_strawberry_milk:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="41.5" rx="9" ry="2.5" fill="#000" opacity="0.22"/>
    <path d="M17 16 H31 L29 40 H19 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2" stroke-linejoin="round"/>
    <path d="M26 16 L31 7" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="22" cy="14" r="3.2" fill="#f43f5e" stroke="#881337" stroke-width="1.2"/>
  </svg>`,dish_pumpkin_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#f97316" stroke="#9a3412" stroke-width="1.6"/>
    <circle cx="24" cy="24" r="2.4" fill="#fef08a"/>
    <path d="M20 14 Q18 10 21 7 M28 13 Q26 9 29 6" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_creamy_pumpkin_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>
    <path d="M18 24 Q24 21 30 24 Q24 27 18 24 Z" fill="#fffbeb"/>
    <circle cx="24" cy="24" r="1.5" fill="#22c55e"/>
  </svg>`,dish_roast_duck:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="8" fill="#b45309" stroke="#451a03" stroke-width="1.8"/>
    <ellipse cx="22" cy="23" rx="6" ry="2.5" fill="#fbbf24" opacity="0.45"/>
    <circle cx="33" cy="29" r="2.2" fill="#22c55e"/>
  </svg>`,dish_smoked_bacon:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M12 27 Q18 21 24 25 Q30 29 36 23" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/>
    <path d="M12 27 Q18 21 24 25 Q30 29 36 23" stroke="#fecdd3" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_roast_lamb:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M14 29 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="25" cy="25" rx="12" ry="8" fill="#9a3412" stroke="#431407" stroke-width="1.8"/>
    <path d="M21 22 H29" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>
  </svg>`,dish_charcoal_steak:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="24" cy="26" rx="12.5" ry="7.5" fill="#7f1d1d" stroke="#450a0a" stroke-width="1.8"/>
    <path d="M17 23 L22 29 M23 22 L28 28 M29 23 L32 27" stroke="#450a0a" stroke-width="2" stroke-linecap="round"/>
    <rect x="21" y="21" width="6" height="4" rx="1" fill="#fde047"/>
  </svg>`,dish_chicken_corn_soup:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M10 24 H38 Q37 38 24 38 Q11 38 10 24 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="24" cy="24" rx="14" ry="5" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
    <circle cx="20" cy="24" r="1.6" fill="#f97316"/>
    <circle cx="26" cy="23.5" r="1.6" fill="#f97316"/>
    <circle cx="24" cy="25.5" r="1.4" fill="#22c55e"/>
  </svg>`,dish_pumpkin_pork:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="15" ry="3" fill="#000" opacity="0.22"/>
    <ellipse cx="24" cy="34" rx="16" ry="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <ellipse cx="20" cy="26" rx="7" ry="6" fill="#f97316" stroke="#9a3412" stroke-width="1.6"/>
    <ellipse cx="29" cy="27" rx="7" ry="5.5" fill="#e11d48" stroke="#881337" stroke-width="1.6"/>
  </svg>`,dish_beef_tomato_stew:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="40" rx="13" ry="3" fill="#000" opacity="0.22"/>
    <path d="M9 22 H39 Q38 38 24 38 Q10 38 9 22 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <ellipse cx="24" cy="22" rx="14.5" ry="5.5" fill="#991b1b" stroke="#450a0a" stroke-width="1.6"/>
    <rect x="16" y="20" width="5" height="4" rx="1" fill="#78350f"/>
    <rect x="25" y="21" width="5" height="4" rx="1" fill="#78350f"/>
    <circle cx="22" cy="22" r="2.2" fill="#ef4444"/>
    <circle cx="29" cy="20.5" r="1.6" fill="#22c55e"/>
  </svg>`};function ef(s){return`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${s.replace(/<svg[^>]*>|<\/svg>/g,"").replace(/id="ic_/g,'id="seed_ic_').replace(/url\(#ic_/g,"url(#seed_ic_")}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`}function ot(s,e="\u{1F4E6}",t=""){let i=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(Ya[s])return`<span class="${i}">${Ya[s]}</span>`;if(s.startsWith("seed_")){let n="crop_"+s.slice(5);if(Ya[n])return`<span class="${i}">${ef(Ya[n])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var be=s=>document.getElementById(s),oe=new Er,yt=null,Yt=null,yn="buy";var As="campfire",gr=null;function Zi(s){let e=be("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(Zi._t),Zi._t=setTimeout(()=>e.classList.remove("show"),2600))}oe.onToast(Zi);function md(){be("hudCoins").textContent=oe.coins.toLocaleString(),be("hudName").textContent=oe.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(oe.camp.bag).reduce((o,c)=>o+(Number(c)||0),0);be("hudBagCount").textContent=String(s);let e=be("hudFriendBadge");if(e){let o=Number(oe.unreadSocial||0);e.textContent=o>9?"9+":String(o),e.style.display=o>0?"inline-block":"none"}let t=be("hudRadarCount");if(t){let o=Number(oe.onlineCount||0);t.textContent=o>0?`${o}\u4EBA`:"\u5728\u7DDA"}let i=new Date,n=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,r=be("btnDailyClaim");if(r){let o=oe.lastClaimDate===n;r.textContent=o?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${o?"done":"ready"}`}let a=be("btnReliefClaim");if(a){let o=oe.coins<50;a.textContent=o?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",a.className=`hud-mini-btn ${o?"relief-ready":"done"}`}}function zn(){Za();let s=be("feedPromptBackdrop"),e=be("feedPromptBody");s&&s.classList.remove("active"),e&&(e.innerHTML="")}function yr(){zn(),Yt=null,be("modalBackdrop").classList.remove("active"),be("modalBody").innerHTML="",Za()}var gd=0;function Ji(s,e,t){gd=Date.now(),Yt={type:s,title:e,renderFn:t},be("modalTitle").textContent=typeof e=="function"?e():e,be("modalBackdrop").classList.add("active"),t()}function vn(){Yt&&typeof Yt.renderFn=="function"&&(typeof Yt.title=="function"&&(be("modalTitle").textContent=Yt.title()),Yt.renderFn())}var pr="sweet_potato";function tf(){Ji("farm",()=>oe.hasSecondFarm()?`${oe.hasGreenhouse()&&oe.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${oe.getUnlockedPlotCount()} \u683C\uFF09`:oe.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=oe.getUnlockedPlotCount(),t=oe.hasGreenhouse(),i=oe.hasSecondFarm(),n=Date.now(),r=be("modalBody"),a=Object.values(It).map(h=>{let u=oe.getTotalItemCount(`seed_${h.id}`),d=h.seedPrice===0?"\u514D\u8CBB\u7121\u9650":u>0?`\u5EAB\u5B58 ${u}`:`\u{1F4B0}${h.seedPrice.toLocaleString()}`,p=t?h.growSec*.65:h.growSec;return`
          <button type="button" class="seed-pill ${pr===h.id?"active":""}" data-crop="${h.id}">
            <div class="seed-pill-icon">${ot(`seed_${h.id}`,h.icon,"plot")}</div>
            <span class="seed-pill-name">${h.name}</span>
            <small class="seed-pill-meta">${Ht(p)} \xB7 ${d}</small>
          </button>
        `}).join(""),o=(h,u)=>{if(!oe.isPlotUnlocked(u))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!h.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${u}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${u+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let d=It[h.cropId],p=oe.getPlotProgress(h,n);return p.state==="ready"?`
          <button type="button" class="plot-card ready" data-harvest="${u}">
            <div class="plot-icon">${ot(`crop_${d.id}`,d.icon,"plot")}</div>
            <div class="plot-title">${d.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
          </button>
        `:`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${u}">
          <div class="plot-icon">${ot(`crop_${d.id}`,d.icon,"plot")}</div>
          <div class="plot-title">${d.name}</div>
          <div class="mini-bar"><span data-plot-bar="${u}" style="width:${Math.round(p.pct*100)}%"></span></div>
          <small data-plot-rem="${u}">${Ht(p.remSec)}</small>
          ${h.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${u}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},c=oe.camp.plots.slice(0,12).map((h,u)=>o(h,u)).join(""),l=i?oe.camp.plots.slice(12,24).map((h,u)=>o(h,u+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${a}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${It[pr].name}\u300D</button>
      </div>
      ${i?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${oe.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${c}</div>
      ${i?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${oe.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${l}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(h=>{h.onclick=()=>{pr=h.dataset.crop,vn()}}),r.querySelectorAll("[data-plant]").forEach(h=>{h.onclick=()=>oe.plantPlot(Number(h.dataset.plant),pr)}),r.querySelectorAll("[data-water]").forEach(h=>{h.onclick=()=>oe.waterPlot(Number(h.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(h=>{h.onclick=()=>oe.harvestPlot(Number(h.dataset.harvest))}),be("btnHarvestAll").onclick=()=>oe.harvestAllReady(),be("btnPlantAll").onclick=()=>{let h=0;for(let u=0;u<24;u++)if(oe.isPlotUnlocked(u)&&!oe.camp.plots[u].cropId)if(oe.plantPlot(u,pr))h++;else break;h===0&&Zi("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}var fr="pine";function nf(){Ji("forest",()=>`\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08${oe.getUnlockedForestCount()}/9 \u683C\uFF09`,()=>{let s=be("modalBody"),e=Date.now(),t=oe.camp.bag||{},i=Object.values(_t).map(a=>{let o=fr===a.id?"active":"",c=t[`seedling_${a.id}`]||0,l=c>0?`\u{1F392}\xD7${c}`:`\u{1F4B0}${ai(a.seedPrice)}`;return`
          <button type="button" class="seed-pill ${o}" data-ftree="${a.id}">
            <div class="seed-pill-icon">${ot(`seedling_${a.id}`,a.icon,"lg")}</div>
            <div class="seed-pill-name">${a.name}</div>
            <div class="seed-pill-meta">${Ht(a.growSec)} \xB7 ${l}</div>
          </button>
        `}).join(""),n=(a,o)=>{if(!oe.isForestPlotUnlocked(o))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u6797\u5834\u64F4\u5EFA\u89E3\u9396</small></div>';if(!a||!a.treeId)return`
          <button type="button" class="plot-card empty" data-fplant="${o}">
            <div style="font-size:22px;">\u{1F331}</div>
            <div class="plot-title">\u7A7A\u6797\u5730</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let c=_t[a.treeId]||_t.pine,l=oe.getForestProgress(a,e);return l.state==="ready"?`
          <div class="plot-card ready">
            <div style="font-size:24px;">${ot(`decor_${c.id}`,c.icon,"md")}</div>
            <div class="plot-title">${c.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${o}">\u{1FA93} \u780D\u4F10</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${o}">\u{1F332} \u79FB\u690D</button>
            </div>
          </div>
        `:`
        <div class="plot-card growing">
          <div style="font-size:22px;">${ot(`seedling_${c.id}`,c.icon,"md")}</div>
          <div class="plot-title">${c.name}</div>
          <div class="mini-bar"><span data-forest-bar="${o}" style="width:${Math.round(l.pct*100)}%"></span></div>
          <small data-forest-rem="${o}">${Ht(l.remSec)}</small>
          ${a.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-fwater="${o}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},r=(oe.camp.forestPlots||[]).map((a,o)=>n(a,o)).join("");s.innerHTML=`
      <div class="panel-tip">\u7A2E\u690D\u6A39\u82D7\u4E26\u7B49\u5F85\u719F\u6210\uFF0C\u53EF\u9078\u64C7 <b>\u{1FA93} \u780D\u4F10\u6210\u6728\u6750</b> \u6216 <b>\u{1F332} \u79FB\u690D\u6210\u5CF6\u5DBC\u88DD\u98FE\u6A39</b>\uFF01</div>
      <div class="seed-picker">${i}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnChopAllForest">\u{1FA93} \u4E00\u9375\u780D\u4F10</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">\u{1F332} \u5168\u7A2E\u300C${_t[fr].name}\u300D</button>
        <button type="button" class="btn-primary" id="btnOpenCraftFromForest">\u{1F528} \u88FD\u4F5C\u5BB6\u5177</button>
      </div>
      <div class="plots-grid">${r}</div>
    `,s.querySelectorAll("[data-ftree]").forEach(a=>{a.onclick=()=>{fr=a.dataset.ftree,vn()}}),s.querySelectorAll("[data-fplant]").forEach(a=>{a.onclick=()=>oe.plantTree(Number(a.dataset.fplant),fr)}),s.querySelectorAll("[data-fwater]").forEach(a=>{a.onclick=()=>oe.waterForestPlot(Number(a.dataset.fwater))}),s.querySelectorAll("[data-fchop]").forEach(a=>{a.onclick=()=>oe.chopForestPlot(Number(a.dataset.fchop))}),s.querySelectorAll("[data-ftrans]").forEach(a=>{a.onclick=()=>oe.transplantForestPlot(Number(a.dataset.ftrans))}),be("btnChopAllForest").onclick=()=>oe.chopAllForestReady(),be("btnPlantAllForest").onclick=()=>{let a=0;for(let o=0;o<9;o++)if(oe.isForestPlotUnlocked(o)&&!oe.camp.forestPlots[o]?.treeId)if(oe.plantTree(o,fr))a++;else break;a===0&&Zi("\u{1F332} \u76EE\u524D\u6C92\u6709\u7A7A\u6797\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")},be("btnOpenCraftFromForest").onclick=()=>yd()})}function yd(){Ji("craft","\u{1F528} \u6728\u5DE5\u8207\u7E54\u5E03\u574A",()=>{let s=be("modalBody"),e=Xn.map(t=>{let i=oe.canCraftFurniture(t),n=oe.getTotalItemCount(t.id),r=Object.entries(t.ingredients).map(([a,o])=>{let c=Ge[a]||{name:a,icon:"\u{1F4E6}"},l=oe.getTotalItemCount(a);return`<span class="${l>=o?"ing-ok":"ing-miss"}">${c.icon}${c.name} ${l}/${o}</span>`}).join(" \xB7 ");return`
        <div class="shop-card">
          <div class="card-top-badges">
            <span class="badge-own">\u6301\u6709 x${n}</span>
            <span class="badge-price">\u53EF\u8CE3 \u{1F4B0}${ai(t.sellPrice)}</span>
          </div>
          <div class="card-mid">
            <div class="card-icon">${ot(t.id,t.icon)}</div>
            <div class="card-name">${t.name}</div>
            <div class="card-sub">${r}</div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-act btn-buy" data-craft="${t.id}" ${i?"":"disabled"}>\u{1F528} \u88FD\u4F5C</button>
          </div>
        </div>
      `}).join("");s.innerHTML=`
      <div class="panel-tip">\u4F7F\u7528\u6797\u5834<b>\u6728\u6750</b>\u8207\u7267\u5834<b>\u7F8A\u6BDB</b>\u6253\u9020\u624B\u5DE5\u5BB6\u5177\uFF0C\u5B8C\u6210\u5F8C\u53EF\u64FA\u5728<b>\u71DF\u5730\u5CF6\u4E0A</b>\u6216<b>\u5E33\u7BF7\u5167\u90E8</b>\uFF01</div>
      <div class="shop-card-grid">${e}</div>
    `,s.querySelectorAll("[data-craft]").forEach(t=>{t.onclick=()=>oe.craftFurniture(t.dataset.craft)})})}function Za(){gr&&gr.raf&&cancelAnimationFrame(gr.raf),gr=null}function sf(s){Za();let e=Wn.find(c=>c.id===s);if(!e||!oe.canCook(e)){oe.cookRecipe(s,!1);return}let t=be("feedPromptBackdrop"),i=be("feedPromptBody");if(!t||!i){oe.cookRecipe(s,!1);return}be("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}`,i.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,t.classList.add("active");let n=performance.now(),r={pos:0,raf:0};gr=r;let a=c=>{r.pos=(Math.sin((c-n)/1e3*1.45*Math.PI)+1)/2;let l=be("fireCursor");l&&(l.style.left=`${r.pos*100}%`),r.raf=requestAnimationFrame(a)};r.raf=requestAnimationFrame(a);let o=be("btnCancelFire");o&&(o.onclick=zn),be("btnHitFire").onclick=()=>{let c=r.pos>=.38&&r.pos<=.62;zn(),oe.cookRecipe(s,c)}}function rf(){oe.hasUpgrade("kitchen")||(As="campfire"),Ji("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=be("modalBody"),e=oe.hasUpgrade("kitchen"),t=Wn.filter(n=>n.station===As);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${As==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${As==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${As==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${Qi.find(n=>n.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(n=>{let r=Object.entries(n.ingredients).map(([o,c])=>`<span class="${oe.getTotalItemCount(o)>=c?"ok":"lack"}">${ot(o,Ge[o].icon,"xs")} ${Ge[o].name} ${oe.getTotalItemCount(o)}/${c}</span>`).join(" \uFF0B "),a=oe.canCook(n);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${ot(n.id,n.icon,"sm")} ${n.name} <span class="price-tag">\u8CE3 \u{1F4B0}${n.sellPrice}</span></div>
                  <div class="recipe-desc">${n.desc}</div>
                  <div class="recipe-ing">${r}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${n.id}" ${a?"":"disabled"}>\u4E00\u9375\u505A</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${n.id}" ${a?"":"disabled"}>\u{1F525}\u6293\u706B\u5019</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `,s.querySelectorAll("[data-st]").forEach(n=>{n.onclick=()=>{As=n.dataset.st,Za(),vn()}});let i=be("btnQuickUnlockKitchen");i&&(i.onclick=()=>oe.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(n=>{n.onclick=()=>oe.cookRecipe(n.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(n=>{n.onclick=()=>sf(n.dataset.fire)})})}var mr=1;function af(){Ji("animals",()=>oe.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${oe.getPenCapacity()} \u96BB\uFF09`:oe.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=be("modalBody"),t=Date.now(),i=oe.hasSecondPen();i||(mr=1);let n=oe.hasNursery(),r=oe.hasNursery2(),a=oe.getPenSlotsUsed(1),o=oe.getPen1Capacity(),c=oe.getPenSlotsUsed(2),l=oe.getPen2Capacity(),h=Object.values(vt).map(d=>({a:d,count:oe.getTotalItemCount(`egg_${d.id}`)})).filter(d=>d.count>0),u=(d,p)=>{let f=oe.camp.animals.filter(v=>(v.pen||1)===d),g=oe.camp.incubators.filter(v=>(v.pen||1)===d),m=[...f.map(v=>({kind:"animal",item:v})),...g.map(v=>({kind:"egg",item:v}))],x=[];for(let v=0;v<9;v++)if(v<m.length){let y=m[v];if(y.kind==="egg"){let E=y.item,M=vt[E.animalId],_=oe.getEggProgress(E,t);x.push(`
              <div class="ranch-cell occupied ${_.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.eggName}</span>
                  <span class="ranch-cell-fav">${_.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${ot(`egg_${M.id}`,M.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${E.uid}" style="width:${Math.round(_.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${E.uid}">${_.ready?"\u2728\u53EF\u7834\u6BBC":Ht(_.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${E.uid}" ${_.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let E=y.item,M=vt[E.animalId],_=oe.getAnimalProgress(E,t),b=oe.getByproductProgress(E,t),I=Math.round((_.boost||0)*100),L=M.favCrop?It[M.favCrop]:null;x.push(`
              <div class="ranch-cell occupied ${_.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.name}</span>
                  ${E.fedCount>0?`<span class="ranch-cell-boost">\u26A1${I}%</span>`:L&&!_.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${L.name}">\u{1F496}${ot(`crop_${L.id}`,L.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${ot(`egg_${M.id}`,M.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${E.uid}" style="width:${Math.round(_.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${E.uid}">${_.ready?"\u2728\u53EF\u52A0\u5DE5":Ht(_.remSec)}</small>
                ${b?`<div class="mini-bar"><span data-prod-bar="${E.uid}" style="width:${Math.round(b.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${E.uid}">${b.ready?`\u2728${ot(b.byproduct.id,b.byproduct.icon,"xs")}\u53EF\u6536`:`${ot(b.byproduct.id,b.byproduct.icon,"xs")} ${Ht(b.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!_.ready&&E.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${E.uid}">\u{1F955}\u9935</button>`:""}
                  ${b?`<button type="button" class="btn-gold btn-xs" data-prod="${E.uid}" ${b.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${_.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${E.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else v<p?x.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):x.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${x.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${i?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${mr===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${a}/${o})</button>
              <button type="button" class="subtab ${mr===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${c}/${l})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${h.length>0?h.map(({a:d,count:p})=>`<button type="button" class="btn-secondary" data-incubate="${d.id}">${ot(`egg_${d.id}`,d.icon,"inline")} \u5B75\u5316 ${d.eggName}\uFF08\u6301\u6709 ${p}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${a}/${o}\uFF09${n?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${u(1,o)}
      ${i?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${c}/${l}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${u(2,l)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(d=>{d.onclick=()=>{mr=Number(d.dataset.pen),vn()}}),e.querySelectorAll("[data-incubate]").forEach(d=>{d.onclick=()=>oe.startIncubate(d.dataset.incubate,i?mr:1)}),e.querySelectorAll("[data-hatch]").forEach(d=>{d.onclick=()=>oe.hatchEgg(d.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(d=>{d.onclick=()=>of(d.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(d=>{d.onclick=()=>oe.collectByproduct(d.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(d=>{d.onclick=()=>oe.processAnimalToMeat(d.dataset.meat)})})}function of(s){let e=oe.camp.animals.find(h=>h.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),i=oe.getAnimalProgress(e,t);if(i.ready)return;let n=Object.values(It).filter(h=>oe.getTotalItemCount(`crop_${h.id}`)>0);if(n.length===0){oe.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=vt[e.animalId],a=Math.max(0,(t-e.bornAt)/1e3);be("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let o=be("feedPromptBody"),c=r.favCrop?It[r.favCrop]:null;o.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${c?`<b>${ot(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${ot(`crop_${c.id}`,c.icon,"xs")} ${c.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Ht(i.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${n.map(h=>{let u=oe.getTotalItemCount(`crop_${h.id}`),d=r.favCrop===h.id,p=d?Math.min(.9,(h.feedBoost||0)*1.5):h.feedBoost||0,f=Math.round(p*100),g=(e.pen===2?oe.hasNursery2():oe.hasNursery())?.65:1,m=r.growSec*g*Math.max(.1,1-p),x=Math.max(0,m-a),v=x<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Ht(x)}`;return`
            <div class="item-row">
              <div>
                <b>${ot(`crop_${h.id}`,h.icon,"inline")} ${h.name}</b> ${d?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${u} \xB7 \u50F9\u503C \u{1F4B0}${h.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${f}%</span> \xB7 \u9935\u98DF\u5F8C ${v}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${h.id}">\u9935\u98DF ${ot(`crop_${h.id}`,h.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,o.querySelectorAll("[data-feed-crop]").forEach(h=>{h.onclick=()=>{oe.feedAnimal(s,h.dataset.feedCrop),zn()}});let l=be("feedPromptCancel");l&&(l.onclick=zn),be("feedPromptBackdrop").classList.add("active")}var Fn={},Di=(s,e=99)=>Math.max(1,Math.min(e,Fn[s]||1)),ai=s=>Number(s||0).toLocaleString("en-US"),Cs="seeds";function lf(){Ji("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${ai(oe.coins)}`,()=>{let s=be("modalBody"),e="",t=[...Object.values(It).map(l=>({id:`seed_${l.id}`,icon:l.icon,name:l.seedName,price:l.seedPrice,desc:`\u719F\u6210 ${Ht(l.growSec)} \xB7 \u8CE3 \u{1F4B0}${ai(oe.getSellPriceWithBuff(l.sellPrice))}`})),...Object.values(_t).map(l=>({id:`seedling_${l.id}`,icon:l.icon,name:l.seedlingName,price:l.seedPrice,desc:`\u719F\u6210 ${Ht(l.growSec)} \xB7 \u7522 ${l.woodName}`}))],i=Object.values(vt).map(l=>({id:`egg_${l.id}`,icon:l.icon,name:l.eggName,price:l.eggPrice,desc:`\u5B75 ${Ht(l.hatchSec*(oe.hasNursery()?.65:1))} \xB7 \u7522 ${l.meatName}`})),n=xr.map(l=>({id:l.id,icon:l.icon,name:l.name,price:l.price,desc:l.desc})),r=Cs==="animals"?i:Cs==="furniture"?n:t,a=Object.entries(oe.camp.bag).filter(([l,h])=>h>0&&Ge[l]&&Ge[l].sellPrice>0).map(([l,h])=>({id:l,icon:Ge[l].icon,name:Ge[l].name,price:oe.getSellPriceWithBuff(Ge[l].sellPrice),maxQty:h}));if(yn==="buy")e=`
        <div class="subtabs" style="margin-bottom:10px;">
          <button type="button" class="subtab ${Cs==="seeds"?"active":""}" data-bcat="seeds">\u{1F331} \u7A2E\u5B50</button>
          <button type="button" class="subtab ${Cs==="animals"?"active":""}" data-bcat="animals">\u{1F95A} \u52D5\u7269</button>
          <button type="button" class="subtab ${Cs==="furniture"?"active":""}" data-bcat="furniture">\u{1F6CB}\uFE0F \u50A2\u4FF1</button>
        </div>
        <div class="shop-card-grid">
          ${r.map(l=>{let h=Di(l.id,99),u=l.price*h,d=oe.coins>=u;return`
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${l.price===0?"\u514D\u8CBB":`\u{1F4B0} ${ai(l.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon">${ot(l.id,l.icon)}</div>
                    <div class="card-name">${l.name}</div>
                    <div class="card-sub">${l.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${l.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                    <span class="qty-val" data-cqval="${l.id}">${h}</span>
                    <button type="button" class="qty-btn" data-cplus="${l.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${l.id}" ${d?"":"disabled"}>\u8CFC\u8CB7 ${u===0?"\u514D\u8CBB":`\u{1F4B0}${ai(u)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(yn==="sell"){let l=a.reduce((h,u)=>h+u.price*u.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${l>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${ai(l)} \u5E63\uFF09</button>
        </div>
        ${a.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${a.map(h=>{let u=Di(h.id,h.maxQty),d=h.price*u,p=h.price*h.maxQty;return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${h.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${ai(h.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon">${ot(h.id,h.icon)}</div>
                          <div class="card-name">${h.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${h.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${h.id}">${u}</span>
                          <button type="button" class="qty-btn" data-cplus="${h.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${h.id}">\u8CA9\u552E +${ai(d)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${h.id}">\u5168\u8CE3 +${ai(p)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${ic.map(l=>{let h=l.steps.map(_=>Qi.find(b=>b.id===_)).filter(Boolean),u=h.filter(_=>oe.hasUpgrade(_.id)).length,d=h.length,p=h.find(_=>!oe.hasUpgrade(_.id))||null,f=u>0?h[u-1]:null,g=d>1,m=p||f,v=(p&&p.requires?Array.isArray(p.requires)?p.requires:[p.requires]:[]).filter(_=>!oe.hasUpgrade(_)),y=v.length>0,E=v.map(_=>Qi.find(b=>b.id===_)?.name||_).join("\u3001"),M=Math.round(u/Math.max(1,d)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${m?m.icon:l.icon} ${g?l.name:m.name}</b>
                  ${g?`<span class="tag-boost">Lv.${u}/${d}</span>`:""}
                  ${g&&p?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${p.name}</b></div>`:""}
                  ${g&&!p&&f?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${f.name}</b></div>`:""}
                  ${y?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${E}</div>`:""}
                  <small>${m?m.desc:""}</small>
                  ${g?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${M}%"></span></div>`:""}
                </div>
                <button type="button" class="${p?"btn-gold":"btn-secondary"} btn-sm" ${p?`data-up="${p.id}"`:""} ${!p||y?"disabled":""}>
                  ${p?y?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${ai(p.price)}`:g?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${yn==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${yn==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${yn==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(l=>{l.onclick=()=>{yn=l.dataset.mtab,vn()}}),s.querySelectorAll("[data-bcat]").forEach(l=>{l.onclick=()=>{Cs=l.dataset.bcat,vn()}});let o=(l,h)=>{if(!l)return;let u=null,d=null,p=()=>{clearTimeout(u),clearInterval(d),u=null,d=null,window._activeShopHoldStop===p&&(window._activeShopHoldStop=null)};l.addEventListener("pointerdown",f=>{f.pointerType==="mouse"&&f.button!==0||(f.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=p,h(),u=setTimeout(()=>{d=setInterval(()=>{if(!l.isConnected){p();return}h()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(f=>l.addEventListener(f,p))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let l=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",l,!0),window.addEventListener("pointercancel",l,!0),window.addEventListener("blur",l),document.addEventListener("visibilitychange",l)}yn==="buy"?r.forEach(l=>{let h=s.querySelector(`[data-cminus="${l.id}"]`),u=s.querySelector(`[data-cplus="${l.id}"]`),d=s.querySelector(`[data-cbuy="${l.id}"]`),p=s.querySelector(`[data-cqval="${l.id}"]`),f=()=>{let g=Di(l.id,99),m=l.price*g;p&&(p.textContent=String(g)),d&&(d.textContent=`\u8CFC\u8CB7 ${m===0?"\u514D\u8CBB":`\u{1F4B0}${ai(m)}`}`,d.disabled=oe.coins<m)};o(h,()=>{Fn[l.id]=Math.max(1,Di(l.id,99)-1),f()}),o(u,()=>{Fn[l.id]=Math.min(99,Di(l.id,99)+1),f()}),d&&(d.onclick=()=>oe.buyItem(l.id,Di(l.id,99)))}):yn==="sell"&&a.forEach(l=>{let h=s.querySelector(`[data-cminus="${l.id}"]`),u=s.querySelector(`[data-cplus="${l.id}"]`),d=s.querySelector(`[data-csell="${l.id}"]`),p=s.querySelector(`[data-csellall="${l.id}"]`),f=s.querySelector(`[data-cqval="${l.id}"]`),g=()=>{let m=Di(l.id,l.maxQty);f&&(f.textContent=String(m)),d&&(d.textContent=`\u8CA9\u552E +${ai(l.price*m)}`)};o(h,()=>{Fn[l.id]=Math.max(1,Di(l.id,l.maxQty)-1),g()}),o(u,()=>{Fn[l.id]=Math.min(l.maxQty,Di(l.id,l.maxQty)+1),g()}),d&&(d.onclick=()=>{let m=Di(l.id,l.maxQty);Fn[l.id]=1,oe.sellItem(l.id,m)}),p&&(p.onclick=()=>{Fn[l.id]=1,oe.sellItem(l.id,l.maxQty)})});let c=be("btnSellAll");c&&(c.onclick=()=>oe.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(l=>{l.onclick=()=>oe.buyUpgrade(l.dataset.up)})})}function vd(){Ji("chest",()=>`\u{1F4E6} \u5E33\u7BF7\u5132\u7269\u7BB1\uFF08${oe.getTotalChestCount()} / ${oe.getChestCapacity()}\uFF09`,()=>{let s=be("modalBody"),e=Object.entries(oe.camp.bag).filter(([a,o])=>o>0&&Ge[a]),t=Object.entries(oe.camp.chest).filter(([a,o])=>o>0&&Ge[a]),i=oe.getTentAccumulatedIncome();s.innerHTML=`
      <div class="item-row" style="margin-bottom:10px;background:rgba(245,158,11,0.12);border-color:rgba(251,191,36,0.35);">
        <div style="flex:1;min-width:0;">
          <b>\u26FA Lv.${i.level} ${i.name}</b>
          <small style="display:block;">
            ${i.incomePerHour>0?`\u56FA\u5B9A\u6536\u76CA\uFF1A<b>+${i.incomePerHour} \u5E63/\u6642</b>\uFF08\u4E0A\u9650 ${i.maxCoins} \u5E63\uFF09\uFF5C\u5168\u7522\u7269\u552E\u50F9 <b>+${i.sellBonusPct}%</b>`:"\u76EE\u524D\u70BA\u57FA\u790E\u5E33\u7BF7\uFF1B\u524D\u5F80\u78BC\u982D\u5546\u5E97\u5347\u7D1A\u81F3 Lv.2 \u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\u8207\u552E\u50F9\u52A0\u6210\uFF01"}
          </small>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end;flex-shrink:0;">
          <button type="button" id="btnEnterTentDecor" class="btn-primary btn-sm">\u{1F6CB}\uFE0F \u9032\u5165\u5BA4\u5167\u88DD\u6F62</button>
          ${i.incomePerHour>0?`<button type="button" id="btnClaimTentIncome" class="btn-gold btn-sm" ${i.coins<=0?"disabled":""}>\u{1F4B0} \u9818\u53D6 ${i.coins} \u5E63</button>`:""}
        </div>
      </div>
      <div class="two-col">
        <div>
          <div class="section-head">\u{1F392} \u96A8\u8EAB\u80CC\u5305\uFF08\u9EDE\u64CA\u5B58\u5165\uFF09</div>
          <div class="card-list">
            ${e.length===0?'<div class="muted">\u80CC\u5305\u7A7A\u7A7A\u7684</div>':e.map(([a,o])=>`<div class="item-row"><span>${ot(a,Ge[a].icon,"sm")} ${Ge[a].name} x${o}</span><button type="button" class="btn-secondary btn-sm" data-put="${a}">\u5B58\u5165 \u2192</button></div>`).join("")}
          </div>
        </div>
        <div>
          <div class="section-head">\u{1F4E6} \u5132\u7269\u7BB1\uFF08\u9EDE\u64CA\u53D6\u51FA\uFF09</div>
          <div class="card-list">
            ${t.length===0?'<div class="muted">\u5132\u7269\u7BB1\u76EE\u524D\u6C92\u6709\u7269\u54C1</div>':t.map(([a,o])=>`<div class="item-row"><span>${ot(a,Ge[a].icon,"sm")} ${Ge[a].name} x${o}</span><button type="button" class="btn-primary btn-sm" data-take="${a}">\u2190 \u53D6\u51FA</button></div>`).join("")}
          </div>
        </div>
      </div>
    `;let n=be("btnEnterTentDecor");n&&(n.onclick=()=>{yr(),yt&&yt.setMode("tent")});let r=be("btnClaimTentIncome");r&&(r.onclick=()=>oe.claimTentIncome()),s.querySelectorAll("[data-put]").forEach(a=>{a.onclick=()=>oe.moveToChest(a.dataset.put,1)}),s.querySelectorAll("[data-take]").forEach(a=>{a.onclick=()=>oe.takeFromChest(a.dataset.take,1)})})}function cf(){Ji("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=be("modalBody"),e=Object.entries(oe.camp.bag).filter(([i,n])=>n>0&&Ge[i]),t=oe.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([i,n])=>`<div class="item-row"><span>${ot(i,Ge[i].icon,"sm")} <b>${Ge[i].name}</b> x${n}</span><span class="muted">${Ge[i].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${Ge[i].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function hf(){Ji("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=be("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
      <div class="airship-map-grid">
        ${e.map(t=>`
          <button type="button" class="airship-map-card${t.current?" is-current":""}" data-fly="${t.floor}">
            <div class="airship-map-thumb">
              <img src="${t.img}" alt="${t.name}" loading="eager" />
              ${t.current?'<span class="airship-current-pill">\u76EE\u524D\u6240\u5728</span>':""}
            </div>
            <div class="airship-map-title">${t.name}</div>
          </button>
        `).join("")}
      </div>
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let i=t.getAttribute("data-fly");if(yr(),i==="1F"){Zi("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}oe.flyToFloor(i)}})})}function df(s){s==="tent"?vd():s==="farm"?tf():s==="forest"?nf():s==="campfire"?rf():s==="animals"?af():s==="merchant"?lf():s==="airship"&&hf()}window.addEventListener("DOMContentLoaded",()=>{yt=new qa(be("campCanvas"),be("worldLabels"),oe,{onZoneInteract:df,onTentObjectClick:d=>{d==="chest"&&vd()},onBuildSelect:d=>{let p=be("campBuildSelBar"),f=be("campBuildSelTitle"),g=be("btnBuildRotate"),m=be("btnBuildStore"),x=be("btnBuildChop"),v=be("campBuildRotSlider"),y=be("campBuildRotDeg");p&&p.classList.toggle("show",!!d),g&&g.classList.toggle("show",!!d),m&&(m.style.display=d&&d.isPlacedDecor?"":"none"),x&&(x.style.display=d&&(d.isTree||d.isPlacedDecor&&!d.isPlacedFurn)?"":"none"),f&&(f.textContent=d?d.label:""),d&&(v&&(v.value=String(d.rotDeg||0)),y&&(y.textContent=`${d.rotDeg||0}\xB0`))}}),md(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(d=>{let p=new Image;p.decoding="async",p.src=d,typeof p.decode=="function"&&p.decode().catch(()=>{})})},500);let s=()=>{let d=be("campBuildCatalog");if(!d)return;let p=oe.camp.bag||{},f=Object.entries(p).filter(([v,y])=>y>0&&(Ge[v]?.category==="decor_tree"||Ge[v]?.category==="craft_furn"||Ge[v]?.category==="shop_furn")).map(([v,y])=>({id:v,qty:y,item:Ge[v]})),g=`
      <button type="button" class="tent-furn-chip" id="btnBuildOpenCraft">
        <span>\u{1F528}</span><small>\u88FD\u4F5C\u5BB6\u5177</small>
      </button>
    `,m=f.length===0?'<span class="tent-furn-empty">\u{1F332} \u6797\u5834\u79FB\u690D\u88DD\u98FE\u6A39\u6216\u88FD\u4F5C\u5BB6\u5177\u5373\u53EF\u64FA\u653E</span>':f.map(({id:v,qty:y,item:E})=>`
            <button type="button" class="tent-furn-chip" data-place-decor="${v}">
              <span class="chip-icon">${ot(v,E.icon,"sm")}</span>
              <span>${E.name} \xD7${y}</span>
            </button>
          `).join("");d.innerHTML=g+m;let x=be("btnBuildOpenCraft");x&&(x.onclick=()=>yd()),d.querySelectorAll("[data-place-decor]").forEach(v=>{v.onclick=()=>{yt.placeDecorItemFromCatalog(v.dataset.placeDecor),s()}})},e=d=>{let p=be("campBuildRotSlider"),f=be("campBuildRotDeg");p&&document.activeElement!==p&&(p.value=String(d)),f&&(f.textContent=`${d}\xB0`)};be("btnBuildMode").onclick=()=>{yr(),document.body.classList.add("in-build"),be("campBuildOverlay").classList.add("show"),yt.setBuildMode(!0),s(),Zi("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},be("btnBuildDone").onclick=()=>{yt.setBuildMode(!1),document.body.classList.remove("in-build"),be("campBuildOverlay").classList.remove("show"),Zi("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")},be("btnBuildReset").onclick=()=>{yt.resetCampLayout()},be("btnBuildRotate").onclick=()=>e(yt.rotateSelectedBuildItem()),be("btnBuildRotateBar").onclick=()=>e(yt.rotateSelectedBuildItem());let t=be("campBuildRotSlider");t&&(t.addEventListener("pointerdown",d=>d.stopPropagation()),t.addEventListener("input",()=>e(yt.setSelectedBuildRotationDeg(t.value,!1))),t.addEventListener("change",()=>e(yt.setSelectedBuildRotationDeg(t.value,!0))));let i=be("btnBuildStore");i&&(i.onclick=()=>{yt.storeSelectedBuildItem(),s()}),be("btnBuildChop").onclick=()=>{yt.removeSelectedBuildItem()},be("btnBuildDeselect").onclick=()=>yt.selectBuildItem(null);let n=be("btnToggleCamMode"),r=be("controlHint");n&&(n.onclick=()=>{let d=yt.camGestureMode==="rotate"?"pan":"rotate";yt.setCamGestureMode(d);let p=d==="rotate";n.textContent=p?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",n.classList.toggle("active",p),r&&(r.textContent=p?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let a=be("btnResetCam");a&&(a.onclick=()=>{yt.resetCampCamera(),Zi("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),be("btnOpenAccount").onclick=()=>oe.openHubModal("player"),be("btnDailyClaim").onclick=()=>oe.claimDaily(),be("btnReliefClaim").onclick=()=>oe.claimRelief(),be("btnOpenFriends").onclick=()=>oe.openHubModal("friends"),be("btnOpenRadar").onclick=()=>oe.openHubModal("radar"),be("btnOpenBag").onclick=()=>cf(),be("modalClose").onclick=yr;let o=!1;be("modalBackdrop").addEventListener("pointerdown",d=>{o=d.target===be("modalBackdrop")}),be("modalBackdrop").addEventListener("click",d=>{o&&d.target===be("modalBackdrop")&&Date.now()-gd>250&&yr(),o=!1}),be("feedPromptClose").onclick=zn;let c=!1;be("feedPromptBackdrop").addEventListener("pointerdown",d=>{c=d.target===be("feedPromptBackdrop")}),be("feedPromptBackdrop").addEventListener("click",d=>{c&&d.target===be("feedPromptBackdrop")&&zn(),c=!1});let l=d=>{if(!d)return;let p=null;d._suppressNativeClickUntil=0,d.addEventListener("pointerdown",f=>{if(f.pointerType==="mouse"&&f.button!==0)return;let g=f.target&&f.target.closest?f.target.closest("button:not(:disabled)"):null;if(!g||g.dataset.hold||!d.contains(g)){p=null;return}p={id:f.pointerId,x:f.clientX,y:f.clientY,at:Date.now()}}),d.addEventListener("pointercancel",()=>{p=null}),d.addEventListener("pointerup",f=>{if(!p||p.id!==f.pointerId)return;let g=f.clientX-p.x,m=f.clientY-p.y,x=Date.now()-p.at;if(p=null,Math.hypot(g,m)>14||x>600)return;let v=document.elementFromPoint(f.clientX,f.clientY)||f.target,y=v&&v.closest?v.closest("button:not(:disabled)"):null;!y||!d.contains(y)||(d._suppressNativeClickUntil=Date.now()+350,y.click())}),d.addEventListener("click",f=>{f.isTrusted&&Date.now()<(d._suppressNativeClickUntil||0)&&(f.preventDefault(),f.stopImmediatePropagation(),d._suppressNativeClickUntil=0)},!0)};l(be("modalBody")),l(be("feedPromptBody"));let h=0;oe.onChange(()=>{md(),yt&&(yt.applySkyMode(oe.skyMode),h||(h=requestAnimationFrame(()=>{h=0,yt&&yt.syncFromState()}))),vn(),be("campBuildOverlay")?.classList.contains("show")&&s()});let u="";setInterval(()=>{let d=Date.now(),p=oe.camp.plots.filter(y=>oe.isPlotUnlocked(y.index)&&y.cropId&&oe.getPlotProgress(y,d).state==="ready").map(y=>y.index),f=(oe.camp.forestPlots||[]).filter(y=>oe.isForestPlotUnlocked(y.index)&&y.treeId&&oe.getForestProgress(y,d).state==="ready").map(y=>y.index),g=oe.camp.incubators.filter(y=>oe.getEggProgress(y,d).ready).map(y=>y.uid),m=oe.camp.animals.filter(y=>oe.getAnimalProgress(y,d).ready).map(y=>y.uid),x=oe.camp.animals.filter(y=>oe.getByproductProgress(y,d)?.ready).map(y=>y.uid),v=`${p.join(",")}|${f.join(",")}|${g.join(",")}|${m.join(",")}|${x.join(",")}`;if(v!==u&&(u=v,yt&&yt.syncFromState(),Yt&&["farm","forest","animals"].includes(Yt.type))){vn();return}if(Yt&&Yt.type==="farm")for(let y=0;y<24;y++){if(!oe.isPlotUnlocked(y))continue;let E=oe.camp.plots[y];if(!E||!E.cropId)continue;let M=oe.getPlotProgress(E,d),_=document.querySelector(`[data-plot-bar="${y}"]`),b=document.querySelector(`[data-plot-rem="${y}"]`);_&&(_.style.width=`${Math.round(M.pct*100)}%`),b&&(b.textContent=Ht(M.remSec))}else if(Yt&&Yt.type==="forest")for(let y=0;y<9;y++){if(!oe.isForestPlotUnlocked(y))continue;let E=(oe.camp.forestPlots||[])[y];if(!E||!E.treeId)continue;let M=oe.getForestProgress(E,d),_=document.querySelector(`[data-forest-bar="${y}"]`),b=document.querySelector(`[data-forest-rem="${y}"]`);_&&(_.style.width=`${Math.round(M.pct*100)}%`),b&&(b.textContent=Ht(M.remSec))}else Yt&&Yt.type==="animals"&&(oe.camp.incubators.forEach(y=>{let E=oe.getEggProgress(y,d),M=document.querySelector(`[data-egg-bar="${y.uid}"]`),_=document.querySelector(`[data-egg-rem="${y.uid}"]`);M&&(M.style.width=`${Math.round(E.pct*100)}%`),_&&!E.ready&&(_.textContent=Ht(E.remSec))}),oe.camp.animals.forEach(y=>{let E=oe.getAnimalProgress(y,d),M=document.querySelector(`[data-ani-bar="${y.uid}"]`),_=document.querySelector(`[data-ani-rem="${y.uid}"]`);M&&(M.style.width=`${Math.round(E.pct*100)}%`),_&&!E.ready&&(_.textContent=Ht(E.remSec));let b=oe.getByproductProgress(y,d);if(b){let I=document.querySelector(`[data-prod-bar="${y.uid}"]`),L=document.querySelector(`[data-prod-rem="${y.uid}"]`);I&&(I.style.width=`${Math.round(b.pct*100)}%`),L&&!b.ready&&(L.innerHTML=`${ot(b.byproduct.id,b.byproduct.icon,"xs")} ${Ht(b.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
