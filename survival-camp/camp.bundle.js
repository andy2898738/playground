(()=>{var pr=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],It={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},_t={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Vn=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],Mt={pine:{id:"pine",name:"\u677E\u6A39",seedlingName:"\u677E\u6A39\u82D7",icon:"\u{1F332}",seedPrice:12,growSec:720,woodId:"wood_pine",woodName:"\u677E\u6728\u539F\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_pine",decorName:"\u88DD\u98FE\u677E\u6A39",sellPrice:12},oak:{id:"oak",name:"\u6A61\u6A39",seedlingName:"\u6A61\u6A39\u82D7",icon:"\u{1F333}",seedPrice:35,growSec:2100,woodId:"wood_oak",woodName:"\u6A61\u6728\u539A\u677F",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_oak",decorName:"\u88DD\u98FE\u6A61\u6A39",sellPrice:35},sakura:{id:"sakura",name:"\u6AFB\u82B1\u6A39",seedlingName:"\u6AFB\u82B1\u6A39\u82D7",icon:"\u{1F338}",seedPrice:80,growSec:5400,woodId:"wood_sakura",woodName:"\u73CD\u7A00\u6AFB\u6728",woodIcon:"\u{1FAB5}",woodQty:2,decorId:"decor_sakura",decorName:"\u88DD\u98FE\u6AFB\u82B1\u6A39",sellPrice:75}},Ve={};Object.values(It).forEach(s=>{Ve[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},Ve[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(Mt).forEach(s=>{Ve[`seedling_${s.id}`]={id:`seedling_${s.id}`,name:s.seedlingName,icon:`${s.icon}\u{1F331}`,category:"seedling",treeId:s.id,buyPrice:s.seedPrice,sellPrice:0},Ve[s.woodId]={id:s.woodId,name:s.woodName,icon:s.woodIcon,category:"wood",treeId:s.id,sellPrice:s.sellPrice},Ve[s.decorId]={id:s.decorId,name:s.decorName,icon:s.icon,category:"decor_tree",treeId:s.id,sellPrice:s.sellPrice*2}});Object.values(_t).forEach(s=>{Ve[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},Ve[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&(Ve[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Vn.forEach(s=>{Ve[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var Ji=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"forest_6",name:"\u64F4\u5EFA\u6797\u5834\uFF084 \u2192 6 \u683C\uFF09",icon:"\u{1F332}",price:600,desc:"\u64F4\u5927\u5CF6\u5DBC\u6797\u5834\u9762\u7A4D\uFF0C\u540C\u6642\u683D\u7A2E\u6700\u591A 6 \u68F5\u6A39\u6728\u3002"},{id:"forest_9",name:"\u6649\u7D1A\u5927\u578B\u6797\u5834\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F333}",price:1500,requires:"forest_6",desc:"\u5C07\u6797\u5834\u64F4\u5EFA\u81F3 9 \u683C\u6EFF\u7DE8\uFF0C\u7A69\u5B9A\u7522\u51FA\u5927\u91CF\u9AD8\u7D1A\u6728\u6750\u8207\u88DD\u98FE\u6A39\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],ql=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"forest_group",name:"\u5CF6\u5DBC\u6797\u5834\u64F4\u5EFA",icon:"\u{1F332}",steps:["forest_6","forest_9"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function Dt(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),i=Math.floor(e%3600/60),n=e%60;return t>0?`${t}\u6642${i>0?i+"\u5206":""}`:i>0?`${i}\u5206${n>0&&i<5?n+"\u79D2":""}`:`${n}\u79D2`}var xd="tower_camp_v3_";function Zl(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),forestPlots:Array.from({length:9},(s,e)=>({index:e,treeId:null,plantedAt:0,watered:!1})),placedDecors:[],incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function Yl(s){let e=Zl();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(o,l)=>{let c=Array.isArray(s.plots)&&s.plots[l]?s.plots[l]:null;return{index:l,cropId:c&&It[c.cropId]?c.cropId:null,plantedAt:c&&Number(c.plantedAt)||0,watered:!!(c&&c.watered)}}),i=Array.from({length:9},(o,l)=>{let c=Array.isArray(s.forestPlots)&&s.forestPlots[l]?s.forestPlots[l]:null;return{index:l,treeId:c&&Mt[c.treeId]?c.treeId:null,plantedAt:c&&Number(c.plantedAt)||0,watered:!!(c&&c.watered)}}),n=Array.isArray(s.placedDecors)?s.placedDecors.filter(o=>o&&typeof o=="object"&&o.uid&&Mt[o.treeId]).map(o=>({uid:String(o.uid),itemId:String(o.itemId||Mt[o.treeId].decorId),treeId:String(o.treeId),x:Number(o.x)||0,z:Number(o.z)||0,rot:Number(o.rot)||0})):[],r=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),a=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(o=>pr.some(l=>l.id===o)):[...e.placedFurniture];return{version:3,ownedFurniture:[...r],placedFurniture:a,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,forestPlots:i,placedDecors:n,incubators:Array.isArray(s.incubators)?s.incubators.filter(o=>o&&_t[o.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(o=>o&&_t[o.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?s.tentLayout:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,updatedAt:Number(s.updatedAt)||0}}var fr=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=Zl(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${xd}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=Yl(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||i!==n;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let a=t.playerData||{};if(Number.isFinite(Number(a.coins))&&(this.coins=Math.max(0,Math.round(Number(a.coins)))),a.nickname&&(this.nickname=String(a.nickname)),typeof a.lastClaimDate=="string"&&(this.lastClaimDate=a.lastClaimDate),Array.isArray(a.logs)&&(this.logs=a.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&(r&&this._loadLocalFallback(),a.camp)){let l=Yl(a.camp),c=Number(this.camp&&this.camp.updatedAt)||0,h=Number(l.updatedAt)||0;c===0||h>=c?this.camp=l:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let i={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[i,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let i=Math.round(this.coins+e);return i<0?!1:(this.coins=i,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let i=Number(this.camp.lastTentClaimAt)||e,n=Math.min(t.maxHours,Math.max(0,(e-i)/36e5));return{coins:Math.floor(n*t.incomePerHour),hours:n,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let i=this.camp.bag[e]||0,n=Math.min(i,t),r=t-n;return n>0&&this.addItem("bag",e,-n),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,i=1){let n=e==="chest"?this.camp.chest:this.camp.bag;n[t]=(n[t]||0)+i,n[t]<=0&&delete n[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let n=(OUTFIT_SLOTS[e]||[]).find(a=>a.id===t);if(!n)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<n.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n.price} \u5E63`),!1;this.mutateCoins(-n.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${n.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${n.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${n.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=pr.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let n=this.camp.placedFurniture.indexOf(e);return n>=0?(this.camp.placedFurniture.splice(n,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let i=It[e.cropId],n=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;n&&(r*=.65),e.watered&&(r*=.8);let a=i.growSec*r,o=Math.max(0,(t-e.plantedAt)/1e3),l=Math.min(1,o/a);return{state:l>=1?"ready":"growing",pct:l,remSec:Math.max(0,a-o)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let i=this.camp.plots[e],n=It[t];if(!i||!n||i.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(n.seedPrice!==0)if(this.coins>=n.seedPrice)this.mutateCoins(-n.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${n.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${n.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return i.cropId=t,i.plantedAt=Date.now(),i.watered=!1,this.persist(`\u7A2E\u690D ${n.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${n.icon} ${n.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let i=It[t.cropId];return this.addItem("bag",`crop_${i.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${i.name}`),this.toast(`\u{1F389} \u6536\u6210 ${i.icon} ${i.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let i=0;i<24;i++){if(!this.isPlotUnlocked(i))continue;let n=this.camp.plots[i];n.cropId&&this.getPlotProgress(n,t).state==="ready"&&(this.addItem("bag",`crop_${It[n.cropId].id}`,1),n.cropId=null,n.plantedAt=0,n.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,i])=>this.getTotalItemCount(t)>=i)}cookRecipe(e,t=!1){let i=Vn.find(n=>n.id===e);if(!i)return!1;if(i.station==="kitchen"&&!this.hasUpgrade("kitchen")){let n=Ji.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${n} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(i))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(i.ingredients).forEach(([n,r])=>this.consumeItem(n,r)),this.addItem("bag",i.id,1),this.camp.stats.cookedDishes+=1,t){let n=Math.max(5,Math.round(i.sellPrice*.25));this.mutateCoins(n,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${i.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${i.icon} ${i.name}\uFF0C\u984D\u5916\u7372\u5F97 +${n} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${i.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${i.icon} ${i.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=i=>(i.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let i=_t[e];if(!i)return!1;let n=t===2?2:t===1?1:null;if(n||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?n=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?n=2:n=1),n===2&&!this.hasSecondPen())return!1;let r=n===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(n)>=r)return this.toast(`\u{1F3E1} \u7B2C${n===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let a=`egg_${e}`;return this.getTotalItemCount(a)<=0?!1:(this.consumeItem(a,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:n,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${i.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${i.eggName} \u653E\u9032\u7B2C${n===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let i=_t[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,a=i.hatchSec*r,o=Math.max(0,(t-e.startAt)/1e3),l=Math.min(1,o/a);return{ready:l>=1,pct:l,remSec:Math.max(0,a-o)}}hatchEgg(e){let t=this.camp.incubators.findIndex(a=>a.uid===e);if(t<0)return!1;let i=this.camp.incubators[t];if(!this.getEggProgress(i).ready)return!1;let n=_t[i.animalId],r=i.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:i.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${n.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${n.animalIcon} ${n.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let i=_t[e.animalId],n=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,a=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n>0?Math.max(.1,1-n):1,l=i.growSec*a*o,c=Math.max(0,(t-e.bornAt)/1e3),h=Math.min(1,c/l);return{ready:h>=1,pct:h,remSec:Math.max(0,l-c),boost:n,effectiveGrowSec:l}}feedAnimal(e,t=null){let i=this.camp.animals.find(p=>p.uid===e);if(!i||i.fedCount>0||this.getAnimalProgress(i).ready)return!1;let n=null;if(t){let p=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(p)>0&&Ve[p]?.category==="crop"&&(n=p)}else n=Object.keys(Ve).find(p=>p.startsWith("crop_")&&Ve[p]?.category==="crop"&&this.getTotalItemCount(p)>0);if(!n)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=_t[i.animalId],a=It[Ve[n].cropId],o=a?.feedBoost??.5,l=!!(a&&r?.favCrop===a.id),c=l?Math.min(.9,o*1.5):o,h=Math.round(c*100);return this.consumeItem(n,1),i.fedCount=1,i.fedCropId=a?.id||null,i.fedBoost=c,i.fedFav=l,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${a?a.name:Ve[n].name}`),this.toast(l?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${a.icon}${a.name} \u6210\u9577\u52A0\u901F ${h}%\uFF01`:`${a?a.icon:"\u{1F955}"} \u9935\u98DF ${Ve[n].name}\uFF08\u50F9\u503C ${a?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${h}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let i=_t[e.animalId];if(!i?.byproduct)return null;let n=this.getAnimalProgress(e,t);if(!n.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+n.effectiveGrowSec*1e3,a=Math.max(0,(t-r)/1e3),o=Math.min(1,a/i.byproduct.intervalSec);return{ready:o>=1,pct:o,remSec:Math.max(0,i.byproduct.intervalSec-a),byproduct:i.byproduct}}collectByproduct(e){let t=this.camp.animals.find(n=>n.uid===e);if(!t)return!1;let i=this.getByproductProgress(t);return!i||!i.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",i.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${i.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${i.byproduct.icon} ${i.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let i=this.camp.animals[t];if(!this.getAnimalProgress(i).ready)return!1;let n=_t[i.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",n.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${n.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${n.meatIcon} ${n.meatName} x1\uFF01`),!0}buyItem(e,t=1){let i=Ve[e];if(!i||typeof i.buyPrice!="number")return!1;let n=i.buyPrice*t;return n>0&&this.coins<n?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n} \u5E63`),!1):(n>0&&this.mutateCoins(-n,`\u8CFC\u8CB7 ${i.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${i.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${i.icon} ${i.name} x${t}`),!0)}sellItem(e,t=1){let i=Ve[e],n=this.camp.bag[e]||0;if(!i||!i.sellPrice||n<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(i.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${i.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${i.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([i,n])=>{let r=Ve[i];!r||!r.sellPrice||n<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",i,-n),e+=this.getSellPriceWithBuff(r.sellPrice)*n,t+=n)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=Ji.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let n=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(n.length>0){let r=n.map(a=>Ji.find(o=>o.id===a)?.name||a).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}getUnlockedForestCount(){return this.hasUpgrade("forest_9")?9:this.hasUpgrade("forest_6")?6:4}isForestPlotUnlocked(e){return e>=0&&e<this.getUnlockedForestCount()}getForestProgress(e,t=Date.now()){if(!e||!e.treeId||!Mt[e.treeId])return{state:"empty",pct:0,remSec:0};let n=Mt[e.treeId].growSec*(e.watered?.8:1),r=Math.max(0,(t-e.plantedAt)/1e3),a=Math.min(1,r/n);return{state:a>=1?"ready":"growing",pct:a,remSec:Math.max(0,n-r),effectiveGrowSec:n}}plantTree(e,t){if(!this.isForestPlotUnlocked(e))return!1;let i=this.camp.forestPlots[e],n=Mt[t];if(!i||i.treeId||!n)return!1;let r=`seedling_${n.id}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(n.seedPrice>0){if(this.coins<n.seedPrice)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n.seedPrice.toLocaleString()} \u5E63\u8CFC\u8CB7${n.seedlingName}`),!1;this.mutateCoins(-n.seedPrice,`\u8CFC\u8CB7${n.seedlingName}`)}return i.treeId=t,i.plantedAt=Date.now(),i.watered=!1,this.persist(`\u6797\u5834\u683D\u7A2E\uFF1A${n.name}`),!0}waterForestPlot(e){let t=this.camp.forestPlots[e];return!t||!t.treeId||t.watered?!1:(t.watered=!0,this.persist("\u6797\u5834\u6F86\u6C34"),!0)}chopForestPlot(e,t=!1){let i=this.camp.forestPlots[e];if(!i||!i.treeId||this.getForestProgress(i).state!=="ready")return!1;let r=Mt[i.treeId];return this.addItem("bag",r.woodId,r.woodQty),i.treeId=null,i.plantedAt=0,i.watered=!1,t||(this.persist(`\u780D\u4F10${r.name}`),this.toast(`\u{1FA93} \u780D\u4F10\u5B8C\u6210\uFF01\u7372\u5F97 ${r.woodIcon} ${r.woodName} \xD7${r.woodQty}`)),!0}transplantForestPlot(e){let t=this.camp.forestPlots[e];if(!t||!t.treeId||this.getForestProgress(t).state!=="ready")return!1;let n=Mt[t.treeId];return this.addItem("bag",n.decorId,1),t.treeId=null,t.plantedAt=0,t.watered=!1,this.persist(`\u79FB\u690D\u88DD\u98FE\u6A39\uFF1A${n.decorName}`),this.toast(`\u{1F332} \u5DF2\u79FB\u690D\u300C${n.decorName}\u300D\u9032\u80CC\u5305\uFF0C\u53EF\u65BC\u5EFA\u9020\u6A21\u5F0F\u64FA\u653E\uFF01`),!0}chopAllForestReady(){let e=0,t=Date.now();for(let i=0;i<9;i++){if(!this.isForestPlotUnlocked(i))continue;let n=this.camp.forestPlots[i];n&&n.treeId&&this.getForestProgress(n,t).state==="ready"&&this.chopForestPlot(i,!0)&&e++}return e>0?(this.persist(`\u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728`),this.toast(`\u{1FA93} \u4E00\u9375\u780D\u4F10 ${e} \u68F5\u6A39\u6728\uFF0C\u6728\u6750\u5DF2\u5B58\u5165\u80CC\u5305\uFF01`)):this.toast("\u{1F332} \u76EE\u524D\u6C92\u6709\u6210\u719F\u7684\u6A39\u6728\u53EF\u780D\u4F10"),e}chopNativePine(){this.addItem("bag","wood_pine",2),this.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF01\u7372\u5F97 \u{1FAB5} \u677E\u6728\u539F\u6728 \xD72")}placeDecorTree(e,t,i,n=0){let r=Ve[e];if(!r||r.category!=="decor_tree"||!Mt[r.treeId])return null;if(this.getTotalItemCount(e)<=0)return this.toast(`\u80CC\u5305\u6C92\u6709\u300C${r.name}\u300D\uFF0C\u8ACB\u5148\u5728\u6797\u5834\u7A2E\u690D\u4E26\u79FB\u690D\uFF01`),null;this.consumeItem(e,1);let o={uid:`decor_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,itemId:e,treeId:r.treeId,x:Math.round(t*100)/100,z:Math.round(i*100)/100,rot:Math.round(n*1e3)/1e3};return Array.isArray(this.camp.placedDecors)||(this.camp.placedDecors=[]),this.camp.placedDecors.push(o),this.persist(`\u64FA\u653E\u88DD\u98FE\uFF1A${r.name}`),o}updateDecorTreeTransform(e,t,i,n){let r=(this.camp.placedDecors||[]).find(a=>a.uid===e);return r?(r.x=Math.round(t*100)/100,r.z=Math.round(i*100)/100,r.rot=Math.round(n*1e3)/1e3,this.persist("\u8ABF\u6574\u88DD\u98FE\u6A39\u4F4D\u7F6E"),!0):!1}storeDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(n=>n.uid===e);if(t<0)return!1;let i=this.camp.placedDecors[t];return this.camp.placedDecors.splice(t,1),this.addItem("bag",i.itemId,1),this.persist(`\u6536\u56DE\u88DD\u98FE\uFF1A${Ve[i.itemId]?.name||"\u88DD\u98FE\u6A39"}`),this.toast(`\u{1F4E6} \u5DF2\u5C07\u300C${Ve[i.itemId]?.name||"\u88DD\u98FE\u6A39"}\u300D\u6536\u56DE\u80CC\u5305`),!0}chopDecorTree(e){let t=(this.camp.placedDecors||[]).findIndex(r=>r.uid===e);if(t<0)return!1;let i=this.camp.placedDecors[t],n=Mt[i.treeId];return this.camp.placedDecors.splice(t,1),n&&(this.addItem("bag",n.woodId,n.woodQty),this.persist(`\u780D\u4F10\u88DD\u98FE\u6A39\uFF1A${n.name}`),this.toast(`\u{1FA93} \u5DF2\u780D\u9664\uFF01\u7372\u5F97 ${n.woodIcon} ${n.woodName} \xD7${n.woodQty}`)),!0}};var Xt={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Lh=1,Ul=2,zi=3,cn=0,Vt=1,fn=2;var Hl=2;var Tn=100;var Do=204,Uo=205;var Ih=0,Ed=1,Md=2,on=0,bd=1,wd=2,Sd=3,Nl=4,Td=5,Rd=6;var Dh=300,fs=301,ms=302,Ho=303,No=304,Ha=306,hn=1e3,Vi=1001,Bo=1002,qt=1003,Jl=1004;var qa=1005;var Qt=1006,Ad=1007;var Zr=1008;var Cn=1009;var Bl=1012,Uh=1013,sn=1014,rn=1015,Xs=1016,Hh=1017,Nh=1018,Pn=1020;var Ri=1023;var Ln=1026,gs=1027,Bh=1028,Oh=1029;var kh=1031,Gh=1033,Ya=33776,Za=33777,Ja=33778,Ka=33779,Kl=35840,Ql=35841,ec=35842,tc=35843,Fh=36196,ic=37492,nc=37496,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,dc=37815,uc=37816,pc=37817,fc=37818,mc=37819,gc=37820,yc=37821,Qa=36492,vc=36494,_c=36495;var xc=36284,Ec=36285,Mc=36286;var Jr=2300,Kr=2301,eo=2302,bc=2400,wc=2401,Sc=2402;var zh=3e3,In=3001;var Ai="",xt="srgb",Wi="srgb-linear",Ol="display-p3",Na="display-p3-linear",Qr="linear",dt="srgb",ea="rec709",ta="p3";var Wn=7680;var Oo=35044;var Tc="300 es",ko=1035,ys=2e3,ia=2001,Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rc=1234567,ds=Math.PI/180,js=180/Math.PI;function Pi(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Gt[255&s]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function Go(s,e){return(s%e+e)%e}function ks(s,e,t){return(1-t)*s+t*e}function Fo(s){return(s&s-1)==0&&s!==0}function na(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ci(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Et={DEG2RAD:ds,RAD2DEG:js,generateUUID:Pi,clamp:wt,euclideanModulo:Go,mapLinear:function(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:ks,damp:function(s,e,t,i){return ks(s,e,1-Math.exp(-t*i))},pingpong:function(s,e=1){return e-Math.abs(Go(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Rc=s);let e=Rc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*ds},radToDeg:function(s){return s*js},isPowerOfTwo:Fo,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:na,setQuaternionFromProperEuler:function(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),p=r((e-i)/2),d=a((e-i)/2),u=r((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*p,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*p,o*c);break;case"ZXZ":s.set(l*p,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*u,o*c);break;case"YXY":s.set(l*u,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:rt,denormalize:Ci},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class s{constructor(e,t,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],u=i[5],f=i[8],y=n[0],m=n[3],_=n[6],v=n[1],g=n[4],E=n[7],M=n[2],x=n[5],b=n[8];return r[0]=a*y+o*v+l*M,r[3]=a*m+o*g+l*x,r[6]=a*_+o*E+l*b,r[1]=c*y+h*v+p*M,r[4]=c*m+h*g+p*x,r[7]=c*_+h*E+p*b,r[2]=d*y+u*v+f*M,r[5]=d*m+u*g+f*x,r[8]=d*_+u*E+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,u=c*r-a*l,f=t*p+i*d+n*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=p*y,e[1]=(n*c-h*i)*y,e[2]=(o*i-n*a)*y,e[3]=d*y,e[4]=(h*t-n*l)*y,e[5]=(n*r-o*t)*y,e[6]=u*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(to.makeScale(e,t)),this}rotate(e){return this.premultiply(to.makeRotation(-e)),this}translate(e,t){return this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},to=new Ye;function Vh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function sa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cd(){let s=sa("canvas");return s.style.display="block",s}var Ac={};function Gs(s){s in Ac||(Ac[s]=!0,console.warn(s))}var Cc=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Pc=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),mr={[Wi]:{transfer:Qr,primaries:ea,toReference:s=>s,fromReference:s=>s},[xt]:{transfer:dt,primaries:ea,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Na]:{transfer:Qr,primaries:ta,toReference:s=>s.applyMatrix3(Pc),fromReference:s=>s.applyMatrix3(Cc)},[Ol]:{transfer:dt,primaries:ta,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Pc),fromReference:s=>s.applyMatrix3(Cc).convertLinearToSRGB()}},Pd=new Set([Wi,Na]),at={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Pd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let i=mr[e].toReference;return(0,mr[t].fromReference)(i(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return mr[s].primaries},getTransfer:function(s){return s===Ai?Qr:mr[s].transfer}};function us(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function io(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Xn,ra=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xn===void 0&&(Xn=sa("canvas")),Xn.width=e.width,Xn.height=e.height;let i=Xn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*us(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*us(t[i]/255)):t[i]=us(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ld=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Pi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(no(n[a].image)):r.push(no(n[a]))}else r=no(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function no(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,si=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Pi(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Gs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===In?xt:Ai),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Gs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?In:zh}set encoding(e){Gs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===In?xt:Ai}};si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=Dh,si.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],u=l[5],f=l[9],y=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(f+m)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,E=(u+1)/2,M=(_+1)/2,x=(h+d)/4,b=(p+y)/4,I=(f+m)/4;return g>E&&g>M?g<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(g),n=x/i,r=b/i):E>M?E<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),i=x/n,r=I/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=b/r,n=I/r),this.set(i,n,r,t),this}let v=Math.sqrt((m-f)*(m-f)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(p-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends Li{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(Gs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===In?xt:Ai),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new si(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vo=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=qt,this.minFilter=qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],p=i[n+3],d=r[a+0],u=r[a+1],f=r[a+2],y=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=d,e[t+1]=u,e[t+2]=f,void(e[t+3]=y);if(p!==y||l!==d||c!==u||h!==f){let m=1-o,_=l*d+c*u+h*f+p*y,v=_>=0?1:-1,g=1-_*_;if(g>Number.EPSILON){let M=Math.sqrt(g),x=Math.atan2(M,_*v);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M}let E=o*v;if(l=l*m+d*E,c=c*m+u*E,h=h*m+f*E,p=p*m+y*E,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],p=r[a],d=r[a+1],u=r[a+2],f=r[a+3];return e[t]=o*f+h*p+l*u-c*d,e[t+1]=l*f+h*d+c*p-o*u,e[t+2]=c*f+h*u+o*d-l*p,e[t+3]=h*f-o*p-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),p=o(r/2),d=l(i/2),u=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"YXZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"ZXY":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"ZYX":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"YZX":this._x=d*h*p+c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p-d*u*f;break;case"XZY":this._x=d*h*p-c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p+d*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-n)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(n+a)/u,this._z=(r+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(r-c)/u,this._x=(n+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-n)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*n+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*p+this._w*d,this._x=i*p+this._x*d,this._y=n*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(r),i*Math.cos(r),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=n+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return so.copy(this).projectOnVector(e),this.sub(so)}reflect(e){return this.sub(so.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},so=new P,Lc=new ri,Ii=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gr.copy(i.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),yr.subVectors(this.max,Ps),jn.subVectors(e.a,Ps),$n.subVectors(e.b,Ps),qn.subVectors(e.c,Ps),Ki.subVectors($n,jn),Qi.subVectors(qn,$n),En.subVectors(jn,qn);let t=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-En.z,En.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,En.z,0,-En.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-En.y,En.x,0];return!!ro(t,jn,$n,qn,yr)&&(t=[1,0,0,0,1,0,0,0,1],!!ro(t,jn,$n,qn,yr)&&(vr.crossVectors(Ki,Qi),t=[vr.x,vr.y,vr.z],ro(t,jn,$n,qn,yr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(vi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new P,new P,new P,new P,new P,new P,new P,new P],vi=new P,gr=new Ii,jn=new P,$n=new P,qn=new P,Ki=new P,Qi=new P,En=new P,Ps=new P,yr=new P,vr=new P,Mn=new P;function ro(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Mn.fromArray(s,r);let o=n.x*Math.abs(Mn.x)+n.y*Math.abs(Mn.y)+n.z*Math.abs(Mn.z),l=e.dot(Mn),c=t.dot(Mn),h=i.dot(Mn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dd=new Ii,Ls=new P,ao=new P,Di=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Ls,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(ao)),this.expandByPoint(Ls.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new P,oo=new P,_r=new P,en=new P,lo=new P,xr=new P,co=new P,ji=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){oo.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),en.copy(this.origin).sub(oo);let r=.5*e.distanceTo(t),a=-this.direction.dot(_r),o=en.dot(this.direction),l=-en.dot(_r),c=en.lengthSq(),h=Math.abs(1-a*a),p,d,u,f;if(h>0)if(p=a*l-o,d=a*o-l,f=r*h,p>=0)if(d>=-f)if(d<=f){let y=1/h;p*=y,d*=y,u=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d<=-f?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c):d<=f?(p=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),n&&n.copy(oo).addScaledVector(_r,d),u}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),n=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,n,r){lo.subVectors(t,e),xr.subVectors(i,e),co.crossVectors(lo,xr);let a,o=this.direction.dot(co);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}en.subVectors(this.origin,e);let l=a*this.direction.dot(xr.crossVectors(en,xr));if(l<0)return null;let c=a*this.direction.dot(lo.cross(en));if(c<0||l+c>o)return null;let h=-a*en.dot(co);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class s{constructor(e,t,i,n,r,a,o,l,c,h,p,d,u,f,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,p,d,u,f,y,m)}set(e,t,i,n,r,a,o,l,c,h,p,d,u,f,y,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=n,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=p,_[14]=d,_[3]=u,_[7]=f,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Yn.setFromMatrixColumn(e,0).length(),r=1/Yn.setFromMatrixColumn(e,1).length(),a=1/Yn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*p,f=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+f*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=f+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*p,f=c*h,y=c*p;t[0]=d+y*o,t[4]=f*o-u,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=u*o-f,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*p,f=c*h,y=c*p;t[0]=d-y*o,t[4]=-a*p,t[8]=f+u*o,t[1]=u+f*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*p,f=o*h,y=o*p;t[0]=l*h,t[4]=f*c-u,t[8]=d*c+y,t[1]=l*p,t[5]=y*c+d,t[9]=u*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,f=o*l,y=o*c;t[0]=l*h,t[4]=y-d*p,t[8]=f*p+u,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*p+f,t[10]=d-y*p}else if(e.order==="XZY"){let d=a*l,u=a*c,f=o*l,y=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+y,t[5]=a*h,t[9]=u*p-f,t[2]=f*p-u,t[6]=o*h,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ud,e,Hd)}lookAt(e,t,i){let n=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),tn.crossVectors(i,ii),tn.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),tn.crossVectors(i,ii)),tn.normalize(),Er.crossVectors(ii,tn),n[0]=tn.x,n[4]=Er.x,n[8]=ii.x,n[1]=tn.y,n[5]=Er.y,n[9]=ii.y,n[2]=tn.z,n[6]=Er.z,n[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],u=i[13],f=i[2],y=i[6],m=i[10],_=i[14],v=i[3],g=i[7],E=i[11],M=i[15],x=n[0],b=n[4],I=n[8],L=n[12],N=n[1],W=n[5],w=n[9],U=n[13],D=n[2],j=n[6],re=n[10],q=n[14],F=n[3],O=n[7],k=n[11],X=n[15];return r[0]=a*x+o*N+l*D+c*F,r[4]=a*b+o*W+l*j+c*O,r[8]=a*I+o*w+l*re+c*k,r[12]=a*L+o*U+l*q+c*X,r[1]=h*x+p*N+d*D+u*F,r[5]=h*b+p*W+d*j+u*O,r[9]=h*I+p*w+d*re+u*k,r[13]=h*L+p*U+d*q+u*X,r[2]=f*x+y*N+m*D+_*F,r[6]=f*b+y*W+m*j+_*O,r[10]=f*I+y*w+m*re+_*k,r[14]=f*L+y*U+m*q+_*X,r[3]=v*x+g*N+E*D+M*F,r[7]=v*b+g*W+E*j+M*O,r[11]=v*I+g*w+E*re+M*k,r[15]=v*L+g*U+E*q+M*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],u=e[14];return e[3]*(+r*l*p-n*c*p-r*o*d+i*c*d+n*o*u-i*l*u)+e[7]*(+t*l*u-t*c*d+r*a*d-n*a*u+n*c*h-r*l*h)+e[11]*(+t*c*p-t*o*u-r*a*p+i*a*u+r*o*h-i*c*h)+e[15]*(-n*o*h-t*l*p+t*o*d+n*a*p-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],u=e[11],f=e[12],y=e[13],m=e[14],_=e[15],v=p*m*c-y*d*c+y*l*u-o*m*u-p*l*_+o*d*_,g=f*d*c-h*m*c-f*l*u+a*m*u+h*l*_-a*d*_,E=h*y*c-f*p*c+f*o*u-a*y*u-h*o*_+a*p*_,M=f*p*l-h*y*l-f*o*d+a*y*d+h*o*m-a*p*m,x=t*v+i*g+n*E+r*M;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=v*b,e[1]=(y*d*r-p*m*r-y*n*u+i*m*u+p*n*_-i*d*_)*b,e[2]=(o*m*r-y*l*r+y*n*c-i*m*c-o*n*_+i*l*_)*b,e[3]=(p*l*r-o*d*r-p*n*c+i*d*c+o*n*u-i*l*u)*b,e[4]=g*b,e[5]=(h*m*r-f*d*r+f*n*u-t*m*u-h*n*_+t*d*_)*b,e[6]=(f*l*r-a*m*r-f*n*c+t*m*c+a*n*_-t*l*_)*b,e[7]=(a*d*r-h*l*r+h*n*c-t*d*c-a*n*u+t*l*u)*b,e[8]=E*b,e[9]=(f*p*r-h*y*r-f*i*u+t*y*u+h*i*_-t*p*_)*b,e[10]=(a*y*r-f*o*r+f*i*c-t*y*c-a*i*_+t*o*_)*b,e[11]=(h*o*r-a*p*r-h*i*c+t*p*c+a*i*u-t*o*u)*b,e[12]=M*b,e[13]=(h*y*n-f*p*n+f*i*d-t*y*d-h*i*m+t*p*m)*b,e[14]=(f*o*n-a*y*n-f*i*l+t*y*l+a*i*m-t*o*m)*b,e[15]=(a*p*n-h*o*n+h*i*l-t*p*l-a*i*d+t*o*d)*b,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,u=r*h,f=r*p,y=a*h,m=a*p,_=o*p,v=l*c,g=l*h,E=l*p,M=i.x,x=i.y,b=i.z;return n[0]=(1-(y+_))*M,n[1]=(u+E)*M,n[2]=(f-g)*M,n[3]=0,n[4]=(u-E)*x,n[5]=(1-(d+_))*x,n[6]=(m+v)*x,n[7]=0,n[8]=(f+g)*b,n[9]=(m-v)*b,n[10]=(1-(d+y))*b,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Yn.set(n[0],n[1],n[2]).length(),a=Yn.set(n[4],n[5],n[6]).length(),o=Yn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],_i.copy(this);let l=1/r,c=1/a,h=1/o;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(i-n),p=(t+e)/(t-e),d=(i+n)/(i-n),u,f;if(o===ys)u=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==ia)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);u=-a/(a-r),f=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),p=1/(a-r),d=(t+e)*c,u=(i+n)*h,f,y;if(o===ys)f=(a+r)*p,y=-2*p;else{if(o!==ia)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=r*p,y=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=y,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yn=new P,_i=new qe,Ud=new P(0,0,0),Hd=new P(1,1,1),tn=new P,Er=new P,ii=new P,Ic=new qe,Dc=new ri,la=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],p=n[2],d=n[6],u=n[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};la.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Nd=0,Uc=new P,Zn=new ri,ki=new qe,Mr=new P,Is=new P,Bd=new P,Od=new ri,Hc=new P(1,0,0),Nc=new P(0,1,0),Bc=new P(0,0,1),kd={type:"added"},Gd={type:"removed"},Ht=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new la,i=new ri,n=new P(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ye}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.premultiply(Zn),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Nc,e)}rotateZ(e){return this.rotateOnAxis(Bc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Nc,e)}translateZ(e){return this.translateOnAxis(Bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mr.copy(e):Mr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Is,Mr,this.up):ki.lookAt(Mr,Is,this.up),this.quaternion.setFromRotationMatrix(ki),n&&(ki.extractRotation(n.matrixWorld),Zn.setFromRotationMatrix(ki),this.quaternion.premultiply(Zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(kd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let r=t[i];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++){let o=n[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),u=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Ht.DEFAULT_UP=new P(0,1,0),Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new P,Gi=new P,ho=new P,Fi=new P,Jn=new P,Kn=new P,Oc=new P,uo=new P,po=new P,fo=new P,br=!1,an=class s{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),xi.subVectors(e,t),n.cross(xi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){xi.subVectors(n,t),Gi.subVectors(i,t),ho.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Gi),l=xi.dot(ho),c=Gi.dot(Gi),h=Gi.dot(ho),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,u=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-u-f,f,u)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Fi)!==null&&Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getUV(e,t,i,n,r,a,o,l){return br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),br=!0),this.getInterpolation(e,t,i,n,r,a,o,l)}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static isFrontFacing(e,t,i,n){return xi.subVectors(i,t),Gi.subVectors(e,t),xi.cross(Gi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),.5*xi.cross(Gi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,r){return br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),br=!0),s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Jn.subVectors(n,i),Kn.subVectors(r,i),uo.subVectors(e,i);let l=Jn.dot(uo),c=Kn.dot(uo);if(l<=0&&c<=0)return t.copy(i);po.subVectors(e,n);let h=Jn.dot(po),p=Kn.dot(po);if(h>=0&&p<=h)return t.copy(n);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Jn,a);fo.subVectors(e,r);let u=Jn.dot(fo),f=Kn.dot(fo);if(f>=0&&u<=f)return t.copy(r);let y=u*c-l*f;if(y<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Kn,o);let m=h*f-u*p;if(m<=0&&p-h>=0&&u-f>=0)return Oc.subVectors(r,n),o=(p-h)/(p-h+(u-f)),t.copy(n).addScaledVector(Oc,o);let _=1/(m+y+d);return a=y*_,o=d*_,t.copy(i).addScaledVector(Jn,a).addScaledVector(Kn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},wr={h:0,s:0,l:0};function mo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=at.workingColorSpace){if(e=Go(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=mo(a,r,e+1/3),this.g=mo(a,r,e),this.b=mo(a,r,e-1/3)}return at.toWorkingColorSpace(this,n),this}setStyle(e,t=xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=Wh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return at.fromWorkingColorSpace(Ft.copy(this),e),65536*Math.round(wt(255*Ft.r,0,255))+256*Math.round(wt(255*Ft.g,0,255))+Math.round(wt(255*Ft.b,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Ft.copy(this),t);let i=Ft.r,n=Ft.g,r=Ft.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(n-r)/p+(n<r?6:0);break;case n:l=(r-i)/p+2;break;case r:l=(i-n)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=xt){at.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,n=Ft.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(nn),this.setHSL(nn.h+e,nn.s+t,nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nn),e.getHSL(wr);let i=ks(nn.h,wr.h,t),n=ks(nn.s,wr.s,t),r=ks(nn.l,wr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Ie;Ie.NAMES=Wh;var Fd=0,Mi=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=1,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=Tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==cn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Do&&(i.blendSrc=this.blendSrc),this.blendDst!==Uo&&(i.blendDst=this.blendDst),this.blendEquation!==Tn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},of=zd();function zd(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var bt=new P,Sr=new ve,St=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oo&&(e.usage=this.usage),e}};var ca=class extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ha=class extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Vd=0,hi=new qe,go=new Ht,Qn=new P,ni=new Ii,Ds=new Ii,Ut=new P,st=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vh(e)?ha:ca)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qn).negate(),this.translate(Qn.x,Qn.y,Qn.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Be(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new P,1/0);if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(ni.min,Ds.min),ni.expandByPoint(Ut),Ut.addVectors(ni.max,Ds.max),ni.expandByPoint(Ut)):(ni.expandByPoint(Ds.min),ni.expandByPoint(Ds.max))}ni.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(Qn.fromBufferAttribute(e,c),Ut.add(Qn)),n=Math.max(n,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,r=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let N=0;N<o;N++)c[N]=new P,h[N]=new P;let p=new P,d=new P,u=new P,f=new ve,y=new ve,m=new ve,_=new P,v=new P;function g(N,W,w){p.fromArray(n,3*N),d.fromArray(n,3*W),u.fromArray(n,3*w),f.fromArray(a,2*N),y.fromArray(a,2*W),m.fromArray(a,2*w),d.sub(p),u.sub(p),y.sub(f),m.sub(f);let U=1/(y.x*m.y-m.x*y.y);isFinite(U)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(u,-y.y).multiplyScalar(U),v.copy(u).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(U),c[N].add(_),c[W].add(_),c[w].add(_),h[N].add(v),h[W].add(v),h[w].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let N=0,W=E.length;N<W;++N){let w=E[N],U=w.start;for(let D=U,j=U+w.count;D<j;D+=3)g(i[D+0],i[D+1],i[D+2])}let M=new P,x=new P,b=new P,I=new P;function L(N){b.fromArray(r,3*N),I.copy(b);let W=c[N];M.copy(W),M.sub(b.multiplyScalar(b.dot(W))).normalize(),x.crossVectors(I,W);let w=x.dot(h[N])<0?-1:1;l[4*N]=M.x,l[4*N+1]=M.y,l[4*N+2]=M.z,l[4*N+3]=w}for(let N=0,W=E.length;N<W;++N){let w=E[N],U=w.start;for(let D=U,j=U+w.count;D<j;D+=3)L(i[D+0]),L(i[D+1]),L(i[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new St(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,p=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(n,r),h.cross(p),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(n,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),u=0,f=0;for(let y=0,m=l.length;y<m;y++){u=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*h;for(let _=0;_<h;_++)d[f++]=c[u++]}return new St(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kc=new qe,bn=new ji,Tr=new Di,Gc=new P,es=new P,ts=new P,is=new P,yo=new P,Rr=new P,Ar=new ve,Cr=new ve,Pr=new ve,Fc=new P,zc=new P,Vc=new P,Lr=new P,Ir=new P,R=class extends Ht{constructor(e=new st,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(yo.fromBufferAttribute(p,e),a?Rr.addScaledVector(yo,h):Rr.addScaledVector(yo.sub(t),h))}t.add(Rr)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(r),bn.copy(e.ray).recast(e.near),Tr.containsPoint(bn.origin)===!1&&(bn.intersectSphere(Tr,Gc)===null||bn.origin.distanceToSquared(Gc)>(e.far-e.near)**2))return;kc.copy(r).invert(),bn.copy(e.ray).applyMatrix4(kc),i.boundingBox!==null&&bn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,bn)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],_=a[m.materialIndex];for(let v=Math.max(m.start,u.start),g=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));v<g;v+=3)n=Dr(this,_,e,i,c,h,p,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);f<y;f+=3)n=Dr(this,a,e,i,c,h,p,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let m=d[f],_=a[m.materialIndex];for(let v=Math.max(m.start,u.start),g=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));v<g;v+=3)n=Dr(this,_,e,i,c,h,p,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);f<y;f+=3)n=Dr(this,a,e,i,c,h,p,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Dr(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,es),s.getVertexPosition(l,ts),s.getVertexPosition(c,is);let h=(function(p,d,u,f,y,m,_,v){let g;if(g=d.side===Vt?f.intersectTriangle(_,m,y,!0,v):f.intersectTriangle(y,m,_,d.side===cn,v),g===null)return null;Ir.copy(v),Ir.applyMatrix4(p.matrixWorld);let E=u.ray.origin.distanceTo(Ir);return E<u.near||E>u.far?null:{distance:E,point:Ir.clone(),object:p}})(s,e,t,i,es,ts,is,Lr);if(h){n&&(Ar.fromBufferAttribute(n,o),Cr.fromBufferAttribute(n,l),Pr.fromBufferAttribute(n,c),h.uv=an.getInterpolation(Lr,es,ts,is,Ar,Cr,Pr,new ve)),r&&(Ar.fromBufferAttribute(r,o),Cr.fromBufferAttribute(r,l),Pr.fromBufferAttribute(r,c),h.uv1=an.getInterpolation(Lr,es,ts,is,Ar,Cr,Pr,new ve),h.uv2=h.uv1),a&&(Fc.fromBufferAttribute(a,o),zc.fromBufferAttribute(a,l),Vc.fromBufferAttribute(a,c),h.normal=an.getInterpolation(Lr,es,ts,is,Fc,zc,Vc,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new P,materialIndex:0};an.getNormal(es,ts,is,p.normal),h.face=p}return h}var ie=class s extends st{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,u=0;function f(y,m,_,v,g,E,M,x,b,I,L){let N=E/b,W=M/I,w=E/2,U=M/2,D=x/2,j=b+1,re=I+1,q=0,F=0,O=new P;for(let k=0;k<re;k++){let X=k*W-U;for(let ce=0;ce<j;ce++){let S=ce*N-w;O[y]=S*v,O[m]=X*g,O[_]=D,c.push(O.x,O.y,O.z),O[y]=0,O[m]=0,O[_]=x>0?1:-1,h.push(O.x,O.y,O.z),p.push(ce/b),p.push(1-k/I),q+=1}}for(let k=0;k<I;k++)for(let X=0;X<b;X++){let ce=d+X+j*k,S=d+X+j*(k+1),A=d+(X+1)+j*(k+1),z=d+(X+1)+j*k;l.push(ce,S,z),l.push(S,A,z),F+=6}o.addGroup(u,F,L),u+=F,d+=q}f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,r,4),f("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let i=vs(s[t]);for(let n in i)e[n]=i[n]}return e}function Xh(s){return s.getRenderTarget()===null?s.outputColorSpace:at.workingColorSpace}var Wd={clone:vs,merge:$t},$i=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},qs=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ys}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zt=class extends qs{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*js*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ds*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*js*Math.atan(Math.tan(.5*ds*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ds*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=-90,Wo=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new zt(ns,1,e,t);n.layers=this.layers,this.add(n);let r=new zt(ns,1,e,t);r.layers=this.layers,this.add(r);let a=new zt(ns,1,e,t);a.layers=this.layers,this.add(a);let o=new zt(ns,1,e,t);o.layers=this.layers,this.add(o);let l=new zt(ns,1,e,t);l.layers=this.layers,this.add(l);let c=new zt(ns,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ys)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ia)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(p,d,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},da=class extends si{constructor(e,t,i,n,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:fs,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(Gs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===In?xt:Ai),this.texture=new da(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ie(5,5,5),r=new $i({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:0});r.uniforms.tEquirect.value=t;let a=new R(n,r),o=t.minFilter;return t.minFilter===Zr&&(t.minFilter=Qt),new Wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},vo=new P,Xd=new P,jd=new Ye,Yt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=vo.subVectors(i,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(vo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jd.getNormalMatrix(e),n=this.coplanarPoint(vo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wn=new Di,Ur=new P,_s=class{constructor(e=new Yt,t=new Yt,i=new Yt,n=new Yt,r=new Yt,a=new Yt){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],p=n[6],d=n[7],u=n[8],f=n[9],y=n[10],m=n[11],_=n[12],v=n[13],g=n[14],E=n[15];if(i[0].setComponents(l-r,d-c,m-u,E-_).normalize(),i[1].setComponents(l+r,d+c,m+u,E+_).normalize(),i[2].setComponents(l+a,d+h,m+f,E+v).normalize(),i[3].setComponents(l-a,d-h,m-f,E-v).normalize(),i[4].setComponents(l-o,d-p,m-y,E-g).normalize(),t===ys)i[5].setComponents(l+o,d+p,m+y,E+g).normalize();else{if(t!==ia)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,p,y,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(e){return wn.center.set(0,0,0),wn.radius=.7071067811865476,wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ur.x=n.normal.x>0?e.max.x:e.min.x,Ur.y=n.normal.y>0?e.max.y:e.min.y,Ur.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function $d(s,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=i.get(n);r&&(s.deleteBuffer(r.buffer),i.delete(n))},update:function(n,r){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=s.createBuffer(),u;if(s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");u=s.HALF_FLOAT}else u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);u=s.UNSIGNED_BYTE}return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(n,r));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,d=l.updateRanges;if(s.bindBuffer(c,o),p.count===-1&&d.length===0&&s.bufferSubData(c,0,h),d.length!==0){for(let u=0,f=d.length;u<f;u++){let y=d[u];t?s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}l.clearUpdateRanges()}p.count!==-1&&(t?s.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):s.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(a.buffer,n,r),a.version=n.version}}}}var ei=class s extends st{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,p=e/o,d=t/l,u=[],f=[],y=[],m=[];for(let _=0;_<h;_++){let v=_*d-a;for(let g=0;g<c;g++){let E=g*p-r;f.push(E,-v,0),y.push(0,0,1),m.push(g/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let g=v+c*_,E=v+c*(_+1),M=v+1+c*(_+1),x=v+1+c*_;u.push(g,E,x),u.push(E,M,x)}this.setIndex(u),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(y,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Xe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Te={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ti={basic:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:$t([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:$t([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:$t([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:$t([Te.points,Te.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:$t([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:$t([Te.common,Te.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:$t([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:$t([Te.sprite,Te.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:$t([Te.common,Te.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:$t([Te.lights,Te.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Ti.physical={uniforms:$t([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Hr={r:0,b:0,g:0};function qd(s,e,t,i,n,r,a){let o=new Ie(0),l,c,h=r===!0?0:1,p=null,d=0,u=null;function f(y,m){y.getRGB(Hr,Xh(s)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(y,m=1){o.set(y),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,f(o,h)},render:function(y,m){let _=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?f(o,h):v&&v.isColor&&(f(v,1),_=!0);let g=s.xr.getEnvironmentBlendMode();g==="additive"?i.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ha)?(c===void 0&&(c=new R(new ie(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:vs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=at.getTransfer(v.colorSpace)!==dt,p===v&&d===v.version&&u===s.toneMapping||(c.material.needsUpdate=!0,p=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new R(new ei(2,2),new $i({name:"BackgroundMaterial",uniforms:vs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=at.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),p===v&&d===v.version&&u===s.toneMapping||(l.material.needsUpdate=!0,p=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}}}function Yd(s,e,t,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=u(null),c=l,h=!1;function p(M){return i.isWebGL2?s.bindVertexArray(M):r.bindVertexArrayOES(M)}function d(M){return i.isWebGL2?s.deleteVertexArray(M):r.deleteVertexArrayOES(M)}function u(M){let x=[],b=[],I=[];for(let L=0;L<n;L++)x[L]=0,b[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:b,attributeDivisors:I,object:M,attributes:{},index:null}}function f(){let M=c.newAttributes;for(let x=0,b=M.length;x<b;x++)M[x]=0}function y(M){m(M,0)}function m(M,x){let b=c.newAttributes,I=c.enabledAttributes,L=c.attributeDivisors;b[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),L[M]!==x&&((i.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,x),L[M]=x)}function _(){let M=c.newAttributes,x=c.enabledAttributes;for(let b=0,I=x.length;b<I;b++)x[b]!==M[b]&&(s.disableVertexAttribArray(b),x[b]=0)}function v(M,x,b,I,L,N,W){W===!0?s.vertexAttribIPointer(M,x,b,L,N):s.vertexAttribPointer(M,x,b,I,L,N)}function g(){E(),h=!0,c!==l&&(c=l,p(c.object))}function E(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(M,x,b,I,L){let N=!1;if(a){let W=(function(w,U,D){let j=D.wireframe===!0,re=o[w.id];re===void 0&&(re={},o[w.id]=re);let q=re[U.id];q===void 0&&(q={},re[U.id]=q);let F=q[j];return F===void 0&&(F=u(i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),q[j]=F),F})(I,b,x);c!==W&&(c=W,p(c.object)),N=(function(w,U,D,j){let re=c.attributes,q=U.attributes,F=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let X=re[k],ce=q[k];if(ce===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),X===void 0||X.attribute!==ce||ce&&X.data!==ce.data)return!0;F++}return c.attributesNum!==F||c.index!==j})(M,I,b,L),N&&(function(w,U,D,j){let re={},q=U.attributes,F=0,O=D.getAttributes();for(let k in O)if(O[k].location>=0){let X=q[k];X===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(X=w.instanceColor));let ce={};ce.attribute=X,X&&X.data&&(ce.data=X.data),re[k]=ce,F++}c.attributes=re,c.attributesNum=F,c.index=j})(M,I,b,L)}else{let W=x.wireframe===!0;c.geometry===I.id&&c.program===b.id&&c.wireframe===W||(c.geometry=I.id,c.program=b.id,c.wireframe=W,N=!0)}L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,(function(W,w,U,D){if(i.isWebGL2===!1&&(W.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let j=D.attributes,re=U.getAttributes(),q=w.defaultAttributeValues;for(let F in re){let O=re[F];if(O.location>=0){let k=j[F];if(k===void 0&&(F==="instanceMatrix"&&W.instanceMatrix&&(k=W.instanceMatrix),F==="instanceColor"&&W.instanceColor&&(k=W.instanceColor)),k!==void 0){let X=k.normalized,ce=k.itemSize,S=t.get(k);if(S===void 0)continue;let A=S.buffer,z=S.type,ae=S.bytesPerElement,H=i.isWebGL2===!0&&(z===s.INT||z===s.UNSIGNED_INT||k.gpuType===Uh);if(k.isInterleavedBufferAttribute){let ne=k.data,G=ne.stride,V=k.offset;if(ne.isInstancedInterleavedBuffer){for(let J=0;J<O.locationSize;J++)m(O.location+J,ne.meshPerAttribute);W.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let J=0;J<O.locationSize;J++)y(O.location+J);s.bindBuffer(s.ARRAY_BUFFER,A);for(let J=0;J<O.locationSize;J++)v(O.location+J,ce/O.locationSize,z,X,G*ae,(V+ce/O.locationSize*J)*ae,H)}else{if(k.isInstancedBufferAttribute){for(let ne=0;ne<O.locationSize;ne++)m(O.location+ne,k.meshPerAttribute);W.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ne=0;ne<O.locationSize;ne++)y(O.location+ne);s.bindBuffer(s.ARRAY_BUFFER,A);for(let ne=0;ne<O.locationSize;ne++)v(O.location+ne,ce/O.locationSize,z,X,ce*ae,ce/O.locationSize*ne*ae,H)}}else if(q!==void 0){let X=q[F];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(O.location,X);break;case 3:s.vertexAttrib3fv(O.location,X);break;case 4:s.vertexAttrib4fv(O.location,X);break;default:s.vertexAttrib1fv(O.location,X)}}}}_()})(M,x,b,I),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:g,resetDefaultState:E,dispose:function(){g();for(let M in o){let x=o[M];for(let b in x){let I=x[b];for(let L in I)d(I[L].object),delete I[L];delete x[b]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let x=o[M.id];for(let b in x){let I=x[b];for(let L in I)d(I[L].object),delete I[L];delete x[b]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let x in o){let b=o[x];if(b[M.id]===void 0)continue;let I=b[M.id];for(let L in I)d(I[L].object),delete I[L];delete b[M.id]}},initAttributes:f,enableAttribute:y,disableUnusedAttributes:_}}function Zd(s,e,t,i){let n=i.isWebGL2,r;this.setMode=function(a){r=a},this.render=function(a,o){s.drawArrays(r,a,o),t.update(o,r,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=s,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](r,a,o,l),t.update(o,r,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(r,a,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,r,1)}}}function Jd(s,e,t){let i;function n(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=r||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,g=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:d,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:y,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:g,floatVertexTextures:v&&g,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function Kd(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Yt,o=new Ye,l={value:null,needsUpdate:!1};function c(h,p,d,u){let f=h!==null?h.length:0,y=null;if(f!==0){if(y=l.value,u!==!0||y===null){let m=d+4*f,_=p.matrixWorldInverse;o.getNormalMatrix(_),(y===null||y.length<m)&&(y=new Float32Array(m));for(let v=0,g=d;v!==f;++v,g+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(y,g),y[g+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||n;return n=p,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,d){let u=h.clippingPlanes,f=h.clipIntersection,y=h.clipShadows,m=s.get(h);if(!n||u===null||u.length===0||r&&!y)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let _=r?0:i,v=4*_,g=m.clippingState||null;l.value=g,g=c(u,p,v,d);for(let E=0;E!==v;++E)g[E]=t[E];m.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function Qd(s){let e=new WeakMap;function t(n,r){return r===Ho?n.mapping=fs:r===No&&(n.mapping=ms),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Ho||r===No){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Xo(a.height/2);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var ua=class extends qs{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wc=[.125,.215,.35,.446,.526,.582],Us=20,_o=new ua,Xc=new Ie,xo=null,Eo=0,Mo=0,Sn=(1+Math.sqrt(5))/2,ss=1/Sn,jc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Sn,ss),new P(0,Sn,-ss),new P(ss,0,Sn),new P(-ss,0,Sn),new P(Sn,ss,0),new P(-Sn,ss,0)],pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){xo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xo,Eo,Mo),e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Xs,format:Ri,colorSpace:Wi,depthBuffer:!1},n=$c(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,p=a-4+1+Wc.length;for(let d=0;d<p;d++){let u=Math.pow(2,h);l.push(u);let f=1/u;d>a-4?f=Wc[d-a+4-1]:d===0&&(f=0),c.push(f);let y=1/(u-2),m=-y,_=1+y,v=[m,m,_,m,_,_,m,m,_,_,m,_],g=6,E=6,M=3,x=2,b=1,I=new Float32Array(M*E*g),L=new Float32Array(x*E*g),N=new Float32Array(b*E*g);for(let w=0;w<g;w++){let U=w%3*2/3-1,D=w>2?0:-1,j=[U,D,0,U+2/3,D,0,U+2/3,D+1,0,U,D,0,U+2/3,D+1,0,U,D+1,0];I.set(j,M*E*w),L.set(v,x*E*w);let re=[w,w,w,w,w,w];N.set(re,b*E*w)}let W=new st;W.setAttribute("position",new St(I,M)),W.setAttribute("uv",new St(L,x)),W.setAttribute("faceIndex",new St(N,b)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Us),h=new P(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:kl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new R(this._lodPlanes[0],e);this._renderer.compile(t,_o)}_sceneToCubeUV(e,t,i,n){let r=new zt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Xc),l.toneMapping=on,l.autoClear=!1;let p=new Nt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),d=new R(new ie,p),u=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,u=!0):(p.color.copy(Xc),u=!0);for(let y=0;y<6;y++){let m=y%3;m===0?(r.up.set(0,a[y],0),r.lookAt(o[y],0,0)):m===1?(r.up.set(0,0,a[y]),r.lookAt(0,o[y],0)):(r.up.set(0,a[y],0),r.lookAt(0,0,o[y]));let _=this._cubeSize;Nr(n,m*_,y>2?_:0,_,_),l.setRenderTarget(n),u&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===fs||e.mapping===ms;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new R(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Nr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,_o)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=jc[(n-1)%jc.length];this._blur(e,n-1,n,r,a)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new R(this._lodPlanes[n],c),p=c.uniforms,d=this._sizeLods[i]-1,u=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/u,y=isFinite(r)?1+Math.floor(3*f):Us;y>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let m=[],_=0;for(let E=0;E<Us;++E){let M=E/f,x=Math.exp(-M*M/2);m.push(x),E===0?_+=x:E<y&&(_+=2*x)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;p.envMap.value=e.texture,p.samples.value=y,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=u,p.mipInt.value=v-i;let g=this._sizeLods[n];Nr(t,3*g*(n>v-4?n-v+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,_o)}};function $c(s,e,t){let i=new Xi(s,e,t);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function qc(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yc(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function eu(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Ho||r===No,o=r===fs||r===ms;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new pa(s)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let d=0;d<p;d++)c[d]!==void 0&&h++;return h===p})(l)){t===null&&(t=new pa(s));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function tu(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function iu(s,e,t,i){let n={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let d=c.morphAttributes[p];for(let u=0,f=d.length;u<f;u++)e.remove(d[u])}c.removeEventListener("dispose",a),delete n[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let m=0,_=y.length;m<_;m+=3){let v=y[m+0],g=y[m+1],E=y[m+2];c.push(v,g,g,E,E,v)}}else{if(p===void 0)return;{let y=p.array;d=p.version;for(let m=0,_=y.length/3-1;m<_;m+=3){let v=m+0,g=m+1,E=m+2;c.push(v,g,g,E,E,v)}}}let u=new(Vh(c)?ha:ca)(c,1);u.version=d;let f=r.get(l);f&&e.remove(f),r.set(l,u)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],s.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let d=h[p];for(let u=0,f=d.length;u<f;u++)e.update(d[u],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function nu(s,e,t,i){let n=i.isWebGL2,r,a,o;this.setMode=function(l){r=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){s.drawElements(r,c,a,l*o),t.update(c,r,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,d;if(n)p=s,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[d](r,c,a,l*o,h),t.update(c,r,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{p.multiDrawElementsWEBGL(r,c,0,a,l,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,r,1)}}}function su(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function ru(s,e){return s[0]-e[0]}function au(s,e){return Math.abs(e[1])-Math.abs(s[1])}function ou(s,e,t){let i={},n=new Float32Array(8),r=new WeakMap,a=new ct,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=d!==void 0?d.length:0,f=r.get(c);if(f===void 0||f.count!==u){let U=function(){W.dispose(),r.delete(c),c.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let _=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,E=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],x=c.morphAttributes.color||[],b=0;_===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let I=c.attributes.position.count*b,L=1;I>e.maxTextureSize&&(L=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let N=new Float32Array(I*L*4*u),W=new oa(N,I,L,u);W.type=rn,W.needsUpdate=!0;let w=4*b;for(let D=0;D<u;D++){let j=E[D],re=M[D],q=x[D],F=I*L*4*D;for(let O=0;O<j.count;O++){let k=O*w;_===!0&&(a.fromBufferAttribute(j,O),N[F+k+0]=a.x,N[F+k+1]=a.y,N[F+k+2]=a.z,N[F+k+3]=0),v===!0&&(a.fromBufferAttribute(re,O),N[F+k+4]=a.x,N[F+k+5]=a.y,N[F+k+6]=a.z,N[F+k+7]=0),g===!0&&(a.fromBufferAttribute(q,O),N[F+k+8]=a.x,N[F+k+9]=a.y,N[F+k+10]=a.z,N[F+k+11]=q.itemSize===4?a.w:1)}}f={count:u,texture:W,size:new ve(I,L)},r.set(c,f),c.addEventListener("dispose",U)}let y=0;for(let _=0;_<p.length;_++)y+=p[_];let m=c.morphTargetsRelative?1:1-y;h.getUniforms().setValue(s,"morphTargetBaseInfluence",m),h.getUniforms().setValue(s,"morphTargetInfluences",p),h.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{let d=p===void 0?0:p.length,u=i[c.id];if(u===void 0||u.length!==d){u=[];for(let v=0;v<d;v++)u[v]=[v,0];i[c.id]=u}for(let v=0;v<d;v++){let g=u[v];g[0]=v,g[1]=p[v]}u.sort(au);for(let v=0;v<8;v++)v<d&&u[v][1]?(o[v][0]=u[v][0],o[v][1]=u[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(ru);let f=c.morphAttributes.position,y=c.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let g=o[v],E=g[0],M=g[1];E!==Number.MAX_SAFE_INTEGER&&M?(f&&c.getAttribute("morphTarget"+v)!==f[E]&&c.setAttribute("morphTarget"+v,f[E]),y&&c.getAttribute("morphNormal"+v)!==y[E]&&c.setAttribute("morphNormal"+v,y[E]),n[v]=M,m+=M):(f&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),y&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),n[v]=0)}let _=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",_),h.getUniforms().setValue(s,"morphTargetInfluences",n)}}}}function lu(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var fa=class extends si{constructor(e,t,i,n,r,a,o,l,c,h){if((h=h!==void 0?h:Ln)!==Ln&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ln&&(i=sn),i===void 0&&h===gs&&(i=Pn),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$h=new si,qh=new fa(1,1);qh.compareFunction=515;var Yh=new oa,Zh=new Vo,Jh=new da,Zc=[],Jc=[],Kc=new Float32Array(16),Qc=new Float32Array(9),eh=new Float32Array(4);function Ms(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Zc[n];if(r===void 0&&(r=new Float32Array(n),Zc[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ba(s,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function cu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function hu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function du(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function uu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function pu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;eh.set(i),s.uniformMatrix2fv(this.addr,!1,eh),Pt(t,i)}}function fu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Qc.set(i),s.uniformMatrix3fv(this.addr,!1,Qc),Pt(t,i)}}function mu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Kc.set(i),s.uniformMatrix4fv(this.addr,!1,Kc),Pt(t,i)}}function gu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function vu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function _u(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function xu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Eu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function Mu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function bu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function wu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r=this.type===s.SAMPLER_2D_SHADOW?qh:$h;t.setTexture2D(e||r,n)}function Su(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Zh,n)}function Tu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Jh,n)}function Ru(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Yh,n)}function Au(s,e){s.uniform1fv(this.addr,e)}function Cu(s,e){let t=Ms(e,this.size,2);s.uniform2fv(this.addr,t)}function Pu(s,e){let t=Ms(e,this.size,3);s.uniform3fv(this.addr,t)}function Lu(s,e){let t=Ms(e,this.size,4);s.uniform4fv(this.addr,t)}function Iu(s,e){let t=Ms(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Du(s,e){let t=Ms(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Uu(s,e){let t=Ms(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Hu(s,e){s.uniform1iv(this.addr,e)}function Nu(s,e){s.uniform2iv(this.addr,e)}function Bu(s,e){s.uniform3iv(this.addr,e)}function Ou(s,e){s.uniform4iv(this.addr,e)}function ku(s,e){s.uniform1uiv(this.addr,e)}function Gu(s,e){s.uniform2uiv(this.addr,e)}function Fu(s,e){s.uniform3uiv(this.addr,e)}function zu(s,e){s.uniform4uiv(this.addr,e)}function Vu(s,e,t){let i=this.cache,n=e.length,r=Ba(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||$h,r[a])}function Wu(s,e,t){let i=this.cache,n=e.length,r=Ba(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Zh,r[a])}function Xu(s,e,t){let i=this.cache,n=e.length,r=Ba(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Jh,r[a])}function ju(s,e,t){let i=this.cache,n=e.length,r=Ba(t,n);Ct(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Yh,r[a])}var jo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return cu;case 35664:return hu;case 35665:return du;case 35666:return uu;case 35674:return pu;case 35675:return fu;case 35676:return mu;case 5124:case 35670:return gu;case 35667:case 35671:return yu;case 35668:case 35672:return vu;case 35669:case 35673:return _u;case 5125:return xu;case 36294:return Eu;case 36295:return Mu;case 36296:return bu;case 35678:case 36198:case 36298:case 36306:case 35682:return wu;case 35679:case 36299:case 36307:return Su;case 35680:case 36300:case 36308:case 36293:return Tu;case 36289:case 36303:case 36311:case 36292:return Ru}})(t.type)}},$o=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Au;case 35664:return Cu;case 35665:return Pu;case 35666:return Lu;case 35674:return Iu;case 35675:return Du;case 35676:return Uu;case 5124:case 35670:return Hu;case 35667:case 35671:return Nu;case 35668:case 35672:return Bu;case 35669:case 35673:return Ou;case 5125:return ku;case 36294:return Gu;case 36295:return Fu;case 36296:return zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Wu;case 35680:case 36300:case 36308:case 36293:return Xu;case 36289:case 36303:case 36311:case 36292:return ju}})(t.type)}},qo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},bo=/(\w+)(\])?(\[|\.)?/g;function th(s,e){s.seq.push(e),s.map[e.id]=e}function $u(s,e,t){let i=s.name,n=i.length;for(bo.lastIndex=0;;){let r=bo.exec(i),a=bo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){th(t,c===void 0?new jo(o,s,e):new $o(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new qo(o),th(t,h)),t=h}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);$u(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function ih(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var qu=37297,Yu=0;function nh(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let u=p;u<d;u++){let f=u+1;h.push(`${f===l?">":" "} ${f}: ${c[u]}`)}return h.join(`
`)})(s.getShaderSource(e),a)}return n}function Zu(s,e){let t=(function(i){let n=at.getPrimaries(at.workingColorSpace),r=at.getPrimaries(i),a;switch(n===r?a="":n===ta&&r===ea?a="LinearDisplayP3ToLinearSRGB":n===ea&&r===ta&&(a="LinearSRGBToLinearDisplayP3"),i){case Wi:case Na:return[a,"LinearTransferOETF"];case xt:case Ol:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ju(s,e){let t;switch(e){case bd:t="Linear";break;case wd:t="Reinhard";break;case Sd:t="OptimizedCineon";break;case Nl:t="ACESFilmic";break;case Rd:t="AgX";break;case Td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function rs(s){return s!==""}function sh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ku=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(s){return s.replace(Ku,ep)}var Qu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ep(s,e){let t=Xe[e];if(t===void 0){let i=Qu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Yo(t)}var tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(s){return s.replace(tp,ip)}function ip(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function oh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function np(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(w){let U="SHADOWMAP_TYPE_BASIC";return w.shadowMapType===Lh?U="SHADOWMAP_TYPE_PCF":w.shadowMapType===Ul?U="SHADOWMAP_TYPE_PCF_SOFT":w.shadowMapType===zi&&(U="SHADOWMAP_TYPE_VSM"),U})(t),c=(function(w){let U="ENVMAP_TYPE_CUBE";if(w.envMap)switch(w.envMapMode){case fs:case ms:U="ENVMAP_TYPE_CUBE";break;case Ha:U="ENVMAP_TYPE_CUBE_UV"}return U})(t),h=(function(w){let U="ENVMAP_MODE_REFLECTION";return w.envMap&&w.envMapMode===ms&&(U="ENVMAP_MODE_REFRACTION"),U})(t),p=(function(w){let U="ENVMAP_BLENDING_NONE";if(w.envMap)switch(w.combine){case Ih:U="ENVMAP_BLENDING_MULTIPLY";break;case Ed:U="ENVMAP_BLENDING_MIX";break;case Md:U="ENVMAP_BLENDING_ADD"}return U})(t),d=(function(w){let U=w.envMapCubeUVHeight;if(U===null)return null;let D=Math.log2(U)-2,j=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:j,maxMip:D}})(t),u=t.isWebGL2?"":(function(w){return[w.extensionDerivatives||w.envMapCubeUVHeight||w.bumpMap||w.normalMapTangentSpace||w.clearcoatNormalMap||w.flatShading||w.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(w.extensionFragDepth||w.logarithmicDepthBuffer)&&w.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",w.extensionDrawBuffers&&w.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(w.extensionShaderTextureLOD||w.envMap||w.transmission)&&w.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rs).join(`
`)})(t),f=(function(w){return[w.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(rs).join(`
`)})(t),y=(function(w){let U=[];for(let D in w){let j=w[D];j!==!1&&U.push("#define "+D+" "+j)}return U.join(`
`)})(r),m=n.createProgram(),_,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(rs).join(`
`),_.length>0&&(_+=`
`),v=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(rs).join(`
`),v.length>0&&(v+=`
`)):(_=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),v=[u,oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==on?"#define TONE_MAPPING":"",t.toneMapping!==on?Xe.tonemapping_pars_fragment:"",t.toneMapping!==on?Ju("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Zu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),a=Yo(a),a=sh(a,t),a=rh(a,t),o=Yo(o),o=sh(o,t),o=rh(o,t),a=ah(a),o=ah(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=g+_+a,M=g+v+o,x=ih(n,n.VERTEX_SHADER,E),b=ih(n,n.FRAGMENT_SHADER,M);function I(w){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(m).trim(),D=n.getShaderInfoLog(x).trim(),j=n.getShaderInfoLog(b).trim(),re=!0,q=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(re=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,x,b);else{let F=nh(n,x,"vertex"),O=nh(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+U+`
`+F+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):D!==""&&j!==""||(q=!1);q&&(w.diagnostics={runnable:re,programLog:U,vertexShader:{log:D,prefix:_},fragmentShader:{log:j,prefix:v}})}n.deleteShader(x),n.deleteShader(b),L=new ps(n,m),N=(function(U,D){let j={},re=U.getProgramParameter(D,U.ACTIVE_ATTRIBUTES);for(let q=0;q<re;q++){let F=U.getActiveAttrib(D,q),O=F.name,k=1;F.type===U.FLOAT_MAT2&&(k=2),F.type===U.FLOAT_MAT3&&(k=3),F.type===U.FLOAT_MAT4&&(k=4),j[O]={type:F.type,location:U.getAttribLocation(D,O),locationSize:k}}return j})(n,m)}let L,N;n.attachShader(m,x),n.attachShader(m,b),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return L===void 0&&I(this),L},this.getAttributes=function(){return N===void 0&&I(this),N};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=n.getProgramParameter(m,qu)),W},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yu++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=b,this}var sp=0,Zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jo(e),t.set(e,i)),i}},Jo=class{constructor(e){this.id=sp++,this.code=e,this.usedTimes=0}};function rp(s,e,t,i,n,r,a){let o=new $s,l=new Zo,c=[],h=n.isWebGL2,p=n.logarithmicDepthBuffer,d=n.vertexTextures,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,_,v,g,E){let M=g.fog,x=E.geometry,b=m.isMeshStandardMaterial?g.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||b),L=I&&I.mapping===Ha?I.image.height:null,N=f[m.type];m.precision!==null&&(u=n.getMaxPrecision(m.precision),u!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));let W=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,w=W!==void 0?W.length:0,U,D,j,re,q=0;if(x.morphAttributes.position!==void 0&&(q=1),x.morphAttributes.normal!==void 0&&(q=2),x.morphAttributes.color!==void 0&&(q=3),N){let lt=Ti[N];U=lt.vertexShader,D=lt.fragmentShader}else U=m.vertexShader,D=m.fragmentShader,l.update(m),j=l.getVertexShaderID(m),re=l.getFragmentShaderID(m);let F=s.getRenderTarget(),O=E.isInstancedMesh===!0,k=E.isBatchedMesh===!0,X=!!m.map,ce=!!m.matcap,S=!!I,A=!!m.aoMap,z=!!m.lightMap,ae=!!m.bumpMap,H=!!m.normalMap,ne=!!m.displacementMap,G=!!m.emissiveMap,V=!!m.metalnessMap,J=!!m.roughnessMap,de=m.anisotropy>0,K=m.clearcoat>0,T=m.iridescence>0,oe=m.sheen>0,Z=m.transmission>0,te=de&&!!m.anisotropyMap,ye=K&&!!m.clearcoatMap,be=K&&!!m.clearcoatNormalMap,Me=K&&!!m.clearcoatRoughnessMap,De=T&&!!m.iridescenceMap,Oe=T&&!!m.iridescenceThicknessMap,Pe=oe&&!!m.sheenColorMap,Y=oe&&!!m.sheenRoughnessMap,_e=!!m.specularMap,Ae=!!m.specularColorMap,me=!!m.specularIntensityMap,xe=Z&&!!m.transmissionMap,we=Z&&!!m.thicknessMap,ot=!!m.gradientMap,it=!!m.alphaMap,B=m.alphaTest>0,Ee=!!m.alphaHash,He=!!m.extensions,ze=!!x.attributes.uv1,Q=!!x.attributes.uv2,nt=!!x.attributes.uv3,et=on;return m.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(et=s.toneMapping)),{isWebGL2:h,shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:U,fragmentShader:D,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:re,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:k,instancing:O,instancingColor:O&&E.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:F===null?s.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Wi,map:X,matcap:ce,envMap:S,envMapMode:S&&I.mapping,envMapCubeUVHeight:L,aoMap:A,lightMap:z,bumpMap:ae,normalMap:H,displacementMap:d&&ne,emissiveMap:G,normalMapObjectSpace:H&&m.normalMapType===1,normalMapTangentSpace:H&&m.normalMapType===0,metalnessMap:V,roughnessMap:J,anisotropy:de,anisotropyMap:te,clearcoat:K,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:Me,iridescence:T,iridescenceMap:De,iridescenceThicknessMap:Oe,sheen:oe,sheenColorMap:Pe,sheenRoughnessMap:Y,specularMap:_e,specularColorMap:Ae,specularIntensityMap:me,transmission:Z,transmissionMap:xe,thicknessMap:we,gradientMap:ot,opaque:m.transparent===!1&&m.blending===1,alphaMap:it,alphaTest:B,alphaHash:Ee,combine:m.combine,mapUv:X&&y(m.map.channel),aoMapUv:A&&y(m.aoMap.channel),lightMapUv:z&&y(m.lightMap.channel),bumpMapUv:ae&&y(m.bumpMap.channel),normalMapUv:H&&y(m.normalMap.channel),displacementMapUv:ne&&y(m.displacementMap.channel),emissiveMapUv:G&&y(m.emissiveMap.channel),metalnessMapUv:V&&y(m.metalnessMap.channel),roughnessMapUv:J&&y(m.roughnessMap.channel),anisotropyMapUv:te&&y(m.anisotropyMap.channel),clearcoatMapUv:ye&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:be&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&y(m.sheenRoughnessMap.channel),specularMapUv:_e&&y(m.specularMap.channel),specularColorMapUv:Ae&&y(m.specularColorMap.channel),specularIntensityMapUv:me&&y(m.specularIntensityMap.channel),transmissionMapUv:xe&&y(m.transmissionMap.channel),thicknessMapUv:we&&y(m.thicknessMap.channel),alphaMapUv:it&&y(m.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(H||de),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:Q,vertexUv3s:nt,pointsUvs:E.isPoints===!0&&!!x.attributes.uv&&(X||it),fog:!!M,useFog:m.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:E.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:q,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&v.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,useLegacyLights:s._useLegacyLights,decodeVideoTexture:X&&m.map.isVideoTexture===!0&&at.getTransfer(m.map.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Vt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:He&&m.extensions.derivatives===!0,extensionFragDepth:He&&m.extensions.fragDepth===!0,extensionDrawBuffers:He&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:He&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:He&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)_.push(v),_.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)})(_,m),(function(v,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(_,m),_.push(s.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=f[m.type],v;if(_){let g=Ti[_];v=Wd.clone(g.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,_){let v;for(let g=0,E=c.length;g<E;g++){let M=c[g];if(M.cacheKey===_){v=M,++v.usedTimes;break}}return v===void 0&&(v=new np(s,_,m,r),c.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let _=c.indexOf(m);c[_]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function ap(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function op(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function lh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ch(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,l,c,h,p){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:p},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=p),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,p){let d=r(a,o,l,c,h,p);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,p){let d=r(a,o,l,c,h,p);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||op),i.length>1&&i.sort(o||lh),n.length>1&&n.sort(o||lh)}}}function lp(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new ch,s.set(e,[n])):t>=i.length?(n=new ch,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function cp(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ie};break;case"SpotLight":t={position:new P,direction:new P,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new P,halfWidth:new P,halfHeight:new P}}return s[e.id]=t,t}}}var hp=0;function dp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function up(s,e){let t=new cp,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let r=new P,a=new qe,o=new qe;return{setup:function(l,c){let h=0,p=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,f=0,y=0,m=0,_=0,v=0,g=0,E=0,M=0,x=0,b=0;l.sort(dp);let I=c===!0?Math.PI:1;for(let N=0,W=l.length;N<W;N++){let w=l[N],U=w.color,D=w.intensity,j=w.distance,re=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=U.r*D*I,p+=U.g*D*I,d+=U.b*D*I;else if(w.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(w.sh.coefficients[q],D);b++}else if(w.isDirectionalLight){let q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity*I),w.castShadow){let F=w.shadow,O=i.get(w);O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=re,n.directionalShadowMatrix[u]=w.shadow.matrix,v++}n.directional[u]=q,u++}else if(w.isSpotLight){let q=t.get(w);q.position.setFromMatrixPosition(w.matrixWorld),q.color.copy(U).multiplyScalar(D*I),q.distance=j,q.coneCos=Math.cos(w.angle),q.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),q.decay=w.decay,n.spot[y]=q;let F=w.shadow;if(w.map&&(n.spotLightMap[M]=w.map,M++,F.updateMatrices(w),w.castShadow&&x++),n.spotLightMatrix[y]=F.matrix,w.castShadow){let O=i.get(w);O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=re,E++}y++}else if(w.isRectAreaLight){let q=t.get(w);q.color.copy(U).multiplyScalar(D),q.halfWidth.set(.5*w.width,0,0),q.halfHeight.set(0,.5*w.height,0),n.rectArea[m]=q,m++}else if(w.isPointLight){let q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity*I),q.distance=w.distance,q.decay=w.decay,w.castShadow){let F=w.shadow,O=i.get(w);O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[f]=O,n.pointShadowMap[f]=re,n.pointShadowMatrix[f]=w.shadow.matrix,g++}n.point[f]=q,f++}else if(w.isHemisphereLight){let q=t.get(w);q.skyColor.copy(w.color).multiplyScalar(D*I),q.groundColor.copy(w.groundColor).multiplyScalar(D*I),n.hemi[_]=q,_++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let L=n.hash;L.directionalLength===u&&L.pointLength===f&&L.spotLength===y&&L.rectAreaLength===m&&L.hemiLength===_&&L.numDirectionalShadows===v&&L.numPointShadows===g&&L.numSpotShadows===E&&L.numSpotMaps===M&&L.numLightProbes===b||(n.directional.length=u,n.spot.length=y,n.rectArea.length=m,n.point.length=f,n.hemi.length=_,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=E+M-x,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=b,L.directionalLength=u,L.pointLength=f,L.spotLength=y,L.rectAreaLength=m,L.hemiLength=_,L.numDirectionalShadows=v,L.numPointShadows=g,L.numSpotShadows=E,L.numSpotMaps=M,L.numLightProbes=b,n.version=hp++)},setupView:function(l,c){let h=0,p=0,d=0,u=0,f=0,y=c.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(y),h++}else if(v.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(y),g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(y),d++}else if(v.isRectAreaLight){let g=n.rectArea[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(y),o.identity(),a.copy(v.matrixWorld),a.premultiply(y),o.extractRotation(a),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),u++}else if(v.isPointLight){let g=n.point[p];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(y),p++}else if(v.isHemisphereLight){let g=n.hemi[f];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(y),f++}}},state:n}}function hh(s,e){let t=new up(s,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(r){t.setup(i,r)},setupLightsView:function(r){t.setupView(i,r)},pushLight:function(r){i.push(r)},pushShadow:function(r){n.push(r)}}}function pp(s,e){let t=new WeakMap;return{get:function(i,n=0){let r=t.get(i),a;return r===void 0?(a=new hh(s,e),t.set(i,[a])):n>=r.length?(a=new hh(s,e),r.push(a)):a=r[n],a},dispose:function(){t=new WeakMap}}}var Ko=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fp(s,e,t){let i=new _s,n=new ve,r=new ve,a=new ct,o=new Ko({depthPacking:3201}),l=new Qo,c={},h=t.maxTextureSize,p={[cn]:Vt,[Vt]:cn,2:2},d=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:`void main() {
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
}`}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new st;f.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new R(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let _=this.type;function v(x,b){let I=e.update(y);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,u.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Xi(n.x,n.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,s.setRenderTarget(x.mapPass),s.clear(),s.renderBufferDirect(b,null,I,d,y,null),u.uniforms.shadow_pass.value=x.mapPass.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,s.setRenderTarget(x.map),s.clear(),s.renderBufferDirect(b,null,I,u,y,null)}function g(x,b,I,L){let N=null,W=I.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(W!==void 0)N=W;else if(N=I.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let w=N.uuid,U=b.uuid,D=c[w];D===void 0&&(D={},c[w]=D);let j=D[U];j===void 0&&(j=N.clone(),D[U]=j,b.addEventListener("dispose",M)),N=j}return N.visible=b.visible,N.wireframe=b.wireframe,N.side=L===zi?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:p[b.side],N.alphaMap=b.alphaMap,N.alphaTest=b.alphaTest,N.map=b.map,N.clipShadows=b.clipShadows,N.clippingPlanes=b.clippingPlanes,N.clipIntersection=b.clipIntersection,N.displacementMap=b.displacementMap,N.displacementScale=b.displacementScale,N.displacementBias=b.displacementBias,N.wireframeLinewidth=b.wireframeLinewidth,N.linewidth=b.linewidth,I.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(s.properties.get(N).light=I),N}function E(x,b,I,L,N){if(x.visible===!1)return;if(x.layers.test(b.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&N===zi)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,x.matrixWorld);let w=e.update(x),U=x.material;if(Array.isArray(U)){let D=w.groups;for(let j=0,re=D.length;j<re;j++){let q=D[j],F=U[q.materialIndex];if(F&&F.visible){let O=g(x,F,L,N);x.onBeforeShadow(s,x,b,I,w,O,q),s.renderBufferDirect(I,null,w,O,x,q),x.onAfterShadow(s,x,b,I,w,O,q)}}}else if(U.visible){let D=g(x,U,L,N);x.onBeforeShadow(s,x,b,I,w,D,null),s.renderBufferDirect(I,null,w,D,x,null),x.onAfterShadow(s,x,b,I,w,D,null)}}let W=x.children;for(let w=0,U=W.length;w<U;w++)E(W[w],b,I,L,N)}function M(x){x.target.removeEventListener("dispose",M);for(let b in c){let I=c[b],L=x.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}this.render=function(x,b,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;let L=s.getRenderTarget(),N=s.getActiveCubeFace(),W=s.getActiveMipmapLevel(),w=s.state;w.setBlending(0),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let U=_!==zi&&this.type===zi,D=_===zi&&this.type!==zi;for(let j=0,re=x.length;j<re;j++){let q=x[j],F=q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let O=F.getFrameExtents();if(n.multiply(O),r.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,F.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,F.mapSize.y=r.y)),F.map===null||U===!0||D===!0){let X=this.type!==zi?{minFilter:qt,magFilter:qt}:{};F.map!==null&&F.map.dispose(),F.map=new Xi(n.x,n.y,X),F.map.texture.name=q.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let k=F.getViewportCount();for(let X=0;X<k;X++){let ce=F.getViewport(X);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),w.viewport(a),F.updateMatrices(q,X),i=F.getFrustum(),E(b,I,F.camera,q,this.type)}F.isPointLightShadow!==!0&&this.type===zi&&v(F,I),F.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(L,N,W)}}function mp(s,e,t){let i=t.isWebGL2,n=new function(){let T=!1,oe=new ct,Z=null,te=new ct(0,0,0,0);return{setMask:function(ye){Z===ye||T||(s.colorMask(ye,ye,ye,ye),Z=ye)},setLocked:function(ye){T=ye},setClear:function(ye,be,Me,De,Oe){Oe===!0&&(ye*=De,be*=De,Me*=De),oe.set(ye,be,Me,De),te.equals(oe)===!1&&(s.clearColor(ye,be,Me,De),te.copy(oe))},reset:function(){T=!1,Z=null,te.set(-1,0,0,0)}}},r=new function(){let T=!1,oe=null,Z=null,te=null;return{setTest:function(ye){ye?ae(s.DEPTH_TEST):H(s.DEPTH_TEST)},setMask:function(ye){oe===ye||T||(s.depthMask(ye),oe=ye)},setFunc:function(ye){if(Z!==ye){switch(ye){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}Z=ye}},setLocked:function(ye){T=ye},setClear:function(ye){te!==ye&&(s.clearDepth(ye),te=ye)},reset:function(){T=!1,oe=null,Z=null,te=null}}},a=new function(){let T=!1,oe=null,Z=null,te=null,ye=null,be=null,Me=null,De=null,Oe=null;return{setTest:function(Pe){T||(Pe?ae(s.STENCIL_TEST):H(s.STENCIL_TEST))},setMask:function(Pe){oe===Pe||T||(s.stencilMask(Pe),oe=Pe)},setFunc:function(Pe,Y,_e){Z===Pe&&te===Y&&ye===_e||(s.stencilFunc(Pe,Y,_e),Z=Pe,te=Y,ye=_e)},setOp:function(Pe,Y,_e){be===Pe&&Me===Y&&De===_e||(s.stencilOp(Pe,Y,_e),be=Pe,Me=Y,De=_e)},setLocked:function(Pe){T=Pe},setClear:function(Pe){Oe!==Pe&&(s.clearStencil(Pe),Oe=Pe)},reset:function(){T=!1,oe=null,Z=null,te=null,ye=null,be=null,Me=null,De=null,Oe=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,d=[],u=null,f=!1,y=null,m=null,_=null,v=null,g=null,E=null,M=null,x=new Ie(0,0,0),b=0,I=!1,L=null,N=null,W=null,w=null,U=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,re=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=re>=2);let F=null,O={},k=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),ce=new ct().fromArray(k),S=new ct().fromArray(X);function A(T,oe,Z,te){let ye=new Uint8Array(4),be=s.createTexture();s.bindTexture(T,be),s.texParameteri(T,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(T,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Me=0;Me<Z;Me++)!i||T!==s.TEXTURE_3D&&T!==s.TEXTURE_2D_ARRAY?s.texImage2D(oe+Me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage3D(oe,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,ye);return be}let z={};function ae(T){c[T]!==!0&&(s.enable(T),c[T]=!0)}function H(T){c[T]!==!1&&(s.disable(T),c[T]=!1)}z[s.TEXTURE_2D]=A(s.TEXTURE_2D,s.TEXTURE_2D,1),z[s.TEXTURE_CUBE_MAP]=A(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(z[s.TEXTURE_2D_ARRAY]=A(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),z[s.TEXTURE_3D]=A(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),r.setFunc(3),J(!1),de(1),ae(s.CULL_FACE),V(0);let ne={[Tn]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(i)ne[103]=s.MIN,ne[104]=s.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(ne[103]=T.MIN_EXT,ne[104]=T.MAX_EXT)}let G={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Do]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Uo]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function V(T,oe,Z,te,ye,be,Me,De,Oe,Pe){if(T!==0){if(f===!1&&(ae(s.BLEND),f=!0),T===5)ye=ye||oe,be=be||Z,Me=Me||te,oe===m&&ye===g||(s.blendEquationSeparate(ne[oe],ne[ye]),m=oe,g=ye),Z===_&&te===v&&be===E&&Me===M||(s.blendFuncSeparate(G[Z],G[te],G[be],G[Me]),_=Z,v=te,E=be,M=Me),De.equals(x)!==!1&&Oe===b||(s.blendColor(De.r,De.g,De.b,Oe),x.copy(De),b=Oe),y=T,I=!1;else if(T!==y||Pe!==I){if(m===Tn&&g===Tn||(s.blendEquation(s.FUNC_ADD),m=Tn,g=Tn),Pe)switch(T){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}_=null,v=null,E=null,M=null,x.set(0,0,0),b=0,y=T,I=Pe}}else f===!0&&(H(s.BLEND),f=!1)}function J(T){L!==T&&(T?s.frontFace(s.CW):s.frontFace(s.CCW),L=T)}function de(T){T!==0?(ae(s.CULL_FACE),T!==N&&(T===1?s.cullFace(s.BACK):T===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):H(s.CULL_FACE),N=T}function K(T,oe,Z){T?(ae(s.POLYGON_OFFSET_FILL),w===oe&&U===Z||(s.polygonOffset(oe,Z),w=oe,U=Z)):H(s.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:a},enable:ae,disable:H,bindFramebuffer:function(T,oe){return h[T]!==oe&&(s.bindFramebuffer(T,oe),h[T]=oe,i&&(T===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),T===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe)),!0)},drawBuffers:function(T,oe){let Z=d,te=!1;if(T)if(Z=p.get(oe),Z===void 0&&(Z=[],p.set(oe,Z)),T.isWebGLMultipleRenderTargets){let ye=T.texture;if(Z.length!==ye.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Me=ye.length;be<Me;be++)Z[be]=s.COLOR_ATTACHMENT0+be;Z.length=ye.length,te=!0}}else Z[0]!==s.COLOR_ATTACHMENT0&&(Z[0]=s.COLOR_ATTACHMENT0,te=!0);else Z[0]!==s.BACK&&(Z[0]=s.BACK,te=!0);te&&(t.isWebGL2?s.drawBuffers(Z):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z))},useProgram:function(T){return u!==T&&(s.useProgram(T),u=T,!0)},setBlending:V,setMaterial:function(T,oe){T.side===2?H(s.CULL_FACE):ae(s.CULL_FACE);let Z=T.side===Vt;oe&&(Z=!Z),J(Z),T.blending===1&&T.transparent===!1?V(0):V(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),r.setFunc(T.depthFunc),r.setTest(T.depthTest),r.setMask(T.depthWrite),n.setMask(T.colorWrite);let te=T.stencilWrite;a.setTest(te),te&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),K(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):H(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:J,setCullFace:de,setLineWidth:function(T){T!==W&&(j&&s.lineWidth(T),W=T)},setPolygonOffset:K,setScissorTest:function(T){T?ae(s.SCISSOR_TEST):H(s.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=s.TEXTURE0+D-1),F!==T&&(s.activeTexture(T),F=T)},bindTexture:function(T,oe,Z){Z===void 0&&(Z=F===null?s.TEXTURE0+D-1:F);let te=O[Z];te===void 0&&(te={type:void 0,texture:void 0},O[Z]=te),te.type===T&&te.texture===oe||(F!==Z&&(s.activeTexture(Z),F=Z),s.bindTexture(T,oe||z[T]),te.type=T,te.texture=oe)},unbindTexture:function(){let T=O[F];T!==void 0&&T.type!==void 0&&(s.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,oe){let Z=l.get(oe);Z===void 0&&(Z=new WeakMap,l.set(oe,Z));let te=Z.get(T);te===void 0&&(te=s.getUniformBlockIndex(oe,T.name),Z.set(T,te))},uniformBlockBinding:function(T,oe){let Z=l.get(oe).get(T);o.get(oe)!==Z&&(s.uniformBlockBinding(oe,Z,T.__bindingPointIndex),o.set(oe,Z))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){ce.equals(T)===!1&&(s.scissor(T.x,T.y,T.z,T.w),ce.copy(T))},viewport:function(T){S.equals(T)===!1&&(s.viewport(T.x,T.y,T.z,T.w),S.copy(T))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},F=null,O={},h={},p=new WeakMap,d=[],u=null,f=!1,y=null,m=null,_=null,v=null,g=null,E=null,M=null,x=new Ie(0,0,0),b=0,I=!1,L=null,N=null,W=null,w=null,U=null,ce.set(0,0,s.canvas.width,s.canvas.height),S.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),a.reset()}}}function gp(s,e,t,i,n,r,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,A){return u?new OffscreenCanvas(S,A):sa("canvas")}function y(S,A,z,ae){let H=1;if((S.width>ae||S.height>ae)&&(H=ae/Math.max(S.width,S.height)),H<1||A===!0){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let ne=A?na:Math.floor,G=ne(H*S.width),V=ne(H*S.height);p===void 0&&(p=f(G,V));let J=z?f(G,V):p;return J.width=G,J.height=V,J.getContext("2d").drawImage(S,0,0,G,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+G+"x"+V+")."),J}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S}return S}function m(S){return Fo(S.width)&&Fo(S.height)}function _(S,A){return S.generateMipmaps&&A&&S.minFilter!==qt&&S.minFilter!==Qt}function v(S){s.generateMipmap(S)}function g(S,A,z,ae,H=!1){if(o===!1)return A;if(S!==null){if(s[S]!==void 0)return s[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ne=A;if(A===s.RED&&(z===s.FLOAT&&(ne=s.R32F),z===s.HALF_FLOAT&&(ne=s.R16F),z===s.UNSIGNED_BYTE&&(ne=s.R8)),A===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(ne=s.R8UI),z===s.UNSIGNED_SHORT&&(ne=s.R16UI),z===s.UNSIGNED_INT&&(ne=s.R32UI),z===s.BYTE&&(ne=s.R8I),z===s.SHORT&&(ne=s.R16I),z===s.INT&&(ne=s.R32I)),A===s.RG&&(z===s.FLOAT&&(ne=s.RG32F),z===s.HALF_FLOAT&&(ne=s.RG16F),z===s.UNSIGNED_BYTE&&(ne=s.RG8)),A===s.RGBA){let G=H?Qr:at.getTransfer(ae);z===s.FLOAT&&(ne=s.RGBA32F),z===s.HALF_FLOAT&&(ne=s.RGBA16F),z===s.UNSIGNED_BYTE&&(ne=G===dt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return ne!==s.R16F&&ne!==s.R32F&&ne!==s.RG16F&&ne!==s.RG32F&&ne!==s.RGBA16F&&ne!==s.RGBA32F||e.get("EXT_color_buffer_float"),ne}function E(S,A,z){return _(S,z)===!0||S.isFramebufferTexture&&S.minFilter!==qt&&S.minFilter!==Qt?Math.log2(Math.max(A.width,A.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?A.mipmaps.length:1}function M(S){return S===qt||S===Jl||S===qa?s.NEAREST:s.LINEAR}function x(S){let A=S.target;A.removeEventListener("dispose",x),(function(z){let ae=i.get(z);if(ae.__webglInit===void 0)return;let H=z.source,ne=d.get(H);if(ne){let G=ne[ae.__cacheKey];G.usedTimes--,G.usedTimes===0&&I(z),Object.keys(ne).length===0&&d.delete(H)}i.remove(z)})(A),A.isVideoTexture&&h.delete(A)}function b(S){let A=S.target;A.removeEventListener("dispose",b),(function(z){let ae=z.texture,H=i.get(z),ne=i.get(ae);if(ne.__webglTexture!==void 0&&(s.deleteTexture(ne.__webglTexture),a.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(H.__webglFramebuffer[G]))for(let V=0;V<H.__webglFramebuffer[G].length;V++)s.deleteFramebuffer(H.__webglFramebuffer[G][V]);else s.deleteFramebuffer(H.__webglFramebuffer[G]);H.__webglDepthbuffer&&s.deleteRenderbuffer(H.__webglDepthbuffer[G])}else{if(Array.isArray(H.__webglFramebuffer))for(let G=0;G<H.__webglFramebuffer.length;G++)s.deleteFramebuffer(H.__webglFramebuffer[G]);else s.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&s.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&s.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let G=0;G<H.__webglColorRenderbuffer.length;G++)H.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(H.__webglColorRenderbuffer[G]);H.__webglDepthRenderbuffer&&s.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let G=0,V=ae.length;G<V;G++){let J=i.get(ae[G]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(ae[G])}i.remove(ae),i.remove(z)})(A)}function I(S){let A=i.get(S);s.deleteTexture(A.__webglTexture);let z=S.source;delete d.get(z)[A.__cacheKey],a.memory.textures--}let L=0;function N(S,A){let z=i.get(S);if(S.isVideoTexture&&(function(ae){let H=a.render.frame;h.get(ae)!==H&&(h.set(ae,H),ae.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){let ae=S.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ae.complete!==!1)return void re(z,S,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+A)}let W={[hn]:s.REPEAT,[Vi]:s.CLAMP_TO_EDGE,[Bo]:s.MIRRORED_REPEAT},w={[qt]:s.NEAREST,[Jl]:s.NEAREST_MIPMAP_NEAREST,[qa]:s.NEAREST_MIPMAP_LINEAR,[Qt]:s.LINEAR,[Ad]:s.LINEAR_MIPMAP_NEAREST,[Zr]:s.LINEAR_MIPMAP_LINEAR},U={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function D(S,A,z){if(z?(s.texParameteri(S,s.TEXTURE_WRAP_S,W[A.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,W[A.wrapT]),S!==s.TEXTURE_3D&&S!==s.TEXTURE_2D_ARRAY||s.texParameteri(S,s.TEXTURE_WRAP_R,W[A.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,w[A.magFilter]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,w[A.minFilter])):(s.texParameteri(S,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(S,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),S!==s.TEXTURE_3D&&S!==s.TEXTURE_2D_ARRAY||s.texParameteri(S,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),A.wrapS===Vi&&A.wrapT===Vi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(S,s.TEXTURE_MAG_FILTER,M(A.magFilter)),s.texParameteri(S,s.TEXTURE_MIN_FILTER,M(A.minFilter)),A.minFilter!==qt&&A.minFilter!==Qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,U[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===qt||A.minFilter!==qa&&A.minFilter!==Zr||A.type===rn&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===Xs&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(s.texParameterf(S,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function j(S,A){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,A.addEventListener("dispose",x));let ae=A.source,H=d.get(ae);H===void 0&&(H={},d.set(ae,H));let ne=(function(G){let V=[];return V.push(G.wrapS),V.push(G.wrapT),V.push(G.wrapR||0),V.push(G.magFilter),V.push(G.minFilter),V.push(G.anisotropy),V.push(G.internalFormat),V.push(G.format),V.push(G.type),V.push(G.generateMipmaps),V.push(G.premultiplyAlpha),V.push(G.flipY),V.push(G.unpackAlignment),V.push(G.colorSpace),V.join()})(A);if(ne!==S.__cacheKey){H[ne]===void 0&&(H[ne]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),H[ne].usedTimes++;let G=H[S.__cacheKey];G!==void 0&&(H[S.__cacheKey].usedTimes--,G.usedTimes===0&&I(A)),S.__cacheKey=ne,S.__webglTexture=H[ne].texture}return z}function re(S,A,z){let ae=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=s.TEXTURE_3D);let H=j(S,A),ne=A.source;t.bindTexture(ae,S.__webglTexture,s.TEXTURE0+z);let G=i.get(ne);if(ne.version!==G.__version||H===!0){t.activeTexture(s.TEXTURE0+z);let V=at.getPrimaries(at.workingColorSpace),J=A.colorSpace===Ai?null:at.getPrimaries(A.colorSpace),de=A.colorSpace===Ai||V===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let K=(function(Y){return!o&&(Y.wrapS!==Vi||Y.wrapT!==Vi||Y.minFilter!==qt&&Y.minFilter!==Qt)})(A)&&m(A.image)===!1,T=y(A.image,K,!1,n.maxTextureSize);T=ce(A,T);let oe=m(T)||o,Z=r.convert(A.format,A.colorSpace),te,ye=r.convert(A.type),be=g(A.internalFormat,Z,ye,A.colorSpace,A.isVideoTexture);D(ae,A,oe);let Me=A.mipmaps,De=o&&A.isVideoTexture!==!0&&be!==Fh,Oe=G.__version===void 0||H===!0,Pe=E(A,T,oe);if(A.isDepthTexture)be=s.DEPTH_COMPONENT,o?be=A.type===rn?s.DEPTH_COMPONENT32F:A.type===sn?s.DEPTH_COMPONENT24:A.type===Pn?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:A.type===rn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ln&&be===s.DEPTH_COMPONENT&&A.type!==Bl&&A.type!==sn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=sn,ye=r.convert(A.type)),A.format===gs&&be===s.DEPTH_COMPONENT&&(be=s.DEPTH_STENCIL,A.type!==Pn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Pn,ye=r.convert(A.type))),Oe&&(De?t.texStorage2D(s.TEXTURE_2D,1,be,T.width,T.height):t.texImage2D(s.TEXTURE_2D,0,be,T.width,T.height,0,Z,ye,null));else if(A.isDataTexture)if(Me.length>0&&oe){De&&Oe&&t.texStorage2D(s.TEXTURE_2D,Pe,be,Me[0].width,Me[0].height);for(let Y=0,_e=Me.length;Y<_e;Y++)te=Me[Y],De?t.texSubImage2D(s.TEXTURE_2D,Y,0,0,te.width,te.height,Z,ye,te.data):t.texImage2D(s.TEXTURE_2D,Y,be,te.width,te.height,0,Z,ye,te.data);A.generateMipmaps=!1}else De?(Oe&&t.texStorage2D(s.TEXTURE_2D,Pe,be,T.width,T.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Z,ye,T.data)):t.texImage2D(s.TEXTURE_2D,0,be,T.width,T.height,0,Z,ye,T.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){De&&Oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,be,Me[0].width,Me[0].height,T.depth);for(let Y=0,_e=Me.length;Y<_e;Y++)te=Me[Y],A.format!==Ri?Z!==null?De?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,T.depth,Z,te.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,be,te.width,te.height,T.depth,0,te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,T.depth,Z,ye,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,be,te.width,te.height,T.depth,0,Z,ye,te.data)}else{De&&Oe&&t.texStorage2D(s.TEXTURE_2D,Pe,be,Me[0].width,Me[0].height);for(let Y=0,_e=Me.length;Y<_e;Y++)te=Me[Y],A.format!==Ri?Z!==null?De?t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,te.width,te.height,Z,te.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,be,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage2D(s.TEXTURE_2D,Y,0,0,te.width,te.height,Z,ye,te.data):t.texImage2D(s.TEXTURE_2D,Y,be,te.width,te.height,0,Z,ye,te.data)}else if(A.isDataArrayTexture)De?(Oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,be,T.width,T.height,T.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,Z,ye,T.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,be,T.width,T.height,T.depth,0,Z,ye,T.data);else if(A.isData3DTexture)De?(Oe&&t.texStorage3D(s.TEXTURE_3D,Pe,be,T.width,T.height,T.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,Z,ye,T.data)):t.texImage3D(s.TEXTURE_3D,0,be,T.width,T.height,T.depth,0,Z,ye,T.data);else if(A.isFramebufferTexture){if(Oe)if(De)t.texStorage2D(s.TEXTURE_2D,Pe,be,T.width,T.height);else{let Y=T.width,_e=T.height;for(let Ae=0;Ae<Pe;Ae++)t.texImage2D(s.TEXTURE_2D,Ae,be,Y,_e,0,Z,ye,null),Y>>=1,_e>>=1}}else if(Me.length>0&&oe){De&&Oe&&t.texStorage2D(s.TEXTURE_2D,Pe,be,Me[0].width,Me[0].height);for(let Y=0,_e=Me.length;Y<_e;Y++)te=Me[Y],De?t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Z,ye,te):t.texImage2D(s.TEXTURE_2D,Y,be,Z,ye,te);A.generateMipmaps=!1}else De?(Oe&&t.texStorage2D(s.TEXTURE_2D,Pe,be,T.width,T.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Z,ye,T)):t.texImage2D(s.TEXTURE_2D,0,be,Z,ye,T);_(A,oe)&&v(ae),G.__version=ne.version,A.onUpdate&&A.onUpdate(A)}S.__version=A.version}function q(S,A,z,ae,H,ne){let G=r.convert(z.format,z.colorSpace),V=r.convert(z.type),J=g(z.internalFormat,G,V,z.colorSpace);if(!i.get(A).__hasExternalTextures){let de=Math.max(1,A.width>>ne),K=Math.max(1,A.height>>ne);H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?t.texImage3D(H,ne,J,de,K,A.depth,0,G,V,null):t.texImage2D(H,ne,J,de,K,0,G,V,null)}t.bindFramebuffer(s.FRAMEBUFFER,S),X(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,H,i.get(z).__webglTexture,0,k(A)):(H===s.TEXTURE_2D||H>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,H,i.get(z).__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function F(S,A,z){if(s.bindRenderbuffer(s.RENDERBUFFER,S),A.depthBuffer&&!A.stencilBuffer){let ae=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(z||X(A)){let H=A.depthTexture;H&&H.isDepthTexture&&(H.type===rn?ae=s.DEPTH_COMPONENT32F:H.type===sn&&(ae=s.DEPTH_COMPONENT24));let ne=k(A);X(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,ae,A.width,A.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,ae,A.width,A.height)}else s.renderbufferStorage(s.RENDERBUFFER,ae,A.width,A.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,S)}else if(A.depthBuffer&&A.stencilBuffer){let ae=k(A);z&&X(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,A.width,A.height):X(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,S)}else{let ae=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let H=0;H<ae.length;H++){let ne=ae[H],G=r.convert(ne.format,ne.colorSpace),V=r.convert(ne.type),J=g(ne.internalFormat,G,V,ne.colorSpace),de=k(A);z&&X(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,J,A.width,A.height):X(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,J,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,J,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function O(S){let A=i.get(S),z=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(ae,H){if(H&&H.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ae),!H.depthTexture||!H.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(H.depthTexture).__webglTexture&&H.depthTexture.image.width===H.width&&H.depthTexture.image.height===H.height||(H.depthTexture.image.width=H.width,H.depthTexture.image.height=H.height,H.depthTexture.needsUpdate=!0),N(H.depthTexture,0);let ne=i.get(H.depthTexture).__webglTexture,G=k(H);if(H.depthTexture.format===Ln)X(H)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else{if(H.depthTexture.format!==gs)throw new Error("Unknown depthTexture format");X(H)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0)}})(A.__webglFramebuffer,S)}else if(z){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]=s.createRenderbuffer(),F(A.__webglDepthbuffer[ae],S,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=s.createRenderbuffer(),F(A.__webglDepthbuffer,S,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function k(S){return Math.min(n.maxSamples,S.samples)}function X(S){let A=i.get(S);return o&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ce(S,A){let z=S.colorSpace,ae=S.format,H=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===ko||z!==Wi&&z!==Ai&&(at.getTransfer(z)===dt?o===!1?e.has("EXT_sRGB")===!0&&ae===Ri?(S.format=ko,S.minFilter=Qt,S.generateMipmaps=!1):A=ra.sRGBToLinear(A):ae===Ri&&H===Cn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}this.allocateTextureUnit=function(){let S=L;return S>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+n.maxTextures),L+=1,S},this.resetTextureUnits=function(){L=0},this.setTexture2D=N,this.setTexture2DArray=function(S,A){let z=i.get(S);S.version>0&&z.__version!==S.version?re(z,S,A):t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+A)},this.setTexture3D=function(S,A){let z=i.get(S);S.version>0&&z.__version!==S.version?re(z,S,A):t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+A)},this.setTextureCube=function(S,A){let z=i.get(S);S.version>0&&z.__version!==S.version?(function(ae,H,ne){if(H.image.length!==6)return;let G=j(ae,H),V=H.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture,s.TEXTURE0+ne);let J=i.get(V);if(V.version!==J.__version||G===!0){t.activeTexture(s.TEXTURE0+ne);let de=at.getPrimaries(at.workingColorSpace),K=H.colorSpace===Ai?null:at.getPrimaries(H.colorSpace),T=H.colorSpace===Ai||de===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,H.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,H.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let oe=H.isCompressedTexture||H.image[0].isCompressedTexture,Z=H.image[0]&&H.image[0].isDataTexture,te=[];for(let me=0;me<6;me++)te[me]=oe||Z?Z?H.image[me].image:H.image[me]:y(H.image[me],!1,!0,n.maxCubemapSize),te[me]=ce(H,te[me]);let ye=te[0],be=m(ye)||o,Me=r.convert(H.format,H.colorSpace),De=r.convert(H.type),Oe=g(H.internalFormat,Me,De,H.colorSpace),Pe=o&&H.isVideoTexture!==!0,Y=J.__version===void 0||G===!0,_e,Ae=E(H,ye,be);if(D(s.TEXTURE_CUBE_MAP,H,be),oe){Pe&&Y&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Oe,ye.width,ye.height);for(let me=0;me<6;me++){_e=te[me].mipmaps;for(let xe=0;xe<_e.length;xe++){let we=_e[xe];H.format!==Ri?Me!==null?Pe?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe,0,0,we.width,we.height,Me,we.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe,0,0,we.width,we.height,Me,De,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe,Oe,we.width,we.height,0,Me,De,we.data)}}}else{_e=H.mipmaps,Pe&&Y&&(_e.length>0&&Ae++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Oe,te[0].width,te[0].height));for(let me=0;me<6;me++)if(Z){Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,te[me].width,te[me].height,Me,De,te[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Oe,te[me].width,te[me].height,0,Me,De,te[me].data);for(let xe=0;xe<_e.length;xe++){let we=_e[xe].image[me].image;Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe+1,0,0,we.width,we.height,Me,De,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe+1,Oe,we.width,we.height,0,Me,De,we.data)}}else{Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Me,De,te[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Oe,Me,De,te[me]);for(let xe=0;xe<_e.length;xe++){let we=_e[xe];Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe+1,0,0,Me,De,we.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe+1,Oe,Me,De,we.image[me])}}}_(H,be)&&v(s.TEXTURE_CUBE_MAP),J.__version=V.version,H.onUpdate&&H.onUpdate(H)}ae.__version=H.version})(z,S,A):t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+A)},this.rebindTextures=function(S,A,z){let ae=i.get(S);A!==void 0&&q(ae.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&O(S)},this.setupRenderTarget=function(S){let A=S.texture,z=i.get(S),ae=i.get(A);S.addEventListener("dispose",b),S.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=A.version,a.memory.textures++);let H=S.isWebGLCubeRenderTarget===!0,ne=S.isWebGLMultipleRenderTargets===!0,G=m(S)||o;if(H){z.__webglFramebuffer=[];for(let V=0;V<6;V++)if(o&&A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[V]=[];for(let J=0;J<A.mipmaps.length;J++)z.__webglFramebuffer[V][J]=s.createFramebuffer()}else z.__webglFramebuffer[V]=s.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let V=0;V<A.mipmaps.length;V++)z.__webglFramebuffer[V]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(ne)if(n.drawBuffers){let V=S.texture;for(let J=0,de=V.length;J<de;J++){let K=i.get(V[J]);K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&X(S)===!1){let V=ne?A:[A];z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<V.length;J++){let de=V[J];z.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let K=r.convert(de.format,de.colorSpace),T=r.convert(de.type),oe=g(de.internalFormat,K,T,de.colorSpace,S.isXRRenderTarget===!0),Z=k(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,oe,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,z.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),F(z.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(H){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),D(s.TEXTURE_CUBE_MAP,A,G);for(let V=0;V<6;V++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)q(z.__webglFramebuffer[V][J],S,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,J);else q(z.__webglFramebuffer[V],S,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);_(A,G)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){let V=S.texture;for(let J=0,de=V.length;J<de;J++){let K=V[J],T=i.get(K);t.bindTexture(s.TEXTURE_2D,T.__webglTexture),D(s.TEXTURE_2D,K,G),q(z.__webglFramebuffer,S,K,s.COLOR_ATTACHMENT0+J,s.TEXTURE_2D,0),_(K,G)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let V=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?V=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(V,ae.__webglTexture),D(V,A,G),o&&A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)q(z.__webglFramebuffer[J],S,A,s.COLOR_ATTACHMENT0,V,J);else q(z.__webglFramebuffer,S,A,s.COLOR_ATTACHMENT0,V,0);_(A,G)&&v(V),t.unbindTexture()}S.depthBuffer&&O(S)},this.updateRenderTargetMipmap=function(S){let A=m(S)||o,z=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ae=0,H=z.length;ae<H;ae++){let ne=z[ae];if(_(ne,A)){let G=S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,V=i.get(ne).__webglTexture;t.bindTexture(G,V),v(G),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(o&&S.samples>0&&X(S)===!1){let A=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],z=S.width,ae=S.height,H=s.COLOR_BUFFER_BIT,ne=[],G=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=i.get(S),J=S.isWebGLMultipleRenderTargets===!0;if(J)for(let de=0;de<A.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let de=0;de<A.length;de++){ne.push(s.COLOR_ATTACHMENT0+de),S.depthBuffer&&ne.push(G);let K=V.__ignoreDepthValues!==void 0&&V.__ignoreDepthValues;if(K===!1&&(S.depthBuffer&&(H|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&(H|=s.STENCIL_BUFFER_BIT)),J&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,V.__webglColorRenderbuffer[de]),K===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[G]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[G])),J){let T=i.get(A[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,T,0)}s.blitFramebuffer(0,0,z,ae,0,0,z,ae,H,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let de=0;de<A.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let K=i.get(A[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,K,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=q,this.useMultisampledRTT=X}function yp(s,e,t){let i=t.isWebGL2;return{convert:function(n,r=""){let a,o=at.getTransfer(r);if(n===Cn)return s.UNSIGNED_BYTE;if(n===Hh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===Bl)return s.UNSIGNED_SHORT;if(n===Uh)return s.INT;if(n===sn)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===Xs)return i?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return s.ALPHA;if(n===Ri)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===Ln)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===ko)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return s.RED;if(n===Oh)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===kh)return s.RG_INTEGER;if(n===Gh)return s.RGBA_INTEGER;if(n===Ya||n===Za||n===Ja||n===Ka)if(o===dt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===Ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===Ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Kl||n===Ql||n===ec||n===tc){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===Kl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Fh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===ic||n===nc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===ic)return o===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===nc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===dc||n===uc||n===pc||n===fc||n===mc||n===gc||n===yc){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===sc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Qa||n===vc||n===_c){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===Qa)return o===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===xc||n===Ec||n===Mc){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===Qa)return a.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Pn?i?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[n]!==void 0?s[n]:null}}}var el=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Le=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),_=this._getHandJoint(c,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,f=.005;c.inputState.pinching&&d>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tl=class extends Li{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,u=null,f=null,y=t.getContextAttributes(),m=null,_=null,v=[],g=[],E=new ve,M=null,x=new zt;x.layers.enable(1),x.viewport=new ct;let b=new zt;b.layers.enable(2),b.viewport=new ct;let I=[x,b],L=new el;L.layers.enable(1),L.layers.enable(2);let N=null,W=null;function w(k){let X=g.indexOf(k.inputSource);if(X===-1)return;let ce=v[X];ce!==void 0&&(ce.update(k.inputSource,k.frame,c||a),ce.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){n.removeEventListener("select",w),n.removeEventListener("selectstart",w),n.removeEventListener("selectend",w),n.removeEventListener("squeeze",w),n.removeEventListener("squeezestart",w),n.removeEventListener("squeezeend",w),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",D);for(let k=0;k<v.length;k++){let X=g[k];X!==null&&(g[k]=null,v[k].disconnect(X))}N=null,W=null,e.setRenderTarget(m),u=null,d=null,p=null,n=null,_=null,O.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function D(k){for(let X=0;X<k.removed.length;X++){let ce=k.removed[X],S=g.indexOf(ce);S>=0&&(g[S]=null,v[S].disconnect(ce))}for(let X=0;X<k.added.length;X++){let ce=k.added[X],S=g.indexOf(ce);if(S===-1){for(let z=0;z<v.length;z++){if(z>=g.length){g.push(ce),S=z;break}if(g[z]===null){g[z]=ce,S=z;break}}if(S===-1)break}let A=v[S];A&&A.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let X=v[k];return X===void 0&&(X=new Fs,v[k]=X),X.getTargetRaySpace()},this.getControllerGrip=function(k){let X=v[k];return X===void 0&&(X=new Fs,v[k]=X),X.getGripSpace()},this.getHand=function(k){let X=v[k];return X===void 0&&(X=new Fs,v[k]=X),X.getHandSpace()},this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(k){if(n=k,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",w),n.addEventListener("selectstart",w),n.addEventListener("selectend",w),n.addEventListener("squeeze",w),n.addEventListener("squeezestart",w),n.addEventListener("squeezeend",w),n.addEventListener("end",U),n.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let X={antialias:n.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,t,X),n.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Xi(u.framebufferWidth,u.framebufferHeight,{format:Ri,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let X=null,ce=null,S=null;y.depth&&(S=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=y.stencil?gs:Ln,ce=y.stencil?Pn:sn);let A={colorFormat:t.RGBA8,depthFormat:S,scaleFactor:r};p=new XRWebGLBinding(n,t),d=p.createProjectionLayer(A),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Xi(d.textureWidth,d.textureHeight,{format:Ri,type:Cn,depthTexture:new fa(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=d.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),O.setContext(n),O.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let j=new P,re=new P;function q(k,X){X===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(X.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(n===null)return;L.near=b.near=x.near=k.near,L.far=b.far=x.far=k.far,N===L.near&&W===L.far||(n.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,W=L.far);let X=k.parent,ce=L.cameras;q(L,X);for(let S=0;S<ce.length;S++)q(ce[S],X);ce.length===2?(function(S,A,z){j.setFromMatrixPosition(A.matrixWorld),re.setFromMatrixPosition(z.matrixWorld);let ae=j.distanceTo(re),H=A.projectionMatrix.elements,ne=z.projectionMatrix.elements,G=H[14]/(H[10]-1),V=H[14]/(H[10]+1),J=(H[9]+1)/H[5],de=(H[9]-1)/H[5],K=(H[8]-1)/H[0],T=(ne[8]+1)/ne[0],oe=G*K,Z=G*T,te=ae/(-K+T),ye=te*-K;A.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(ye),S.translateZ(te),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert();let be=G+te,Me=V+te,De=oe-ye,Oe=Z+(ae-ye),Pe=J*V/Me*be,Y=de*V/Me*be;S.projectionMatrix.makePerspective(De,Oe,Pe,Y,be,Me),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()})(L,x,b):L.projectionMatrix.copy(x.projectionMatrix),(function(S,A,z){z===null?S.matrix.copy(A.matrixWorld):(S.matrix.copy(z.matrixWorld),S.matrix.invert(),S.matrix.multiply(A.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(A.projectionMatrix),S.projectionMatrixInverse.copy(A.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*js*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(k,L,X)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||u!==null)return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)};let F=null,O=new jh;O.setAnimationLoop((function(k,X){if(h=X.getViewerPose(c||a),f=X,h!==null){let ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let S=!1;ce.length!==L.cameras.length&&(L.cameras.length=0,S=!0);for(let A=0;A<ce.length;A++){let z=ce[A],ae=null;if(u!==null)ae=u.getViewport(z);else{let ne=p.getViewSubImage(d,z);ae=ne.viewport,A===0&&(e.setRenderTargetTextures(_,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(_))}let H=I[A];H===void 0&&(H=new zt,H.layers.enable(A),H.viewport=new ct,I[A]=H),H.matrix.fromArray(z.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(z.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ae.x,ae.y,ae.width,ae.height),A===0&&(L.matrix.copy(H.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),S===!0&&L.cameras.push(H)}}for(let ce=0;ce<v.length;ce++){let S=g[ce],A=v[ce];S!==null&&A!==void 0&&A.update(S,X,c||a)}F&&F(k,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),f=null})),this.setAnimationLoop=function(k){F=k},this.dispose=function(){}}};function _p(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===Vt&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===Vt&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap){n.lightMap.value=r.lightMap;let o=s._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=r.lightMapIntensity*o,t(r.lightMap,n.lightMapTransform)}r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,Xh(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,r,l)):r.isMeshMatcapMaterial?(i(n,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,r)):r.isPointsMaterial?(function(c,h,p,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function xp(s,e,t,i){let n={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,d,u,f){let y=p.value,m=d+"_"+u;if(f[m]===void 0)return f[m]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=f[m];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return f[m]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function c(p){let d={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(d.boundary=4,d.storage=4):p.isVector2?(d.boundary=8,d.storage=8):p.isVector3||p.isColor?(d.boundary=16,d.storage=12):p.isVector4?(d.boundary=16,d.storage=16):p.isMatrix3?(d.boundary=48,d.storage=48):p.isMatrix4?(d.boundary=64,d.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),d}function h(p){let d=p.target;d.removeEventListener("dispose",h);let u=a.indexOf(d.__bindingPointIndex);a.splice(u,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(p,d){let u=d.program;i.uniformBlockBinding(p,u)},update:function(p,d){let u=n[p.id];u===void 0&&((function(m){let _=m.uniforms,v=0,g=16;for(let M=0,x=_.length;M<x;M++){let b=Array.isArray(_[M])?_[M]:[_[M]];for(let I=0,L=b.length;I<L;I++){let N=b[I],W=Array.isArray(N.value)?N.value:[N.value];for(let w=0,U=W.length;w<U;w++){let D=c(W[w]),j=v%g;j!==0&&g-j<D.boundary&&(v+=g-j),N.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=D.storage}}}let E=v%g;E>0&&(v+=g-E),m.__size=v,m.__cache={}})(p),u=(function(m){let _=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let v=s.createBuffer(),g=m.__size,E=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,g,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v})(p),n[p.id]=u,p.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(p,f);let y=e.render.frame;r[p.id]!==y&&((function(m){let _=n[m.id],v=m.uniforms,g=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,M=v.length;E<M;E++){let x=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,I=x.length;b<I;b++){let L=x[b];if(l(L,E,b,g)===!0){let N=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],w=0;for(let U=0;U<W.length;U++){let D=W[U],j=c(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,N+w,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,w),w+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(p),r[p.id]=y)},dispose:function(){for(let p in n)s.deleteBuffer(n[p]);a=[],n={},r={}}}}var Ys=class{constructor(e={}){let{canvas:t=Cd(),context:i=null,depth:n=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:a;let u=new Uint32Array(4),f=new Int32Array(4),y=null,m=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=on,this.toneMappingExposure=1;let g=this,E=!1,M=0,x=0,b=null,I=-1,L=null,N=new ct,W=new ct,w=null,U=new Ie(0),D=0,j=t.width,re=t.height,q=1,F=null,O=null,k=new ct(0,0,j,re),X=new ct(0,0,j,re),ce=!1,S=new _s,A=!1,z=!1,ae=null,H=new qe,ne=new ve,G=new P,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function J(){return b===null?q:1}let de,K,T,oe,Z,te,ye,be,Me,De,Oe,Pe,Y,_e,Ae,me,xe,we,ot,it,B,Ee,He,ze,Q=i;function nt(C,$){for(let se=0;se<C.length;se++){let pe=C[se],fe=t.getContext(pe,$);if(fe!==null)return fe}return null}try{let C={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ai,!1),t.addEventListener("webglcontextrestored",Jt,!1),t.addEventListener("webglcontextcreationerror",Tt,!1),Q===null){let $=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&$.shift(),Q=nt($,C),Q===null)throw nt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function et(){de=new tu(Q),K=new Jd(Q,de,e),de.init(K),Ee=new yp(Q,de,K),T=new mp(Q,de,K),oe=new su(Q),Z=new ap,te=new gp(Q,de,T,Z,K,Ee,oe),ye=new Qd(g),be=new eu(g),Me=new $d(Q,K),He=new Yd(Q,de,Me,K),De=new iu(Q,Me,oe,He),Oe=new lu(Q,De,Me,oe),ot=new ou(Q,K,te),me=new Kd(Z),Pe=new rp(g,ye,be,de,K,He,me),Y=new _p(g,Z),_e=new lp,Ae=new pp(de,K),we=new qd(g,ye,be,T,Oe,d,l),xe=new fp(g,Oe,K),ze=new xp(Q,oe,K,T),it=new Zd(Q,de,oe,K),B=new nu(Q,de,oe,K),oe.programs=Pe.programs,g.capabilities=K,g.extensions=de,g.properties=Z,g.renderLists=_e,g.shadowMap=xe,g.state=T,g.info=oe}et();let lt=new tl(g,Q);function ai(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Jt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=oe.autoReset,$=xe.enabled,se=xe.autoUpdate,pe=xe.needsUpdate,fe=xe.type;et(),oe.autoReset=C,xe.enabled=$,xe.autoUpdate=se,xe.needsUpdate=pe,xe.type=fe}function Tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){let $=C.target;$.removeEventListener("dispose",Rt),(function(se){(function(pe){let fe=Z.get(pe).programs;fe!==void 0&&(fe.forEach((function(Ce){Pe.releaseProgram(Ce)})),pe.isShaderMaterial&&Pe.releaseShaderCache(pe))})(se),Z.remove(se)})($)}function Hi(C,$,se){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=Vt,C.needsUpdate=!0,he(C,$,se),C.side=cn,C.needsUpdate=!0,he(C,$,se),C.side=2):he(C,$,se)}this.xr=lt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let C=de.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=de.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(j,re,!1))},this.getSize=function(C){return C.set(j,re)},this.setSize=function(C,$,se=!0){lt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=C,re=$,t.width=Math.floor(C*q),t.height=Math.floor($*q),se===!0&&(t.style.width=C+"px",t.style.height=$+"px"),this.setViewport(0,0,C,$))},this.getDrawingBufferSize=function(C){return C.set(j*q,re*q).floor()},this.setDrawingBufferSize=function(C,$,se){j=C,re=$,q=se,t.width=Math.floor(C*se),t.height=Math.floor($*se),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(k)},this.setViewport=function(C,$,se,pe){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,$,se,pe),T.viewport(N.copy(k).multiplyScalar(q).floor())},this.getScissor=function(C){return C.copy(X)},this.setScissor=function(C,$,se,pe){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,$,se,pe),T.scissor(W.copy(X).multiplyScalar(q).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){T.setScissorTest(ce=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){O=C},this.getClearColor=function(C){return C.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(C=!0,$=!0,se=!0){let pe=0;if(C){let fe=!1;if(b!==null){let Ce=b.texture.format;fe=Ce===Gh||Ce===kh||Ce===Oh}if(fe){let Ce=b.texture.type,ke=Ce===Cn||Ce===sn||Ce===Bl||Ce===Pn||Ce===Hh||Ce===Nh,Fe=we.getClearColor(),We=we.getClearAlpha(),$e=Fe.r,Ze=Fe.g,Je=Fe.b;ke?(u[0]=$e,u[1]=Ze,u[2]=Je,u[3]=We,Q.clearBufferuiv(Q.COLOR,0,u)):(f[0]=$e,f[1]=Ze,f[2]=Je,f[3]=We,Q.clearBufferiv(Q.COLOR,0,f))}else pe|=Q.COLOR_BUFFER_BIT}$&&(pe|=Q.DEPTH_BUFFER_BIT),se&&(pe|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ai,!1),t.removeEventListener("webglcontextrestored",Jt,!1),t.removeEventListener("webglcontextcreationerror",Tt,!1),_e.dispose(),Ae.dispose(),Z.dispose(),ye.dispose(),be.dispose(),Oe.dispose(),He.dispose(),ze.dispose(),Pe.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",pi),lt.removeEventListener("sessionend",fi),ae&&(ae.dispose(),ae=null),wi.stop()},this.renderBufferDirect=function(C,$,se,pe,fe,Ce){$===null&&($=V);let ke=fe.isMesh&&fe.matrixWorld.determinant()<0,Fe=(function(At,li,Kt,Ke,Qe){li.isScene!==!0&&(li=V),te.resetTextureUnits();let As=li.fog,Wa=Ke.isMeshStandardMaterial?li.environment:null,dd=b===null?g.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Wi,ur=(Ke.isMeshStandardMaterial?be:ye).get(Ke.envMap||Wa),ud=Ke.vertexColors===!0&&!!Kt.attributes.color&&Kt.attributes.color.itemSize===4,pd=!!Kt.attributes.tangent&&(!!Ke.normalMap||Ke.anisotropy>0),fd=!!Kt.morphAttributes.position,md=!!Kt.morphAttributes.normal,gd=!!Kt.morphAttributes.color,Wl=on;Ke.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Wl=g.toneMapping));let Xl=Kt.morphAttributes.position||Kt.morphAttributes.normal||Kt.morphAttributes.color,yd=Xl!==void 0?Xl.length:0,tt=Z.get(Ke),vd=m.state.lights;if(A===!0&&(z===!0||At!==L)){let ci=At===L&&Ke.id===I;me.setState(Ke,At,ci)}let gi=!1;Ke.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==vd.state.version||tt.outputColorSpace!==dd||Qe.isBatchedMesh&&tt.batching===!1?gi=!0:Qe.isBatchedMesh||tt.batching!==!0?Qe.isInstancedMesh&&tt.instancing===!1?gi=!0:Qe.isInstancedMesh||tt.instancing!==!0?Qe.isSkinnedMesh&&tt.skinning===!1?gi=!0:Qe.isSkinnedMesh||tt.skinning!==!0?Qe.isInstancedMesh&&tt.instancingColor===!0&&Qe.instanceColor===null||Qe.isInstancedMesh&&tt.instancingColor===!1&&Qe.instanceColor!==null||tt.envMap!==ur||Ke.fog===!0&&tt.fog!==As?gi=!0:tt.numClippingPlanes===void 0||tt.numClippingPlanes===me.numPlanes&&tt.numIntersection===me.numIntersection?(tt.vertexAlphas!==ud||tt.vertexTangents!==pd||tt.morphTargets!==fd||tt.morphNormals!==md||tt.morphColors!==gd||tt.toneMapping!==Wl||K.isWebGL2===!0&&tt.morphTargetsCount!==yd)&&(gi=!0):gi=!0:gi=!0:gi=!0:gi=!0:(gi=!0,tt.__version=Ke.version);let _n=tt.currentProgram;gi===!0&&(_n=he(Ke,li,Qe));let jl=!1,Cs=!1,Xa=!1,kt=_n.getUniforms(),xn=tt.uniforms;if(T.useProgram(_n.program)&&(jl=!0,Cs=!0,Xa=!0),Ke.id!==I&&(I=Ke.id,Cs=!0),jl||L!==At){kt.setValue(Q,"projectionMatrix",At.projectionMatrix),kt.setValue(Q,"viewMatrix",At.matrixWorldInverse);let ci=kt.map.cameraPosition;ci!==void 0&&ci.setValue(Q,G.setFromMatrixPosition(At.matrixWorld)),K.logarithmicDepthBuffer&&kt.setValue(Q,"logDepthBufFC",2/(Math.log(At.far+1)/Math.LN2)),(Ke.isMeshPhongMaterial||Ke.isMeshToonMaterial||Ke.isMeshLambertMaterial||Ke.isMeshBasicMaterial||Ke.isMeshStandardMaterial||Ke.isShaderMaterial)&&kt.setValue(Q,"isOrthographic",At.isOrthographicCamera===!0),L!==At&&(L=At,Cs=!0,Xa=!0)}if(Qe.isSkinnedMesh){kt.setOptional(Q,Qe,"bindMatrix"),kt.setOptional(Q,Qe,"bindMatrixInverse");let ci=Qe.skeleton;ci&&(K.floatVertexTextures?(ci.boneTexture===null&&ci.computeBoneTexture(),kt.setValue(Q,"boneTexture",ci.boneTexture,te)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Qe.isBatchedMesh&&(kt.setOptional(Q,Qe,"batchingTexture"),kt.setValue(Q,"batchingTexture",Qe._matricesTexture,te));let ja=Kt.morphAttributes;(ja.position!==void 0||ja.normal!==void 0||ja.color!==void 0&&K.isWebGL2===!0)&&ot.update(Qe,Kt,_n),(Cs||tt.receiveShadow!==Qe.receiveShadow)&&(tt.receiveShadow=Qe.receiveShadow,kt.setValue(Q,"receiveShadow",Qe.receiveShadow)),Ke.isMeshGouraudMaterial&&Ke.envMap!==null&&(xn.envMap.value=ur,xn.flipEnvMap.value=ur.isCubeTexture&&ur.isRenderTargetTexture===!1?-1:1),Cs&&(kt.setValue(Q,"toneMappingExposure",g.toneMappingExposure),tt.needsLights&&(yi=Xa,(Si=xn).ambientLightColor.needsUpdate=yi,Si.lightProbe.needsUpdate=yi,Si.directionalLights.needsUpdate=yi,Si.directionalLightShadows.needsUpdate=yi,Si.pointLights.needsUpdate=yi,Si.pointLightShadows.needsUpdate=yi,Si.spotLights.needsUpdate=yi,Si.spotLightShadows.needsUpdate=yi,Si.rectAreaLights.needsUpdate=yi,Si.hemisphereLights.needsUpdate=yi),As&&Ke.fog===!0&&Y.refreshFogUniforms(xn,As),Y.refreshMaterialUniforms(xn,Ke,q,re,ae),ps.upload(Q,Ue(tt),xn,te));var Si,yi;if(Ke.isShaderMaterial&&Ke.uniformsNeedUpdate===!0&&(ps.upload(Q,Ue(tt),xn,te),Ke.uniformsNeedUpdate=!1),Ke.isSpriteMaterial&&kt.setValue(Q,"center",Qe.center),kt.setValue(Q,"modelViewMatrix",Qe.modelViewMatrix),kt.setValue(Q,"normalMatrix",Qe.normalMatrix),kt.setValue(Q,"modelMatrix",Qe.matrixWorld),Ke.isShaderMaterial||Ke.isRawShaderMaterial){let ci=Ke.uniformsGroups;for(let $a=0,_d=ci.length;$a<_d;$a++)if(K.isWebGL2){let $l=ci[$a];ze.update($l,_n),ze.bind($l,_n)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return _n})(C,$,se,pe,fe);T.setMaterial(pe,ke);let We=se.index,$e=1;if(pe.wireframe===!0){if(We=De.getWireframeAttribute(se),We===void 0)return;$e=2}let Ze=se.drawRange,Je=se.attributes.position,pt=Ze.start*$e,mi=(Ze.start+Ze.count)*$e;Ce!==null&&(pt=Math.max(pt,Ce.start*$e),mi=Math.min(mi,(Ce.start+Ce.count)*$e)),We!==null?(pt=Math.max(pt,0),mi=Math.min(mi,We.count)):Je!=null&&(pt=Math.max(pt,0),mi=Math.min(mi,Je.count));let Ni=mi-pt;if(Ni<0||Ni===1/0)return;let vn;He.setup(fe,pe,Fe,se,We);let ft=it;if(We!==null&&(vn=Me.get(We),ft=B,ft.setIndex(vn)),fe.isMesh)pe.wireframe===!0?(T.setLineWidth(pe.wireframeLinewidth*J()),ft.setMode(Q.LINES)):ft.setMode(Q.TRIANGLES);else if(fe.isLine){let At=pe.linewidth;At===void 0&&(At=1),T.setLineWidth(At*J()),fe.isLineSegments?ft.setMode(Q.LINES):fe.isLineLoop?ft.setMode(Q.LINE_LOOP):ft.setMode(Q.LINE_STRIP)}else fe.isPoints?ft.setMode(Q.POINTS):fe.isSprite&&ft.setMode(Q.TRIANGLES);if(fe.isBatchedMesh)ft.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else if(fe.isInstancedMesh)ft.renderInstances(pt,Ni,fe.count);else if(se.isInstancedBufferGeometry){let At=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,li=Math.min(se.instanceCount,At);ft.renderInstances(pt,Ni,li)}else ft.render(pt,Ni)},this.compile=function(C,$,se=null){se===null&&(se=C),m=Ae.get(se),m.init(),v.push(m),se.traverseVisible((function(fe){fe.isLight&&fe.layers.test($.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))})),C!==se&&C.traverseVisible((function(fe){fe.isLight&&fe.layers.test($.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))})),m.setupLights(g._useLegacyLights);let pe=new Set;return C.traverse((function(fe){let Ce=fe.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){let Fe=Ce[ke];Hi(Fe,se,fe),pe.add(Fe)}else Hi(Ce,se,fe),pe.add(Ce)})),v.pop(),m=null,pe},this.compileAsync=function(C,$,se=null){let pe=this.compile(C,$,se);return new Promise((fe=>{function Ce(){pe.forEach((function(ke){Z.get(ke).currentProgram.isReady()&&pe.delete(ke)})),pe.size!==0?setTimeout(Ce,10):fe(C)}de.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)}))};let oi=null;function pi(){wi.stop()}function fi(){wi.start()}let wi=new jh;function Ts(C,$,se,pe){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||S.intersectsSprite(C)){pe&&G.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let Ce=Oe.update(C),ke=C.material;ke.visible&&y.push(C,Ce,ke,se,G.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||S.intersectsObject(C))){let Ce=Oe.update(C),ke=C.material;if(pe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),G.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),G.copy(Ce.boundingSphere.center)),G.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(ke)){let Fe=Ce.groups;for(let We=0,$e=Fe.length;We<$e;We++){let Ze=Fe[We],Je=ke[Ze.materialIndex];Je&&Je.visible&&y.push(C,Ce,Je,se,G.z,Ze)}}else ke.visible&&y.push(C,Ce,ke,se,G.z,null)}}let fe=C.children;for(let Ce=0,ke=fe.length;Ce<ke;Ce++)Ts(fe[Ce],$,se,pe)}function Rs(C,$,se,pe){let fe=C.opaque,Ce=C.transmissive,ke=C.transparent;m.setupLightsView(se),A===!0&&me.setGlobalState(g.clippingPlanes,se),Ce.length>0&&(function(Fe,We,$e,Ze){if(($e.isScene===!0?$e.overrideMaterial:null)!==null)return;let pt=K.isWebGL2;ae===null&&(ae=new Xi(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")?Xs:Cn,minFilter:Zr,samples:pt?4:0})),g.getDrawingBufferSize(ne),pt?ae.setSize(ne.x,ne.y):ae.setSize(na(ne.x),na(ne.y));let mi=g.getRenderTarget();g.setRenderTarget(ae),g.getClearColor(U),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear();let Ni=g.toneMapping;g.toneMapping=on,ee(Fe,$e,Ze),te.updateMultisampleRenderTarget(ae),te.updateRenderTargetMipmap(ae);let vn=!1;for(let ft=0,At=We.length;ft<At;ft++){let li=We[ft],Kt=li.object,Ke=li.geometry,Qe=li.material,As=li.group;if(Qe.side===2&&Kt.layers.test(Ze.layers)){let Wa=Qe.side;Qe.side=Vt,Qe.needsUpdate=!0,ge(Kt,$e,Ze,Ke,Qe,As),Qe.side=Wa,Qe.needsUpdate=!0,vn=!0}}vn===!0&&(te.updateMultisampleRenderTarget(ae),te.updateRenderTargetMipmap(ae)),g.setRenderTarget(mi),g.setClearColor(U,D),g.toneMapping=Ni})(fe,Ce,$,se),pe&&T.viewport(N.copy(pe)),fe.length>0&&ee(fe,$,se),Ce.length>0&&ee(Ce,$,se),ke.length>0&&ee(ke,$,se),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function ee(C,$,se){let pe=$.isScene===!0?$.overrideMaterial:null;for(let fe=0,Ce=C.length;fe<Ce;fe++){let ke=C[fe],Fe=ke.object,We=ke.geometry,$e=pe===null?ke.material:pe,Ze=ke.group;Fe.layers.test(se.layers)&&ge(Fe,$,se,We,$e,Ze)}}function ge(C,$,se,pe,fe,Ce){C.onBeforeRender(g,$,se,pe,fe,Ce),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),fe.onBeforeRender(g,$,se,pe,C,Ce),fe.transparent===!0&&fe.side===2&&fe.forceSinglePass===!1?(fe.side=Vt,fe.needsUpdate=!0,g.renderBufferDirect(se,$,pe,fe,C,Ce),fe.side=cn,fe.needsUpdate=!0,g.renderBufferDirect(se,$,pe,fe,C,Ce),fe.side=2):g.renderBufferDirect(se,$,pe,fe,C,Ce),C.onAfterRender(g,$,se,pe,fe,Ce)}function he(C,$,se){$.isScene!==!0&&($=V);let pe=Z.get(C),fe=m.state.lights,Ce=m.state.shadowsArray,ke=fe.state.version,Fe=Pe.getParameters(C,fe.state,Ce,$,se),We=Pe.getProgramCacheKey(Fe),$e=pe.programs;pe.environment=C.isMeshStandardMaterial?$.environment:null,pe.fog=$.fog,pe.envMap=(C.isMeshStandardMaterial?be:ye).get(C.envMap||pe.environment),$e===void 0&&(C.addEventListener("dispose",Rt),$e=new Map,pe.programs=$e);let Ze=$e.get(We);if(Ze!==void 0){if(pe.currentProgram===Ze&&pe.lightsStateVersion===ke)return je(C,Fe),Ze}else Fe.uniforms=Pe.getUniforms(C),C.onBuild(se,Fe,g),C.onBeforeCompile(Fe,g),Ze=Pe.acquireProgram(Fe,We),$e.set(We,Ze),pe.uniforms=Fe.uniforms;let Je=pe.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Je.clippingPlanes=me.uniform),je(C,Fe),pe.needsLights=(function(pt){return pt.isMeshLambertMaterial||pt.isMeshToonMaterial||pt.isMeshPhongMaterial||pt.isMeshStandardMaterial||pt.isShadowMaterial||pt.isShaderMaterial&&pt.lights===!0})(C),pe.lightsStateVersion=ke,pe.needsLights&&(Je.ambientLightColor.value=fe.state.ambient,Je.lightProbe.value=fe.state.probe,Je.directionalLights.value=fe.state.directional,Je.directionalLightShadows.value=fe.state.directionalShadow,Je.spotLights.value=fe.state.spot,Je.spotLightShadows.value=fe.state.spotShadow,Je.rectAreaLights.value=fe.state.rectArea,Je.ltc_1.value=fe.state.rectAreaLTC1,Je.ltc_2.value=fe.state.rectAreaLTC2,Je.pointLights.value=fe.state.point,Je.pointLightShadows.value=fe.state.pointShadow,Je.hemisphereLights.value=fe.state.hemi,Je.directionalShadowMap.value=fe.state.directionalShadowMap,Je.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Je.spotShadowMap.value=fe.state.spotShadowMap,Je.spotLightMatrix.value=fe.state.spotLightMatrix,Je.spotLightMap.value=fe.state.spotLightMap,Je.pointShadowMap.value=fe.state.pointShadowMap,Je.pointShadowMatrix.value=fe.state.pointShadowMatrix),pe.currentProgram=Ze,pe.uniformsList=null,Ze}function Ue(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=ps.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function je(C,$){let se=Z.get(C);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}wi.setAnimationLoop((function(C){oi&&oi(C)})),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(C){oi=C,lt.setAnimationLoop(C),C===null?wi.stop():wi.start()},lt.addEventListener("sessionstart",pi),lt.addEventListener("sessionend",fi),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera($),$=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(g,C,$,b),m=Ae.get(C,v.length),m.init(),v.push(m),H.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),S.setFromProjectionMatrix(H),z=this.localClippingEnabled,A=me.init(this.clippingPlanes,z),y=_e.get(C,_.length),y.init(),_.push(y),Ts(C,$,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(F,O),this.info.render.frame++,A===!0&&me.beginShadows();let se=m.state.shadowsArray;if(xe.render(se,C,$),A===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset(),we.render(y,C),m.setupLights(g._useLegacyLights),$.isArrayCamera){let pe=$.cameras;for(let fe=0,Ce=pe.length;fe<Ce;fe++){let ke=pe[fe];Rs(y,C,ke,ke.viewport)}}else Rs(y,C,$);b!==null&&(te.updateMultisampleRenderTarget(b),te.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(g,C,$),He.resetDefaultState(),I=-1,L=null,v.pop(),m=v.length>0?v[v.length-1]:null,_.pop(),y=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,$,se){Z.get(C.texture).__webglTexture=$,Z.get(C.depthTexture).__webglTexture=se;let pe=Z.get(C);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=se===void 0,pe.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,$){let se=Z.get(C);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,se=0){b=C,M=$,x=se;let pe=!0,fe=null,Ce=!1,ke=!1;if(C){let Fe=Z.get(C);Fe.__useDefaultFramebuffer!==void 0?(T.bindFramebuffer(Q.FRAMEBUFFER,null),pe=!1):Fe.__webglFramebuffer===void 0?te.setupRenderTarget(C):Fe.__hasExternalTextures&&te.rebindTextures(C,Z.get(C.texture).__webglTexture,Z.get(C.depthTexture).__webglTexture);let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ke=!0);let $e=Z.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(fe=Array.isArray($e[$])?$e[$][se]:$e[$],Ce=!0):fe=K.isWebGL2&&C.samples>0&&te.useMultisampledRTT(C)===!1?Z.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?$e[se]:$e,N.copy(C.viewport),W.copy(C.scissor),w=C.scissorTest}else N.copy(k).multiplyScalar(q).floor(),W.copy(X).multiplyScalar(q).floor(),w=ce;if(T.bindFramebuffer(Q.FRAMEBUFFER,fe)&&K.drawBuffers&&pe&&T.drawBuffers(C,fe),T.viewport(N),T.scissor(W),T.setScissorTest(w),Ce){let Fe=Z.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Fe.__webglTexture,se)}else if(ke){let Fe=Z.get(C.texture),We=$||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Fe.__webglTexture,se||0,We)}I=-1},this.readRenderTargetPixels=function(C,$,se,pe,fe,Ce,ke){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke]),Fe){T.bindFramebuffer(Q.FRAMEBUFFER,Fe);try{let We=C.texture,$e=We.format,Ze=We.type;if($e!==Ri&&Ee.convert($e)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Je=Ze===Xs&&(de.has("EXT_color_buffer_half_float")||K.isWebGL2&&de.has("EXT_color_buffer_float"));if(!(Ze===Cn||Ee.convert(Ze)===Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)||Ze===rn&&(K.isWebGL2||de.has("OES_texture_float")||de.has("WEBGL_color_buffer_float"))||Je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=C.width-pe&&se>=0&&se<=C.height-fe&&Q.readPixels($,se,pe,fe,Ee.convert($e),Ee.convert(Ze),Ce)}finally{let We=b!==null?Z.get(b).__webglFramebuffer:null;T.bindFramebuffer(Q.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(C,$,se=0){let pe=Math.pow(2,-se),fe=Math.floor($.image.width*pe),Ce=Math.floor($.image.height*pe);te.setTexture2D($,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,se,0,0,C.x,C.y,fe,Ce),T.unbindTexture()},this.copyTextureToTexture=function(C,$,se,pe=0){let fe=$.image.width,Ce=$.image.height,ke=Ee.convert(se.format),Fe=Ee.convert(se.type);te.setTexture2D(se,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,se.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,se.unpackAlignment),$.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,pe,C.x,C.y,fe,Ce,ke,Fe,$.image.data):$.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,pe,C.x,C.y,$.mipmaps[0].width,$.mipmaps[0].height,ke,$.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,pe,C.x,C.y,ke,Fe,$.image),pe===0&&se.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),T.unbindTexture()},this.copyTextureToTexture3D=function(C,$,se,pe,fe=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ce=C.max.x-C.min.x+1,ke=C.max.y-C.min.y+1,Fe=C.max.z-C.min.z+1,We=Ee.convert(pe.format),$e=Ee.convert(pe.type),Ze;if(pe.isData3DTexture)te.setTexture3D(pe,0),Ze=Q.TEXTURE_3D;else{if(!pe.isDataArrayTexture&&!pe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");te.setTexture2DArray(pe,0),Ze=Q.TEXTURE_2D_ARRAY}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,pe.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,pe.unpackAlignment);let Je=Q.getParameter(Q.UNPACK_ROW_LENGTH),pt=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),mi=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Ni=Q.getParameter(Q.UNPACK_SKIP_ROWS),vn=Q.getParameter(Q.UNPACK_SKIP_IMAGES),ft=se.isCompressedTexture?se.mipmaps[fe]:se.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,ft.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ft.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,C.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,C.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?Q.texSubImage3D(Ze,fe,$.x,$.y,$.z,Ce,ke,Fe,We,$e,ft.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Q.compressedTexSubImage3D(Ze,fe,$.x,$.y,$.z,Ce,ke,Fe,We,ft.data)):Q.texSubImage3D(Ze,fe,$.x,$.y,$.z,Ce,ke,Fe,We,$e,ft),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Je),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,pt),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,mi),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Ni),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,vn),fe===0&&pe.generateMipmaps&&Q.generateMipmap(Ze),T.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?te.setTextureCube(C,0):C.isData3DTexture?te.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?te.setTexture2DArray(C,0):te.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){M=0,x=0,b=null,T.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ol?"display-p3":"srgb",t.unpackColorSpace=at.workingColorSpace===Na?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?In:zh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===In?xt:Wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},il=class extends Ys{};il.prototype.isWebGL1Renderer=!0;var ma=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ga=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},nl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new P,ya=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zs=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Hs=new P,os=new P,ls=new P,cs=new ve,Ns=new ve,Kh=new qe,Br=new P,Bs=new P,Or=new P,dh=new ve,wo=new ve,uh=new ve,va=class extends Ht{constructor(e=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nl(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new ya(i,3,0,!1)),as.setAttribute("uv",new ya(i,2,3,!1))}this.geometry=as,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Kh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;kr(Br.set(-.5,-.5,0),ls,a,os,n,r),kr(Bs.set(.5,-.5,0),ls,a,os,n,r),kr(Or.set(.5,.5,0),ls,a,os,n,r),dh.set(0,0),wo.set(1,0),uh.set(1,1);let o=e.ray.intersectTriangle(Br,Bs,Or,!1,Hs);if(o===null&&(kr(Bs.set(-.5,.5,0),ls,a,os,n,r),wo.set(0,1),o=e.ray.intersectTriangle(Br,Or,Bs,!1,Hs),o===null))return;let l=e.ray.origin.distanceTo(Hs);l<e.near||l>e.far||t.push({distance:l,point:Hs.clone(),uv:an.getInterpolation(Hs,Br,Bs,Or,dh,wo,uh,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function kr(s,e,t,i,n,r){cs.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Ns.x=r*cs.x-n*cs.y,Ns.y=n*cs.x+r*cs.y):Ns.copy(cs),s.copy(e),s.x+=Ns.x,s.y+=Ns.y,s.applyMatrix4(Kh)}var lf=new P,cf=new P;var hf=new P,df=new ct,uf=new ct,pf=new P,ff=new qe,mf=new P,gf=new Di,yf=new qe,vf=new ji;var _a=class extends si{constructor(e=null,t=1,i=1,n,r,a,o,l,c=1003,h=1003,p,d){super(null,a,o,l,c,h,n,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_f=new qe,xf=new qe;var Ef=new qe,Mf=new qe;var bf=new Ii,wf=new qe,Sf=new R,Tf=new Di;var sl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let r=i[this.index];n.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var Rf=new qe,Af=new qe,Cf=new qe,Pf=new qe,Lf=new _s,If=new Ii,Df=new Di,Uf=new P,Hf=new sl,Nf=new R;var xa=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ph=new P,fh=new P,mh=new qe,So=new ji,Gr=new Di,rl=class extends Ht{constructor(e=new st,t=new xa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)ph.fromBufferAttribute(t,n-1),fh.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ph.distanceTo(fh);e.setAttribute("lineDistance",new Be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(n),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;mh.copy(n).invert(),So.copy(e.ray).applyMatrix4(mh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new P,h=new P,p=new P,d=new P,u=this.isLineSegments?2:1,f=i.index,y=i.attributes.position;if(f!==null)for(let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count)-1;m<_;m+=u){let v=f.getX(m),g=f.getX(m+1);if(c.fromBufferAttribute(y,v),h.fromBufferAttribute(y,g),So.distanceSqToSegment(c,h,d,p)>l)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),_=Math.min(y.count,a.start+a.count)-1;m<_;m+=u){if(c.fromBufferAttribute(y,m),h.fromBufferAttribute(y,m+1),So.distanceSqToSegment(c,h,d,p)>l)continue;d.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(d);v<e.near||v>e.far||t.push({distance:v,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}},gh=new P,yh=new P,al=class extends rl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)gh.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+gh.distanceTo(yh);e.setAttribute("lineDistance",new Be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dn=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vh=new qe,ol=new ji,Fr=new Di,zr=new P,Dn=class extends Ht{constructor(e=new st,t=new dn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(n),Fr.radius+=r,e.ray.intersectsSphere(Fr)===!1)return;vh.copy(n).invert(),ol.copy(e.ray).applyMatrix4(vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);p<d;p++){let u=c.getX(p);zr.fromBufferAttribute(h,u),_h(zr,u,l,n,e,t,this)}else for(let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);p<d;p++)zr.fromBufferAttribute(h,p),_h(zr,p,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function _h(s,e,t,i,n,r,a){let o=ol.distanceSqToPoint(s);if(o<t){let l=new P;ol.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Un=class extends si{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(r-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new ve:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,n=[],r=[],a=[],o=new P,l=new qe;for(let u=0;u<=e;u++){let f=u/e;n[u]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),p=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(n[u-1],n[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(wt(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,f))}a[u].crossVectors(n[u],r[u])}if(t===!0){let u=Math.acos(wt(r[0].dot(r[e]),-1,1));u/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],u*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Js=class extends di{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ve,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*p+this.aX,c=d*p+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends Js{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,u*=h,n(a,o,d,u)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var Vr=new P,To=new Gl,Ro=new Gl,Ao=new Gl,cl=class extends di{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new P){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=n[(c-1)%r]:(Vr.subVectors(n[0],n[1]).add(n[0]),o=Vr);let p=n[c%r],d=n[(c+1)%r];if(this.closed||c+2<r?l=n[(c+2)%r]:(Vr.subVectors(n[r-1],n[r-2]).add(n[r-1]),l=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(p),u),y=Math.pow(p.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(l),u);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),To.initNonuniformCatmullRom(o.x,p.x,d.x,l.x,f,y,m),Ro.initNonuniformCatmullRom(o.y,p.y,d.y,l.y,f,y,m),Ao.initNonuniformCatmullRom(o.z,p.z,d.z,l.z,f,y,m)}else this.curveType==="catmullrom"&&(To.initCatmullRom(o.x,p.x,d.x,l.x,this.tension),Ro.initCatmullRom(o.y,p.y,d.y,l.y,this.tension),Ao.initCatmullRom(o.z,p.z,d.z,l.z,this.tension));return i.set(To.calc(h),Ro.calc(h),Ao.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xh(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function zs(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function Vs(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Ea=class extends di{constructor(e=new ve,t=new ve,i=new ve,n=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ve){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,n.x,r.x,a.x,o.x),Vs(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends di{constructor(e=new P,t=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new P){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,n.x,r.x,a.x,o.x),Vs(e,n.y,r.y,a.y,o.y),Vs(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends di{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends di{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends di{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(zs(e,n.x,r.x,a.x),zs(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends di{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(zs(e,n.x,r.x,a.x),zs(e,n.y,r.y,a.y),zs(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],p=n[a>n.length-3?n.length-1:a+2];return i.set(xh(o,l.x,c.x,h.x,p.x),xh(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ve().fromArray(n))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:cl,CubicBezierCurve:Ea,CubicBezierCurve3:hl,EllipseCurve:Js,LineCurve:Ma,LineCurve3:dl,QuadraticBezierCurve:ba,QuadraticBezierCurve3:wa,SplineCurve:Sa}),ul=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Ta[n.type]().fromJSON(n))}return this}},Ks=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ma(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new ba(this.currentPoint.clone(),new ve(e,t),new ve(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new Ea(this.currentPoint.clone(),new ve(e,t),new ve(i,n),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let c=new Js(e,t,i,n,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ra=class s extends st{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=wt(n,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,p=new P,d=new ve,u=new P,f=new P,y=new P,m=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,u.x=1*_,u.y=-m,u.z=0*_,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,u.x=1*_,u.y=-m,u.z=0*_,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(f)}for(let v=0;v<=t;v++){let g=i+v*h*n,E=Math.sin(g),M=Math.cos(g);for(let x=0;x<=e.length-1;x++){p.x=e[x].x*E,p.y=e[x].y,p.z=e[x].x*M,a.push(p.x,p.y,p.z),d.x=v/t,d.y=x/(e.length-1),o.push(d.x,d.y);let b=l[3*x+0]*E,I=l[3*x+1],L=l[3*x+0]*M;c.push(b,I,L)}}for(let v=0;v<t;v++)for(let g=0;g<e.length-1;g++){let E=g+v*e.length,M=E,x=E+e.length,b=E+e.length+1,I=E+1;r.push(M,x,I),r.push(b,I,x)}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Qs=class s extends Ra{constructor(e=1,t=1,i=4,n=8){let r=new Ks;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},pl=class s extends st{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let u=i+p/t*n;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Re=class s extends st{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],p=[],d=[],u=[],f=0,y=[],m=i/2,_=0;function v(g){let E=f,M=new ve,x=new P,b=0,I=g===!0?e:t,L=g===!0?1:-1;for(let W=1;W<=n;W++)p.push(0,m*L,0),d.push(0,L,0),u.push(.5,.5),f++;let N=f;for(let W=0;W<=n;W++){let w=W/n*l+o,U=Math.cos(w),D=Math.sin(w);x.x=I*D,x.y=m*L,x.z=I*U,p.push(x.x,x.y,x.z),d.push(0,L,0),M.x=.5*U+.5,M.y=.5*D*L+.5,u.push(M.x,M.y),f++}for(let W=0;W<n;W++){let w=E+W,U=N+W;g===!0?h.push(U,U+1,w):h.push(U+1,U,w),b+=3}c.addGroup(_,b,g===!0?1:2),_+=b}(function(){let g=new P,E=new P,M=0,x=(t-e)/i;for(let b=0;b<=r;b++){let I=[],L=b/r,N=L*(t-e)+e;for(let W=0;W<=n;W++){let w=W/n,U=w*l+o,D=Math.sin(U),j=Math.cos(U);E.x=N*D,E.y=-L*i+m,E.z=N*j,p.push(E.x,E.y,E.z),g.set(D,x,j).normalize(),d.push(g.x,g.y,g.z),u.push(w,1-L),I.push(f++)}y.push(I)}for(let b=0;b<n;b++)for(let I=0;I<r;I++){let L=y[I][b],N=y[I+1][b],W=y[I+1][b+1],w=y[I][b+1];h.push(L,N,w),h.push(N,W,w),M+=6}c.addGroup(_,M,0),_+=M})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gt=class s extends Re{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hn=class s extends st{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(d,u,f,y){let m=y+1,_=[];for(let v=0;v<=m;v++){_[v]=[];let g=d.clone().lerp(f,v/m),E=u.clone().lerp(f,v/m),M=m-v;for(let x=0;x<=M;x++)_[v][x]=x===0&&v===m?g:g.clone().lerp(E,x/M)}for(let v=0;v<m;v++)for(let g=0;g<2*(m-v)-1;g++){let E=Math.floor(g/2);g%2==0?(l(_[v][E+1]),l(_[v+1][E]),l(_[v][E])):(l(_[v][E+1]),l(_[v+1][E+1]),l(_[v+1][E]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,u){let f=3*d;u.x=e[f+0],u.y=e[f+1],u.z=e[f+2]}function h(d,u,f,y){y<0&&d.x===1&&(a[u]=d.x-1),f.x===0&&f.z===0&&(a[u]=y/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}(function(d){let u=new P,f=new P,y=new P;for(let m=0;m<t.length;m+=3)c(t[m+0],u),c(t[m+1],f),c(t[m+2],y),o(u,f,y,d)})(n),(function(d){let u=new P;for(let f=0;f<r.length;f+=3)u.x=r[f+0],u.y=r[f+1],u.z=r[f+2],u.normalize().multiplyScalar(d),r[f+0]=u.x,r[f+1]=u.y,r[f+2]=u.z})(i),(function(){let d=new P;for(let f=0;f<r.length;f+=3){d.x=r[f+0],d.y=r[f+1],d.z=r[f+2];let y=p(d)/2/Math.PI+.5,m=(u=d,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+.5);a.push(y,1-m)}var u;(function(){let f=new P,y=new P,m=new P,_=new P,v=new ve,g=new ve,E=new ve;for(let M=0,x=0;M<r.length;M+=9,x+=6){f.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),v.set(a[x+0],a[x+1]),g.set(a[x+2],a[x+3]),E.set(a[x+4],a[x+5]),_.copy(f).add(y).add(m).divideScalar(3);let b=p(_);h(v,x+0,f,b),h(g,x+2,y,b),h(E,x+4,m,b)}})(),(function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],m=a[f+2],_=a[f+4],v=Math.max(y,m,_),g=Math.min(y,m,_);v>.9&&g<.1&&(y<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),_<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Bt=class s extends Hn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Wr=new P,Xr=new P,Co=new P,jr=new an,fl=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(ds*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),d={},u=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:y,b:m,c:_}=jr;if(y.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),jr.getNormal(Co),p[0]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,p[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,p[2]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let v=0;v<3;v++){let g=(v+1)%3,E=p[v],M=p[g],x=jr[h[v]],b=jr[h[g]],I=`${E}_${M}`,L=`${M}_${E}`;L in d&&d[L]?(Co.dot(d[L].normal)<=r&&(u.push(x.x,x.y,x.z),u.push(b.x,b.y,b.z)),d[L]=null):I in d||(d[I]={index0:c[v],index1:c[g],normal:Co.clone()})}}for(let f in d)if(d[f]){let{index0:y,index1:m}=d[f];Wr.fromBufferAttribute(o,y),Xr.fromBufferAttribute(o,m),u.push(Wr.x,Wr.y,Wr.z),u.push(Xr.x,Xr.y,Xr.z)}this.setAttribute("position",new Be(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qi=class extends Ks{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Ks().fromJSON(n))}return this}},Ep=function(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Eh(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,p,d,u;if(i&&(r=(function(f,y,m,_){let v=[],g,E,M,x,b;for(g=0,E=y.length;g<E;g++)M=y[g]*_,x=g<E-1?y[g+1]*_:f.length,b=Eh(f,M,x,_,!1),b===b.next&&(b.steiner=!0),v.push(Cp(b));for(v.sort(Tp),g=0;g<v.length;g++)m=Rp(v[g],m);return m})(s,e,r,t)),s.length>80*t){o=c=s[0],l=h=s[1];for(let f=t;f<n;f+=t)p=s[f],d=s[f+1],p<o&&(o=p),d<l&&(l=d),p>c&&(c=p),d>h&&(h=d);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return er(r,a,t,o,l,u,0),a};function Eh(s,e,t,i,n){let r,a;if(n===(function(o,l,c,h){let p=0;for(let d=l,u=c-h;d<c;d+=h)p+=(o[u]-o[d])*(o[d+1]+o[u+1]),u=d;return p})(s,e,t,i)>0)for(r=e;r<t;r+=i)a=Mh(r,s[r],s[r+1],a);else for(r=t-i;r>=e;r-=i)a=Mh(r,s[r],s[r+1],a);return a&&Oa(a,a.next)&&(ir(a),a=a.next),a}function Nn(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!Oa(i,i.next)&&mt(i.prev,i,i.next)!==0)i=i.next;else{if(ir(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function er(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(h,p,d,u){let f=h;do f.z===0&&(f.z=ml(f.x,f.y,p,d,u)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(y){let m,_,v,g,E,M,x,b,I=1;do{for(_=y,y=null,E=null,M=0;_;){for(M++,v=_,x=0,m=0;m<I&&(x++,v=v.nextZ,v);m++);for(b=I;x>0||b>0&&v;)x!==0&&(b===0||!v||_.z<=v.z)?(g=_,_=_.nextZ,x--):(g=v,v=v.nextZ,b--),E?E.nextZ=g:y=g,g.prevZ=E,E=g;_=v}E.nextZ=null,I*=2}while(M>1)})(f)})(s,i,n,r);let o,l,c=s;for(;s.prev!==s.next;)if(o=s.prev,l=s.next,r?bp(s,i,n,r):Mp(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ir(s),s=l.next,c=l.next;else if((s=l)===c){a?a===1?er(s=wp(Nn(s),e,t),e,t,i,n,r,2):a===2&&Sp(s,e,t,i,n,r):er(Nn(s),e,t,i,n,r,1);break}}function Mp(s){let e=s.prev,t=s,i=s.next;if(mt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<r?n<a?n:a:r<a?r:a,p=o<l?o<c?o:c:l<c?l:c,d=n>r?n>a?n:a:r>a?r:a,u=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=p&&f.y<=u&&hs(n,o,r,l,a,c,f.x,f.y)&&mt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function bp(s,e,t,i){let n=s.prev,r=s,a=s.next;if(mt(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,p=r.y,d=a.y,u=o<l?o<c?o:c:l<c?l:c,f=h<p?h<d?h:d:p<d?p:d,y=o>l?o>c?o:c:l>c?l:c,m=h>p?h>d?h:d:p>d?p:d,_=ml(u,f,e,t,i),v=ml(y,m,e,t,i),g=s.prevZ,E=s.nextZ;for(;g&&g.z>=_&&E&&E.z<=v;){if(g.x>=u&&g.x<=y&&g.y>=f&&g.y<=m&&g!==n&&g!==a&&hs(o,h,l,p,c,d,g.x,g.y)&&mt(g.prev,g,g.next)>=0||(g=g.prevZ,E.x>=u&&E.x<=y&&E.y>=f&&E.y<=m&&E!==n&&E!==a&&hs(o,h,l,p,c,d,E.x,E.y)&&mt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;g&&g.z>=_;){if(g.x>=u&&g.x<=y&&g.y>=f&&g.y<=m&&g!==n&&g!==a&&hs(o,h,l,p,c,d,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;E&&E.z<=v;){if(E.x>=u&&E.x<=y&&E.y>=f&&E.y<=m&&E!==n&&E!==a&&hs(o,h,l,p,c,d,E.x,E.y)&&mt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function wp(s,e,t){let i=s;do{let n=i.prev,r=i.next.next;!Oa(n,r)&&Qh(n,i,i.next,r)&&tr(n,r)&&tr(r,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ir(i),ir(i.next),i=s=r),i=i.next}while(i!==s);return Nn(i)}function Sp(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pp(a,o)){let l=ed(a,o);return a=Nn(a,a.next),l=Nn(l,l.next),er(a,e,t,i,n,r,0),void er(l,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function Tp(s,e){return s.x-e.x}function Rp(s,e){let t=(function(n,r){let a,o=r,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let p=a,d=a.x,u=a.y,f,y=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&hs(h<u?c:l,h,d,u,h<u?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),tr(o,n)&&(f<y||f===y&&(o.x>a.x||o.x===a.x&&Ap(a,o)))&&(a=o,y=f)),o=o.next;while(o!==p);return a})(s,e);if(!t)return e;let i=ed(t,s);return Nn(i,i.next),Nn(t,t.next)}function Ap(s,e){return mt(s.prev,s,e.prev)<0&&mt(e.next,s,s.next)<0}function ml(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Cp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function hs(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function Pp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Qh(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(tr(s,e)&&tr(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(mt(s.prev,s,e.prev)||mt(s,e.prev,e))||Oa(s,e)&&mt(s.prev,s,s.next)>0&&mt(e.prev,e,e.next)>0)}function mt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Oa(s,e){return s.x===e.x&&s.y===e.y}function Qh(s,e,t,i){let n=qr(mt(s,e,t)),r=qr(mt(s,e,i)),a=qr(mt(t,i,s)),o=qr(mt(t,i,e));return n!==r&&a!==o||!(n!==0||!$r(s,t,e))||!(r!==0||!$r(s,i,e))||!(a!==0||!$r(t,s,i))||!(o!==0||!$r(t,e,i))}function $r(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function qr(s){return s>0?1:s<0?-1:0}function tr(s,e){return mt(s.prev,s,s.next)<0?mt(s,e,s.next)>=0&&mt(s,s.prev,e)>=0:mt(s,e,s.prev)<0||mt(s,s.next,e)<0}function ed(s,e){let t=new gl(s.i,s.x,s.y),i=new gl(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Mh(s,e,t,i){let n=new gl(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ln=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];bh(e),wh(i,e);let a=e.length;t.forEach(bh);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,wh(i,t[l]);let o=Ep(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function wh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var un=class s extends st{constructor(e=new qi([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Lp,g,E,M,x,b,I=!1;_&&(g=_.getSpacedPoints(h),I=!0,d=!1,E=_.computeFrenetFrames(h,!1),M=new P,x=new P,b=new P),d||(m=0,u=0,f=0,y=0);let L=o.extractPoints(c),N=L.shape,W=L.holes;if(!ln.isClockWise(N)){N=N.reverse();for(let G=0,V=W.length;G<V;G++){let J=W[G];ln.isClockWise(J)&&(W[G]=J.reverse())}}let w=ln.triangulateShape(N,W),U=N;for(let G=0,V=W.length;G<V;G++){let J=W[G];N=N.concat(J)}function D(G,V,J){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(V,J)}let j=N.length,re=w.length;function q(G,V,J){let de,K,T,oe=G.x-V.x,Z=G.y-V.y,te=J.x-G.x,ye=J.y-G.y,be=oe*oe+Z*Z,Me=oe*ye-Z*te;if(Math.abs(Me)>Number.EPSILON){let De=Math.sqrt(be),Oe=Math.sqrt(te*te+ye*ye),Pe=V.x-Z/De,Y=V.y+oe/De,_e=((J.x-ye/Oe-Pe)*ye-(J.y+te/Oe-Y)*te)/(oe*ye-Z*te);de=Pe+oe*_e-G.x,K=Y+Z*_e-G.y;let Ae=de*de+K*K;if(Ae<=2)return new ve(de,K);T=Math.sqrt(Ae/2)}else{let De=!1;oe>Number.EPSILON?te>Number.EPSILON&&(De=!0):oe<-Number.EPSILON?te<-Number.EPSILON&&(De=!0):Math.sign(Z)===Math.sign(ye)&&(De=!0),De?(de=-Z,K=oe,T=Math.sqrt(be)):(de=oe,K=Z,T=Math.sqrt(be/2))}return new ve(de/T,K/T)}let F=[];for(let G=0,V=U.length,J=V-1,de=G+1;G<V;G++,J++,de++)J===V&&(J=0),de===V&&(de=0),F[G]=q(U[G],U[J],U[de]);let O=[],k,X=F.concat();for(let G=0,V=W.length;G<V;G++){let J=W[G];k=[];for(let de=0,K=J.length,T=K-1,oe=de+1;de<K;de++,T++,oe++)T===K&&(T=0),oe===K&&(oe=0),k[de]=q(J[de],J[T],J[oe]);O.push(k),X=X.concat(k)}for(let G=0;G<m;G++){let V=G/m,J=u*Math.cos(V*Math.PI/2),de=f*Math.sin(V*Math.PI/2)+y;for(let K=0,T=U.length;K<T;K++){let oe=D(U[K],F[K],de);A(oe.x,oe.y,-J)}for(let K=0,T=W.length;K<T;K++){let oe=W[K];k=O[K];for(let Z=0,te=oe.length;Z<te;Z++){let ye=D(oe[Z],k[Z],de);A(ye.x,ye.y,-J)}}}let ce=f+y;for(let G=0;G<j;G++){let V=d?D(N[G],X[G],ce):N[G];I?(x.copy(E.normals[0]).multiplyScalar(V.x),M.copy(E.binormals[0]).multiplyScalar(V.y),b.copy(g[0]).add(x).add(M),A(b.x,b.y,b.z)):A(V.x,V.y,0)}for(let G=1;G<=h;G++)for(let V=0;V<j;V++){let J=d?D(N[V],X[V],ce):N[V];I?(x.copy(E.normals[G]).multiplyScalar(J.x),M.copy(E.binormals[G]).multiplyScalar(J.y),b.copy(g[G]).add(x).add(M),A(b.x,b.y,b.z)):A(J.x,J.y,p/h*G)}for(let G=m-1;G>=0;G--){let V=G/m,J=u*Math.cos(V*Math.PI/2),de=f*Math.sin(V*Math.PI/2)+y;for(let K=0,T=U.length;K<T;K++){let oe=D(U[K],F[K],de);A(oe.x,oe.y,p+J)}for(let K=0,T=W.length;K<T;K++){let oe=W[K];k=O[K];for(let Z=0,te=oe.length;Z<te;Z++){let ye=D(oe[Z],k[Z],de);I?A(ye.x,ye.y+g[h-1].y,g[h-1].x+J):A(ye.x,ye.y,p+J)}}}function S(G,V){let J=G.length;for(;--J>=0;){let de=J,K=J-1;K<0&&(K=G.length-1);for(let T=0,oe=h+2*m;T<oe;T++){let Z=j*T,te=j*(T+1);ae(V+de+Z,V+K+Z,V+K+te,V+de+te)}}}function A(G,V,J){l.push(G),l.push(V),l.push(J)}function z(G,V,J){H(G),H(V),H(J);let de=n.length/3,K=v.generateTopUV(i,n,de-3,de-2,de-1);ne(K[0]),ne(K[1]),ne(K[2])}function ae(G,V,J,de){H(G),H(V),H(de),H(V),H(J),H(de);let K=n.length/3,T=v.generateSideWallUV(i,n,K-6,K-3,K-2,K-1);ne(T[0]),ne(T[1]),ne(T[3]),ne(T[1]),ne(T[2]),ne(T[3])}function H(G){n.push(l[3*G+0]),n.push(l[3*G+1]),n.push(l[3*G+2])}function ne(G){r.push(G.x),r.push(G.y)}(function(){let G=n.length/3;if(d){let V=0,J=j*V;for(let de=0;de<re;de++){let K=w[de];z(K[2]+J,K[1]+J,K[0]+J)}V=h+2*m,J=j*V;for(let de=0;de<re;de++){let K=w[de];z(K[0]+J,K[1]+J,K[2]+J)}}else{for(let V=0;V<re;V++){let J=w[V];z(J[2],J[1],J[0])}for(let V=0;V<re;V++){let J=w[V];z(J[0]+j*h,J[1]+j*h,J[2]+j*h)}}i.addGroup(G,n.length/3-G,0)})(),(function(){let G=n.length/3,V=0;S(U,V),V+=U.length;for(let J=0,de=W.length;J<de;J++){let K=W[J];S(K,V),V+=K.length}i.addGroup(G,n.length/3-G,1)})()}this.setAttribute("position",new Be(n,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Ta[n.type]().fromJSON(n)),new s(i,e.options)}},Lp={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ve(r,a),new ve(o,l),new ve(c,h)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],p=e[3*i+2],d=e[3*n],u=e[3*n+1],f=e[3*n+2],y=e[3*r],m=e[3*r+1],_=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-p),new ve(d,1-f),new ve(y,1-_)]:[new ve(o,1-l),new ve(h,1-p),new ve(u,1-f),new ve(m,1-_)]}},pn=class s extends Hn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Lt=class s extends Hn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},nr=class s extends st{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/(n=Math.max(1,n)),u=new P,f=new ve;for(let y=0;y<=n;y++){for(let m=0;m<=i;m++){let _=r+m/i*a;u.x=p*Math.cos(_),u.y=p*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,h.push(f.x,f.y)}p+=d}for(let y=0;y<n;y++){let m=y*(i+1);for(let _=0;_<i;_++){let v=_+m,g=v,E=v+i+1,M=v+i+2,x=v+1;o.push(g,E,x),o.push(E,M,x)}}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},yl=class s extends st{constructor(e=new qi([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=n.length/3,d=h.extractPoints(t),u=d.shape,f=d.holes;ln.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,_=f.length;m<_;m++){let v=f[m];ln.isClockWise(v)===!0&&(f[m]=v.reverse())}let y=ln.triangulateShape(u,f);for(let m=0,_=f.length;m<_;m++){let v=f[m];u=u.concat(v)}for(let m=0,_=u.length;m<_;m++){let v=u[m];n.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,_=y.length;m<_;m++){let v=y[m],g=v[0]+p,E=v[1]+p,M=v[2]+p;i.push(g,E,M),l+=3}}this.setIndex(i),this.setAttribute("position",new Be(n,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},yt=class s extends st{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new P,d=new P,u=[],f=[],y=[],m=[];for(let _=0;_<=i;_++){let v=[],g=_/i,E=0;_===0&&a===0?E=.5/t:_===i&&l===Math.PI&&(E=-.5/t);for(let M=0;M<=t;M++){let x=M/t;p.x=-e*Math.cos(n+x*r)*Math.sin(a+g*o),p.y=e*Math.cos(a+g*o),p.z=e*Math.sin(n+x*r)*Math.sin(a+g*o),f.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),m.push(x+E,1-g),v.push(c++)}h.push(v)}for(let _=0;_<i;_++)for(let v=0;v<t;v++){let g=h[_][v+1],E=h[_][v],M=h[_+1][v],x=h[_+1][v+1];(_!==0||a>0)&&u.push(g,E,x),(_!==i-1||l<Math.PI)&&u.push(E,M,x)}this.setIndex(u),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(y,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},vl=class s extends Hn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},bi=class s extends st{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new P,p=new P,d=new P;for(let u=0;u<=i;u++)for(let f=0;f<=n;f++){let y=f/n*r,m=u/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(p,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/n),c.push(u/i)}for(let u=1;u<=i;u++)for(let f=1;f<=n;f++){let y=(n+1)*u+f-1,m=(n+1)*(u-1)+f-1,_=(n+1)*(u-1)+f,v=(n+1)*u+f;a.push(y,m,v),a.push(m,_,v)}this.setIndex(a),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_l=class s extends st{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],p=new P,d=new P,u=new P,f=new P,y=new P,m=new P,_=new P;for(let g=0;g<=i;++g){let E=g/i*r*Math.PI*2;v(E,r,a,e,u),v(E+.01,r,a,e,f),m.subVectors(f,u),_.addVectors(f,u),y.crossVectors(m,_),_.crossVectors(y,m),y.normalize(),_.normalize();for(let M=0;M<=n;++M){let x=M/n*Math.PI*2,b=-t*Math.cos(x),I=t*Math.sin(x);p.x=u.x+(b*_.x+I*y.x),p.y=u.y+(b*_.y+I*y.y),p.z=u.z+(b*_.z+I*y.z),l.push(p.x,p.y,p.z),d.subVectors(p,u).normalize(),c.push(d.x,d.y,d.z),h.push(g/i),h.push(M/n)}}for(let g=1;g<=i;g++)for(let E=1;E<=n;E++){let M=(n+1)*(g-1)+(E-1),x=(n+1)*g+(E-1),b=(n+1)*g+E,I=(n+1)*(g-1)+E;o.push(M,x,I),o.push(x,b,I)}function v(g,E,M,x,b){let I=Math.cos(g),L=Math.sin(g),N=M/E*g,W=Math.cos(N);b.x=x*(2+W)*.5*I,b.y=x*(2+W)*L*.5,b.z=x*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xl=class s extends st{constructor(e=new wa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ve,h=new P,p=[],d=[],u=[],f=[];function y(m){h=e.getPointAt(m/t,h);let _=a.normals[m],v=a.binormals[m];for(let g=0;g<=n;g++){let E=g/n*Math.PI*2,M=Math.sin(E),x=-Math.cos(E);l.x=x*_.x+M*v.x,l.y=x*_.y+M*v.y,l.z=x*_.z+M*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)y(m);y(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let _=0;_<=n;_++)c.x=m/t,c.y=_/n,u.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let _=1;_<=n;_++){let v=(n+1)*(m-1)+(_-1),g=(n+1)*m+(_-1),E=(n+1)*m+_,M=(n+1)*(m-1)+_;f.push(v,g,M),f.push(g,E,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},El=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],d=p.start;for(let u=d,f=d+p.count;u<f;u+=3)for(let y=0;y<3;y++){let m=o.getX(u+y),_=o.getX(u+(y+1)%3);n.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),Sh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;n.fromBufferAttribute(a,h),r.fromBufferAttribute(a,p),Sh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Sh(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Bf=Object.freeze({__proto__:null,BoxGeometry:ie,CapsuleGeometry:Qs,CircleGeometry:pl,ConeGeometry:gt,CylinderGeometry:Re,DodecahedronGeometry:Bt,EdgesGeometry:fl,ExtrudeGeometry:un,IcosahedronGeometry:pn,LatheGeometry:Ra,OctahedronGeometry:Lt,PlaneGeometry:ei,PolyhedronGeometry:Hn,RingGeometry:nr,ShapeGeometry:yl,SphereGeometry:yt,TetrahedronGeometry:vl,TorusGeometry:bi,TorusKnotGeometry:_l,TubeGeometry:xl,WireframeGeometry:El});var Wt=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ca=class extends Mi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Yr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ip(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var xs=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break t}a=t.length;break i}if(e>=r)break e;{let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break t}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends xs{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case wc:r=e,o=2*t-i;break;case Sc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:a=e,l=2*i-t;break;case Sc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(i-t)/(n-t),y=f*f,m=y*f,_=-d*m+2*d*y-d*f,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,g=(-1-u)*m+(1.5+u)*y+.5*f,E=u*m-u*y;for(let M=0;M!==o;++M)r[M]=_*a[h+M]+v*a[c+M]+g*a[l+M]+E*a[p+M];return r}},bl=class extends xs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},wl=class extends xs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Ei=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Ip(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,p=h-i,d=h+i;for(let u=0;u!==i;++u){let f=t[h+u];if(f!==t[p+u]||f!==t[d+u]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,p=a*i;for(let d=0;d!==i;++d)t[p+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ei.prototype.TimeBufferType=Float32Array,Ei.prototype.ValueBufferType=Float32Array,Ei.prototype.DefaultInterpolation=Kr;var Rn=class extends Ei{};Rn.prototype.ValueTypeName="bool",Rn.prototype.ValueBufferType=Array,Rn.prototype.DefaultInterpolation=Jr,Rn.prototype.InterpolantFactoryMethodLinear=void 0,Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Ei{};Sl.prototype.ValueTypeName="color";var Tl=class extends Ei{};Tl.prototype.ValueTypeName="number";var Rl=class extends xs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ws=class extends Ei{InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName="quaternion",Ws.prototype.DefaultInterpolation=Kr,Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends Ei{};An.prototype.ValueTypeName="string",An.prototype.ValueBufferType=Array,An.prototype.DefaultInterpolation=Jr,An.prototype.InterpolantFactoryMethodLinear=void 0,An.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Ei{};Al.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,i){let n=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let u=c[p],f=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null}}},Dp=new Cl,Pl=class{constructor(e){this.manager=e!==void 0?e:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,r){i.load(e,n,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Pa=class extends sr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Po=new qe,Th=new P,Rh=new P,La=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ah=new qe,Os=new P,Lo=new P,Ll=class extends La{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Os.setFromMatrixPosition(e.matrixWorld),i.position.copy(Os),Lo.copy(i.position),Lo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Lo),i.updateMatrixWorld(),n.makeTranslation(-Os.x,-Os.y,-Os.z),Ah.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah)}},Ia=class extends sr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ll}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Il=class extends La{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Of=new qe,kf=new qe,Gf=new qe;var Ua=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ch(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ch();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ch(){return(typeof performance>"u"?Date:performance).now()}var Ff=new P,zf=new ri,Vf=new P,Wf=new P;var Xf=new P,jf=new ri,$f=new P,qf=new P;var Fl="\\[\\]\\.:\\/",Up=new RegExp("["+Fl+"]","g"),Io="[^"+Fl+"]",Hp="[^"+Fl.replace("\\.","")+"]",Np=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Io)+/(WCOD+)?/.source.replace("WCOD",Hp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Io)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Io)+"$"),Bp=["material","materials","bones","map"],ut=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Bp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=class{constructor(s,e,t){let i=t||ut.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yf=new Float32Array(1);var Es=class{constructor(e,t,i=0,n=1/0){this.ray=new ji(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Dl(e,this,i,t),i.sort(Ph),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Dl(e[n],this,i,t);return i.sort(Ph),i}};function Ph(s,e){return s.distance-e.distance}function Dl(s,e,t,i){if(s.layers.test(e.layers)&&s.raycast(e,t),i===!0){let n=s.children;for(let r=0,a=n.length;r<a;r++)Dl(n[r],e,t,!0)}}var rr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(wt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zf=new ve;var Jf=new P,Kf=new P;var Qf=new P;var em=new P,tm=new qe,im=new qe;var nm=new P,sm=new Ie,rm=new Ie;var ar=class extends al{constructor(e=10,t=10,i=4473924,n=8947848){i=new Ie(i),n=new Ie(n);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let p=0,d=0,u=-o;p<=t;p++,u+=a){l.push(-o,0,u,o,0,u),l.push(u,0,-o,u,0,o);let f=p===r?i:n;f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3}let h=new st;h.setAttribute("position",new Be(l,3)),h.setAttribute("color",new Be(c,3)),super(h,new xa({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var am=new P,om=new P,lm=new P;var cm=new P,hm=new qs;var dm=new Ii;var um=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var id={type:"change"},zl={type:"start"},nd={type:"end"},ka=new ji,sd=new Yt,Op=Math.cos(70*Et.DEG2RAD),Ga=class extends Li{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xt.ROTATE,MIDDLE:Xt.DOLLY,RIGHT:Xt.PAN},this.touches={ONE:ti.ROTATE,TWO:ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(B){B.addEventListener("keydown",Y),this._domElementKeyEvents=B},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Y),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(id),i.update(),r=n.NONE},this.update=(function(){let B=new P,Ee=new ri().setFromUnitVectors(e.up,new P(0,1,0)),He=Ee.clone().invert(),ze=new P,Q=new ri,nt=new P,et=2*Math.PI;return function(ai=null){let Jt=i.object.position;B.copy(Jt).sub(i.target),B.applyQuaternion(Ee),o.setFromVector3(B),i.autoRotate&&r===n.NONE&&W(L(ai)),i.enableDamping?(o.theta+=l.theta*i.dampingFactor,o.phi+=l.phi*i.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Tt=i.minAzimuthAngle,Rt=i.maxAzimuthAngle;isFinite(Tt)&&isFinite(Rt)&&(Tt<-Math.PI?Tt+=et:Tt>Math.PI&&(Tt-=et),Rt<-Math.PI?Rt+=et:Rt>Math.PI&&(Rt-=et),Tt<=Rt?o.theta=Math.max(Tt,Math.min(Rt,o.theta)):o.theta=o.theta>(Tt+Rt)/2?Math.max(Tt,o.theta):Math.min(Rt,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&x||i.object.isOrthographicCamera?o.radius=O(o.radius):o.radius=O(o.radius*c),B.setFromSpherical(o),B.applyQuaternion(He),Jt.copy(i.target).add(B),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Hi=!1;if(i.zoomToCursor&&x){let oi=null;if(i.object.isPerspectiveCamera){let pi=B.length();oi=O(pi*c);let fi=pi-oi;i.object.position.addScaledVector(E,fi),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let pi=new P(M.x,M.y,0);pi.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Hi=!0;let fi=new P(M.x,M.y,0);fi.unproject(i.object),i.object.position.sub(fi).add(pi),i.object.updateMatrixWorld(),oi=B.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;oi!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(oi).add(i.object.position):(ka.origin.copy(i.object.position),ka.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(ka.direction))<Op?e.lookAt(i.target):(sd.setFromNormalAndCoplanarPoint(i.object.up,i.target),ka.intersectPlane(sd,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Hi=!0);return c=1,x=!1,Hi||ze.distanceToSquared(i.object.position)>a||8*(1-Q.dot(i.object.quaternion))>a||nt.distanceToSquared(i.target)>0?(i.dispatchEvent(id),ze.copy(i.object.position),Q.copy(i.object.quaternion),nt.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",me),i.domElement.removeEventListener("pointerdown",ye),i.domElement.removeEventListener("pointercancel",Me),i.domElement.removeEventListener("wheel",Pe),i.domElement.removeEventListener("pointermove",be),i.domElement.removeEventListener("pointerup",Me),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",Y),i._domElementKeyEvents=null)};let i=this,n={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=n.NONE,a=1e-6,o=new rr,l=new rr,c=1,h=new P,p=new ve,d=new ve,u=new ve,f=new ve,y=new ve,m=new ve,_=new ve,v=new ve,g=new ve,E=new P,M=new ve,x=!1,b=[],I={};function L(B){return B!==null?2*Math.PI/60*i.autoRotateSpeed*B:2*Math.PI/60/60*i.autoRotateSpeed}function N(B){let Ee=Math.abs(B)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*Ee)}function W(B){l.theta-=B}function w(B){l.phi-=B}let U=(function(){let B=new P;return function(He,ze){B.setFromMatrixColumn(ze,0),B.multiplyScalar(-He),h.add(B)}})(),D=(function(){let B=new P;return function(He,ze){i.screenSpacePanning===!0?B.setFromMatrixColumn(ze,1):(B.setFromMatrixColumn(ze,0),B.crossVectors(i.object.up,B)),B.multiplyScalar(He),h.add(B)}})(),j=(function(){let B=new P;return function(He,ze){let Q=i.domElement;if(i.object.isPerspectiveCamera){let nt=i.object.position;B.copy(nt).sub(i.target);let et=B.length();et*=Math.tan(i.object.fov/2*Math.PI/180),U(2*He*et/Q.clientHeight,i.object.matrix),D(2*ze*et/Q.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(U(He*(i.object.right-i.object.left)/i.object.zoom/Q.clientWidth,i.object.matrix),D(ze*(i.object.top-i.object.bottom)/i.object.zoom/Q.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function re(B){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=B:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function q(B){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=B:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function F(B,Ee){if(!i.zoomToCursor)return;x=!0;let He=i.domElement.getBoundingClientRect(),ze=B-He.left,Q=Ee-He.top,nt=He.width,et=He.height;M.x=ze/nt*2-1,M.y=-(Q/et)*2+1,E.set(M.x,M.y,1).unproject(i.object).sub(i.object.position).normalize()}function O(B){return Math.max(i.minDistance,Math.min(i.maxDistance,B))}function k(B){p.set(B.clientX,B.clientY)}function X(B){F(B.clientX,B.clientX),_.set(B.clientX,B.clientY)}function ce(B){f.set(B.clientX,B.clientY)}function S(B){d.set(B.clientX,B.clientY),u.subVectors(d,p).multiplyScalar(i.rotateSpeed);let Ee=i.domElement;W(2*Math.PI*u.x/Ee.clientHeight),w(2*Math.PI*u.y/Ee.clientHeight),p.copy(d),i.update()}function A(B){v.set(B.clientX,B.clientY),g.subVectors(v,_),g.y>0?re(N(g.y)):g.y<0&&q(N(g.y)),_.copy(v),i.update()}function z(B){y.set(B.clientX,B.clientY),m.subVectors(y,f).multiplyScalar(i.panSpeed),j(m.x,m.y),f.copy(y),i.update()}function ae(B){F(B.clientX,B.clientY),B.deltaY<0?q(N(B.deltaY)):B.deltaY>0&&re(N(B.deltaY)),i.update()}function H(B){let Ee=!1;switch(B.code){case i.keys.UP:B.ctrlKey||B.metaKey||B.shiftKey?w(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):j(0,i.keyPanSpeed),Ee=!0;break;case i.keys.BOTTOM:B.ctrlKey||B.metaKey||B.shiftKey?w(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):j(0,-i.keyPanSpeed),Ee=!0;break;case i.keys.LEFT:B.ctrlKey||B.metaKey||B.shiftKey?W(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):j(i.keyPanSpeed,0),Ee=!0;break;case i.keys.RIGHT:B.ctrlKey||B.metaKey||B.shiftKey?W(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):j(-i.keyPanSpeed,0),Ee=!0;break}Ee&&(B.preventDefault(),i.update())}function ne(B){if(b.length===1)p.set(B.pageX,B.pageY);else{let Ee=it(B),He=.5*(B.pageX+Ee.x),ze=.5*(B.pageY+Ee.y);p.set(He,ze)}}function G(B){if(b.length===1)f.set(B.pageX,B.pageY);else{let Ee=it(B),He=.5*(B.pageX+Ee.x),ze=.5*(B.pageY+Ee.y);f.set(He,ze)}}function V(B){let Ee=it(B),He=B.pageX-Ee.x,ze=B.pageY-Ee.y,Q=Math.sqrt(He*He+ze*ze);_.set(0,Q)}function J(B){i.enableZoom&&V(B),i.enablePan&&G(B)}function de(B){i.enableZoom&&V(B),i.enableRotate&&ne(B)}function K(B){if(b.length==1)d.set(B.pageX,B.pageY);else{let He=it(B),ze=.5*(B.pageX+He.x),Q=.5*(B.pageY+He.y);d.set(ze,Q)}u.subVectors(d,p).multiplyScalar(i.rotateSpeed);let Ee=i.domElement;W(2*Math.PI*u.x/Ee.clientHeight),w(2*Math.PI*u.y/Ee.clientHeight),p.copy(d)}function T(B){if(b.length===1)y.set(B.pageX,B.pageY);else{let Ee=it(B),He=.5*(B.pageX+Ee.x),ze=.5*(B.pageY+Ee.y);y.set(He,ze)}m.subVectors(y,f).multiplyScalar(i.panSpeed),j(m.x,m.y),f.copy(y)}function oe(B){let Ee=it(B),He=B.pageX-Ee.x,ze=B.pageY-Ee.y,Q=Math.sqrt(He*He+ze*ze);v.set(0,Q),g.set(0,Math.pow(v.y/_.y,i.zoomSpeed)),re(g.y),_.copy(v);let nt=(B.pageX+Ee.x)*.5,et=(B.pageY+Ee.y)*.5;F(nt,et)}function Z(B){i.enableZoom&&oe(B),i.enablePan&&T(B)}function te(B){i.enableZoom&&oe(B),i.enableRotate&&K(B)}function ye(B){i.enabled!==!1&&(b.length===0&&(i.domElement.setPointerCapture(B.pointerId),i.domElement.addEventListener("pointermove",be),i.domElement.addEventListener("pointerup",Me)),xe(B),B.pointerType==="touch"?_e(B):De(B))}function be(B){i.enabled!==!1&&(B.pointerType==="touch"?Ae(B):Oe(B))}function Me(B){we(B),b.length===0&&(i.domElement.releasePointerCapture(B.pointerId),i.domElement.removeEventListener("pointermove",be),i.domElement.removeEventListener("pointerup",Me)),i.dispatchEvent(nd),r=n.NONE}function De(B){let Ee;switch(B.button){case 0:Ee=i.mouseButtons.LEFT;break;case 1:Ee=i.mouseButtons.MIDDLE;break;case 2:Ee=i.mouseButtons.RIGHT;break;default:Ee=-1}switch(Ee){case Xt.DOLLY:if(i.enableZoom===!1)return;X(B),r=n.DOLLY;break;case Xt.ROTATE:if(B.ctrlKey||B.metaKey||B.shiftKey){if(i.enablePan===!1)return;ce(B),r=n.PAN}else{if(i.enableRotate===!1)return;k(B),r=n.ROTATE}break;case Xt.PAN:if(B.ctrlKey||B.metaKey||B.shiftKey){if(i.enableRotate===!1)return;k(B),r=n.ROTATE}else{if(i.enablePan===!1)return;ce(B),r=n.PAN}break;default:r=n.NONE}r!==n.NONE&&i.dispatchEvent(zl)}function Oe(B){switch(r){case n.ROTATE:if(i.enableRotate===!1)return;S(B);break;case n.DOLLY:if(i.enableZoom===!1)return;A(B);break;case n.PAN:if(i.enablePan===!1)return;z(B);break}}function Pe(B){i.enabled===!1||i.enableZoom===!1||r!==n.NONE||(B.preventDefault(),i.dispatchEvent(zl),ae(B),i.dispatchEvent(nd))}function Y(B){i.enabled===!1||i.enablePan===!1||H(B)}function _e(B){switch(ot(B),b.length){case 1:switch(i.touches.ONE){case ti.ROTATE:if(i.enableRotate===!1)return;ne(B),r=n.TOUCH_ROTATE;break;case ti.PAN:if(i.enablePan===!1)return;G(B),r=n.TOUCH_PAN;break;default:r=n.NONE}break;case 2:switch(i.touches.TWO){case ti.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;J(B),r=n.TOUCH_DOLLY_PAN;break;case ti.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;de(B),r=n.TOUCH_DOLLY_ROTATE;break;default:r=n.NONE}break;default:r=n.NONE}r!==n.NONE&&i.dispatchEvent(zl)}function Ae(B){switch(ot(B),r){case n.TOUCH_ROTATE:if(i.enableRotate===!1)return;K(B),i.update();break;case n.TOUCH_PAN:if(i.enablePan===!1)return;T(B),i.update();break;case n.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Z(B),i.update();break;case n.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;te(B),i.update();break;default:r=n.NONE}}function me(B){i.enabled!==!1&&B.preventDefault()}function xe(B){b.push(B.pointerId)}function we(B){delete I[B.pointerId];for(let Ee=0;Ee<b.length;Ee++)if(b[Ee]==B.pointerId){b.splice(Ee,1);return}}function ot(B){let Ee=I[B.pointerId];Ee===void 0&&(Ee=new ve,I[B.pointerId]=Ee),Ee.set(B.pageX,B.pageY)}function it(B){let Ee=B.pointerId===b[0]?b[1]:b[0];return I[Ee]}i.domElement.addEventListener("contextmenu",me),i.domElement.addEventListener("pointerdown",ye),i.domElement.addEventListener("pointercancel",Me),i.domElement.addEventListener("wheel",Pe,{passive:!1}),this.update()}};var kp={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},Gp={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},bs={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function ws(s,e,t,i,n=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),a=Date.UTC(e,t-1,i);return Math.abs(r-a)/864e5<=n}function rd(s=new Date){try{if(typeof window<"u"){let i=[];try{window.location&&window.location.search&&i.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&i.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&i.push(window.top.location.search)}catch{}for(let n of i){let r=new URLSearchParams(n).get("festival");if(r==="none")return null;if(r&&bs[r])return bs[r]}}}catch{}let e=s.getFullYear();if(ws(s,e,12,25,10)||ws(s,e-1,12,25,10)||ws(s,e+1,12,25,10))return bs.christmas;for(let i of[e-1,e,e+1]){let n=kp[i];if(n&&ws(s,i,n[0],n[1],10))return bs.lunar_new_year}let t=Gp[e];return t&&ws(s,e,t[0],t[1],10)?bs.mid_autumn:ws(s,e,10,31,10)?bs.halloween:null}function kn(s,e=1,t=1){let i=document.createElement("canvas");i.width=256,i.height=256,s(i.getContext("2d"),256);let n=new Un(i);return n.wrapS=n.wrapT=hn,n.repeat.set(e,t),n.colorSpace=xt,n}var Ge=(s,e={})=>new Wt({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function ad(s){let e=new Le;e.position.set(1.2,0,-11);let t=(c=.72,h=.68,p=5387035)=>{let d=new Le,u=Ge(p,{roughness:.85}),f=new R(new ie(c,h,.1),u),y=new R(new ie(c-.14,h-.14,.12),Ge(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),m=new R(new ie(c-.1,.05,.13),u),_=new R(new ie(.05,h-.1,.13),u);return d.add(f,y,m,_),d},i=(c=16498468,h=16096779)=>{let p=new Le,d=new R(new Re(.06,.11,.06,6),Ge(3359061,{metalness:.6}));d.position.y=.11;let u=new R(new Re(.08,.07,.16,6),Ge(c,{emissive:h,emissiveIntensity:1.5,roughness:.2}));return p.add(d,u),p},n=new Le;{let c=Ge(15786436,{roughness:.9,side:fn}),h=Ge(14205851,{roughness:.9}),p=Ge(8146219,{roughness:.85}),d=new R(new ie(3.2,.14,3.2),Ge(9263922,{roughness:.88}));d.position.y=.07,d.receiveShadow=!0;let u=new qi;u.moveTo(-1.25,0),u.lineTo(1.25,0),u.lineTo(0,1.85),u.closePath();let f=new un(u,{depth:2.5,bevelEnabled:!1});f.translate(0,.12,-1.25);let y=new R(f,c);y.castShadow=!0,y.receiveShadow=!0;let m=new R(new Re(.045,.045,2.85,8),p);m.rotation.x=Math.PI/2,m.position.set(0,1.98,0);let _=new R(new Re(.04,.05,1.95,8),p);_.position.set(0,1.04,1.32);let v=new R(new gt(.55,1.28,3),Ge(1976635,{roughness:.95}));v.scale.set(.95,1,.15),v.position.set(0,.76,1.24);let g=new R(new Re(.11,.13,1.15,8),h);g.position.set(-.46,.7,1.28),g.rotation.z=-.35;let E=g.clone();E.position.x=.46,E.rotation.z=.35;let M=i(6220500,1357990);M.position.set(0,1.7,1.38);let x=new R(new ie(.46,.38,.46),p);x.position.set(1.38,.31,.55),x.castShadow=!0,n.add(d,y,m,_,v,g,E,M,x)}let r=new Le;{let c=Ge(15918799,{roughness:.9}),h=Ge(5401919,{roughness:.85,side:fn}),p=Ge(14337699,{roughness:.9}),d=Ge(7029286,{roughness:.85}),u=new R(new ie(3.2,.14,3.4),Ge(9263922,{roughness:.85}));u.position.set(0,.07,.16),u.receiveShadow=!0,u.castShadow=!0;let f=new qi;f.moveTo(-1.38,0),f.lineTo(1.38,0),f.lineTo(1.18,.82),f.lineTo(0,2.02),f.lineTo(-1.18,.82),f.closePath();let y=new un(f,{depth:2.35,bevelEnabled:!1});y.translate(0,.14,-1.35);let m=new R(y,c);m.castShadow=!0,m.receiveShadow=!0;let _=new R(new ie(1.75,.06,3.25),h);_.position.set(-.72,1.6,.12),_.rotation.z=.78,_.castShadow=!0;let v=new R(new ie(1.75,.06,3.25),h);v.position.set(.72,1.6,.12),v.rotation.z=-.78,v.castShadow=!0;let g=new R(new Re(.045,.045,3.35,8),d);g.rotation.x=Math.PI/2,g.position.set(0,2.22,.12);let E=new R(new Re(.04,.045,2.15,8),d);E.position.set(0,1.16,1.68);let M=new R(new ie(.76,1.25,.08),Ge(1976635,{roughness:.95}));M.position.set(0,.78,1);let x=new R(new Re(.11,.13,1.25,8),p);x.position.set(-.46,.78,1.05),x.rotation.z=-.18;let b=x.clone();b.position.x=.46,b.rotation.z=.18;let I=i();I.position.set(0,1.93,1.56),r.add(u,m,_,v,g,E,M,x,b,I),[-1.12,1.12].forEach(L=>{let N=new R(new Re(.035,.04,1.15,8),d);N.position.set(L,.66,1.62),N.castShadow=!0,r.add(N)})}let a=new Le;{let c=kn((D,j)=>{D.fillStyle="#b68456",D.fillRect(0,0,j,j);for(let re=0;re<8;re++)D.fillStyle=re%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",D.fillRect(0,re*32,j,29),D.fillStyle="#6b4226",D.fillRect(0,re*32+29,j,3)}),h=kn((D,j)=>{D.fillStyle="#6d3a24",D.fillRect(0,0,j,j);for(let re=0;re<10;re++)D.fillStyle="#432214",D.fillRect(0,re*25.6+22,j,3)}),p=Ge(16777215,{map:c,roughness:.84}),d=Ge(5123865,{roughness:.86}),u=Ge(16777215,{map:h,roughness:.82}),f=Ge(7898779,{roughness:.9,flatShading:!0}),y=new R(new ie(3.4,.24,3.4),f);y.position.set(0,.12,0),y.receiveShadow=!0,y.castShadow=!0;let m=new R(new ie(2.9,1.65,2.8),p);m.position.set(0,1.06,0),m.castShadow=!0,m.receiveShadow=!0,a.add(y,m),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([D,j])=>{let re=new R(new ie(.18,1.7,.18),d);re.position.set(D,1.06,j),re.castShadow=!0,a.add(re)});let _=new R(new ie(3.08,.12,.14),d);_.position.set(0,1.88,1.4);let v=new R(new ie(2.05,.16,3.3),u);v.position.set(-.85,2.34,0),v.rotation.z=.56,v.castShadow=!0;let g=new R(new ie(2.05,.16,3.3),u);g.position.set(.85,2.34,0),g.rotation.z=-.56,g.castShadow=!0;let E=new qi;E.moveTo(-1.45,0),E.lineTo(1.45,0),E.lineTo(0,.96),E.closePath();let M=new un(E,{depth:2.78,bevelEnabled:!1});M.translate(0,1.88,-1.39);let x=new R(M,Ge(14202249,{roughness:.85})),b=new R(new ie(.58,2.75,.58),f);b.position.set(1.22,1.61,-.55),b.castShadow=!0;let I=new R(new ie(.7,.14,.7),f);I.position.set(1.22,3.01,-.55);let L=new R(new ie(.78,1.24,.12),d);L.position.set(-.45,.86,1.42);let N=new R(new ie(1.1,.14,.5),d);N.position.set(-.45,.14,1.65);let W=t(.76,.68,5387035);W.position.set(.65,1.11,1.41);let w=t(.84,.72,5387035);w.rotation.y=Math.PI/2,w.position.set(-1.46,1.11,0);let U=i();U.position.set(-.98,1.31,1.48),a.add(_,v,g,x,b,I,L,N,W,w,U)}let o=new Le;{let c=Ge(6583435,{roughness:.9,flatShading:!0}),h=Ge(9741240,{roughness:.85}),p=Ge(15195336,{roughness:.88}),d=Ge(4138516,{roughness:.86}),u=Ge(3359061,{roughness:.75}),f=new R(new ie(4,.3,4),c);f.position.set(0,.15,0),f.receiveShadow=!0,f.castShadow=!0;let y=new R(new ie(1.4,.14,.55),h);y.position.set(0,.08,2.2);let m=new R(new ie(3.5,1.45,3.2),c);m.position.set(0,1.02,-.1),m.castShadow=!0,m.receiveShadow=!0;let _=new R(new ie(3.4,.85,3.1),p);_.position.set(0,2.16,-.1),_.castShadow=!0,o.add(f,y,m,_),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([re,q])=>{let F=new R(new ie(.22,2.35,.22),d);F.position.set(re,1.46,q),F.castShadow=!0,o.add(F)});let v=new R(new ie(3.62,.14,3.32),d);v.position.set(0,1.76,-.1);let g=new qi;g.moveTo(-1.82,0),g.lineTo(1.82,0),g.lineTo(0,1.35),g.closePath();let E=new un(g,{depth:3.14,bevelEnabled:!1});E.translate(0,2.58,-1.67);let M=new R(E,p),x=new R(new ie(2.55,.18,3.65),u);x.position.set(-1.05,3.2,-.1),x.rotation.z=.65,x.castShadow=!0;let b=new R(new ie(2.55,.18,3.65),u);b.position.set(1.05,3.2,-.1),b.rotation.z=-.65,b.castShadow=!0;let I=new R(new ie(.76,2.4,.76),c);I.position.set(1.52,1.34,-.65),I.castShadow=!0;let L=new R(new ie(.58,1.85,.58),c);L.position.set(1.52,3.14,-.65),L.castShadow=!0;let N=new R(new ie(.74,.14,.74),h);N.position.set(1.52,4.09,-.65);let W=new R(new ie(.92,1.36,.14),d);W.position.set(0,.99,1.51);let w=new R(new ie(1.45,.12,.65),u);w.position.set(0,1.8,1.76),w.rotation.x=.22;let U=t(.68,.74,4138516);U.position.set(-1.05,1.09,1.52);let D=t(.68,.74,4138516);D.position.set(1.05,1.09,1.52);let j=t(.64,.64,4138516);j.position.set(0,2.19,1.46),o.add(v,M,x,b,I,L,N,W,w,U,D,j),[-.78,.78].forEach(re=>{let q=i(16707722,16096779);q.position.set(re,1.39,1.62);let F=new R(new Re(.18,.14,.26,8),h);F.position.set(re*1.15,.44,1.75);let O=new R(new Bt(.24,0),Ge(1483594));O.position.set(re*1.15,.66,1.75),o.add(q,F,O)})}let l={1:n,2:r,3:a,4:o};return Object.values(l).forEach(c=>{c.visible=!1,c.traverse(h=>{h.isMesh&&s(h,"tent")}),e.add(c)}),n.visible=!0,{group:e,levels:l}}var Bn=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],On=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function od({scene:s,camera:e,controls:t,canvas:i,store:n,onOpenChest:r,onExit:a}){let o={woodFloor:kn((ee,ge)=>{ee.fillStyle="#b78352",ee.fillRect(0,0,ge,ge);for(let he=0;he<ge;he+=32)ee.fillStyle=he/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",ee.fillRect(0,he,ge,30),ee.fillStyle="rgba(65,34,12,0.35)",ee.fillRect(0,he+30,ge,2),ee.fillRect(he*7%180+36,he,2,30)},3,3),stoneFloor:kn((ee,ge)=>{ee.fillStyle="#64748b",ee.fillRect(0,0,ge,ge);for(let he=0;he<ge;he+=64)for(let Ue=0;Ue<ge;Ue+=64)ee.fillStyle=(Ue+he)/64%2===0?"#7c8ea3":"#6c7e93",ee.fillRect(Ue+2,he+2,60,60)},3,3),wallWood:kn((ee,ge)=>{ee.fillStyle="#d9b991",ee.fillRect(0,0,ge,ge);for(let he=0;he<ge;he+=32)ee.fillStyle=he/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",ee.fillRect(he,0,30,ge),ee.fillStyle="rgba(92,55,25,0.22)",ee.fillRect(he+30,0,2,ge)},3,1.5),wallCanvas:kn((ee,ge)=>{ee.fillStyle="#efe2cc",ee.fillRect(0,0,ge,ge),ee.strokeStyle="rgba(140,105,65,0.12)";for(let he=0;he<ge;he+=16)ee.beginPath(),ee.moveTo(he,0),ee.lineTo(he,ge),ee.stroke(),ee.beginPath(),ee.moveTo(0,he),ee.lineTo(ge,he),ee.stroke()},3,2.5),rug:kn((ee,ge)=>{ee.fillStyle="#ea580c",ee.fillRect(0,0,ge,ge),ee.strokeStyle="#fde68a",ee.lineWidth=10,ee.strokeRect(18,18,ge-36,ge-36),ee.fillStyle="#fed7aa",ee.beginPath(),ee.moveTo(ge/2,48),ee.lineTo(ge-48,ge/2),ee.lineTo(ge/2,ge-48),ee.lineTo(48,ge/2),ee.closePath(),ee.fill()},1,1)},l=new Le;l.visible=!1,s.add(l);let c=Ge(6044193,{roughness:.9}),h=new R(new ie(1,.4,1),c);h.position.y=-.2,h.receiveShadow=!0,l.add(h);let p=Ge(16777215,{map:o.woodFloor,roughness:.78}),d=new R(new ie(1,.04,1),p);d.position.y=.02,d.receiveShadow=!0,l.add(d);let u=new ar(8,8,6220500,9741240);u.position.y=.045,u.material.transparent=!0,u.material.opacity=.35,u.visible=!1,l.add(u);let f=Ge(16777215,{map:o.wallWood,roughness:.85}),y=new R(new ie(1,1,.2),f);y.receiveShadow=!0,y.castShadow=!0;let m=new R(new ie(.2,1,1),f);m.receiveShadow=!0,m.castShadow=!0,l.add(y,m);let _=Ge(7029286,{roughness:.85}),v=new R(new ie(.26,1,.26),_),g=new R(new ie(1,.16,.26),_),E=new R(new ie(.26,.16,1),_),M=new R(new ie(1,.36,.08),_),x=new R(new ie(.08,.36,1),_);l.add(v,g,E,M,x);let b=()=>{let ee=new Le,ge=new R(new ie(1.8,1.55,.24),_),he=new R(new ie(1.48,1.26,.26),Ge(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),Ue=new R(new ie(1.52,.07,.28),_),je=new R(new ie(.07,1.28,.28),_);return ee.add(ge,he,Ue,je),ee},I=b(),L=b();L.rotation.y=Math.PI/2,l.add(I,L);let N=new Le,W=new Nt({color:16498468,side:fn}),w=new R(new ei(1,.08),W);w.rotation.x=-Math.PI/2;let U=new R(new ei(1,.08),W);U.rotation.x=-Math.PI/2;let D=new R(new ei(.08,1),W);D.rotation.x=-Math.PI/2;let j=new R(new ei(.08,1),W);j.rotation.x=-Math.PI/2,N.add(w,U,D,j),N.position.y=.065,N.visible=!1,l.add(N);let re=[];function q(ee){let ge=new Le,he=Ge(9263922,{roughness:.85}),Ue=Ge(5387035,{roughness:.88}),je=Ge(4674921,{roughness:.35,metalness:.8});if(ee==="bed"){let C=new R(new ie(1.5,.26,2.1),Ue);C.position.y=.2,C.castShadow=!0;let $=new R(new ie(1.5,.72,.14),Ue);$.position.set(0,.52,-.98),$.castShadow=!0;let se=new R(new ie(1.36,.2,1.92),Ge(16317180));se.position.y=.4;let pe=new R(new ie(1.4,.22,1.3),Ge(165063,{roughness:.85}));pe.position.set(0,.42,.32),pe.castShadow=!0;let fe=new R(new ie(.86,.14,.42),Ge(16708551));fe.position.set(0,.54,-.68),ge.add(C,$,se,pe,fe)}else if(ee==="rug"){let C=new R(new ie(2.6,.03,2),Ge(16777215,{map:o.rug,roughness:.95}));C.position.y=.045,C.receiveShadow=!0,ge.add(C)}else if(ee==="lantern"){let C=new R(new Re(.24,.3,.14,8),Ue);C.position.y=.1;let $=new R(new Re(.05,.06,1.7,8),Ue);$.position.y=.95,$.castShadow=!0;let se=new R(new ie(.45,.06,.06),Ue);se.position.set(.18,1.75,0);let pe=new R(new Lt(.18,0),Ge(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.2}));pe.position.set(.36,1.52,0),ge.add(C,$,se,pe),re.push({type:"spin",mesh:pe})}else if(ee==="table"){let C=new R(new Re(.68,.68,.08,16),he);C.position.y=.62,C.castShadow=!0;let $=new R(new Re(.08,.14,.58,8),Ue);$.position.y=.31,$.castShadow=!0;let se=new R(new Re(.09,.08,.16,10),Ge(3718648));se.position.set(.18,.74,.12);let pe=new R(new ie(.34,.06,.24),Ge(11817737));pe.position.set(-.18,.69,-.08),pe.rotation.y=.35,ge.add(C,$,se,pe)}else if(ee==="plant"){let C=new R(new Re(.28,.2,.36,12),Ge(11817737));C.position.y=.21,C.castShadow=!0,ge.add(C);for(let $=0;$<6;$++){let se=$/6*Math.PI*2,pe=new R(new gt(.16,.56,5),Ge($%2===0?2278750:1483594));pe.position.set(Math.cos(se)*.12,.54,Math.sin(se)*.12),pe.rotation.z=-Math.cos(se)*.45,pe.rotation.x=Math.sin(se)*.45,pe.castShadow=!0,ge.add(pe)}}else if(ee==="trophy"){let C=new R(new Re(.28,.34,.62,8),Ge(4674921));C.position.y=.33,C.castShadow=!0;let $=new R(new Lt(.24,0),Ge(16436245,{emissive:16096779,emissiveIntensity:1.2,metalness:.4,roughness:.18}));$.position.y=.94,ge.add(C,$),re.push({type:"spin",mesh:$})}else if(ee==="hearth"){let C=Ge(6583435,{roughness:.92,flatShading:!0}),$=new R(new ie(1.5,1.35,.72),C);$.position.y=.7,$.castShadow=!0;let se=new R(new ie(.75,2.1,.55),C);se.position.y=2.3,se.castShadow=!0;let pe=new R(new ie(.85,.65,.25),Ge(988970));pe.position.set(0,.42,.28);let fe=new R(new gt(.24,.46,7),new Nt({color:16747039}));fe.position.set(0,.36,.32),ge.add($,se,pe,fe),re.push({type:"flame",mesh:fe})}else if(ee==="chest"){let C=new R(new ie(.95,.56,.62),Ue);C.position.y=.31,C.castShadow=!0;let $=new R(new ie(.97,.1,.64),je);$.position.y=.44;let se=new R(new ie(.14,.18,.06),Ge(16436245,{metalness:.7,roughness:.3}));se.position.set(0,.42,.32),ge.add(C,$,se)}return ge}let F=0,O=Bn[0].size,k=Bn[0].wallH,X=O/2,ce=!1,S=null,A=null,z=new Map;function ae(ee,ge=0){let he=On.find(C=>C.id===ee);if(!he)return{hw:.6,hd:.6};let Ue=Math.abs(Math.cos(ge)),je=Math.abs(Math.sin(ge));return{hw:he.halfW*Ue+he.halfD*je,hd:he.halfW*je+he.halfD*Ue}}function H(ee,ge,he,Ue,je=!1){let{hw:C,hd:$}=ae(ee,ge),pe=Bn[F].showBaseboard?.08:.04,fe=-X+pe+C,Ce=X-.04-C,ke=-X+pe+$,Fe=X-.04-$,We=je?Math.round(he*2)/2:he,$e=je?Math.round(Ue*2)/2:Ue;return{x:Et.clamp(We,fe,Ce),z:Et.clamp($e,ke,Fe)}}let ne="";function G(){let ee={};z.forEach((he,Ue)=>{ee[Ue]={x:Math.round(he.group.position.x*1e3)/1e3,z:Math.round(he.group.position.z*1e3)/1e3,rotRad:Math.round((Number(he.rotRad)||0)*1e4)/1e4}});let ge={placed:ee,themeIdx:A};ne=JSON.stringify(ge),n.saveTentLayout(ge)}function V(){if(!S||!z.has(S)){N.visible=!1;return}let ee=z.get(S),{hw:ge,hd:he}=ae(S,ee.rotRad),Ue=ge*2,je=he*2;w.scale.set(Ue+.08,1,1),w.position.set(0,0,-he),U.scale.set(Ue+.08,1,1),U.position.set(0,0,he),D.scale.set(1,je+.08,1),D.position.set(-ge,0,0),j.scale.set(1,je+.08,1),j.position.set(ge,0,0),N.position.set(ee.group.position.x,.065,ee.group.position.z),N.visible=!0}let J=document.getElementById("tentFurnCatalog"),de=document.getElementById("tentSelBar"),K=document.getElementById("tentSelTitle"),T=document.getElementById("tentLevelBadge"),oe=document.getElementById("btnRotateFloat"),Z=document.getElementById("tentRotSlider"),te=document.getElementById("tentRotDeg");function ye(){if(!S||!z.has(S))return;let ee=z.get(S),ge=(Math.round((Number(ee.rotRad)||0)*180/Math.PI)%360+360)%360;Z&&document.activeElement!==Z&&(Z.value=String(ge)),te&&(te.textContent=`${ge}\xB0`)}function be(){if(J)if(J.innerHTML=On.map(ee=>{let ge=z.has(ee.id),he=S===ee.id;return`<button type="button" class="tent-furn-chip ${ge?"placed":""} ${he?"selected":""}" data-fid="${ee.id}"><span>${ee.icon}</span><small>${ee.name}</small></button>`}).join(""),J.querySelectorAll("[data-fid]").forEach(ee=>{ee.onclick=()=>De(ee.dataset.fid)}),S&&z.has(S)){let ee=On.find(ge=>ge.id===S);de.classList.add("show"),K.textContent=`${ee.icon} ${ee.name}`,ye()}else de.classList.remove("show")}function Me(ee){S=ee,u.visible=!!ee,V(),be()}function De(ee){let ge=On.find(he=>he.id===ee);if(ge)if(z.has(ee))Me(ee),n.toast(`\u5DF2\u9078\u53D6\u300C${ge.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let he=q(ee),Ue=H(ee,0,ge.defaultX,ge.defaultZ,!1);he.position.set(Ue.x,0,Ue.z),he.traverse(je=>{je.isMesh&&(je.userData.furnId=ee)}),l.add(he),z.set(ee,{group:he,rotRad:0}),Me(ee),G(),n.toast(`\u5DF2\u64FA\u653E\u300C${ge.name}\u300D`)}}function Oe(){z.forEach(ge=>l.remove(ge.group)),z.clear();let ee=n.camp.tentLayout||null;ne=JSON.stringify(ee),ee&&ee.placed&&typeof ee.placed=="object"?(A=typeof ee.themeIdx=="number"?ee.themeIdx:null,Object.entries(ee.placed).forEach(([ge,he])=>{if(!On.some($=>$.id===ge))return;let Ue=q(ge),je=Number.isFinite(Number(he.rotRad))?Number(he.rotRad):(Number(he.rotIdx)||0)*(Math.PI/2),C=H(ge,je,Number(he.x)||0,Number(he.z)||0,!1);Ue.position.set(C.x,0,C.z),Ue.rotation.y=je,Ue.traverse($=>{$.isMesh&&($.userData.furnId=ge)}),l.add(Ue),z.set(ge,{group:Ue,rotRad:je})})):(A=null,["rug","bed","table","lantern","plant","chest"].forEach(ge=>{let he=On.find(C=>C.id===ge),Ue=q(ge),je=H(ge,0,he.defaultX,he.defaultZ,!1);Ue.position.set(je.x,0,je.z),Ue.traverse(C=>{C.isMesh&&(C.userData.furnId=ge)}),l.add(Ue),z.set(ge,{group:Ue,rotRad:0})})),be()}function Pe(){let ee=Bn[F],he=window.innerWidth/Math.max(1,window.innerHeight)<1?ee.camD:ee.camD*.76;t.target.set(0,ee.targetY,0),e.position.set(he*.58,ee.targetY+he*.58,he*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function Y(ee){ee===0?(p.map=o.woodFloor,f.map=o.wallWood):ee===1?(p.map=o.woodFloor,f.map=o.wallCanvas):(p.map=o.stoneFloor,f.map=o.wallWood),p.map.repeat.set(O/2.6,O/2.6),f.map.repeat.set(O/2.6,k/3),p.needsUpdate=!0,f.needsUpdate=!0}let _e=-1;function Ae(ee){let ge=Math.max(0,Math.min(Bn.length-1,(ee||1)-1));if(ge===_e)return;_e=ge,F=ge;let he=Bn[ge];O=he.size,k=he.wallH,X=O/2,h.scale.set(O+.4,1,O+.4),c.color.setHex(he.floorBaseColor),d.scale.set(O,1,O),p.map=o[he.floorTex],p.map.repeat.set(O/2.6,O/2.6),p.needsUpdate=!0,y.scale.set(O+.2,k,1),y.position.set(0,k/2,-X-.1),m.scale.set(1,k,O+.2),m.position.set(-X-.1,k/2,0),f.map=o[he.wallTex],f.map.repeat.set(O/2.6,k/3),f.needsUpdate=!0,A!==null&&Y(A),_.color.setHex(he.trimColor),v.scale.set(1,k+.12,1),v.position.set(-X-.09,k/2+.04,-X-.09),g.scale.set(O+.28,1,1),g.position.set(0,k+.04,-X-.1),E.scale.set(1,1,O+.28),E.position.set(-X-.1,k+.04,0),M.visible=he.showBaseboard,x.visible=he.showBaseboard,M.scale.set(O,1,1),M.position.set(0,.2,-X+.02),x.scale.set(1,1,O),x.position.set(-X+.02,.2,0),I.visible=he.showBackWin,he.showBackWin&&I.position.set(-1,2.6,-X-.09),L.visible=he.showSideWin,he.showSideWin&&L.position.set(-X-.09,2.6,.8);let Ue=u.visible;l.remove(u),u=new ar(O,Math.round(O),6220500,9741240),u.position.y=.045,u.material.transparent=!0,u.material.opacity=.35,u.visible=Ue,l.add(u),z.forEach((je,C)=>{let $=H(C,je.rotRad,je.group.position.x,je.group.position.z,!1);je.group.position.set($.x,0,$.z)}),V(),T&&(T.textContent=`\u26FA Lv.${he.lv} ${he.name} (${he.size}\xD7${he.size})`)}let me=new Es,xe=new ve,we=new Yt(new P(0,1,0),-.04),ot=new P,it=new P,B=null,Ee=null,He=!1,ze=ee=>{xe.x=ee.clientX/window.innerWidth*2-1,xe.y=-(ee.clientY/window.innerHeight)*2+1,me.setFromCamera(xe,e)},Q=()=>{let ee=[];return z.forEach(ge=>ge.group.traverse(he=>{he.isMesh&&ee.push(he)})),ee};i.addEventListener("pointerdown",ee=>{if(ce&&(B={x:ee.clientX,y:ee.clientY},He=!1,S&&z.has(S))){ze(ee);let ge=me.intersectObjects(Q(),!1);if(ge.length>0&&ge[0].object.userData.furnId===S){Ee=S,t.enabled=!1;let he=z.get(Ee);me.ray.intersectPlane(we,ot)?it.set(he.group.position.x-ot.x,0,he.group.position.z-ot.z):it.set(0,0,0);try{i.setPointerCapture(ee.pointerId)}catch{}ee.stopPropagation()}}},{capture:!0}),i.addEventListener("pointermove",ee=>{if(!(!ce||!Ee||!z.has(Ee))&&(ze(ee),me.ray.intersectPlane(we,ot))){let ge=z.get(Ee),he=H(Ee,ge.rotRad,ot.x+it.x,ot.z+it.z,!0);(ge.group.position.x!==he.x||ge.group.position.z!==he.z)&&(ge.group.position.set(he.x,0,he.z),N.position.set(he.x,.065,he.z),He=!0)}});let nt=ee=>{if(!ce)return;if(Ee){Ee=null,t.enabled=!0;try{i.releasePointerCapture(ee.pointerId)}catch{}He&&(G(),n.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),B=null;return}if(!B||Math.hypot(ee.clientX-B.x,ee.clientY-B.y)>8){B=null;return}B=null,ze(ee);let ge=me.intersectObjects(Q(),!1);if(ge.length>0&&ge[0].object.userData.furnId){let he=ge[0].object.userData.furnId;if(he!==S){let Ue=On.find(je=>je.id===he);Me(he),Ue&&n.toast(`\u5DF2\u9078\u53D6\u300C${Ue.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else S&&Me(null)};i.addEventListener("pointerup",nt),i.addEventListener("pointercancel",()=>{Ee&&(Ee=null,t.enabled=!0),B=null});let et=(ee,ge=!0)=>{if(!S||!z.has(S))return;let he=z.get(S),Ue=(Math.round(Number(ee)||0)%360+360)%360;he.rotRad=Ue*(Math.PI/180),he.group.rotation.y=he.rotRad;let je=H(S,he.rotRad,he.group.position.x,he.group.position.z,!1);he.group.position.set(je.x,0,je.z),V(),Z&&document.activeElement!==Z&&(Z.value=String(Ue)),te&&(te.textContent=`${Ue}\xB0`),ge&&G()},lt=0,ai=ee=>{ee&&(ee.stopPropagation(),ee.preventDefault());let ge=Date.now();if(ge-lt<140||(lt=ge,!S||!z.has(S)))return;let he=z.get(S),Ue=Math.round((Number(he.rotRad)||0)*180/Math.PI);et(Ue+15,!0)};Z&&(Z.addEventListener("pointerdown",ee=>ee.stopPropagation()),Z.addEventListener("input",()=>et(Z.value,!1)),Z.addEventListener("change",()=>et(Z.value,!0))),oe&&(oe.addEventListener("pointerdown",ee=>ee.stopPropagation()),oe.addEventListener("pointerup",ai),oe.onclick=ai);let Jt=document.getElementById("btnTentStore");Jt&&(Jt.onclick=()=>{if(!S||!z.has(S))return;let ee=z.get(S);l.remove(ee.group),z.delete(S),Me(null),G(),n.toast("\u5DF2\u6536\u8D77\u50A2\u4FF1")});let Tt=document.getElementById("btnTentDone");Tt&&(Tt.onclick=()=>Me(null));let Rt=document.getElementById("btnTentResetCam");Rt&&(Rt.onclick=()=>Pe());let Hi=document.getElementById("btnTentTheme");Hi&&(Hi.onclick=()=>{A=((A??0)+1)%3,Y(A),G(),n.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][A])});let oi=document.getElementById("btnExitTent");oi&&(oi.onclick=()=>{Me(null),a&&a()});let pi=document.getElementById("btnTentChest");pi&&(pi.onclick=()=>r&&r()),Ae(n.getTentLevel()),Oe();let fi=new P,wi=-9999,Ts=-9999;function Rs(){if(Ee)return;Ae(n.getTentLevel()),JSON.stringify(n.camp.tentLayout||null)!==ne&&(Oe(),Y(A!==null?A:Bn[F].theme))}return{tentGroup:l,applyLevel:Ae,resetCamera:Pe,syncFromState:Rs,setActive(ee){ce=ee,l.visible=ee;let ge=document.getElementById("tentDecorOverlay");ge&&ge.classList.toggle("show",ee);let he=document.querySelector(".top-hud");he&&(he.style.display=ee?"none":"");let Ue=document.querySelector(".control-hint");Ue&&(Ue.style.display=ee?"none":""),ee?(Ae(n.getTentLevel()),Rs(),Pe()):(Me(null),t.enablePan=!0,oe&&oe.classList.remove("show"))},update(ee,ge){if(ce&&(re.forEach(he=>{he.type==="spin"&&(he.mesh.rotation.y+=ee*1.4),he.type==="flame"&&he.mesh.scale.set(1,.85+Math.sin(ge*10)*.2,1)}),oe))if(S&&z.has(S)&&!Ee){let he=z.get(S);fi.set(he.group.position.x,.06,he.group.position.z).project(e);let Ue=Math.round((fi.x*.5+.5)*window.innerWidth),je=Math.round((-fi.y*.5+.5)*window.innerHeight+42);(Math.abs(Ue-wi)>=1||Math.abs(je-Ts)>=1)&&(wi=Ue,Ts=je,oe.style.left=`${Ue}px`,oe.style.top=`${je}px`),oe.classList.add("show")}else oe.classList.remove("show")}}}var mn=[{id:"tent",label:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",pos:new P(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new P(-2.4,0,-1.8),labelY:3.3},{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",pos:new P(6.6,0,5.2),labelY:2.8},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new P(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new P(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new P(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new P(7.5,.2,-1.6),labelY:2.9}];function Fp(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{i&&(e.isSprite&&i.map&&typeof i.map.dispose=="function"&&i.map.dispose(),typeof i.dispose=="function"&&i.dispose())})})}function Yi(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),Fp(e)}}function Ot(s,e,t=1,i=1){let n=document.createElement("canvas");n.width=s,n.height=s;let r=n.getContext("2d");e(r,s);let a=new Un(n);return a.wrapS=hn,a.wrapT=hn,a.repeat.set(t,i),a.colorSpace=xt,a.needsUpdate=!0,a}var Ne=(()=>{let s=(E,M,x,b,I,L)=>{let N=E.createRadialGradient(M,x,0,M,x,b);N.addColorStop(0,I),N.addColorStop(1,L),E.fillStyle=N,E.beginPath(),E.arc(M,x,b,0,Math.PI*2),E.fill()},e=(E,M,x,b,I,L,N)=>{let W=[0],w=[0];x-I<0&&W.push(M),x+I>M&&W.push(-M),b-I<0&&w.push(M),b+I>M&&w.push(-M);for(let U of W)for(let D of w)s(E,x+U,b+D,I,L,N)},t=Ot(1024,(E,M)=>{E.fillStyle="#3f8258",E.fillRect(0,0,M,M);for(let x=0;x<140;x++){let b=(Math.sin(x*12.9898)*43758.5453%1+1)%1*M,I=(Math.sin(x*78.233)*19283.13%1+1)%1*M,L=48+x%64;e(E,M,b,I,L,x%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let x=0;x<520;x++){let b=(Math.sin(x*45.1)*9182.3%1+1)%1*M,I=(Math.sin(x*91.7)*3719.7%1+1)%1*M,L=6+x%10;e(E,M,b,I,L,x%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}E.lineCap="round";for(let x=0;x<900;x++){let b=(Math.sin(x*27.3+.7)*51823.7%1+1)%1*M,I=(Math.sin(x*63.9+1.9)*29173.3%1+1)%1*M,L=7+x%9,N=((Math.sin(x*11.1)+1)*.5-.5)*6,W=x%3===0?"rgba(134,239,172,0.22)":x%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",w=[0],U=[0];b-L<0&&w.push(M),b+L>M&&w.push(-M),I-L<0&&U.push(M),I+L>M&&U.push(-M),E.strokeStyle=W,E.lineWidth=1.6+x%2*.8;for(let D of w)for(let j of U)E.beginPath(),E.moveTo(b+D,I+j),E.lineTo(b+D+N,I+j-L),E.stroke()}},4,4);t.anisotropy=4;let i=Ot(256,(E,M)=>{E.fillStyle="#cfd8e3",E.fillRect(0,0,M,M);for(let x=0;x<80;x++){let b=(Math.sin(x*19.7)*24182.3%1+1)%1*M,I=(Math.sin(x*53.3)*17192.7%1+1)%1*M,L=16+x%28;s(E,b,I,L,x%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let x=0;x<140;x++){let b=(Math.sin(x*31.3)*11923.1%1+1)%1*M,I=(Math.sin(x*67.1)*28192.7%1+1)%1*M;s(E,b,I,4+x%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),n=Ot(256,(E,M)=>{E.fillStyle="#9b6d43",E.fillRect(0,0,M,M);let x=32;for(let b=0;b<M/x;b++){let I=b*x,L=E.createLinearGradient(0,I,0,I+x);L.addColorStop(0,"rgba(69,26,3,0.16)"),L.addColorStop(.15,b%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),L.addColorStop(.85,"rgba(0,0,0,0)"),L.addColorStop(1,"rgba(45,20,6,0.26)"),E.fillStyle=L,E.fillRect(0,I,M,x);for(let N=0;N<10;N++)s(E,(N*37+b*23)%M,I+8+N*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=Ot(256,(E,M)=>{let b=M/8;for(let I=0;I<8;I++){let L=E.createLinearGradient(I*b,0,(I+1)*b,0),N=I%2===0?"#dc2626":"#fef3c7",W=I%2===0?"#b91c1c":"#fde68a";L.addColorStop(0,W),L.addColorStop(.5,N),L.addColorStop(1,W),E.fillStyle=L,E.fillRect(I*b,0,b+1,M)}},1,1),a=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<M;x+=20){let b=E.createLinearGradient(0,x,0,x+20);b.addColorStop(0,"rgba(0,0,0,0.14)"),b.addColorStop(.5,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(0,0,0,0.14)"),E.fillStyle=b,E.fillRect(0,x,M,20)}for(let x=0;x<40;x++)s(E,x*37%M,x*53%M,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),o=Ot(256,(E,M)=>{let x=E.createLinearGradient(0,0,0,M);x.addColorStop(0,"#d6c5b8"),x.addColorStop(.6,"#c2ac9b"),x.addColorStop(1,"#a68e7c"),E.fillStyle=x,E.fillRect(0,0,M,M);for(let b=0;b<M;b+=64)E.fillStyle="rgba(80,60,45,0.12)",E.fillRect(b,0,2,M);for(let b=0;b<40;b++)s(E,b*41%M,b*67%M,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),l=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<55;x++){let b=(Math.sin(x*19.1)*19283.7%1+1)%1*M,I=(Math.sin(x*47.7)*43758.5%1+1)%1*M;s(E,b,I,14,x%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),c=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<65;x++){let b=(Math.sin(x*23.1)*19283.7%1+1)%1*M,I=(Math.sin(x*61.7)*43758.5%1+1)%1*M;s(E,b,I,12,x%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),h=Ot(128,(E,M)=>{E.fillStyle="#f8fafc",E.fillRect(0,0,M,M),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([b,I,L])=>{s(E,b,I,L,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),p=Ot(128,(E,M)=>{E.clearRect(0,0,M,M);let x=E.createRadialGradient(M*.5,M*.72,4,M*.5,M*.52,M*.48);x.addColorStop(0,"rgba(255,255,235,1)"),x.addColorStop(.32,"rgba(253,224,71,0.92)"),x.addColorStop(.62,"rgba(249,115,22,0.58)"),x.addColorStop(.88,"rgba(239,68,68,0.14)"),x.addColorStop(1,"rgba(239,68,68,0)"),E.fillStyle=x,E.fillRect(0,0,M,M)},1,1),d=Ot(128,(E,M)=>{E.fillStyle="#6d3b1a",E.fillRect(0,0,M,M);for(let x=0;x<M;x+=12){let b=E.createLinearGradient(x,0,x+12,0);b.addColorStop(0,"rgba(30,15,5,0.22)"),b.addColorStop(.5,"rgba(180,110,60,0.12)"),b.addColorStop(1,"rgba(30,15,5,0.22)"),E.fillStyle=b,E.fillRect(x,0,12,M)}},1,1),u=Ot(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<70;x++){let b=(Math.sin(x*15.7)*29182.3%1+1)%1*M,I=(Math.sin(x*49.3)*18293.7%1+1)%1*M;s(E,b,I,16,x%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),f=Ot(128,(E,M)=>{let x=E.createLinearGradient(0,0,M,M);x.addColorStop(0,"#d4dce6"),x.addColorStop(.5,"#eef2f6"),x.addColorStop(1,"#bfc9d6"),E.fillStyle=x,E.fillRect(0,0,M,M);for(let b=0;b<M;b+=2)E.fillStyle=b%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",E.fillRect(0,b,M,1)},1,1),y=Ot(128,(E,M)=>{let x=E.createLinearGradient(0,0,0,M);x.addColorStop(0,"#ffffff"),x.addColorStop(1,"#e2e8f0"),E.fillStyle=x,E.fillRect(0,0,M,M);for(let b=0;b<160;b++){let I=(Math.sin(b*31.7)*19283.7%1+1)%1*M,L=(Math.sin(b*73.1)*43758.5%1+1)%1*M;E.fillStyle=b%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",E.fillRect(I,L,2,2)}},1,1),m=Ot(256,(E,M)=>{E.fillStyle="#e3b57c",E.fillRect(0,0,M,M);let x=8,b=M/x;for(let I=0;I<x;I++){let L=I*b,N=E.createLinearGradient(0,L,0,L+b);N.addColorStop(0,"rgba(120,53,15,0.18)"),N.addColorStop(.14,I%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),N.addColorStop(.88,"rgba(0,0,0,0)"),N.addColorStop(1,"rgba(92,45,14,0.24)"),E.fillStyle=N,E.fillRect(0,L,M,b);for(let W=0;W<6;W++)E.fillStyle="rgba(120,53,15,0.12)",E.fillRect((W*43+I*29)%(M-18),L+b*.45,16,1.5)}},1,1),_=Ot(128,(E,M)=>{E.fillStyle="#262c36",E.fillRect(0,0,M,M);for(let x=0;x<220;x++){let b=(Math.sin(x*17.3)*29182.3%1+1)%1*M,I=(Math.sin(x*53.9)*18293.7%1+1)%1*M;E.fillStyle=x%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",E.fillRect(b,I,2,2)}},1,1),v=Ot(128,(E,M)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,M,M);for(let x=0;x<16;x++)E.fillStyle=x%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",E.fillRect(x*19%(M-8),x*23%M,5,24)},1,2),g=Ot(128,(E,M)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,M,M);for(let x=0;x<24;x++){let b=(Math.sin(x*17.1)*19283.7%1+1)%1*M,I=(Math.sin(x*43.3)*43758.5%1+1)%1*M;s(E,b,I,12+x%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:i,wood:n,awning:r,soil:a,tent:o,feather:l,fur:c,cowSpots:h,flame:p,bark:d,foliage:u,metalBrushed:f,enamelCoat:y,bambooTop:m,castIron:_,water:v,poolWater:g}})(),zp=(()=>{let s=new Uint8Array([122,168,216,255]),e=new _a(s,4,1,Bh);return e.minFilter=Qt,e.magFilter=Qt,e.needsUpdate=!0,e})();function ue(s,e=.82,t=.06,i={}){if(t>=.38||i.transparent)return new Wt({color:s,roughness:e,metalness:t,flatShading:!1,...i});let n={...i};return delete n.roughness,delete n.metalness,new Ca({color:s,gradientMap:zp,...n})}function Vp(s,e=1.035,t=2498870){if(!s||!s.geometry)return s;let i=new R(s.geometry,new Nt({color:t,side:Vt}));return i.scale.setScalar(e),s.add(i),s}var Vl=new Map;function Wp(s){if(!Vl.has(s)){let i=document.createElement("canvas");i.width=128,i.height=128;let n=i.getContext("2d");n.fillStyle="rgba(15, 23, 42, 0.78)",n.beginPath(),n.arc(64,58,44,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.75)",n.lineWidth=4,n.stroke(),n.beginPath(),n.moveTo(52,98),n.lineTo(64,118),n.lineTo(76,98),n.closePath(),n.fill(),n.font="54px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,64,60);let r=new Un(i);r.colorSpace=xt,Vl.set(s,r)}let e=new Zs({map:Vl.get(s),transparent:!0,depthTest:!1}),t=new va(e);return t.scale.set(.46,.46,1),t}function Xp(s,e){let t=_t[s]||_t.chicken,i=new Le,n=s==="chicken"||s==="duck",r=n?Ne.feather:s==="cow"?Ne.cowSpots:Ne.fur,a=ue(s==="cow"?16777215:t.bodyColor,.74,.04,{map:r}),o=ue(t.accentColor,.65,.05),l=ue(1777192,.2),c=null,h=null;if(n){let p=new R(new Bt(.28,0),a);p.scale.set(.95,.88,1.2),p.position.y=.28,p.castShadow=!0,i.add(p);for(let y of[-1,1]){let m=new R(new ie(.08,.18,.34),a);m.position.set(y*.24,.3,-.02),m.rotation.z=y*-.18,m.rotation.x=.12,m.castShadow=!0,i.add(m);let _=new R(new Re(.025,.025,.14,5),o);_.position.set(y*.09,.07,.02),i.add(_)}let d=new R(new gt(.11,.22,5),a);d.position.set(0,.37,-.3),d.rotation.x=-.65,i.add(d),h=d,c=new Le,c.position.set(0,.44,.14),i.add(c);let u=new R(new Bt(.18,0),a);if(u.position.set(0,.08,.03),u.castShadow=!0,c.add(u),s==="chicken"){let y=new R(new ie(.05,.1,.14),ue(14427686,.6));y.position.set(0,.24,.03),c.add(y)}let f=new R(s==="duck"?new ie(.14,.05,.16):new gt(.05,.12,5),o);f.position.set(0,.06,.21),s==="chicken"&&(f.rotation.x=Math.PI/2),c.add(f);for(let y of[-1,1]){let m=new R(new ie(.036,.036,.036),l);m.position.set(y*.1,.11,.16),c.add(m)}}else{let p=new R(new ie(.48,.36,.68),a);if(p.position.y=.36,p.castShadow=!0,i.add(p),s==="sheep"){let y=ue(16777215,.92,.02);[[0,.42,.05,.32],[-.18,.38,-.1,.24],[.18,.38,-.1,.24],[0,.4,-.24,.25],[0,.56,.35,.14]].forEach(([m,_,v,g])=>{let E=new R(new Bt(g,1),y);E.position.set(m,_,v),E.castShadow=!0,i.add(E)})}c=new Le,c.position.set(0,.46,.28),i.add(c);let d=new R(new ie(.35,.32,.34),s==="sheep"?ue(3359061,.8):a);d.position.set(0,.04,.14),d.castShadow=!0,c.add(d);let u=new R(new ie(.22,.14,.11),o);u.position.set(0,-.02,.32),c.add(u);for(let y of[-1,1]){let m=new R(new ie(.12,.08,.1),a);if(m.position.set(y*.21,.14,.1),m.rotation.z=y*-.35,c.add(m),s==="cow"){let v=new R(new gt(.04,.14,5),ue(16708551,.5));v.position.set(y*.13,.25,.14),v.rotation.z=y*-.35,c.add(v)}let _=new R(new ie(.04,.04,.04),l);_.position.set(y*.1,.08,.31),c.add(_);for(let v of[-.2,.2]){let g=new R(new Re(.052,.046,.22,6),a);g.position.set(y*.15,.11,v),i.add(g);let E=new R(new Re(.05,.052,.05,6),o);E.position.set(y*.15,.025,v),i.add(E)}}let f=new R(new Re(.025,.018,.22,5),o);f.position.set(0,.4,-.38),f.rotation.x=.55,i.add(f),h=f}return i.userData={animalId:s,headGroup:c,tail:h},i.scale.setScalar(t.scale*(e?.92:.56)),i}var Fa=class{constructor(e,t,i,n={}){this.canvas=e,this.labelsContainer=t,this.store=i,this.callbacks=n,this.mode="island",this.clock=new Ua,this.elapsed=0,this.raycaster=new Es,this.pointer=new ve,this.plotMeshes=[],this.forestMeshes=[],this.placedDecorGroups=new Map,this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=rd(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new Yt(new P(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new ga,this.scene.background=new Ie(727340),this.scene.fog=new ma(13101307,36,98),this.camera=new zt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new Ys({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ul,this.renderer.toneMapping=Nl,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new Ga(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this.mode!=="tent"&&this.controls&&(this.controls.target.x=Et.clamp(this.controls.target.x,-14,14),this.controls.target.z=Et.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:Xt.ROTATE,MIDDLE:Xt.DOLLY,RIGHT:Xt.PAN},this.controls.touches={ONE:ti.ROTATE,TWO:ti.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?Xt.ROTATE:Xt.PAN,MIDDLE:Xt.DOLLY,RIGHT:t?Xt.PAN:Xt.ROTATE},this.controls.touches={ONE:t?ti.ROTATE:ti.PAN,TWO:t?ti.DOLLY_PAN:ti.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Pa(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new Da(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=21;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Ia(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let t=new st,i=[];for(let n=0;n<180;n++)i.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new Be(i,3)),this.stars=new Dn(t,new dn({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,i=e/t;if(this.camera.aspect=i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let n=0,r=0,a=-.5,o=i<1?46:34;this.camera.position.set(n+o*.56,r+o*.68,a+o*.56),this.controls?(this.controls.target.set(n,r,a),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(n,r,a),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new Le,this.scene.add(this.islandGroup);let e=Y=>1+.11*Math.sin(Y*2+.4)+.08*Math.cos(Y*3-.9)+.05*Math.sin(Y*5+1.2),t=16.5;this._islandScaleFn=e;let i=-2.1,n=t*e(i),r=Math.cos(i)*n,a=Math.sin(i)*n;this.airshipDockMeta={x:r,z:a,ang:i};let o=mn.find(Y=>Y.id==="airship");o&&(o.pos.set(r+Math.cos(i)*3.5,.2,a+Math.sin(i)*3.5),o.labelY=8.8);let l=r-Math.cos(i)*2.2+Math.sin(i)*3.1,c=a-Math.sin(i)*2.2-Math.cos(i)*3.1;this.merchantMeta={x:l,z:c};let h=mn.find(Y=>Y.id==="merchant");h&&h.pos.set(l,0,c);let p=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:6.6,z:5.2,rx:2.4,rz:2.4},{x:l,z:c,rx:2.2,rz:2},{x:r,z:a,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],d=(Y,_e,Ae)=>{let me=Ae>.86?Et.clamp((1-Ae)/.14,0,1):1;for(let xe of p){let we=Math.hypot((Y-xe.x)/xe.rx,(_e-xe.z)/xe.rz);we<1.35&&(me*=Et.clamp((we-.85)/.5,0,1))}return me},u=48,f=14,y=4,m=[],_=[],v=[],g=[],E=new Ie(16777215),M=new Ie(16187368),x=new Ie(13823446),b=new Ie(7049054),I=new Ie(2972236),L=new Ie,N=(Y,_e,Ae,me)=>(m.push(Y,_e,Ae),_.push(Y/32+.5,Ae/32+.5),v.push(me.r,me.g,me.b),m.length/3-1),W=(Y,_e,Ae=Math.hypot(Y,_e)/t)=>{let me=d(Y,_e,Ae);return(.24*Math.sin(Y*.48+.5)*Math.cos(_e*.45-.3)+.14*Math.sin((Y+_e)*.65)+.08*Math.cos((Y-_e)*.9))*me},w=N(0,0,0,E),U=[];for(let Y=1;Y<=f;Y++){U.push(m.length/3);let _e=Y/f;for(let Ae=0;Ae<u;Ae++){let me=Ae/u*Math.PI*2,xe=t*_e*e(me),we=Math.cos(me)*xe,ot=Math.sin(me)*xe,it=W(we,ot,_e);L.copy(E),it>.02?L.lerp(M,Math.min(1,it*2.5)):it<-.02&&L.lerp(x,Math.min(1,-it*3)),N(we,it,ot,L)}}for(let Y=0;Y<u;Y++){let _e=(Y+1)%u;g.push(w,U[0]+_e,U[0]+Y)}for(let Y=0;Y<f-1;Y++){let _e=U[Y],Ae=U[Y+1];for(let me=0;me<u;me++){let xe=(me+1)%u;g.push(_e+me,_e+xe,Ae+xe),g.push(_e+me,Ae+xe,Ae+me)}}let D=[];for(let Y=0;Y<=y;Y++){D.push(m.length/3);let _e=Y/y,Ae=Et.lerp(1,.92,_e);for(let me=0;me<u;me++){let xe=me/u*Math.PI*2,we=t*e(xe)*Ae,ot=Math.cos(xe)*we,it=Math.sin(xe)*we,B=.16*Math.sin(xe*5+.7)+.1*Math.cos(xe*9-.4)+.06*Math.sin(xe*13+1.1),Ee=-.82*_e+B*_e;L.copy(E).lerp(b,_e),N(ot,Ee,it,L)}}for(let Y=0;Y<y;Y++){let _e=D[Y],Ae=D[Y+1];for(let me=0;me<u;me++){let xe=(me+1)%u;g.push(_e+me,Ae+xe,_e+xe),g.push(_e+me,Ae+me,Ae+xe)}}let j=new st;j.setAttribute("position",new Be(m,3)),j.setAttribute("uv",new Be(_,2)),j.setAttribute("color",new Be(v,3)),j.setIndex(g),j.computeVertexNormals();let re=new R(j,ue(16777215,.88,.04,{map:Ne.grass,vertexColors:!0}));re.receiveShadow=!0,this.islandGroup.add(re);let q=[11187910,10135738,12635096],F=14,O=new gt(t+.1,F,48,12),k=O.attributes.position,X=new Float32Array(k.count*3),ce=new P,S=new Ie(6589538),A=new Ie(10137764),z=new Ie(12109524),ae=new Ie(8294307),H=new Ie;for(let Y=0;Y<k.count;Y++){ce.fromBufferAttribute(k,Y);let _e=Math.hypot(ce.x,ce.z),Ae=1-Et.clamp((ce.y+F*.5)/F,0,1);if(_e>.15){let me=Math.atan2(-ce.z,ce.x),xe=1+(e(me)-1)*(.25+.75*Ae),we=Math.atan2(ce.z,ce.x),ot=1-Math.pow(Ae,3)*.72,it=(Math.sin(we*4+ce.y*.45)*.58+Math.cos(we*7-ce.y*.6)*.28)*ot,B=Math.sin(ce.y*1.15+we*2)*.32*Math.sin(Ae*Math.PI),Ee=Math.max(.42,xe*((_e+it+B)/_e));ce.x*=Ee,ce.z*=Ee,k.setXYZ(Y,ce.x,ce.y,ce.z)}Ae>.88?H.copy(A).lerp(S,(Ae-.88)/.12):Ae>.5?H.copy(z).lerp(A,(Ae-.5)/.38):H.copy(ae).lerp(z,Ae/.5),X[Y*3]=H.r,X[Y*3+1]=H.g,X[Y*3+2]=H.b}O.setAttribute("color",new St(X,3)),O.computeVertexNormals();let ne=new R(O,ue(16777215,.92,.04,{map:Ne.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));ne.rotation.x=Math.PI,ne.position.y=-7.18,ne.castShadow=!0,ne.receiveShadow=!1,this.islandGroup.add(ne);for(let Y=0;Y<3;Y++){let _e=Y/3*Math.PI*2+.5,Ae=new gt(1.25,3.6,12,4),me=new R(Ae,ue(q[(Y+1)%3],.92,.04,{map:Ne.rock}));me.rotation.x=Math.PI+(Y%2===0?.08:-.08),me.rotation.z=Y%2===0?-.08:.08,me.position.set(Math.cos(_e)*1.95,-12.6-Y%2*.35,Math.sin(_e)*1.95),this.islandGroup.add(me);let xe=new R(new pn(.46+Y%2*.16,1),ue(q[Y%3],.9,.04,{map:Ne.rock}));xe.scale.set(1.15,.85,1),xe.position.set(Math.cos(_e+.6)*(4.8+Y%2*1.4),-12.8-Y%3*.5,Math.sin(_e+.6)*(4.8+Y%2*1.4)),this.islandGroup.add(xe)}let G=ue(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let Y=0;Y<8;Y++){let _e=Y/8*Math.PI*2+.35,Ae=new R(new Lt(.9,0),G);Ae.scale.set(.62,1.7,.62);let me=Y%2===0?10.6:7.4,xe=Y%2===0?-4.4:-7.6;Ae.position.set(Math.cos(_e)*me,xe,Math.sin(_e)*me),Ae.rotation.set(Math.sin(_e)*.45,_e,Math.cos(_e)*.45),this.islandGroup.add(Ae),this.crystals.push(Ae)}this.getGrassHeight=W,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let V=ue(5021279,.86,.02),J=ue(6601332,.86,.02),de=ue(4164178,.9,.02),T=[16707722,16622767,16317180,14202110].map(Y=>ue(Y,.68,.02)),oe=[],Z=[],te=(Y,_e)=>{let Ae=Math.atan2(_e,Y),me=Math.hypot(Y,_e);if(me<.8||me>15*e(Ae))return!1;for(let xe of p)if(Math.hypot((Y-xe.x)/(xe.rx+.42),(_e-xe.z)/(xe.rz+.42))<1)return!1;for(let[xe,we]of Z)if(Math.hypot(Y-xe,_e-we)<.98)return!1;for(let[xe,we]of oe)if(Math.hypot(Y-xe,_e-we)<.68)return!1;return!0},ye=new gt(.068,.34,4);ye.translate(0,.16,0);let be=new Bt(.15,0),Me=new Bt(.062,0);for(let Y=0;Y<750&&oe.length<96;Y++){let _e=Math.sin(Y*12.9898+1.7)*43758.5453%1,Ae=Math.sin(Y*78.233+3.1)*19283.13%1,me=((_e+1)%1-.5)*32,xe=((Ae+1)%1-.5)*32;if(!te(me,xe))continue;oe.push([me,xe]);let we=new Le,ot=W(me,xe);we.position.set(me,ot-.025,xe);let it=.88+Y%4*.16;we.scale.setScalar(it);let B=new R(be,de);B.scale.set(1.45,.34,1.35),B.position.y=.02,we.add(B);let Ee=10+Y%4;for(let He=0;He<Ee;He++){let ze=He/Ee*Math.PI*2+Y*.37+He%2*.2,Q=He%2===0,nt=new R(ye,He%3===0?J:V),et=Q?.09:.035,lt=Q?.52+He%3*.08:.18+He%3*.06;nt.position.set(Math.cos(ze)*et,0,Math.sin(ze)*et),nt.rotation.order="YXZ",nt.rotation.y=-ze,nt.rotation.x=lt;let ai=Q?.68+He%3*.14:.92+He%3*.18;nt.scale.set(1+He%2*.25,ai,.72),we.add(nt)}if(Y%3===0){let He=T[Y%T.length],ze=T[(Y+2)%T.length],Q=4+Y%3;for(let nt=0;nt<Q;nt++){let et=nt/Q*Math.PI*2+Y*.7,lt=.06+nt%2*.08,ai=.17+nt%3*.065,Jt=new R(ye,V);Jt.scale.set(.42,ai/.32,.42),Jt.position.set(Math.cos(et)*lt,0,Math.sin(et)*lt),Jt.rotation.z=Math.cos(et)*.12,Jt.rotation.x=Math.sin(et)*.12;let Tt=new R(Me,nt%3===0?ze:He),Rt=.75+nt%3*.22;Tt.scale.set(Rt*1.15,Rt*.62,Rt*1.15),Tt.position.set(Math.cos(et)*(lt+.015),ai,Math.sin(et)*(lt+.015)),we.add(Jt,Tt)}}this.islandGroup.add(we),this.swayingFlora.push({group:we,phase:me*.45+xe*.35+Y*.2,amp:.075+Y%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([Y,_e,Ae],me)=>{let xe=this._makePineTree();xe.position.set(Y,0,_e),xe.scale.setScalar(Ae);let we=new R(new Re(1,1,2.8,8),new Nt({visible:!1}));we.position.y=1.4,xe.add(we),this.islandGroup.add(xe),this.pineTrees.push({id:`tree_${me}`,label:`\u{1F332} \u677E\u6A39 #${me+1}`,group:xe,hitMesh:we,defaultPos:{x:Y,z:_e,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([Y,_e,Ae,me],xe)=>{let we=new R(new Lt(.52,0),G);we.scale.set(.62,1.7,.62),we.position.set(Y,_e,Ae),we.rotation.set(.35,me,(xe%2===0?1:-1)*.25),this.islandGroup.add(we),this.crystals.push(we)});let Oe=ue(16775920,.95),Pe=ue(14675196,.95);for(let Y=0;Y<22;Y++){let _e=new Le,Ae=4+Y%2;for(let we=0;we<Ae;we++){let ot=new R(new Bt(1.35+we%3*.42,1),we===0?Pe:Oe);ot.position.set((we-Ae*.5)*1.15,we%2*.32-(we===0?.35:0),(we*37%3-1)*.55),ot.scale.set(1.45,.62,1.15),_e.add(ot)}let me=Y/22*Math.PI*2,xe=15.2+Y%4*5.2;_e.position.set(Math.cos(me)*xe,-3.2-Y%3*1.35,Math.sin(me)*xe),_e.userData={angle:me,dist:xe,speed:.015+Y%3*.008},this.scene.add(_e),this.clouds.push(_e)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(Y=>{this._registerHit(Y.hitMesh,null,{buildId:Y.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildForestZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(W,w,U,D=3.2,j=3.8,re=.5)=>{let q=new Le,F=K=>1+.13*Math.sin(K*2+re)+.09*Math.cos(K*3-re*1.4)+.05*Math.sin(K*5+re*.7),O=new Re(D,D*1.05,.42,24,2),k=O.attributes.position,X=new P;for(let K=0;K<k.count;K++){if(X.fromBufferAttribute(k,K),Math.hypot(X.x,X.z)>.2){let T=F(Math.atan2(X.z,X.x));X.x*=T,X.z*=T}k.setXYZ(K,X.x,X.y,X.z)}O.computeVertexNormals();let ce=new R(O,ue(W,.88,.04,{map:Ne.grass}));ce.position.y=-.2,q.add(ce);let S=new gt(D*.98,j,24,6),A=S.attributes.position,z=new Float32Array(A.count*3),ae=new P,H=new Ie(w).lerp(new Ie(11583183),.35),ne=new Ie(w).lerp(new Ie(8096670),.35),G=new Ie;for(let K=0;K<A.count;K++){ae.fromBufferAttribute(A,K);let T=Math.atan2(ae.z,ae.x),oe=Et.clamp((ae.y+j*.5)/j,0,1),Z=1+Math.sin(T*4+oe*3.5+re)*.09*(1-oe*.4),te=F(T);ae.x*=te*Z,ae.z*=te*Z,A.setXYZ(K,ae.x,ae.y,ae.z),G.copy(ne).lerp(H,oe),z[K*3]=G.r,z[K*3+1]=G.g,z[K*3+2]=G.b}S.setAttribute("color",new St(z,3)),S.computeVertexNormals();let V=new R(S,ue(16777215,.92,.04,{map:Ne.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));V.rotation.x=Math.PI,V.position.y=-.38-j*.5,q.add(V);let J=ue(U,.22,.25,{emissive:U,emissiveIntensity:1.05});for(let K=0;K<3;K++){let T=K/3*Math.PI*2+re,oe=new R(new Lt(.32,0),J);oe.scale.set(.58,1.55,.58),oe.rotation.z=K%2===0?.25:-.25,oe.position.set(Math.cos(T)*D*.65,-1.35-K%2*.35,Math.sin(T)*D*.65),q.add(oe)}let de=ue(w,.92,.04,{map:Ne.rock});for(let K=0;K<3;K++){let T=K/3*Math.PI*2+re+.9,oe=new R(new Bt(.28+K%2*.12,0),de);oe.scale.set(1.1,.75,.95),oe.position.set(Math.cos(T)*(D+.85),-.9-K*.45,Math.sin(T)*(D+.85)),q.add(oe)}return q},t=e(3436620,4674921,3003583,3.2,3.8,.4),i=new R(new ie(1.75,.12,1.45),ue(9263922,.88,.04,{map:Ne.wood}));i.position.set(-.55,.06,-.25);let n=new R(new ie(1.35,.88,1.05),ue(10186051,.85,.04,{map:Ne.wood}));n.position.set(-.55,.52,-.25);let r=new R(new gt(1.12,.78,4),ue(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let a=ue(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),o=new R(new ie(.32,.3,.06),a);o.position.set(-.55,.56,.28),t.add(i,n,r,o);let l=this._makePineTree();l.scale.setScalar(.46),l.position.set(-1.65,0,.85);let c=this._makePineTree();c.scale.setScalar(.36),c.position.set(.35,0,-1.35),t.add(l,c);let h=new Le;h.position.set(1.05,0,.55);let p=new R(new Lt(.34,0),ue(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));p.position.y=.82;let d=new R(new bi(.56,.035,6,18),ue(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));d.rotation.x=Math.PI/2,d.position.y=.82,h.add(p,d),this.distantSpinners.push({mesh:p,speed:.9});for(let W=0;W<5;W++){let w=W/5*Math.PI*2,U=new R(new ie(.16,.48+W%2*.16,.16),ue(6583435,.9));U.position.set(Math.cos(w)*.85,.24,Math.sin(w)*.85),U.rotation.y=-w,h.add(U)}t.add(h),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let u=e(5781052,3879738,16347926,3.4,4.1,1.8),f=ue(4674921,.88,.05),y=new R(new ie(3.2,.18,1.9),f);y.position.set(0,.09,0);let m=new R(new ie(2.6,.16,1.35),f);m.position.set(0,.26,0),u.add(y,m);let _=ue(12131356,.6,.18),v=ue(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let W of[-.95,.95]){let w=new R(new Re(.34,.38,.26,8),f);w.position.set(W,.45,0);let U=new R(new Re(.21,.26,2.25,10),_);U.position.set(W,1.55,0);let D=new R(new Lt(.28,0),v);D.position.set(W,2.82,0);let j=new R(new yt(.14,8,8),ue(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));j.position.set(W*.65,1.82,.22),u.add(w,U,D,j)}let g=new R(new ie(2.55,.2,.38),_);g.position.set(0,2.15,0);let E=new R(new ie(2.95,.22,.48),v);E.position.set(0,2.52,0);let M=new R(new Lt(.28,1),v);M.position.set(0,1.48,0),this.distantSpinners.push({mesh:M,speed:1.1}),u.add(g,E,M),u.position.set(11.8,0,-24),u.rotation.y=-.35,u.userData={baseY:0,phase:1.9},this.islandGroup.add(u),this.distantIslands.push(u);let x=e(3029838,2568255,11032055,3.6,4.5,3.1),b=ue(4148320,.88,.08),I=ue(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let W=0;W<4;W++){let w=W/4*Math.PI*2+.35,U=Math.cos(w)*1.45,D=Math.sin(w)*1.45,j=1.7+W%2*.45,re=new R(new Re(.12,.28,j,4),b);re.position.set(U,j*.5,D),re.rotation.y=w+Math.PI/4,re.rotation.z=W%2===0?.06:-.06;let q=new R(new ie(.32,.1,.32),I);q.position.set(U,j*.58,D),q.rotation.y=w,x.add(re,q)}let L=new R(new bi(.75,.06,8,22),ue(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));L.position.set(0,1.15,0),this.distantSpinners.push({mesh:L,speed:.7}),x.add(L);let N=ue(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let W=0;W<6;W++){let w=W/6*Math.PI*2,U=new R(new Bt(1.1,1),N);U.scale.set(1.85,.32,1.45),U.position.set(Math.cos(w)*2.25,.1+W%2*.22,Math.sin(w)*2.25),x.add(U)}x.position.set(13.5,2.6,-46),x.userData={baseY:2.6,phase:3.4},this.islandGroup.add(x),this.distantIslands.push(x)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new Le,i=new R(new Re(.13,.24,.95,10),ue(10115890,.9,.04,{map:Ne.bark}));i.position.y=.48,i.castShadow=!0,t.add(i);let n=new pn(1,2),r=n.attributes.position,a=new Float32Array(r.count*3),o=new P,l=new Ie(e==="halloween"?3874130:e==="christmas"?1723702:2381888),c=new Ie(e==="halloween"?12730636:e==="christmas"?3046741:5024121),h=new Ie(15857145),p=new Ie;for(let u=0;u<r.count;u++){o.fromBufferAttribute(r,u);let f=Et.clamp((o.y+1)*.5,0,1),y=1.15-f*.88,m=1+Math.sin(Math.atan2(o.z,o.x)*4+f*3)*.08;o.x*=y*m,o.z*=y*m,o.y=(o.y+.5)*1.35+.55,r.setXYZ(u,o.x,o.y,o.z),p.copy(l).lerp(c,f),e==="christmas"&&f>.68&&p.lerp(h,(f-.68)/.32*.72),a[u*3]=p.r,a[u*3+1]=p.g,a[u*3+2]=p.b}n.setAttribute("color",new St(a,3)),n.computeVertexNormals();let d=new R(n,ue(16777215,.86,.03,{map:Ne.foliage,vertexColors:!0}));if(d.castShadow=!0,d.receiveShadow=!0,Vp(d,1.032,1914152),t.add(d),e==="christmas"){let u=new Wt({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),f=new R(new Lt(.22,0),u);f.position.y=2.66,f.scale.set(1,1.2,.5),t.add(f);let y=[15680580,16498468,3718648,16020150];for(let m=0;m<8;m++){let _=.22+m/7*.56,v=m*2.35,g=(1.15-_*.88)*1.02,E=(_*2-.5)*1.35+.55,M=y[m%y.length],x=new R(new yt(.095,8,8),new Wt({color:M,emissive:M,emissiveIntensity:.55,roughness:.22,metalness:.35}));x.position.set(Math.cos(v)*g,E,Math.sin(v)*g),t.add(x)}}else if(e==="lunar_new_year"){let u=new Wt({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let f=0;f<4;f++){let y=.28+f%2*.22,m=f*(Math.PI*.5)+.4,_=(1.15-y*.88)*1.06,v=(y*2-.5)*1.35+.55,g=new R(new yt(.11,8,8),u);g.scale.set(1,1.25,1),g.position.set(Math.cos(m)*_,v,Math.sin(m)*_),t.add(g)}}return t}_makeOakTree(){let e=new Le,t=new R(new Re(.15,.28,1.05,10),ue(8145446,.9,.04,{map:Ne.bark}));t.position.y=.52,t.castShadow=!0,e.add(t);let i=ue(4165454,.85,.03,{map:Ne.foliage}),n=ue(5680485,.84,.03,{map:Ne.foliage});return[[0,1.48,0,.72,i],[-.44,1.28,.22,.5,n],[.44,1.32,-.18,.52,i],[.12,1.36,.42,.46,n],[-.14,1.72,-.14,.48,n]].forEach(([a,o,l,c,h])=>{let p=new R(new pn(c,1),h);p.position.set(a,o,l),p.castShadow=!0,p.receiveShadow=!0,e.add(p)}),e}_makeSakuraTree(){let e=new Le,t=new R(new Re(.12,.24,1.05,10),ue(6044206,.9,.04,{map:Ne.bark}));t.position.y=.52,t.castShadow=!0,e.add(t);let i=ue(16361684,.76,.03,{map:Ne.foliage}),n=ue(16502760,.72,.03,{map:Ne.foliage});return[[0,1.48,0,.7,i],[-.45,1.32,.2,.48,n],[.45,1.34,-.18,.5,i],[.1,1.36,.42,.45,n],[-.1,1.7,-.12,.46,n]].forEach(([a,o,l,c,h])=>{let p=new R(new pn(c,1),h);p.position.set(a,o,l),p.castShadow=!0,p.receiveShadow=!0,e.add(p)}),e}_makeTreeById(e){return e==="oak"?this._makeOakTree():e==="sakura"?this._makeSakuraTree():this._makePineTree()}_buildFestivalScenery(){if(!this.activeFestival)return;let e=this.activeFestival.id,t=new Le;this.festivalGroup=t,this.islandGroup.add(t);let i=this.airshipDockMeta||{x:-7.1,z:-12.1},n=[...this.getBuildLayoutOccupiedPads(),{x:i.x,z:i.z,rx:2.9,rz:2.5}],r=(a,o)=>{if(Math.hypot(a,o)>12.6)return!1;for(let l of n)if(Math.hypot((a-l.x)/l.rx,(o-l.z)/l.rz)<1)return!1;return!0};if(e==="christmas"){let o=new Float32Array(630),l=new Float32Array(210);for(let f=0;f<210;f++)o[f*3]=(Math.random()-.5)*32,o[f*3+1]=-2+Math.random()*18,o[f*3+2]=-18+Math.random()*30,l[f]=1.1+Math.random()*1.4;let c=new st;c.setAttribute("position",new St(o,3));let h=new dn({color:16777215,size:.28,transparent:!0,opacity:.88,depthWrite:!1});this.festivalPoints=new Dn(c,h),this.festivalPoints.userData={mode:"fall",speeds:l,count:210},this.scene.add(this.festivalPoints);let p=(f,y,m,_=1)=>{if(!r(f,y))return;let v=new Le,g=ue(16317180,.85,.02),E=new R(new yt(.42,12,10),g);E.position.y=.36,E.castShadow=!0;let M=new R(new yt(.28,12,10),g);M.position.y=.88,M.castShadow=!0;let x=new R(new bi(.24,.06,6,12),ue(15680580,.7));x.rotation.x=Math.PI*.5,x.position.y=.66;let b=new R(new gt(.05,.22,6),ue(16347926,.6));b.rotation.x=Math.PI*.5,b.position.set(0,.88,.31);let I=new R(new Re(.28,.28,.04,12),ue(1976635,.7));I.position.y=1.12;let L=new R(new Re(.18,.2,.26,12),ue(1976635,.7));L.position.y=1.26,v.add(E,M,x,b,I,L),v.position.set(f,.02,y),v.rotation.y=m,v.scale.setScalar(_),t.add(v)};p(-1.3,-1.4,.35,1),p(5.4,2.3,-.55,.92),[{x:-1.85,z:-1.85,s:.4,box:15680580,rib:16638023,r:.3},{x:-.78,z:-1.95,s:.32,box:2450411,rib:16317180,r:-.4},{x:-1.35,z:-5.8,s:.42,box:1096065,rib:16707722,r:.6},{x:-1.85,z:-5.5,s:.3,box:15680580,rib:16317180,r:-.2},{x:.4,z:-10.4,s:.44,box:2450411,rib:16638023,r:.45},{x:.95,z:-10.1,s:.32,box:16096779,rib:16777215,r:-.5}].forEach(f=>{if(!r(f.x,f.z))return;let y=new Le,m=new R(new ie(f.s,f.s*.85,f.s),ue(f.box,.5,.1));m.position.y=f.s*.425,m.castShadow=!0;let _=new R(new ie(f.s*1.05,f.s*.88,f.s*.18),ue(f.rib,.35,.25));_.position.y=f.s*.425;let v=new R(new ie(f.s*.18,f.s*.88,f.s*1.05),ue(f.rib,.35,.25));v.position.y=f.s*.425,y.add(m,_,v),y.position.set(f.x,.02,f.z),y.rotation.y=f.r,t.add(y)});let u=(f,y)=>{if(!r(f,y))return;let m=new Le,_=new R(new Re(.06,.08,1.5,8),ue(16777215,.5));_.position.y=.75,_.castShadow=!0;let v=new R(new Re(.065,.065,.35,8),ue(15680580,.5));v.position.y=.95;let g=new R(new Re(.068,.068,.28,8),ue(15680580,.5));g.position.y=.42;let E=new R(new yt(.17,10,8),new Wt({color:16707722,emissive:16498468,emissiveIntensity:1,roughness:.25}));E.position.y=1.62,m.add(_,v,g,E),m.position.set(f,.02,y),t.add(m)};u(-8.4,-5.6),u(6.4,4.4),u(-4.2,10.6)}else if(e==="lunar_new_year"){let o=new Float32Array(420),l=new Float32Array(140);for(let f=0;f<140;f++)o[f*3]=(Math.random()-.5)*30,o[f*3+1]=-1+Math.random()*16,o[f*3+2]=-17+Math.random()*28,l[f]=.7+Math.random()*.9;let c=new st;c.setAttribute("position",new St(o,3));let h=new dn({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Dn(c,h),this.festivalPoints.userData={mode:"fall",speeds:l,count:140},this.scene.add(this.festivalPoints);let p=ue(10033947,.75),d=new Wt({color:14427686,emissive:15680580,emissiveIntensity:.85,roughness:.35}),u=ue(16498468,.4,.4);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-4.2,10.6],[.4,-10.4]].forEach(([f,y])=>{if(!r(f,y))return;let m=new Le,_=new R(new Re(.06,.08,1.65,8),p);_.position.y=.825,_.castShadow=!0;let v=new R(new yt(.22,10,8),d);v.scale.set(1.05,1.25,1.05),v.position.y=1.75;let g=new R(new Re(.14,.14,.06,8),u);g.position.y=2.02,m.add(_,v,g),m.position.set(f,.02,y),t.add(m)})}else if(e==="halloween"){let o=new Float32Array(330),l=new Float32Array(110);for(let u=0;u<110;u++)o[u*3]=(Math.random()-.5)*28,o[u*3+1]=-1+Math.random()*14,o[u*3+2]=-16+Math.random()*26,l[u]=.6+Math.random()*.8;let c=new st;c.setAttribute("position",new St(o,3));let h=new dn({color:12616956,size:.26,transparent:!0,opacity:.82,depthWrite:!1});this.festivalPoints=new Dn(c,h),this.festivalPoints.userData={mode:"rise",speeds:l,count:110},this.scene.add(this.festivalPoints);let p=new Wt({color:15357964,emissive:16347926,emissiveIntensity:.55,roughness:.55}),d=ue(1467700,.85);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-1.4,-5.8],[-4.2,10.6],[.4,-10.4]].forEach(([u,f])=>{if(!r(u,f))return;let y=new Le,m=new R(new yt(.32,10,8),p);m.scale.set(1.15,.82,1.15),m.position.y=.24,m.castShadow=!0;let _=new R(new Re(.035,.055,.16,6),d);_.position.y=.5,y.add(m,_),y.position.set(u,.02,f),t.add(y)})}else if(e==="mid_autumn"){let a=new Wt({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.4});for(let c=0;c<12;c++){let h=new R(new Re(.2,.14,.34,6),a);h.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),h.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:h.position.x},this.scene.add(h),this.festivalSkyLanterns.push(h)}let o=ue(16317180,.85),l=new Wt({color:16707722,emissive:16638023,emissiveIntensity:.8,roughness:.3});[[-1.3,-1.6],[5.3,2.2],[-4.2,10.6]].forEach(([c,h])=>{if(!r(c,h))return;let p=new Le,d=new R(new yt(.24,10,8),o);d.position.y=.2;let u=new R(new yt(.16,10,8),o);u.position.set(0,.42,.08);let f=new R(new Qs?new Re(.03,.04,.2,6):new Re(.03,.04,.2,6),o);f.position.set(-.06,.6,.06);let y=f.clone();y.position.x=.06;let m=new R(new yt(.18,10,8),l);m.position.set(.36,.18,.1),p.add(d,u,f,y,m),p.position.set(c,.02,h),t.add(p)})}}_registerHit(e,t,i={}){e.userData={zoneId:t,...i},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=ad((t,i)=>this._registerHit(t,i,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new Le;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new R(new ie(4.8,.14,3.8),ue(10120002,.9,.04,{map:Ne.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let m=0;m<12;m++){let _=m%4,v=Math.floor(m/4),g=(_-1.5)*1.1,E=(v-1)*1.1,M=new Le;M.position.set(g,.12,E);let x=new R(new ie(.95,.12,.95),ue(7029800,.95,.02,{map:Ne.soil}));x.receiveShadow=!0,M.add(x);let b=new Le;b.position.y=.08,M.add(b),this._registerHit(x,"farm",{plotIndex:m,buildId:"farm1"}),e.add(M),this.plotMeshes.push({slotGroup:M,soil:x,cropHolder:b,index:m})}this.greenhouseGroup=new Le;let i=ue(14870768,.36,.62,{map:Ne.metalBrushed}),n=new Wt({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:fn}),r=ue(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),a=1.62,o=2.28,l=2.36,c=1.86;[-l,0,l].forEach(m=>{[-c,c].forEach(g=>{let E=new R(new ie(.08,a-.1,.08),i);E.position.set(m,(a+.1)*.5,g),E.castShadow=!0,this.greenhouseGroup.add(E)});let _=Math.hypot(c,o-a),v=Math.atan2(o-a,c);[-1,1].forEach(g=>{let E=new R(new ie(.06,.06,_),i);E.position.set(m,(a+o)*.5,g*c*.5),E.rotation.x=-g*v,this.greenhouseGroup.add(E)})});let h=new R(new ie(l*2+.1,.08,.08),i);h.position.set(0,o,0),this.greenhouseGroup.add(h);let p=new R(new ie(l*1.75,.04,.09),r);p.position.set(0,o-.06,0),this.greenhouseGroup.add(p),[-c,c].forEach(m=>{let _=new R(new ie(l*2+.08,.07,.07),i);_.position.set(0,a,m),this.greenhouseGroup.add(_)}),[-l,l].forEach(m=>{let _=new R(new ie(.07,.07,c*2),i);_.position.set(m,a,0),this.greenhouseGroup.add(_)});let d=Math.hypot(c,o-a),u=Math.atan2(o-a,c);[-1,1].forEach(m=>{let _=new R(new ei(l*2,d),n);_.position.set(0,(a+o)*.5,m*c*.5),_.rotation.x=Math.PI/2-m*u,this.greenhouseGroup.add(_)}),[-l,l].forEach(m=>{let _=new R(new ei(c*2,a-.12),n);_.position.set(m,(a+.12)*.5,0),_.rotation.y=Math.PI/2,this.greenhouseGroup.add(_)});let f=new R(new ei(l*2,a-.12),n);f.position.set(0,(a+.12)*.5,-c),this.greenhouseGroup.add(f),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new Le,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let y=new R(new ie(4.8,.14,3.8),ue(10120002,.9,.04,{map:Ne.wood}));y.position.y=.04,y.receiveShadow=!0,this.secondFarmGroup.add(y);for(let m=0;m<12;m++){let _=m%4,v=Math.floor(m/4),g=(_-1.5)*1.1,E=(v-1)*1.1,M=new Le;M.position.set(g,.12,E);let x=new R(new ie(.95,.12,.95),ue(7029800,.95,.02,{map:Ne.soil}));x.receiveShadow=!0,M.add(x);let b=new Le;b.position.y=.08,M.add(b),this._registerHit(x,"farm",{plotIndex:12+m,buildId:"farm2"}),this.secondFarmGroup.add(M),this.plotMeshes.push({slotGroup:M,soil:x,cropHolder:b,index:12+m})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildForestZone(){let e=new Le;e.position.set(6.6,0,5.2),e.rotation.y=0,this.forestGroup=e;let t=ue(8147763,.9,.04,{map:Ne.wood}),i=new R(new ie(4,.12,4),ue(6061128,.92,.02,{map:Ne.grass}));i.position.y=.04,i.receiveShadow=!0,e.add(i),[[4,.1,.1,0,.36,-1.95],[4,.1,.1,0,.36,1.95],[.1,.1,4,-1.95,.36,0],[.1,.1,4,1.95,.36,0]].forEach(([l,c,h,p,d,u])=>{let f=new R(new ie(l,c,h),t);f.position.set(p,d,u),f.castShadow=!0,e.add(f)}),[[-1.95,-1.95],[1.95,-1.95],[-1.95,1.95],[1.95,1.95]].forEach(([l,c])=>{let h=new R(new ie(.16,.65,.16),t);h.position.set(l,.32,c),h.castShadow=!0,e.add(h)});let r=new R(new Re(.05,.06,.85,6),t);r.position.set(-1.6,.42,-2.12);let a=new R(new ie(.75,.36,.08),ue(14066802,.86,.04,{map:Ne.wood}));a.position.set(-1.6,.78,-2.12),e.add(r,a),this.forestMeshes=[];for(let l=0;l<9;l++){let c=l%3,h=Math.floor(l/3),p=(c-1)*1.15,d=(h-1)*1.15,u=new Le;u.position.set(p,.11,d);let f=new R(new Re(.42,.48,.1,10),ue(5978916,.95,.02,{map:Ne.soil}));f.receiveShadow=!0,u.add(f);let y=new Le;y.position.y=.05,u.add(y),this._registerHit(f,"forest",{forestIndex:l,buildId:"forest"}),e.add(u),this.forestMeshes.push({slotGroup:u,soil:f,treeHolder:y,index:l})}let o=new R(new ie(4,1.2,4),new Nt({visible:!1}));o.position.y=.6,e.add(o),this._registerHit(o,"forest",{buildId:"forest"}),this.islandGroup.add(e)}_buildCampfireZone(){let e=new Le;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let F=0;F<7;F++){let O=F/7*Math.PI*2,k=new R(new Bt(.2,0),ue(9741240,.92,.05,{map:Ne.rock}));k.position.set(Math.cos(O)*.72,.13,Math.sin(O)*.72),k.castShadow=!0,e.add(k)}let t=ue(7028257,.92,.04,{map:Ne.bark});for(let F=0;F<3;F++){let O=new R(new Re(.085,.1,1.1,6),t),k=F/3*Math.PI;O.position.set(Math.cos(k)*.05,.13+F*.02,Math.sin(k)*.05),O.rotation.z=Math.PI/2-.14,O.rotation.y=k,O.castShadow=!0,e.add(O)}let i=new R(new Re(.38,.44,.09,8),ue(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));i.position.y=.07,e.add(i),this.flameParts=[];let n=new Nt({map:Ne.flame,transparent:!0,opacity:.92,blending:Hl,depthWrite:!1,side:fn});for(let F=0;F<3;F++){let O=new R(new ei(.95,1.18),n);O.position.set(0,.58,0),O.rotation.y=F/3*Math.PI,e.add(O),this.flameParts.push(O)}let r=new R(new yt(.18,12,10),new Nt({color:16707722,transparent:!0,opacity:.72,blending:Hl,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let F=0;F<4;F++){let O=new R(new Lt(.045,0),ue(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));O.position.set((F-1.5)*.1,.6+F*.25,(F%2-.5)*.14),O.userData={baseX:O.position.x,baseZ:O.position.z,phase:F*1.6},e.add(O),this.flameSparks.push(O)}this.kitchenGroup=new Le,this.kitchenGroup.position.set(1.48,0,-.18);let a=ue(14410990,.34,.72,{map:Ne.metalBrushed}),o=ue(4674921,.42,.65,{map:Ne.metalBrushed}),l=ue(5205842,.72,.12,{map:Ne.enamelCoat}),c=ue(14074789,.74,.08,{map:Ne.enamelCoat}),h=ue(16777215,.68,.04,{map:Ne.bambooTop}),p=ue(16777215,.62,.45,{map:Ne.castIron}),d=ue(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([F,O])=>{let k=new R(new Re(.028,.028,.72,8),a);k.position.set(F,.36,O),k.castShadow=!0,this.kitchenGroup.add(k);let X=new R(new Re(.04,.044,.05,8),d);X.position.set(F,.025,O),this.kitchenGroup.add(X)}),[-.62,.62].forEach(F=>{let O=new R(new ie(.026,.026,.76),o);O.position.set(F,.36,0),O.rotation.x=.62,this.kitchenGroup.add(O);let k=new R(new ie(.026,.026,.76),o);k.position.set(F,.36,0),k.rotation.x=-.62,this.kitchenGroup.add(k)});let f=new R(new ie(.64,.44,.62),l);f.position.set(-.28,.42,0),f.castShadow=!0,this.kitchenGroup.add(f);let y=new R(new ie(.54,.34,.03),c);y.position.set(-.28,.42,.315),this.kitchenGroup.add(y);let m=new R(new ie(.16,.03,.03),d);m.position.set(-.28,.5,.335),this.kitchenGroup.add(m);let _=new R(new ie(.52,.035,.58),o);_.position.set(.34,.24,0),this.kitchenGroup.add(_);let v=new R(new ie(.76,.06,.76),h);v.position.set(-.31,.73,0),v.castShadow=!0,v.receiveShadow=!0,this.kitchenGroup.add(v);let g=new R(new ie(.66,.08,.74),a);g.position.set(.36,.74,0),g.castShadow=!0,this.kitchenGroup.add(g);let E=new R(new ie(.42,.025,.34),ue(16109737,.72,.03,{map:Ne.bambooTop}));E.position.set(-.32,.77,.06),this.kitchenGroup.add(E),[.2,.52].forEach(F=>{let O=new R(new bi(.085,.016,6,14),ue(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));O.rotation.x=Math.PI/2,O.position.set(F,.785,.02),this.kitchenGroup.add(O);let k=new R(new bi(.125,.014,6,8),p);k.rotation.x=Math.PI/2,k.position.set(F,.805,.02),this.kitchenGroup.add(k);let X=new R(new Re(.028,.028,.03,10),ue(14251782,.35,.5));X.rotation.x=Math.PI/2,X.position.set(F,.74,.38),this.kitchenGroup.add(X)});let M=new R(new ie(.66,.24,.025),l);M.position.set(.36,.89,-.35),this.kitchenGroup.add(M),[-.32,.32].forEach(F=>{let O=new R(new ie(.025,.24,.52),l);O.position.set(.36+F,.89,-.09),this.kitchenGroup.add(O)});let x=new R(new Re(.145,.13,.16,12),p);x.position.set(.2,.89,.02),x.castShadow=!0,this.kitchenGroup.add(x);let b=new R(new Re(.15,.15,.025,12),p);b.position.set(.2,.98,.02),this.kitchenGroup.add(b);let I=new R(new yt(.026,8,8),ue(16498468,.28,.7));I.position.set(.2,1.01,.02),this.kitchenGroup.add(I);let L=new R(new Re(.13,.11,.05,12),p);L.position.set(.52,.835,.02),this.kitchenGroup.add(L);let N=new R(new ie(.03,.025,.22),h);N.position.set(.52,.845,.22),this.kitchenGroup.add(N);let W=new R(new Re(.02,.02,.82,8),a);W.position.set(-.62,1.14,-.32),this.kitchenGroup.add(W);let w=new R(new Re(.02,.02,.82,8),a);w.position.set(.02,1.14,-.32),this.kitchenGroup.add(w);let U=new R(new Re(.016,.016,.72,8),a);U.rotation.z=Math.PI/2,U.position.set(-.3,1.52,-.32),this.kitchenGroup.add(U),[-.44,-.28].forEach((F,O)=>{let k=new R(new Re(.008,.008,.2,6),a);k.position.set(F,1.4,-.32),this.kitchenGroup.add(k);let X=O===0?new R(new yt(.032,8,6),a):new R(new ie(.055,.07,.012),a);X.position.set(F,1.29,-.32),this.kitchenGroup.add(X)});let D=new R(new gt(.08,.06,8),l);D.position.set(-.08,1.43,-.32),this.kitchenGroup.add(D);let j=new R(new Re(.048,.042,.1,8),ue(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));j.position.set(-.08,1.36,-.32),this.kitchenGroup.add(j);let re=new R(new ie(1.5,1.5,.9),new Nt({visible:!1}));re.position.set(0,.75,0),this.kitchenGroup.add(re),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let q=new R(new Re(1.4,1.4,1.2,10),new Nt({visible:!1}));q.position.y=.6,e.add(q),this._registerHit(q,"campfire",{buildId:"campfire"}),this._registerHit(re,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new Le;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new R(new ie(4,.08,3.5),ue(12121030,.9,.03,{map:Ne.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new Le,e.add(this.pastureFenceGroup);let i=new R(new bi(.6,.16,6,12),ue(14464092,.92));i.rotation.x=Math.PI/2,i.position.set(-1.05,.18,-.85),e.add(i);let n=ue(15381256,.92,.02);this.hayStarter=new R(new Re(.24,.28,.24,8),n),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new Le;let r=ue(9263922,.88,.04,{map:Ne.wood}),a=ue(12745544,.85,.04,{map:Ne.wood});this.pastureShelterGroup=new Le,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([j,re])=>{let q=new R(new ie(.1,1.35,.1),r);q.position.set(j,.72,re),q.castShadow=!0,this.pastureShelterGroup.add(q)});let o=new R(new ie(1.75,.1,1.55),a);o.position.set(0,1.42,0),o.rotation.z=-.14,o.castShadow=!0,this.pastureShelterGroup.add(o),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([j,re,q,F])=>{let O=new R(new Re(.22,.22,.38,10),n);O.rotation.z=Math.PI/2,O.rotation.y=F,O.position.set(j,re,q),O.castShadow=!0,this.pastureShelterGroup.add(O)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new Le;let l=new R(new ie(.85,.22,.38),r);l.position.set(0,.19,0),l.castShadow=!0;let c=new R(new ie(.74,.06,.28),new Nt({color:5557494}));c.position.set(0,.28,0),this.pastureTroughGroup.add(l,c),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let h=new R(new Re(.035,.04,1.15,6),r);h.position.set(-1.68,.65,-1.35);let p=new R(new ie(.75,.05,.05),r);p.position.set(-1.35,1.2,-1.1),p.rotation.y=-.4;let d=new R(new gt(.18,.18,8),ue(14251782,.4,.4));d.position.set(-1.05,1.1,-.85);let u=new R(new yt(.08,8,8),ue(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));u.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(h,p,d,u),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new Le;let f=ue(14251782,.65,.2),y=new Aa({color:16708551,transparent:!0,opacity:.34,roughness:.15,metalness:.05}),m=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([j,re])=>{let q=new R(new ie(.07,1.38,.07),f);q.position.set(m[0]+j,.72,m[1]+re),q.castShadow=!0,this.pastureNurseryGroup.add(q)});let _=new R(new gt(1.08,.48,4),y);_.position.set(m[0],1.62,m[1]),_.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(_);let v=new R(new Lt(.14,0),ue(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));v.position.set(m[0],1.88,m[1]),this.pastureNurseryGroup.add(v),this.pastureFeederGroup=new Le;let g=new R(new ie(.76,.24,.42),r);g.position.set(0,.16,0),g.castShadow=!0;let E=new R(new ie(.64,.08,.3),ue(16436245,.85));E.position.set(0,.28,0);let M=new R(new Re(.16,.22,.46,8),ue(14251782,.7,.15));M.position.set(-.22,.48,0),M.castShadow=!0,this.pastureFeederGroup.add(g,E,M),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new Le,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new Le,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new Le,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let x=new R(new ie(4.8,.08,4.2),ue(12121030,.9,.03,{map:Ne.grass}));x.position.y=.04,x.receiveShadow=!0,this.secondPastureGroup.add(x),this.secondPastureMesh=x,this.secondPastureFenceGroup=new Le,this.secondPastureGroup.add(this.secondPastureFenceGroup);let b=i.clone();b.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(b),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let I=ue(12093013,.88,.04,{map:Ne.wood});this.secondPastureUpgradeGroup=new Le,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let L=h.clone(),N=p.clone(),W=d.clone(),w=u.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,L,N,W,w),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new Le,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([j,re])=>{let q=new R(new ie(.07,1.38,.07),f);q.position.set(m[0]+j,.72,m[1]+re),q.castShadow=!0,this.secondPastureNurseryGroup.add(q)});let U=_.clone(),D=v.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(U,D,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new Le,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new Le,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(x,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},i=t.w*.5,n=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(i-.38),maxX:i-.38,minZ:-(n-.38),maxZ:n-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=ue(12093013,.88,.04,{map:Ne.wood}),a=(c,h,p,d,u,f)=>{let y=new R(new ie(c,h,p),r);y.position.set(d,u,f),y.castShadow=!0,this.secondPastureFenceGroup.add(y)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(i-o*.5),.48,-n),a(o,.11,.1,i-o*.5,.48,-n),a(t.w,.11,.1,0,.48,n),a(.1,.11,t.d,-i,.48,0),a(.1,.11,t.d,i,.48,0);let l=e===2?8:e===1?7:5;for(let c=0;c<l;c++){let h=-i+c/(l-1)*t.w;a(.14,.72,.14,h,.36,-n),a(.14,.72,.14,h,.36,n)}if(this.spHayStarter.position.set(i-.52,.2,-(n-.5)),this.spShelter.position.set(i-.95,0,-(n-.92)),this.spTrough.position.set(i-.55,0,n-.5),this.spFeederGroup.position.set(-(i-.78),0,n-.54),this.secondPastureDefaultPos={x:0+i,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+i,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let c=this.secondPastureGroup.position.x,h=this.secondPastureGroup.position.z;[[c,h-(n+1.35)],[c,h-(n+.56)]].forEach(([d,u],f)=>{let y=this.secondPasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(d,u):0;y.position.set(d,m+.03,u)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},i=t.w*.5,n=t.d*.5;if(this.firstPastureDefaultPos={x:0-i,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-i,0,5.2);let c=mn.find(h=>h.id==="animals");c&&c.pos.set(0-i,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(i-.38),maxX:i-.38,minZ:-(n-.38),maxZ:n-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=ue(12093013,.88,.04,{map:Ne.wood}),a=(c,h,p,d,u,f)=>{let y=new R(new ie(c,h,p),r);y.position.set(d,u,f),y.castShadow=!0,this.pastureFenceGroup.add(y)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(i-o*.5),.48,-n),a(o,.11,.1,i-o*.5,.48,-n),a(t.w,.11,.1,0,.48,n),a(.1,.11,t.d,-i,.48,0),a(.1,.11,t.d,i,.48,0);let l=e===2?8:e===1?7:5;for(let c=0;c<l;c++){let h=-i+c/(l-1)*t.w;a(.14,.72,.14,h,.36,-n),a(.14,.72,.14,h,.36,n)}if(this.hayStarter.position.set(i-.52,.2,-(n-.5)),this.pastureShelterGroup.position.set(i-.95,0,-(n-.92)),this.pastureTroughGroup.position.set(i-.55,0,n-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(i-.78),0,n-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let c=0-i,h=5.2;[[c,h-(n+1.35)],[c,h-(n+.56)]].forEach(([d,u],f)=>{let y=this.pasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(d,u):0;y.position.set(d,m+.03,u)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new Le;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let i=ue(14066802,.86,.05,{map:Ne.wood}),n=ue(9263922,.88,.05,{map:Ne.wood}),r=new R(new ie(2.7,.22,2.8),i);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[u,f]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let y=new R(new Re(.1,.12,.55,7),n);y.position.set(u,.28,f),y.castShadow=!0,t.add(y)}let a=new R(new ie(2.05,.78,.85),n);a.position.set(0,.52,-.35),a.castShadow=!0,t.add(a);let o=new R(new ie(2.15,.1,.96),i);o.position.set(0,.92,-.35),o.castShadow=!0,t.add(o);let l=new R(new ie(2.35,.14,1.3),ue(16777215,.74,.04,{map:Ne.awning}));l.position.set(0,1.88,-.25),l.rotation.x=.2,l.castShadow=!0,t.add(l);for(let u of[-.95,.95]){let f=new R(new Re(.055,.06,1.78,6),n);f.position.set(u,1,-.7),f.castShadow=!0,t.add(f)}let c=new R(new Lt(.16,0),ue(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));c.position.set(-.75,1.56,.22),t.add(c);let h=new R(new ie(.54,.44,.54),i);h.position.set(-.62,1.18,-.35),h.castShadow=!0,t.add(h),[15680580,16498468,2278750].forEach((u,f)=>{let y=new R(new Bt(.13,0),ue(u,.55));y.position.set(.25+f*.28,1.08,-.32+f%2*.14),t.add(y)});let d=new R(new ie(.76,.36,.06),i);d.position.set(.95,1.45,-.15),d.rotation.y=.25,t.add(d),this._registerHit(a,"merchant",{buildId:"merchant"}),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(l,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new Le;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let i=ue(14066802,.86,.05,{map:Ne.wood}),n=ue(9263922,.88,.05,{map:Ne.wood}),r=new R(new ie(5.2,.26,2.5),i);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[U,D]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let j=new R(new Re(.11,.13,.95,7),n);j.position.set(U,.42,D),j.castShadow=!0,t.add(j)}for(let U of[-1.1,1.1]){let D=new R(new ie(4.6,.09,.09),n);D.position.set(.9,.86,U),t.add(D)}for(let U of[-.95,.95]){let D=new R(new Re(.14,.16,.7,8),n);D.position.set(3.05,.56,U),t.add(D)}let a=new R(new Re(.06,.07,2,6),n);a.position.set(-1.1,1.12,-1),t.add(a);let o=new R(new Lt(.24,0),ue(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));o.position.set(-1.1,2.18,-1),t.add(o);let l=new R(new ie(2.8,.16,1.35),i);l.position.set(4.55,.34,0),l.rotation.z=.08,l.castShadow=!0,t.add(l);let c=ue(14870768,.8,.05);for(let U of[-.95,.95]){let D=new R(new Re(.035,.035,3.2,5),c);D.rotation.z=Math.PI/2-.14,D.position.set(4.65,.82,U*.86),t.add(D)}let h=new Le;h.position.set(7.6,5.1,0),h.rotation.y=Math.PI/2-.18,h.scale.setScalar(4.7);let p=new yt(.92,24,16);p.scale(1.65,.78,.92);let d=new R(p,ue(16708551,.6,.06));d.castShadow=!0,h.add(d);let u=ue(14251782,.42,.42),f=new R(new yt(.14,12,10),u);f.scale.set(.7,1,1),f.position.set(1.48,0,0),h.add(f),[-.52,.52].forEach(U=>{let D=new R(new bi(.7,.06,10,24),u);D.rotation.y=Math.PI/2,D.scale.set(.92,.78,1),D.position.set(U,0,0),h.add(D)});let y=ue(889992,.56,.12);[-1,1].forEach(U=>{let D=new R(new ie(.68,.08,.64),y);D.position.set(-.7,0,U*.88),D.rotation.x=U*.18,h.add(D);let j=new R(new ie(.08,.09,.65),u);j.position.set(-.38,0,U*.88),j.rotation.x=U*.18,h.add(j)});let m=ue(7877903,.8,.06),_=ue(9584654,.72,.1),v=new R(new ie(1.45,.44,.7),m);v.position.set(0,-1,0),v.castShadow=!0,h.add(v);let g=new R(new ie(1.5,.07,.76),_);g.position.set(0,-.77,0),h.add(g);let E=new R(new ie(1.36,.07,.58),_);E.position.set(0,-1.23,0),h.add(E);let M=ue(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),x=new R(new ie(.04,.16,.44),M);x.position.set(.73,-.95,0),h.add(x),[-.42,0,.42].forEach(U=>{[-1,1].forEach(D=>{let j=new R(new ie(.2,.14,.03),M);j.position.set(U,-.96,D*.355),h.add(j)})});let b=ue(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([U,D])=>{let j=new R(new Re(.028,.028,.84,8),b);j.position.set(U,-.54,D),h.add(j)});let I=new R(new Re(.11,.14,.12,10),u);I.rotation.z=Math.PI/2,I.position.set(.76,-.92,0),h.add(I);let L=new R(new yt(.12,10,10),ue(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));L.position.set(.84,-.92,0),h.add(L);let N=new Le;N.position.set(-.82,-.96,0);let W=ue(16498468,.3,.6),w=new R(new yt(.08,8,8),u);N.add(w,new R(new ie(.04,.74,.11),W),new R(new ie(.04,.11,.74),W)),h.add(N),t.add(h),this.airshipMesh=h,this.airshipBaseY=5.1,this.airshipProp=N,this.airshipProps=null,t.traverse(U=>{U.isMesh&&this._registerHit(U,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=od({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},mn.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",i=>{i.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(i=>i.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}syncFromState(){let e=this.store.camp,t=Date.now(),i=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(w=>{this.tentExteriors[w]&&(this.tentExteriors[w].visible=w===i)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(i)),this.zoneLabels&&this.zoneLabels.tent){let w={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},U=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},D=w[i]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=U.coins>0?`${D} (\u{1F4B0}+${U.coins})`:D}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([w,U])=>{U&&(U.visible=e.placedFurniture.includes(w))}),this.plotMeshes.forEach(w=>{if(w.index>=12&&!this.store.hasSecondFarm())return;let U=this.store.isPlotUnlocked(w.index),D=e.plots[w.index];if(w.soil.material.color.setHex(U?D.watered?4927260:7029800:4937059),Yi(w.cropHolder),!U){let ce=new R(new ie(.1,.34,.1),ue(6583435));ce.position.y=.17,w.cropHolder.add(ce);return}if(!D||!D.cropId)return;let j=It[D.cropId],re=this.store.getPlotProgress(D,t),q=new Le,F=ue(j.leafColor,.8,.03,{map:Ne.foliage}),O=ue(j.leafColor,.85,.02,{map:Ne.foliage}),k=ue(j.color,.52,.06),X=new R(new Re(.035,.05,.32,5),O);X.position.y=.16,q.add(X);for(let ce=0;ce<4;ce++){let S=ce/4*Math.PI*2,A=new R(new gt(.14,.36,5),F);A.position.set(Math.cos(S)*.15,.15,Math.sin(S)*.15),A.rotation.z=Math.cos(S)*.55,A.rotation.x=Math.sin(S)*.55,q.add(A)}for(let ce=0;ce<3;ce++){let S=ce/3*Math.PI*2+.5,A=new R(new gt(.1,.26,5),F);A.position.set(Math.cos(S)*.09,.27,Math.sin(S)*.09),A.rotation.z=Math.cos(S)*.35,A.rotation.x=Math.sin(S)*.35,q.add(A)}if(re.pct>.45){let ce=new R(new Bt(.17,0),k);ce.position.y=.32,q.add(ce);let S=new R(new gt(.08,.08,5),O);S.position.y=.47,q.add(S)}if(re.state==="ready"){let ce=new R(new Lt(.11),ue(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));ce.position.y=.78,q.add(ce)}q.scale.setScalar(.35+re.pct*.65),w.cropHolder.add(q)});let n=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(n),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=n>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),a=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(a),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=a>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),Yi(this.eggsGroup),this.secondPastureEggsGroup&&Yi(this.secondPastureEggsGroup);let o=[],l=[];e.incubators.forEach(w=>{r&&this.secondPastureEggsGroup&&w.pen===2?l.push(w):o.push(w)});let c=(w,U)=>{let D=w.length;w.forEach((j,re)=>{let q=_t[j.animalId],F=this.store.getEggProgress(j,t),O=new R(new Bt(.16,0),ue(F.ready?16498468:q.bodyColor,.5));O.scale.set(.85,1.2,.85);let k=0,X=0;if(D===1)k=0,X=0;else if(D<=5){let ce=re/D*Math.PI*2;k=Math.cos(ce)*.25,X=Math.sin(ce)*.25}else if(re===0)k=0,X=0;else if(re<=4){let ce=(re-1)/Math.min(4,D-1)*Math.PI*2;k=Math.cos(ce)*.24,X=Math.sin(ce)*.24}else{let ce=D-5,S=(re-5)/Math.max(1,ce)*Math.PI*2+.4;k=Math.cos(S)*.44,X=Math.sin(S)*.44}O.position.set(k,.18,X),O.userData.wobble=F.ready?6:1.5,U.add(O)})};c(o,this.eggsGroup),this.secondPastureEggsGroup&&c(l,this.secondPastureEggsGroup);let h=new Map;(this.animalActors||[]).forEach(w=>{w&&w.uid&&h.set(w.uid,w)}),Yi(this.animalsGroup),this.secondPastureAnimalsGroup&&Yi(this.secondPastureAnimalsGroup),this.animalActors=[];let p=this.pastureBounds,d=this.secondPastureBounds||p,u=w=>[[w.maxX*.45,w.minZ*.45],[w.minX*.25,w.maxZ*.45],[w.maxX*.65,w.maxZ*.4],[w.minX*.6,w.maxZ*.35],[.2,-.15],[w.maxX*.72,-.1],[w.minX*.65,w.maxZ*.68],[.1,w.maxZ*.72],[w.maxX*.68,w.maxZ*.66]],f=u(p),y=u(d),m=0,_=0;e.animals.forEach((w,U)=>{let D=_t[w.animalId],j=this.store.getAnimalProgress(w,t),re=this.store.getByproductProgress(w,t),q=Xp(w.animalId,j.ready),F=r&&this.secondPastureAnimalsGroup&&w.pen===2,O=F?2:1,k=F?this.secondPastureAnimalsGroup:this.animalsGroup,X=F?d:p,ce=F?y:f,S=F?_++:m++,[A,z]=ce[S%ce.length],ae=w.uid||`idx_${U}`,H=h.get(ae),ne=Math.max(.32,Math.min(.62,(D?.scale||.85)*(j.ready?.52:.36))),G=A,V=z,J,de;if(H&&H.group===O)G=Et.clamp(H.mesh.position.x,X.minX,X.maxX),V=Et.clamp(H.mesh.position.z,X.minZ,X.maxZ),q.position.set(G,H.mesh.position.y||.08,V),q.rotation.y=H.mesh.rotation.y||0,J=H.target?H.target.clone():new P(G,.08,V),de=typeof H.wait=="number"?H.wait:1.5;else{q.position.set(G,.08,V);let T=G,oe=V,Z=X.maxX-X.minX,te=X.maxZ-X.minZ;for(let ye=0;ye<12;ye++){let be=X.minX+Math.random()*Z,Me=X.minZ+Math.random()*te;if(!(Math.hypot(be- -1.05,Me- -.85)<.85+ne)&&Math.hypot(be-G,Me-V)>=.7){T=be,oe=Me;break}}q.rotation.y=Math.atan2(T-G,oe-V),J=new P(T,.08,oe),de=2+Math.random()*2.5}let K=null;if(re?.ready?K=re.byproduct.icon:j.ready?K="\u2728":w.fedFav?K="\u{1F496}":w.fedCount===0&&(K="\u{1F955}"),K){let T=Wp(K);T.position.set(0,1.15,0),q.add(T),q.userData.statusSprite=T}k.add(q),this.animalActors.push({uid:ae,mesh:q,animalId:w.animalId,radius:ne,bounds:X,group:O,nestCenter:[-1.05,-.85],target:J,wait:de})});let v=e.plots.filter(w=>this.store.isPlotUnlocked(w.index)&&w.cropId&&this.store.getPlotProgress(w,t).state==="ready").length,g=e.incubators.filter(w=>this.store.getEggProgress(w,t).ready).length,E=e.animals.filter(w=>this.store.getAnimalProgress(w,t).ready).length,M=e.animals.filter(w=>this.store.getByproductProgress(w,t)?.ready).length,x=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=v>0?`${x} (\u2728${v}\u53EF\u6536)`:x);let b=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let w=g+E+M;this.zoneLabels.animals.textContent=w>0?`${b} (\u2728${w}\u5C31\u7DD2)`:b}let I=e.forestPlots||[],L=0;for(let w of this.forestMeshes){let U=I[w.index],D=this.store.isForestPlotUnlocked(w.index);if(w.soil.material.color.setHex(D?5978916:3879725),Yi(w.treeHolder),D&&U&&U.treeId){let j=this.store.getForestProgress(U,t);j.state==="ready"&&L++;let re=this._makeTreeById(U.treeId),q=j.state==="ready"?.62:.24+(j.pct||0)*.36;re.scale.setScalar(q),w.treeHolder.add(re)}}this.zoneLabels.forest&&(this.zoneLabels.forest.textContent=L>0?`\u{1F332} \u5CF6\u5DBC\u6797\u5834 (\u2728${L}\u53EF\u63A1)`:"\u{1F332} \u5CF6\u5DBC\u6797\u5834");let N=Array.isArray(e.placedDecors)?e.placedDecors:[],W=new Set(N.map(w=>w.uid));for(let[w,U]of this.placedDecorGroups.entries())W.has(w)||(Yi(U.group),this.islandGroup.remove(U.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(D=>D.userData?.buildId!==w),this.placedDecorGroups.delete(w));for(let w of N){let U=this.placedDecorGroups.get(w.uid);if(!U||U.treeId!==w.treeId){U&&(Yi(U.group),this.islandGroup.remove(U.group),this.zoneHitMeshes=this.zoneHitMeshes.filter(q=>q.userData?.buildId!==w.uid));let D=new Le,j=this._makeTreeById(w.treeId);j.position.set(0,0,0),D.add(j);let re=new R(new Re(.95,1.05,2.8,10),new Nt({visible:!1}));re.position.y=1.4,D.add(re),this._registerHit(re,null,{buildId:w.uid}),this.islandGroup.add(D),U={group:D,treeId:w.treeId,hitMesh:re,data:w},this.placedDecorGroups.set(w.uid,U)}else U.data=w}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),i=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),n={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:i,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()},forest:{id:"forest",label:"\u{1F332} \u5CF6\u5DBC\u6797\u5834",group:this.forestGroup,radius:2.35,defaultPos:{x:6.6,z:5.2,rot:0},zoneId:"forest",visible:()=>!0}};return(this.pineTrees||[]).forEach(r=>{n[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),this.placedDecorGroups.forEach((r,a)=>{let o=Mt[r.treeId]?.name||"\u88DD\u98FE\u6A39",l=Mt[r.treeId]?.icon||"\u{1F332}";n[a]={id:a,label:`${l} ${o}`,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:{x:r.data.x,z:r.data.z,rot:r.data.rot||0},zoneId:null,isPlacedDecor:!0,visible:()=>!0}}),n}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},i=[];return Object.values(e).forEach(n=>{if(!n.visible())return;let r=n.isPlacedDecor?null:t[n.id],a=r&&Number.isFinite(Number(r.x))?Number(r.x):n.group?n.group.position.x:n.defaultPos.x,o=r&&Number.isFinite(Number(r.z))?Number(r.z):n.group?n.group.position.z:n.defaultPos.z,l=n.radius+.45;i.push({x:a,z:o,rx:l,rz:l})}),i}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};Object.values(e).forEach(i=>{if(!i.group)return;let n=i.isPlacedDecor?null:t[i.id];if(i.isTree&&(i.group.visible=!(n&&n.removed),!i.group.visible))return;let r=n&&Number.isFinite(Number(n.x))?Number(n.x):i.defaultPos.x,a=n&&Number.isFinite(Number(n.z))?Number(n.z):i.defaultPos.z,o=n&&Number.isFinite(Number(n.rot))?Number(n.rot):i.defaultPos.rot,l=this.getGrassHeight?this.getGrassHeight(r,a):0;if(i.group.position.set(r,l,a),i.group.rotation.y=o,i.zoneId){let c=mn.find(h=>h.id===i.zoneId);c&&c.pos.set(r,l,a)}i.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,l+1.2,a)}),this.buildSelectedId&&this._updateBuildHighlight()}setBuildMode(e){this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery()}selectBuildItem(e){let t=this.getBuildSpecs(),i=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=i?i.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let n=i&&i.group?(Math.round((Number(i.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(i?{id:i.id,label:i.label,isTree:!!i.isTree,isPlacedDecor:!!i.isPlacedDecor,rotDeg:n}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let n=this.getBuildSpecs()[this.buildSelectedId];if(!n||!n.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return n.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let i=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(i+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree&&!t.isPlacedDecor||!t.group||(t.isTree?(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.store.chopNativePine()):t.isPlacedDecor&&(this.store.chopDecorTree(t.id),this.syncFromState()),this.selectBuildItem(null))}storeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isPlacedDecor||(this.store.storeDecorTree(t.id),this.syncFromState(),this.selectBuildItem(null))}placeDecorItemFromCatalog(e){let t=this.getBuildSpecs(),i=this.airshipDockMeta||{x:-7.1,z:-12.1},n=1.05,r=(h,p)=>{let d=Math.atan2(p,h),u=this._islandScaleFn?this._islandScaleFn(d):1,f=Math.max(4,14.2*u-n*.45);if(Math.hypot(h,p)>f||Math.hypot(h-i.x,p-i.z)<n+2.4)return!1;for(let y of Object.values(t)){if(!y.visible()||!y.group)continue;let m=(n+y.radius)*.88;if(Math.hypot(h-y.group.position.x,p-y.group.position.z)<m)return!1}return!0},a=0,o=0,l=r(0,0);if(!l)e:for(let h=1.6;h<=12;h+=1.2){let p=Math.max(8,Math.round(2*Math.PI*h/1.4));for(let d=0;d<p;d++){let u=d/p*Math.PI*2,f=Math.round(Math.cos(u)*h*100)/100,y=Math.round(Math.sin(u)*h*100)/100;if(r(f,y)){a=f,o=y,l=!0;break e}}}if(!l)return this.store.toast("\u26A0\uFE0F \u5CF6\u4E0A\u66AB\u7121\u7A7A\u4F4D\u53EF\u653E\u7F6E\u88DD\u98FE\u6A39"),null;let c=this.store.placeDecorTree(e,a,o,0);return c?(this.syncFromState(),this.selectBuildItem(c),c):null}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,i){let n=this.getBuildSpecs(),r=t,a=i,o=null;if(e.pairGroup){let l=1.05;for(let c of Object.values(n)){if(c.id===e.id||!c.visible()||!c.group||c.pairGroup!==e.pairGroup)continue;let h=c.group.position.x,p=c.group.position.z,d=e.snapStepX||e.radius+c.radius,u=e.snapStepZ||e.radius+c.radius;if(Math.hypot(t-h,i-p)>Math.max(d,u)+1.6)continue;let f=c.group.rotation.y,y=Math.cos(f),m=Math.sin(f),_=[[h+d*y,p-d*m],[h-d*y,p+d*m],[h+u*m,p+u*y],[h-u*m,p-u*y]];for(let[v,g]of _){let E=Math.hypot(t-v,i-g);E<l&&(l=E,r=v,a=g,o=f)}}}if(o===null)for(let l of Object.values(n))l.id===e.id||!l.visible()||!l.group||e.pairGroup&&l.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-l.group.position.x,i-l.group.position.z)>6.5||(Math.abs(r-l.group.position.x)<.32&&(r=l.group.position.x),Math.abs(a-l.group.position.z)<.32&&(a=l.group.position.z));return{x:r,z:a,snappedRot:o}}isBuildSpotValid(e,t,i){let n=this.getBuildSpecs(),r=n[e];if(!r)return!1;let a=Math.atan2(i,t),o=this._islandScaleFn?this._islandScaleFn(a):1,l=Math.max(4,14.2*o-r.radius*.45);if(Math.hypot(t,i)>l)return!1;for(let h of Object.values(n)){if(h.id===e||!h.visible()||!h.group)continue;let p=r.pairGroup&&h.pairGroup===r.pairGroup?.78:.88,d=(r.radius+h.radius)*p;if(Math.hypot(t-h.group.position.x,i-h.group.position.z)<d)return!1}let c=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-c.x,i-c.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),i=this.store?.camp?.campLayout||{},n={};Object.values(t).forEach(r=>{if(!r.group)return;let a=Math.round(r.group.position.x*100)/100,o=Math.round(r.group.position.z*100)/100,l=Math.round(r.group.rotation.y*1e3)/1e3;if(r.isPlacedDecor){this.store.updateDecorTreeTransform(r.id,a,o,l);return}let c=r.isTree&&(r.id===e||!r.group.visible||!!(i[r.id]?.removed&&!r.group.visible));n[r.id]={x:a,z:o,rot:l,...c?{removed:!0}:{}}}),this.store.saveCampLayout(n)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let i=new nr(.88,1,36);i.rotateX(-Math.PI/2);let n=new Nt({color:3003583,side:fn,transparent:!0,opacity:.9});this.buildHighlightMesh=new R(i,n),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this.festivalGroup&&(Yi(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,i=new P;this.canvas.addEventListener("pointerdown",n=>{if(e=n.clientX,t=n.clientY,this.mode!=="build")return;let r=this.canvas.getBoundingClientRect();this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let o=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(l=>l.object.userData.buildId)?.object.userData.buildId||null;if(o){this.buildSelectedId!==o&&this.selectBuildItem(o);let l=this.getBuildSpecs()[o];l&&l.group&&(this.buildDragging=!0,this.buildDragLastValid={x:l.group.position.x,z:l.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",n=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,i))return;let a=this.getBuildSpecs()[this.buildSelectedId];if(!a||!a.group)return;let o=Math.atan2(i.z,i.x),l=this._islandScaleFn?this._islandScaleFn(o):1,c=Math.max(4,14.2*l-a.radius*.45),h=Math.hypot(i.x,i.z),p=h>c?i.x/h*c:i.x,d=h>c?i.z/h*c:i.z,u=this._applyBuildSnap(a,p,d),f=u.x,y=u.z,m=this.getGrassHeight?this.getGrassHeight(f,y):0;if(a.group.position.set(f,m,y),u.snappedRot!==null&&Math.abs(a.group.rotation.y-u.snappedRot)>.001&&(a.group.rotation.y=u.snappedRot,this.callbacks.onBuildSelect)){let v=(Math.round((u.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:a.id,label:a.label,isTree:!!a.isTree,rotDeg:v})}if(a.zoneId){let v=mn.find(g=>g.id===a.zoneId);v&&v.pos.set(f,m,y)}a.id==="campfire"&&this.fireLight&&this.fireLight.position.set(f,m+1.2,y);let _=this.isBuildSpotValid(a.id,f,y);this._updateBuildHighlight(_)}),this.canvas.addEventListener("pointerup",n=>{if(this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let o=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),o&&o.group){if(!this.isBuildSpotValid(o.id,o.group.position.x,o.group.position.z)&&this.buildDragLastValid){let c=this.buildDragLastValid.x,h=this.buildDragLastValid.z,p=this.getGrassHeight?this.getGrassHeight(c,h):0;if(o.group.position.set(c,p,h),o.zoneId){let d=mn.find(u=>u.id===o.zoneId);d&&d.pos.set(c,p,h)}o.id==="campfire"&&this.fireLight&&this.fireLight.position.set(c,p+1.2,h),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(n.clientX-e,n.clientY-t)<=8){let o=this.canvas.getBoundingClientRect();this.pointer.x=(n.clientX-o.left)/o.width*2-1,this.pointer.y=-((n.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let c=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(h=>h.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(c)}return}if(Math.hypot(n.clientX-e,n.clientY-t)>8)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let o=this.raycaster.intersectObjects(this.tentHitMeshes,!0);o.length>0&&o[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(o[0].object.userData.tentObj);return}let a=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);a.length>0&&a[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(a[0].object.userData.zoneId)})}_updateAnimations(e){if(this.flameParts.forEach((i,n)=>{let r=.86+Math.sin(this.elapsed*(8.5+n*2.4)+n*1.3)*.18,a=.94+Math.cos(this.elapsed*(6+n*1.9)+n)*.08;i.scale.set(a,r,a),i.rotation.x=Math.sin(this.elapsed*(4.5+n)+n)*.09}),this.flameSparks&&this.flameSparks.forEach(i=>{let n=(this.elapsed*.9+i.userData.phase)%1.4;i.position.y=.45+n*.95,i.position.x=i.userData.baseX+Math.sin(this.elapsed*5+i.userData.phase)*.08,i.position.z=i.userData.baseZ+Math.cos(this.elapsed*4.5+i.userData.phase)*.08;let r=Math.max(.05,1-n/1.4);i.scale.setScalar(r)}),Ne.water&&(Ne.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(i=>{i.group.rotation.z=Math.sin(this.elapsed*2.1+i.phase)*i.amp,i.group.rotation.x=Math.cos(this.elapsed*1.6+i.phase*.7)*(i.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(i=>{i.position.y=i.userData.baseY+Math.sin(this.elapsed*.75+i.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(i=>{i.mesh.rotation.y+=e*i.speed}),this.festivalPoints&&this.festivalPoints.geometry){let i=this.festivalPoints.geometry.getAttribute("position"),{mode:n,speeds:r,count:a}=this.festivalPoints.userData;for(let o=0;o<a;o++){let l=i.getX(o),c=i.getY(o),h=r[o]||1;n==="rise"?(c+=e*h,c>14&&(c=-1)):(c-=e*h,c<-2&&(c=16)),l+=Math.sin(this.elapsed*.9+o*.7)*e*.25,i.setXY(o,l,c)}i.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(i=>{i.position.y+=e*i.userData.speed,i.position.x=i.userData.baseX+Math.sin(this.elapsed*.7+i.userData.phase)*.45,i.position.y>16&&(i.position.y=.5)}),this.airshipMesh){let i=this.airshipBaseY||2.6;this.airshipMesh.position.y=i+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(i=>{i.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((i,n)=>{i.rotation.y+=e*(.4+n%2*.2)}),this.clouds.forEach(i=>{i.userData.angle+=i.userData.speed*e,i.position.x=Math.cos(i.userData.angle)*i.userData.dist,i.position.z=Math.sin(i.userData.angle)*i.userData.dist}),this.eggsGroup.children.forEach((i,n)=>{i.rotation.z=Math.sin(this.elapsed*(i.userData.wobble||1.5)+n)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((i,n)=>{i.rotation.z=Math.sin(this.elapsed*(i.userData.wobble||1.5)+n)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((i,n)=>{let r=i.bounds||t,a=r.maxX-r.minX,o=r.maxZ-r.minZ;if(i.wait-=e,i.wait<=0){let f=i.mesh.position.x,y=i.mesh.position.z;for(let m=0;m<14;m++){let _=r.minX+Math.random()*a,v=r.minZ+Math.random()*o;if(i.nestCenter&&Math.hypot(_-i.nestCenter[0],v-i.nestCenter[1])<.85+i.radius)continue;let g=!0;for(let E=0;E<this.animalActors.length;E++){if(E===n)continue;let M=this.animalActors[E];if(M.group!==i.group)continue;let x=i.radius+M.radius+.22;if(Math.hypot(_-M.mesh.position.x,v-M.mesh.position.z)<x||Math.hypot(_-M.target.x,v-M.target.z)<x){g=!1;break}}if(g){f=_,y=v;break}}i.target.set(f,.08,y),i.wait=2.4+Math.random()*3.2}let l=i.target.x-i.mesh.position.x,c=i.target.z-i.mesh.position.z,h=Math.hypot(l,c),{headGroup:p,tail:d,statusSprite:u}=i.mesh.userData;if(h>.12){let f=Math.min(h,e*.78);i.mesh.position.x+=l/h*f,i.mesh.position.z+=c/h*f;let m=Math.atan2(l,c)-i.mesh.rotation.y;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;i.mesh.rotation.y+=m*Math.min(1,e*8),i.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7+n))*.06,p&&(p.rotation.x=Math.sin(this.elapsed*7+n)*.08,p.rotation.y=0)}else{i.mesh.position.y=.08;let f=this.elapsed*2.4+n*1.7;if(p)if(i.animalId==="chicken"||i.animalId==="duck"){let y=Math.max(0,Math.sin(f*2.2));p.rotation.x=y>.55?(y-.55)*1.35:0,p.rotation.y=Math.sin(f*.7)*.18}else i.animalId==="pig"?(p.rotation.x=.25+Math.max(0,Math.sin(f*1.8))*.3,p.rotation.y=Math.sin(f*3.1)*.16):(p.rotation.x=Math.max(0,Math.sin(f*.9))*.42,p.rotation.y=Math.sin(f*.5)*.12)}d&&(i.animalId==="cow"||i.animalId==="sheep"||i.animalId==="pig")&&(d.rotation.z=Math.sin(this.elapsed*5.2+n*2.1)*.32),u&&(u.position.y=1.15+Math.sin(this.elapsed*3.4+n)*.06)});for(let i=0;i<this.animalActors.length;i++)for(let n=i+1;n<this.animalActors.length;n++){let r=this.animalActors[i],a=this.animalActors[n];if(r.group!==a.group)continue;let o=a.mesh.position.x-r.mesh.position.x,l=a.mesh.position.z-r.mesh.position.z,c=Math.hypot(o,l),h=r.radius+a.radius+.16;if(c<h){c<.001&&(o=1,l=0,c=1);let p=(h-c)*.5,d=o/c,u=l/c;r.mesh.position.x-=d*p,r.mesh.position.z-=u*p,a.mesh.position.x+=d*p,a.mesh.position.z+=u*p,(Math.hypot(r.target.x-a.mesh.position.x,r.target.z-a.mesh.position.z)<h||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(a.target.x-r.mesh.position.x,a.target.z-r.mesh.position.z)<h||Math.hypot(a.target.x-a.mesh.position.x,a.target.z-a.mesh.position.z)<.35)&&(a.target.set(a.mesh.position.x,.08,a.mesh.position.z),a.wait=Math.max(a.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(i=>{let n=i.bounds||t;if(i.mesh.position.x=Et.clamp(i.mesh.position.x,n.minX,n.maxX),i.mesh.position.z=Et.clamp(i.mesh.position.z,n.minZ,n.maxZ),i.nestCenter){let r=i.mesh.position.x-i.nestCenter[0],a=i.mesh.position.z-i.nestCenter[1],o=Math.hypot(r,a),l=.8+i.radius;o<l&&o>.001&&(i.mesh.position.x=i.nestCenter[0]+r/o*l,i.mesh.position.z=i.nestCenter[1]+a/o*l)}i.target.x=Et.clamp(i.target.x,n.minX,n.maxX),i.target.z=Et.clamp(i.target.z,n.minZ,n.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;mn.forEach(i=>{let n=this.zoneLabels[i.id];if(!n)return;let r=new P(i.pos.x,i.labelY??2.2,i.pos.z).project(this.camera);if(r.z>1)n.style.opacity="0",n.style.pointerEvents="none";else{let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*t;n.style.opacity="1",n.style.pointerEvents="auto",n.style.transform=`translate(-50%, -50%) translate(${a}px, ${o}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());if(!(this._contextLost||document.visibilityState==="hidden")){if(this.elapsed+=e,this._updateAnimations(e),this.tentCtrl&&this.tentCtrl.update(e,this.elapsed),this.controls){if(this.mode!=="tent"){let t=this.controls.target.x,i=this.controls.target.z,n=Et.clamp(t,-11,11),r=Et.clamp(i,-11,11);(n!==t||r!==i)&&(this.camera.position.x+=n-t,this.camera.position.z+=r-i,this.controls.target.x=n,this.controls.target.z=r),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}}};var za={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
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
  </svg>`};function jp(s){return`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${s.replace(/<svg[^>]*>|<\/svg>/g,"").replace(/id="ic_/g,'id="seed_ic_').replace(/url\(#ic_/g,"url(#seed_ic_")}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`}function ht(s,e="\u{1F4E6}",t=""){let i=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(za[s])return`<span class="${i}">${za[s]}</span>`;if(s.startsWith("seed_")){let n="crop_"+s.slice(5);if(za[n])return`<span class="${i}">${jp(za[n])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var Se=s=>document.getElementById(s),le=new fr,vt=null,Zt=null,gn="buy";var Ss="campfire",hr=null;function Zi(s){let e=Se("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(Zi._t),Zi._t=setTimeout(()=>e.classList.remove("show"),2600))}le.onToast(Zi);function ld(){Se("hudCoins").textContent=le.coins.toLocaleString(),Se("hudName").textContent=le.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(le.camp.bag).reduce((o,l)=>o+(Number(l)||0),0);Se("hudBagCount").textContent=String(s);let e=Se("hudFriendBadge");if(e){let o=Number(le.unreadSocial||0);e.textContent=o>9?"9+":String(o),e.style.display=o>0?"inline-block":"none"}let t=Se("hudRadarCount");if(t){let o=Number(le.onlineCount||0);t.textContent=o>0?`${o}\u4EBA`:"\u5728\u7DDA"}let i=new Date,n=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,r=Se("btnDailyClaim");if(r){let o=le.lastClaimDate===n;r.textContent=o?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${o?"done":"ready"}`}let a=Se("btnReliefClaim");if(a){let o=le.coins<50;a.textContent=o?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",a.className=`hud-mini-btn ${o?"relief-ready":"done"}`}}function Fn(){Va();let s=Se("feedPromptBackdrop"),e=Se("feedPromptBody");s&&s.classList.remove("active"),e&&(e.innerHTML="")}function dr(){Fn(),Zt=null,Se("modalBackdrop").classList.remove("active"),Se("modalBody").innerHTML="",Va()}var cd=0;function yn(s,e,t){cd=Date.now(),Zt={type:s,title:e,renderFn:t},Se("modalTitle").textContent=typeof e=="function"?e():e,Se("modalBackdrop").classList.add("active"),t()}function zn(){Zt&&typeof Zt.renderFn=="function"&&(typeof Zt.title=="function"&&(Se("modalTitle").textContent=Zt.title()),Zt.renderFn())}var or="sweet_potato";function $p(){yn("farm",()=>le.hasSecondFarm()?`${le.hasGreenhouse()&&le.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${le.getUnlockedPlotCount()} \u683C\uFF09`:le.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=le.getUnlockedPlotCount(),t=le.hasGreenhouse(),i=le.hasSecondFarm(),n=Date.now(),r=Se("modalBody"),a=Object.values(It).map(h=>{let p=le.getTotalItemCount(`seed_${h.id}`),d=h.seedPrice===0?"\u514D\u8CBB\u7121\u9650":p>0?`\u5EAB\u5B58 ${p}`:`\u{1F4B0}${h.seedPrice.toLocaleString()}`,u=t?h.growSec*.65:h.growSec;return`
          <button type="button" class="seed-pill ${or===h.id?"active":""}" data-crop="${h.id}">
            <div class="seed-pill-icon">${ht(`seed_${h.id}`,h.icon,"plot")}</div>
            <span class="seed-pill-name">${h.name}</span>
            <small class="seed-pill-meta">${Dt(u)} \xB7 ${d}</small>
          </button>
        `}).join(""),o=(h,p)=>{if(!le.isPlotUnlocked(p))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!h.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${p}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${p+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let d=It[h.cropId],u=le.getPlotProgress(h,n);return u.state==="ready"?`
          <button type="button" class="plot-card ready" data-harvest="${p}">
            <div class="plot-icon">${ht(`crop_${d.id}`,d.icon,"plot")}</div>
            <div class="plot-title">${d.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
          </button>
        `:`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${p}">
          <div class="plot-icon">${ht(`crop_${d.id}`,d.icon,"plot")}</div>
          <div class="plot-title">${d.name}</div>
          <div class="mini-bar"><span data-plot-bar="${p}" style="width:${Math.round(u.pct*100)}%"></span></div>
          <small data-plot-rem="${p}">${Dt(u.remSec)}</small>
          ${h.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${p}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},l=le.camp.plots.slice(0,12).map((h,p)=>o(h,p)).join(""),c=i?le.camp.plots.slice(12,24).map((h,p)=>o(h,p+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${a}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${It[or].name}\u300D</button>
      </div>
      ${i?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${le.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${l}</div>
      ${i?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${le.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${c}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(h=>{h.onclick=()=>{or=h.dataset.crop,zn()}}),r.querySelectorAll("[data-plant]").forEach(h=>{h.onclick=()=>le.plantPlot(Number(h.dataset.plant),or)}),r.querySelectorAll("[data-water]").forEach(h=>{h.onclick=()=>le.waterPlot(Number(h.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(h=>{h.onclick=()=>le.harvestPlot(Number(h.dataset.harvest))}),Se("btnHarvestAll").onclick=()=>le.harvestAllReady(),Se("btnPlantAll").onclick=()=>{let h=0;for(let p=0;p<24;p++)if(le.isPlotUnlocked(p)&&!le.camp.plots[p].cropId)if(le.plantPlot(p,or))h++;else break;h===0&&Zi("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}var lr="pine";function qp(){yn("forest",()=>`\u{1F332} \u5CF6\u5DBC\u6797\u5834\uFF08${le.getUnlockedForestCount()}/9 \u683C\uFF09`,()=>{let s=Se("modalBody"),e=Date.now(),t=le.camp.bag||{},i=Object.values(Mt).map(a=>{let o=lr===a.id?"active":"",l=t[`seedling_${a.id}`]||0,c=l>0?`\u{1F392}\xD7${l}`:`\u{1F4B0}${ui(a.seedPrice)}`;return`
          <button type="button" class="seed-pill ${o}" data-ftree="${a.id}">
            <div class="seed-pill-icon">${ht(`seedling_${a.id}`,a.icon,"lg")}</div>
            <div class="seed-pill-name">${a.name}</div>
            <div class="seed-pill-meta">${Dt(a.growSec)} \xB7 ${c}</div>
          </button>
        `}).join(""),n=(a,o)=>{if(!le.isForestPlotUnlocked(o))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u6797\u5834\u64F4\u5EFA\u89E3\u9396</small></div>';if(!a||!a.treeId)return`
          <button type="button" class="plot-card empty" data-fplant="${o}">
            <div style="font-size:22px;">\u{1F331}</div>
            <div class="plot-title">\u7A7A\u6797\u5730</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let l=Mt[a.treeId]||Mt.pine,c=le.getForestProgress(a,e);return c.state==="ready"?`
          <div class="plot-card ready">
            <div style="font-size:24px;">${ht(`decor_${l.id}`,l.icon,"md")}</div>
            <div class="plot-title">${l.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${o}">\u{1FA93} \u780D\u4F10</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${o}">\u{1F332} \u79FB\u690D</button>
            </div>
          </div>
        `:`
        <div class="plot-card growing">
          <div style="font-size:22px;">${ht(`seedling_${l.id}`,l.icon,"md")}</div>
          <div class="plot-title">${l.name}</div>
          <div class="mini-bar"><span data-forest-bar="${o}" style="width:${Math.round(c.pct*100)}%"></span></div>
          <small data-forest-rem="${o}">${Dt(c.remSec)}</small>
          ${a.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-fwater="${o}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},r=(le.camp.forestPlots||[]).map((a,o)=>n(a,o)).join("");s.innerHTML=`
      <div class="panel-tip">\u7A2E\u690D\u6A39\u82D7\u4E26\u7B49\u5F85\u719F\u6210\uFF0C\u53EF\u9078\u64C7 <b>\u{1FA93} \u780D\u4F10\u6210\u6728\u6750</b> \u6216 <b>\u{1F332} \u79FB\u690D\u6210\u5CF6\u5DBC\u88DD\u98FE\u6A39</b>\uFF01</div>
      <div class="seed-picker">${i}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnChopAllForest">\u{1FA93} \u4E00\u9375\u780D\u4F10</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">\u{1F332} \u7A7A\u5730\u5168\u7A2E\u300C${Mt[lr].name}\u300D</button>
      </div>
      <div class="plots-grid">${r}</div>
    `,s.querySelectorAll("[data-ftree]").forEach(a=>{a.onclick=()=>{lr=a.dataset.ftree,zn()}}),s.querySelectorAll("[data-fplant]").forEach(a=>{a.onclick=()=>le.plantTree(Number(a.dataset.fplant),lr)}),s.querySelectorAll("[data-fwater]").forEach(a=>{a.onclick=()=>le.waterForestPlot(Number(a.dataset.fwater))}),s.querySelectorAll("[data-fchop]").forEach(a=>{a.onclick=()=>le.chopForestPlot(Number(a.dataset.fchop))}),s.querySelectorAll("[data-ftrans]").forEach(a=>{a.onclick=()=>le.transplantForestPlot(Number(a.dataset.ftrans))}),Se("btnChopAllForest").onclick=()=>le.chopAllForestReady(),Se("btnPlantAllForest").onclick=()=>{let a=0;for(let o=0;o<9;o++)if(le.isForestPlotUnlocked(o)&&!le.camp.forestPlots[o]?.treeId)if(le.plantTree(o,lr))a++;else break;a===0&&Zi("\u{1F332} \u76EE\u524D\u6C92\u6709\u7A7A\u6797\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}function Va(){hr&&hr.raf&&cancelAnimationFrame(hr.raf),hr=null}function Yp(s){Va();let e=Vn.find(l=>l.id===s);if(!e||!le.canCook(e)){le.cookRecipe(s,!1);return}let t=Se("feedPromptBackdrop"),i=Se("feedPromptBody");if(!t||!i){le.cookRecipe(s,!1);return}Se("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}`,i.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,t.classList.add("active");let n=performance.now(),r={pos:0,raf:0};hr=r;let a=l=>{r.pos=(Math.sin((l-n)/1e3*1.45*Math.PI)+1)/2;let c=Se("fireCursor");c&&(c.style.left=`${r.pos*100}%`),r.raf=requestAnimationFrame(a)};r.raf=requestAnimationFrame(a);let o=Se("btnCancelFire");o&&(o.onclick=Fn),Se("btnHitFire").onclick=()=>{let l=r.pos>=.38&&r.pos<=.62;Fn(),le.cookRecipe(s,l)}}function Zp(){le.hasUpgrade("kitchen")||(Ss="campfire"),yn("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=Se("modalBody"),e=le.hasUpgrade("kitchen"),t=Vn.filter(n=>n.station===Ss);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Ss==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${Ss==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${Ss==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${Ji.find(n=>n.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(n=>{let r=Object.entries(n.ingredients).map(([o,l])=>`<span class="${le.getTotalItemCount(o)>=l?"ok":"lack"}">${ht(o,Ve[o].icon,"xs")} ${Ve[o].name} ${le.getTotalItemCount(o)}/${l}</span>`).join(" \uFF0B "),a=le.canCook(n);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${ht(n.id,n.icon,"sm")} ${n.name} <span class="price-tag">\u8CE3 \u{1F4B0}${n.sellPrice}</span></div>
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
    `,s.querySelectorAll("[data-st]").forEach(n=>{n.onclick=()=>{Ss=n.dataset.st,Va(),zn()}});let i=Se("btnQuickUnlockKitchen");i&&(i.onclick=()=>le.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(n=>{n.onclick=()=>le.cookRecipe(n.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(n=>{n.onclick=()=>Yp(n.dataset.fire)})})}var cr=1;function Jp(){yn("animals",()=>le.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${le.getPenCapacity()} \u96BB\uFF09`:le.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=Se("modalBody"),t=Date.now(),i=le.hasSecondPen();i||(cr=1);let n=le.hasNursery(),r=le.hasNursery2(),a=le.getPenSlotsUsed(1),o=le.getPen1Capacity(),l=le.getPenSlotsUsed(2),c=le.getPen2Capacity(),h=Object.values(_t).map(d=>({a:d,count:le.getTotalItemCount(`egg_${d.id}`)})).filter(d=>d.count>0),p=(d,u)=>{let f=le.camp.animals.filter(v=>(v.pen||1)===d),y=le.camp.incubators.filter(v=>(v.pen||1)===d),m=[...f.map(v=>({kind:"animal",item:v})),...y.map(v=>({kind:"egg",item:v}))],_=[];for(let v=0;v<9;v++)if(v<m.length){let g=m[v];if(g.kind==="egg"){let E=g.item,M=_t[E.animalId],x=le.getEggProgress(E,t);_.push(`
              <div class="ranch-cell occupied ${x.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.eggName}</span>
                  <span class="ranch-cell-fav">${x.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${ht(`egg_${M.id}`,M.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${E.uid}" style="width:${Math.round(x.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${E.uid}">${x.ready?"\u2728\u53EF\u7834\u6BBC":Dt(x.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${E.uid}" ${x.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let E=g.item,M=_t[E.animalId],x=le.getAnimalProgress(E,t),b=le.getByproductProgress(E,t),I=Math.round((x.boost||0)*100),L=M.favCrop?It[M.favCrop]:null;_.push(`
              <div class="ranch-cell occupied ${x.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.name}</span>
                  ${E.fedCount>0?`<span class="ranch-cell-boost">\u26A1${I}%</span>`:L&&!x.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${L.name}">\u{1F496}${ht(`crop_${L.id}`,L.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${ht(`egg_${M.id}`,M.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${E.uid}" style="width:${Math.round(x.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${E.uid}">${x.ready?"\u2728\u53EF\u52A0\u5DE5":Dt(x.remSec)}</small>
                ${b?`<div class="mini-bar"><span data-prod-bar="${E.uid}" style="width:${Math.round(b.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${E.uid}">${b.ready?`\u2728${ht(b.byproduct.id,b.byproduct.icon,"xs")}\u53EF\u6536`:`${ht(b.byproduct.id,b.byproduct.icon,"xs")} ${Dt(b.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!x.ready&&E.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${E.uid}">\u{1F955}\u9935</button>`:""}
                  ${b?`<button type="button" class="btn-gold btn-xs" data-prod="${E.uid}" ${b.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${x.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${E.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else v<u?_.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):_.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${_.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${i?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${cr===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${a}/${o})</button>
              <button type="button" class="subtab ${cr===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${l}/${c})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${h.length>0?h.map(({a:d,count:u})=>`<button type="button" class="btn-secondary" data-incubate="${d.id}">${ht(`egg_${d.id}`,d.icon,"inline")} \u5B75\u5316 ${d.eggName}\uFF08\u6301\u6709 ${u}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${a}/${o}\uFF09${n?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${p(1,o)}
      ${i?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${l}/${c}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${p(2,c)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(d=>{d.onclick=()=>{cr=Number(d.dataset.pen),zn()}}),e.querySelectorAll("[data-incubate]").forEach(d=>{d.onclick=()=>le.startIncubate(d.dataset.incubate,i?cr:1)}),e.querySelectorAll("[data-hatch]").forEach(d=>{d.onclick=()=>le.hatchEgg(d.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(d=>{d.onclick=()=>Kp(d.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(d=>{d.onclick=()=>le.collectByproduct(d.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(d=>{d.onclick=()=>le.processAnimalToMeat(d.dataset.meat)})})}function Kp(s){let e=le.camp.animals.find(h=>h.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),i=le.getAnimalProgress(e,t);if(i.ready)return;let n=Object.values(It).filter(h=>le.getTotalItemCount(`crop_${h.id}`)>0);if(n.length===0){le.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=_t[e.animalId],a=Math.max(0,(t-e.bornAt)/1e3);Se("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let o=Se("feedPromptBody"),l=r.favCrop?It[r.favCrop]:null;o.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${l?`<b>${ht(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${ht(`crop_${l.id}`,l.icon,"xs")} ${l.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Dt(i.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${n.map(h=>{let p=le.getTotalItemCount(`crop_${h.id}`),d=r.favCrop===h.id,u=d?Math.min(.9,(h.feedBoost||0)*1.5):h.feedBoost||0,f=Math.round(u*100),y=(e.pen===2?le.hasNursery2():le.hasNursery())?.65:1,m=r.growSec*y*Math.max(.1,1-u),_=Math.max(0,m-a),v=_<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Dt(_)}`;return`
            <div class="item-row">
              <div>
                <b>${ht(`crop_${h.id}`,h.icon,"inline")} ${h.name}</b> ${d?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${p} \xB7 \u50F9\u503C \u{1F4B0}${h.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${f}%</span> \xB7 \u9935\u98DF\u5F8C ${v}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${h.id}">\u9935\u98DF ${ht(`crop_${h.id}`,h.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,o.querySelectorAll("[data-feed-crop]").forEach(h=>{h.onclick=()=>{le.feedAnimal(s,h.dataset.feedCrop),Fn()}});let c=Se("feedPromptCancel");c&&(c.onclick=Fn),Se("feedPromptBackdrop").classList.add("active")}var Gn={},Ui=(s,e=99)=>Math.max(1,Math.min(e,Gn[s]||1)),ui=s=>Number(s||0).toLocaleString("en-US");function Qp(){yn("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${ui(le.coins)}`,()=>{let s=Se("modalBody"),e="",t=[...Object.values(_t).map(a=>({id:`egg_${a.id}`,icon:a.icon,name:a.eggName,price:a.eggPrice,desc:`\u5B75 ${Dt(a.hatchSec*(le.hasNursery()?.65:1))} \xB7 \u7522 ${a.meatName}`})),...Object.values(It).map(a=>({id:`seed_${a.id}`,icon:a.icon,name:a.seedName,price:a.seedPrice,desc:`\u719F\u6210 ${Dt(a.growSec)} \xB7 \u8CE3 \u{1F4B0}${ui(le.getSellPriceWithBuff(a.sellPrice))}`})),...Object.values(Mt).map(a=>({id:`seedling_${a.id}`,icon:a.icon,name:a.seedlingName,price:a.seedPrice,desc:`\u719F\u6210 ${Dt(a.growSec)} \xB7 \u7522 ${a.woodName}`}))],i=Object.entries(le.camp.bag).filter(([a,o])=>o>0&&Ve[a]&&Ve[a].sellPrice>0).map(([a,o])=>({id:a,icon:Ve[a].icon,name:Ve[a].name,price:le.getSellPriceWithBuff(Ve[a].sellPrice),maxQty:o}));if(gn==="buy")e=`
        <div class="shop-card-grid">
          ${t.map(a=>{let o=Ui(a.id,99),l=a.price*o,c=le.coins>=l;return`
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${a.price===0?"\u514D\u8CBB":`\u{1F4B0} ${ui(a.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon">${ht(a.id,a.icon)}</div>
                    <div class="card-name">${a.name}</div>
                    <div class="card-sub">${a.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${a.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                    <span class="qty-val" data-cqval="${a.id}">${o}</span>
                    <button type="button" class="qty-btn" data-cplus="${a.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${a.id}" ${c?"":"disabled"}>\u8CFC\u8CB7 ${l===0?"\u514D\u8CBB":`\u{1F4B0}${ui(l)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(gn==="sell"){let a=i.reduce((o,l)=>o+l.price*l.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${ui(a)} \u5E63\uFF09</button>
        </div>
        ${i.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${i.map(o=>{let l=Ui(o.id,o.maxQty),c=o.price*l,h=o.price*o.maxQty;return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${o.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${ui(o.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon">${ht(o.id,o.icon)}</div>
                          <div class="card-name">${o.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${o.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${o.id}">${l}</span>
                          <button type="button" class="qty-btn" data-cplus="${o.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${o.id}">\u8CA9\u552E +${ui(c)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${o.id}">\u5168\u8CE3 +${ui(h)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${ql.map(a=>{let o=a.steps.map(g=>Ji.find(E=>E.id===g)).filter(Boolean),l=o.filter(g=>le.hasUpgrade(g.id)).length,c=o.length,h=o.find(g=>!le.hasUpgrade(g.id))||null,p=l>0?o[l-1]:null,d=c>1,u=h||p,y=(h&&h.requires?Array.isArray(h.requires)?h.requires:[h.requires]:[]).filter(g=>!le.hasUpgrade(g)),m=y.length>0,_=y.map(g=>Ji.find(E=>E.id===g)?.name||g).join("\u3001"),v=Math.round(l/Math.max(1,c)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${u?u.icon:a.icon} ${d?a.name:u.name}</b>
                  ${d?`<span class="tag-boost">Lv.${l}/${c}</span>`:""}
                  ${d&&h?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${h.name}</b></div>`:""}
                  ${d&&!h&&p?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${p.name}</b></div>`:""}
                  ${m?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${_}</div>`:""}
                  <small>${u?u.desc:""}</small>
                  ${d?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${v}%"></span></div>`:""}
                </div>
                <button type="button" class="${h?"btn-gold":"btn-secondary"} btn-sm" ${h?`data-up="${h.id}"`:""} ${!h||m?"disabled":""}>
                  ${h?m?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${ui(h.price)}`:d?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${gn==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${gn==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${gn==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(a=>{a.onclick=()=>{gn=a.dataset.mtab,zn()}});let n=(a,o)=>{if(!a)return;let l=null,c=null,h=()=>{clearTimeout(l),clearInterval(c),l=null,c=null,window._activeShopHoldStop===h&&(window._activeShopHoldStop=null)};a.addEventListener("pointerdown",p=>{p.pointerType==="mouse"&&p.button!==0||(p.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=h,o(),l=setTimeout(()=>{c=setInterval(()=>{if(!a.isConnected){h();return}o()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(p=>a.addEventListener(p,h))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let a=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",a)}gn==="buy"?t.forEach(a=>{let o=s.querySelector(`[data-cminus="${a.id}"]`),l=s.querySelector(`[data-cplus="${a.id}"]`),c=s.querySelector(`[data-cbuy="${a.id}"]`),h=s.querySelector(`[data-cqval="${a.id}"]`),p=()=>{let d=Ui(a.id,99),u=a.price*d;h&&(h.textContent=String(d)),c&&(c.textContent=`\u8CFC\u8CB7 ${u===0?"\u514D\u8CBB":`\u{1F4B0}${ui(u)}`}`,c.disabled=le.coins<u)};n(o,()=>{Gn[a.id]=Math.max(1,Ui(a.id,99)-1),p()}),n(l,()=>{Gn[a.id]=Math.min(99,Ui(a.id,99)+1),p()}),c&&(c.onclick=()=>le.buyItem(a.id,Ui(a.id,99)))}):gn==="sell"&&i.forEach(a=>{let o=s.querySelector(`[data-cminus="${a.id}"]`),l=s.querySelector(`[data-cplus="${a.id}"]`),c=s.querySelector(`[data-csell="${a.id}"]`),h=s.querySelector(`[data-csellall="${a.id}"]`),p=s.querySelector(`[data-cqval="${a.id}"]`),d=()=>{let u=Ui(a.id,a.maxQty);p&&(p.textContent=String(u)),c&&(c.textContent=`\u8CA9\u552E +${ui(a.price*u)}`)};n(o,()=>{Gn[a.id]=Math.max(1,Ui(a.id,a.maxQty)-1),d()}),n(l,()=>{Gn[a.id]=Math.min(a.maxQty,Ui(a.id,a.maxQty)+1),d()}),c&&(c.onclick=()=>{let u=Ui(a.id,a.maxQty);Gn[a.id]=1,le.sellItem(a.id,u)}),h&&(h.onclick=()=>{Gn[a.id]=1,le.sellItem(a.id,a.maxQty)})});let r=Se("btnSellAll");r&&(r.onclick=()=>le.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(a=>{a.onclick=()=>le.buyUpgrade(a.dataset.up)})})}function hd(){yn("chest",()=>`\u{1F4E6} \u5E33\u7BF7\u5132\u7269\u7BB1\uFF08${le.getTotalChestCount()} / ${le.getChestCapacity()}\uFF09`,()=>{let s=Se("modalBody"),e=Object.entries(le.camp.bag).filter(([a,o])=>o>0&&Ve[a]),t=Object.entries(le.camp.chest).filter(([a,o])=>o>0&&Ve[a]),i=le.getTentAccumulatedIncome();s.innerHTML=`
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
            ${e.length===0?'<div class="muted">\u80CC\u5305\u7A7A\u7A7A\u7684</div>':e.map(([a,o])=>`<div class="item-row"><span>${ht(a,Ve[a].icon,"sm")} ${Ve[a].name} x${o}</span><button type="button" class="btn-secondary btn-sm" data-put="${a}">\u5B58\u5165 \u2192</button></div>`).join("")}
          </div>
        </div>
        <div>
          <div class="section-head">\u{1F4E6} \u5132\u7269\u7BB1\uFF08\u9EDE\u64CA\u53D6\u51FA\uFF09</div>
          <div class="card-list">
            ${t.length===0?'<div class="muted">\u5132\u7269\u7BB1\u76EE\u524D\u6C92\u6709\u7269\u54C1</div>':t.map(([a,o])=>`<div class="item-row"><span>${ht(a,Ve[a].icon,"sm")} ${Ve[a].name} x${o}</span><button type="button" class="btn-primary btn-sm" data-take="${a}">\u2190 \u53D6\u51FA</button></div>`).join("")}
          </div>
        </div>
      </div>
    `;let n=Se("btnEnterTentDecor");n&&(n.onclick=()=>{dr(),vt&&vt.setMode("tent")});let r=Se("btnClaimTentIncome");r&&(r.onclick=()=>le.claimTentIncome()),s.querySelectorAll("[data-put]").forEach(a=>{a.onclick=()=>le.moveToChest(a.dataset.put,1)}),s.querySelectorAll("[data-take]").forEach(a=>{a.onclick=()=>le.takeFromChest(a.dataset.take,1)})})}function ef(){yn("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=Se("modalBody"),e=Object.entries(le.camp.bag).filter(([i,n])=>n>0&&Ve[i]),t=le.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([i,n])=>`<div class="item-row"><span>${ht(i,Ve[i].icon,"sm")} <b>${Ve[i].name}</b> x${n}</span><span class="muted">${Ve[i].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${Ve[i].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function tf(){yn("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=Se("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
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
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let i=t.getAttribute("data-fly");if(dr(),i==="1F"){Zi("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}le.flyToFloor(i)}})})}function nf(s){s==="tent"?hd():s==="farm"?$p():s==="forest"?qp():s==="campfire"?Zp():s==="animals"?Jp():s==="merchant"?Qp():s==="airship"&&tf()}window.addEventListener("DOMContentLoaded",()=>{vt=new Fa(Se("campCanvas"),Se("worldLabels"),le,{onZoneInteract:nf,onTentObjectClick:d=>{d==="chest"&&hd()},onBuildSelect:d=>{let u=Se("campBuildSelBar"),f=Se("campBuildSelTitle"),y=Se("btnBuildRotate"),m=Se("btnBuildStore"),_=Se("btnBuildChop"),v=Se("campBuildRotSlider"),g=Se("campBuildRotDeg");u&&u.classList.toggle("show",!!d),y&&y.classList.toggle("show",!!d),m&&(m.style.display=d&&d.isPlacedDecor?"":"none"),_&&(_.style.display=d&&(d.isTree||d.isPlacedDecor)?"":"none"),f&&(f.textContent=d?d.label:""),d&&(v&&(v.value=String(d.rotDeg||0)),g&&(g.textContent=`${d.rotDeg||0}\xB0`))}}),ld(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(d=>{let u=new Image;u.decoding="async",u.src=d,typeof u.decode=="function"&&u.decode().catch(()=>{})})},500);let s=()=>{let d=Se("campBuildCatalog");if(!d)return;let u=le.camp.bag||{},f=Object.entries(u).filter(([y,m])=>m>0&&Ve[y]?.category==="decor_tree").map(([y,m])=>({id:y,qty:m,item:Ve[y]}));if(f.length===0){d.innerHTML='<span class="tent-furn-empty">\u{1F332} \u6797\u5834\u719F\u6210\u6A39\u6728\u5F8C\u9EDE\u300C\u{1F332} \u79FB\u690D\u300D\u5373\u53EF\u7372\u5F97\u88DD\u98FE\u6A39</span>';return}d.innerHTML=f.map(({id:y,qty:m,item:_})=>`
        <button type="button" class="tent-furn-chip" data-place-decor="${y}">
          <span class="chip-icon">${ht(y,_.icon,"sm")}</span>
          <span>${_.name} \xD7${m}</span>
        </button>
      `).join(""),d.querySelectorAll("[data-place-decor]").forEach(y=>{y.onclick=()=>{vt.placeDecorItemFromCatalog(y.dataset.placeDecor),s()}})},e=d=>{let u=Se("campBuildRotSlider"),f=Se("campBuildRotDeg");u&&document.activeElement!==u&&(u.value=String(d)),f&&(f.textContent=`${d}\xB0`)};Se("btnBuildMode").onclick=()=>{dr(),document.body.classList.add("in-build"),Se("campBuildOverlay").classList.add("show"),vt.setBuildMode(!0),s(),Zi("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},Se("btnBuildDone").onclick=()=>{vt.setBuildMode(!1),document.body.classList.remove("in-build"),Se("campBuildOverlay").classList.remove("show"),Zi("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")},Se("btnBuildReset").onclick=()=>{vt.resetCampLayout()},Se("btnBuildRotate").onclick=()=>e(vt.rotateSelectedBuildItem()),Se("btnBuildRotateBar").onclick=()=>e(vt.rotateSelectedBuildItem());let t=Se("campBuildRotSlider");t&&(t.addEventListener("pointerdown",d=>d.stopPropagation()),t.addEventListener("input",()=>e(vt.setSelectedBuildRotationDeg(t.value,!1))),t.addEventListener("change",()=>e(vt.setSelectedBuildRotationDeg(t.value,!0))));let i=Se("btnBuildStore");i&&(i.onclick=()=>{vt.storeSelectedBuildItem(),s()}),Se("btnBuildChop").onclick=()=>{vt.removeSelectedBuildItem()},Se("btnBuildDeselect").onclick=()=>vt.selectBuildItem(null);let n=Se("btnToggleCamMode"),r=Se("controlHint");n&&(n.onclick=()=>{let d=vt.camGestureMode==="rotate"?"pan":"rotate";vt.setCamGestureMode(d);let u=d==="rotate";n.textContent=u?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",n.classList.toggle("active",u),r&&(r.textContent=u?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let a=Se("btnResetCam");a&&(a.onclick=()=>{vt.resetCampCamera(),Zi("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),Se("btnOpenAccount").onclick=()=>le.openHubModal("player"),Se("btnDailyClaim").onclick=()=>le.claimDaily(),Se("btnReliefClaim").onclick=()=>le.claimRelief(),Se("btnOpenFriends").onclick=()=>le.openHubModal("friends"),Se("btnOpenRadar").onclick=()=>le.openHubModal("radar"),Se("btnOpenBag").onclick=()=>ef(),Se("modalClose").onclick=dr;let o=!1;Se("modalBackdrop").addEventListener("pointerdown",d=>{o=d.target===Se("modalBackdrop")}),Se("modalBackdrop").addEventListener("click",d=>{o&&d.target===Se("modalBackdrop")&&Date.now()-cd>250&&dr(),o=!1}),Se("feedPromptClose").onclick=Fn;let l=!1;Se("feedPromptBackdrop").addEventListener("pointerdown",d=>{l=d.target===Se("feedPromptBackdrop")}),Se("feedPromptBackdrop").addEventListener("click",d=>{l&&d.target===Se("feedPromptBackdrop")&&Fn(),l=!1});let c=d=>{if(!d)return;let u=null;d._suppressNativeClickUntil=0,d.addEventListener("pointerdown",f=>{if(f.pointerType==="mouse"&&f.button!==0)return;let y=f.target&&f.target.closest?f.target.closest("button:not(:disabled)"):null;if(!y||y.dataset.hold||!d.contains(y)){u=null;return}u={id:f.pointerId,x:f.clientX,y:f.clientY,at:Date.now()}}),d.addEventListener("pointercancel",()=>{u=null}),d.addEventListener("pointerup",f=>{if(!u||u.id!==f.pointerId)return;let y=f.clientX-u.x,m=f.clientY-u.y,_=Date.now()-u.at;if(u=null,Math.hypot(y,m)>14||_>600)return;let v=document.elementFromPoint(f.clientX,f.clientY)||f.target,g=v&&v.closest?v.closest("button:not(:disabled)"):null;!g||!d.contains(g)||(d._suppressNativeClickUntil=Date.now()+350,g.click())}),d.addEventListener("click",f=>{f.isTrusted&&Date.now()<(d._suppressNativeClickUntil||0)&&(f.preventDefault(),f.stopImmediatePropagation(),d._suppressNativeClickUntil=0)},!0)};c(Se("modalBody")),c(Se("feedPromptBody"));let h=0;le.onChange(()=>{ld(),vt&&(vt.applySkyMode(le.skyMode),h||(h=requestAnimationFrame(()=>{h=0,vt&&vt.syncFromState()}))),zn()});let p="";setInterval(()=>{let d=Date.now(),u=le.camp.plots.filter(g=>le.isPlotUnlocked(g.index)&&g.cropId&&le.getPlotProgress(g,d).state==="ready").map(g=>g.index),f=(le.camp.forestPlots||[]).filter(g=>le.isForestPlotUnlocked(g.index)&&g.treeId&&le.getForestProgress(g,d).state==="ready").map(g=>g.index),y=le.camp.incubators.filter(g=>le.getEggProgress(g,d).ready).map(g=>g.uid),m=le.camp.animals.filter(g=>le.getAnimalProgress(g,d).ready).map(g=>g.uid),_=le.camp.animals.filter(g=>le.getByproductProgress(g,d)?.ready).map(g=>g.uid),v=`${u.join(",")}|${f.join(",")}|${y.join(",")}|${m.join(",")}|${_.join(",")}`;if(v!==p&&(p=v,vt&&vt.syncFromState(),Zt&&["farm","forest","animals"].includes(Zt.type))){zn();return}if(Zt&&Zt.type==="farm")for(let g=0;g<24;g++){if(!le.isPlotUnlocked(g))continue;let E=le.camp.plots[g];if(!E||!E.cropId)continue;let M=le.getPlotProgress(E,d),x=document.querySelector(`[data-plot-bar="${g}"]`),b=document.querySelector(`[data-plot-rem="${g}"]`);x&&(x.style.width=`${Math.round(M.pct*100)}%`),b&&(b.textContent=Dt(M.remSec))}else if(Zt&&Zt.type==="forest")for(let g=0;g<9;g++){if(!le.isForestPlotUnlocked(g))continue;let E=(le.camp.forestPlots||[])[g];if(!E||!E.treeId)continue;let M=le.getForestProgress(E,d),x=document.querySelector(`[data-forest-bar="${g}"]`),b=document.querySelector(`[data-forest-rem="${g}"]`);x&&(x.style.width=`${Math.round(M.pct*100)}%`),b&&(b.textContent=Dt(M.remSec))}else Zt&&Zt.type==="animals"&&(le.camp.incubators.forEach(g=>{let E=le.getEggProgress(g,d),M=document.querySelector(`[data-egg-bar="${g.uid}"]`),x=document.querySelector(`[data-egg-rem="${g.uid}"]`);M&&(M.style.width=`${Math.round(E.pct*100)}%`),x&&!E.ready&&(x.textContent=Dt(E.remSec))}),le.camp.animals.forEach(g=>{let E=le.getAnimalProgress(g,d),M=document.querySelector(`[data-ani-bar="${g.uid}"]`),x=document.querySelector(`[data-ani-rem="${g.uid}"]`);M&&(M.style.width=`${Math.round(E.pct*100)}%`),x&&!E.ready&&(x.textContent=Dt(E.remSec));let b=le.getByproductProgress(g,d);if(b){let I=document.querySelector(`[data-prod-bar="${g.uid}"]`),L=document.querySelector(`[data-prod-rem="${g.uid}"]`);I&&(I.style.width=`${Math.round(b.pct*100)}%`),L&&!b.ready&&(L.innerHTML=`${ht(b.byproduct.id,b.byproduct.icon,"xs")} ${Dt(b.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
